import { useCallback, useEffect, useRef, useState } from 'react';

export type SpeechStatus = 'idle' | 'speaking' | 'paused';
export type SpeechRate = 0.8 | 1 | 1.25;

export const SPEECH_RATES: SpeechRate[] = [0.8, 1, 1.25];

/**
 * Voz neural padrão da narração (Google Cloud Text-to-Speech).
 * Escolhida pelo Tiago ouvindo as amostras em 2026-12-12: Orus,
 * masculina, da família Chirp3-HD.
 */
export const VOZ_NEURAL_PADRAO = 'pt-BR-Chirp3-HD-Orus';

/** Velocidade base da voz neural: um pouco abaixo do normal, para oração. */
const VELOCIDADE_NEURAL = 0.92;

/**
 * Trava mensal no aparelho: perto da franquia gratuita da família da voz
 * padrão (Chirp3-HD e Neural2: 1 milhão de caracteres/mês; WaveNet:
 * 4 milhões/mês). Para a Orus, o teto fica em 900 mil caracteres.
 * Ao atingir, a narração volta para a voz do aparelho até o mês virar.
 */
const TETO_MENSAL_CARACTERES = VOZ_NEURAL_PADRAO.includes('Wavenet') ? 3_600_000 : 900_000;
const CHAVE_USO_MENSAL = 'narracao-neural-uso-mensal';
const CACHE_AUDIO = 'narracao-neural-audio-v2';

function synthSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

// Registro global para parar qualquer narração ao trocar de aba.
const paradasAtivas = new Set<() => void>();

/** Para o áudio em qualquer lugar do aplicativo (ex.: ao trocar de aba). */
export function stopAllSpeech(): void {
  paradasAtivas.forEach((parar) => parar());
  if (synthSupported()) window.speechSynthesis.cancel();
}

/** Rótulos de navegação que nunca devem ser lidos em voz alta. */
const ROTULOS_DE_ACAO = new Set([
  'ouvir',
  'assistir',
  'abrir',
  'acessar',
  'clique aqui',
  'clica aqui',
  'ver video',
  'ouvir hino',
  'ouvir o hino',
  'ouvir cantico',
  'ouvir o cantico',
  'assistir ao video',
  'abrir link',
  'acessar link',
  'link',
  'youtube',
  'spotify',
]);

function normalizarRotulo(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function ehRotuloDeAcao(texto: string): boolean {
  return ROTULOS_DE_ACAO.has(normalizarRotulo(texto));
}

/** Remove endereços e códigos que não fazem sentido falados. */
function removerEnderecos(texto: string): string {
  return texto
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/\bwww\.\S+/gi, ' ')
    .replace(/\b[^\s@]+@[^\s@]+\.[^\s@]+\b/g, ' ')
    // Domínios soltos, com ou sem caminho: youtu.be/abc, linktr.ee/nome,
    // projeto-liturgico.vercel.app, bio.uiclap.com/Reformado.tradicional
    .replace(
      /\b(?:[a-z0-9-]+\.)+(?:com\.br|com|br|net|org|io|app|me|be|ee|co|gl|dev|site|online)(?:\/\S*)?/gi,
      ' ',
    )
    // Chave Pix (UUID) e códigos longos com números.
    .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, ' ')
    .replace(/\b(?=[A-Za-z0-9_-]*\d)[A-Za-z0-9_-]{24,}\b/g, ' ')
    // Nomes de arquivo soltos.
    .replace(/\b\S+\.(?:pdf|mp3|mp4|png|jpe?g|webp|docx?|xlsx?|zip)\b/gi, ' ');
}

/**
 * Prepara o texto para ser narrado: tira links, endereços, e-mails,
 * chave Pix, códigos e rótulos de navegação ("ouvir", "clique aqui"),
 * preservando o conteúdo litúrgico, as orações, as leituras e as
 * referências bíblicas (Salmo 23, João 3:16).
 */
export function cleanSpeechText(raw: string): string {
  let texto = raw.replace(/\r\n?/g, '\n');

  // Imagens em markdown somem; links em markdown mantêm o rótulo,
  // salvo quando o rótulo é só um comando de navegação.
  texto = texto.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  texto = texto.replace(/\[([^\]]+)\]\([^)]*\)/g, (_todo, rotulo: string) =>
    ehRotuloDeAcao(rotulo) ? ' ' : rotulo,
  );
  // Parênteses e colchetes que só guardam um endereço somem inteiros.
  texto = texto.replace(/[\[(][^\])]*(?:https?:\/\/|www\.|@)[^\])]*[\])]/gi, ' ');

  const linhas = texto
    .split('\n')
    .map((original) => ({
      original,
      limpa: removerEnderecos(original)
        .trim()
        // Comando de navegação no fim da linha, depois de separador:
        // "NC 148, Santo! Santo! Santo! - Ouvir" vira só o título do hino.
        .replace(/[\s\-–—:·|]+(?:ouvir|assistir|clique aqui|abrir link|acessar)\.?$/i, '')
        .trim(),
    }))
    .filter(({ original, limpa: linha }) => {
      if (!linha) return false;
      // Linha que era só um rótulo com endereço: "Pix: <chave>",
      // "Contato: <e-mail>", "Apoie o projeto: <link> ou <link>".
      const semEndereco = removerEnderecos(original).trim();
      if (
        semEndereco !== original.trim() &&
        /^(?:pix|chave pix|contato|e-?mail|site|link|instagram|youtube|apoie[^:]*|adquira[^:]*|compre[^:]*)\s*:\s*(?:ou|e)?$/i.test(
          semEndereco,
        )
      ) {
        return false;
      }
      // Linha que é só um comando de navegação não é narrada.
      if (ehRotuloDeAcao(linha)) return false;
      // Linha curta de entrada de link de hino ou vídeo, sem frase.
      if (
        linha.length <= 40 &&
        /^(?:▶\s*)?(?:ouvir|assistir)\b/i.test(linha) &&
        /\b(?:hino|c[âa]ntico|v[íi]deo|salmo cantado)\b/i.test(linha)
      ) {
        return false;
      }
      return true;
    })
    .map(({ limpa }) => limpa);

  return removerEnderecos(linhas.join(' '))
    .replace(/\[([^\]]+)\]/g, (_todo, conteudo: string) =>
      ehRotuloDeAcao(conteudo) ? ' ' : conteudo,
    )
    .replace(/[*_#`>|▶]/g, ' ')
    // Símbolos e caracteres de controle que alguns sintetizadores
    // recusam (causa de erro em trechos longos de salmos): viram espaço.
    .replace(/[^\p{L}\p{N}\s.,;:!?()'"\u2013\u2014-]/gu, ' ')
    .replace(/\(\s*\)/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([.!?])\1+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Divide o texto em trechos seguros para narração.
 *
 * Ordem de preferência: parágrafos e linhas, frases (. ! ? ;),
 * cláusulas separadas por vírgula ou dois-pontos, e por fim palavras.
 * Nenhum trecho passa do limite, e nenhum trecho é cortado no meio
 * de uma palavra, salvo palavra única maior que o limite. Trechos
 * longos de salmos, com versículos e poucas pausas, eram o ponto em
 * que a narração quebrava.
 */
function splitIntoChunks(text: string, maxLength: number): string[] {
  const chunks: string[] = [];

  const pushChunk = (chunk: string) => {
    const trimmed = chunk.trim();
    if (trimmed) chunks.push(trimmed);
  };

  const splitByWords = (segment: string) => {
    let current = '';
    for (const word of segment.split(/\s+/)) {
      if (!word) continue;
      if (word.length > maxLength) {
        if (current) pushChunk(current);
        for (let i = 0; i < word.length; i += maxLength) {
          pushChunk(word.slice(i, i + maxLength));
        }
        current = '';
        continue;
      }
      if (current && current.length + word.length + 1 > maxLength) {
        pushChunk(current);
        current = word;
      } else {
        current = current ? `${current} ${word}` : word;
      }
    }
    if (current) pushChunk(current);
  };

  const splitSegment = (segment: string) => {
    const trimmed = segment.trim();
    if (!trimmed) return;
    if (trimmed.length <= maxLength) {
      pushChunk(trimmed);
      return;
    }
    // Cláusulas por vírgula ou dois-pontos antes de cair para palavras.
    const clauses = trimmed.match(/[^,:]+[,:]?/g) || [trimmed];
    let current = '';
    for (const clause of clauses) {
      const piece = clause.trim();
      if (!piece) continue;
      if (piece.length > maxLength) {
        if (current) pushChunk(current);
        splitByWords(piece);
        current = '';
        continue;
      }
      if (current && current.length + piece.length + 1 > maxLength) {
        pushChunk(current);
        current = piece;
      } else {
        current = current ? `${current} ${piece}` : piece;
      }
    }
    if (current) pushChunk(current);
  };

  for (const paragraph of text.split(/\n+/)) {
    const sentences = paragraph.match(/[^.!?;]+[.!?;]?/g) || [paragraph];
    let current = '';
    for (const sentence of sentences) {
      const piece = sentence.trim();
      if (!piece) continue;
      if (piece.length > maxLength) {
        if (current) pushChunk(current);
        splitSegment(piece);
        current = '';
        continue;
      }
      if (current && current.length + piece.length + 1 > maxLength) {
        pushChunk(current);
        current = piece;
      } else {
        current = current ? `${current} ${piece}` : piece;
      }
    }
    if (current) pushChunk(current);
  }
  return chunks;
}

function pickPtBrVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return (
    voices.find((v) => v.lang.toLowerCase() === 'pt-br') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('pt')) ||
    null
  );
}

/** Conta os caracteres pedidos à voz neural neste mês, neste aparelho. */
function registrarUsoMensal(caracteres: number): boolean {
  try {
    const mesAtual = new Date().toISOString().slice(0, 7);
    const bruto = window.localStorage.getItem(CHAVE_USO_MENSAL);
    const uso = bruto ? (JSON.parse(bruto) as { mes: string; caracteres: number }) : null;
    const usados = uso && uso.mes === mesAtual ? uso.caracteres : 0;
    if (usados + caracteres > TETO_MENSAL_CARACTERES) return false;
    window.localStorage.setItem(
      CHAVE_USO_MENSAL,
      JSON.stringify({ mes: mesAtual, caracteres: usados + caracteres }),
    );
    return true;
  } catch {
    return true;
  }
}

async function hashTexto(texto: string): Promise<string> {
  const dados = new TextEncoder().encode(texto);
  const resumo = await crypto.subtle.digest('SHA-256', dados);
  return Array.from(new Uint8Array(resumo))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Busca o áudio de um trecho: primeiro no cache do aparelho, depois na
 * função /api/tts. Devolve null em qualquer falha, para cair na voz local.
 */
async function buscarAudioNeural(trecho: string, voz: string): Promise<Blob | null> {
  // A chave leva voz e velocidade: o mesmo texto em outra voz nunca
  // reaproveita o áudio guardado.
  const chaveCache = `/audio-neural/${voz}/${VELOCIDADE_NEURAL}/${await hashTexto(trecho)}`;
  try {
    if ('caches' in window) {
      const cache = await caches.open(CACHE_AUDIO);
      const guardado = await cache.match(chaveCache);
      if (guardado) return await guardado.blob();
    }
  } catch {
    // Cache indisponível: segue para a rede.
  }

  if (!registrarUsoMensal(trecho.length)) return null;

  try {
    // Uma nova tentativa em falha passageira de rede ou do servidor:
    // trechos longos podem demorar e estourar o tempo da primeira chamada.
    let resposta: Response | null = null;
    for (let tentativa = 0; tentativa < 2; tentativa++) {
      try {
        resposta = await fetch('/api/tts', {
          method: 'POST',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: trecho, voice: voz, speakingRate: VELOCIDADE_NEURAL }),
        });
        if (resposta.ok) break;
        if (resposta.status < 500) break;
      } catch {
        resposta = null;
      }
    }
    if (!resposta || !resposta.ok) return null;
    const audio = await resposta.blob();
    if (audio.size === 0) return null;
    try {
      if ('caches' in window) {
        const cache = await caches.open(CACHE_AUDIO);
        await cache.put(
          chaveCache,
          new Response(audio, { headers: { 'Content-Type': 'audio/mpeg' } }),
        );
      }
    } catch {
      // Sem cache, o áudio toca do mesmo jeito.
    }
    return audio;
  } catch {
    return null;
  }
}

export function useSpeech(): {
  status: SpeechStatus;
  supported: boolean;
  hasPtBrVoice: boolean;
  error: string | null;
  rate: SpeechRate;
  setRate: (rate: SpeechRate) => void;
  speak: (rawText: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
} {
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [hasPtBrVoice, setHasPtBrVoice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rate, setRateState] = useState<SpeechRate>(1);
  const cancelledRef = useRef(false);
  const rateRef = useRef<SpeechRate>(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const modoRef = useRef<'neural' | 'aparelho' | null>(null);

  useEffect(() => {
    if (!synthSupported()) return;
    const refresh = () => {
      setHasPtBrVoice(pickPtBrVoice(window.speechSynthesis.getVoices()) !== null);
    };
    refresh();
    window.speechSynthesis.addEventListener('voiceschanged', refresh);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', refresh);
    };
  }, []);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    modoRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
      audioRef.current = null;
    }
    if (synthSupported()) window.speechSynthesis.cancel();
    setStatus('idle');
  }, []);

  // Ao desmontar (trocar de ofício, leitura ou aba), o áudio para.
  useEffect(() => stop, [stop]);

  // Permite stopAllSpeech parar esta narração ao trocar de aba.
  useEffect(() => {
    paradasAtivas.add(stop);
    return () => {
      paradasAtivas.delete(stop);
    };
  }, [stop]);

  /**
   * Fala um único trecho com a voz do aparelho. Resolve true quando o
   * trecho termina e false quando o aparelho recusa aquele trecho.
   * Um erro num trecho nunca encerra a narração inteira: quem chama
   * decide pular para o próximo trecho.
   */
  const falarTrechoComVozDoAparelho = useCallback(
    (trecho: string): Promise<boolean> =>
      new Promise((resolve) => {
        if (!synthSupported()) {
          resolve(false);
          return;
        }
        modoRef.current = 'aparelho';
        const subtrechos = splitIntoChunks(trecho, 180);
        let indice = 0;
        let encerrado = false;
        const terminar = (ok: boolean) => {
          if (encerrado) return;
          encerrado = true;
          window.clearInterval(vigia);
          resolve(ok);
        };
        // Alguns navegadores pausam a síntese sozinhos em textos
        // longos; o vigia retoma enquanto a narração estiver ativa.
        const vigia = window.setInterval(() => {
          if (cancelledRef.current) {
            terminar(false);
            return;
          }
          if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        }, 5000);
        const falarSubtrecho = () => {
          if (cancelledRef.current) {
            terminar(false);
            return;
          }
          if (indice >= subtrechos.length) {
            terminar(true);
            return;
          }
          const utterance = new SpeechSynthesisUtterance(subtrechos[indice]);
          utterance.lang = 'pt-BR';
          const voice = pickPtBrVoice(window.speechSynthesis.getVoices());
          if (voice) utterance.voice = voice;
          utterance.rate = rateRef.current;
          utterance.onend = () => {
            indice += 1;
            falarSubtrecho();
          };
          utterance.onerror = (event) => {
            if (cancelledRef.current) {
              terminar(false);
              return;
            }
            if (event.error === 'canceled' || event.error === 'interrupted') {
              terminar(false);
              return;
            }
            // O aparelho recusou este subtrecho: pula só ele e segue.
            indice += 1;
            falarSubtrecho();
          };
          window.speechSynthesis.speak(utterance);
        };
        falarSubtrecho();
      }),
    [],
  );

  const speak = useCallback(
    (rawText: string) => {
      const text = cleanSpeechText(rawText);
      if (!text) return;
      stop();
      cancelledRef.current = false;
      setError(null);
      setStatus('speaking');

      // Trechos menores que antes: síntese mais rápida e menos
      // chance de estourar o tempo da função do servidor.
      const trechos = splitIntoChunks(text, 700);
      let algumTrechoFalado = false;
      let proximoAudio: Promise<Blob | null> = buscarAudioNeural(
        trechos[0],
        VOZ_NEURAL_PADRAO,
      );

      const tocarTrecho = async (indice: number): Promise<void> => {
        if (cancelledRef.current) return;
        if (indice >= trechos.length) {
          modoRef.current = null;
          setStatus('idle');
          if (!algumTrechoFalado) {
            setError('Não foi possível narrar este texto neste aparelho.');
          }
          return;
        }
        const audio = await proximoAudio;
        if (cancelledRef.current) return;
        if (indice + 1 < trechos.length) {
          proximoAudio = buscarAudioNeural(trechos[indice + 1], VOZ_NEURAL_PADRAO);
        }

        if (!audio) {
          // Falha ou limite mensal neste trecho: só ele sai na voz do
          // aparelho, e o próximo trecho tenta a voz neural de novo.
          const falou = await falarTrechoComVozDoAparelho(trechos[indice]);
          if (falou) algumTrechoFalado = true;
          void tocarTrecho(indice + 1);
          return;
        }

        modoRef.current = 'neural';
        const url = URL.createObjectURL(audio);
        const elemento = new Audio(url);
        elemento.playbackRate = rateRef.current;
        audioRef.current = elemento;
        const seguir = () => {
          URL.revokeObjectURL(url);
          void tocarTrecho(indice + 1);
        };
        elemento.onended = () => {
          algumTrechoFalado = true;
          seguir();
        };
        elemento.onerror = () => {
          void (async () => {
            const falou = await falarTrechoComVozDoAparelho(trechos[indice]);
            if (falou) algumTrechoFalado = true;
            seguir();
          })();
        };
        try {
          await elemento.play();
        } catch {
          const falou = await falarTrechoComVozDoAparelho(trechos[indice]);
          if (falou) algumTrechoFalado = true;
          seguir();
        }
      };

      void tocarTrecho(0);
    },
    [falarTrechoComVozDoAparelho, stop],
  );

  const pause = useCallback(() => {
    if (modoRef.current === 'neural' && audioRef.current) {
      audioRef.current.pause();
    } else if (synthSupported()) {
      window.speechSynthesis.pause();
    }
    setStatus('paused');
  }, []);

  const resume = useCallback(() => {
    if (modoRef.current === 'neural' && audioRef.current) {
      void audioRef.current.play();
    } else if (synthSupported()) {
      window.speechSynthesis.resume();
    }
    setStatus('speaking');
  }, []);

  const setRate = useCallback((next: SpeechRate) => {
    rateRef.current = next;
    setRateState(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  }, []);

  return {
    status,
    supported: typeof window !== 'undefined' && typeof Audio !== 'undefined',
    hasPtBrVoice,
    error,
    rate,
    setRate,
    speak,
    pause,
    resume,
    stop,
  };
}
