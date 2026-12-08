import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpenText, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { LECTIONARY_ENTRIES, MOVABLE_DATES_TABLE } from '../data/lectionary';
import { getDailyLectionaryBundle } from '../lib/lectionaryDetails';
import { getLiturgicalInfo, SEASON_THEMES } from '../lib/liturgicalCalendar';
import { BibleRefText, ColorSwatchDot } from './LiturgicalMark';
import { getSeasonSymbol, LiturgicalSymbolIcon } from './LiturgicalSymbols';
import { LiturgiaComumView } from './LiturgiaComumView';

const MONTHS_PT = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

const SHORT_WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export const LiturgicalCalendarView: React.FC = () => {
  const { openOffice, setMaisSection, setSelectedPsalm, liturgicalToday } = useAppState();
  const [viewYear, setViewYear] = useState(liturgicalToday.date.getFullYear());
  const [viewMonth, setViewMonth] = useState(liturgicalToday.date.getMonth()); // 0..11
  const [selectedDate, setSelectedDate] = useState<Date>(liturgicalToday.date);
  const [showTable, setShowTable] = useState(false);

  const selectedInfo = useMemo(() => getLiturgicalInfo(selectedDate), [selectedDate]);
  const selectedTheme = SEASON_THEMES[selectedInfo.colorId];

  const selectedLectionary = useMemo(
    () => LECTIONARY_ENTRIES.find((l) => l.id === selectedInfo.lectionaryId),
    [selectedInfo.lectionaryId]
  );

  const selectedDailyBundle = useMemo(
    () => getDailyLectionaryBundle(selectedInfo),
    [selectedInfo]
  );

  // Build calendar grid for viewYear / viewMonth
  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1, 12, 0, 0);
    const startDow = firstDay.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: ({ day: number; date: Date; info: ReturnType<typeof getLiturgicalInfo> } | null)[] = [];
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(viewYear, viewMonth, d, 12, 0, 0);
      cells.push({ day: d, date: dt, info: getLiturgicalInfo(dt) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    const t = liturgicalToday.date;
    setViewYear(t.getFullYear());
    setViewMonth(t.getMonth());
    setSelectedDate(t);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Calendar Grid */}
        <div className="lg:col-span-7 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-1">
              <button
                onClick={prevMonth}
                aria-label="Mês anterior"
                className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl hover:bg-stone-100 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-stone-50 px-2 tabular-nums">
                {MONTHS_PT[viewMonth]} {viewYear}
              </h2>
              <button
                onClick={nextMonth}
                aria-label="Próximo mês"
                className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl hover:bg-stone-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={goToday}
              className="min-h-[38px] px-3 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              Hoje
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 text-center text-[11px] uppercase tracking-wider text-stone-400 dark:text-stone-500 font-bold pb-2">
            {SHORT_WEEKDAYS.map((w) => (
              <div key={w}>{w}</div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} className="min-h-[46px]" />;
              const isSelected = cell.info.isoDate === selectedInfo.isoDate;
              const isToday = cell.info.isoDate === liturgicalToday.isoDate;
              return (
                <button
                  key={cell.info.isoDate}
                  onClick={() => setSelectedDate(cell.date)}
                  className={`min-h-[46px] sm:min-h-[52px] rounded-xl flex flex-col items-center justify-center gap-1 transition-all tabular-nums ${
                    isSelected
                      ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 font-semibold'
                      : isToday
                      ? 'border border-stone-400 dark:border-slate-500 text-stone-950 dark:text-stone-50 font-semibold'
                      : 'hover:bg-stone-100 dark:hover:bg-slate-800/70 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  <span className="text-xs sm:text-sm">{cell.day}</span>
                  <ColorSwatchDot colorId={cell.info.colorId} size="sm" />
                </button>
              );
            })}
          </div>

          {/* Color Legend */}
          <div className="mt-5 pt-4 border-t border-stone-200/70 dark:border-slate-800/80 flex flex-wrap gap-x-4 gap-y-2 text-xs text-stone-600 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <ColorSwatchDot colorId="navy" size="sm" /> Advento (Azul-marinho)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ColorSwatchDot colorId="gold" size="sm" /> Natal / Páscoa / Epifania (Branco e Dourado)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ColorSwatchDot colorId="purple" size="sm" /> Quaresma (Roxo)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ColorSwatchDot colorId="green" size="sm" /> Tempo Comum (Verde)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ColorSwatchDot colorId="crimson" size="sm" /> Paixão / Pentecostes (Vermelho)
            </span>
          </div>
        </div>

        {/* Selected Day Details */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`rounded-2xl border ${selectedTheme.borderAccentClass} bg-white dark:bg-[#111A27] p-5 sm:p-6 space-y-4`}>
            <div className="flex items-center gap-2 text-xs font-bold text-stone-500 dark:text-stone-400 capitalize">
              <span>{selectedInfo.formattedDate}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <ColorSwatchDot colorId={selectedInfo.colorId} size="md" />
              <span className={selectedTheme.textAccentClass}>
                <LiturgicalSymbolIcon
                  symbol={getSeasonSymbol(selectedInfo.season, selectedInfo.seasonalOfficeId)}
                  className="w-4 h-4"
                />
              </span>
              <span className={`text-sm font-bold ${selectedTheme.textAccentClass}`}>
                {selectedInfo.seasonName} · {selectedInfo.colorName}
              </span>
            </div>

            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50">
                {selectedInfo.weekTitle}
              </h3>
              <p className="text-xs font-bold text-stone-500 dark:text-stone-400 mt-1">
                Ano Litúrgico {selectedInfo.liturgicalYear} · Ciclo Diário Ano {selectedInfo.dailyCycleYear}
              </p>
              {selectedInfo.isBibleSunday && (
                <p className={`text-xs font-bold mt-1 ${selectedTheme.textAccentClass}`}>
                  Dia da Bíblia (2º Domingo de Dezembro)
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-stone-200/70 dark:border-slate-800/80 space-y-2 text-xs sm:text-sm">
              <div>
                <span className="font-bold text-stone-800 dark:text-stone-200">
                  Salmos do dia (Mês {selectedInfo.psalmPlanMonth}, Dia {selectedInfo.psalmPlanDay.day}):{' '}
                </span>
                <span className="text-stone-600 dark:text-stone-400">
                  <span className="font-bold">Manhã: </span>
                  <BibleRefText text={selectedInfo.psalmPlanDay.morning} />
                  {' · '}
                  <span className="font-bold">Noite: </span>
                  <BibleRefText text={selectedInfo.psalmPlanDay.evening} />
                </span>
              </div>

              {selectedDailyBundle && selectedDailyBundle.primaryReadings && (
                <div>
                  <span className="font-bold text-stone-800 dark:text-stone-200">
                    {selectedDailyBundle.readingsLabel}:{' '}
                  </span>
                  <span className="text-stone-600 dark:text-stone-400">
                    <BibleRefText text={selectedDailyBundle.primaryReadings} />
                  </span>
                </div>
              )}

              {selectedLectionary && selectedDailyBundle && !selectedDailyBundle.isSunday && (
                <div>
                  <span className="font-bold text-stone-800 dark:text-stone-200">
                    Leitura Dominical (Ano {selectedInfo.liturgicalYear}):{' '}
                  </span>
                  <span className="text-stone-600 dark:text-stone-400">
                    <BibleRefText
                      text={
                        selectedInfo.liturgicalYear === 'A'
                          ? selectedDailyBundle.details.anoA || selectedDailyBundle.details.genericReadings
                          : selectedInfo.liturgicalYear === 'B'
                          ? selectedDailyBundle.details.anoB || selectedDailyBundle.details.genericReadings
                          : selectedDailyBundle.details.anoC || selectedDailyBundle.details.genericReadings
                      }
                    />
                  </span>
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => openOffice(selectedInfo.seasonalOfficeId, false)}
                className="min-h-[44px] flex-1 px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-xs sm:text-sm font-medium flex items-center justify-center gap-2"
              >
                <span>Abrir Ofício da Semana</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMaisSection('lecionario')}
                className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 text-xs sm:text-sm font-medium text-stone-700 dark:text-stone-200"
              >
                Ver Lecionário
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              onClick={() => setShowTable((s) => !s)}
              className="w-full min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27] text-xs sm:text-sm font-bold text-stone-700 dark:text-stone-300 flex items-center justify-between"
            >
              <span>Datas Móveis (2026–2050)</span>
              <span>{showTable ? 'Ocultar' : 'Mostrar'}</span>
            </button>
            <button
              onClick={() => setMaisSection('entendendo-calendario')}
              className="w-full min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27] hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-700 dark:text-stone-300 flex items-center justify-center gap-2 transition-colors"
            >
              <BookOpenText className="w-4 h-4 shrink-0" />
              <span>Entendendo o Calendário</span>
            </button>
          </div>

          {showTable && (
            <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 overflow-x-auto">
              <table className="w-full text-xs text-left tabular-nums">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-slate-800 text-stone-500">
                    <th className="py-2 pr-2">Ano</th>
                    <th className="py-2 px-1">Ciclo</th>
                    <th className="py-2 px-1">Cinzas</th>
                    <th className="py-2 px-1">Páscoa</th>
                    <th className="py-2 px-1">Pentec.</th>
                    <th className="py-2 pl-1">Advento</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-slate-800/70">
                  {MOVABLE_DATES_TABLE.map((row) => (
                    <tr
                      key={row.year}
                      onClick={() => {
                        setViewYear(row.year);
                        const [dd, mm] = row.pascoa.split('/').map(Number);
                        setViewMonth(mm - 1);
                        setSelectedDate(new Date(row.year, mm - 1, dd, 12, 0, 0));
                      }}
                      className="hover:bg-stone-100/70 dark:hover:bg-slate-800/50 cursor-pointer"
                    >
                      <td className="py-2 pr-2 font-semibold">{row.year}</td>
                      <td className="py-2 px-1">{row.anoCristao}</td>
                      <td className="py-2 px-1">{row.cinzas}</td>
                      <td className="py-2 px-1">{row.pascoa}</td>
                      <td className="py-2 px-1">{row.pentecostes}</td>
                      <td className="py-2 pl-1">{row.advento1}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Fase 4 — Liturgia Comum Presbiteriana do domingo clicado.
          Só aparece quando o dia selecionado é domingo; reutiliza a vista
          e os dados da Liturgia Comum (não duplica as 55 liturgias). O
          lecionário do dia continua a ser mostrado no painel acima, sem
          alterações. */}
      {selectedDailyBundle?.isSunday && (
        <details
          open
          className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 sm:p-6"
        >
          <summary className="cursor-pointer list-none">
            <span className="flex items-center justify-between gap-3">
              <span>
                <span className="block text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
                  Liturgia Comum Presbiteriana
                </span>
                <span className="block font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-stone-50 mt-0.5">
                  Liturgia deste domingo — {selectedInfo.weekTitle}
                </span>
                <span className="block text-xs text-stone-500 dark:text-stone-400 mt-1">
                  Do Guia Litúrgico Reformado · toque para recolher ou expandir
                </span>
              </span>
              <ChevronRight className="w-4 h-4 text-stone-400 shrink-0 rotate-90" />
            </span>
          </summary>
          <div className="pt-5">
            <LiturgiaComumView
              key={selectedInfo.isoDate}
              initialDate={selectedDate}
            />
          </div>
        </details>
      )}
      {void setSelectedPsalm}
    </div>
  );
};
