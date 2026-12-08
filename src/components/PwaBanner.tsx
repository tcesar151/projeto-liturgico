import React, { useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePwaInstall } from '../lib/pwa';

/**
 * Faixa discreta no topo do conteúdo: só aparece quando há algo a dizer —
 * sem internet (mostrando o conteúdo salvo) ou quando o navegador oferece
 * instalar o aplicativo. Não aparece em uso normal online.
 */
export const PwaBanner: React.FC = () => {
  const online = useOnlineStatus();
  const { installable, promptInstall } = usePwaInstall();
  const [dismissedInstall, setDismissedInstall] = useState(false);

  if (!online) {
    return (
      <div
        role="status"
        className="mb-4 flex items-center gap-2 rounded-xl border border-amber-300/70 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/30 px-3.5 py-2.5 text-xs font-bold text-amber-900 dark:text-amber-200"
      >
        <WifiOff className="w-4 h-4 shrink-0" />
        <span>Offline — mostrando o conteúdo salvo.</span>
      </div>
    );
  }

  if (!installable || dismissedInstall) return null;

  return (
    <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-stone-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 px-3.5 py-2.5">
      <span className="text-xs font-bold text-stone-700 dark:text-stone-300">
        Instale o Ofício Diário no seu celular para usar offline.
      </span>
      <span className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={() => void promptInstall()}
          className="min-h-[36px] px-3 rounded-lg bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 text-xs font-bold inline-flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Instalar app</span>
        </button>
        <button
          type="button"
          onClick={() => setDismissedInstall(true)}
          aria-label="Dispensar instalação"
          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-stone-500 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-slate-800/60"
        >
          <X className="w-4 h-4" />
        </button>
      </span>
    </div>
  );
};
