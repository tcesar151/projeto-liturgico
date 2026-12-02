import React, { useEffect, useMemo } from 'react';
import { BookOpen, X } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { resolveReadingListFromText } from '../lib/bibleRepository';
import { BiblicalReadingCard } from './BiblicalReadingCard';
import { LiturgicalText } from './LiturgicalMark';

export const BibleReferenceModal: React.FC = () => {
  const {
    activeBibleReference,
    closeBibleReference,
    bibleDataset,
    bibleLoading,
    customPsalmCollects,
    fontSize,
  } = useAppState();

  useEffect(() => {
    if (!activeBibleReference) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeBibleReference();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeBibleReference, closeBibleReference]);

  const readings = useMemo(() => {
    if (!activeBibleReference) return [];
    return resolveReadingListFromText(
      bibleDataset,
      activeBibleReference,
      'inline',
      'Leitura Bíblica',
      customPsalmCollects
    );
  }, [activeBibleReference, bibleDataset, customPsalmCollects]);

  if (!activeBibleReference) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Leitura bíblica: ${activeBibleReference}`}
      onClick={closeBibleReference}
    >
      <div
        className="w-full max-w-2xl bg-[#FBF9F5] dark:bg-[#111A27] border border-stone-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[86vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-stone-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <BookOpen className="w-4 h-4 text-stone-600 dark:text-stone-300 shrink-0" />
            <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50 truncate">
              {activeBibleReference}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeBibleReference}
            aria-label="Fechar leitura bíblica"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 space-y-5">
          {readings.map((reading) => (
            <div key={reading.id} className="space-y-3">
              <BiblicalReadingCard
                reading={reading}
                headingOverride={reading.psalmNumbers?.length ? 'Leitura do Salmo' : 'Leitura Bíblica'}
                defaultExpanded
                loading={bibleLoading}
              />

              {reading.psalmCollects &&
                reading.psalmCollects.map((col) => (
                  <div
                    key={col.psalm}
                    className="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 space-y-2"
                  >
                    <h3 className="text-sm font-bold text-stone-950 dark:text-stone-50">
                      {col.title}
                    </h3>
                    <LiturgicalText content={col.collect} fontSize={fontSize} />
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
