/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppShell } from './components/AppShell';
import { BibleReferenceModal } from './components/BibleReferenceModal';
import { SearchModal } from './components/SearchModal';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { HojePage } from './pages/HojePage';
import { MaisPage } from './pages/MaisPage';
import { OficiosPage } from './pages/OficiosPage';
import { OracoesPage } from './pages/OracoesPage';
import { ProdutividadePage } from './pages/ProdutividadePage';
import { SalmosPage } from './pages/SalmosPage';
import { VoiceSamples } from './components/VoiceSamples';
import { stopAllSpeech } from './lib/speech';

const MainView: React.FC = () => {
  const { activeTab } = useAppState();

  // Ao trocar de aba, qualquer narração em andamento para.
  useEffect(() => {
    stopAllSpeech();
  }, [activeTab]);

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {activeTab === 'hoje' && <HojePage />}
          {activeTab === 'oficios' && <OficiosPage />}
          {activeTab === 'produtividade' && <ProdutividadePage />}
          {activeTab === 'oracoes' && <OracoesPage />}
          {activeTab === 'salmos' && <SalmosPage />}
          {activeTab === 'mais' && <MaisPage />}
        </motion.div>
      </AnimatePresence>
      <SearchModal />
      <BibleReferenceModal />
    </AppShell>
  );
};

export default function App() {
  // Página temporária de amostras de voz: /?amostras-voz=1
  // Remover junto com src/components/VoiceSamples.tsx depois da escolha da voz.
  if (new URLSearchParams(window.location.search).has('amostras-voz')) {
    return <VoiceSamples />;
  }
  return (
    <AppStateProvider>
      <MainView />
    </AppStateProvider>
  );
}

