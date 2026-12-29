import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { EstacaoDoutrina } from '../data/estacoesDoutrina';

/** Chave de passagem para a Harmonia abrir já na estação pedida. */
export const HARMONIA_ABRIR_KEY = 'odr_harmonia_abrir';

export function pedirAbrirHarmonia(harmoniaId: string): void {
  try {
    sessionStorage.setItem(HARMONIA_ABRIR_KEY, harmoniaId);
  } catch {
    // Sem sessionStorage, a Harmonia abre na primeira entrada.
  }
}

interface Props {
  estacao: EstacaoDoutrina;
  /** Navega para a Harmonia Litúrgica das Confissões. */
  onVerHarmonia: () => void;
  /** Sem o parágrafo "o que agrega" (uso dentro do detalhe do domingo). */
  compacto?: boolean;
}

/**
 * Cartão "Doutrinas desta estação / Leituras que predominam" (Fase 44),
 * usado no calendário litúrgico e no Lecionário Reformado Completo.
 * Os dados vêm de src/data/estacoesDoutrina.ts; os trechos literais
 * ficam na Harmonia, acessível pelo botão.
 */
export const EstacaoDoutrinaCard: React.FC<Props> = ({
  estacao,
  onVerHarmonia,
  compacto = false,
}) => (
  <div className="space-y-3">
    {!compacto && (
      <p className="text-sm sm:text-base leading-relaxed text-stone-700 dark:text-[#D8D0C0]">
        {estacao.agrega}
      </p>
    )}

    <div className="space-y-1.5">
      <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-[#F4EFE4]">
        Doutrinas desta estação
      </h4>
      <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed text-stone-700 dark:text-[#D8D0C0]">
        {estacao.doutrinas.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <p className="text-xs leading-relaxed text-stone-500 dark:text-[#BDB3A1]">
        Conferido nos trechos de documentos confessionais de cada domingo
        desta estação no Lecionário Reformado.
      </p>
    </div>

    <div className="space-y-1.5">
      <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-[#F4EFE4]">
        Leituras que predominam
      </h4>
      <p className="text-sm leading-relaxed text-stone-700 dark:text-[#D8D0C0]">
        {estacao.leituras}
      </p>
    </div>

    <button
      type="button"
      onClick={() => {
        pedirAbrirHarmonia(estacao.harmoniaId);
        onVerHarmonia();
      }}
      className="min-h-[44px] px-4 rounded-xl border border-[#C9A227]/60 bg-[#F9F6EE] dark:bg-[#0D1520]/60 hover:border-[#C9A227] text-xs sm:text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center gap-1.5 transition-colors"
    >
      <span>Ver na Harmonia: {estacao.harmoniaTitulo}</span>
      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </button>
  </div>
);
