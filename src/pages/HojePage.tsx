import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookOpenText,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  HandHeart,
  Instagram,
  Music,
  ScrollText,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  X,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { LECTIONARY_ENTRIES } from '../data/lectionary';
import { DAILY_AND_WEEKLY_OFFICES } from '../data/officesDailyAndWeekly';
import { SEASONAL_OFFICES } from '../data/officesSeasonal';
import { PRAYERS } from '../data/prayers';
import { extractPsalmNumbersFromReferences, parseBibleReferences } from '../lib/bibleParser';
import { getDailyHymnBundle, INSTAGRAM_HANDLE_URL, PSALMS_PLAYLIST_URL } from '../lib/hymnLinks';
import { getDailyLectionaryBundle } from '../lib/lectionaryDetails';
import { getSuggestedTimeOfDay, SEASON_THEMES } from '../lib/liturgicalCalendar';
import {
  getDailySungPsalmBundle,
  getLectionarySundaySungPsalm,
  resolveSungPsalmsFromReferenceText,
} from '../lib/sungPsalmLinks';
import { DailyLectionaryPanel } from '../components/DailyLectionaryPanel';
import {
  LecionarioAnualCartaoInicial,
  LecionarioAnualFaixaInicial,
} from '../components/LecionarioAnualInfo';
import { DuvidasComunsModal } from '../components/DuvidasComunsModal';
import { BibleRefText, ColorSwatchDot } from '../components/LiturgicalMark';
import {
  getSeasonStage,
  LITURGICAL_COLORS_INFO,
} from '../components/LiturgicalGuideView';
import { getEstacaoDoutrinaByStageId } from '../data/estacoesDoutrina';
import { SupportProject } from '../components/SupportProject';
import { getSeasonSymbol, LiturgicalSymbolIcon, LiturgicalTrail } from '../components/LiturgicalSymbols';
import { PsalmCollectCard } from '../components/PsalmCollectCard';
import { ReflexaoDoDia } from '../components/ReflexaoDoDia';
import { ReflexaoReader } from '../components/ReflexaoReader';
import { getReflexaoDoDia } from '../lib/reflexaoDoDia';
import { abrirOficiosTab } from './OficiosPage';

export const HojePage: React.FC = () => {
  const {
    liturgicalToday,
    openOffice,
    setActiveTab,
    setSelectedPsalm,
    setSelectedPrayerId,
    setMaisSection,
    isReadToday,
    toggleReadToday,
    fontSize,
    reflexaoDoDiaOpen,
    setReflexaoDoDiaOpen,
  } = useAppState();

  const seasonTheme = SEASON_THEMES[liturgicalToday.colorId];
  const timeOfDay = getSuggestedTimeOfDay();

  // Suggested daily & seasonal office
  const suggestedDailyId =
    timeOfDay === 'manha'
      ? 'oficio-manha-completo'
      : timeOfDay === 'meio-dia'
      ? 'oficio-meio-dia'
      : 'oficio-noite-completo';

  const suggestedSeasonalOffice = useMemo(
    () =>
      SEASONAL_OFFICES.find((o) => o.id === liturgicalToday.seasonalOfficeId) ||
      SEASONAL_OFFICES[0],
    [liturgicalToday.seasonalOfficeId]
  );

  const suggestedDailyOffice = useMemo(
    () =>
      DAILY_AND_WEEKLY_OFFICES.find((o) => o.id === suggestedDailyId) ||
      DAILY_AND_WEEKLY_OFFICES[2],
    [suggestedDailyId]
  );

  const suggestedWeekdayOffice = useMemo(() => {
    const slot = timeOfDay === 'noite' ? 'vespertino' : 'matutino';
    return DAILY_AND_WEEKLY_OFFICES.find(
      (o) => o.id === `semana-${liturgicalToday.weekdayId}-${slot}`
    );
  }, [liturgicalToday.weekdayId, timeOfDay]);

  // First Psalm number from today's reading plan (morning or evening depending on time)
  const dailyPsalmSlot =
    timeOfDay === 'noite'
      ? liturgicalToday.psalmPlanDay.evening
      : liturgicalToday.psalmPlanDay.morning;

  const firstPsalmNumber = useMemo(() => {
    const m = dailyPsalmSlot.match(/\d+/);
    return m ? Number(m[0]) : 1;
  }, [dailyPsalmSlot]);

  const dailyPsalmNumbers = useMemo(() => {
    const nums = extractPsalmNumbersFromReferences(parseBibleReferences(dailyPsalmSlot));
    return nums.length > 0 ? nums : [firstPsalmNumber];
  }, [dailyPsalmSlot, firstPsalmNumber]);

  const dailyPlanSungPsalms = useMemo(
    () => resolveSungPsalmsFromReferenceText(dailyPsalmSlot),
    [dailyPsalmSlot]
  );

  // Today's daily prayer (#1-14 corresponds to Sunday..Saturday Morning/Evening)
  const todayDailyPrayer = useMemo(() => {
    const order = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
    const dayIdx = order.indexOf(liturgicalToday.weekdayId);
    const num = dayIdx * 2 + (timeOfDay === 'noite' ? 2 : 1);
    return PRAYERS.find((p) => p.number === num) || PRAYERS[0];
  }, [liturgicalToday.weekdayId, timeOfDay]);

  const lectionaryEntry = useMemo(
    () =>
      LECTIONARY_ENTRIES.find((l) => l.id === liturgicalToday.lectionaryId) ||
      LECTIONARY_ENTRIES[0],
    [liturgicalToday.lectionaryId]
  );

  const dailyBundle = useMemo(
    () => getDailyLectionaryBundle(liturgicalToday),
    [liturgicalToday]
  );

  // Fase 13 — reflexão do dia (O Ciclo Diário adaptado), resolvida pelo
  // dia litúrgico de hoje; dias sem reflexão mapeada não exibem a seção.
  const reflexaoDoDia = useMemo(
    () => getReflexaoDoDia(liturgicalToday.date),
    [liturgicalToday.date]
  );

  const dailyHymns = useMemo(
    () =>
      getDailyHymnBundle(
        liturgicalToday.date,
        liturgicalToday.season,
        liturgicalToday.seasonalOfficeId
      ),
    [liturgicalToday.date, liturgicalToday.season, liturgicalToday.seasonalOfficeId]
  );

  const dailySungPsalms = useMemo(
    () => getDailySungPsalmBundle(liturgicalToday),
    [liturgicalToday]
  );

  // Fase 7 — estação litúrgica atual (Ciclo da Fé) e significado da cor,
  // com os dados já existentes no app, para a explicação visível entre o
  // ofício do dia e o Lecionário Reformado.
  const seasonStage = useMemo(
    () => getSeasonStage(liturgicalToday.season, liturgicalToday.seasonalOfficeId),
    [liturgicalToday.season, liturgicalToday.seasonalOfficeId]
  );
  const seasonColorInfo = useMemo(
    () => LITURGICAL_COLORS_INFO.find((c) => c.colorId === liturgicalToday.colorId),
    [liturgicalToday.colorId]
  );

  const primaryOfficeRead = isReadToday(suggestedSeasonalOffice.id);
  const psalmReadKey = `psalm-m${liturgicalToday.psalmPlanMonth}-d${liturgicalToday.psalmPlanDay.day}-${timeOfDay === 'noite' ? 'n' : 'm'}`;
  const psalmReadDone = isReadToday(psalmReadKey);

  const greetingLabel =
    timeOfDay === 'manha'
      ? 'Devoção da Manhã'
      : timeOfDay === 'meio-dia'
      ? 'Pausa do Meio-Dia'
      : 'Devoção da Noite';

  const GreetingIcon = timeOfDay === 'manha' ? Sunrise : timeOfDay === 'meio-dia' ? Sun : Sunset;

  // Explicação "O que é um ofício?" e Atalhos Rápidos colapsáveis.
  const [oficioInfoOpen, setOficioInfoOpen] = useState(false);
  // Fase 8 — "Dúvidas comuns" (por que seguir uma liturgia?).
  const [duvidasOpen, setDuvidasOpen] = useState(false);
  // Ajuste da Fase 22 (18/12/2026) — Atalhos Rápidos nascem expandidos
  // na tela inicial, com destaque e contraste. Se a pessoa recolher
  // manualmente, a escolha fica salva e é respeitada nas próximas
  // visitas; sem escolha salva, o padrão é expandido.
  const [atalhosOpen, setAtalhosOpen] = useState<boolean>(() => {
    try {
      const salvo = window.localStorage.getItem('oficio-atalhos-rapidos-aberto');
      return salvo === null ? true : salvo === '1';
    } catch {
      return true;
    }
  });
  const alternarAtalhos = () => {
    setAtalhosOpen((v) => {
      try {
        window.localStorage.setItem('oficio-atalhos-rapidos-aberto', v ? '0' : '1');
      } catch {
        // Sem armazenamento disponível, vale só o estado da tela.
      }
      return !v;
    });
  };
  // Fase 14 — tela dedicada da Reflexão do dia, aberta pelo botão
  // "Ler reflexão de hoje" (a reflexão não fica expandida na tela
  // inicial; o padrão é o mesmo dos ofícios, com volta própria).
  // Fase 20 — o estado vive no contexto, para a conclusão do modo
  // Scroll de um ofício poder abrir a reflexão direto.
  const reflexaoOpen = reflexaoDoDiaOpen;
  const setReflexaoOpen = setReflexaoDoDiaOpen;

  useEffect(() => {
    if (!oficioInfoOpen && !duvidasOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOficioInfoOpen(false);
        setDuvidasOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [oficioInfoOpen, duvidasOpen]);

  // Fase 14 — com a reflexão aberta, a tela inicial dá lugar à tela
  // dedicada da reflexão, como acontece com os ofícios.
  if (reflexaoOpen && reflexaoDoDia) {
    return (
      <ReflexaoReader
        reflexao={reflexaoDoDia}
        fontSize={fontSize}
        date={liturgicalToday.date}
        onBack={() => setReflexaoOpen(false)}
      />
    );
  }

  return (
    <div className="space-y-7 pb-6">
      {/* Date & Liturgical Season Header */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-stone-500 dark:text-[#BDB3A1]">
          <span className="capitalize font-bold text-stone-700 dark:text-[#D8D0C0]">
            {liturgicalToday.formattedDate}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
          <ColorSwatchDot colorId={liturgicalToday.colorId} size="md" />
          <span className={seasonTheme.textAccentClass}>
            <LiturgicalSymbolIcon
              symbol={getSeasonSymbol(liturgicalToday.season, liturgicalToday.seasonalOfficeId)}
              className="w-4 h-4"
            />
          </span>
          <span className={`text-sm font-bold ${seasonTheme.textAccentClass}`}>
            {liturgicalToday.seasonName}
          </span>
          <span className="text-stone-400 dark:text-[#BDB3A1]">·</span>
          <span className="text-xs sm:text-sm font-bold text-stone-600 dark:text-[#BDB3A1]">
            Cor litúrgica: {liturgicalToday.colorName}
          </span>
          <span className="text-stone-400 dark:text-[#BDB3A1]">·</span>
          <span className="text-xs sm:text-sm font-bold text-stone-600 dark:text-[#BDB3A1]">
            Ano {liturgicalToday.liturgicalYear}
          </span>
          {liturgicalToday.isBibleSunday && (
            <>
              <span className="text-stone-400 dark:text-[#BDB3A1]">·</span>
              <span className={`text-xs sm:text-sm font-bold ${seasonTheme.textAccentClass}`}>
                Dia da Bíblia (2º Domingo de Dezembro)
              </span>
            </>
          )}
        </div>
      </header>

      {/* Main 2-Column Editorial Grid on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Primary Column: Hero Today's Office Card + Daily Readings/Catechism/Responsive + Shortcuts */}
        <section className="lg:col-span-7 space-y-6">
          {/* Fase 8 — linha discreta acima do cartão do ofício do dia:
              "O que é um ofício?" à esquerda, "Dúvidas comuns" à direita.
              Os dois cabem lado a lado também no mobile. */}
          {/* Ajuste da Fase 22 (18/12/2026) — os dois botões superiores
              ganham fundo, borda e sombra mais escura, com contraste
              forte nos modos claro e escuro, para ficarem bem visíveis. */}
          <div className="flex items-center justify-between gap-2 -mb-1">
            <button
              type="button"
              onClick={() => setOficioInfoOpen(true)}
              className="min-h-[40px] px-4 rounded-full border border-[#C9A227] bg-[#0F2A44] dark:bg-[#C9A227] shadow-[0_3px_10px_rgba(15,42,68,0.35)] text-xs sm:text-sm font-extrabold text-[#F7F3EB] dark:text-[#0D1520] hover:bg-[#143354] dark:hover:bg-[#D8B84A] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <LiturgicalSymbolIcon symbol="cruz-huguenote" className="w-4 h-4 text-[#C9A227] dark:text-[#0D1520]" />
              O que é um ofício?
            </button>
            <button
              type="button"
              onClick={() => setDuvidasOpen(true)}
              className="min-h-[40px] px-4 rounded-full border border-[#C9A227] bg-[#0F2A44] dark:bg-[#C9A227] shadow-[0_3px_10px_rgba(15,42,68,0.35)] text-xs sm:text-sm font-extrabold text-[#F7F3EB] dark:text-[#0D1520] hover:bg-[#143354] dark:hover:bg-[#D8B84A] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <LiturgicalSymbolIcon symbol="ancora" className="w-4 h-4 text-[#C9A227] dark:text-[#0D1520]" />
              Dúvidas comuns
            </button>
          </div>

          <div
            className={`rounded-2xl border ${seasonTheme.borderAccentClass} bg-white dark:bg-[#142030] p-6 sm:p-10 shadow-sm`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-bold ${seasonTheme.textAccentClass}`}>
                <GreetingIcon className="w-4 h-4" />
                <span>{greetingLabel}</span>
              </div>

              <button
                onClick={() => toggleReadToday(suggestedSeasonalOffice.id)}
                className={`min-h-[38px] px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium transition-colors ${
                  primaryOfficeRead
                    ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                    : 'text-stone-500 dark:text-[#BDB3A1] hover:bg-stone-100 dark:hover:bg-[#1B2B40]'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{primaryOfficeRead ? 'Lido hoje' : 'Marcar lido'}</span>
              </button>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-stone-950 dark:text-[#F4EFE4] mt-3 leading-tight tracking-tight">
              {suggestedSeasonalOffice.title}
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-[#BDB3A1] mt-2.5 leading-relaxed">
              Ofício litúrgico da estação preparado para o momento devocional de hoje, com acolhida, confissão, escuta da Palavra, meditação e oração.
            </p>

            {/* Renovação PR1 — mini trilha do fluxo do ofício */}
            <LiturgicalTrail className="mt-4" />

            {/* Primary Big CTA */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => openOffice(suggestedSeasonalOffice.id, false)}
                className="min-h-[52px] flex-1 px-6 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 font-medium text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all active:scale-[0.99] shadow-sm"
              >
                <BookOpen className="w-[18px] h-[18px]" />
                <span>Iniciar Ofício de Hoje</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => openOffice(suggestedSeasonalOffice.id, true)}
                className="min-h-[52px] px-5 rounded-xl border border-stone-200 dark:border-slate-700 bg-transparent hover:bg-stone-100/70 dark:hover:bg-[#1B2B40]/60 text-stone-800 dark:text-[#D8D0C0] font-medium text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Modo leitura</span>
              </button>
            </div>

            {/* Subtle Daily Hymn & Sung Psalm Links matching today's liturgical season */}
            <div className="mt-4 pt-4 border-t border-stone-200/60 dark:border-slate-800/70 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={dailyHymns.hoje.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                >
                  <Music className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${seasonTheme.textAccentClass}`} />
                  <span className="leading-snug">
                    <span className="font-bold text-stone-900 dark:text-[#F4EFE4] group-hover:text-amber-800 dark:group-hover:text-amber-300">
                      Ouvir hino do dia:
                    </span>{' '}
                    <span className="underline decoration-stone-400/75 underline-offset-2 font-medium">
                      {dailyHymns.hoje.title}
                    </span>{' '}
                    <span className="text-stone-500 dark:text-[#BDB3A1]">
                      ({dailyHymns.hoje.origin})
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 mt-0.5 sm:mt-0" />
                </a>
              </div>

              {dailySungPsalms.hoje && (
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={dailySungPsalms.hoje.psalm.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                  >
                    <Music className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${seasonTheme.textAccentClass}`} />
                    <span className="leading-snug">
                      <span className="font-bold text-stone-900 dark:text-[#F4EFE4] group-hover:text-amber-800 dark:group-hover:text-amber-300">
                        Ouvir salmo do dia:
                      </span>{' '}
                      <span className="underline decoration-stone-400/75 underline-offset-2 font-medium">
                        Sl {dailySungPsalms.hoje.psalm.psalm}
                        {dailySungPsalms.hoje.psalm.stanza
                          ? `.${dailySungPsalms.hoje.psalm.stanza}`
                          : ''}{' '}
                        — {dailySungPsalms.hoje.psalm.title}
                      </span>{' '}
                      <span className="text-stone-500 dark:text-[#BDB3A1]">
                        ({dailySungPsalms.hoje.psalm.origin})
                      </span>
                      {dailySungPsalms.hoje.substituteNote && (
                        <span className="text-stone-500 dark:text-[#BDB3A1]">
                          {' '}· {dailySungPsalms.hoje.substituteNote}
                        </span>
                      )}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 mt-0.5 sm:mt-0" />
                  </a>
                </div>
              )}
            </div>

            {/* Alternative Daily / Weekday Office Options */}
            <div className="mt-6 pt-5 border-t border-stone-200/70 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => openOffice(suggestedDailyOffice.id, false)}
                className="min-h-[56px] p-3.5 rounded-xl bg-[#F9F6EE] dark:bg-[#0D1520]/60 hover:bg-[#F6F1E6] dark:hover:bg-[#1B2B40]/80 text-left transition-colors flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-[#BDB3A1] font-bold flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    <span>Ofício por horário</span>
                  </div>
                  <div className="text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug mt-0.5">
                    {suggestedDailyOffice.title}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
              </button>

              {suggestedWeekdayOffice && (
                <button
                  onClick={() => openOffice(suggestedWeekdayOffice.id, false)}
                  className="min-h-[56px] p-3.5 rounded-xl bg-[#F9F6EE] dark:bg-[#0D1520]/60 hover:bg-[#F6F1E6] dark:hover:bg-[#1B2B40]/80 text-left transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-[#BDB3A1] font-bold">
                      {liturgicalToday.weekdayName}
                    </div>
                    <div className="text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug mt-0.5">
                      {suggestedWeekdayOffice.subtitle}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                </button>
              )}
            </div>
          </div>

          {/* Melhoria do Lecionário Reformado Anual, PR 2, marca 1c:
              faixa compacta do anual como segundo bloco, logo abaixo
              do cartão grande do ofício do dia e antes da Reflexão do
              dia. O cartão depois das leituras do dia continua. */}
          <LecionarioAnualFaixaInicial />

          {/* Fase 14 — Reflexão do dia, logo depois das opções de
              ofício: só o botão "Ler reflexão de hoje", que abre a
              tela dedicada da reflexão. */}
          {reflexaoDoDia && (
            <ReflexaoDoDia reflexao={reflexaoDoDia} onOpen={() => setReflexaoOpen(true)} />
          )}

          {/* Fase 7 — explicação VISÍVEL da estação litúrgica atual, entre
              o ofício do dia e o Lecionário Reformado: o que é a estação,
              o seu significado e a sua cor (dados já existentes no app). */}
          {seasonStage && (
            <section
              aria-label={`Estação litúrgica atual: ${liturgicalToday.seasonName}`}
              className={`rounded-2xl border ${seasonTheme.borderAccentClass} bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3`}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <ColorSwatchDot colorId={liturgicalToday.colorId} size="md" />
                <span className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-bold ${seasonTheme.textAccentClass}`}>
                  <LiturgicalSymbolIcon symbol={seasonStage.symbol} className="w-4 h-4" />
                  <span>Estamos no {liturgicalToday.seasonName}</span>
                </span>
                <span className="text-xs sm:text-sm font-bold text-stone-600 dark:text-[#BDB3A1]">
                  {seasonStage.period} · Cor litúrgica: {liturgicalToday.colorName}
                </span>
              </div>

              <p className="text-sm sm:text-base text-stone-700 dark:text-[#D8D0C0] leading-relaxed">
                {seasonStage.summary}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-[#BDB3A1]">
                <strong className="font-bold text-stone-800 dark:text-[#D8D0C0]">
                  Foco na Redenção:{' '}
                </strong>
                {seasonStage.redemptionFocus}
              </p>
              {(() => {
                const estacao = getEstacaoDoutrinaByStageId(seasonStage.id);
                if (!estacao) return null;
                return (
                  <>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-[#BDB3A1]">
                      <strong className="font-bold text-stone-800 dark:text-[#D8D0C0]">
                        Nesta estação, a igreja confessa:{' '}
                      </strong>
                      {estacao.confessa}.
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-[#BDB3A1]">
                      <strong className="font-bold text-stone-800 dark:text-[#D8D0C0]">
                        Leituras predominantes:{' '}
                      </strong>
                      {estacao.leiturasResumo}.
                    </p>
                  </>
                );
              })()}
              {seasonColorInfo && (
                <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-[#BDB3A1]">
                  <strong className="font-bold text-stone-800 dark:text-[#D8D0C0]">
                    {seasonColorInfo.title}:{' '}
                  </strong>
                  {seasonColorInfo.meaning}
                </p>
              )}

              <button
                onClick={() => {
                  setActiveTab('mais');
                  setMaisSection('entendendo-calendario');
                }}
                className="min-h-[40px] px-3.5 rounded-xl bg-[#F9F6EE] dark:bg-[#0D1520]/70 hover:bg-[#F6F1E6] dark:hover:bg-[#1B2B40] text-xs sm:text-sm font-bold text-stone-800 dark:text-[#D8D0C0] inline-flex items-center gap-2 transition-colors"
              >
                <span>Entender o calendário litúrgico</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </section>
          )}

          {/* Cartão próprio da Liturgia Comum Presbiteriana (Fase 22, marca 4B):
              logo abaixo do cartão da estação; o atalho em Atalhos Rápidos
              continua existindo. */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('mais');
              setMaisSection('liturgia-comum');
            }}
            className={`w-full text-left rounded-2xl border ${seasonTheme.borderAccentClass} bg-white dark:bg-[#142030] odr-sombra-suave p-5 sm:p-6 flex items-center gap-4 transition-colors`}
          >
            <span className={`shrink-0 w-12 h-12 rounded-full border ${seasonTheme.borderAccentClass} flex items-center justify-center`}>
              <BookOpen className={`w-6 h-6 ${seasonTheme.textAccentClass}`} />
            </span>
            <span className="flex-1">
              <span className="block font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
                Liturgia Comum Presbiteriana
              </span>
              <span className="block text-xs sm:text-sm font-bold text-stone-600 dark:text-[#BDB3A1] leading-snug">
                A liturgia deste domingo, pronta para conduzir o culto
              </span>
            </span>
            <ArrowRight className={`w-5 h-5 shrink-0 ${seasonTheme.textAccentClass}`} />
          </button>

          {/* Daily Lectionary Readings, Catechism / Confession & Responsive Reading */}
          {dailyBundle && (
            <DailyLectionaryPanel
              dayInfo={liturgicalToday}
              bundle={dailyBundle}
              fontSize={fontSize}
              activeTimeOfDay={timeOfDay}
              variant="hoje"
            />
          )}

          {/* Fase 4 do Lecionário Reformado Anual: cartão sempre
              visível depois das leituras do dia. A marca 1c da
              melhoria mantém este cartão além da faixa compacta
              logo abaixo do cartão do ofício do dia. */}
          <LecionarioAnualCartaoInicial />

          {/* Quick Shortcuts Strip — ajuste da Fase 22 (18/12/2026):
              expandido por padrão, dentro de um cartão com contraste
              forte nos modos claro e escuro; nenhum atalho foi removido. */}
          <div className="rounded-2xl border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#142030] odr-sombra-suave p-4 sm:p-5">
            <button
              type="button"
              onClick={alternarAtalhos}
              aria-expanded={atalhosOpen}
              className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left"
            >
              <span className="text-sm uppercase tracking-[0.14em] text-stone-950 dark:text-[#F4EFE4] font-extrabold">
                Atalhos Rápidos
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-700 dark:text-[#D8D0C0]">
                <span>{atalhosOpen ? 'Recolher' : 'Ver atalhos'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${atalhosOpen ? 'rotate-180' : ''}`}
                />
              </span>
            </button>
            {atalhosOpen && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
              <button
                onClick={() => {
                  setSelectedPrayerId(todayDailyPrayer.id);
                  setActiveTab('oracoes');
                }}
                className="min-h-[84px] p-4 rounded-2xl border border-stone-300 dark:border-slate-500 bg-[#F9F6EE] dark:bg-[#1B2B40]/80 shadow-sm dark:shadow-[0_2px_8px_rgba(0,0,0,0.5)] hover:border-stone-400 dark:hover:border-slate-400 text-left transition-colors flex flex-col justify-between"
              >
                <HandHeart className={`w-5 h-5 ${seasonTheme.textAccentClass}`} />
                <div>
                  <span className="block text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                    Orações Diárias
                  </span>
                  <span className="block text-[11px] font-bold text-stone-700 dark:text-[#D8D0C0] leading-snug">
                    #{todayDailyPrayer.number} {liturgicalToday.weekdayName}
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  setSelectedPsalm(firstPsalmNumber);
                  setActiveTab('salmos');
                }}
                className="min-h-[84px] p-4 rounded-2xl border border-stone-300 dark:border-slate-500 bg-[#F9F6EE] dark:bg-[#1B2B40]/80 shadow-sm dark:shadow-[0_2px_8px_rgba(0,0,0,0.5)] hover:border-stone-400 dark:hover:border-slate-400 text-left transition-colors flex flex-col justify-between"
              >
                <Sparkles className={`w-5 h-5 ${seasonTheme.textAccentClass}`} />
                <div>
                  <span className="block text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                    Coletas
                  </span>
                  <span className="block text-[11px] font-bold text-stone-700 dark:text-[#D8D0C0] leading-snug">
                    Salmos 1 a 150
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab('mais');
                  setMaisSection('credos');
                }}
                className="min-h-[84px] p-4 rounded-2xl border border-stone-300 dark:border-slate-500 bg-[#F9F6EE] dark:bg-[#1B2B40]/80 shadow-sm dark:shadow-[0_2px_8px_rgba(0,0,0,0.5)] hover:border-stone-400 dark:hover:border-slate-400 text-left transition-colors flex flex-col justify-between"
              >
                <ScrollText className={`w-5 h-5 ${seasonTheme.textAccentClass}`} />
                <div>
                  <span className="block text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                    Credos
                  </span>
                  <span className="block text-[11px] font-bold text-stone-700 dark:text-[#D8D0C0] leading-snug">
                    Afirmações de Fé
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab('mais');
                  setMaisSection('entendendo-calendario');
                }}
                className="min-h-[84px] p-4 rounded-2xl border border-stone-300 dark:border-slate-500 bg-[#F9F6EE] dark:bg-[#1B2B40]/80 shadow-sm dark:shadow-[0_2px_8px_rgba(0,0,0,0.5)] hover:border-stone-400 dark:hover:border-slate-400 text-left transition-colors flex flex-col justify-between"
              >
                <Calendar className={`w-5 h-5 ${seasonTheme.textAccentClass}`} />
                <div>
                  <span className="block text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                    Ano Cristão
                  </span>
                  <span className="block text-[11px] font-bold text-stone-700 dark:text-[#D8D0C0] leading-snug">
                    Ciclo e cores
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab('mais');
                  setMaisSection('liturgia-comum');
                }}
                className="min-h-[84px] p-4 rounded-2xl border border-stone-300 dark:border-slate-500 bg-[#F9F6EE] dark:bg-[#1B2B40]/80 shadow-sm dark:shadow-[0_2px_8px_rgba(0,0,0,0.5)] hover:border-stone-400 dark:hover:border-slate-400 text-left transition-colors flex flex-col justify-between"
              >
                <BookOpen className={`w-5 h-5 ${seasonTheme.textAccentClass}`} />
                <div>
                  <span className="block text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                    Liturgia Comum Presbiteriana
                  </span>
                  <span className="block text-[11px] font-bold text-stone-700 dark:text-[#D8D0C0] leading-snug">
                    A liturgia deste domingo
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  abrirOficiosTab('cronologico');
                  setActiveTab('oficios');
                }}
                className="min-h-[84px] p-4 rounded-2xl border border-stone-300 dark:border-slate-500 bg-[#F9F6EE] dark:bg-[#1B2B40]/80 shadow-sm dark:shadow-[0_2px_8px_rgba(0,0,0,0.5)] hover:border-stone-400 dark:hover:border-slate-400 text-left transition-colors flex flex-col justify-between"
              >
                <BookOpenText className={`w-5 h-5 ${seasonTheme.textAccentClass}`} />
                <div>
                  <span className="block text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                    Ofícios com leitura cronológica
                  </span>
                  <span className="block text-[11px] font-bold text-stone-700 dark:text-[#D8D0C0] leading-snug">
                    A Bíblia toda em um ano
                  </span>
                </div>
              </button>
            </div>
            )}
          </div>
        </section>

        {/* Right Column: Salmo do Dia + Coleta + Lecionário */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Salmo do Dia */}
          <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
                Salmo do Dia · Mês {liturgicalToday.psalmPlanMonth}, Dia {liturgicalToday.psalmPlanDay.day}
              </span>
              <button
                onClick={() => toggleReadToday(psalmReadKey)}
                className={`min-h-[36px] px-2.5 rounded-lg flex items-center gap-1 text-xs font-medium transition-colors ${
                  psalmReadDone
                    ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                    : 'text-stone-500 dark:text-[#BDB3A1] hover:bg-stone-100 dark:hover:bg-[#1B2B40]'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{psalmReadDone ? 'Lido' : 'Já li'}</span>
              </button>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4]">
                <BibleRefText text={dailyPsalmSlot} />
              </h3>
              <span className="text-xs font-bold text-stone-500 dark:text-[#BDB3A1] whitespace-nowrap">
                {timeOfDay === 'noite' ? 'Leitura da Noite' : 'Leitura da Manhã'}
              </span>
            </div>

            <p className="mt-1 text-xs text-stone-500 dark:text-[#BDB3A1]">
              <span className="font-bold">Manhã: </span>
              <BibleRefText text={liturgicalToday.psalmPlanDay.morning} />
              {' · '}
              <span className="font-bold">Noite: </span>
              <BibleRefText text={liturgicalToday.psalmPlanDay.evening} />
            </p>

            <div className="mt-3 space-y-2">
              <a
                href={PSALMS_PLAYLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold underline decoration-stone-400/80 underline-offset-2 text-stone-900 dark:text-[#F4EFE4] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
              >
                <Music className="w-3.5 h-3.5 shrink-0" />
                <span>Aprenda a cantar os salmos</span>
                <ExternalLink className="w-3 h-3 shrink-0 opacity-75" />
              </a>

              {dailyPlanSungPsalms.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {dailyPlanSungPsalms.map(({ psalm }) => (
                    <a
                      key={psalm.id}
                      href={psalm.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start sm:items-center gap-1.5 text-xs font-bold text-stone-800 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                    >
                      <Music className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0 text-stone-500 dark:text-[#BDB3A1]" />
                      <span className="leading-snug">
                        <span>Ouvir salmo: </span>
                        <span className="underline decoration-stone-400/75 underline-offset-2">
                          Sl {psalm.psalm}
                          {psalm.stanza ? `.${psalm.stanza}` : ''} — {psalm.title}
                        </span>{' '}
                        <span className="font-normal text-stone-500 dark:text-[#BDB3A1]">
                          ({psalm.origin})
                        </span>
                      </span>
                      <ExternalLink className="w-3 h-3 shrink-0 mt-0.5 sm:mt-0 opacity-75" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Coleta baseada no Salmo (somente leitura) */}
            <div className="mt-4 pt-4 border-t border-stone-200/70 dark:border-slate-800/80 space-y-3">
              {dailyPsalmNumbers.map((pNum) => (
                <PsalmCollectCard
                  key={`hoje-psalm-collect-${pNum}`}
                  psalm={pNum}
                  fontSize={fontSize}
                  showPsalmNumber={dailyPsalmNumbers.length > 1}
                  variant="plain"
                  serifProse
                />
              ))}
            </div>

            <button
              onClick={() => {
                setSelectedPsalm(firstPsalmNumber);
                setActiveTab('salmos');
              }}
              className="mt-4 w-full min-h-[44px] px-4 rounded-xl bg-[#F9F6EE] dark:bg-[#0D1520]/70 hover:bg-[#F6F1E6] dark:hover:bg-[#1B2B40] text-sm font-medium text-stone-800 dark:text-[#D8D0C0] flex items-center justify-between transition-colors"
            >
              <span>Abrir plano e coletas dos Salmos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Lecionário da Semana */}
          {lectionaryEntry && (
            <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6">
              <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
                Lecionário Reformado · Ano {liturgicalToday.liturgicalYear}
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] mt-2">
                {lectionaryEntry.weekTitle}
              </h3>
              {lectionaryEntry.dateWindow && (
                <p className="text-xs font-bold text-stone-500 dark:text-[#BDB3A1] mt-0.5">
                  {lectionaryEntry.dateWindow}
                </p>
              )}
              {liturgicalToday.isBibleSunday && (
                <p className={`text-xs font-bold mt-1 ${seasonTheme.textAccentClass}`}>
                  Comemoração especial: Dia da Bíblia (2º Domingo de Dezembro)
                </p>
              )}

              {(() => {
                const sunText = dailyBundle
                  ? liturgicalToday.liturgicalYear === 'A'
                    ? dailyBundle.details.anoA || dailyBundle.details.genericReadings
                    : liturgicalToday.liturgicalYear === 'B'
                    ? dailyBundle.details.anoB || dailyBundle.details.genericReadings
                    : dailyBundle.details.anoC || dailyBundle.details.genericReadings
                  : '';
                const sundaySungPsalm = getLectionarySundaySungPsalm(
                  liturgicalToday.lectionaryId,
                  liturgicalToday.liturgicalYear,
                  sunText
                );
                const sundayPsalmNumbers = sunText
                  ? extractPsalmNumbersFromReferences(parseBibleReferences(sunText))
                  : [];

                return (
                  <>
                    {sunText && (
                      <div className="mt-3 space-y-3">
                        <p className="text-xs sm:text-sm text-stone-700 dark:text-[#D8D0C0] leading-relaxed">
                          <span className="font-bold">Leituras Dominicais: </span>
                          <BibleRefText text={sunText} />
                        </p>

                        {sundayPsalmNumbers.map((pNum) => (
                          <PsalmCollectCard
                            key={`hoje-sun-collect-${pNum}`}
                            psalm={pNum}
                            fontSize={fontSize}
                            showPsalmNumber
                            variant="compact"
                          />
                        ))}
                      </div>
                    )}

                    <div className="mt-3 pt-3 border-t border-stone-200/70 dark:border-slate-800/80 space-y-2">
                      <a
                        href={dailyHymns.lecionario.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 text-xs font-bold text-stone-800 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                      >
                        <Music className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${seasonTheme.textAccentClass}`} />
                        <span className="leading-snug">
                          <span>Ouvir hino da semana: </span>
                          <span className="underline decoration-stone-400/75 underline-offset-2">
                            {dailyHymns.lecionario.title}
                          </span>{' '}
                          <span className="font-normal text-stone-500 dark:text-[#BDB3A1]">
                            ({dailyHymns.lecionario.origin})
                          </span>
                        </span>
                        <ExternalLink className="w-3 h-3 shrink-0 mt-0.5 opacity-75" />
                      </a>

                      {sundaySungPsalm && (
                        <div>
                          <a
                            href={sundaySungPsalm.psalm.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-start gap-1.5 text-xs font-bold text-stone-800 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                          >
                            <Music className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${seasonTheme.textAccentClass}`} />
                            <span className="leading-snug">
                              <span>Ouvir salmo do domingo: </span>
                              <span className="underline decoration-stone-400/75 underline-offset-2">
                                Sl {sundaySungPsalm.psalm.psalm}
                                {sundaySungPsalm.psalm.stanza
                                  ? `.${sundaySungPsalm.psalm.stanza}`
                                  : ''}{' '}
                                — {sundaySungPsalm.psalm.title}
                              </span>{' '}
                              <span className="font-normal text-stone-500 dark:text-[#BDB3A1]">
                                ({sundaySungPsalm.psalm.origin})
                              </span>
                              {sundaySungPsalm.substituteNote && (
                                <span className="font-normal text-stone-500 dark:text-[#BDB3A1]">
                                  {' '}· {sundaySungPsalm.substituteNote}
                                </span>
                              )}
                            </span>
                            <ExternalLink className="w-3 h-3 shrink-0 mt-0.5 opacity-75" />
                          </a>
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}

              <button
                onClick={() => {
                  setActiveTab('mais');
                  setMaisSection('lecionario');
                }}
                className="mt-4 w-full min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 hover:border-stone-400 text-sm font-medium text-stone-800 dark:text-[#D8D0C0] flex items-center justify-between transition-colors"
              >
                <span>Ver lecionário e leituras diárias</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </aside>
      </div>

      {/* Instagram Editorial Banner */}
      <aside className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/80 dark:bg-[#142030] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <Instagram className={`w-5 h-5 shrink-0 mt-0.5 sm:mt-0 ${seasonTheme.textAccentClass}`} />
          <p className="text-xs sm:text-sm text-stone-700 dark:text-[#D8D0C0] leading-relaxed">
            Siga{' '}
            <a
              href={INSTAGRAM_HANDLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline decoration-stone-400/80 underline-offset-2 text-stone-950 dark:text-[#F4EFE4] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
            >
              @reformado.tradicional
            </a>{' '}
            no Instagram e acompanhe as novidades de novos materiais litúrgicos, devocionais e doutrinários
          </p>
        </div>
        <a
          href={INSTAGRAM_HANDLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[40px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 hover:border-stone-400 text-xs font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
        >
          <span>Seguir no Instagram</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-75" />
        </a>
      </aside>

      {/* Apoio ao projeto — logo abaixo do banner do Instagram */}
      <SupportProject />

      {/* Modal "Dúvidas comuns" — Fase 8, mesmo padrão visual do modal acima */}
      <DuvidasComunsModal open={duvidasOpen} onClose={() => setDuvidasOpen(false)} />

      {/* Modal "O que é um ofício?" — mesmo padrão visual do BibleReferenceModal */}
      {oficioInfoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="O que é um ofício?"
          onClick={() => setOficioInfoOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#F6F1E6] dark:bg-[#142030] border border-stone-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[86vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-stone-200/80 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <BookOpen className="w-4 h-4 text-stone-600 dark:text-[#D8D0C0] shrink-0" />
                <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
                  O que é um ofício?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOficioInfoOpen(false)}
                aria-label="Fechar explicação"
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-[#1B2B40]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6 space-y-3.5 text-sm sm:text-base text-stone-700 dark:text-[#D8D0C0] leading-relaxed">
              <p>
                O ofício diário é uma ordem de oração e leitura da Bíblia que guia
                você por diferentes momentos do dia — manhã, meio-dia e noite.
              </p>
              <p>
                Ele ajuda na constância da leitura bíblica: cada dia já traz as
                leituras e as orações preparadas, para que você não precise decidir
                por onde começar.
              </p>
              <p>
                Neste app, essa prática antiga se une à confessionalidade reformada
                e à reflexão por perguntas, para que a leitura vire meditação e
                oração.
              </p>
              <p>
                O lecionário é o guia de leituras que acompanha o calendário
                litúrgico: ele indica o que ler em cada domingo e em cada dia da
                semana, seguindo as estações do ano cristão.
              </p>
              <h3 className="font-bold text-stone-950 dark:text-[#F4EFE4] pt-2">
                Por que orar com ofícios?
              </h3>
              <p>
                Porque nem todos os dias temos palavras, ânimo ou clareza para
                orar sozinhos. Nos dias bons, o ofício aprofunda a oração. Nos
                dias cansados, ele carrega você: a igreja de muitos séculos
                ora com você e por você, com salmos, confissão, leituras e
                orações já preparadas. Daniel orava três vezes ao dia, e os
                salmos marcavam as horas do povo de Deus. Orar com forma não
                apaga a oração espontânea. Ela ensina a orar, como Jesus
                ensinou os discípulos com o Pai Nosso, e depois você continua
                com as suas próprias palavras.
              </p>
              <p>
                O ofício também protege a devoção de virar só pedidos. Ele
                começa ouvindo a Deus, confessa o pecado, recebe o perdão,
                escuta a Palavra, afirma a fé e só então apresenta as
                necessidades. É a ordem do Evangelho aplicada ao dia comum.
              </p>
              <h3 className="font-bold text-stone-950 dark:text-[#F4EFE4] pt-2">
                Dicas práticas para começar
              </h3>
              <p>
                Comece com um só momento do dia, manhã ou noite, e com o
                ofício curto. Cinco a dez minutos, no mesmo horário, valem
                mais do que um plano grande abandonado na segunda semana.
              </p>
              <p>
                Leia em voz alta quando puder. A voz ajuda a atenção e faz a
                Palavra ser ouvida, não só vista. Se estiver cansado, ouça a
                narração das leituras e acompanhe com os olhos ou de olhos
                fechados.
              </p>
              <p>
                Não tente compensar dias perdidos. Se falhar, volte no dia de
                hoje, sem culpa. O ofício é uma mesa posta todos os dias, não
                uma dívida que acumula.
              </p>
              <p>
                Termine sempre com uma oração sua, breve e sincera, trazendo a
                sua vida real diante de Deus: a família, o trabalho, a dor e
                a gratidão daquele dia. A forma conduz, o coração responde.
              </p>
              <p>
                Em família, encurte sem medo: um salmo, uma leitura breve, uma
                pergunta e uma oração por pessoa já formam um culto doméstico
                cheio de vida.
              </p>
            </div>

            <div className="px-4 sm:px-6 py-4 border-t border-stone-200/80 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setOficioInfoOpen(false);
                  openOffice(suggestedSeasonalOffice.id, false);
                }}
                className="w-full min-h-[48px] px-5 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Começar o ofício de hoje</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
