import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  BookOpenText,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  EyeOff,
  Heart,
  Layers,
  Music,
} from 'lucide-react';
import { FontSizeOption, useAppState } from '../context/AppStateContext';
import { CREEDS } from '../data/creeds';
import { Office } from '../data/types';
import { POST_READING_LITURGICAL_RESPONSE } from '../lib/bibleRepository';
import { SUPLICA_POR_SANTIDADE } from '../lib/confessionalLinks';
import {
  getHymnAfterAffirmation,
  getHymnAfterPaiNosso,
  getHymnForOffice,
  getOfficeFixedHymn,
} from '../lib/hymnLinks';
import { getLectionaryBundleForOffice } from '../lib/lectionaryDetails';
import { getSuggestedTimeOfDay, SEASON_THEMES } from '../lib/liturgicalCalendar';
import { buildStructuredOfficeFlow, isShortOfficeId } from '../lib/liturgicalFlow';
import {
  buildOfficeMainPartsPlainText,
  buildOfficePlainText,
  stripInlineSuplicaPorSantidade,
} from '../lib/plainText';
import { buildExportFilename } from '../lib/exportText';
import { getSungPsalmForOffice, resolveSungPsalmsFromReferenceText } from '../lib/sungPsalmLinks';
import { buildOfficeScrollCards } from '../lib/scrollMode';
import { marcarHabitoDoOficioScroll } from '../lib/produtividadeSync';
import { ScrollReader } from './ScrollReader';
import { DailyLectionaryPanel } from './DailyLectionaryPanel';
import { BiblicalReadingCard } from './BiblicalReadingCard';
import { PsalmCollectCard } from './PsalmCollectCard';
import { ExportTextActions } from './ExportTextActions';
import { LoginHint } from './LoginHint';
import { BibleRefText, LiturgicalText } from './LiturgicalMark';
import { AudioControls } from './AudioControls';
import { getOfficeSymbol, LiturgicalSymbolIcon, LiturgicalSymbolId } from './LiturgicalSymbols';

const FONT_STEPS: FontSizeOption[] = ['sm', 'md', 'lg', 'xl'];

/**
 * Cartão expansível no mesmo padrão visual e de interação do cartão
 * "Súplica por Santidade" (Fase 6): cabeçalho com ícone, título,
 * subtítulo e seta; o conteúdo fica atrás da borda superior, fechado
 * por omissão.
 */
const ExpandableOfficeSection: React.FC<{
  symbol: LiturgicalSymbolId;
  accentClassName: string;
  title: string;
  subtitle: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}> = ({ symbol, accentClassName, title, subtitle, expanded, onToggle, children }) => (
  <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/80 dark:bg-[#111A27] overflow-hidden">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      className="w-full min-h-[52px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-200/35 dark:hover:bg-slate-800/40 transition-colors"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className={`${accentClassName} shrink-0`}>
          <LiturgicalSymbolIcon symbol={symbol} className="w-5 h-5" />
        </span>
        <div className="min-w-0">
          <span className="block text-sm sm:text-base font-bold text-stone-950 dark:text-stone-50">
            {title}
          </span>
          <span className="block text-xs text-stone-500 dark:text-stone-400">{subtitle}</span>
        </div>
      </div>
      {expanded ? (
        <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
      ) : (
        <ChevronDown className="w-4 h-4 text-stone-500 shrink-0" />
      )}
    </button>

    {expanded && (
      <div className="px-4 sm:px-6 pb-6 pt-3 border-t border-stone-200/70 dark:border-slate-800/80 space-y-4">
        {children}
      </div>
    )}
  </div>
);

/** Links "Ouvir salmo" para os salmos citados numa referência bíblica —
 * o mesmo formato do link inline do painel do lecionário. */
const SungPsalmInlineLinks: React.FC<{ referenceText: string }> = ({ referenceText }) => {
  const sungItems = useMemo(
    () => resolveSungPsalmsFromReferenceText(referenceText),
    [referenceText]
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

export const OfficeReader: React.FC<{
  office: Office;
  onBack: () => void;
  // Fase 22 — atalho para abrir este mesmo ofício com a leitura
  // cronológica. Só é passado nos ofícios com leitura do lecionário;
  // dentro do modo Scroll o atalho não aparece.
  onOpenChronological?: () => void;
  /** Fase 5 — modo cronológico: quando presente, as leituras bíblicas do
   * ofício seguem o plano cronológico do Planner (lectio continua) em
   * vez do lecionário; o resto do ofício não muda. */
  leituraCronologica?: { dia: number; leitura: string } | null;
}> = ({ office, onBack, leituraCronologica = null, onOpenChronological }) => {
  const {
    readingMode,
    setReadingMode,
    fontSize,
    setFontSize,
    favoriteOffices,
    toggleFavoriteOffice,
    isReadToday,
    toggleReadToday,
    liturgicalToday,
    bibleDataset,
    bibleLoading,
    setActiveTab,
    setMaisSection,
    setReflexaoDoDiaOpen,
  } = useAppState();

  const [showSuplicaSantidade, setShowSuplicaSantidade] = useState(false);
  const [showCredoApostolico, setShowCredoApostolico] = useState(false);
  const [showResponsiveReading, setShowResponsiveReading] = useState(false);
  const [showAdditionalPsalms, setShowAdditionalPsalms] = useState(false);
  // Fase 20 — modo Scroll (leitura por deslize). O ofício continua
  // abrindo no modo normal; o Scroll é uma escolha da pessoa.
  const [scrollOpen, setScrollOpen] = useState(false);

  // Fase 6 — ofícios curtos (só os dois `id`s em `SHORT_OFFICE_IDS`) e
  // modo cronológico (quando `leituraCronologica` está presente).
  const isShortOffice = isShortOfficeId(office.id);
  const isChronologicalOffice = leituraCronologica !== null;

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

  // Fase 5 — modo cronológico: só as leituras primárias mudam (o
  // painel do lecionário passa a mostrar a leitura cronológica do dia;
  // coleta, salmos, catecismo, documento confessional e leitura
  // responsiva continuam os do dia, como no ofício normal).
  // Fase 6 — no modo cronológico a coleta do tempo litúrgico sai (o
  // ofício não a exibe) e o rótulo "leituras do lecionário" passa a ser
  // "Leitura Bíblia em ordem cronológica".
  const officeBundle = useMemo(() => {
    const base = getLectionaryBundleForOffice(office, liturgicalToday);
    if (!leituraCronologica || !base) return base;
    return {
      ...base,
      contextTitle: `Leitura Bíblia em ordem cronológica — Dia ${leituraCronologica.dia} (Planner Escritura e Vida)`,
      readingsLabel: 'Leitura Bíblia em ordem cronológica',
      primaryReadings: leituraCronologica.leitura,
      secondaryReadings: undefined,
      secondaryReadingsLabel: undefined,
    };
  }, [office, liturgicalToday, leituraCronologica]);

  // Fase 6 — o painel do lecionário recebe o bundle filtrado para o que
  // a tela exibe. No modo cronológico saem a coleta do tempo litúrgico
  // e a leitura responsiva; nos ofícios curtos saem o trecho de
  // documento confessional, a leitura responsiva e as leituras
  // adicionais dos salmos; nos outros ofícios a leitura responsiva e os
  // salmos saem do painel e passam a ser exibidos nos cartões
  // expansíveis abaixo dele (o painel não tem opção para os ocultar —
  // ver pendência no relatório da Fase 6). O bundle original
  // (`officeBundle`) continua a alimentar a cópia completa e a narração,
  // que incluem o conteúdo expansível.
  const panelBundle = useMemo(() => {
    if (!officeBundle) return null;
    if (isChronologicalOffice) {
      return { ...officeBundle, coleta: '', responsiveReading: '' };
    }
    if (isShortOffice) {
      return {
        ...officeBundle,
        confession: '',
        responsiveReading: '',
        psalmMorning: '',
        psalmEvening: '',
      };
    }
    return {
      ...officeBundle,
      responsiveReading: '',
      psalmMorning: '',
      psalmEvening: '',
    };
  }, [officeBundle, isChronologicalOffice, isShortOffice]);

  const fixedHymn = useMemo(() => getOfficeFixedHymn(office.id), [office.id]);

  // Fase 5 — hinos fixos depois da afirmação de fé e do Pai Nosso.
  const hymnAfterAffirmation = useMemo(
    () => getHymnAfterAffirmation(activeTimeOfDay),
    [activeTimeOfDay]
  );
  const hymnAfterPaiNosso = useMemo(
    () => getHymnAfterPaiNosso(activeTimeOfDay),
    [activeTimeOfDay]
  );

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
        chronological: isChronologicalOffice,
      }),
    [office, officeBundle, bibleDataset, isChronologicalOffice]
  );

  // Fase 6 — leituras adicionais dos salmos (plano de 2 meses) para o
  // cartão expansível dos ofícios normais: ordenadas como no painel (à
  // noite, o salmo da noite vem primeiro).
  const psalmSlots = useMemo(() => {
    if (!officeBundle) return [];
    const psalms = structuredFlow.readings.filter((r) => r.kind === 'salmo');
    const morning = psalms.filter((r) => r.label.includes('Manhã'));
    const evening = psalms.filter((r) => !r.label.includes('Manhã'));
    const slots =
      activeTimeOfDay === 'noite'
        ? [
            {
              key: 'evening',
              slotLabel: `Noite (${officeBundle.psalmEvening})`,
              readings: evening,
              defaultExpanded: true,
            },
            {
              key: 'morning',
              slotLabel: `Manhã (${officeBundle.psalmMorning})`,
              readings: morning,
              defaultExpanded: false,
            },
          ]
        : [
            {
              key: 'morning',
              slotLabel: `Manhã (${officeBundle.psalmMorning})`,
              readings: morning,
              defaultExpanded: true,
            },
            {
              key: 'evening',
              slotLabel: `Noite (${officeBundle.psalmEvening})`,
              readings: evening,
              defaultExpanded: false,
            },
          ];
    return slots.filter((s) => s.readings.length > 0);
  }, [structuredFlow.readings, officeBundle, activeTimeOfDay]);

  const headerSymbol = useMemo(
    () => getOfficeSymbol(office, liturgicalToday),
    [office, liturgicalToday]
  );

  // Texto simples do ofício para "Copiar" / "Compartilhar": espelha a tela
  // na mesma ordem (ver `src/lib/plainText.ts` — Fase 4c). Antes era montado
  // aqui à mão e perdia rubricas, o Credo Apostólico opcional, as leituras
  // secundárias, os links "Ouvir salmo", a Súplica por Santidade quando o
  // Decálogo já estava embutido e o bloco "Leituras Bíblicas" dos ofícios
  // de família (que vive em `step.rubric`).
  const fullPlainText = useMemo(
    () =>
      buildOfficePlainText({
        office,
        structuredFlow,
        officeBundle,
        dayInfo: liturgicalToday,
        fixedHymn,
        dailyOfficeHymn,
        dailyOfficeSungPsalm,
        bibleDataset,
        activeTimeOfDay,
        credoApostolicoContent: credoApostolico ? credoApostolico.content : null,
        ofereceCredoApostolico,
        hymnAfterAffirmation,
        hymnAfterPaiNosso,
        leituraCronologica,
      }),
    [
      office,
      structuredFlow,
      officeBundle,
      liturgicalToday,
      fixedHymn,
      dailyOfficeHymn,
      dailyOfficeSungPsalm,
      bibleDataset,
      activeTimeOfDay,
      credoApostolico,
      ofereceCredoApostolico,
      hymnAfterAffirmation,
      hymnAfterPaiNosso,
      leituraCronologica,
    ]
  );

  // Texto das partes principais do ofício para "Copiar partes
  // principais" (Fase 6 — ver `src/lib/plainText.ts`).
  const mainPartsPlainText = useMemo(
    () =>
      buildOfficeMainPartsPlainText({
        office,
        structuredFlow,
        officeBundle,
        dayInfo: liturgicalToday,
        fixedHymn,
        dailyOfficeHymn,
        dailyOfficeSungPsalm,
        bibleDataset,
        activeTimeOfDay,
        credoApostolicoContent: credoApostolico ? credoApostolico.content : null,
        ofereceCredoApostolico,
        hymnAfterAffirmation,
        hymnAfterPaiNosso,
        leituraCronologica,
      }),
    [
      office,
      structuredFlow,
      officeBundle,
      liturgicalToday,
      fixedHymn,
      dailyOfficeHymn,
      dailyOfficeSungPsalm,
      bibleDataset,
      activeTimeOfDay,
      credoApostolico,
      ofereceCredoApostolico,
      hymnAfterAffirmation,
      hymnAfterPaiNosso,
      leituraCronologica,
    ]
  );

  // Texto para narração: só o texto litúrgico/bíblico, na ordem do ofício.
  // Sem links de hino/cântico (são URLs do YouTube, não texto para ouvir).
  // Fase 6 — espelha a tela: sem a coleta nem a leitura responsiva no
  // modo cronológico; sem o trecho confessional e a leitura responsiva
  // nos ofícios curtos. Narração (2026-12-12): só as leituras
  // principais do lecionário, sem os salmos adicionais por mês e sem a
  // Súplica por Santidade.
  const officeSpeechText = useMemo(() => {
    const parts = [office.title];
    if (office.subtitle) parts.push(office.subtitle);
    for (const step of structuredFlow.steps) {
      parts.push(`${step.title}.`);
      if (step.key === 'palavra' && officeBundle) {
        if (officeBundle.coleta && !isChronologicalOffice) parts.push(officeBundle.coleta);
        // Regra de narração (Tiago, 2026-12-12): nas leituras bíblicas,
        // narrar somente as leituras principais do lecionário. As
        // leituras adicionais dos salmos (salmos por mês, plano de 2
        // meses) ficam de fora da narração, em todos os ofícios. A tela
        // e a cópia continuam mostrando tudo.
        const speechReadings = structuredFlow.readings.filter(
          (r) => r.kind === 'lecionario'
        );
        if (speechReadings.length > 0) {
          for (const reading of speechReadings) {
            parts.push(`${reading.label}: ${reading.referenceText}`);
            if (reading.available && reading.verses.length > 0) {
              parts.push(reading.verses.map((v) => `${v.verse} ${v.text}`).join(' '));
              parts.push(POST_READING_LITURGICAL_RESPONSE);
            }
          }
        }
        if (officeBundle.catechism) parts.push(officeBundle.catechism);
        if (officeBundle.confession && !isShortOffice) parts.push(officeBundle.confession);
        if (officeBundle.responsiveReading && !isShortOffice && !isChronologicalOffice) {
          parts.push(officeBundle.responsiveReading);
        }
      } else {
        // Regra de narração (Tiago, 2026-12-12): pular a opção de
        // Súplica por Santidade nos Dez Mandamentos, tanto o cartão
        // quanto o trecho embutido no passo de confissão. Os Dez
        // Mandamentos em si continuam narrados.
        parts.push(
          step.key === 'confissao'
            ? stripInlineSuplicaPorSantidade(step.content)
            : step.content
        );
      }
    }
    return parts.join('\n');
  }, [office, structuredFlow, officeBundle, isChronologicalOffice, isShortOffice]);

  // Fase 20 — cartões do modo Scroll: leitura mais longa, com as
  // leituras completas do turno, os salmos adicionais daquele turno e
  // a Súplica por Santidade por extenso (ver src/lib/scrollMode.ts).
  const scrollCards = useMemo(
    () =>
      buildOfficeScrollCards(structuredFlow, {
        bundle: officeBundle,
        activeTimeOfDay,
        isShortOffice,
        isChronologicalOffice,
        credoApostolicoContent: credoApostolico ? credoApostolico.content : null,
        ofereceCredoApostolico,
      }),
    [
      structuredFlow,
      officeBundle,
      activeTimeOfDay,
      isShortOffice,
      isChronologicalOffice,
      credoApostolico,
      ofereceCredoApostolico,
    ]
  );

  const scrollStorageKey = `oficio:${office.id}:${liturgicalToday.isoDate}${
    leituraCronologica ? `:cronologico-${leituraCronologica.dia}` : ''
  }`;

  // Fase 20 — ao concluir o Scroll: marca "Já li hoje" (se ainda não
  // estiver marcado) e o hábito do ofício daquele turno na
  // Produtividade, pelo mesmo caminho de gravação dos hábitos.
  const handleScrollComplete = (): string | null => {
    if (!isReadToday(office.id)) {
      toggleReadToday(office.id);
    }
    const habitLabel = marcarHabitoDoOficioScroll(
      activeTimeOfDay === 'noite' ? 'noite' : 'manha'
    );
    return habitLabel
      ? `Ofício concluído. Hábito marcado na Produtividade: ${habitLabel}.`
      : 'Ofício concluído e marcado como lido hoje.';
  };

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

          {/* Fase 4d: "Copiar" mantém-se (Fase 4c), mas um ofício completo
              passa dos 30.000 caracteres e a cópia única é cortada no
              Android (limite do gestor de área de transferência do
              teclado). "Baixar (.txt)", "Compartilhar" (com ficheiro) e
              "Copiar partes principais" (Fase 6) dão saídas sem depender
              só da área de transferência. Enquanto a Bíblia local ainda
              está a carregar, as leituras viriam sem texto — os botões
              ficam desativados para não produzir uma exportação parcial
              em silêncio. */}
          <ExportTextActions
            text={fullPlainText}
            filename={buildExportFilename(
              'oficio',
              liturgicalToday.date,
              activeTimeOfDay
            )}
            title={office.title}
            disabled={bibleLoading}
            copyLabel="Copiar todo o ofício"
            mainPartsText={mainPartsPlainText}
          />

          {(office.timeOfDay === 'manha' || office.timeOfDay === 'noite') && (
            <AudioControls text={officeSpeechText} label="Ouvir" />
          )}
        </div>

        {/* Fase 5b: aviso discreto de login, junto de "Já li hoje" — só
            aparece quando a pessoa não está logada. */}
        <div className="mt-3">
          <LoginHint />
        </div>

        {/* Fase 5 — modo cronológico: aviso claro de que as leituras
            seguem o plano do Planner, não o lecionário do dia. */}
        {leituraCronologica && (
          <div className="mt-5 rounded-2xl border border-amber-600/30 dark:border-amber-700/40 bg-amber-500/10 dark:bg-amber-950/40 px-4 py-3 text-sm text-stone-700 dark:text-stone-300">
            <span className="font-bold">Ofício com leitura cronológica — Dia {leituraCronologica.dia}: </span>
            {leituraCronologica.leitura}. Lectio continua do Planner Escritura e Vida, em vez das
            leituras do lecionário.
          </div>
        )}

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

      {/* Fase 20 — botão grande do modo Scroll, no início do ofício,
          antes do primeiro trecho. O modo normal continua sendo o
          padrão; o Scroll é uma escolha. */}
      <button
        type="button"
        onClick={() => setScrollOpen(true)}
        disabled={bibleLoading}
        className="w-full max-w-2xl min-h-[56px] rounded-2xl text-white px-5 py-3.5 flex items-center gap-3.5 text-left transition-colors disabled:opacity-50 odr-sombra-suave odr-toque"
        style={{ backgroundColor: seasonTheme.primaryHex }}
      >
        <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 ring-1 ring-[#C9A227]/60 shrink-0">
          <Layers className="w-6 h-6" />
        </span>
        <span className="min-w-0">
          <span className="block text-base sm:text-lg font-bold leading-snug">
            Ativar modo Scroll
          </span>
          <span className="block text-xs sm:text-sm text-white/85 leading-snug">
            Leia o ofício por partes, deslizando: leituras completas, salmos do turno e a
            Súplica por Santidade.
          </span>
        </span>
      </button>

      {/* Fase 22 — atalho para o mesmo ofício com a leitura
          cronológica, só nos ofícios com leitura do lecionário e fora
          do modo Scroll. Botão secundário, abaixo do Scroll. */}
      {!isChronologicalOffice && officeBundle && onOpenChronological && (
        <button
          type="button"
          onClick={onOpenChronological}
          className="w-full max-w-2xl min-h-[52px] rounded-2xl border border-stone-300/90 dark:border-slate-700 bg-white dark:bg-[#111A27] px-5 py-3 flex items-center gap-3.5 text-left odr-sombra-suave odr-toque"
        >
          <span
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${seasonTheme.softBgClass} ${seasonTheme.textAccentClass} shrink-0`}
          >
            <BookOpenText className="w-5 h-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm sm:text-base font-bold text-stone-950 dark:text-stone-50 leading-snug">
              Ler este ofício com a leitura cronológica
            </span>
            <span className="block text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-snug">
              A Bíblia toda em um ano, no lugar das leituras do lecionário.
            </span>
          </span>
        </button>
      )}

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

      {/* Fase 5b: links do ofício ("Cante o catecismo com os seus
          filhos" no culto familiar) — junto dos outros links de
          hino/salmo, sem remover nenhum deles. */}
      {office.musicLinks && office.musicLinks.length > 0 && (
        <section
          aria-label="Cante o catecismo com os seus filhos"
          className="max-w-2xl rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/75 dark:bg-[#111A27] p-4 sm:p-5 space-y-2.5"
        >
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-stone-400">
            <Music className="w-3.5 h-3.5 shrink-0" />
            <span>Cante o catecismo com os seus filhos</span>
          </div>
          <div className="space-y-2">
            {office.musicLinks.map((m) => (
              <div key={m.url} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm font-bold text-stone-950 dark:text-stone-50 leading-snug min-w-0">
                  {m.title}
                </p>
                <a
                  href={m.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Ouvir no YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
                </a>
              </div>
            ))}
          </div>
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
              panelBundle ? (
                <>
                  <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/75 dark:bg-[#111A27] p-4 sm:p-6">
                    <DailyLectionaryPanel
                      dayInfo={liturgicalToday}
                      bundle={panelBundle}
                      fontSize={fontSize}
                      readingMode={readingMode}
                      activeTimeOfDay={activeTimeOfDay}
                      variant="embedded"
                    />
                  </div>

                  {/* Fase 6 — nos outros ofícios (não cronológicos, não
                      curtos) a leitura responsiva e as leituras
                      adicionais dos salmos ficam ocultas atrás de uma
                      seta, no mesmo padrão do cartão da Súplica por
                      Santidade. Nos ofícios cronológicos e curtos não
                      aparecem de todo (ver `panelBundle`). */}
                  {!isShortOffice && !isChronologicalOffice && officeBundle?.responsiveReading && (
                    <ExpandableOfficeSection
                      symbol="pomba-espirito"
                      accentClassName={seasonTheme.textAccentClass}
                      title="Leitura Responsiva"
                      subtitle="Leitura em revezamento — Dirigente e Congregação"
                      expanded={showResponsiveReading}
                      onToggle={() => setShowResponsiveReading((v) => !v)}
                    >
                      <LiturgicalText
                        content={officeBundle.responsiveReading}
                        fontSize={fontSize}
                        readingMode={readingMode}
                      />
                    </ExpandableOfficeSection>
                  )}

                  {!isShortOffice && !isChronologicalOffice && psalmSlots.length > 0 && (
                    <ExpandableOfficeSection
                      symbol="triqueta"
                      accentClassName={seasonTheme.textAccentClass}
                      title="Leituras adicionais dos salmos"
                      subtitle={`Plano de 2 meses · Mês ${liturgicalToday.psalmPlanMonth}, Dia ${liturgicalToday.psalmPlanDay.day}`}
                      expanded={showAdditionalPsalms}
                      onToggle={() => setShowAdditionalPsalms((v) => !v)}
                    >
                      {psalmSlots.map((slot) => (
                        <div key={slot.key} className="space-y-3">
                          {slot.readings.map((reading, idx) => (
                            <div key={reading.id} className="space-y-2.5">
                              <BiblicalReadingCard
                                reading={reading}
                                headingOverride={`Leitura do Salmo · ${slot.slotLabel}`}
                                defaultExpanded={slot.defaultExpanded && idx === 0}
                                loading={bibleLoading}
                                readingMode={readingMode}
                              />

                              <SungPsalmInlineLinks referenceText={reading.referenceText} />

                              {reading.psalmCollects &&
                                reading.psalmCollects.map((col) => (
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
                      ))}
                    </ExpandableOfficeSection>
                  )}
                </>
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

                {/* Step 2 Extra Option: Súplica por Santidade (Êxodo 20.3-17).
                    Fase 6 — nos ofícios curtos o cartão não é exibido. */}
                {step.key === 'confissao' && !isShortOffice && (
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

            {/* Fase 5 — hino fixo depois da afirmação de fé */}
            {step.key === 'credo' && hymnAfterAffirmation && (
              <section
                aria-label={hymnAfterAffirmation.sectionTitle}
                className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className={`flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold ${seasonTheme.textAccentClass}`}>
                    <Music className="w-4 h-4 shrink-0" />
                    <span>{hymnAfterAffirmation.sectionTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                    {hymnAfterAffirmation.description}
                  </p>
                </div>
                <a
                  href={hymnAfterAffirmation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>{hymnAfterAffirmation.linkLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </section>
            )}

            {/* Fase 5 — hino fixo depois do Pai Nosso */}
            {step.key === 'pai-nosso' && hymnAfterPaiNosso && (
              <section
                aria-label={hymnAfterPaiNosso.sectionTitle}
                className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className={`flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold ${seasonTheme.textAccentClass}`}>
                    <Music className="w-4 h-4 shrink-0" />
                    <span>{hymnAfterPaiNosso.sectionTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                    {hymnAfterPaiNosso.description}
                  </p>
                </div>
                <a
                  href={hymnAfterPaiNosso.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>{hymnAfterPaiNosso.linkLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </section>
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

      {/* Fase 20 — modo Scroll em tela cheia */}
      {scrollOpen && (
        <ScrollReader
          title={office.title}
          subtitle={office.subtitle}
          cards={scrollCards}
          storageKey={scrollStorageKey}
          onExit={() => setScrollOpen(false)}
          onGoHome={() => {
            setScrollOpen(false);
            setActiveTab('hoje');
          }}
          secondaryAction={{
            label: 'Abrir a reflexão do dia',
            onClick: () => {
              setScrollOpen(false);
              setActiveTab('hoje');
              setReflexaoDoDiaOpen(true);
            },
          }}
          onComplete={handleScrollComplete}
        />
      )}
    </div>
  );
};
