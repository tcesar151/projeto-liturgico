import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Heart,
  Music,
  Share2,
} from 'lucide-react';
import { FontSizeOption, useAppState } from '../context/AppStateContext';
import { CREEDS } from '../data/creeds';
import { Office } from '../data/types';
import { POST_READING_LITURGICAL_RESPONSE } from '../lib/bibleRepository';
import { SUPLICA_POR_SANTIDADE } from '../lib/confessionalLinks';
import { getHymnForOffice, getOfficeFixedHymn, PSALMS_PLAYLIST_URL } from '../lib/hymnLinks';
import { getLectionaryBundleForOffice } from '../lib/lectionaryDetails';
import { getSuggestedTimeOfDay, SEASON_THEMES } from '../lib/liturgicalCalendar';
import { buildStructuredOfficeFlow } from '../lib/liturgicalFlow';
import { getSungPsalmForOffice } from '../lib/sungPsalmLinks';
import { DailyLectionaryPanel } from './DailyLectionaryPanel';
import { BibleRefText, LiturgicalText } from './LiturgicalMark';
import { AudioControls } from './AudioControls';
import { getOfficeSymbol, LiturgicalSymbolIcon } from './LiturgicalSymbols';

const FONT_STEPS: FontSizeOption[] = ['sm', 'md', 'lg', 'xl'];

export const OfficeReader: React.FC<{
  office: Office;
  onBack: () => void;
}> = ({ office, onBack }) => {
  const {
    readingMode,
    setReadingMode,
    fontSize,
    setFontSize,
    favoriteOffices,
    toggleFavoriteOffice,
    isReadToday,
    toggleReadToday,
    copyText,
    shareText,
    liturgicalToday,
    bibleDataset,
    setActiveTab,
    setMaisSection,
  } = useAppState();

  const [showSuplicaSantidade, setShowSuplicaSantidade] = useState(false);
  const [showCredoApostolico, setShowCredoApostolico] = useState(false);

  // O ofício do pequeno grupo e o do culto familiar já trazem o Credo
  // Apostólico integral no próprio texto; nos demais, oferece-se a opção
  // de recitá-lo no passo da afirmação de fé.
  const credoApostolico = useMemo(
    () => CREEDS.find((c) => c.id === 'apostolico') || null,
    []
  );
  const ofereceCredoApostolico =
    credoApostolico !== null &&
    office.id !== 'oficio-pequenos-grupos' &&
    office.id !== 'oficio-culto-familiar';

  const isFav = favoriteOffices.includes(office.id);
  const readDone = isReadToday(office.id);
  const seasonTheme = SEASON_THEMES[liturgicalToday.colorId];
  const activeTimeOfDay = office.timeOfDay || getSuggestedTimeOfDay();

  const officeBundle = useMemo(
    () => getLectionaryBundleForOffice(office, liturgicalToday),
    [office, liturgicalToday]
  );

  const fixedHymn = useMemo(() => getOfficeFixedHymn(office.id), [office.id]);

  const dailyOfficeHymn = useMemo(
    () =>
      getHymnForOffice(
        office.id,
        office.group,
        office.season,
        liturgicalToday.date,
        liturgicalToday.season,
        liturgicalToday.seasonalOfficeId
      ),
    [
      office.id,
      office.group,
      office.season,
      liturgicalToday.date,
      liturgicalToday.season,
      liturgicalToday.seasonalOfficeId,
    ]
  );

  const dailyOfficeSungPsalm = useMemo(
    () =>
      getSungPsalmForOffice(
        office.id,
        office.group,
        office.season,
        liturgicalToday,
        activeTimeOfDay
      ),
    [office.id, office.group, office.season, liturgicalToday, activeTimeOfDay]
  );

  const structuredFlow = useMemo(
    () =>
      buildStructuredOfficeFlow(office, {
        bundle: officeBundle,
        bibleDataset,
      }),
    [office, officeBundle, bibleDataset]
  );

  const headerSymbol = useMemo(
    () => getOfficeSymbol(office, liturgicalToday),
    [office, liturgicalToday]
  );

  const fullPlainText = useMemo(() => {
    const parts = [office.title];
    if (office.subtitle) parts.push(office.subtitle);
    if (office.liturgicalColor) parts.push(`Cor litúrgica: ${office.liturgicalColor}`);
    parts.push('');

    if (fixedHymn) {
      parts.push(`${fixedHymn.sectionTitle.toUpperCase()}: ${fixedHymn.linkLabel} (${fixedHymn.url})`);
      parts.push('');
    }
    if (dailyOfficeHymn) {
      parts.push(`HINO DO DIA: ${dailyOfficeHymn.title} — ${dailyOfficeHymn.origin} (${dailyOfficeHymn.url})`);
      parts.push('');
    }
    if (dailyOfficeSungPsalm) {
      parts.push(
        `SALMO CANTADO DESTE OFÍCIO: Sl ${dailyOfficeSungPsalm.psalm}${
          dailyOfficeSungPsalm.stanza ? `.${dailyOfficeSungPsalm.stanza}` : ''
        } — ${dailyOfficeSungPsalm.title} (${dailyOfficeSungPsalm.origin}) (${dailyOfficeSungPsalm.url})`
      );
      parts.push('');
    }

    for (const step of structuredFlow.steps) {
      parts.push(`${String(step.stepNumber).padStart(2, '0')}. ${step.title.toUpperCase()}`);
      if (step.key === 'palavra' && officeBundle) {
        if (officeBundle.coleta) parts.push(`Coleta:\n${officeBundle.coleta}\n`);
        if (structuredFlow.readings.length > 0) {
          for (const reading of structuredFlow.readings) {
            parts.push(`${reading.label}: ${reading.referenceText}`);
            if (reading.available && reading.verses.length > 0) {
              parts.push(reading.verses.map((v) => `${v.verse} ${v.text}`).join(' '));
              parts.push(POST_READING_LITURGICAL_RESPONSE);
            }
            if (reading.psalmCollects) {
              for (const col of reading.psalmCollects) {
                parts.push(`Coleta (Salmo ${col.psalm}): ${col.collect}`);
              }
            }
            parts.push('');
          }
        } else {
          if (officeBundle.primaryReadings) {
            parts.push(`Leituras do Lecionário (${officeBundle.readingsLabel}): ${officeBundle.primaryReadings}`);
          }
          parts.push(
            `Leitura do Salmo: Manhã: ${officeBundle.psalmMorning} · Noite: ${officeBundle.psalmEvening} (${PSALMS_PLAYLIST_URL})`
          );
        }
        if (officeBundle.catechism) parts.push(`Catecismo:\n${officeBundle.catechism}`);
        if (officeBundle.confession) parts.push(`Documento Confessional:\n${officeBundle.confession}`);
        if (officeBundle.responsiveReading) {
          parts.push(`Leitura Responsiva:\n${officeBundle.responsiveReading}`);
        }
      } else {
        parts.push(step.content);
        if (step.key === 'confissao' && !structuredFlow.hasEmbeddedDecalogue) {
          parts.push('', SUPLICA_POR_SANTIDADE.plainText());
        }
      }
      parts.push('');
    }
    return parts.join('\n');
  }, [office, fixedHymn, dailyOfficeHymn, dailyOfficeSungPsalm, structuredFlow, officeBundle]);

  // Texto para narração: só o texto litúrgico/bíblico, na ordem do ofício.
  // Sem links de hino/cântico (são URLs do YouTube, não texto para ouvir).
  const officeSpeechText = useMemo(() => {
    const parts = [office.title];
    if (office.subtitle) parts.push(office.subtitle);
    for (const step of structuredFlow.steps) {
      parts.push(`${step.title}.`);
      if (step.key === 'palavra' && officeBundle) {
        if (officeBundle.coleta) parts.push(officeBundle.coleta);
        if (structuredFlow.readings.length > 0) {
          for (const reading of structuredFlow.readings) {
            parts.push(`${reading.label}: ${reading.referenceText}`);
            if (reading.available && reading.verses.length > 0) {
              parts.push(reading.verses.map((v) => `${v.verse} ${v.text}`).join(' '));
              parts.push(POST_READING_LITURGICAL_RESPONSE);
            }
          }
        }
        if (officeBundle.catechism) parts.push(officeBundle.catechism);
        if (officeBundle.confession) parts.push(officeBundle.confession);
        if (officeBundle.responsiveReading) parts.push(officeBundle.responsiveReading);
      } else {
        parts.push(step.content);
        if (step.key === 'confissao' && !structuredFlow.hasEmbeddedDecalogue) {
          parts.push(SUPLICA_POR_SANTIDADE.plainText());
        }
      }
    }
    return parts.join('\n');
  }, [office, structuredFlow, officeBundle]);

  const adjustFont = (delta: number) => {
    const idx = FONT_STEPS.indexOf(fontSize);
    const next = Math.min(FONT_STEPS.length - 1, Math.max(0, idx + delta));
    setFontSize(FONT_STEPS[next]);
  };

  const scrollToStep = (stepNumber: number) => {
    const el = document.getElementById(`office-step-${stepNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-7">
      {/* Top Action Bar (sticky in Reading Mode) */}
      <div
        className={`${
          readingMode
            ? 'sticky top-0 z-30 -mx-5 sm:-mx-8 px-5 sm:px-8 py-3 bg-[#FAF6EE]/95 dark:bg-[#090E16]/95 backdrop-blur-md border-b border-stone-200/70 dark:border-slate-800/80'
            : 'flex flex-wrap items-center justify-between gap-3'
        } flex items-center justify-between`}
      >
        <button
          onClick={() => {
            if (readingMode) setReadingMode(false);
            else onBack();
          }}
          className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-slate-800/60 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>{readingMode ? 'Sair do modo leitura' : 'Voltar aos ofícios'}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {readingMode && (
            <div className="flex items-center border border-stone-200 dark:border-slate-800 rounded-xl overflow-hidden mr-1">
              <button
                onClick={() => adjustFont(-1)}
                disabled={fontSize === 'sm'}
                aria-label="Diminuir fonte"
                className="min-h-[40px] px-2.5 text-xs font-bold text-stone-700 dark:text-stone-300 disabled:opacity-35 hover:bg-stone-200/50 dark:hover:bg-slate-800"
              >
                A-
              </button>
              <button
                onClick={() => adjustFont(1)}
                disabled={fontSize === 'xl'}
                aria-label="Aumentar fonte"
                className="min-h-[40px] px-2.5 text-sm font-bold text-stone-700 dark:text-stone-300 disabled:opacity-35 hover:bg-stone-200/50 dark:hover:bg-slate-800 border-l border-stone-200 dark:border-slate-800"
              >
                A+
              </button>
            </div>
          )}

          <button
            onClick={() => setReadingMode(!readingMode)}
            className={`min-h-[44px] px-3.5 rounded-xl flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
              readingMode
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                : 'border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-stone-800 dark:text-stone-200 hover:border-stone-400'
            }`}
          >
            {readingMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{readingMode ? 'Modo normal' : 'Iniciar leitura'}</span>
          </button>
        </div>
      </div>

      {/* Office Header */}
      <header className="pb-6 border-b border-stone-200/80 dark:border-slate-800/80">
        <div className="flex items-start gap-3.5">
          <div className={`p-2.5 rounded-xl ${seasonTheme.softBgClass} ${seasonTheme.textAccentClass} shrink-0 mt-0.5`}>
            <LiturgicalSymbolIcon symbol={headerSymbol} className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
              {office.group === 'estacao' && 'Ofício da Estação Litúrgica'}
              {office.group === 'diario' && 'Ofício Litúrgico Diário'}
              {office.group === 'semana' && 'Ofício por Dia da Semana'}
              {office.group === 'familia' && 'Devoção Comunitária e Familiar'}
              {office.liturgicalColor && ` · Cor: ${office.liturgicalColor}`}
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-950 dark:text-stone-50 mt-1.5 tracking-tight">
              {office.title}
            </h1>
            {office.subtitle && (
              <p className="text-sm sm:text-base font-bold text-stone-600 dark:text-stone-400 mt-1.5">
                {office.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            onClick={() => toggleReadToday(office.id)}
            className={`min-h-[44px] px-4 rounded-xl flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
              readDone
                ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                : 'border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-stone-700 dark:text-stone-200 hover:border-stone-400'
            }`}
          >
            {readDone ? <Check className="w-4 h-4" /> : <BookOpenCheck className="w-4 h-4" />}
            <span>{readDone ? 'Lido hoje' : 'Já li hoje'}</span>
          </button>

          <button
            onClick={() => toggleFavoriteOffice(office.id)}
            className={`min-h-[44px] px-3.5 rounded-xl border flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
              isFav
                ? `${seasonTheme.softBgClass} ${seasonTheme.borderAccentClass} ${seasonTheme.textAccentClass}`
                : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-stone-700 dark:text-stone-300 hover:border-stone-400'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
            <span>{isFav ? 'Salvo' : 'Favoritar'}</span>
          </button>

          <button
            onClick={() => copyText(fullPlainText, 'Ofício copiado com formatação limpa')}
            className="min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs sm:text-sm font-bold text-stone-700 dark:text-stone-300 hover:border-stone-400 flex items-center gap-2 whitespace-nowrap"
          >
            <Copy className="w-4 h-4" />
            <span>Copiar</span>
          </button>

          <button
            onClick={() => shareText(office.title, fullPlainText)}
            className="min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs sm:text-sm font-bold text-stone-700 dark:text-stone-300 hover:border-stone-400 flex items-center gap-2 whitespace-nowrap"
          >
            <Share2 className="w-4 h-4" />
            <span>Compartilhar</span>
          </button>

          {(office.timeOfDay === 'manha' || office.timeOfDay === 'noite') && (
            <AudioControls text={officeSpeechText} label="Ouvir" />
          )}
        </div>

        {/* Canonical 8-Step Jump Strip */}
        <div className="mt-5 pt-4 border-t border-stone-200/60 dark:border-slate-800/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {structuredFlow.steps.map((st) => (
            <button
              key={st.key}
              onClick={() => scrollToStep(st.stepNumber)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50 hover:bg-stone-200/50 dark:hover:bg-slate-800/60 whitespace-nowrap transition-colors"
            >
              {st.stepNumber}. {st.title.split('(')[0].trim()}
            </button>
          ))}
        </div>
      </header>

      {/* Fixed Morning/Evening Chant/Hymn Card */}
      {fixedHymn && (
        <section
          aria-label={fixedHymn.sectionTitle}
          className="max-w-2xl rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="space-y-1">
            <div className={`flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold ${seasonTheme.textAccentClass}`}>
              <Music className="w-4 h-4 shrink-0" />
              <span>{fixedHymn.sectionTitle}</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              {fixedHymn.description}
            </p>
          </div>
          <a
            href={fixedHymn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>{fixedHymn.linkLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </section>
      )}

      {/* Daily/Seasonal Curated Hymn Link ("Ouvir hino do dia") */}
      {dailyOfficeHymn && (
        <section
          aria-label="Hino sugerido para este ofício"
          className="max-w-2xl rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/75 dark:bg-[#111A27] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="min-w-0 space-y-0.5">
            <div className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] font-bold ${seasonTheme.textAccentClass}`}>
              <Music className="w-3.5 h-3.5 shrink-0" />
              <span>
                {office.group === 'estacao' ? 'Hino do Tempo Litúrgico' : 'Hino Devocional do Dia'}
              </span>
            </div>
            <p className="text-sm font-bold text-stone-950 dark:text-stone-50 leading-snug">
              {dailyOfficeHymn.title}
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              {dailyOfficeHymn.origin}
            </p>
          </div>
          <a
            href={dailyOfficeHymn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Ouvir hino do dia</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
          </a>
        </section>
      )}

      {/* Daily/LOC Sung Psalm Link ("Ouvir salmo deste ofício") */}
      {dailyOfficeSungPsalm && (
        <section
          aria-label="Salmo cantado sugerido para este ofício"
          className="max-w-2xl rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/75 dark:bg-[#111A27] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="min-w-0 space-y-0.5">
            <div className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] font-bold ${seasonTheme.textAccentClass}`}>
              <Music className="w-3.5 h-3.5 shrink-0" />
              <span>
                {office.group === 'estacao'
                  ? 'Salmo Cantado do Tempo Litúrgico'
                  : activeTimeOfDay === 'manha'
                  ? 'Salmo Cantado da Manhã (LOC)'
                  : activeTimeOfDay === 'meio-dia'
                  ? 'Salmo Cantado do Meio-Dia (LOC)'
                  : 'Salmo Cantado da Noite (LOC)'}
              </span>
            </div>
            <p className="text-sm font-bold text-stone-950 dark:text-stone-50 leading-snug">
              Sl {dailyOfficeSungPsalm.psalm}
              {dailyOfficeSungPsalm.stanza ? `.${dailyOfficeSungPsalm.stanza}` : ''} —{' '}
              {dailyOfficeSungPsalm.title}
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              {dailyOfficeSungPsalm.origin}
            </p>
          </div>
          <a
            href={dailyOfficeSungPsalm.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Ouvir salmo deste ofício</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
          </a>
        </section>
      )}

      {/* Structured Liturgical Flow */}
      <article className="space-y-10 max-w-2xl">
        {structuredFlow.steps.map((step) => (
          <section
            key={step.key}
            id={`office-step-${step.stepNumber}`}
            className="scroll-mt-20 pb-9 border-b border-stone-200/70 dark:border-slate-800/70 last:border-b-0 space-y-5"
          >
            {/* Moment Heading (bold hierarchical Inter + Liturgical Symbol) */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg ${seasonTheme.softBgClass} ${seasonTheme.textAccentClass} shrink-0`}
                >
                  <LiturgicalSymbolIcon symbol={step.symbol} className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono tabular-nums text-stone-400 dark:text-stone-500 font-bold">
                  {String(step.stepNumber).padStart(2, '0')}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50 tracking-tight">
                  {step.title}
                </h2>
              </div>

              {step.rubric && (
                <div className="sm:pl-11">
                  <LiturgicalText content={step.rubric} fontSize={fontSize} readingMode={readingMode} />
                </div>
              )}
            </div>

            {/* Step 4: BLOCO DE LEITURAS DA PALAVRA */}
            {step.key === 'palavra' ? (
              officeBundle ? (
                <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/75 dark:bg-[#111A27] p-4 sm:p-6">
                  <DailyLectionaryPanel
                    dayInfo={liturgicalToday}
                    bundle={officeBundle}
                    fontSize={fontSize}
                    readingMode={readingMode}
                    activeTimeOfDay={activeTimeOfDay}
                    variant="embedded"
                  />
                </div>
              ) : (
                <LiturgicalText
                  content="[*Abra as Escrituras Sagradas seguindo o Lecionário Reformado e o Saltério do dia.*]"
                  fontSize={fontSize}
                  readingMode={readingMode}
                />
              )
            ) : (
              <div className="space-y-5">
                <LiturgicalText
                  content={step.content}
                  fontSize={fontSize}
                  readingMode={readingMode}
                />

                {/* Step 2 Extra Option: Súplica por Santidade (Êxodo 20.3-17) */}
                {step.key === 'confissao' && (
                  <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/80 dark:bg-[#111A27] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setShowSuplicaSantidade((v) => !v)}
                      aria-expanded={showSuplicaSantidade}
                      className="w-full min-h-[52px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-200/35 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`${seasonTheme.textAccentClass} shrink-0`}>
                          <LiturgicalSymbolIcon symbol="sarca-ardente" className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-sm sm:text-base font-bold text-stone-950 dark:text-stone-50">
                            Opção de Confissão: Súplica por Santidade (Êxodo 20.3-17)
                          </span>
                          <span className="block text-xs text-stone-500 dark:text-stone-400">
                            Oração guiada pelos Dez Mandamentos e súplica de gratidão
                          </span>
                        </div>
                      </div>
                      {showSuplicaSantidade ? (
                        <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-stone-500 shrink-0" />
                      )}
                    </button>

                    {showSuplicaSantidade && (
                      <div className="px-4 sm:px-6 pb-6 pt-3 border-t border-stone-200/70 dark:border-slate-800/80 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50">
                            {SUPLICA_POR_SANTIDADE.title} (
                            <BibleRefText text={SUPLICA_POR_SANTIDADE.referenceText} />)
                          </h3>
                        </div>

                        <LiturgicalText
                          content={SUPLICA_POR_SANTIDADE.rubric}
                          fontSize={fontSize}
                          readingMode={readingMode}
                        />

                        {/* Stacked 1| through 10| Commandments */}
                        <div className="space-y-3 pt-1">
                          {SUPLICA_POR_SANTIDADE.items.map((item) => (
                            <div
                              key={item.number}
                              className="flex items-start gap-3 py-2 border-b border-stone-200/60 dark:border-slate-800/70 last:border-b-0"
                            >
                              <span className="text-xs sm:text-sm font-bold tabular-nums text-stone-500 dark:text-stone-400 pt-0.5 shrink-0 min-w-[26px]">
                                {item.number}|
                              </span>
                              <div className="space-y-1 text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200">
                                <p className="font-bold text-stone-950 dark:text-stone-50">
                                  {item.commandment}
                                </p>
                                <p>{item.prayer}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-stone-200/70 dark:border-slate-800/80">
                          <LiturgicalText
                            content={`${SUPLICA_POR_SANTIDADE.gratitudeTitle} ${SUPLICA_POR_SANTIDADE.gratitudePrayer}`}
                            fontSize={fontSize}
                            readingMode={readingMode}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Afirmação de fé: opção de recitar o Credo Apostólico */}
                {step.key === 'credo' &&
                  ofereceCredoApostolico &&
                  !step.content.includes('Creio em Deus Pai, Todo-poderoso') && (
                    <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/80 dark:bg-[#111A27] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setShowCredoApostolico((v) => !v)}
                        aria-expanded={showCredoApostolico}
                        className="w-full min-h-[52px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-200/35 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={`${seasonTheme.textAccentClass} shrink-0`}>
                            <LiturgicalSymbolIcon symbol="cruz-celta" className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-sm sm:text-base font-bold text-stone-950 dark:text-stone-50">
                              Opção: recitar o Credo Apostólico
                            </span>
                            <span className="block text-xs text-stone-500 dark:text-stone-400">
                              Afirmação de fé — Credo Apostólico, texto integral
                            </span>
                          </div>
                        </div>
                        {showCredoApostolico ? (
                          <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-stone-500 shrink-0" />
                        )}
                      </button>

                      {showCredoApostolico && (
                        <div className="px-4 sm:px-6 pb-6 pt-3 border-t border-stone-200/70 dark:border-slate-800/80">
                          <LiturgicalText
                            content={credoApostolico.content}
                            fontSize={fontSize}
                            readingMode={readingMode}
                          />
                        </div>
                      )}
                    </div>
                  )}

                {/* Fase 4 — outros documentos confessionais (offline) */}
                {step.key === 'credo' && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('mais');
                      setMaisSection('credos');
                    }}
                    className="text-xs font-bold text-stone-700 dark:text-stone-300 underline decoration-stone-400/75 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 text-left"
                  >
                    Ver outros documentos confessionais (texto integral, offline)
                  </button>
                )}
              </div>
            )}
          </section>
        ))}
      </article>

      {/* Bottom completion button */}
      <div className="pt-4 pb-8 max-w-2xl flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 dark:border-slate-800/80">
        <button
          onClick={() => toggleReadToday(office.id)}
          className={`min-h-[48px] px-5 rounded-xl flex items-center gap-2.5 text-sm font-bold transition-colors ${
            readDone
              ? 'bg-emerald-700 text-white dark:bg-emerald-600'
              : 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
          }`}
        >
          <Check className="w-4 h-4" />
          <span>{readDone ? 'Ofício concluído hoje' : 'Concluir e marcar "Já li hoje"'}</span>
        </button>

        <button
          onClick={() => {
            setReadingMode(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="min-h-[44px] px-4 rounded-xl text-sm font-bold text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-slate-800/60"
        >
          Voltar ao topo
        </button>
      </div>
    </div>
  );
};
