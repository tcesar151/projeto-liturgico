import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { globalSearch, SearchResult, SearchResultType } from '../lib/search';

const QUICK_SUGGESTIONS = [
  'Manhã',
  'Salmo 23',
  'Salmo 91',
  '#78',
  'Confissão',
  'Advento',
  'Credo Apostólico',
  'Culto Familiar',
];

export const SearchModal: React.FC = () => {
  const {
    searchOpen,
    setSearchOpen,
    openOffice,
    setActiveTab,
    setSelectedPrayerId,
    setSelectedPsalm,
    setMaisSection,
  } = useAppState();

  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<SearchResultType | 'all'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut `/` or `Cmd+K`
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === '/' && !searchOpen && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const allResults = useMemo(() => globalSearch(query, 60), [query]);

  const results = useMemo(() => {
    if (filterType === 'all') return allResults;
    return allResults.filter((r) => r.type === filterType);
  }, [allResults, filterType]);

  if (!searchOpen) return null;

  const handleSelect = (res: SearchResult) => {
    setSearchOpen(false);
    if (res.type === 'oficio') {
      openOffice(res.targetId, false);
    } else if (res.type === 'oracao') {
      setSelectedPrayerId(res.targetId);
      setActiveTab('oracoes');
    } else if (res.type === 'salmo') {
      setSelectedPsalm(Number(res.targetId) || 1);
      setActiveTab('salmos');
    } else if (res.type === 'credo') {
      setActiveTab('mais');
      setMaisSection('credos');
    } else if (res.type === 'liturgia') {
      setActiveTab('mais');
      setMaisSection('liturgias');
    } else if (res.type === 'lecionario') {
      setActiveTab('mais');
      setMaisSection('lecionario');
    } else if (res.type === 'guia') {
      setActiveTab('mais');
      setMaisSection(res.targetId === 'entendendo-calendario' ? 'entendendo-calendario' : 'guias');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm p-3 sm:p-6 pt-8 sm:pt-16"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#FBF9F5] dark:bg-[#111A27] border border-stone-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-stone-200/80 dark:border-slate-800">
          <Search className="w-5 h-5 text-stone-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar palavra, tema, salmo ou número de oração (ex: #23)…"
            className="w-full bg-transparent text-sm sm:text-base text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none py-1"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Limpar busca"
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setSearchOpen(false)}
            className="min-h-[36px] px-2.5 rounded-lg text-xs font-medium text-stone-500 hover:bg-stone-200/60 dark:hover:bg-slate-800"
          >
            Fechar
          </button>
        </div>

        {/* Type Filter Strip when searching */}
        {query.trim().length > 0 && (
          <div className="px-4 py-2 border-b border-stone-200/60 dark:border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(
              [
                ['all', 'Tudo'],
                ['oracao', 'Orações'],
                ['oficio', 'Ofícios'],
                ['salmo', 'Salmos'],
                ['credo', 'Credos'],
                ['liturgia', 'Liturgias'],
                ['lecionario', 'Lecionário'],
                ['guia', 'Guias'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                onClick={() => setFilterType(k)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  filterType === k
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-slate-800'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        )}

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-4">
          {!query.trim() ? (
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400 dark:text-stone-500 font-bold mb-3">
                Sugestões rápidas
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_SUGGESTIONS.map((sug) => (
                  <button
                    key={sug}
                    onClick={() => setQuery(sug)}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 text-xs sm:text-sm text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-slate-600 transition-colors"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-stone-500 dark:text-stone-400">
              Nenhum trecho encontrado para “{query}”.
            </div>
          ) : (
            <div className="divide-y divide-stone-200/70 dark:divide-slate-800/80">
              {results.map((r) => (
                <button
                  key={`${r.type}-${r.id}`}
                  onClick={() => handleSelect(r)}
                  className="w-full text-left py-3.5 px-2 hover:bg-stone-100/80 dark:hover:bg-slate-800/50 rounded-xl transition-colors flex items-start justify-between gap-3 group"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-bold">
                      {r.typeLabel} · {r.subtitle}
                    </div>
                    <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5 truncate">
                      {r.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1 line-clamp-2">
                      {r.snippet}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-stone-700 dark:group-hover:text-stone-200 shrink-0 mt-3" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
