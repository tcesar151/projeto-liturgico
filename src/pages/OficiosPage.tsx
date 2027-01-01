import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, Heart, Users } from 'lucide-react';
import { OfficeReader } from '../components/OfficeReader';
import { LecionarioAnualOfficeReader } from '../components/LecionarioAnualOfficeReader';
import { LerOficioAnualOpcao } from '../components/LerOficioAnualOpcao';
import { consumirPedidoOficioAnual } from '../lib/oficioAnualNav';
import type { TurnoOficioAnual } from '../data/cicloOficioAnual';
import { ColorSwatchDot } from '../components/LiturgicalMark';
import { getOfficeSymbol, LiturgicalSymbolIcon } from '../components/LiturgicalSymbols';
import { useAppState } from '../context/AppStateContext';
import { DAILY_AND_WEEKLY_OFFICES } from '../data/officesDailyAndWeekly';
import { SEASONAL_OFFICES } from '../data/officesSeasonal';
import { getDiaCronologico, getLeituraCronologica } from '../data/leituraCronologica';
import { Office, SeasonId } from '../data/types';
import { SEASON_THEMES } from '../lib/liturgicalCalendar';

type OfficeTab = 'diarios' | 'semana' | 'estacao' | 'favoritos' | 'cronologico';

// A aba de Ofícios é estado local desta página, sem equivalente no
// AppStateContext. Para que um atalho de outra página (ex.: Hoje) possa
// abrir diretamente uma aba — como a Leitura Cronológica —, a página de
// origem regista aqui a aba desejada antes de navegar; ao montar, a
// página lê e limpa o pedido. A troca de aba remonta a página
// (App.tsx usa key={activeTab}), por isso o pedido chega sempre a tempo.
let pendingTab: OfficeTab | null = null;
export const abrirOficiosTab = (tab: OfficeTab) => {
  pendingTab = tab;
};

const SEASON_FILTERS: { id: SeasonId | 'all'; label: string }[] = [
  { id: 'all', label: 'Todas as Estações' },
  { id: 'advento', label: 'Advento' },
  { id: 'natal', label: 'Natal' },
  { id: 'epifania', label: 'Epifania' },
  { id: 'quaresma', label: 'Quaresma' },
  { id: 'pascoa', label: 'Tempo Pascoal' },
  { id: 'comum', label: 'Tempo Comum' },
];

const WEEKDAY_GROUPS = [
  { id: 'domingo', label: 'Domingo', theme: 'Igreja e Sacramentos' },
  { id: 'segunda', label: 'Segunda-feira', theme: 'Criação e Providência' },
  { id: 'terca', label: 'Terça-feira', theme: 'Queda e Arrependimento' },
  { id: 'quarta', label: 'Quarta-feira', theme: 'Redenção e Cristo' },
  { id: 'quinta', label: 'Quinta-feira', theme: 'Espírito Santo e Renovo' },
  { id: 'sexta', label: 'Sexta-feira', theme: 'Serviço a Deus e ao Próximo' },
  { id: 'sabado', label: 'Sábado', theme: 'Palavra e Oração' },
];

export const OficiosPage: React.FC = () => {
  const {
    activeOfficeId,
    openOffice,
    closeOffice,
    favoriteOffices,
    toggleFavoriteOffice,
    isReadToday,
    liturgicalToday,
  } = useAppState();

  const [tab, setTab] = useState<OfficeTab>(() => {
    const requested = pendingTab ?? 'diarios';
    pendingTab = null;
    return requested;
  });
  const [seasonFilter, setSeasonFilter] = useState<SeasonId | 'all'>(liturgicalToday.season);

  // Fase 5 — ofícios com leitura cronológica (Planner Escritura e Vida):
  // dia do plano (1–365; hoje = dia do ano) e ofício aberto nesse modo.
  const [cronologicoDia, setCronologicoDia] = useState<number>(() =>
    getDiaCronologico(new Date())
  );
  const [cronologicoOfficeId, setCronologicoOfficeId] = useState<string | null>(null);
  // Lecionário Reformado Anual: turno aberto nesta página. Na fase 4,
  // outras páginas podem pedir a abertura direta de um turno
  // (oficioAnualNav); o pedido é lido e limpo ao montar.
  const [anualTurno, setAnualTurno] = useState<TurnoOficioAnual | null>(() =>
    consumirPedidoOficioAnual()
  );
  const leituraCronologica = useMemo(
    () => getLeituraCronologica(cronologicoDia),
    [cronologicoDia]
  );

  const allOffices: Office[] = useMemo(
    () => [...DAILY_AND_WEEKLY_OFFICES, ...SEASONAL_OFFICES],
    []
  );

  const activeOffice = useMemo(
    () => allOffices.find((o) => o.id === activeOfficeId) || null,
    [allOffices, activeOfficeId]
  );

  const dailyOffices = useMemo(
    () => DAILY_AND_WEEKLY_OFFICES.filter((o) => o.group === 'diario'),
    []
  );

  const familyOffices = useMemo(
    () => DAILY_AND_WEEKLY_OFFICES.filter((o) => o.group === 'familia'),
    []
  );

  const filteredSeasonal = useMemo(() => {
    if (seasonFilter === 'all') return SEASONAL_OFFICES;
    return SEASONAL_OFFICES.filter((o) => o.season === seasonFilter);
  }, [seasonFilter]);

  const myFavoriteOffices = useMemo(
    () => allOffices.filter((o) => favoriteOffices.includes(o.id)),
    [allOffices, favoriteOffices]
  );

  const cronologicoOffice = useMemo(
    () => (cronologicoOfficeId ? allOffices.find((o) => o.id === cronologicoOfficeId) || null : null),
    [allOffices, cronologicoOfficeId]
  );

  if (anualTurno) {
    return (
      <LecionarioAnualOfficeReader
        turno={anualTurno}
        onBack={() => setAnualTurno(null)}
        onChangeTurno={setAnualTurno}
      />
    );
  }

  if (cronologicoOffice && leituraCronologica) {
    return (
      <OfficeReader
        office={cronologicoOffice}
        onBack={() => setCronologicoOfficeId(null)}
        leituraCronologica={leituraCronologica}
        onOpenAnual={(turno) => {
          setCronologicoOfficeId(null);
          setAnualTurno(turno);
        }}
      />
    );
  }

  if (activeOffice) {
    return (
      <OfficeReader
        office={activeOffice}
        onBack={closeOffice}
        onOpenChronological={() => {
          // Fase 22 — abre o mesmo ofício na leitura cronológica,
          // preservando o dia do plano.
          closeOffice();
          setTab('cronologico');
          setCronologicoOfficeId(activeOffice.id);
        }}
        onOpenAnual={(turno) => {
          closeOffice();
          setAnualTurno(turno);
        }}
      />
    );
  }

  const seasonTheme = SEASON_THEMES[liturgicalToday.colorId];

  const renderOfficeCard = (office: Office) => {
    const isFav = favoriteOffices.includes(office.id);
    const readDone = isReadToday(office.id);
    const isCurrentWeek = office.id === liturgicalToday.seasonalOfficeId;

    return (
      <div
        key={office.id}
        className={`rounded-2xl border ${
          isCurrentWeek
            ? `${seasonTheme.borderAccentClass} bg-white dark:bg-[#142030]`
            : 'border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030]'
        } p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-stone-300 dark:hover:border-slate-700 transition-colors`}
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-stone-500 dark:text-[#BDB3A1] font-bold">
              <span className={seasonTheme.textAccentClass}>
                <LiturgicalSymbolIcon
                  symbol={getOfficeSymbol(office, liturgicalToday)}
                  className="w-4 h-4 shrink-0"
                />
              </span>
              <span>
                {office.liturgicalColor
                  ? `Cor: ${office.liturgicalColor}`
                  : office.subtitle || 'Ofício Litúrgico'}
                {isCurrentWeek && (
                  <span className={`ml-2 font-bold ${seasonTheme.textAccentClass}`}>
                    · Esta semana
                  </span>
                )}
              </span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavoriteOffice(office.id);
              }}
              aria-label={isFav ? 'Remover dos favoritos' : 'Favoritar ofício'}
              className="min-h-[36px] min-w-[36px] -mr-2 -mt-2 flex items-center justify-center rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current text-amber-600 dark:text-amber-400' : ''}`} />
            </button>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] mt-1.5 leading-snug">
            {office.title}
          </h3>

          <p className="text-xs text-stone-500 dark:text-[#BDB3A1] mt-1.5">
            8 momentos litúrgicos
            {readDone && (
              <span className="inline-flex items-center gap-1 ml-2 text-emerald-700 dark:text-emerald-400 font-medium">
                · <Check className="w-3 h-3" /> Lido hoje
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-stone-100 dark:border-slate-800/70">
          <button
            onClick={() => openOffice(office.id, false)}
            className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-[#F9F6EE] dark:bg-[#0D1520]/70 hover:bg-[#F6F1E6] dark:hover:bg-[#1B2B40] text-xs sm:text-sm font-medium text-stone-900 dark:text-[#F4EFE4] flex items-center justify-between transition-colors"
          >
            <span>Abrir ofício</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => openOffice(office.id, true)}
            className="min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 hover:border-stone-400 text-xs font-medium text-stone-700 dark:text-[#D8D0C0] whitespace-nowrap"
          >
            Iniciar leitura
          </button>
        </div>
        <LerOficioAnualOpcao onOpenAnual={setAnualTurno} />
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-8">
      <header>
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
          <span className="text-[#9A7B14] dark:text-[#C9A227]">
            <LiturgicalSymbolIcon symbol="calice-pao" className="w-5 h-5" />
          </span>
          Liturgia Devocional
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-[#F4EFE4] mt-1">
          Ofícios Litúrgicos
        </h1>
        <p className="text-sm text-stone-600 dark:text-[#BDB3A1] mt-1">
          Ofícios estruturados para o ritmo diário, dias da semana, família e estações do ano cristão.
        </p>
      </header>

      {/* Main Segmented Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b border-stone-200/80 dark:border-slate-800/80">
        {(
          [
            ['diarios', 'Diários & Família'],
            ['semana', 'Dia da Semana'],
            ['estacao', 'Estações Litúrgicas'],
            ['cronologico', 'Leitura Cronológica'],
            ['favoritos', `Meus Ofícios (${favoriteOffices.length})`],
          ] as [OfficeTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`min-h-[44px] px-4 rounded-t-xl text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
              tab === id
                ? `border-stone-900 dark:border-stone-100 text-stone-950 dark:text-[#F4EFE4]`
                : 'border-transparent text-stone-500 dark:text-[#BDB3A1] hover:text-stone-800 dark:hover:text-stone-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab 1: Diários & Família */}
      {tab === 'diarios' && (
        <div className="space-y-8">
          <section>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-stone-500" />
              <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
                Ofícios Diários
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dailyOffices.map(renderOfficeCard)}
            </div>

            <div className="mt-4 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/75 dark:bg-[#142030] p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
                    Lecionário Reformado Anual
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] mt-1">
                    Ofícios do Lecionário Reformado Anual
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-[#BDB3A1] mt-1">
                    Ofício de hoje, manhã e noite, para ler a Bíblia toda em um ano.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setAnualTurno('manha')}
                    className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <span>Manhã</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnualTurno('noite')}
                    className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center gap-2"
                  >
                    <span>Noite</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-stone-500" />
              <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
                Culto Familiar e Pequenos Grupos
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {familyOffices.map(renderOfficeCard)}
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Dia da Semana */}
      {tab === 'semana' && (
        <div className="space-y-6">
          {WEEKDAY_GROUPS.map((wg) => {
            const items = DAILY_AND_WEEKLY_OFFICES.filter(
              (o) => o.group === 'semana' && o.weekday === wg.id
            );
            const isToday = liturgicalToday.weekdayId === wg.id;
            return (
              <section key={wg.id} className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-stone-200/70 dark:border-slate-800/70 pb-2">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
                    {wg.label}
                    {isToday && (
                      <span className={`ml-2 text-xs font-sans font-bold uppercase tracking-wider ${seasonTheme.textAccentClass}`}>
                        · Hoje
                      </span>
                    )}
                  </h2>
                  <span className="text-xs font-bold text-stone-500 dark:text-[#BDB3A1]">{wg.theme}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map(renderOfficeCard)}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Tab 3: Estações Litúrgicas */}
      {tab === 'estacao' && (
        <div className="space-y-5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {SEASON_FILTERS.map((sf) => (
              <button
                key={sf.id}
                onClick={() => setSeasonFilter(sf.id)}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                  seasonFilter === sf.id
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                    : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#0D1520]/50 text-stone-600 dark:text-[#BDB3A1] hover:border-stone-400'
                }`}
              >
                {sf.id === liturgicalToday.season && (
                  <ColorSwatchDot colorId={liturgicalToday.colorId} size="sm" />
                )}
                <span>{sf.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSeasonal.map(renderOfficeCard)}
          </div>
        </div>
      )}

      {/* Tab: Leitura Cronológica (Fase 5) */}
      {tab === 'cronologico' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-4 sm:p-5 space-y-3">
            <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
              Ofícios com leitura cronológica
            </h2>
            <p className="text-sm text-stone-600 dark:text-[#BDB3A1] leading-relaxed">
              A mesma estrutura do ofício, mas as leituras bíblicas seguem o plano anual do
              Planner Escritura e Vida — a Bíblia toda em um ano, por ordem dos eventos
              (lectio continua), em vez das leituras do lecionário. Ao finalizar Gênesis,
              inicia Jó, antes de Êxodo; salmos e profetas entram no contexto histórico
              correspondente.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => setCronologicoDia((d) => Math.max(1, d - 1))}
                disabled={cronologicoDia <= 1}
                className="min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-sm font-bold disabled:opacity-40"
              >
                ← Dia anterior
              </button>
              <label className="flex items-center gap-2 text-sm font-bold text-stone-700 dark:text-[#D8D0C0]">
                Dia
                <input
                  type="number"
                  min={1}
                  max={365}
                  value={cronologicoDia}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (Number.isFinite(v)) setCronologicoDia(Math.min(365, Math.max(1, v)));
                  }}
                  className="w-20 min-h-[44px] px-3 rounded-xl border border-stone-200 dark:border-slate-700 bg-[#F6F1E6] dark:bg-[#0D1520] text-sm tabular-nums text-center"
                />
                de 365
              </label>
              <button
                onClick={() => setCronologicoDia((d) => Math.min(365, d + 1))}
                disabled={cronologicoDia >= 365}
                className="min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-sm font-bold disabled:opacity-40"
              >
                Próximo dia →
              </button>
              <button
                onClick={() => setCronologicoDia(getDiaCronologico(new Date()))}
                className="min-h-[44px] px-3.5 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold"
              >
                Hoje (dia {getDiaCronologico(new Date())})
              </button>
            </div>
            {leituraCronologica && (
              <p className="text-sm font-bold text-stone-900 dark:text-[#F4EFE4]">
                Dia {leituraCronologica.dia}: {leituraCronologica.leitura}
              </p>
            )}
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
              Escolha o ofício
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: 'oficio-manha-completo', label: 'Ofício da Manhã' },
                { id: 'oficio-meio-dia', label: 'Ofício do Meio-Dia' },
                { id: 'oficio-noite-completo', label: 'Ofício da Noite' },
              ].map(({ id, label }) => {
                const office = allOffices.find((o) => o.id === id);
                if (!office) return null;
                return (
                  <button
                    key={id}
                    onClick={() => setCronologicoOfficeId(id)}
                    className="p-5 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 text-left space-y-1"
                  >
                    <span className="block font-serif text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                      {label}
                    </span>
                    <span className="block text-xs text-stone-500 dark:text-[#BDB3A1]">
                      {office.title} — Dia {cronologicoDia}: {leituraCronologica?.leitura}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Tab 4: Meus Ofícios */}
      {tab === 'favoritos' && (
        <div>
          {myFavoriteOffices.length === 0 ? (
            <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-8 text-center space-y-3">
              <span className="mx-auto w-12 h-12 rounded-full bg-[#F9F6EE] dark:bg-[#0D1520]/70 flex items-center justify-center">
                <Heart className="w-5 h-5 text-amber-700 dark:text-amber-400" />
              </span>
              <p className="font-serif text-lg sm:text-xl font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                Os seus ofícios favoritos moram aqui
              </p>
              <p className="text-sm text-stone-500 dark:text-[#BDB3A1] leading-relaxed max-w-md mx-auto">
                Ainda não há nenhum ofício salvo. Quando encontrar um ofício de que
                goste, toque no coração dele e ele ficará guardado aqui, sempre à
                mão para os seus momentos de oração.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
                <button
                  onClick={() => openOffice(liturgicalToday.seasonalOfficeId, false)}
                  className="min-h-[48px] px-5 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Começar o ofício de hoje</span>
                </button>
                <button
                  onClick={() => setTab('diarios')}
                  className="min-h-[48px] px-5 rounded-xl border border-stone-200 dark:border-slate-700 hover:border-stone-400 text-sm font-medium text-stone-800 dark:text-[#D8D0C0] flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Explorar os ofícios diários</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myFavoriteOffices.map(renderOfficeCard)}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
