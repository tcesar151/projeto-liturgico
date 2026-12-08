import { useCallback, useEffect, useRef, useState } from 'react';

export type SpeechStatus = 'idle' | 'speaking' | 'paused';
export type SpeechRate = 0.8 | 1 | 1.25;

export const SPEECH_RATES: SpeechRate[] = [0.8, 1, 1.25];

function isSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** Para o áudio em qualquer lugar do aplicativo (ex.: ao trocar de aba). */
export function stopAllSpeech(): void {
  if (isSupported()) window.speechSynthesis.cancel();
}

/** Limpa marcações litúrgicas e links para a narração sair só com o texto. */
export function cleanSpeechText(raw: string): string {
  return raw
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/[*_#`>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Divide o texto em trechos curtos: a síntese de voz falha com falas longas. */
function splitIntoChunks(text: string, maxLength = 220): string[] {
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
  const chunksRef = useRef<string[]>([]);
  const indexRef = useRef(0);
  const cancelledRef = useRef(false);
  const rateRef = useRef<SpeechRate>(1);

  useEffect(() => {
    if (!isSupported()) return;
    const refresh = () => {
      setHasPtBrVoice(pickPtBrVoice(window.speechSynthesis.getVoices()) !== null);
    };
    refresh();
    window.speechSynthesis.addEventListener('voiceschanged', refresh);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', refresh);
    };
  }, []);

  const speakChunk = useCallback((chunkIndex: number) => {
    const synth = window.speechSynthesis;
    const chunks = chunksRef.current;
    if (cancelledRef.current || chunkIndex >= chunks.length) {
      if (!cancelledRef.current) setStatus('idle');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(chunks[chunkIndex]);
    utterance.lang = 'pt-BR';
    const voice = pickPtBrVoice(synth.getVoices());
    if (voice) utterance.voice = voice;
    utterance.rate = rateRef.current;
    utterance.onend = () => {
      indexRef.current = chunkIndex + 1;
      speakChunk(chunkIndex + 1);
    };
    utterance.onerror = (event) => {
      if (cancelledRef.current) return;
      if (event.error === 'canceled' || event.error === 'interrupted') return;
      setError('Não foi possível narrar este texto neste aparelho.');
      setStatus('idle');
    };
    synth.speak(utterance);
  }, []);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    if (isSupported()) window.speechSynthesis.cancel();
    setStatus('idle');
  }, []);

  // Ao desmontar (trocar de ofício, leitura ou aba), o áudio para.
  useEffect(() => stop, [stop]);

  const speak = useCallback(
    (rawText: string) => {
      if (!isSupported()) {
        setError('A narração por voz não é suportada neste navegador.');
        return;
      }
      const text = cleanSpeechText(rawText);
      if (!text) return;
      stop();
      cancelledRef.current = false;
      chunksRef.current = splitIntoChunks(text);
      indexRef.current = 0;
      setError(null);
      setStatus('speaking');
      speakChunk(0);
    },
    [speakChunk, stop],
  );

  const pause = useCallback(() => {
    if (!isSupported()) return;
    window.speechSynthesis.pause();
    setStatus('paused');
  }, []);

  const resume = useCallback(() => {
    if (!isSupported()) return;
    window.speechSynthesis.resume();
    setStatus('speaking');
  }, []);

  const setRate = useCallback((next: SpeechRate) => {
    rateRef.current = next;
    setRateState(next);
  }, []);

  return {
    status,
    supported: isSupported(),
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
