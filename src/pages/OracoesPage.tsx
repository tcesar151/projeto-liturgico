import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Heart,
  Search,
  Share2,
  X,
} from 'lucide-react';
import { LiturgicalText } from '../components/LiturgicalMark';
import { useAppState } from '../context/AppStateContext';
import { PRAYER_CATEGORIES, PRAYERS, SICK_PRAYERS } from '../data/prayers';
import { Prayer } from '../data/types';

function normalizeStr(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const OracoesPage: React.FC = () => {
  const {
    favoritePrayers,
    toggleFavoritePrayer,
    isReadToday,
    toggleReadToday,
    copyText,
    shareText,
    fontSize,
    selectedPrayerId,
    setSelectedPrayerId,
  } = useAppState();

  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(selectedPrayerId);

  useEffect(() => {
    if (selectedPrayerId) {
      setExpandedId(selectedPrayerId);
      setCategory('all');
      setTimeout(() => {
        const el = document.getElementById(`prayer-card-${selectedPrayerId}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [selectedPrayerId]);

  const allPrayers: Prayer[] = useMemo(() => [...PRAYERS, ...SICK_PRAYERS], []);

  const filtered = useMemo(() => {
    const q = query.trim();
    const normQ = normalizeStr(q);
    const numMatch = q.match(/^#?(\d{1,2})$/);
    const exactNum = numMatch ? Number(numMatch[1]) : null;

    return allPrayers.filter((p) => {
      if (category === 'favoritas' && !favoritePrayers.includes(p.id)) return false;
      if (category !== 'all' && category !== 'favoritas' && p.categoryId !== category) return false;
      if (!q) return true;
      if (exactNum !== null && p.number === exactNum) return true;
      return (
        normalizeStr(p.title).includes(normQ) ||
        normalizeStr(p.category).includes(normQ) ||
        normalizeStr(p.content).includes(normQ)
      );
    });
  }, [allPrayers, category, query, favoritePrayers]);

  return (
    <div className="space-y-6 pb-8">
      <header>
        <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
          Acervo de Orações
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-50 mt-1">
          Orações para Diversos Momentos
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Todas as 82 orações temáticas e diárias do livro, além das orações pastorais aos enfermos.
        </p>
      </header>

      {/* Search Bar */}
      <div className="flex items-center gap-2.5 px-4 min-h-[48px] rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27]">
        <Search className="w-4 h-4 text-stone-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar oração por tema, palavra ou número (ex: #15, paz, filhos)…"
          className="w-full bg-transparent text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none py-2.5"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            aria-label="Limpar busca"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-stone-400 hover:text-stone-700"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => setCategory('all')}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
            category === 'all'
              ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
              : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27] text-stone-600 dark:text-stone-400 hover:border-stone-400'
          }`}
        >
          Todas ({allPrayers.length})
        </button>

        <button
          onClick={() => setCategory('favoritas')}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 ${
            category === 'favoritas'
              ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
              : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27] text-stone-600 dark:text-stone-400 hover:border-stone-400'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Favoritas ({favoritePrayers.length})</span>
        </button>

        {PRAYER_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              category === cat.id
                ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27] text-stone-600 dark:text-stone-400 hover:border-stone-400'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Prayers List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-8 text-center text-sm text-stone-500 dark:text-stone-400">
          Nenhuma oração encontrada com esse filtro.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {filtered.map((p) => {
            const isOpen = expandedId === p.id;
            const isFav = favoritePrayers.includes(p.id);
            const readDone = isReadToday(p.id);

            return (
              <article
                key={p.id}
                id={`prayer-card-${p.id}`}
                className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] overflow-hidden transition-colors"
              >
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      onClick={() => {
                        setExpandedId(isOpen ? null : p.id);
                        if (selectedPrayerId) setSelectedPrayerId(null);
                      }}
                      className="text-left flex-1 min-w-0"
                    >
                      <div className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-bold">
                        <span className="tabular-nums font-bold">#{p.number}</span> · {p.category}
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-stone-50 mt-1 leading-snug">
                        {p.title}
                      </h3>
                      {!isOpen && (
                        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1.5 line-clamp-2">
                          {p.content}
                        </p>
                      )}
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        onClick={() => toggleFavoritePrayer(p.id)}
                        aria-label={isFav ? 'Remover dos favoritos' : 'Favoritar oração'}
                        className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl text-stone-400 hover:text-stone-800 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-slate-800"
                      >
                        <Heart
                          className={`w-[18px] h-[18px] ${
                            isFav ? 'fill-current text-amber-600 dark:text-amber-400' : ''
                          }`}
                        />
                      </button>

                      <button
                        onClick={() => setExpandedId(isOpen ? null : p.id)}
                        aria-label={isOpen ? 'Recolher oração' : 'Ler oração'}
                        className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-slate-800"
                      >
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Quick Copy/Expand row */}
                  {isOpen ? (
                    <div className="mt-4 pt-4 border-t border-stone-200/70 dark:border-slate-800/80 space-y-4">
                      <LiturgicalText content={p.content} fontSize={fontSize} serifProse />

                      <div className="pt-3 border-t border-stone-100 dark:border-slate-800/70 flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => toggleFavoritePrayer(p.id)}
                          className={`min-h-[42px] px-3.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 ${
                            isFav
                              ? 'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                              : 'border-stone-200 dark:border-slate-700 text-stone-700 dark:text-stone-300'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                          <span>{isFav ? 'Favorita' : 'Favoritar'}</span>
                        </button>

                        <button
                          onClick={() => copyText(`${p.title}\n\n${p.content}`, 'Oração copiada')}
                          className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5 hover:border-stone-400"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </button>

                        <button
                          onClick={() => shareText(p.title, p.content)}
                          className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5 hover:border-stone-400"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Compartilhar</span>
                        </button>

                        <button
                          onClick={() => toggleReadToday(p.id)}
                          className={`min-h-[42px] px-3.5 rounded-xl text-xs font-medium flex items-center gap-1.5 ml-auto ${
                            readDone
                              ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                              : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{readDone ? 'Lida hoje' : 'Já li hoje'}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800/70 flex items-center justify-between">
                      <button
                        onClick={() => setExpandedId(p.id)}
                        className="min-h-[38px] text-xs font-semibold text-stone-700 dark:text-stone-300 hover:underline"
                      >
                        Ler oração completa
                      </button>
                      <button
                        onClick={() => copyText(`${p.title}\n\n${p.content}`, 'Oração copiada')}
                        className="min-h-[38px] px-2.5 rounded-lg text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 flex items-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
