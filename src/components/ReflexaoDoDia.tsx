import React, { useState } from 'react';
import { BookOpen, ChevronDown, Info, X } from 'lucide-react';
import { ReflexaoDiaria } from '../data/reflexoesDiarias';
import { FontSizeOption } from '../context/AppStateContext';
import { getProseTextClass } from './LiturgicalMark';

// Fase 13 — "Reflexão do dia": meditação diária de O Ciclo Diário
// (The Daily Round), levemente adaptada, exibida na tela inicial depois
// das opções de ofício. O botão "Sobre as reflexões" fica acima da
// reflexão do dia, com o texto fixo definido pelo autor.

const SOBRE_AS_REFLEXOES =
  'As reflexões diárias deste aplicativo são baseadas no livro inglês do século XIX "The Daily Round: Meditation, Prayer and Praise Adapted to the Course of the Christian Year" (publicado por volta de 1880–1885, de domínio público). A obra é de origem anglicana e foi publicada anonimamente no contexto da piedade da Igreja da Inglaterra da época. Elas foram levemente adaptadas para melhorar harmonia com a doutrina Reformada.';

interface ReflexaoDoDiaProps {
  reflexao: ReflexaoDiaria;
  fontSize: FontSizeOption;
}

export const ReflexaoDoDia: React.FC<ReflexaoDoDiaProps> = ({ reflexao, fontSize }) => {
  const [sobreOpen, setSobreOpen] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const proseClass = getProseTextClass(fontSize);

  return (
    <section
      aria-label="Reflexão do dia"
      className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 sm:p-6 space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Reflexão do dia</span>
        </span>
        <button
          type="button"
          onClick={() => setSobreOpen(true)}
          className="min-h-[36px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
          <span>Sobre as reflexões</span>
        </button>
      </div>

      <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50 leading-snug">
        {reflexao.titulo}
      </h3>

      <blockquote className="border-l-2 border-amber-700/60 dark:border-amber-500/50 pl-3.5 py-0.5">
        <p className={`font-serif italic text-stone-800 dark:text-stone-200 leading-relaxed ${proseClass}`}>
          {reflexao.verso}
        </p>
        {reflexao.referencia && (
          <cite className="block mt-1 text-xs font-bold not-italic text-stone-500 dark:text-stone-400">
            {reflexao.referencia}
          </cite>
        )}
      </blockquote>

      {expanded && (
        <div className={`space-y-3.5 text-stone-700 dark:text-stone-300 leading-relaxed ${proseClass}`}>
          <p>{reflexao.exposicao}</p>
          <p>{reflexao.aplicacao}</p>
          <div>
            <h4 className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold mb-1.5">
              Oração
            </h4>
            <p className="font-serif italic">{reflexao.oracao}</p>
          </div>
          {reflexao.hino && (
            <div>
              <h4 className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold mb-1.5">
                Hino
              </h4>
              <p className="font-serif italic whitespace-pre-line">{reflexao.hino}</p>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="min-h-[40px] px-3.5 rounded-xl bg-[#F7F4EC] dark:bg-slate-900/70 hover:bg-[#EFEADF] dark:hover:bg-slate-800 text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-200 inline-flex items-center gap-2 transition-colors"
      >
        <span>{expanded ? 'Recolher a reflexão' : 'Ler a reflexão'}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>

      {sobreOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Sobre as reflexões"
          onClick={() => setSobreOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#FBF9F5] dark:bg-[#111A27] border border-stone-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[86vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-stone-200/80 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <BookOpen className="w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0" />
                <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50 leading-snug">
                  Sobre as reflexões
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSobreOpen(false)}
                aria-label="Fechar"
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-4 sm:p-6 text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
              <p>{SOBRE_AS_REFLEXOES}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
