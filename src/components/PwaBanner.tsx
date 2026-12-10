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
  // Descartável de forma duradoura: depois de dispensado uma vez, o
  // banner não volta a empurrar o conteúdo nas próximas visitas.
  const [dismissedInstall, setDismissedInstall] = useState(() => {
    try {
      return window.localStorage.getItem('pwa-install-dismissed') === '1';
    } catch {
      return false;
    }
  });

  const dismissInstall = () => {
    setDismissedInstall(true);
    try {
      window.localStorage.setItem('pwa-install-dismissed', '1');
    } catch {
      // Sem acesso ao armazenamento: a dispensa vale só para esta visita.
    }
  };

  if (!online) {
    return (
      <div
        role="status"
        className="mb-3 flex items-center gap-2 rounded-xl border border-amber-300/70 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-[11px] font-bold text-amber-900 dark:text-amber-200"
      >
        <WifiOff className="w-4 h-4 shrink-0" />
        <span>Offline — mostrando o conteúdo salvo.</span>
      </div>
    );
  }

  if (!installable || dismissedInstall) return null;

  return (
    <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-stone-200/60 dark:border-slate-800/70 bg-stone-100/60 dark:bg-slate-900/40 px-3 py-2">
      <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 leading-snug">
        Instale o Ofício Diário no seu celular para usar offline.
      </span>
      <span className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={() => void promptInstall()}
          className="min-h-[32px] px-2.5 rounded-lg bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 text-[11px] font-bold inline-flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Instalar app</span>
        </button>
        <button
          type="button"
          onClick={dismissInstall}
          aria-label="Dispensar instalação"
          className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-200/50 dark:hover:bg-slate-800/60"
        >
          <X className="w-4 h-4" />
        </button>
      </span>
    </div>
  );
};
