import React from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { SPEECH_RATES, useSpeech, type SpeechRate } from '../lib/speech';

interface AudioControlsProps {
  /** Texto litúrgico/bíblico a narrar, na ordem certa (sem links). */
  text: string;
  label?: string;
  className?: string;
}

/**
 * Controles de áudio com SpeechSynthesis do navegador (pt-BR, sem custo).
 * Ouvir / Pausar / Retomar / Parar + velocidade 0.8x, 1x ou 1.25x.
 * Para sozinho ao desmontar (troca de ofício, leitura ou aba).
 */
export const AudioControls: React.FC<AudioControlsProps> = ({
  text,
  label = 'Ouvir',
  className = '',
}) => {
  const { status, supported, hasPtBrVoice, error, rate, setRate, speak, pause, resume, stop } =
    useSpeech();

  if (!supported) {
    return (
      <span className={`text-xs text-stone-500 dark:text-stone-400 ${className}`}>
        Áudio não suportado neste navegador.
      </span>
    );
  }

  const speaking = status === 'speaking';
  const paused = status === 'paused';

  return (
    <span className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={() => {
          if (speaking) pause();
          else if (paused) resume();
          else speak(text);
        }}
        aria-label={speaking ? 'Pausar narração' : paused ? 'Retomar narração' : 'Ouvir narração'}
        className={`min-h-[40px] px-3.5 rounded-xl border flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
          speaking || paused
            ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100'
            : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-stone-700 dark:text-stone-300 hover:border-stone-400'
        }`}
      >
        {speaking ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
        <span>{speaking ? 'Pausar' : paused ? 'Retomar' : label}</span>
      </button>

      {(speaking || paused) && (
        <button
          type="button"
          onClick={stop}
          aria-label="Parar narração"
          className="min-h-[40px] px-3 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs font-bold text-stone-700 dark:text-stone-300 hover:border-stone-400 inline-flex items-center gap-1.5"
        >
          <Square className="w-3.5 h-3.5" />
          <span>Parar</span>
        </button>
      )}

      {(speaking || paused) && (
        <label className="inline-flex items-center gap-1 text-xs font-bold text-stone-600 dark:text-stone-400">
          <span className="sr-only">Velocidade da narração</span>
          <select
            value={rate}
            onChange={(e) => setRate(Number(e.target.value) as SpeechRate)}
            aria-label="Velocidade da narração"
            className="min-h-[40px] px-2 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-xs font-bold text-stone-700 dark:text-stone-300"
          >
            {SPEECH_RATES.map((r) => (
              <option key={r} value={r}>
                {r === 1 ? '1x' : `${r}x`}
              </option>
            ))}
          </select>
        </label>
      )}

      {!hasPtBrVoice && !speaking && !paused && (
        <span className="text-[11px] text-stone-500 dark:text-stone-400">
          Nenhuma voz em português encontrada neste aparelho.
        </span>
      )}
      {error && (
        <span className="text-[11px] font-bold text-red-700 dark:text-red-400">{error}</span>
      )}
      {(speaking || paused) && (
        <span className="text-[11px] text-stone-500 dark:text-stone-400 flex items-center gap-1">
          <Play className="w-3 h-3" />
          {paused ? 'Narração pausada' : 'Narrando em português…'}
        </span>
      )}
    </span>
  );
};
