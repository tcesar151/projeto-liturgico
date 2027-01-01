import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { TurnoOficioAnual } from '../data/cicloOficioAnual';

// Fase 4 do Lecionário Reformado Anual, marca 1 A e B do Tiago: a
// opção "Ler Ofício com lecionário anual" entra nos dois lugares, no
// cartão do ofício existente e dentro do ofício já aberto. Ao tocar,
// a pessoa escolhe Manhã ou Noite e cai direto no ofício anual do dia.
export const LerOficioAnualOpcao: React.FC<{
  onOpenAnual: (turno: TurnoOficioAnual) => void;
  /** 'cartao' nos cartões da lista; 'oficio' dentro do ofício aberto. */
  variante?: 'cartao' | 'oficio';
}> = ({ onOpenAnual, variante = 'cartao' }) => {
  const [aberto, setAberto] = useState(false);

  const escolha = aberto && (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onOpenAnual('manha')}
        className="flex-1 min-w-[120px] min-h-[44px] px-4 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center justify-center gap-2"
      >
        <span>Manhã</span>
        <ArrowRight className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onOpenAnual('noite')}
        className="flex-1 min-w-[120px] min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center justify-center gap-2"
      >
        <span>Noite</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );

  if (variante === 'oficio') {
    return (
      <div className="w-full max-w-2xl space-y-2">
        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          className="w-full min-h-[52px] rounded-2xl border border-stone-300/90 dark:border-slate-700 bg-white dark:bg-[#142030] px-5 py-3 flex items-center gap-3.5 text-left odr-sombra-suave odr-toque"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-sm sm:text-base font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
              Ler Ofício com lecionário anual
            </span>
          </span>
          <ChevronDown
            className={`w-5 h-5 shrink-0 text-stone-500 dark:text-[#BDB3A1] transition-transform ${
              aberto ? 'rotate-180' : ''
            }`}
          />
        </button>
        {escolha}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 hover:border-stone-400 text-xs sm:text-sm font-medium text-stone-700 dark:text-[#D8D0C0] flex items-center justify-between transition-colors"
      >
        <span>Ler Ofício com lecionário anual</span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform ${aberto ? 'rotate-180' : ''}`}
        />
      </button>
      {escolha}
    </div>
  );
};
