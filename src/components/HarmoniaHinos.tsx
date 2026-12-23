import React from 'react';
import { ArrowRight, ExternalLink, Music } from 'lucide-react';
import {
  HARMONIA_HINOS_NOTA,
  TEMA_HINOS,
  TEMPO_HINOS,
  type HymnSuggestion,
} from '../data/harmoniaHinos';

/**
 * Bloco expansível "Hinos e cânticos sugeridos", usado na Harmonia
 * Litúrgica (por tempo do ano cristão) e na Harmonia Temática (por tema).
 * As faixas vêm do Guia Litúrgico Reformado; os links, somente do
 * Cancioneiro Salmos e Cânticos do aplicativo.
 */
export function HarmoniaHinos({ sugestoes }: { sugestoes?: HymnSuggestion[] }) {
  if (!sugestoes || sugestoes.length === 0) return null;

  return (
    <details className="rounded-xl border border-[#C9A227]/40 bg-[#F9F6EE] dark:bg-[#0D1520]/60 p-4">
      <summary className="text-sm font-bold uppercase tracking-wide text-[#8A6D1B] dark:text-[#C9A227] cursor-pointer min-h-[44px] flex items-center gap-2">
        <Music className="w-4 h-4 shrink-0" />
        Hinos e cânticos sugeridos
      </summary>
      <div className="pt-3 space-y-3">
        <p className="text-sm text-stone-600 dark:text-[#BDB3A1]">
          {HARMONIA_HINOS_NOTA}
        </p>
        <ul className="space-y-3">
          {sugestoes.map((s) => (
            <li
              key={`${s.fonte}-${s.referencia}`}
              className="text-sm sm:text-base text-stone-800 dark:text-[#D8D0C0]"
            >
              <span className="font-bold">{s.fonte}:</span> {s.referencia}
              {s.nota && (
                <span className="block text-sm text-stone-600 dark:text-[#BDB3A1] mt-0.5">
                  {s.nota}
                </span>
              )}
              {s.links && s.links.length > 0 && (
                <span className="flex flex-wrap gap-2 mt-2">
                  {s.links.map((link) => (
                    <a
                      key={`${link.numero}-${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-[#142030] text-xs sm:text-sm font-bold text-stone-800 dark:text-[#D8D0C0] inline-flex items-center gap-1.5"
                    >
                      <span>
                        {link.numero ? `${link.numero} · ` : ''}
                        {link.titulo}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ))}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

/** Atalho para a Harmonia Litúrgica, por tempo do ano cristão. */
export function HarmoniaHinosTempo({ tempoId }: { tempoId: string }) {
  return <HarmoniaHinos sugestoes={TEMPO_HINOS[tempoId]} />;
}

/** Atalho para a Harmonia Temática, por tema das confissões. */
export function HarmoniaHinosTema({ temaId }: { temaId: string }) {
  return <HarmoniaHinos sugestoes={TEMA_HINOS[temaId]} />;
}

/**
 * Botão de atalho para a Harmonia das Confissões, usado no Calendário,
 * no Lecionário, em Entendendo o Calendário e na Liturgia Comum.
 */
export function HarmoniaAtalho({
  texto,
  onClick,
}: {
  texto: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full min-h-[52px] px-4 py-3 rounded-2xl border border-[#C9A227]/50 bg-[#F9F6EE] dark:bg-[#142030] text-left text-sm sm:text-base font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center justify-between gap-3 odr-sombra-suave"
    >
      <span>{texto}</span>
      <ArrowRight className="w-5 h-5 shrink-0 text-[#8A6D1B] dark:text-[#C9A227]" />
    </button>
  );
}
