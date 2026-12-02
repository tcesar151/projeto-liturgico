import React from 'react';
import { FontSizeOption, useAppState } from '../context/AppStateContext';
import { LiturgicalColorId } from '../data/types';
import { tokenizeBibleReferences } from '../lib/bibleLinks';
import { tokenizeHymnReferences } from '../lib/hymnLinks';
import { CruzCeltaIcon } from './LiturgicalSymbols';

export const LiturgicalEmblem: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <CruzCeltaIcon className={className} />
);

export const ColorSwatchDot: React.FC<{ colorId: LiturgicalColorId; size?: 'sm' | 'md' }> = ({
  colorId,
  size = 'sm',
}) => {
  const colorMap: Record<LiturgicalColorId, string> = {
    navy: 'bg-[#1E3A5F] dark:bg-sky-400',
    gold: 'bg-[#B48418] dark:bg-amber-400',
    purple: 'bg-[#5B21B6] dark:bg-purple-400',
    green: 'bg-[#166534] dark:bg-emerald-400',
    crimson: 'bg-[#991B1B] dark:bg-red-400',
  };
  const dim = size === 'sm' ? 'w-2 h-2' : 'w-3 h-3';
  return <span className={`inline-block rounded-full shrink-0 ${dim} ${colorMap[colorId]}`} aria-hidden="true" />;
};

export function getProseTextClass(fontSize: FontSizeOption, readingMode = false): string {
  if (readingMode) {
    switch (fontSize) {
      case 'sm':
        return 'text-[17px] leading-[1.82]';
      case 'md':
        return 'text-[19px] leading-[1.85]';
      case 'lg':
        return 'text-[21px] leading-[1.88]';
      case 'xl':
        return 'text-[23px] leading-[1.9]';
    }
  }
  switch (fontSize) {
    case 'sm':
      return 'text-[14px] leading-[1.72]';
    case 'md':
      return 'text-[16px] leading-[1.76]';
    case 'lg':
      return 'text-[18px] leading-[1.82]';
    case 'xl':
      return 'text-[20px] leading-[1.86]';
  }
}

export const BibleRefText: React.FC<{
  text: string;
  linkClassName?: string;
  includeGenericNovoCantico?: boolean;
}> = ({ text, linkClassName, includeGenericNovoCantico = false }) => {
  const { openBibleReference } = useAppState();

  const defaultLinkClass =
    linkClassName ||
    'underline decoration-stone-400/75 dark:decoration-stone-500/75 underline-offset-2 text-stone-900 dark:text-stone-100 hover:text-amber-800 dark:hover:text-amber-300 hover:decoration-amber-600/80 transition-colors font-semibold';

  const segments = tokenizeBibleReferences(text);
  return (
    <>
      {segments.map((seg, i) => {
        if (seg.type === 'link') {
          return (
            <button
              key={`b-${i}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openBibleReference(seg.reference);
              }}
              aria-label={`Ler ${seg.reference} na Bíblia local`}
              className={`${defaultLinkClass} inline text-left cursor-pointer`}
            >
              {seg.text}
            </button>
          );
        }

        const hymnSegments = tokenizeHymnReferences(seg.text, includeGenericNovoCantico);
        return (
          <React.Fragment key={`t-${i}`}>
            {hymnSegments.map((hSeg, j) =>
              hSeg.type === 'hymnLink' ? (
                <a
                  key={`h-${i}-${j}`}
                  href={hSeg.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={defaultLinkClass}
                >
                  {hSeg.text}
                </a>
              ) : (
                <React.Fragment key={`p-${i}-${j}`}>{hSeg.text}</React.Fragment>
              )
            )}
          </React.Fragment>
        );
      })}
    </>
  );
};

/**
 * Renders inline text supporting bracketed italic rubrics `[...]` or `[*...*]`,
 * formatting rubrics strictly as italic text inside brackets: `[*Texto*]`.
 */
const InlineLiturgicalSegment: React.FC<{
  text: string;
  includeGenericNovoCantico?: boolean;
}> = ({ text, includeGenericNovoCantico = false }) => {
  const parts = text.split(/(\[[^\[\]]+\])/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('[') && part.endsWith(']')) {
          const inner = part.slice(1, -1).replace(/^\*+|\*+$/g, '').trim();
          if (!inner) return null;
          return (
            <span
              key={`rub-${idx}`}
              className="italic text-stone-500 dark:text-stone-400 text-[0.94em]"
            >
              [
              <BibleRefText
                text={inner}
                includeGenericNovoCantico={includeGenericNovoCantico}
              />
              ]
            </span>
          );
        }
        return (
          <BibleRefText
            key={`seg-${idx}`}
            text={part}
            includeGenericNovoCantico={includeGenericNovoCantico}
          />
        );
      })}
    </>
  );
};

/**
 * Pre-splits glued numbered items (1| .. 10|, or 1. .. 6. Lectio items) so every item renders
 * one directly below the previous with generous vertical spacing.
 */
function expandParagraphLines(content: string): string[] {
  const normalized = content
    // Split inline Decalogue `1| ... 2| ...`
    .replace(/\s+(?=(?:10|[1-9])\|)/g, '\n')
    // Split inline numbered Lectio / items when glued
    .replace(
      /\s+(?=[1-6]\.\s*(?:Observar|Observe|Compreender|Compreenda|Crer|Examinar-se|Examine-se|Autoexaminar|Praticar|Orar)\b)/gi,
      '\n'
    );

  return normalized.split(/\n{1,}/).filter((p) => p.trim().length > 0);
}

export const LiturgicalText: React.FC<{
  content: string;
  fontSize: FontSizeOption;
  readingMode?: boolean;
  serifProse?: boolean;
  includeGenericNovoCantico?: boolean;
}> = ({ content, fontSize, readingMode = false, includeGenericNovoCantico = false }) => {
  const paragraphs = expandParagraphLines(content);
  const sizeClass = getProseTextClass(fontSize, readingMode);

  return (
    <div className={`space-y-4 ${sizeClass} font-sans text-stone-800 dark:text-stone-200`}>
      {paragraphs.map((para, idx) => {
        const trimmed = para.trim();

        // 1. Standalone liturgical rubric in brackets ([...] or [*...*])
        if (trimmed.startsWith('[') && trimmed.endsWith(']') && !trimmed.slice(1, -1).includes('[')) {
          const inner = trimmed.slice(1, -1).replace(/^\*+|\*+$/g, '').trim();
          return (
            <p
              key={idx}
              className="text-stone-500 dark:text-stone-400 italic text-[0.92em] leading-relaxed py-1"
            >
              [
              <BibleRefText
                text={inner}
                includeGenericNovoCantico={includeGenericNovoCantico}
              />
              ]
            </p>
          );
        }

        // 2. Ten Commandments numbered line (`1| ...` through `10| ...`)
        const decMatch = trimmed.match(/^(10|[1-9])\|\s*(.*)$/);
        if (decMatch) {
          const rest = decMatch[2].trim();
          const splitSentence = rest.match(/^([^.!?]+[.!?])\s*(.*)$/);
          return (
            <div
              key={idx}
              className="flex items-start gap-3 py-1.5 border-b border-stone-200/55 dark:border-slate-800/60 last:border-b-0"
            >
              <span className="text-xs font-bold tabular-nums text-stone-500 dark:text-stone-400 pt-1 shrink-0 min-w-[24px]">
                {decMatch[1]}|
              </span>
              <div className="leading-relaxed">
                {splitSentence ? (
                  <>
                    <strong className="font-bold text-stone-950 dark:text-stone-50">
                      <InlineLiturgicalSegment
                        text={splitSentence[1]}
                        includeGenericNovoCantico={includeGenericNovoCantico}
                      />
                    </strong>{' '}
                    <InlineLiturgicalSegment
                      text={splitSentence[2]}
                      includeGenericNovoCantico={includeGenericNovoCantico}
                    />
                  </>
                ) : (
                  <InlineLiturgicalSegment
                    text={rest}
                    includeGenericNovoCantico={includeGenericNovoCantico}
                  />
                )}
              </div>
            </div>
          );
        }

        // 3. Numbered list item (`1. Observar: ...` or `1. Texto`)
        const numMatch = trimmed.match(/^(\d{1,2}\.)\s+([A-ZÀ-Úa-zà-ú-]+:)?\s*(.*)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2.5 py-0.5 leading-relaxed">
              <span className="font-bold tabular-nums text-stone-900 dark:text-stone-100 shrink-0 min-w-[24px]">
                {numMatch[1]}
              </span>
              <div className="min-w-0">
                {numMatch[2] && (
                  <strong className="font-bold text-stone-950 dark:text-stone-50 mr-1">
                    {numMatch[2]}
                  </strong>
                )}
                <InlineLiturgicalSegment
                  text={numMatch[3]}
                  includeGenericNovoCantico={includeGenericNovoCantico}
                />
              </div>
            </div>
          );
        }

        // 4. Bulleted item (`• Observe: ...`)
        const bulletMatch = trimmed.match(/^[•●]\s*([^:\n]{2,32}:)?\s*(.*)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2.5 py-0.5 leading-relaxed">
              <span className="text-stone-400 dark:text-stone-500 font-bold shrink-0" aria-hidden="true">
                •
              </span>
              <div className="min-w-0">
                {bulletMatch[1] && (
                  <strong className="font-bold text-stone-950 dark:text-stone-50 mr-1">
                    {bulletMatch[1]}
                  </strong>
                )}
                <InlineLiturgicalSegment
                  text={bulletMatch[2]}
                  includeGenericNovoCantico={includeGenericNovoCantico}
                />
              </div>
            </div>
          );
        }

        // 5. Speaker or prayer/liturgical cue prefix
        const speakerMatch = trimmed.match(
          /^(Dirigente:|Congregação:|Todos:|Leitor:|Ministro:|Povo:|Pastor:|Presbítero:|Noivo:|Noiva:|Pais:|Candidato:|Pergunta:|Resposta:|P:|R:|ANO [12]:|Ano [ABC]:?|Gratidão:|Certeza do [Pp]erdão:|Chamada à confissão:|Confissão de pecados:|Oração de [Cc]onfissão:?|Confissão:|Oração por [Ii]luminação:?|Oração de [Ii]luminação:?|Oração de [Ii]ntercessão:?|Oração de [Dd]edicação:?|Oração de [Ee]nvio:?|Oração [Ii]nicial:?|Oração [Ff]inal:?|Oração do Dia:?|Dedicação(?: final)?:|Conclusão:|Intercessão e súplicas?:|Meditação [Ii]ndutiva:|Reflexão [Ii]ndutiva:|Roteiro de meditação indutiva[^:]*:|Antes das leituras [Bb]íblicas:|Preparação:|Invocação[^:]*:)(.*)$/
        );
        if (speakerMatch) {
          return (
            <p key={idx} className="leading-relaxed">
              <strong className="font-bold text-stone-950 dark:text-stone-50 tracking-tight">
                {speakerMatch[1]}
              </strong>
              <InlineLiturgicalSegment
                text={speakerMatch[2]}
                includeGenericNovoCantico={includeGenericNovoCantico}
              />
            </p>
          );
        }

        // 6. Sub-heading inside section (short all-caps or short heading ending with colon)
        if (
          (trimmed.length < 76 && trimmed === trimmed.toUpperCase() && /[A-ZÀ-Ú]/.test(trimmed)) ||
          (trimmed.length < 58 && trimmed.endsWith(':') && !trimmed.includes('.'))
        ) {
          return (
            <h4
              key={idx}
              className="font-sans font-bold text-stone-950 dark:text-stone-50 pt-2.5 text-[1.03em] tracking-tight"
            >
              <InlineLiturgicalSegment
                text={trimmed}
                includeGenericNovoCantico={includeGenericNovoCantico}
              />
            </h4>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            <InlineLiturgicalSegment
              text={trimmed}
              includeGenericNovoCantico={includeGenericNovoCantico}
            />
          </p>
        );
      })}
    </div>
  );
};
