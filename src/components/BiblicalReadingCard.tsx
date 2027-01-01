import React, { useId, useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { FontSizeOption, useAppState } from '../context/AppStateContext';
import { BiblicalReading, ResolvedBibleVerse } from '../data/types';
import { BIBLE_NOT_FOUND_MESSAGE, POST_READING_LITURGICAL_RESPONSE } from '../lib/bibleRepository';
import { getBiblicalReadingTextClass } from './LiturgicalMark';
import { AudioControls } from './AudioControls';

const FONT_STEPS: FontSizeOption[] = ['sm', 'md', 'lg', 'xl'];

interface BiblicalReadingCardProps {
  reading: BiblicalReading;
  headingOverride?: string;
  defaultExpanded?: boolean;
  loading?: boolean;
  readingMode?: boolean;
  showCopyButton?: boolean;
  className?: string;
}

export const BiblicalReadingCard: React.FC<BiblicalReadingCardProps> = ({
  reading,
  headingOverride,
  defaultExpanded = false,
  loading = false,
  readingMode = false,
  showCopyButton = true,
  className = '',
}) => {
  const { fontSize, setFontSize, copyText } = useAppState();
  const [expanded, setExpanded] = useState<boolean>(defaultExpanded);
  const panelId = useId();

  const heading = headingOverride || reading.label;
  const proseClass = getBiblicalReadingTextClass(fontSize, readingMode);

  const groupedChapters = useMemo(() => {
    const groups: { bookName: string; chapter: number; verses: ResolvedBibleVerse[] }[] = [];
    for (const v of reading.verses) {
      const last = groups[groups.length - 1];
      if (!last || last.bookName !== v.bookName || last.chapter !== v.chapter) {
        groups.push({ bookName: v.bookName, chapter: v.chapter, verses: [v] });
      } else {
        last.verses.push(v);
      }
    }
    return groups;
  }, [reading.verses]);

  const adjustFont = (delta: number) => {
    const idx = FONT_STEPS.indexOf(fontSize);
    const next = Math.min(FONT_STEPS.length - 1, Math.max(0, idx + delta));
    setFontSize(FONT_STEPS[next]);
  };

  const speechText = useMemo(() => {
    if (!reading.available || reading.verses.length === 0) return '';
    const body = groupedChapters
      .map((g) => {
        const prefix = groupedChapters.length > 1 ? `${g.bookName} ${g.chapter}\n` : '';
        return `${prefix}${g.verses.map((v) => `${v.verse} ${v.text}`).join(' ')}`;
      })
      .join('\n\n');
    return `${heading}\n${reading.referenceText}\n\n${body}\n\n${POST_READING_LITURGICAL_RESPONSE}`;
  }, [reading, groupedChapters, heading]);

  const handleCopy = () => {
    if (!reading.available) return;
    const body = groupedChapters
      .map((g) => {
        const prefix = groupedChapters.length > 1 ? `${g.bookName} ${g.chapter}\n` : '';
        return `${prefix}${g.verses.map((v) => `${v.verse} ${v.text}`).join(' ')}`;
      })
      .join('\n\n');
    const text = `${heading}\n${reading.referenceText}\n\n${body}\n\n${POST_READING_LITURGICAL_RESPONSE}`;
    copyText(text, `Leitura (${reading.referenceText}) copiada`);
  };

  return (
    <div
      className={`rounded-xl border border-stone-200/85 dark:border-slate-800/85 bg-white/95 dark:bg-[#0D1522] overflow-hidden transition-colors ${className}`}
    >
      {/* Card Header */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls={panelId}
        className="w-full min-h-[52px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-100/70 dark:hover:bg-slate-800/45 transition-colors"
      >
        <div className="flex items-start gap-3 min-w-0">
          <BookOpen className="w-4 h-4 text-stone-500 dark:text-stone-400 shrink-0 mt-1" />
          <div className="min-w-0">
            <div className="text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-stone-400">
              {heading}
            </div>
            <div className="text-sm sm:text-base font-bold text-stone-950 dark:text-stone-50 mt-0.5 break-words">
              {reading.referenceText}
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 dark:text-stone-300 shrink-0">
          <span className="hidden sm:inline">{expanded ? 'Recolher' : 'Ler texto'}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {/* Expandable Scripture Body */}
      {expanded && (
        <div
          id={panelId}
          className="px-4 sm:px-5 pb-5 pt-3 border-t border-stone-200/70 dark:border-slate-800/80 space-y-4"
        >
          {/* Reader Toolbar (Font size & Copy) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-100 dark:border-slate-800/60">
            <div className="text-xs font-bold text-stone-500 dark:text-stone-400">
              Almeida Revista e Atualizada (ARA)
            </div>

            <div className="flex items-center gap-1.5">
              <div className="flex items-center border border-stone-200 dark:border-slate-700 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => adjustFont(-1)}
                  disabled={fontSize === 'sm'}
                  aria-label="Diminuir fonte da leitura"
                  className="min-h-[34px] px-2.5 text-xs font-bold text-stone-700 dark:text-stone-300 disabled:opacity-35 hover:bg-stone-100 dark:hover:bg-slate-800"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => adjustFont(1)}
                  disabled={fontSize === 'xl'}
                  aria-label="Aumentar fonte da leitura"
                  className="min-h-[34px] px-2.5 text-xs font-bold text-stone-700 dark:text-stone-300 disabled:opacity-35 hover:bg-stone-100 dark:hover:bg-slate-800 border-l border-stone-200 dark:border-slate-700"
                >
                  A+
                </button>
              </div>

              {showCopyButton && reading.available && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[34px] px-2.5 rounded-lg border border-stone-200 dark:border-slate-700 text-xs font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-800 inline-flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar</span>
                </button>
              )}

              {reading.available && reading.verses.length > 0 && (
                <AudioControls text={speechText} label="Ouvir leitura" />
              )}
            </div>
          </div>

          {loading ? (
            <div className="py-4 text-sm text-stone-500 dark:text-stone-400 animate-pulse">
              Carregando texto bíblico…
            </div>
          ) : reading.available && reading.verses.length > 0 ? (
            <>
              <div className={`space-y-4 ${proseClass} font-sans text-stone-800 dark:text-stone-200`}>
                {groupedChapters.map((group) => (
                  <div key={`${group.bookName}-${group.chapter}`} className="space-y-2">
                    {groupedChapters.length > 1 && (
                      <h4 className="text-[1em] font-bold text-stone-950 dark:text-stone-50 pt-1">
                        {group.bookName} {group.chapter}
                      </h4>
                    )}
                    <p className="leading-[1.82]">
                      {group.verses.map((v, idx) => (
                        <React.Fragment key={`${v.chapter}-${v.verse}`}>
                          {idx > 0 && ' '}
                          <sup className="font-bold tabular-nums text-[0.72em] text-stone-500 dark:text-stone-400 mr-1 select-none">
                            {v.verse}
                          </sup>
                          <span>{v.text}</span>
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mandatory liturgical closing response rendered once immediately after each available reading */}
              <div className="pt-3.5 border-t border-stone-200/70 dark:border-slate-800/80">
                <p className="text-sm sm:text-[15px] font-bold text-stone-900 dark:text-stone-100 leading-relaxed">
                  {POST_READING_LITURGICAL_RESPONSE}
                </p>
              </div>
            </>
          ) : (
            <div className="rounded-lg bg-stone-100/80 dark:bg-slate-900/70 p-3.5 text-sm text-stone-600 dark:text-stone-400">
              {reading.errorMessage || BIBLE_NOT_FOUND_MESSAGE}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
