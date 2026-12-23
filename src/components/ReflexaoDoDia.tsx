import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ReflexaoDiaria } from '../data/reflexoesDiarias';
import { LiturgicalSymbolIcon } from './LiturgicalSymbols';

// Fase 14 — cartão da Reflexão do dia na tela inicial, depois das
// opções de ofício. A reflexão não fica mais expandida na tela de
// início: o cartão mostra o título do dia e o botão "Ler reflexão de
// hoje", que abre a tela dedicada da reflexão (ReflexaoReader), no
// mesmo padrão dos ofícios.

interface ReflexaoDoDiaProps {
  reflexao: ReflexaoDiaria;
  onOpen: () => void;
}

export const ReflexaoDoDia: React.FC<ReflexaoDoDiaProps> = ({ reflexao, onOpen }) => {
  return (
    <section
      aria-label="Reflexão do dia"
      className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3"
    >
      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
        <span className="text-[#9A7B14] dark:text-[#C9A227]">
          <LiturgicalSymbolIcon symbol="rosa-lutero" className="w-5 h-5" />
        </span>
        <span>Reflexão do dia</span>
      </span>

      <button
        type="button"
        onClick={onOpen}
        className="w-full min-h-[56px] p-3.5 rounded-xl bg-[#F9F6EE] dark:bg-[#0D1520]/60 hover:bg-[#F6F1E6] dark:hover:bg-[#1B2B40]/80 text-left transition-colors flex items-center justify-between gap-2"
      >
        <div className="min-w-0">
          <div className="text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
            Ler reflexão de hoje
          </div>
          <div className="text-xs text-stone-500 dark:text-[#BDB3A1] leading-snug mt-0.5">
            {reflexao.titulo}
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
      </button>
    </section>
  );
};
