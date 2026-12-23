import React from 'react';
import {
  BookOpen,
  BookOpenText,
  Calendar,
  Compass,
  HandHeart,
  Home,
  LayoutGrid,
  ListChecks,
  Moon,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { NavTab, useAppState } from '../context/AppStateContext';
import { SEASON_THEMES } from '../lib/liturgicalCalendar';
import { ColorSwatchDot } from './LiturgicalMark';
import { getSeasonSymbol, LiturgicalSymbolIcon } from './LiturgicalSymbols';
import { PwaBanner } from './PwaBanner';

const NAV_ITEMS: { id: NavTab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'hoje', label: 'Hoje', icon: Home },
  { id: 'oficios', label: 'Ofícios', icon: BookOpen },
  // Fase 5b: Produtividade & Oração também na navegação principal,
  // logo depois de Ofícios (a secção continua em Mais).
  { id: 'produtividade', label: 'Produtividade', icon: ListChecks },
  { id: 'oracoes', label: 'Orações', icon: HandHeart },
  { id: 'salmos', label: 'Salmos', icon: Sparkles },
  { id: 'mais', label: 'Mais', icon: LayoutGrid },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    activeTab,
    setActiveTab,
    setMaisSection,
    readingMode,
    liturgicalToday,
    setSearchOpen,
    isDarkActive,
    setTheme,
    theme,
    toast,
  } = useAppState();

  const seasonTheme = SEASON_THEMES[liturgicalToday.colorId];

  const cycleTheme = () => {
    if (theme === 'auto') setTheme(isDarkActive ? 'light' : 'dark');
    else if (theme === 'light') setTheme('dark');
    else setTheme('auto');
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        readingMode
          ? 'bg-[#F6F1E6] dark:bg-[#0D1520]'
          : 'bg-[#F6F1E6] dark:bg-[#0D1520]'
      } text-stone-900 dark:text-[#F4EFE4]`}
    >
      {/* Desktop Left Sidebar (hidden in Reading Mode) */}
      {!readingMode && (
        <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:fixed lg:inset-y-0 border-r border-stone-200/80 dark:border-slate-800/80 bg-[#F9F6EE]/95 dark:bg-[#142030]/95 backdrop-blur-sm z-30">
          {/* Fase 22 — faixa da marca: azul-marinho, logo do aplicativo
              e filete dourado, com a estação logo abaixo. */}
          <div className="bg-[#0F2A44] dark:bg-[#0B1E33] px-6 pt-7 pb-5">
            <button
              onClick={() => setActiveTab('hoje')}
              className="flex items-center gap-3 text-left group w-full odr-toque"
              aria-label="Ofício Diário Reformado, ir para a tela inicial"
            >
              <img
                src="/logo-oficio.png"
                alt=""
                className="w-11 h-11 rounded-xl ring-1 ring-[#C9A227]/60 shrink-0"
              />
              <div>
                <span className="block font-serif text-lg font-bold leading-tight tracking-tight text-[#F7F3EB]">
                  Ofício Diário
                </span>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#C9A227] font-bold">
                  Reformado
                </span>
              </div>
            </button>

            {/* Current Liturgical Season Strip */}
            <div className="mt-5 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-[#F7F3EB] font-bold">
                <ColorSwatchDot colorId={liturgicalToday.colorId} size="sm" />
                <span className="text-[#C9A227]">
                  <LiturgicalSymbolIcon
                    symbol={getSeasonSymbol(liturgicalToday.season, liturgicalToday.seasonalOfficeId)}
                    className="w-3.5 h-3.5"
                  />
                </span>
                <span className="truncate">{liturgicalToday.seasonName}</span>
              </div>
              <p className="mt-1 text-[11px] font-bold text-[#F7F3EB]/60">
                {liturgicalToday.colorName} · Ano {liturgicalToday.liturgicalYear}
              </p>
            </div>
          </div>
          <div className="odr-filete-dourado" aria-hidden="true" />

          {/* Search trigger */}
          <div className="px-4 pt-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-800 bg-white/80 dark:bg-[#0D1520]/60 text-stone-500 dark:text-[#BDB3A1] hover:border-stone-300 dark:hover:border-slate-700 hover:text-stone-800 dark:hover:text-stone-200 transition-colors flex items-center justify-between text-sm"
            >
              <span className="flex items-center gap-2.5">
                <Search className="w-4 h-4 shrink-0" />
                <span>Buscar no livro…</span>
              </span>
              <kbd className="text-[11px] font-mono text-stone-400 dark:text-[#F4EFE4]0">/</kbd>
            </button>
          </div>

          {/* Primary Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full min-h-[46px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-all whitespace-nowrap ${
                    active
                      ? `${seasonTheme.softBgClass} ${seasonTheme.textAccentClass}`
                      : 'text-stone-600 dark:text-[#BDB3A1] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/50 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-stone-200/70 dark:border-slate-800/70 space-y-1">
              <p className="px-3.5 pb-1 text-[11px] uppercase tracking-widest text-stone-400 dark:text-[#F4EFE4]0 font-bold">
                Acesso Direto
              </p>
              <button
                onClick={() => {
                  setActiveTab('mais');
                  setMaisSection('calendario');
                }}
                className="w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium text-stone-600 dark:text-[#BDB3A1] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/50 transition-colors"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Calendário Litúrgico</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('mais');
                  setMaisSection('entendendo-calendario');
                }}
                className="w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium text-stone-600 dark:text-[#BDB3A1] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/50 transition-colors"
              >
                <BookOpenText className="w-4 h-4 shrink-0" />
                <span>Entendendo o Calendário</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('mais');
                  setMaisSection('lecionario');
                }}
                className="w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium text-stone-600 dark:text-[#BDB3A1] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/50 transition-colors"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Lecionário Reformado</span>
              </button>
            </div>
          </nav>

          {/* Footer Controls */}
          <div className="px-4 py-4 border-t border-stone-200/70 dark:border-slate-800/70 flex items-center justify-between">
            <button
              onClick={cycleTheme}
              className="min-h-[44px] px-3 rounded-xl flex items-center gap-2 text-xs font-medium text-stone-600 dark:text-[#BDB3A1] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/50 transition-colors"
              title="Alternar tema"
            >
              {isDarkActive ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span>
                {theme === 'auto' ? 'Tema Automático' : theme === 'dark' ? 'Modo Escuro' : 'Modo Claro'}
              </span>
            </button>
          </div>
        </aside>
      )}

      {/* Mobile Compact Top Header (52px, hidden in Reading Mode) */}
      {!readingMode && (
        <header className="lg:hidden sticky top-0 z-30 h-[56px] bg-[#0F2A44]/97 dark:bg-[#0B1E33]/97 backdrop-blur-md border-b border-[#C9A227]/50 px-3 flex items-center justify-between">
          <button
            onClick={() => setActiveTab('hoje')}
            className="flex items-center gap-2.5 min-h-[44px] px-1 text-left odr-toque"
            aria-label="Ofício Diário Reformado, ir para a tela inicial"
          >
            <img
              src="/logo-oficio.png"
              alt=""
              className="w-8 h-8 rounded-lg ring-1 ring-[#C9A227]/60 shrink-0"
            />
            <span className="font-serif text-[16px] font-bold tracking-tight text-[#F7F3EB] truncate">
              Ofício Diário Reformado
            </span>
          </button>

          <div className="flex items-center gap-0.5">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Buscar"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#F7F3EB]/85 hover:bg-white/10 transition-colors"
            >
              <Search className="w-[19px] h-[19px]" />
            </button>
            <button
              onClick={cycleTheme}
              aria-label="Alternar tema claro ou escuro"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#F7F3EB]/85 hover:bg-white/10 transition-colors"
            >
              {isDarkActive ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
            </button>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main
        className={`${
          !readingMode ? 'lg:pl-68 pb-24 lg:pb-12' : 'pb-16'
        } min-h-screen transition-all`}
      >
        <div
          className={`mx-auto ${
            readingMode ? 'max-w-2xl px-5 sm:px-8 pt-6' : 'max-w-6xl px-4 sm:px-6 lg:px-10 pt-5 lg:pt-8'
          }`}
        >
          <PwaBanner />
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar (6 items, compact height <= 64px) */}
      {!readingMode && (
        <nav
          aria-label="Navegação móvel"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F6F1E6]/95 dark:bg-[#0D1520]/95 backdrop-blur-md border-t border-stone-200/80 dark:border-slate-800/80 pb-safe"
        >
          <div className="grid grid-cols-6 items-center h-14 max-w-lg mx-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-w-0 flex-col items-center justify-center min-h-[48px] px-0.5 transition-colors odr-toque ${
                    active
                      ? `${seasonTheme.textAccentClass}`
                      : 'text-stone-500 dark:text-[#BDB3A1] hover:text-stone-800 dark:hover:text-stone-200'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center rounded-full px-3 py-0.5 transition-colors ${
                      active ? seasonTheme.softBgClass : ''
                    }`}
                  >
                    <Icon className={`w-[20px] h-[20px] shrink-0 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
                  </span>
                  <span className={`w-full truncate text-center text-[10px] leading-tight mt-1 ${active ? 'font-semibold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Non-intrusive Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 text-xs font-medium shadow-lg pointer-events-none whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
};
