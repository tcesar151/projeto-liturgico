// Aba principal "Produtividade" (Fase 5b) — a mesma secção de
// Produtividade & Oração que já existe em Mais, agora também na
// navegação principal, logo depois de Ofícios. Nada foi duplicado:
// é o mesmo componente (ProdutividadeView) e os mesmos dados.

import React from 'react';
import { ProdutividadeView } from '../components/ProdutividadeView';

export const ProdutividadePage: React.FC = () => {
  return (
    <div className="space-y-6 pb-8">
      <header className="space-y-1">
        <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
          Produtividade &amp; Oração
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-50 tracking-tight">
          Produtividade &amp; Oração
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Planejar a semana, orar pelos outros e viver resoluções espirituais
          concretas.
        </p>
      </header>
      <ProdutividadeView />
    </div>
  );
};
