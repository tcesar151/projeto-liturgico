// Botão de login opcional (Google / Firebase) — Fase 5.
//
// Sem configuração do Firebase, o botão fica DESABILITADO e explica
// o que falta — nunca finge que o login funciona. Com a configuração,
// entra com Google (popup) e mostra quem está logado, com Sair.
// O uso sem login continua igual: tudo fica salvo no aparelho.

import React, { useState } from 'react';
import { LogIn, LogOut } from 'lucide-react';
import { FIREBASE_CONFIGURED } from '../lib/firebase';
import { useAppState } from '../context/AppStateContext';

export const FirebaseLoginButton: React.FC = () => {
  const { account, signInWithGoogle, signOut, showToast } = useAppState();
  const [busy, setBusy] = useState(false);

  if (!FIREBASE_CONFIGURED) {
    return (
      <div className="space-y-2">
        <button
          type="button"
          disabled
          className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-sm font-bold text-stone-400 dark:text-stone-500 inline-flex items-center gap-2 opacity-60 cursor-not-allowed"
        >
          <LogIn className="w-4 h-4" />
          <span>Entrar com Google (em breve)</span>
        </button>
        <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
          O login ainda não está configurado: falta criar o projeto no Firebase
          (console.firebase.google.com), ativar o login do Google e colar a
          configuração no app. Enquanto isso, tudo continua salvo neste aparelho,
          sem conta.
        </p>
      </div>
    );
  }

  if (account) {
    return (
      <div className="space-y-2">
        <p className="text-sm text-stone-700 dark:text-stone-300">
          Logado como <span className="font-bold">{account.name || account.email}</span>
          {account.email && account.name ? ` (${account.email})` : ''}
        </p>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Seu progresso (“Já li hoje” e favoritos) é sincronizado quando há internet.
        </p>
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              await signOut();
              showToast('Você saiu da conta');
            } finally {
              setBusy(false);
            }
          }}
          className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-sm font-bold text-stone-700 dark:text-stone-300 inline-flex items-center gap-2 disabled:opacity-50"
        >
          <LogOut className="w-4 h-4" />
          <span>Sair da conta</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            await signInWithGoogle();
            showToast('Login realizado');
          } catch {
            showToast('Não foi possível entrar com o Google');
          } finally {
            setBusy(false);
          }
        }}
        className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2 disabled:opacity-50"
      >
        <LogIn className="w-4 h-4" />
        <span>{busy ? 'Entrando…' : 'Entrar com Google'}</span>
      </button>
      <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
        Opcional: só para sincronizar seu progresso entre aparelhos. Sem login,
        tudo continua salvo neste aparelho.
      </p>
    </div>
  );
};
