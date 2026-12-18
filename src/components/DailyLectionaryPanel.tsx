import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Music } from 'lucide-react';
import { FontSizeOption, useAppState } from '../context/AppStateContext';
import { BiblicalReading } from '../data/types';
import { resolveReadingListFromText } from '../lib/bibleRepository';
import { PSALMS_PLAYLIST_URL } from '../lib/hymnLinks';
import { DailyOfficeLectionaryBundle } from '../lib/lectionaryDetails';
import { getSuggestedTimeOfDay, LiturgicalDayInfo, SEASON_THEMES } from '../lib/liturgicalCalendar';
import { resolveSungPsalmsFromReferenceText } from '../lib/sungPsalmLinks';
import { BiblicalReadingCard } from './BiblicalReadingCard';
import { LiturgicalText } from './LiturgicalMark';
import { LiturgicalSymbolIcon, LiturgicalSymbolId } from './LiturgicalSymbols';
import { PsalmCollectCard } from './PsalmCollectCard';

/**
 * Fase 7 — cabeçalho colapsável das secções da tela inicial (Hoje):
 * a seta indica que a secção pode ser expandida, no mesmo padrão dos
 * Atalhos Rápidos da HojePage. Nos ofícios, as secções continuam
 * expandidas e o cabeçalho é o `h3` de sempre.
 */
const CollapsibleSectionHeader: React.FC<{
  open: boolean;
  onToggle: () => void;
  symbol: LiturgicalSymbolId;
  accentClass: string;
  label: string;
}> = ({ open, onToggle, symbol, accentClass, label }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-expanded={open}
    className="w-full min-h-[40px] flex items-center justify-between gap-2 text-left"
  >
    <span className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-stone-900 dark:text-stone-100">
      <LiturgicalSymbolIcon symbol={symbol} className={`w-4 h-4 shrink-0 ${accentClass}`} />
      <span>{label}</span>
    </span>
    <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-500 dark:text-stone-400 shrink-0">
      <span>{open ? 'Recolher' : 'Expandir'}</span>
      <ChevronDown
        className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
      />
    </span>
  </button>
);

interface DailyLectionaryPanelProps {
  dayInfo: LiturgicalDayInfo;
  bundle: DailyOfficeLectionaryBundle;
  fontSize: FontSizeOption;
  readingMode?: boolean;
  activeTimeOfDay?: 'manha' | 'meio-dia' | 'noite';
  /**
   * 'hoje' renders as a standalone card on HojePage;
   * 'office' renders as standalone office card;
   * 'embedded' renders borderless inside Step 4 (BLOCO DE LEITURAS DA PALAVRA) of OfficeReader.
   */
  variant?: 'office' | 'hoje' | 'embedded';
}

/** Fase 23: o bundle do modo cronológico traz `cronologicoDia`; o
 * rótulo das leituras passa a ser "Leitura do dia" (a leitura
 * cronológica é dita uma vez só, no cabeçalho do ofício). O teste
 * pelo rótulo fica como reserva para bundles antigos. */
function isChronologicalBundle(bundle: DailyOfficeLectionaryBundle): boolean {
  return (
    bundle.cronologicoDia != null ||
    (bundle.readingsLabel || '').toLowerCase().includes('cronológ')
  );
}

const SungPsalmInlineLinks: React.FC<{
  referenceText: string;
  lectionaryContextId?: string;
  /** Fase 23: salmos cujo link já apareceu numa leitura anterior. */
  excludePsalmNumbers?: ReadonlySet<number>;
}> = ({ referenceText, lectionaryContextId, excludePsalmNumbers }) => {
  const sungItems = useMemo(
    () =>
      resolveSungPsalmsFromReferenceText(referenceText, lectionaryContextId).filter(
        (item) => !excludePsalmNumbers?.has(item.psalm.psalm)
      ),
    [referenceText, lectionaryContextId, excludePsalmNumbers]
  );
  if (sungItems.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {sungItems.map(({ psalm, substituteNote }) => (
        <a
          key={psalm.id}
          href={psalm.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-start sm:items-center gap-1.5 text-xs font-bold text-stone-800 dark:text-stone-200 hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
        >
          <Music className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0 text-stone-500 dark:text-stone-400" />
          <span className="leading-snug">
            <span>Ouvir salmo: </span>
            <span className="underline decoration-stone-400/75 underline-offset-2">
              Sl {psalm.psalm}
              {psalm.stanza ? `.${psalm.stanza}` : ''} — {psalm.title}
            </span>{' '}
            <span className="font-normal text-stone-500 dark:text-stone-400">
              ({psalm.origin})
            </span>
            {substituteNote && (
              <span className="font-normal text-stone-500 dark:text-stone-400">
                {' '}· {substituteNote}
              </span>
            )}
          </span>
          <ExternalLink className="w-3 h-3 shrink-0 mt-0.5 sm:mt-0 opacity-75" />
        </a>
      ))}
    </div>
  );
};

const PsalmReadingWithCollect: React.FC<{
  slotLabel: string;
  readings: BiblicalReading[];
  defaultExpanded: boolean;
  loading: boolean;
  readingMode: boolean;
  fontSize: FontSizeOption;
  /** Fase 23: salmos já presentes nas leituras principais — o mesmo
   * salmo aparece uma vez só (sem repetir texto, link nem coleta). */
  mainPsalmNumbers?: ReadonlySet<number>;
}> = ({ slotLabel, readings, defaultExpanded, loading, readingMode, fontSize, mainPsalmNumbers }) => {
  const visibleReadings = readings.filter((reading) => {
    if (!mainPsalmNumbers || !reading.psalmNumbers || reading.psalmNumbers.length === 0) {
      return true;
    }
    return !reading.psalmNumbers.every((n) => mainPsalmNumbers.has(n));
  });
  return (
    <div className="space-y-3">
      {visibleReadings.map((reading, idx) => (
        <div key={reading.id} className="space-y-2.5">
          <BiblicalReadingCard
            reading={reading}
            headingOverride={`Leitura do Salmo · ${slotLabel}`}
            defaultExpanded={defaultExpanded && idx === 0}
            loading={loading}
            readingMode={readingMode}
          />

          <SungPsalmInlineLinks
            referenceText={reading.referenceText}
            excludePsalmNumbers={mainPsalmNumbers}
          />

          {/* Coleta do Salmo immediately following the Psalm reading + mandatory response */}
          {reading.psalmCollects &&
            reading.psalmCollects
              .filter((col) => !mainPsalmNumbers?.has(col.psalm))
              .map((col) => (
                <PsalmCollectCard
                  key={`collect-${reading.id}-${col.psalm}`}
                  psalm={col.psalm}
                  collectText={col.collect}
                  fontSize={fontSize}
                  readingMode={readingMode}
                  showPsalmNumber={reading.psalmCollects!.length > 1}
                />
              ))}
        </div>
      ))}
    </div>
  );
};

export const DailyLectionaryPanel: React.FC<DailyLectionaryPanelProps> = ({
  dayInfo,
  bundle,
  fontSize,
  readingMode = false,
  activeTimeOfDay,
  variant = 'office',
}) => {
  const { bibleDataset, bibleLoading } = useAppState();
  const [showSecondaryReadings, setShowSecondaryReadings] = useState(false);

  // Fase 7 — na tela inicial (Hoje), as leituras do Lecionário, os
  // salmos e a leitura responsiva nascem colapsados, com uma seta para
  // expandir — como os Atalhos Rápidos. Nos ofícios (variant "office" /
  // "embedded"), tudo continua expandido como antes.
  const isHojeVariant = variant === 'hoje';
  const [leiturasOpen, setLeiturasOpen] = useState(!isHojeVariant);
  const [salmoOpen, setSalmoOpen] = useState(!isHojeVariant);
  const [responsivaOpen, setResponsivaOpen] = useState(!isHojeVariant);
  // Ajuste da Fase 22 (18/12/2026) — na tela inicial, o Bloco de
  // Leituras da Palavra inteiro nasce recolhido: o cabeçalho (título,
  // data e ano) fica visível com a indicação de expandir, e todo o
  // conteúdo (coleta, leituras, salmo, catecismo, confissão e leitura
  // responsiva) aparece ao toque. Nos ofícios, continua aberto.
  const [blocoOpen, setBlocoOpen] = useState(!isHojeVariant);

  // Fase 23: no modo cronológico os acentos são o azul-marinho e o
  // dourado do aplicativo, sem a cor da estação.
  const isChronological = isChronologicalBundle(bundle);
  const seasonTheme = isChronological ? SEASON_THEMES.navy : SEASON_THEMES[dayInfo.colorId];
  const isEmbedded = variant === 'embedded';
  const effectiveTime = activeTimeOfDay || getSuggestedTimeOfDay();
  const isEvening = effectiveTime === 'noite';

  const primaryResolved = useMemo(
    () =>
      resolveReadingListFromText(
        bibleDataset,
        bundle.primaryReadings,
        'lecionario',
        // Fase 23: no modo cronológico o rótulo é "Leitura do dia",
        // não "Leitura do Lecionário".
        isChronological ? bundle.readingsLabel : 'Leitura do Lecionário'
      ),
    [bibleDataset, bundle.primaryReadings, bundle.readingsLabel, isChronological]
  );

  // Fase 23: salmos já presentes nas leituras principais, para o
  // mesmo salmo não repetir link nem coleta nas leituras de salmo.
  const mainPsalmNumbers = useMemo(() => {
    const numbers = new Set<number>();
    for (const reading of primaryResolved) {
      for (const n of reading.psalmNumbers || []) numbers.add(n);
    }
    return numbers;
  }, [primaryResolved]);

  const secondaryResolved = useMemo(
    () =>
      bundle.secondaryReadings
        ? resolveReadingListFromText(
            bibleDataset,
            bundle.secondaryReadings,
            'lecionario',
            bundle.secondaryReadingsLabel || 'Ciclo Alternativo'
          )
        : [],
    [bibleDataset, bundle.secondaryReadings, bundle.secondaryReadingsLabel]
  );

  const morningPsalmReadings = useMemo(
    () =>
      resolveReadingListFromText(
        bibleDataset,
        bundle.psalmMorning,
        'salmo',
        'Leitura do Salmo'
      ),
    [bibleDataset, bundle.psalmMorning]
  );

  const eveningPsalmReadings = useMemo(
    () =>
      resolveReadingListFromText(
        bibleDataset,
        bundle.psalmEvening,
        'salmo',
        'Leitura do Salmo'
      ),
    [bibleDataset, bundle.psalmEvening]
  );

  // Fase 6: a seção 3 só aparece quando há leituras de salmo resolvidas;
  // nos ofícios (normais e curtos) elas vivem no cartão expansível do
  // OfficeReader, e o cartão vazio aqui seria só cabeçalho + link.
  const hasPsalmReadings = [...morningPsalmReadings, ...eveningPsalmReadings].some(
    (reading) =>
      !reading.psalmNumbers ||
      reading.psalmNumbers.length === 0 ||
      !reading.psalmNumbers.every((n) => mainPsalmNumbers.has(n))
  );

  const wrapperClass = isEmbedded
    ? 'space-y-5'
    : `rounded-2xl border ${seasonTheme.borderAccentClass} bg-[#F7F4EC]/75 dark:bg-[#111A27] p-5 sm:p-6 space-y-5 ${
        variant === 'office' ? 'max-w-2xl' : ''
      }`;

  const psalmSections = isEvening
    ? [
        {
          key: 'evening',
          slotLabel: `Noite (${bundle.psalmEvening})`,
          readings: eveningPsalmReadings,
          defaultExpanded: true,
        },
        {
          key: 'morning',
          slotLabel: `Manhã (${bundle.psalmMorning})`,
          readings: morningPsalmReadings,
          defaultExpanded: false,
        },
      ]
    : [
        {
          key: 'morning',
          slotLabel: `Manhã (${bundle.psalmMorning})`,
          readings: morningPsalmReadings,
          defaultExpanded: true,
        },
        {
          key: 'evening',
          slotLabel: `Noite (${bundle.psalmEvening})`,
          readings: eveningPsalmReadings,
          defaultExpanded: false,
        },
      ];

  return (
    <section aria-label="Bloco de Leituras da Palavra" className={wrapperClass}>
      {/* Header (omitted/compacted when embedded directly under Step 04 heading) */}
      {!isEmbedded ? (
        isHojeVariant ? (
          <button
            type="button"
            onClick={() => setBlocoOpen((v) => !v)}
            aria-expanded={blocoOpen}
            className={`w-full text-left min-h-[44px] ${blocoOpen ? 'pb-3.5 border-b border-stone-200/80 dark:border-slate-800/80' : ''}`}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="min-w-0">
                <span
                  className={`text-xs uppercase tracking-[0.14em] font-bold flex items-center gap-2 ${seasonTheme.textAccentClass}`}
                >
                  <LiturgicalSymbolIcon symbol="biblia-aberta" className="w-4 h-4 shrink-0" />
                  <span>Lecionário Reformado · {bundle.contextTitle}</span>
                </span>
                <span className="block text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50 mt-1.5 tracking-tight">
                  Bloco de Leituras da Palavra
                </span>
                <span className="block text-xs sm:text-sm font-bold text-stone-600 dark:text-stone-400 mt-0.5 capitalize">
                  {dayInfo.formattedDate} · Ano {dayInfo.liturgicalYear} (Ciclo Diário {dayInfo.dailyCycleYear})
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-700 dark:text-stone-300 shrink-0 pt-1">
                <span>{blocoOpen ? 'Recolher' : 'Expandir'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${blocoOpen ? 'rotate-180' : ''}`}
                />
              </span>
            </span>
          </button>
        ) : (
        <div className="pb-3.5 border-b border-stone-200/80 dark:border-slate-800/80">
          <div
            className={`text-xs uppercase tracking-[0.14em] font-bold flex items-center gap-2 ${seasonTheme.textAccentClass}`}
          >
            <LiturgicalSymbolIcon symbol="biblia-aberta" className="w-4 h-4 shrink-0" />
            <span>Lecionário Reformado · {bundle.contextTitle}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50 mt-1.5 tracking-tight">
            Bloco de Leituras da Palavra
          </h2>
          <p className="text-xs sm:text-sm font-bold text-stone-600 dark:text-stone-400 mt-0.5 capitalize">
            {dayInfo.formattedDate} · Ano {dayInfo.liturgicalYear} (Ciclo Diário {dayInfo.dailyCycleYear})
          </p>
        </div>
        )
      ) : isChronological ? (
        // Fase 23: cabeçalho do cronológico só com o dia do plano,
        // sem ano de ciclo nem estação.
        <div className="text-xs sm:text-sm font-bold text-stone-600 dark:text-stone-400">
          {bundle.contextTitle}
        </div>
      ) : (
        <div className="text-xs sm:text-sm font-bold text-stone-600 dark:text-stone-400 capitalize">
          {bundle.contextTitle} · {dayInfo.formattedDate} · Ano {dayInfo.liturgicalYear} (Ciclo Diário{' '}
          {dayInfo.dailyCycleYear})
        </div>
      )}

      {(!isHojeVariant || blocoOpen) && (
        <>
      {/* 1. Coleta do Dia / Estação Litúrgica */}
      {bundle.coleta && (
        <div className="space-y-2.5 rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/45 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-stone-900 dark:text-stone-100">
            <LiturgicalSymbolIcon
              symbol="cruz-celta"
              className={`w-4 h-4 shrink-0 ${seasonTheme.textAccentClass}`}
            />
            <span>Coleta do Dia / Estação Litúrgica</span>
          </h3>
          <LiturgicalText
            content={bundle.coleta}
            fontSize={fontSize}
            readingMode={readingMode}
          />
        </div>
      )}

      {/* 2. Leituras do Lecionário */}
      <div className="space-y-3 rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/45 p-4 sm:p-5">
        {isHojeVariant ? (
          <CollapsibleSectionHeader
            open={leiturasOpen}
            onToggle={() => setLeiturasOpen((v) => !v)}
            symbol="biblia-aberta"
            accentClass={seasonTheme.textAccentClass}
            label={
              isChronological
                ? bundle.readingsLabel
                : `Leituras do Lecionário (${bundle.readingsLabel})`
            }
          />
        ) : (
          <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-stone-900 dark:text-stone-100">
            <LiturgicalSymbolIcon
              symbol="biblia-aberta"
              className={`w-4 h-4 shrink-0 ${seasonTheme.textAccentClass}`}
            />
            <span>
              {isChronological
                ? bundle.readingsLabel
                : `Leituras do Lecionário (${bundle.readingsLabel})`}
            </span>
          </h3>
        )}

        {(!isHojeVariant || leiturasOpen) && (
          <>
        {primaryResolved.length > 0 ? (
          <div className="space-y-3">
            {primaryResolved.map((reading, idx) => {
              // Fase 23: o mesmo salmo aparece uma vez só — link e
              // coleta não se repetem entre leituras principais.
              const seenBefore = new Set<number>();
              for (const prev of primaryResolved.slice(0, idx)) {
                for (const n of prev.psalmNumbers || []) seenBefore.add(n);
              }
              return (
                <div key={reading.id} className="space-y-2.5">
                  <BiblicalReadingCard
                    reading={reading}
                    defaultExpanded={idx === 0}
                    loading={bibleLoading}
                    readingMode={readingMode}
                  />
                  {reading.psalmNumbers && reading.psalmNumbers.length > 0 && (
                    <SungPsalmInlineLinks
                      referenceText={reading.referenceText}
                      // No modo cronológico, sem substitutos do
                      // lecionário: o link só vem do salmo da leitura.
                      lectionaryContextId={isChronological ? undefined : bundle.entry.id}
                      excludePsalmNumbers={seenBefore}
                    />
                  )}
                  {reading.psalmCollects &&
                    reading.psalmCollects
                      .filter((col) => !seenBefore.has(col.psalm))
                      .map((col) => (
                        <PsalmCollectCard
                          key={`lect-collect-${reading.id}-${col.psalm}`}
                          psalm={col.psalm}
                          collectText={col.collect}
                          fontSize={fontSize}
                          readingMode={readingMode}
                          showPsalmNumber
                        />
                      ))}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs italic text-stone-500 dark:text-stone-400">
            {isChronological
              ? '[*Abra as Escrituras Sagradas e leia a leitura do dia do plano cronológico.*]'
              : '[*Consulte as leituras bíblicas da estação no Lecionário Reformado.*]'}
          </p>
        )}

        {secondaryResolved.length > 0 && bundle.secondaryReadingsLabel && (
          <div className="pt-2 border-t border-stone-200/60 dark:border-slate-800/70 space-y-2.5">
            <button
              type="button"
              onClick={() => setShowSecondaryReadings((v) => !v)}
              aria-expanded={showSecondaryReadings}
              className="w-full min-h-[40px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-800/60 flex items-center justify-between gap-2 transition-colors"
            >
              <span>Outras leituras do ciclo ({bundle.secondaryReadingsLabel})</span>
              {showSecondaryReadings ? (
                <ChevronUp className="w-4 h-4 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" />
              )}
            </button>

            {showSecondaryReadings && (
              <div className="space-y-3">
                {secondaryResolved.map((reading) => (
                  <div key={reading.id} className="space-y-2.5">
                    <BiblicalReadingCard
                      reading={reading}
                      defaultExpanded={false}
                      loading={bibleLoading}
                      readingMode={readingMode}
                    />
                    {reading.psalmNumbers && reading.psalmNumbers.length > 0 && (
                      <SungPsalmInlineLinks
                        referenceText={reading.referenceText}
                        lectionaryContextId={bundle.entry.id}
                        excludePsalmNumbers={mainPsalmNumbers}
                      />
                    )}
                    {reading.psalmCollects &&
                      reading.psalmCollects
                        .filter((col) => !mainPsalmNumbers.has(col.psalm))
                        .map((col) => (
                          <PsalmCollectCard
                            key={`lect-sec-collect-${reading.id}-${col.psalm}`}
                            psalm={col.psalm}
                            collectText={col.collect}
                            fontSize={fontSize}
                            readingMode={readingMode}
                            showPsalmNumber
                          />
                        ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
          </>
        )}
      </div>

      {/* 3. Leitura do Salmo + Coleta do Salmo — só quando há leituras
          de salmo resolvidas (Fase 6); nos ofícios elas vivem no cartão
          expansível do OfficeReader. */}
      {hasPsalmReadings && (
        <div className="space-y-4 rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/45 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {isHojeVariant ? (
            <CollapsibleSectionHeader
              open={salmoOpen}
              onToggle={() => setSalmoOpen((v) => !v)}
              symbol="triqueta"
              accentClass={seasonTheme.textAccentClass}
              label={`Leitura do Salmo (Mês ${dayInfo.psalmPlanMonth}, Dia ${dayInfo.psalmPlanDay.day})`}
            />
          ) : (
            <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-stone-900 dark:text-stone-100">
              <LiturgicalSymbolIcon
                symbol="triqueta"
                className={`w-4 h-4 shrink-0 ${seasonTheme.textAccentClass}`}
              />
              <span>
                Leitura do Salmo (Mês {dayInfo.psalmPlanMonth}, Dia {dayInfo.psalmPlanDay.day})
              </span>
            </h3>
          )}

          <a
            href={PSALMS_PLAYLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold underline decoration-stone-400/80 underline-offset-2 text-stone-900 dark:text-stone-100 hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
          >
            <Music className="w-3.5 h-3.5 shrink-0" />
            <span>Aprenda a cantar os salmos</span>
            <ExternalLink className="w-3 h-3 shrink-0 opacity-75" />
          </a>
        </div>

        {(!isHojeVariant || salmoOpen) && (
        <div className="space-y-4">
          {psalmSections.map((sec) => (
            <PsalmReadingWithCollect
              key={sec.key}
              slotLabel={sec.slotLabel}
              readings={sec.readings}
              defaultExpanded={sec.defaultExpanded}
              loading={bibleLoading}
              readingMode={readingMode}
              fontSize={fontSize}
              mainPsalmNumbers={mainPsalmNumbers}
            />
          ))}
        </div>
        )}
      </div>
      )}

      {/* 4. Catecismo (Pergunta & Resposta) */}
      {bundle.catechism && (
        <div className="space-y-2.5 rounded-xl border border-amber-300/70 dark:border-amber-800/60 bg-[#FBF7EB] dark:bg-amber-950/20 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-stone-50">
            <LiturgicalSymbolIcon
              symbol="sarca-ardente"
              className={`w-4 h-4 shrink-0 ${seasonTheme.textAccentClass}`}
            />
            <span>
              {isChronological
                ? 'Pequeno Catecismo Reformado (Pergunta & Resposta)'
                : 'Catecismo (Pergunta & Resposta)'}
            </span>
          </h3>
          <LiturgicalText
            content={bundle.catechism}
            fontSize={fontSize}
            readingMode={readingMode}
          />
        </div>
      )}

      {/* 5. Documento Confessional */}
      {bundle.confession && (
        <div className="space-y-2.5 rounded-xl border border-stone-300/85 dark:border-slate-700/85 bg-white/95 dark:bg-slate-900/65 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-stone-50">
            <LiturgicalSymbolIcon
              symbol="cruz-celta"
              className={`w-4 h-4 shrink-0 ${seasonTheme.textAccentClass}`}
            />
            <span>Documento Confessional</span>
          </h3>
          <LiturgicalText
            content={bundle.confession}
            fontSize={fontSize}
            readingMode={readingMode}
          />
        </div>
      )}

      {/* 6. Leitura Responsiva */}
      {bundle.responsiveReading && (
        <div className="space-y-2.5 pt-4 border-t border-stone-200/75 dark:border-slate-800/80">
          {isHojeVariant ? (
            <CollapsibleSectionHeader
              open={responsivaOpen}
              onToggle={() => setResponsivaOpen((v) => !v)}
              symbol="pomba-espirito"
              accentClass={seasonTheme.textAccentClass}
              label="Leitura Responsiva"
            />
          ) : (
            <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-stone-900 dark:text-stone-100">
              <LiturgicalSymbolIcon
                symbol="pomba-espirito"
                className={`w-4 h-4 shrink-0 ${seasonTheme.textAccentClass}`}
              />
              <span>Leitura Responsiva</span>
            </h3>
          )}
          {(!isHojeVariant || responsivaOpen) && (
            <LiturgicalText
              content={bundle.responsiveReading}
              fontSize={fontSize}
              readingMode={readingMode}
            />
          )}
        </div>
      )}
        </>
      )}
    </section>
  );
};
