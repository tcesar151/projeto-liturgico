import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Heart,
  Music,
  RotateCcw,
  Search,
  Share2,
  X,
} from 'lucide-react';
import { BiblicalReadingCard } from '../components/BiblicalReadingCard';
import { BibleRefText, LiturgicalText } from '../components/LiturgicalMark';
import { useAppState } from '../context/AppStateContext';
import {
  PSALM_COLLECTS,
  PSALM_HYMNS,
  PSALM_READING_PLAN,
  PSALM_THEMES,
} from '../data/psalms';
import { buildBiblicalReading } from '../lib/bibleRepository';
import { PSALMS_PLAYLIST_URL } from '../lib/hymnLinks';

type PsalmsTab = 'plano' | 'coletas' | 'tematico';

function parsePsalmNumbers(str: string): number[] {
  const nums = str.match(/\d+/g);
  if (!nums) return [];
  return Array.from(new Set(nums.map(Number).filter((n) => n >= 1 && n <= 150)));
}

export const SalmosPage: React.FC = () => {
  const {
    selectedPsalm,
    setSelectedPsalm,
    liturgicalToday,
    favoritePsalms,
    toggleFavoritePsalm,
    isReadToday,
    toggleReadToday,
    copyText,
    shareText,
    fontSize,
    bibleDataset,
    bibleLoading,
    customPsalmCollects,
    setCustomPsalmCollect,
  } = useAppState();

  const [tab, setTab] = useState<PsalmsTab>('plano');
  const [planMonth, setPlanMonth] = useState<1 | 2>(liturgicalToday.psalmPlanMonth);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingCollect, setEditingCollect] = useState(false);
  const [collectDraft, setCollectDraft] = useState('');

  const activeCollect = useMemo(() => {
    if (!selectedPsalm) return null;
    const base = PSALM_COLLECTS.find((c) => c.psalm === selectedPsalm);
    const custom = customPsalmCollects[selectedPsalm]?.trim();
    if (!base && !custom) {
      return {
        psalm: selectedPsalm,
        title: `Coleta do Salmo ${selectedPsalm}`,
        collect: 'Coleta não cadastrada',
        isCustom: false,
      };
    }
    return {
      psalm: selectedPsalm,
      title: base?.title || `Coleta do Salmo ${selectedPsalm}`,
      collect: custom || base?.collect || 'Coleta não cadastrada',
      isCustom: Boolean(custom),
    };
  }, [selectedPsalm, customPsalmCollects]);

  const activePsalmReading = useMemo(() => {
    if (!selectedPsalm) return null;
    return buildBiblicalReading({
      id: `salmo-page-${selectedPsalm}`,
      kind: 'salmo',
      label: 'Leitura do Salmo',
      referenceText: `Salmo ${selectedPsalm}`,
      dataset: bibleDataset,
      customPsalmCollects,
    });
  }, [selectedPsalm, bibleDataset, customPsalmCollects]);

  const relatedThemes = useMemo(() => {
    if (!selectedPsalm) return [];
    return PSALM_THEMES.filter((t) => {
      const tokens = t.psalms.split(/[;,\s]+/);
      return tokens.some((tok) => tok === String(selectedPsalm) || tok.startsWith(`${selectedPsalm}:`));
    });
  }, [selectedPsalm]);

  const relatedHymns = useMemo(() => {
    if (!selectedPsalm) return [];
    return PSALM_HYMNS.filter((h) => {
      const m = h.psalm.match(/SALMO\s+(\d+)/i);
      return m && Number(m[1]) === selectedPsalm;
    });
  }, [selectedPsalm]);

  const filteredCollects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PSALM_COLLECTS;
    const numMatch = q.match(/^#?(\d{1,3})$/);
    if (numMatch) {
      const n = Number(numMatch[1]);
      return PSALM_COLLECTS.filter((c) => c.psalm === n || String(c.psalm).includes(numMatch[1]));
    }
    return PSALM_COLLECTS.filter(
      (c) =>
        `salmo ${c.psalm}`.includes(q) ||
        c.collect.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const monthPlanDays = useMemo(
    () => PSALM_READING_PLAN.filter((d) => d.month === planMonth),
    [planMonth]
  );

  // Detail View for a single Psalm & Coleta
  if (activeCollect) {
    const isFav = favoritePsalms.includes(activeCollect.psalm);
    const readId = `psalm-collect-${activeCollect.psalm}`;
    const readDone = isReadToday(readId);

    return (
      <div className="space-y-6 pb-8 max-w-2xl">
        <button
          onClick={() => setSelectedPsalm(null)}
          className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-slate-800/60"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar aos Salmos</span>
        </button>

        <header className="pb-5 border-b border-stone-200/80 dark:border-slate-800/80">
          <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
            Saltério & Coleta
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-950 dark:text-stone-50 mt-1">
            Salmo {activeCollect.psalm}
          </h1>

          {relatedThemes.length > 0 && (
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-2">
              Temas: {relatedThemes.map((t) => t.theme).join(' · ')}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => toggleReadToday(readId)}
              className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 ${
                readDone
                  ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                  : 'border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-stone-700 dark:text-stone-200'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{readDone ? 'Lido hoje' : 'Já li hoje'}</span>
            </button>

            <button
              onClick={() => toggleFavoritePsalm(activeCollect.psalm)}
              className={`min-h-[44px] px-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center gap-1.5 ${
                isFav
                  ? 'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                  : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-stone-700 dark:text-stone-300'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
              <span>{isFav ? 'Salvo' : 'Favoritar'}</span>
            </button>

            <button
              onClick={() =>
                copyText(
                  `${activeCollect.title}\n\n${activeCollect.collect}`,
                  `Coleta do Salmo ${activeCollect.psalm} copiada`
                )
              }
              className="min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs sm:text-sm font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5"
            >
              <Copy className="w-4 h-4" />
              <span>Copiar</span>
            </button>

            <button
              onClick={() => shareText(activeCollect.title, activeCollect.collect)}
              className="min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs sm:text-sm font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5"
            >
              <Share2 className="w-4 h-4" />
              <span>Compartilhar</span>
            </button>
          </div>
        </header>

        {/* In-App Local Bible Text of the Psalm -> Mandatory Phrase -> Coleta do Salmo */}
        {activePsalmReading && (
          <BiblicalReadingCard
            reading={activePsalmReading}
            headingOverride="Leitura do Salmo"
            defaultExpanded
            loading={bibleLoading}
          />
        )}

        {/* Coleta do Salmo immediately after the Psalm text */}
        <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300 font-bold">
              Coleta do Salmo (Oração baseada no Salmo {activeCollect.psalm})
            </h2>
            <div className="flex items-center gap-2">
              {activeCollect.isCustom && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomPsalmCollect(activeCollect.psalm, '');
                    setEditingCollect(false);
                  }}
                  className="min-h-[34px] px-2.5 rounded-lg border border-stone-200 dark:border-slate-700 text-xs font-bold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-800 inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restaurar padrão</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setCollectDraft(
                    activeCollect.collect === 'Coleta não cadastrada' ? '' : activeCollect.collect
                  );
                  setEditingCollect((v) => !v);
                }}
                className="min-h-[34px] px-2.5 rounded-lg border border-stone-200 dark:border-slate-700 text-xs font-bold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-slate-800 inline-flex items-center gap-1"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{editingCollect ? 'Cancelar' : 'Editar coleta'}</span>
              </button>
            </div>
          </div>

          {editingCollect ? (
            <div className="space-y-3">
              <textarea
                value={collectDraft}
                onChange={(e) => setCollectDraft(e.target.value)}
                rows={5}
                placeholder="Digite ou cole a coleta para este Salmo..."
                className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-[#FBF9F5] dark:bg-slate-900 p-3.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCustomPsalmCollect(activeCollect.psalm, collectDraft);
                    setEditingCollect(false);
                  }}
                  className="min-h-[40px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-xs sm:text-sm font-bold"
                >
                  Salvar coleta
                </button>
              </div>
            </div>
          ) : (
            <LiturgicalText content={activeCollect.collect} fontSize={fontSize} serifProse />
          )}
        </section>

        {/* Related Novo Cântico hymns if any */}
        {relatedHymns.length > 0 && (
          <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-stone-500 font-bold">
              <Music className="w-4 h-4" />
              <span>Hinário Novo Cântico</span>
            </div>
            {relatedHymns.map((h) => (
              <p key={h.hymn} className="text-sm text-stone-700 dark:text-stone-300">
                <span className="font-bold">
                  <BibleRefText text={h.hymn} includeGenericNovoCantico />
                </span>{' '}
                — <BibleRefText text={h.psalm} />
              </p>
            ))}
          </section>
        )}

        {/* Prev / Next Psalm */}
        <div className="flex items-center justify-between pt-2">
          <button
            disabled={activeCollect.psalm <= 1}
            onClick={() => {
              setEditingCollect(false);
              setSelectedPsalm(activeCollect.psalm - 1);
            }}
            className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-800 text-sm font-medium disabled:opacity-35 hover:bg-stone-100 dark:hover:bg-slate-800"
          >
            ← Salmo {activeCollect.psalm - 1 || 1}
          </button>
          <button
            disabled={activeCollect.psalm >= 150}
            onClick={() => {
              setEditingCollect(false);
              setSelectedPsalm(activeCollect.psalm + 1);
            }}
            className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-800 text-sm font-medium disabled:opacity-35 hover:bg-stone-100 dark:hover:bg-slate-800"
          >
            Salmo {Math.min(150, activeCollect.psalm + 1)} →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <header>
        <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
          Saltério Cristão
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-50 mt-1">
          Salmos & Coletas
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Plano de leitura em dois meses, índice temático e orações (coletas) baseadas nos 150 Salmos.
        </p>
        <div className="mt-2.5">
          <a
            href={PSALMS_PLAYLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold underline decoration-stone-400/80 underline-offset-2 text-stone-900 dark:text-stone-100 hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
          >
            <Music className="w-4 h-4 shrink-0" />
            <span>Aprenda a cantar os salmos</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
          </a>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-stone-200/80 dark:border-slate-800/80">
        {(
          [
            ['plano', 'Plano Diário (Mês 1 & 2)'],
            ['coletas', 'Coletas (1–150)'],
            ['tematico', 'Índice Temático & Hinos'],
          ] as [PsalmsTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`min-h-[44px] px-4 rounded-t-xl text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              tab === id
                ? 'border-stone-900 dark:border-stone-100 text-stone-950 dark:text-stone-50'
                : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab 1: Plano Diário */}
      {tab === 'plano' && (
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            {([1, 2] as const).map((m) => (
              <button
                key={m}
                onClick={() => setPlanMonth(m)}
                className={`min-h-[42px] px-4 rounded-xl text-sm font-medium transition-colors ${
                  planMonth === m
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                    : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27] text-stone-600 dark:text-stone-400'
                }`}
              >
                Mês {m} {liturgicalToday.psalmPlanMonth === m && '· Atual'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {monthPlanDays.map((row) => {
              const isTodayRow =
                liturgicalToday.psalmPlanMonth === row.month &&
                liturgicalToday.psalmPlanDay.day === row.day;
              const mNums = parsePsalmNumbers(row.morning);
              const eNums = parsePsalmNumbers(row.evening);
              const keyM = `psalm-m${row.month}-d${row.day}-m`;
              const keyN = `psalm-m${row.month}-d${row.day}-n`;
              const doneM = isReadToday(keyM);
              const doneN = isReadToday(keyN);

              return (
                <div
                  key={`${row.month}-${row.day}`}
                  className={`rounded-2xl border p-4 bg-white dark:bg-[#111A27] ${
                    isTodayRow
                      ? 'border-stone-900 dark:border-stone-200'
                      : 'border-stone-200/80 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif text-base font-bold text-stone-950 dark:text-stone-50 tabular-nums">
                      Dia {row.day}
                      {isTodayRow && (
                        <span className="ml-2 text-xs font-sans font-bold text-amber-700 dark:text-amber-400">
                          · Hoje
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-xs uppercase tracking-wider text-stone-400 font-bold block">
                          Manhã
                        </span>
                        <div className="flex flex-wrap gap-1.5 mt-0.5">
                          <span className="font-medium text-stone-800 dark:text-stone-200">
                            <BibleRefText text={row.morning} />
                          </span>
                          {mNums.map((n) => (
                            <button
                              key={n}
                              onClick={() => setSelectedPsalm(n)}
                              className="text-xs underline text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
                            >
                              Coleta {n}
                            </button>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleReadToday(keyM)}
                        aria-label={`Marcar Salmo da manhã do dia ${row.day} como lido`}
                        className={`min-h-[38px] min-w-[38px] rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          doneM
                            ? 'bg-emerald-700 text-white'
                            : 'border border-stone-200 dark:border-slate-700 text-stone-400 hover:text-stone-700'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="pt-2 border-t border-stone-100 dark:border-slate-800/70 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-xs uppercase tracking-wider text-stone-400 font-bold block">
                          Noite
                        </span>
                        <div className="flex flex-wrap gap-1.5 mt-0.5">
                          <span className="font-medium text-stone-800 dark:text-stone-200">
                            <BibleRefText text={row.evening} />
                          </span>
                          {eNums.map((n) => (
                            <button
                              key={n}
                              onClick={() => setSelectedPsalm(n)}
                              className="text-xs underline text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
                            >
                              Coleta {n}
                            </button>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleReadToday(keyN)}
                        aria-label={`Marcar Salmo da noite do dia ${row.day} como lido`}
                        className={`min-h-[38px] min-w-[38px] rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          doneN
                            ? 'bg-emerald-700 text-white'
                            : 'border border-stone-200 dark:border-slate-700 text-stone-400 hover:text-stone-700'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Coletas 1-150 */}
      {tab === 'coletas' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 px-4 min-h-[48px] rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27]">
            <Search className="w-4 h-4 text-stone-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por número do Salmo (ex: 23, 91, 139) ou palavra na coleta…"
              className="w-full bg-transparent text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none py-2.5"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center text-stone-400"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredCollects.map((col) => {
              const isFav = favoritePsalms.includes(col.psalm);
              return (
                <div
                  key={col.psalm}
                  onClick={() => setSelectedPsalm(col.psalm)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedPsalm(col.psalm);
                  }}
                  className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 sm:p-5 hover:border-stone-400 dark:hover:border-slate-600 transition-colors cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-bold text-stone-950 dark:text-stone-50 tabular-nums">
                        Salmo {col.psalm}
                      </span>
                      {isFav && (
                        <Heart className="w-4 h-4 fill-current text-amber-600 dark:text-amber-400" />
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-2 line-clamp-3 leading-relaxed">
                      {col.collect}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    Ler coleta e referência →
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Índice Temático & Hinos */}
      {tab === 'tematico' && (
        <div className="space-y-8">
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-stone-950 dark:text-stone-50">
              Índice Temático dos Salmos
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
              Toque em qualquer Salmo para abrir sua coleta correspondente.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PSALM_THEMES.map((t) => {
                const nums = parsePsalmNumbers(t.psalms);
                return (
                  <div
                    key={t.theme}
                    className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 space-y-2"
                  >
                    <h3 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100 capitalize">
                      {t.theme.toLowerCase()}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                      <BibleRefText text={`Salmos ${t.psalms}`} />
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {nums.map((n) => (
                        <button
                          key={n}
                          onClick={() => setSelectedPsalm(n)}
                          className="min-h-[34px] px-2.5 rounded-lg bg-[#F7F4EC] dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-xs font-medium tabular-nums text-stone-800 dark:text-stone-200 transition-colors"
                        >
                          Sl {n}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-stone-950 dark:text-stone-50">
              Hinos do Hinário Novo Cântico Baseados em Salmos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PSALM_HYMNS.map((h) => {
                const n = Number(h.psalm.match(/\d+/)?.[0] || 0);
                return (
                  <div
                    key={h.hymn}
                    className="min-h-[56px] p-4 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] hover:border-stone-400 flex items-center justify-between gap-2 transition-colors"
                  >
                    <div>
                      <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                        <BibleRefText text={h.hymn} includeGenericNovoCantico />
                      </div>
                      <button
                        type="button"
                        onClick={() => n && setSelectedPsalm(n)}
                        className="text-xs font-bold text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 text-left mt-0.5"
                      >
                        {h.psalm} · Ver coleta →
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => n && setSelectedPsalm(n)}
                      aria-label={`Abrir ${h.psalm}`}
                      className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
                    >
                      <Music className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
