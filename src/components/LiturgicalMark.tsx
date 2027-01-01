import React from 'react';
import { FontSizeOption, useAppState } from '../context/AppStateContext';
import { LiturgicalColorId } from '../data/types';
import { tokenizeBibleReferences } from '../lib/bibleLinks';
import { KYRIE_IECLB_URL, tokenizeHymnReferences } from '../lib/hymnLinks';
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

/**
 * Leituras bíblicas no modo normal dos ofícios, pedido do Tiago em
 * 01/01/2027: ele achava as leituras pequenas mesmo aumentando a
 * letra nas configurações. No modo normal elas sobem 2px em cada
 * tamanho da configuração, de 14/16/18/20px para 16/18/20/22px,
 * respeitando a escolha da pessoa. No modo leitura ficam como
 * estavam, 17/19/21/23px. Só o texto bíblico sobe; o restante do
 * ofício segue o tamanho da configuração.
 */
export function getBiblicalReadingTextClass(
  fontSize: FontSizeOption,
  readingMode = false,
): string {
  if (readingMode) return getProseTextClass(fontSize, true);
  switch (fontSize) {
    case 'sm':
      return 'text-[16px] leading-[1.78]';
    case 'md':
      return 'text-[18px] leading-[1.82]';
    case 'lg':
      return 'text-[20px] leading-[1.86]';
    case 'xl':
      return 'text-[22px] leading-[1.9]';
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
    'underline decoration-stone-400/75 dark:decoration-stone-500/75 underline-offset-2 text-stone-900 dark:text-stone-100 hover:text-amber-800 dark:hover:text-amber-300 hover:decoration-amber-600/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 rounded-sm transition-colors font-semibold';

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
  const { fontWeight } = useAppState();
  const paragraphs = expandParagraphLines(content);
  const sizeClass = getProseTextClass(fontSize, readingMode);

  return (
    <div
      className={`space-y-4.5 ${sizeClass} font-sans text-stone-800 dark:text-stone-200 ${
        fontWeight === 'reforcada' ? 'odr-fonte-reforcada' : ''
      }`}
    >
      {paragraphs.map((para, idx) => {
        const trimmed = para.trim();

        // 1. Standalone liturgical rubric in brackets ([...] or [*...*])
        if (trimmed.startsWith('[') && trimmed.endsWith(']') && !trimmed.slice(1, -1).includes('[')) {
          const inner = trimmed.slice(1, -1).replace(/^\*+|\*+$/g, '').trim();
          return (
            <div
              key={idx}
              className="rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-[#F7F4EC]/80 dark:bg-slate-900/55 px-3.5 py-2.5 text-stone-600 dark:text-stone-400 italic text-[0.92em] leading-relaxed"
            >
              [
              <BibleRefText
                text={inner}
                includeGenericNovoCantico={includeGenericNovoCantico}
              />
              ]
            </div>
          );
        }

        // 1b. Blockquote (`> ...`)
        if (trimmed.startsWith('>')) {
          const inner = trimmed.replace(/^>\s*/, '').trim();
          return (
            <blockquote
              key={idx}
              className="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/75 dark:bg-slate-900/55 px-4 py-3 text-stone-700 dark:text-stone-300 italic leading-relaxed"
            >
              <InlineLiturgicalSegment
                text={inner}
                includeGenericNovoCantico={includeGenericNovoCantico}
              />
            </blockquote>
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
              className="flex items-start gap-3 py-2 border-b border-stone-200/55 dark:border-slate-800/60 last:border-b-0"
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
        const numMatch = trimmed.match(
          /^(\d{1,2}\.)\s+([A-ZÀ-Úa-zà-ú](?:[^:\n]|:\d){1,42}:(?=\s|$))?\s*(.*)$/
        );
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2.5 py-0.5 leading-relaxed">
              <span className="font-bold tabular-nums text-stone-900 dark:text-stone-100 shrink-0 min-w-[24px]">
                {numMatch[1]}
              </span>
              <div className="min-w-0">
                {numMatch[2] && (
                  <strong className="font-bold text-stone-950 dark:text-stone-50 mr-1.5">
                    <InlineLiturgicalSegment
                      text={numMatch[2]}
                      includeGenericNovoCantico={includeGenericNovoCantico}
                    />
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

        // 4. Bulleted item (`• Observe: ...` or `- Gênesis 18:1–8: ...`)
        const bulletMatch = trimmed.match(
          /^[•●\-]\s*(?:(Postura:)\s*(.*)|((?:[^:\n]|:\d){2,48}:(?=\s|$))?\s*(.*))$/
        );
        if (bulletMatch) {
          if (bulletMatch[1]) {
            return (
              <div
                key={idx}
                className="flex items-start gap-2.5 py-1 text-stone-600 dark:text-stone-400 italic text-[0.94em] leading-relaxed"
              >
                <span className="text-stone-400 dark:text-stone-500 font-bold not-italic shrink-0" aria-hidden="true">
                  •
                </span>
                <div className="min-w-0">
                  <strong className="font-bold not-italic text-stone-700 dark:text-stone-300 mr-1">
                    {bulletMatch[1]}
                  </strong>
                  <InlineLiturgicalSegment
                    text={bulletMatch[2]}
                    includeGenericNovoCantico={includeGenericNovoCantico}
                  />
                </div>
              </div>
            );
          }
          return (
            <div key={idx} className="flex items-start gap-2.5 py-0.5 leading-relaxed">
              <span className="text-stone-400 dark:text-stone-500 font-bold shrink-0" aria-hidden="true">
                •
              </span>
              <div className="min-w-0">
                {bulletMatch[3] && (
                  <strong className="font-bold text-stone-950 dark:text-stone-50 mr-1.5">
                    <InlineLiturgicalSegment
                      text={bulletMatch[3]}
                      includeGenericNovoCantico={includeGenericNovoCantico}
                    />
                  </strong>
                )}
                <InlineLiturgicalSegment
                  text={bulletMatch[4]}
                  includeGenericNovoCantico={includeGenericNovoCantico}
                />
              </div>
            </div>
          );
        }

        // 4b. Liturgical symbol cues (`♪ ...`, `» ...`, `«...»`)
        const cueMatch = trimmed.match(/^([♪»])\s*((?:[^:\n]|:\d){2,48}:(?=\s|$))?\s*(.*)$/);
        if (cueMatch) {
          return (
            <div key={idx} className="flex items-start gap-2.5 py-0.5 leading-relaxed">
              <span className="text-stone-500 dark:text-stone-400 font-bold shrink-0" aria-hidden="true">
                {cueMatch[1]}
              </span>
              <div className="min-w-0">
                {cueMatch[2] && (
                  <strong className="font-bold text-stone-950 dark:text-stone-50 mr-1.5">
                    <InlineLiturgicalSegment
                      text={cueMatch[2]}
                      includeGenericNovoCantico={includeGenericNovoCantico}
                    />
                  </strong>
                )}
                <InlineLiturgicalSegment
                  text={cueMatch[3]}
                  includeGenericNovoCantico={includeGenericNovoCantico}
                />
              </div>
            </div>
          );
        }

        // 4c. Standalone rubric/orientation sentence prefixes (`Orientação:`, `Postura:`)
        const rubricPrefixMatch = trimmed.match(/^(Orientaç(?:ão|ões)[^:]*:|Postura:)\s*(.*)$/i);
        if (rubricPrefixMatch) {
          return (
            <div
              key={idx}
              className="rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-[#F7F4EC]/80 dark:bg-slate-900/55 px-3.5 py-2.5 text-stone-600 dark:text-stone-400 italic text-[0.92em] leading-relaxed"
            >
              <strong className="font-bold not-italic text-stone-800 dark:text-stone-200 mr-1.5">
                {rubricPrefixMatch[1]}
              </strong>
              <InlineLiturgicalSegment
                text={rubricPrefixMatch[2]}
                includeGenericNovoCantico={includeGenericNovoCantico}
              />
            </div>
          );
        }

        // 5. Speaker or prayer/liturgical cue prefix
        const speakerMatch = trimmed.match(
          /^((?:Dirigente|Congregação(?:\s*\([^)]+\))?|Todos|Leitor(?:\s+ou\s+Ministro)?|Ministro(?:\s*\([^)]+\))?|Oficiante|Povo|Pastor|Presbítero|Noivo|Noiva|Pais|Candidato|Pergunta|Resposta|P|R|ANO [12]|Ano [ABC]|Coletas?(?:\s*\(oração(?:\s+da\s+semana)?\)|\s+da\s+[Ss]emana|\s+do\s+[Dd]ia|\s+do\s+Salmo\s+\d+)?|Súplica\s+por\s+[Ss]antidade(?:\s*\([^)]+\))?|Exame\s+de\s+[Cc]onsciência|Oração\s+da\s+[Nn]oite|Te\s+Lucis\s+Ante\s+Terminum|Hino\s+Final(?:\s*[:–—-][^:]+)?|Afirmação\s+de\s+[Ff]é|Gratidão|Certeza do [Pp]erdão|Chamada à [Aa]doração|Chamada à [Cc]onfissão|Confissão de pecados|Confissão|Oração de [Cc]onfissão|Oração por [Ii]luminação|Oração de [Ii]luminação|Oração de [Ii]ntercessão|Oração de [Dd]edicação|Oração de [Ee]nvio|Oração de [Ii]nvocação|Oração de [Ll]ouvor|Oração de [Aa]doração|Oração [Ii]nicial|Oração [Ff]inal|Oração sugerida|Oração do Dia|Oração|Dedicação(?: final)?|Conclusão|Declaração(?: do perdão)?|Bênção|Envio|Intercessão e súplicas?|Meditação [Ii]ndutiva|Reflexão [Ii]ndutiva|Roteiro de meditação indutiva[^:]*|Antes das leituras [Bb]íblicas|Preparação|Invocação[^:]*|Propósito|Saudação(?: do ministro)?|Introdução|Leitura bíblica|Leituras sugeridas|Leitura responsiva[^:]*|Sugestões?|Tema sugerido|Tema do cântico[^:]*|Sermão|Convite[^:]*|Versículo de comunhão|Versículo de convite[^:]*|Salmo do Dia|Louvor|Momento de Gratidão|Momento de Conversa[^:]*|Momento de Intercessão|Cântico Final[^:]*):)(.*)$/i
        );
        if (speakerMatch) {
          const isKyrieAhead =
            /^Kyrie/i.test(speakerMatch[1]) &&
            /^\s*[“"]?\s*Senhor,\s*tem\s+piedade/i.test(speakerMatch[2]);
          return (
            <p key={idx} className="leading-relaxed">
              <strong className="font-bold text-stone-950 dark:text-stone-50 tracking-tight">
                {isKyrieAhead ? (
                  <a
                    href={KYRIE_IECLB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-stone-400/75 dark:decoration-stone-500/75 underline-offset-2 text-stone-900 dark:text-stone-100 hover:text-amber-800 dark:hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 rounded-sm transition-colors"
                  >
                    {speakerMatch[1].replace(/:$/, '')}
                  </a>
                ) : (
                  <InlineLiturgicalSegment
                    text={speakerMatch[1]}
                    includeGenericNovoCantico={includeGenericNovoCantico}
                  />
                )}
                {isKyrieAhead ? ':' : ''}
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
          (trimmed.length < 62 && trimmed.endsWith(':') && !trimmed.includes('.'))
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
