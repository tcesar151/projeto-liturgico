// Aviso discreto de login (Fase 5b).
//
// "Faça login para salvar as suas informações" — só aparece quando a
// pessoa NÃO está logada; quando logada, não renderiza nada. O botão
// entra com Google pelo mesmo fluxo já existente no app. Sem a
// configuração do Firebase, mostra só o texto, sem botão que finge
// funcionar.

import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { FIREBASE_CONFIGURED } from '../lib/firebase';

export const LoginHint: React.FC = () => {
  const { account, signInWithGoogle, showToast } = useAppState();
  const [busy, setBusy] = useState(false);

  if (account) return null;

  return (
    <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
      Faça login para salvar as suas informações
      {FIREBASE_CONFIGURED ? (
        <>
          {' — '}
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
            className="inline-flex items-center gap-1 font-bold text-stone-700 dark:text-stone-200 underline decoration-stone-400/75 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 disabled:opacity-50"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>{busy ? 'Entrando…' : 'Entrar com Google'}</span>
          </button>
        </>
      ) : (
        '.'
      )}
    </p>
  );
};
