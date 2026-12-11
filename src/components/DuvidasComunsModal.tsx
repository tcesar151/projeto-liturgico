import React, { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle, X } from 'lucide-react';
import {
  DUVIDAS_COMUNS_INTRODUCAO,
  DUVIDAS_COMUNS_PARTES,
  DUVIDAS_COMUNS_TITULO,
} from '../data/duvidasComuns';
import { BibleRefText } from './LiturgicalMark';

interface DuvidasComunsModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Fase 8 — "Dúvidas comuns": por que seguir uma liturgia?
 * Mesmo padrão visual do modal "O que é um ofício?" (HojePage).
 * Introdução sempre visível; perguntas em sanfona, fechadas por padrão.
 * Referências bíblicas clicáveis via BibleRefText (texto integral ARA local).
 */
export const DuvidasComunsModal: React.FC<DuvidasComunsModalProps> = ({
  open,
  onClose,
}) => {
  const [aberta, setAberta] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Dúvidas comuns"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FBF9F5] dark:bg-[#111A27] border border-stone-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[86vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-stone-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <HelpCircle className="w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0" />
            <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50 leading-snug">
              Dúvidas comuns
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar dúvidas comuns"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 space-y-5 text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
          <div className="space-y-2">
            <p className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-stone-50 leading-snug">
              {DUVIDAS_COMUNS_TITULO}
            </p>
            <p>{DUVIDAS_COMUNS_INTRODUCAO}</p>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
              Toque em uma pergunta para ler a resposta. As referências bíblicas
              abrem o texto integral no aplicativo.
            </p>
          </div>

          {DUVIDAS_COMUNS_PARTES.map((parte, parteIdx) => (
            <section key={parte.titulo} className="space-y-2.5">
              <h3 className="text-xs uppercase tracking-[0.14em] font-bold text-stone-500 dark:text-stone-400 pt-1">
                {parte.titulo}
              </h3>
              <div className="space-y-2">
                {parte.perguntas.map((duvida, idx) => {
                  const chave = `${parteIdx}-${idx}`;
                  const estaAberta = aberta === chave;
                  return (
                    <div
                      key={chave}
                      className="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setAberta(estaAberta ? null : chave)}
                        aria-expanded={estaAberta}
                        className="w-full min-h-[48px] px-4 py-3 flex items-start justify-between gap-3 text-left"
                      >
                        <span className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 leading-snug">
                          {parteIdx * 5 + idx + 1}. {duvida.pergunta}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 mt-1 shrink-0 text-stone-500 dark:text-stone-400 transition-transform ${
                            estaAberta ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {estaAberta && (
                        <div className="px-4 pb-4 pt-0 text-sm sm:text-base leading-relaxed border-t border-stone-100 dark:border-slate-800/70">
                          <p className="pt-3">
                            <BibleRefText text={duvida.resposta} />
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="px-4 sm:px-6 py-4 border-t border-stone-200/80 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[48px] px-5 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
