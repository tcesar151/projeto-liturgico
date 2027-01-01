import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpenText,
  ExternalLink,
  Eye,
  EyeOff,
  Layers,
  Music,
} from 'lucide-react';
import { FontSizeOption, useAppState } from '../context/AppStateContext';
import type { TurnoOficioAnual } from '../data/cicloOficioAnual';
import { getDailyLectionaryBundle } from '../lib/lectionaryDetails';
import { SEASON_THEMES } from '../lib/liturgicalCalendar';
import { marcarHabitoDoOficioScroll } from '../lib/produtividadeSync';
import {
  buildOficioAnual,
  buildOficioAnualScrollCards,
  linhaDesdobramentoAnual,
  notaDiaAgrupadoAnual,
} from '../lib/oficioAnual';
import { buildExportFilename } from '../lib/exportText';
import {
  buildOficioAnualMainPartsPlainText,
  buildOficioAnualPlainText,
} from '../lib/plainText';
import { BiblicalReadingCard } from './BiblicalReadingCard';
import { ExportTextActions } from './ExportTextActions';
import { pedirAbrirHarmonia } from './EstacaoDoutrinaCard';
import { LiturgicalText } from './LiturgicalMark';
import { LiturgicalSymbolIcon } from './LiturgicalSymbols';
import { ScrollReader } from './ScrollReader';

const FONT_STEPS: FontSizeOption[] = ['sm', 'md', 'lg', 'xl'];

/**
 * Fase 3 do Lecionário Reformado Anual: tela do ofício da manhã e da
 * noite do dia corrente. A navegação completa e os textos de explicação
 * são a fase 4; aqui há só a entrada mínima a partir da página de
 * Ofícios, para o Tiago abrir e testar.
 */
export const LecionarioAnualOfficeReader: React.FC<{
  turno: TurnoOficioAnual;
  onBack: () => void;
  onChangeTurno: (turno: TurnoOficioAnual) => void;
}> = ({ turno, onBack, onChangeTurno }) => {
  const {
    readingMode,
    setReadingMode,
    fontSize,
    setFontSize,
    liturgicalToday,
    bibleDataset,
    bibleLoading,
    setActiveTab,
    setMaisSection,
    isReadToday,
    toggleReadToday,
  } = useAppState();
  const [scrollOpen, setScrollOpen] = useState(false);

  const coletaSemana = useMemo(
    () => getDailyLectionaryBundle(liturgicalToday)?.coleta ?? '',
    [liturgicalToday],
  );
  const oficio = useMemo(
    () =>
      buildOficioAnual({
        data: liturgicalToday.date,
        turno,
        bibleDataset,
        coletaSemana,
      }),
    [liturgicalToday.date, turno, bibleDataset, coletaSemana],
  );
  const scrollCards = useMemo(
    () => buildOficioAnualScrollCards(oficio, coletaSemana, { fontSize }),
    [oficio, coletaSemana, fontSize],
  );

  // Exportação como nos outros ofícios: copiar, baixar (.txt),
  // compartilhar e salvar como PDF, com o ofício inteiro do dia.
  // Como nos ofícios existentes, as opções ficam no modo normal, no
  // cabeçalho; o Scroll é tela cheia de leitura e não as repete.
  const titulo =
    turno === 'manha'
      ? 'Ofício da Manhã · Lecionário Reformado Anual'
      : 'Ofício da Noite · Lecionário Reformado Anual';
  const textoCompleto = useMemo(
    () =>
      buildOficioAnualPlainText({
        oficio,
        titulo,
        dataFormatada: liturgicalToday.formattedDate,
        coletaSemana,
      }),
    [oficio, titulo, liturgicalToday.formattedDate, coletaSemana],
  );
  const textoPartesPrincipais = useMemo(
    () =>
      buildOficioAnualMainPartsPlainText({
        oficio,
        titulo,
        dataFormatada: liturgicalToday.formattedDate,
        coletaSemana,
      }),
    [oficio, titulo, liturgicalToday.formattedDate, coletaSemana],
  );

  const seasonTheme = SEASON_THEMES[liturgicalToday.colorId];
  const readId = `lecionario-anual-${turno}`;
  const readDone = isReadToday(readId);

  const adjustFont = (delta: number) => {
    const idx = FONT_STEPS.indexOf(fontSize);
    const next = Math.min(FONT_STEPS.length - 1, Math.max(0, idx + delta));
    setFontSize(FONT_STEPS[next]);
  };

  const handleScrollComplete = (): string | null => {
    if (!isReadToday(readId)) toggleReadToday(readId);
    const habitLabel = marcarHabitoDoOficioScroll(
      turno === 'noite' ? 'noite' : 'manha',
    );
    return habitLabel
      ? `Ofício concluído. Hábito marcado na Produtividade: ${habitLabel}.`
      : 'Ofício concluído e marcado como lido hoje.';
  };

  const abrirHarmonia = (entryId: string | null) => {
    if (entryId) pedirAbrirHarmonia(entryId);
    setMaisSection('harmonia-confissoes');
    setActiveTab('mais');
  };

  return (
    <div className="space-y-7">
      <div
        className={`${
          readingMode
            ? 'sticky top-0 z-30 -mx-5 sm:-mx-8 px-5 sm:px-8 py-3 bg-[#F6F1E6]/95 dark:bg-[#0D1520]/95 backdrop-blur-md border-b border-stone-200/70 dark:border-slate-800/80'
            : 'flex flex-wrap items-center justify-between gap-3'
        } flex items-center justify-between`}
      >
        <button
          type="button"
          onClick={() => {
            if (readingMode) setReadingMode(false);
            else onBack();
          }}
          className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-[#D8D0C0] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/60 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>{readingMode ? 'Sair do modo leitura' : 'Voltar aos ofícios'}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {readingMode && (
            <div className="flex items-center border border-stone-200 dark:border-slate-800 rounded-xl overflow-hidden mr-1">
              <button
                type="button"
                onClick={() => adjustFont(-1)}
                disabled={fontSize === 'sm'}
                aria-label="Diminuir fonte"
                className="min-h-[40px] px-2.5 text-xs font-bold text-stone-700 dark:text-[#D8D0C0] disabled:opacity-35 hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => adjustFont(1)}
                disabled={fontSize === 'xl'}
                aria-label="Aumentar fonte"
                className="min-h-[40px] px-2.5 text-sm font-bold text-stone-700 dark:text-[#D8D0C0] disabled:opacity-35 hover:bg-stone-200/50 dark:hover:bg-[#1B2B40] border-l border-stone-200 dark:border-slate-800"
              >
                A+
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => setReadingMode(!readingMode)}
            className={`min-h-[44px] px-3.5 rounded-xl flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
              readingMode
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                : 'border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 text-stone-800 dark:text-[#D8D0C0] hover:border-stone-400'
            }`}
          >
            {readingMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{readingMode ? 'Modo normal' : 'Iniciar leitura'}</span>
          </button>
        </div>
      </div>

      <header className="pb-6 border-b border-stone-200/80 dark:border-slate-800/80">
        <div className="flex items-start gap-3.5">
          <div
            className={`p-2.5 rounded-xl ${seasonTheme.softBgClass} ${seasonTheme.textAccentClass} shrink-0 mt-0.5`}
          >
            <LiturgicalSymbolIcon symbol="biblia-aberta" className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
              Lecionário Reformado Anual · {liturgicalToday.formattedDate}
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-950 dark:text-[#F4EFE4] mt-1.5 tracking-tight">
              {titulo}
            </h1>
            <p className="text-sm sm:text-base font-bold text-stone-600 dark:text-[#BDB3A1] mt-1.5">
              {oficio.semanas
                .map((semana) => `Semana ${semana.semana} · ${semana.estacao}`)
                .join(' · ')}
              {oficio.diaAnoReal.flutuante ? ' · Dia flutuante de releitura' : ''}
              {oficio.diaAnoReal.ancora ? ` · ${oficio.diaAnoReal.ancora}` : ''}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {(
            [
              ['manha', 'Manhã'],
              ['noite', 'Noite'],
            ] as [TurnoOficioAnual, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTurno(id)}
              aria-pressed={turno === id}
              className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                turno === id
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/50 text-stone-700 dark:text-[#D8D0C0] hover:border-stone-400'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => toggleReadToday(readId)}
            className={`min-h-[44px] px-4 rounded-xl flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
              readDone
                ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                : 'border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/50 text-stone-700 dark:text-[#D8D0C0] hover:border-stone-400'
            }`}
          >
            <BookOpenText className="w-4 h-4" />
            <span>{readDone ? 'Lido hoje' : 'Já li hoje'}</span>
          </button>
          {/* Mesmas opções de exportação dos outros ofícios, no
              cabeçalho do modo normal. Enquanto a Bíblia local ainda
              está a carregar, os botões ficam desativados para não
              produzir uma exportação parcial em silêncio. */}
          <ExportTextActions
            text={textoCompleto}
            filename={buildExportFilename(
              'oficio-anual',
              liturgicalToday.date,
              turno,
            )}
            title={titulo}
            disabled={bibleLoading}
            copyLabel="Copiar todo o ofício"
            mainPartsText={textoPartesPrincipais}
          />
        </div>

        <div className="mt-5 pt-4 border-t border-stone-200/60 dark:border-slate-800/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {oficio.passos.map((passo) => (
            <button
              key={passo.key}
              type="button"
              onClick={() =>
                document
                  .getElementById(`oficio-anual-passo-${passo.stepNumber}`)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-stone-600 dark:text-[#BDB3A1] hover:text-stone-950 dark:hover:text-stone-50 hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/60 whitespace-nowrap transition-colors"
            >
              {passo.stepNumber}. {passo.title.split('(')[0].trim()}
            </button>
          ))}
        </div>
      </header>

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
            Leia o ofício anual por partes, deslizando, com as leituras completas
            do turno.
          </span>
        </span>
      </button>

      <article className="space-y-10 max-w-2xl">
        {oficio.passos.map((passo) => (
          <section
            key={passo.key}
            id={`oficio-anual-passo-${passo.stepNumber}`}
            className="scroll-mt-20 pb-9 border-b border-stone-200/70 dark:border-slate-800/70 last:border-b-0 space-y-5"
          >
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg ${seasonTheme.softBgClass} ${seasonTheme.textAccentClass} shrink-0`}
                >
                  <LiturgicalSymbolIcon symbol={passo.symbol} className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono tabular-nums text-stone-400 font-bold">
                  {String(passo.stepNumber).padStart(2, '0')}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4] tracking-tight">
                  {passo.title}
                </h2>
              </div>
              {passo.rubric && (
                <div className="sm:pl-11">
                  <LiturgicalText
                    content={passo.rubric}
                    fontSize={fontSize}
                    readingMode={readingMode}
                  />
                </div>
              )}
            </div>

            {passo.key === 'invocacao' ? (
              <div className="space-y-5">
                <LiturgicalText
                  content={passo.content}
                  fontSize={fontSize}
                  readingMode={readingMode}
                />
                <section
                  aria-label="Hino intróito do dia"
                  className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/75 dark:bg-[#142030] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div
                      className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] font-bold ${seasonTheme.textAccentClass}`}
                    >
                      <Music className="w-3.5 h-3.5 shrink-0" />
                      <span>Hino intróito · {oficio.introito.fonte}</span>
                    </div>
                    <p className="text-sm font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
                      {oficio.introito.titulo}
                    </p>
                    <p className="text-xs text-stone-600 dark:text-[#BDB3A1]">
                      {oficio.introito.primeiraLinha}
                    </p>
                  </div>
                  <a
                    href={oficio.introito.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Ouvir o intróito</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
                  </a>
                </section>
              </div>
            ) : passo.key === 'palavra' ? (
              <div className="space-y-5">
                <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/75 dark:bg-[#142030] p-4 sm:p-6 space-y-5">
                  {oficio.semanas.map((semana) => (
                    <div key={semana.semana} className="space-y-1">
                      <p className="text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                        Semana {semana.semana} · {semana.estacao}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-stone-950 dark:text-[#F4EFE4]">
                        Tema da semana: {semana.temaDoutrinario}
                      </p>
                    </div>
                  ))}
                  {notaDiaAgrupadoAnual(oficio.diasModelo.length) && (
                    <p className="text-sm sm:text-base leading-relaxed text-stone-700 dark:text-[#D8D0C0]">
                      {notaDiaAgrupadoAnual(oficio.diasModelo.length)}
                    </p>
                  )}
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-stone-700 dark:text-[#D8D0C0]">
                      Eixo do dia
                    </h3>
                    {oficio.diasModelo.map((dia) => (
                      <div key={dia.dia} className="space-y-1">
                        <p className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-[#D8D0C0]">
                          <strong>{linhaDesdobramentoAnual(dia)}</strong>
                        </p>
                        <p className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-[#D8D0C0]">
                          {dia.eixo}
                        </p>
                      </div>
                    ))}
                  </div>
                  {coletaSemana && (
                    <div className="space-y-2">
                      <h3 className="text-sm font-bold uppercase tracking-wide text-stone-700 dark:text-[#D8D0C0]">
                        Coleta da semana
                      </h3>
                      <LiturgicalText
                        content={coletaSemana}
                        fontSize={fontSize}
                        readingMode={readingMode}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {oficio.leituras.map((leitura, indice) => (
                    <BiblicalReadingCard
                      key={leitura.id}
                      reading={leitura}
                      headingOverride={leitura.label}
                      defaultExpanded={indice === 0}
                      loading={bibleLoading}
                      readingMode={readingMode}
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                    Trecho confessional do dia
                  </h3>
                  {oficio.trechosConfessionais.map((item) => (
                    <div
                      key={item.diaModelo}
                      className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-4 sm:p-5 space-y-3"
                    >
                      {item.trecho ? (
                        <>
                          <div className="font-serif">
                            <LiturgicalText
                              content={`“${item.trecho.quote}”`}
                              fontSize={fontSize}
                              readingMode={readingMode}
                            />
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-bold text-stone-700 dark:text-[#D8D0C0]">
                              {item.trecho.ref}
                            </span>
                            <button
                              type="button"
                              onClick={() => abrirHarmonia(item.harmoniaEntryId)}
                              className="min-h-[44px] px-2 -mx-2 text-sm font-bold text-stone-800 dark:text-[#D8D0C0] underline decoration-stone-500/80 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 inline-flex items-center"
                            >
                              Ver na Harmonia
                            </button>
                          </div>
                        </>
                      ) : (
                        <p className="text-sm font-bold text-stone-700 dark:text-[#D8D0C0]">
                          {item.referenciaIndicada}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <LiturgicalText
                content={passo.content}
                fontSize={fontSize}
                readingMode={readingMode}
              />
            )}
          </section>
        ))}
      </article>

      <div className="pt-4 pb-8 max-w-2xl flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => toggleReadToday(readId)}
          className={`min-h-[48px] px-5 rounded-xl flex items-center gap-2.5 text-sm font-bold transition-colors ${
            readDone
              ? 'bg-emerald-700 text-white dark:bg-emerald-600'
              : 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
          }`}
        >
          <BookOpenText className="w-4 h-4" />
          <span>{readDone ? 'Ofício concluído hoje' : 'Concluir e marcar “Já li hoje”'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setReadingMode(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="min-h-[44px] px-4 rounded-xl text-sm font-bold text-stone-600 dark:text-[#BDB3A1] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/60"
        >
          Voltar ao topo
        </button>
      </div>

      {scrollOpen && (
        <ScrollReader
          title={titulo}
          subtitle={`${liturgicalToday.formattedDate} · ${oficio.semanas
            .map((semana) => `Semana ${semana.semana}`)
            .join(' · ')}`}
          cards={scrollCards}
          storageKey={`oficio-anual:${turno}:${oficio.dataIso}`}
          onExit={() => setScrollOpen(false)}
          onGoHome={() => {
            setScrollOpen(false);
            setActiveTab('hoje');
          }}
          onComplete={handleScrollComplete}
        />
      )}
    </div>
  );
};
