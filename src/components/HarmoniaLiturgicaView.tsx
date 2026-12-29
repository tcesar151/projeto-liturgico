import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HARMONIA_LITURGICA } from '../data/harmoniaLiturgica';
import { LiturgicalText } from './LiturgicalMark';
import { HarmoniaHinosTempo } from './HarmoniaHinos';
import type { FontSizeOption } from '../context/AppStateContext';
import { HARMONIA_ABRIR_KEY } from './EstacaoDoutrinaCard';

interface Props {
  fontSize: FontSizeOption;
  onOpenDocument: (docId: string, sectionId: string) => void;
}

/**
 * Harmonia Litúrgica das Confissões: tempos e datas do ano cristão com
 * trechos confessionais, sugestões doutrinárias e notas de ensino.
 * Pensada para pastores e quem ensina na igreja.
 */
export function HarmoniaLiturgicaView({ fontSize, onOpenDocument }: Props) {
  const [openId, setOpenId] = useState<string | null>(() => {
    // Fase 44: o botão "Ver na Harmonia" de uma estação pede a abertura
    // já na entrada correspondente.
    try {
      const pedido = sessionStorage.getItem(HARMONIA_ABRIR_KEY);
      if (pedido) {
        sessionStorage.removeItem(HARMONIA_ABRIR_KEY);
        if (HARMONIA_LITURGICA.some((e) => e.id === pedido)) return pedido;
      }
    } catch {
      // Sem sessionStorage, abre na primeira entrada.
    }
    return HARMONIA_LITURGICA[0]?.id ?? null;
  });

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#C9A227]/50 bg-[#F9F6EE] dark:bg-[#142030] p-5 sm:p-6 space-y-2 odr-sombra-suave">
        <p className="text-xs uppercase tracking-[0.14em] font-bold text-[#8A6D1B] dark:text-[#C9A227]">
          Nova área
        </p>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4]">
          Harmonia Litúrgica das Confissões
        </h2>
        <p className="text-sm sm:text-base text-stone-700 dark:text-[#D8D0C0]">
          Os tempos e as datas mais importantes do ano cristão, com trechos
          das confissões, sugestões doutrinárias e notas práticas para
          pastores e quem ensina na igreja. Toque em um tempo para abrir.
        </p>
      </div>

      {HARMONIA_LITURGICA.map((entry) => {
        const open = openId === entry.id;
        return (
          <section
            key={entry.id}
            className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] odr-sombra-suave overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : entry.id)}
              className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-left"
            >
              <span className="min-w-0">
                <span className="block font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4]">
                  {entry.title}
                </span>
                <span className="block text-sm text-stone-600 dark:text-[#BDB3A1]">
                  {entry.theme} · {entry.dates}
                </span>
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#8A6D1B] dark:text-[#C9A227] transition-transform ${open ? 'rotate-180' : ''}`}
              />
            </button>

            {open && (
              <div className="px-5 sm:px-6 pb-6 space-y-5">
                <LiturgicalText content={entry.intro} fontSize={fontSize} />

                <div className="rounded-xl bg-[#F6F1E6] dark:bg-[#0D1520]/60 border border-[#C9A227]/40 p-4 space-y-2">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#8A6D1B] dark:text-[#C9A227]">
                    Sugestões doutrinárias
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base text-stone-800 dark:text-[#D8D0C0]">
                    {entry.suggestions.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#8A6D1B] dark:text-[#C9A227] pt-2">
                    Notas para ensinar
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base text-stone-800 dark:text-[#D8D0C0]">
                    {entry.teachingNotes.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <p className="text-sm text-stone-600 dark:text-[#BDB3A1] pt-1">
                    {entry.lectionary}
                  </p>
                </div>

                <HarmoniaHinosTempo tempoId={entry.id} />

                <div className="space-y-4">
                  <h3 className="font-serif text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                    Trechos das confissões
                  </h3>
                  {entry.excerpts.map((ex) => (
                    <div
                      key={`${entry.id}-${ex.docId}-${ex.sectionId}`}
                      className="rounded-xl border border-stone-200/70 dark:border-slate-800/70 bg-stone-50 dark:bg-[#0D1520]/50 p-4 space-y-2"
                    >
                      <div className="font-serif">
                        <LiturgicalText content={`“${ex.quote}”`} fontSize={fontSize} />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-stone-700 dark:text-[#D8D0C0]">
                          {ex.ref}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenDocument(ex.docId, ex.sectionId)}
                          className="text-sm font-bold text-stone-800 dark:text-[#D8D0C0] underline decoration-stone-500/80 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 min-h-[44px] inline-flex items-center px-2 -mx-2"
                        >
                          Ler o texto integral
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {entry.subtopics && entry.subtopics.length > 0 && (
                  <div className="space-y-5">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                      Roteiro de ensino do período
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-[#BDB3A1]">
                      Como este tempo dura quase metade do ano, ele foi dividido
                      em blocos doutrinários para ensinar semana a semana, com
                      trechos das confissões em cada bloco.
                    </p>
                    {entry.subtopics.map((sub) => (
                      <div
                        key={sub.title}
                        className="rounded-xl border border-[#C9A227]/40 bg-[#F9F6EE] dark:bg-[#0D1520]/60 p-4 space-y-3"
                      >
                        <div>
                          <h4 className="font-serif text-base font-bold text-stone-950 dark:text-[#F4EFE4]">
                            {sub.title}
                          </h4>
                          <p className="text-xs uppercase tracking-wide font-bold text-[#8A6D1B] dark:text-[#C9A227]">
                            {sub.period}
                          </p>
                        </div>
                        <LiturgicalText content={sub.intro} fontSize={fontSize} />
                        <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base text-stone-800 dark:text-[#D8D0C0]">
                          {sub.suggestions.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                        <div className="space-y-3">
                          {sub.excerpts.map((ex) => (
                            <div
                              key={`${sub.title}-${ex.docId}-${ex.sectionId}`}
                              className="rounded-xl border border-stone-200/70 dark:border-slate-800/70 bg-white dark:bg-[#142030] p-4 space-y-2"
                            >
                              <div className="font-serif">
                                <LiturgicalText content={`“${ex.quote}”`} fontSize={fontSize} />
                              </div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm font-bold text-stone-700 dark:text-[#D8D0C0]">
                                  {ex.ref}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onOpenDocument(ex.docId, ex.sectionId)}
                                  className="text-sm font-bold text-stone-800 dark:text-[#D8D0C0] underline decoration-stone-500/80 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 min-h-[44px] inline-flex items-center px-2 -mx-2"
                                >
                                  Ler o texto integral
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
