import { useCallback, useEffect, useRef, useState } from 'react';

export type SpeechStatus = 'idle' | 'generating' | 'speaking' | 'paused';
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
/**
 * Teto do cache de áudio no aparelho (renovação PR3): sem teto, cada
 * trecho novo ficava guardado para sempre. Mantém os 80 trechos
 * ouvidos mais recentemente (LRU pelo carimbo X-Odr-Ouvido-Em) e
 * apaga os não ouvidos há mais de 30 dias. Trechos guardados antes
 * deste carimbo não têm data: contam como os mais antigos para o
 * teto, mas não são apagados só pela idade.
 */
const CACHE_AUDIO_MAX_TRECHOS = 80;
const CACHE_AUDIO_MAX_IDADE_MS = 30 * 24 * 60 * 60 * 1000;
const CABECALHO_OUVIDO_EM = 'X-Odr-Ouvido-Em';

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
 * chave Pix, códigos, rótulos de navegação ("ouvir", "clique aqui") e
 * rubricas entre colchetes ([...] e [*...*] são instrução de leitura,
 * nunca texto falado: somem inteiras), preservando o conteúdo
 * litúrgico, as orações, as leituras e as referências bíblicas
 * (Salmo 23, João 3:16).
 *
 * As quebras de parágrafo são preservadas (linha em branco vira
 * separador): a divisão em trechos respeita seção e parágrafo, então
 * uma oração fixa gera sempre o mesmo trecho e reaproveita o áudio já
 * guardado no aparelho, mesmo quando a leitura do dia muda.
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
  // Rubricas: tudo o que resta entre colchetes é instrução, não fala.
  texto = texto.replace(/\[\*?[^\]]*\]/g, ' ');

  const linhaNarravel = (original: string): string | null => {
    const linha = removerEnderecos(original)
      .trim()
      // Comando de navegação no fim da linha, depois de separador:
      // "NC 148, Santo! Santo! Santo! - Ouvir" vira só o título do hino.
      .replace(/[\s\-–—:·|]+(?:ouvir|assistir|clique aqui|abrir link|acessar)\.?$/i, '')
      .trim();
    if (!linha) return null;
    // Linha que era só um rótulo com endereço: "Pix: <chave>",
    // "Contato: <e-mail>", "Apoie o projeto: <link> ou <link>".
    const semEndereco = removerEnderecos(original).trim();
    if (
      semEndereco !== original.trim() &&
      /^(?:pix|chave pix|contato|e-?mail|site|link|instagram|youtube|apoie[^:]*|adquira[^:]*|compre[^:]*)\s*:\s*(?:ou|e)?$/i.test(
        semEndereco,
      )
    ) {
      return null;
    }
    // Linha que é só um comando de navegação não é narrada.
    if (ehRotuloDeAcao(linha)) return null;
    // Linha curta de entrada de link de hino ou vídeo, sem frase.
    if (
      linha.length <= 40 &&
      /^(?:▶\s*)?(?:ouvir|assistir)\b/i.test(linha) &&
      /\b(?:hino|c[âa]ntico|v[íi]deo|salmo cantado)\b/i.test(linha)
    ) {
      return null;
    }
    return linha;
  };

  // Parágrafos: linha em branco separa; linhas do mesmo parágrafo se
  // juntam com espaço, como antes.
  const paragrafos: string[][] = [[]];
  for (const original of texto.split('\n')) {
    if (!original.trim()) {
      if (paragrafos[paragrafos.length - 1].length > 0) paragrafos.push([]);
      continue;
    }
    const linha = linhaNarravel(original);
    if (linha) paragrafos[paragrafos.length - 1].push(linha);
  }

  return paragrafos
    .map((linhas) =>
      removerEnderecos(linhas.join(' '))
        .replace(/[*_#`>|▶]/g, ' ')
        // Símbolos e caracteres de controle que alguns sintetizadores
        // recusam (causa de erro em trechos longos de salmos): viram espaço.
        .replace(/[^\p{L}\p{N}\s.,;:!?()'"\u2013\u2014-]/gu, ' ')
        .replace(/\(\s*\)/g, ' ')
        .replace(/\s+([,.;:!?])/g, '$1')
        .replace(/([.!?])\1+/g, '$1')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter(Boolean)
    .join('\n\n');
}

/**
 * Divide o texto em trechos seguros para narração.
 *
 * Ordem de preferência: parágrafos e linhas, frases (. ! ? ;),
 * cláusulas separadas por vírgula ou dois-pontos, e por fim palavras.
 * Parágrafos nunca se misturam num trecho só: é isso que faz a parte
 * fixa do ofício reaproveitar o áudio em cache dia após dia.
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

let podandoCacheAudio = false;

/** Aplica o teto LRU/idade do cache de áudio. Nunca lança erro. */
async function podarCacheAudio(cache: Cache): Promise<void> {
  if (podandoCacheAudio) return;
  podandoCacheAudio = true;
  try {
    const chaves = await cache.keys();
    if (chaves.length <= CACHE_AUDIO_MAX_TRECHOS) {
      // Mesmo abaixo do teto, a idade é conferida de vez em quando:
      // só quando há trechos suficientes para valer a varredura.
      if (chaves.length < 20) return;
    }
    const agora = Date.now();
    const entradas: { pedido: Request; ouvidoEm: number | null }[] = [];
    for (const pedido of chaves) {
      const resposta = await cache.match(pedido);
      const carimbo = resposta?.headers.get(CABECALHO_OUVIDO_EM);
      const ouvidoEm = carimbo ? Number(carimbo) : null;
      entradas.push({ pedido, ouvidoEm: Number.isFinite(ouvidoEm) ? ouvidoEm : null });
    }
    const apagar = new Set<Request>();
    for (const entrada of entradas) {
      if (entrada.ouvidoEm !== null && agora - entrada.ouvidoEm > CACHE_AUDIO_MAX_IDADE_MS) {
        apagar.add(entrada.pedido);
      }
    }
    const restantes = entradas
      .filter((entrada) => !apagar.has(entrada.pedido))
      // Mais antigos primeiro; sem carimbo conta como o mais antigo.
      .sort((a, b) => (a.ouvidoEm ?? 0) - (b.ouvidoEm ?? 0));
    for (const entrada of restantes.slice(
      0,
      Math.max(0, restantes.length - CACHE_AUDIO_MAX_TRECHOS),
    )) {
      apagar.add(entrada.pedido);
    }
    await Promise.all([...apagar].map((pedido) => cache.delete(pedido)));
  } catch {
    // Podar é manutenção: falhar aqui nunca atrapalha a narração.
  } finally {
    podandoCacheAudio = false;
  }
}

function respostaAudioParaCache(audio: Blob): Response {
  return new Response(audio, {
    headers: {
      'Content-Type': 'audio/mpeg',
      [CABECALHO_OUVIDO_EM]: String(Date.now()),
    },
  });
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
      if (guardado) {
        const audio = await guardado.blob();
        // Renova o carimbo de uso (LRU) sem travar a narração.
        void cache
          .put(chaveCache, respostaAudioParaCache(audio))
          .then(() => podarCacheAudio(cache))
          .catch(() => undefined);
        return audio;
      }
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
        // Sem limite de tempo, uma chamada travada prendia a narração
        // para sempre naquele trecho: ela parava e não voltava sozinha.
        const controle = new AbortController();
        const limite = window.setTimeout(() => controle.abort(), 25000);
        try {
          resposta = await fetch('/api/tts', {
            method: 'POST',
            cache: 'no-store',
            signal: controle.signal,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: trecho, voice: voz, speakingRate: VELOCIDADE_NEURAL }),
          });
        } finally {
          window.clearTimeout(limite);
        }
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
        await cache.put(chaveCache, respostaAudioParaCache(audio));
        void podarCacheAudio(cache);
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
  /** Progresso da geração do áudio inteiro, enquanto status é 'generating'. */
  progress: { done: number; total: number } | null;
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
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const rateRef = useRef<SpeechRate>(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const modoRef = useRef<'neural' | 'aparelho' | null>(null);
  // Sessão da narração atual. Cada speak/stop troca o número, e toda
  // continuação assíncrona de uma sessão antiga se cala ao perceber
  // que não é mais a sessão vigente. Sem isso, tocar "Ouvir" de novo
  // (ou trocar de ofício) ressuscitava a narração anterior e as duas
  // vozes se misturavam.
  const sessaoRef = useRef(0);
  // Pausa pedida pela pessoa. A cadeia de trechos espera enquanto
  // estiver pausada, em vez de tocar por cima da pausa.
  const pausadoRef = useRef(false);
  const statusRef = useRef<SpeechStatus>('idle');

  const mudarStatus = useCallback((novo: SpeechStatus) => {
    statusRef.current = novo;
    setStatus(novo);
  }, []);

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

  const limparElemento = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
      audioRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    sessaoRef.current += 1;
    pausadoRef.current = false;
    modoRef.current = null;
    limparElemento();
    if (synthSupported()) window.speechSynthesis.cancel();
    setProgress(null);
    mudarStatus('idle');
  }, [limparElemento, mudarStatus]);

  // Ao desmontar (trocar de ofício, leitura ou aba), o áudio para.
  useEffect(() => stop, [stop]);

  // Permite stopAllSpeech parar esta narração ao trocar de aba.
  useEffect(() => {
    paradasAtivas.add(stop);
    return () => {
      paradasAtivas.delete(stop);
    };
  }, [stop]);

  // Se o navegador pausar o áudio sozinho (tela bloqueada, troca de
  // aplicativo), retoma quando a pessoa volta, sem precisar clicar.
  useEffect(() => {
    const aoVoltar = () => {
      if (document.visibilityState !== 'visible') return;
      if (statusRef.current !== 'speaking' || pausadoRef.current) return;
      const elemento = audioRef.current;
      if (elemento && elemento.paused && !elemento.ended) {
        void elemento.play().catch(() => undefined);
      }
    };
    document.addEventListener('visibilitychange', aoVoltar);
    return () => document.removeEventListener('visibilitychange', aoVoltar);
  }, []);

  /** Espera enquanto a pessoa mantém a narração pausada. */
  const esperarRetomada = useCallback(async (sessao: number): Promise<boolean> => {
    while (pausadoRef.current) {
      if (sessaoRef.current !== sessao) return false;
      await new Promise((resolve) => window.setTimeout(resolve, 250));
    }
    return sessaoRef.current === sessao;
  }, []);

  /**
   * Fala um único trecho com a voz do aparelho. Resolve true quando o
   * trecho termina e false quando o aparelho recusa aquele trecho.
   * Um erro num trecho nunca encerra a narração inteira: quem chama
   * decide pular para o próximo trecho.
   */
  const falarTrechoComVozDoAparelho = useCallback(
    (trecho: string, sessao: number): Promise<boolean> =>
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
        // Mas nunca retoma por cima de uma pausa pedida pela pessoa.
        const vigia = window.setInterval(() => {
          if (sessaoRef.current !== sessao) {
            terminar(false);
            return;
          }
          if (!pausadoRef.current && window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        }, 5000);
        const falarSubtrecho = () => {
          if (sessaoRef.current !== sessao) {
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
            if (sessaoRef.current !== sessao) {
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

  /**
   * Toca um trecho com a voz neural. Resolve 'ok' quando termina,
   * 'falhou' quando não deu para tocar (quem chama cai na voz do
   * aparelho) e 'cancelado' quando a sessão acabou no meio.
   *
   * Um vigia acompanha o progresso: se o navegador pausar ou travar
   * o áudio sozinho, ele tenta retomar; se o trecho não avançar por
   * 10 segundos, desiste dele e a narração segue, sem a pessoa
   * precisar clicar em nada.
   */
  const tocarTrechoNeural = useCallback(
    (audio: Blob, sessao: number): Promise<'ok' | 'falhou' | 'cancelado'> =>
      new Promise((resolve) => {
        const url = URL.createObjectURL(audio);
        const elemento = new Audio(url);
        elemento.playbackRate = rateRef.current;
        audioRef.current = elemento;
        modoRef.current = 'neural';
        let encerrado = false;
        let ultimoTempo = 0;
        let ultimoProgresso = Date.now();
        const terminar = (resultado: 'ok' | 'falhou' | 'cancelado') => {
          if (encerrado) return;
          encerrado = true;
          window.clearInterval(vigia);
          elemento.onended = null;
          elemento.onerror = null;
          URL.revokeObjectURL(url);
          if (audioRef.current === elemento) audioRef.current = null;
          resolve(resultado);
        };
        const vigia = window.setInterval(() => {
          if (sessaoRef.current !== sessao) {
            terminar('cancelado');
            return;
          }
          if (elemento.ended) {
            terminar('ok');
            return;
          }
          if (pausadoRef.current) {
            ultimoProgresso = Date.now();
            return;
          }
          if (elemento.currentTime > ultimoTempo + 0.2) {
            ultimoTempo = elemento.currentTime;
            ultimoProgresso = Date.now();
            return;
          }
          if (elemento.paused) {
            void elemento.play().catch(() => undefined);
          }
          if (Date.now() - ultimoProgresso > 10000) {
            terminar('falhou');
          }
        }, 1000);
        elemento.onended = () => terminar('ok');
        elemento.onerror = () => terminar('falhou');
        void elemento.play().catch(() => {
          if (sessaoRef.current !== sessao) {
            terminar('cancelado');
          } else if (!pausadoRef.current) {
            terminar('falhou');
          }
          // Pausado pela pessoa bem na hora de tocar: o vigia retoma
          // quando ela mandar continuar.
        });
      }),
    [],
  );

  const speak = useCallback(
    (rawText: string) => {
      const text = cleanSpeechText(rawText);
      if (!text) return;
      // Para qualquer outra narração do aplicativo antes de começar:
      // duas narrações nunca tocam ao mesmo tempo.
      stopAllSpeech();
      sessaoRef.current += 1;
      const sessao = sessaoRef.current;
      pausadoRef.current = false;
      setError(null);

      // Trechos por seção/parágrafo (cleanSpeechText preserva as
      // quebras e splitIntoChunks não mistura parágrafos): a parte
      // fixa do ofício gera sempre o mesmo trecho e bate no cache.
      const trechos = splitIntoChunks(text, 500);
      let algumTrechoFalado = false;

      // Fila progressiva (renovação PR3): antes o ofício inteiro era
      // gerado antes do primeiro som, gastando franquia mesmo se a
      // pessoa parasse no começo. Agora gera os 2 primeiros trechos,
      // começa a tocar e mantém 2 trechos gerados à frente do atual.
      // Parar a narração para também a geração do restante.
      mudarStatus('generating');
      setProgress({ done: 0, total: trechos.length });
      let concluidos = 0;
      let proximoParaGerar = 0;
      const promessas: (Promise<Blob | null> | null)[] = new Array(trechos.length).fill(null);
      const gerarAte = (limite: number) => {
        const ultimo = Math.min(limite, trechos.length - 1);
        while (proximoParaGerar <= ultimo) {
          if (sessaoRef.current !== sessao) return;
          const indice = proximoParaGerar;
          proximoParaGerar += 1;
          promessas[indice] = buscarAudioNeural(trechos[indice], VOZ_NEURAL_PADRAO).then(
            (audio) => {
              concluidos += 1;
              if (sessaoRef.current === sessao) {
                setProgress({ done: concluidos, total: trechos.length });
              }
              return audio;
            },
          );
        }
      };

      const tocarTrecho = async (indice: number): Promise<void> => {
        if (sessaoRef.current !== sessao) return;
        if (indice >= trechos.length) {
          modoRef.current = null;
          mudarStatus('idle');
          if (!algumTrechoFalado) {
            setError('Não foi possível narrar este texto neste aparelho.');
          }
          return;
        }
        if (!(await esperarRetomada(sessao))) return;
        // Mantém 2 trechos à frente gerando enquanto este toca.
        gerarAte(indice + 2);
        const audio = promessas[indice] ? await promessas[indice] : null;
        if (sessaoRef.current !== sessao) return;
        if (!(await esperarRetomada(sessao))) return;

        if (!audio) {
          // Falha ou limite mensal neste trecho: só ele sai na voz do
          // aparelho, e o próximo trecho tenta a voz neural de novo.
          const falou = await falarTrechoComVozDoAparelho(trechos[indice], sessao);
          if (falou) algumTrechoFalado = true;
          void tocarTrecho(indice + 1);
          return;
        }

        const resultado = await tocarTrechoNeural(audio, sessao);
        if (resultado === 'cancelado' || sessaoRef.current !== sessao) return;
        if (resultado === 'ok') {
          algumTrechoFalado = true;
        } else {
          const falou = await falarTrechoComVozDoAparelho(trechos[indice], sessao);
          if (falou) algumTrechoFalado = true;
        }
        void tocarTrecho(indice + 1);
      };

      void (async () => {
        // Só os 2 primeiros trechos antes do primeiro som.
        gerarAte(1);
        await Promise.all(promessas.slice(0, Math.min(2, trechos.length)));
        if (sessaoRef.current !== sessao) return;
        setProgress(null);
        mudarStatus('speaking');
        void tocarTrecho(0);
      })();
    },
    [esperarRetomada, falarTrechoComVozDoAparelho, mudarStatus, tocarTrechoNeural],
  );

  const pause = useCallback(() => {
    pausadoRef.current = true;
    if (modoRef.current === 'neural' && audioRef.current) {
      audioRef.current.pause();
    } else if (synthSupported()) {
      window.speechSynthesis.pause();
    }
    mudarStatus('paused');
  }, [mudarStatus]);

  const resume = useCallback(() => {
    pausadoRef.current = false;
    const elemento = audioRef.current;
    if (modoRef.current === 'neural' && elemento && !elemento.ended) {
      void elemento.play().catch(() => undefined);
    } else if (modoRef.current === 'aparelho' && synthSupported()) {
      window.speechSynthesis.resume();
    }
    // Se a cadeia está esperando o áudio do próximo trecho, limpar a
    // pausa já basta: ela toca sozinha quando o áudio chegar. Nunca
    // tocar de novo um elemento que já terminou, senão o trecho
    // anterior recomeça por cima da narração atual.
    mudarStatus('speaking');
  }, [mudarStatus]);

  const setRate = useCallback((next: SpeechRate) => {
    rateRef.current = next;
    setRateState(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  }, []);

  return {
    status,
    progress,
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
