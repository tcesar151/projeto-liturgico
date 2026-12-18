import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ExternalLink,
  Music,
  Search,
  X,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { CANCIONEIRO_SECOES, Cantico, SecaoCancioneiro } from '../data/cancioneiro';
import { SEASON_THEMES } from '../lib/liturgicalCalendar';
import { getProseTextClass } from './LiturgicalMark';

// Fase 23 — Cânticos do Cancioneiro: as 26 seções temáticas do
// Cancioneiro Salmos e Cânticos em acordeão (uma aberta por vez), cada
// uma com a sugestão de uso litúrgico aprovada pelo Tiago e os cânticos
// com link para ouvir no YouTube. Busca por título, número, autor e
// primeira linha, ignorando acentos e caixa, no padrão da aba Salmos.

function normalizeStr(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function canticoMatches(cantico: Cantico, normQuery: string): boolean {
  return (
    normalizeStr(cantico.numero).includes(normQuery) ||
    normalizeStr(cantico.titulo).includes(normQuery) ||
    normalizeStr(cantico.autor).includes(normQuery) ||
    normalizeStr(cantico.primeiraLinha).includes(normQuery)
  );
}

const BotaoOuvir: React.FC<{ href: string; rotulo: string; titulo: string }> = ({
  href,
  rotulo,
  titulo,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${rotulo}: ${titulo} (abre o YouTube)`}
    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-[#F7F4EC] dark:bg-slate-900/70 hover:bg-[#EFEADF] dark:hover:bg-slate-800 text-xs font-bold text-stone-700 dark:text-stone-300 hover:text-amber-800 dark:hover:text-amber-300 transition-colors odr-toque"
  >
    <Music className="w-3.5 h-3.5 shrink-0 text-stone-500 dark:text-stone-400" />
    <span className="underline decoration-stone-400/75 underline-offset-2">{rotulo}</span>
    <ExternalLink className="w-3 h-3 shrink-0 opacity-75" />
  </a>
);

const CanticoItem: React.FC<{
  cantico: Cantico;
  proseClass: string;
  numeroBadgeClass: string;
}> = ({ cantico, proseClass, numeroBadgeClass }) => (
  <li className="py-3.5 first:pt-1 last:pb-1">
    <div className="flex items-start gap-3">
      <span
        className={`inline-flex items-center justify-center min-w-[44px] min-h-[28px] px-2 rounded-lg text-xs font-bold tabular-nums shrink-0 mt-0.5 ${numeroBadgeClass}`}
      >
        {cantico.numero}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-serif text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50 leading-snug">
          {cantico.titulo}
        </p>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-0.5">
          {cantico.autor}
        </p>
        <p className={`${proseClass} text-stone-600 dark:text-stone-400 mt-1.5`}>
          {cantico.primeiraLinha}
        </p>
        <div className="flex flex-wrap gap-2 mt-2.5">
          {cantico.youtubeParte2 ? (
            <>
              <BotaoOuvir href={cantico.youtube} rotulo="Ouvir Parte 1" titulo={cantico.titulo} />
              <BotaoOuvir
                href={cantico.youtubeParte2}
                rotulo="Ouvir Parte 2"
                titulo={cantico.titulo}
              />
            </>
          ) : (
            <BotaoOuvir href={cantico.youtube} rotulo="Ouvir no YouTube" titulo={cantico.titulo} />
          )}
        </div>
      </div>
    </div>
  </li>
);

export const CancioneiroView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { fontSize, fontWeight, liturgicalToday } = useAppState();
  const [searchQuery, setSearchQuery] = useState('');
  const [openSection, setOpenSection] = useState<number | null>(null);

  const seasonTheme = SEASON_THEMES[liturgicalToday.colorId];
  const proseClass = getProseTextClass(fontSize);
  const reforcadaClass = fontWeight === 'reforcada' ? 'odr-fonte-reforcada' : '';
  const numeroBadgeClass = `${seasonTheme.softBgClass} ${seasonTheme.textAccentClass}`;

  const normQuery = normalizeStr(searchQuery.trim());
  const searching = normQuery.length > 0;

  const searchResults = useMemo(() => {
    if (!searching) return null;
    const results: { secao: SecaoCancioneiro; canticos: Cantico[] }[] = [];
    let total = 0;
    for (const secao of CANCIONEIRO_SECOES) {
      const encontrados = secao.canticos.filter((c) => canticoMatches(c, normQuery));
      if (encontrados.length > 0) {
        results.push({ secao, canticos: encontrados });
        total += encontrados.length;
      }
    }
    return { results, total };
  }, [searching, normQuery]);

  const renderCanticoList = (canticos: Cantico[]) => (
    <ul className="divide-y divide-stone-100 dark:divide-slate-800/70">
      {canticos.map((cantico) => (
        <CanticoItem
          key={cantico.numero}
          cantico={cantico}
          proseClass={proseClass}
          numeroBadgeClass={numeroBadgeClass}
        />
      ))}
    </ul>
  );

  const renderSecaoHeader = (secao: SecaoCancioneiro, open: boolean, onToggle?: () => void) => {
    const conteudo = (
      <>
        <span className="min-w-0">
          <span className="block font-serif text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50 leading-snug">
            {secao.nome}
          </span>
          <span className="block text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-0.5">
            cânticos {secao.faixa} · {secao.canticos.length}{' '}
            {secao.canticos.length === 1 ? 'cântico' : 'cânticos'}
          </span>
        </span>
        <ChevronDown
          className={`w-5 h-5 shrink-0 transition-transform ${seasonTheme.textAccentClass} ${
            open ? 'rotate-180' : ''
          }`}
        />
      </>
    );
    if (!onToggle) {
      return <div className="flex items-center justify-between gap-3">{conteudo}</div>;
    }
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full min-h-[56px] flex items-center justify-between gap-3 text-left odr-toque"
      >
        {conteudo}
      </button>
    );
  };

  return (
    <div className="space-y-6 pb-8 max-w-2xl">
      <div className="space-y-2 pb-4 border-b border-stone-200/80 dark:border-slate-800/80">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-slate-800/60"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao menu Mais</span>
        </button>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-50">
          Cânticos do Cancioneiro
        </h1>
        <p className="text-sm font-bold text-stone-600 dark:text-stone-400">
          Os 296 cânticos do Cancioneiro Salmos e Cânticos, por tema, com sugestões de uso no
          culto e links para ouvir.
        </p>
      </div>

      <div className="flex items-center gap-2.5 px-4 min-h-[48px] rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#111A27]">
        <Search className="w-4 h-4 text-stone-400 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar por título, número, autor ou primeira linha…"
          aria-label="Buscar cântico por título, número, autor ou primeira linha"
          className="w-full bg-transparent text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none py-2.5"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Limpar busca"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-stone-400"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {searching && searchResults ? (
        <div className="space-y-4">
          <p className="text-sm text-stone-600 dark:text-stone-400" role="status">
            {searchResults.total === 0
              ? 'Nenhum cântico encontrado. Confira a palavra buscada ou limpe a busca para ver as seções.'
              : `${searchResults.total} ${
                  searchResults.total === 1 ? 'cântico encontrado' : 'cânticos encontrados'
                } em ${searchResults.results.length} ${
                  searchResults.results.length === 1 ? 'seção' : 'seções'
                }.`}
          </p>
          {searchResults.results.map(({ secao, canticos }) => (
            <section
              key={secao.nome}
              className={`rounded-2xl border bg-white dark:bg-[#111A27] p-5 sm:p-6 odr-sombra-suave ${seasonTheme.borderAccentClass}`}
            >
              {renderSecaoHeader(secao, true)}
              <div className={`mt-2 ${reforcadaClass}`}>{renderCanticoList(canticos)}</div>
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-3.5">
          {CANCIONEIRO_SECOES.map((secao, index) => {
            const open = openSection === index;
            return (
              <section
                key={secao.nome}
                className={`rounded-2xl border bg-white dark:bg-[#111A27] px-5 sm:px-6 odr-sombra-suave ${
                  open
                    ? seasonTheme.borderAccentClass
                    : 'border-stone-200/80 dark:border-slate-800'
                }`}
              >
                {renderSecaoHeader(secao, open, () =>
                  setOpenSection(open ? null : index)
                )}
                {open && (
                  <div className={`pb-5 ${reforcadaClass}`}>
                    <div
                      className={`rounded-xl p-4 sm:p-5 space-y-2.5 ${seasonTheme.softBgClass}`}
                    >
                      <p className="text-xs uppercase tracking-[0.12em] font-bold text-stone-900 dark:text-stone-100">
                        Sugestão de uso
                      </p>
                      <p className={`${proseClass} text-stone-800 dark:text-stone-200`}>
                        {secao.sugestao}
                      </p>
                      <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        <span className="font-bold">Momentos indicados: </span>
                        {secao.momentosIndicados}
                      </p>
                      <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        <span className="font-bold">Estações indicadas: </span>
                        {secao.estacoesIndicadas}
                      </p>
                    </div>
                    <div className="mt-2">{renderCanticoList(secao.canticos)}</div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
        Fonte: Cancioneiro Salmos e Cânticos. Os links foram conferidos um a um.
      </p>
    </div>
  );
};
