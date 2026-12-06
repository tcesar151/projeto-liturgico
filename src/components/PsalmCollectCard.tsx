import React from 'react';
import { FontSizeOption } from '../context/AppStateContext';
import { getPsalmCollectsByNumbers } from '../lib/bibleRepository';
import { LiturgicalText } from './LiturgicalMark';

interface PsalmCollectCardProps {
  psalm: number;
  collectText?: string;
  fontSize: FontSizeOption;
  readingMode?: boolean;
  showPsalmNumber?: boolean;
  serifProse?: boolean;
  variant?: 'default' | 'compact' | 'plain';
}

/**
 * Componente único e somente leitura para exibição da Coleta dos Salmos
 * (Plano de 2 meses, página Salmos, Lecionário, Hoje e Modal de Referências).
 * Padroniza o rótulo como "Coleta" e lê diretamente de PSALM_COLLECTS em src/data/psalms.ts.
 */
export const PsalmCollectCard: React.FC<PsalmCollectCardProps> = ({
  psalm,
  collectText,
  fontSize,
  readingMode = false,
  showPsalmNumber = false,
  serifProse = false,
  variant = 'default',
}) => {
  const resolvedText =
    collectText ?? getPsalmCollectsByNumbers([psalm])[0]?.collect ?? 'Coleta não cadastrada';

  if (variant === 'plain') {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <h3 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-700 dark:text-stone-300">
            Coleta
          </h3>
          {showPsalmNumber && (
            <span className="text-xs font-bold text-stone-500 dark:text-stone-400">
              · Salmo {psalm}
            </span>
          )}
        </div>
        <LiturgicalText
          content={resolvedText}
          fontSize={fontSize}
          readingMode={readingMode}
          serifProse={serifProse}
        />
      </div>
    );
  }

  const containerClass =
    variant === 'compact'
      ? 'rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-[#F7F4EC]/75 dark:bg-slate-900/55 p-3.5 sm:p-4 space-y-1.5'
      : 'rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-[#F7F4EC]/75 dark:bg-slate-900/55 p-4 space-y-1.5';

  return (
    <div className={containerClass}>
      <div className="flex items-center gap-2">
        <h4 className="text-xs sm:text-sm uppercase tracking-[0.1em] font-bold text-stone-950 dark:text-stone-50">
          Coleta
        </h4>
        {showPsalmNumber && (
          <span className="text-xs font-bold text-stone-500 dark:text-stone-400">
            · Salmo {psalm}
          </span>
        )}
      </div>
      <LiturgicalText
        content={resolvedText}
        fontSize={fontSize}
        readingMode={readingMode}
        serifProse={serifProse}
      />
    </div>
  );
};
