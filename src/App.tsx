/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppShell } from './components/AppShell';
import { BibleReferenceModal } from './components/BibleReferenceModal';
import { SearchModal } from './components/SearchModal';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { HojePage } from './pages/HojePage';
import { MaisPage } from './pages/MaisPage';
import { OficiosPage } from './pages/OficiosPage';
import { OracoesPage } from './pages/OracoesPage';
import { SalmosPage } from './pages/SalmosPage';

const MainView: React.FC = () => {
  const { activeTab } = useAppState();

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
  return (
    <AppStateProvider>
      <MainView />
    </AppStateProvider>
  );
}

