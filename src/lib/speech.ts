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
    .replace(/\(\s*\)/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([.!?])\1+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Divide o texto em trechos respeitando frases e pausas. */
function splitIntoChunks(text: string, maxLength: number): string[] {
  const sentences = text.match(/[^.!?;]+[.!?;]?/g) || [text];
  const chunks: string[] = [];
  let current = '';
  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;
    if (trimmed.length > maxLength) {
      if (current) chunks.push(current);
      for (let i = 0; i < trimmed.length; i += maxLength) {
        chunks.push(trimmed.slice(i, i + maxLength).trim());
      }
      current = '';
      continue;
    }
    if (current && current.length + trimmed.length + 1 > maxLength) {
      chunks.push(current);
      current = trimmed;
    } else {
      current = current ? `${current} ${trimmed}` : trimmed;
    }
  }
  if (current) chunks.push(current);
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
    const resposta = await fetch('/api/tts', {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: trecho, voice: voz, speakingRate: VELOCIDADE_NEURAL }),
    });
    if (!resposta.ok) return null;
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

  /** Reserva: voz do aparelho, como era antes da narração neural. */
  const falarComVozDoAparelho = useCallback((texto: string) => {
    if (!synthSupported()) {
      setError('Não foi possível narrar este texto neste aparelho.');
      setStatus('idle');
      return;
    }
    modoRef.current = 'aparelho';
    const trechos = splitIntoChunks(texto, 220);
    const falarTrecho = (indice: number) => {
      if (cancelledRef.current) return;
      if (indice >= trechos.length) {
        modoRef.current = null;
        setStatus('idle');
        return;
      }
      const utterance = new SpeechSynthesisUtterance(trechos[indice]);
      utterance.lang = 'pt-BR';
      const voice = pickPtBrVoice(window.speechSynthesis.getVoices());
      if (voice) utterance.voice = voice;
      utterance.rate = rateRef.current;
      utterance.onend = () => falarTrecho(indice + 1);
      utterance.onerror = (event) => {
        if (cancelledRef.current) return;
        if (event.error === 'canceled' || event.error === 'interrupted') return;
        setError('Não foi possível narrar este texto neste aparelho.');
        setStatus('idle');
      };
      window.speechSynthesis.speak(utterance);
    };
    falarTrecho(0);
  }, []);

  const speak = useCallback(
    (rawText: string) => {
      const text = cleanSpeechText(rawText);
      if (!text) return;
      stop();
      cancelledRef.current = false;
      setError(null);
      setStatus('speaking');
      modoRef.current = 'neural';

      const trechos = splitIntoChunks(text, 1200);
      // Busca o próximo trecho enquanto o atual toca.
      let proximoAudio: Promise<Blob | null> = buscarAudioNeural(trechos[0], VOZ_NEURAL_PADRAO);

      const tocarTrecho = async (indice: number): Promise<void> => {
        if (cancelledRef.current) return;
        if (indice >= trechos.length) {
          modoRef.current = null;
          setStatus('idle');
          return;
        }
        const audio = await proximoAudio;
        if (cancelledRef.current) return;
        if (!audio) {
          // Falha ou limite mensal: o restante sai na voz do aparelho.
          falarComVozDoAparelho(trechos.slice(indice).join(' '));
          return;
        }
        if (indice + 1 < trechos.length) {
          proximoAudio = buscarAudioNeural(trechos[indice + 1], VOZ_NEURAL_PADRAO);
        }
        const url = URL.createObjectURL(audio);
        const elemento = new Audio(url);
        elemento.playbackRate = rateRef.current;
        audioRef.current = elemento;
        elemento.onended = () => {
          URL.revokeObjectURL(url);
          void tocarTrecho(indice + 1);
        };
        elemento.onerror = () => {
          URL.revokeObjectURL(url);
          if (!cancelledRef.current) {
            falarComVozDoAparelho(trechos.slice(indice).join(' '));
          }
        };
        try {
          await elemento.play();
        } catch {
          URL.revokeObjectURL(url);
          if (!cancelledRef.current) {
            falarComVozDoAparelho(trechos.slice(indice).join(' '));
          }
        }
      };

      void tocarTrecho(0);
    },
    [falarComVozDoAparelho, stop],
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
