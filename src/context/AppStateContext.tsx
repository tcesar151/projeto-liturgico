import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { LocalBibleDataset } from '../data/types';
import { loadLocalBible } from '../lib/bibleRepository';
import { FIREBASE_CONFIGURED, getFirebaseAuth, getFirebaseDb } from '../lib/firebase';
import { formatIsoDate, getLiturgicalInfo, LiturgicalDayInfo, SEASON_THEMES } from '../lib/liturgicalCalendar';

/** Conta logada (Firebase/Google, opcional) — Fase 5. */
export interface AccountInfo {
  uid: string;
  name: string | null;
  email: string | null;
}

export type NavTab = 'hoje' | 'oficios' | 'produtividade' | 'oracoes' | 'salmos' | 'mais';
export type ThemePreference = 'light' | 'dark' | 'auto';
export type FontSizeOption = 'sm' | 'md' | 'lg' | 'xl';
/** Fase 17 — peso da fonte de leitura (normal ou reforçada). */
export type FontWeightOption = 'normal' | 'reforcada';

export type MaisSection =
  | 'menu'
  | 'credos'
  | 'liturgias'
  | 'liturgia-comum'
  | 'harmonia-confissoes'
  | 'lecionario'
  | 'calendario'
  | 'entendendo-calendario'
  | 'culto-familiar'
  | 'guias'
  | 'favoritos'
  | 'sobre'
  | 'configuracoes'
  | 'catecismo-reformado'
  | 'cancioneiro'
  | 'produtividade'
  | 'principios-liturgia';

/** Alvo de navegação profunda para um documento confessional offline
 * (Fase 4): a secção de Credos abre esse documento/secção. */
export interface ConfessionalDocTarget {
  docId: string;
  sectionId: string;
}

interface PersistedState {
  theme: ThemePreference;
  fontSize: FontSizeOption;
  fontWeight: FontWeightOption;
  favoritePrayers: string[];
  favoriteOffices: string[];
  favoritePsalms: number[];
  readByDate: Record<string, string[]>;
  reminderEnabled: boolean;
  reminderTime: string;
}

const DEFAULT_PERSISTED: PersistedState = {
  theme: 'auto',
  fontSize: 'md',
  fontWeight: 'normal',
  favoritePrayers: [],
  favoriteOffices: [],
  favoritePsalms: [],
  readByDate: {},
  reminderEnabled: false,
  reminderTime: '07:00',
};

const STORAGE_KEY = 'oficio_diario_reformado_v1';

interface AppContextValue {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  maisSection: MaisSection;
  setMaisSection: (sec: MaisSection) => void;
  activeOfficeId: string | null;
  openOffice: (id: string, reading?: boolean) => void;
  closeOffice: () => void;
  readingMode: boolean;
  setReadingMode: (v: boolean) => void;
  selectedPsalm: number | null;
  setSelectedPsalm: (p: number | null) => void;
  selectedPrayerId: string | null;
  setSelectedPrayerId: (id: string | null) => void;
  confessionalDocTarget: ConfessionalDocTarget | null;
  setConfessionalDocTarget: (t: ConfessionalDocTarget | null) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  /** Fase 20 — reflexão do dia aberta (a tela inicial mostra a tela
   * dedicada); fica no contexto para a conclusão do modo Scroll de um
   * ofício poder abrir a reflexão direto. */
  reflexaoDoDiaOpen: boolean;
  setReflexaoDoDiaOpen: (v: boolean) => void;
  liturgicalToday: LiturgicalDayInfo;
  theme: ThemePreference;
  isDarkActive: boolean;
  setTheme: (t: ThemePreference) => void;
  fontSize: FontSizeOption;
  setFontSize: (s: FontSizeOption) => void;
  fontWeight: FontWeightOption;
  setFontWeight: (w: FontWeightOption) => void;
  favoritePrayers: string[];
  favoriteOffices: string[];
  favoritePsalms: number[];
  toggleFavoritePrayer: (id: string) => void;
  toggleFavoriteOffice: (id: string) => void;
  toggleFavoritePsalm: (psalm: number) => void;
  isReadToday: (itemId: string) => boolean;
  toggleReadToday: (itemId: string) => void;
  todayReadItems: string[];
  reminderEnabled: boolean;
  reminderTime: string;
  setReminder: (enabled: boolean, time: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  copyText: (text: string, label?: string) => Promise<void>;
  shareText: (title: string, text: string) => Promise<void>;
  bibleDataset: LocalBibleDataset | null;
  bibleLoading: boolean;
  bibleError: string | null;
  activeBibleReference: string | null;
  openBibleReference: (referenceText: string) => void;
  closeBibleReference: () => void;
  /** Conta logada (null = sem login; o app funciona igual sem ela). */
  account: AccountInfo | null;
  /** Verdadeiro quando a configuração do Firebase foi fornecida. */
  firebaseConfigured: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AppStateContext = createContext<AppContextValue | null>(null);

const VALID_TABS = new Set<NavTab>(['hoje', 'oficios', 'produtividade', 'oracoes', 'salmos', 'mais']);
const VALID_MAIS_SECTIONS = new Set<MaisSection>([
  'menu',
  'credos',
  'liturgias',
  'liturgia-comum',
  'harmonia-confissoes',
  'lecionario',
  'calendario',
  'entendendo-calendario',
  'culto-familiar',
  'guias',
  'favoritos',
  'sobre',
  'configuracoes',
  'catecismo-reformado',
  'cancioneiro',
  'produtividade',
  'principios-liturgia',
]);

function readRouteFromHash(): {
  tab: NavTab;
  maisSection: MaisSection;
  officeId: string | null;
} {
  if (typeof window === 'undefined') {
    return { tab: 'hoje', maisSection: 'menu', officeId: null };
  }
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { tab: 'hoje', maisSection: 'menu', officeId: null };
  const params = new URLSearchParams(raw);
  const tabParam = params.get('tab') as NavTab | null;
  const secParam = params.get('sec') as MaisSection | null;
  const officeParam = params.get('office');

  const tab: NavTab = tabParam && VALID_TABS.has(tabParam) ? tabParam : 'hoje';
  const maisSection: MaisSection =
    secParam && VALID_MAIS_SECTIONS.has(secParam) ? secParam : 'menu';
  const officeId = tab === 'oficios' && officeParam ? officeParam : null;
  return { tab, maisSection, officeId };
}

function buildHashFromRoute(
  tab: NavTab,
  maisSection: MaisSection,
  officeId: string | null
): string {
  const params = new URLSearchParams();
  params.set('tab', tab);
  if (tab === 'oficios' && officeId) {
    params.set('office', officeId);
  }
  if (tab === 'mais' && maisSection !== 'menu') {
    params.set('sec', maisSection);
  }
  return `#${params.toString()}`;
}

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persisted, setPersisted] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (parsed && typeof parsed === 'object' && 'customPsalmCollects' in parsed) {
          delete parsed.customPsalmCollects;
        }
        return { ...DEFAULT_PERSISTED, ...(parsed as Partial<PersistedState>) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PERSISTED;
  });

  const initialRoute = useMemo(() => readRouteFromHash(), []);
  const [activeTab, setActiveTabState] = useState<NavTab>(initialRoute.tab);
  const [maisSection, setMaisSection] = useState<MaisSection>(initialRoute.maisSection);
  const [activeOfficeId, setActiveOfficeId] = useState<string | null>(initialRoute.officeId);
  const [readingMode, setReadingMode] = useState(false);
  const [selectedPsalm, setSelectedPsalm] = useState<number | null>(null);
  const [selectedPrayerId, setSelectedPrayerId] = useState<string | null>(null);
  const [confessionalDocTarget, setConfessionalDocTarget] =
    useState<ConfessionalDocTarget | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [reflexaoDoDiaOpen, setReflexaoDoDiaOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [bibleDataset, setBibleDataset] = useState<LocalBibleDataset | null>(null);
  const [bibleLoading, setBibleLoading] = useState<boolean>(true);
  const [bibleError, setBibleError] = useState<string | null>(null);
  const [activeBibleReference, setActiveBibleReference] = useState<string | null>(null);

  // Fase 5 — login opcional (Firebase/Google). Sem configuração, fica
  // sempre null e o app funciona só com o armazenamento local.
  const [account, setAccount] = useState<AccountInfo | null>(null);
  const cloudLoadedUid = useRef<string | null>(null);

  // Observa a sessão do Firebase e, ao entrar, mescla o progresso salvo
  // na nuvem com o local (união: nada se perde dos dois lados).
  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, (user) => {
      if (!user) {
        setAccount(null);
        cloudLoadedUid.current = null;
        return;
      }
      setAccount({ uid: user.uid, name: user.displayName, email: user.email });
      if (cloudLoadedUid.current === user.uid) return;
      const db = getFirebaseDb();
      if (!db) {
        cloudLoadedUid.current = user.uid;
        return;
      }
      getDoc(doc(db, 'usuarios', user.uid, 'progresso', 'atual'))
        .then((snap) => {
          const data = snap.data() as Partial<PersistedState> | undefined;
          if (!data) return;
          setPersisted((prev) => {
            const mergedReadByDate: Record<string, string[]> = { ...prev.readByDate };
            for (const [date, items] of Object.entries(data.readByDate || {})) {
              mergedReadByDate[date] = Array.from(
                new Set([...(mergedReadByDate[date] || []), ...(items || [])])
              );
            }
            return {
              ...prev,
              readByDate: mergedReadByDate,
              favoritePrayers: Array.from(new Set([...prev.favoritePrayers, ...(data.favoritePrayers || [])])),
              favoriteOffices: Array.from(new Set([...prev.favoriteOffices, ...(data.favoriteOffices || [])])),
              favoritePsalms: Array.from(new Set([...prev.favoritePsalms, ...(data.favoritePsalms || [])])),
            };
          });
        })
        .catch(() => {
          // Sem internet ou sem permissão: segue só com o local.
        })
        .finally(() => {
          cloudLoadedUid.current = user.uid;
        });
    });
  }, []);

  // Quando logado, grava o progresso na nuvem (com atraso, para não
  // escrever a cada toque). Falha de rede nunca bloqueia o uso local.
  useEffect(() => {
    if (!account || cloudLoadedUid.current !== account.uid) return;
    const db = getFirebaseDb();
    if (!db) return;
    const t = window.setTimeout(() => {
      setDoc(
        doc(db, 'usuarios', account.uid, 'progresso', 'atual'),
        {
          readByDate: persisted.readByDate,
          favoritePrayers: persisted.favoritePrayers,
          favoriteOffices: persisted.favoriteOffices,
          favoritePsalms: persisted.favoritePsalms,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      ).catch(() => {});
    }, 2000);
    return () => window.clearTimeout(t);
  }, [account, persisted]);

  const signInWithGoogle = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (!auth) throw new Error('Firebase não configurado');
    await signInWithPopup(auth, new GoogleAuthProvider());
  }, []);

  const signOut = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    await firebaseSignOut(auth);
  }, []);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const liturgicalToday = useMemo(() => getLiturgicalInfo(new Date()), []);

  // Preload local ARA Bible dataset once
  useEffect(() => {
    let active = true;
    setBibleLoading(true);
    loadLocalBible()
      .then((data) => {
        if (!active) return;
        setBibleDataset(data);
        setBibleError(null);
      })
      .catch((err) => {
        if (!active) return;
        setBibleError(err instanceof Error ? err.message : 'Erro ao carregar a Bíblia local.');
      })
      .finally(() => {
        if (active) setBibleLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Persist changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore
    }
  }, [persisted]);

  // Listen to OS dark mode changes when theme === 'auto'
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const isDarkActive = useMemo(() => {
    if (persisted.theme === 'dark') return true;
    if (persisted.theme === 'light') return false;
    return systemPrefersDark;
  }, [persisted.theme, systemPrefersDark]);

  // Apply .dark class and seasonal CSS tokens
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDarkActive);
    const themeTokens = SEASON_THEMES[liturgicalToday.colorId];
    root.style.setProperty('--season-primary', isDarkActive ? themeTokens.darkPrimaryHex : themeTokens.primaryHex);
  }, [isDarkActive, liturgicalToday.colorId]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  // Optional daily prayer reminder check (non-intrusive check every 30s if enabled)
  useEffect(() => {
    if (!persisted.reminderEnabled) return;
    const check = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const sentKey = `odr_rem_${formatIsoDate(now)}`;
      if (hhmm === persisted.reminderTime && !sessionStorage.getItem(sentKey)) {
        sessionStorage.setItem(sentKey, '1');
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('Ofício Diário Reformado', {
            body: `Hora do seu ofício de oração — ${liturgicalToday.weekTitle}`,
          });
        } else {
          showToast('Lembrete diário: reserve um momento para o seu Ofício.');
        }
      }
    };
    const interval = setInterval(check, 30000);
    return () => clearInterval(interval);
  }, [persisted.reminderEnabled, persisted.reminderTime, liturgicalToday.weekTitle, showToast]);

  // Sync active route state to URL hash for Browser Back/Forward & F5 refresh
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const desiredHash = buildHashFromRoute(activeTab, maisSection, activeOfficeId);
    if (!window.location.hash && desiredHash === '#tab=hoje') return;
    if (window.location.hash !== desiredHash) {
      window.location.hash = desiredHash;
    }
  }, [activeTab, maisSection, activeOfficeId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHashChange = () => {
      const next = readRouteFromHash();
      setActiveTabState(next.tab);
      setMaisSection(next.maisSection);
      setActiveOfficeId(next.officeId);
      setReadingMode(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const setActiveTab = useCallback((tab: NavTab) => {
    setActiveTabState(tab);
    setReadingMode(false);
    if (tab !== 'oficios') {
      setActiveOfficeId(null);
    }
    if (tab === 'mais') {
      setMaisSection('menu');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openOffice = useCallback((id: string, reading = false) => {
    setActiveOfficeId(id);
    setActiveTabState('oficios');
    setReadingMode(reading);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const closeOffice = useCallback(() => {
    setActiveOfficeId(null);
    setReadingMode(false);
  }, []);

  const openBibleReference = useCallback((referenceText: string) => {
    setActiveBibleReference(referenceText.trim());
  }, []);

  const closeBibleReference = useCallback(() => {
    setActiveBibleReference(null);
  }, []);

  const toggleFavoritePrayer = useCallback(
    (id: string) => {
      setPersisted((prev) => {
        const exists = prev.favoritePrayers.includes(id);
        showToast(exists ? 'Removida dos favoritos' : 'Oração adicionada aos favoritos');
        return {
          ...prev,
          favoritePrayers: exists
            ? prev.favoritePrayers.filter((x) => x !== id)
            : [...prev.favoritePrayers, id],
        };
      });
    },
    [showToast]
  );

  const toggleFavoriteOffice = useCallback(
    (id: string) => {
      setPersisted((prev) => {
        const exists = prev.favoriteOffices.includes(id);
        showToast(exists ? 'Ofício removido dos favoritos' : 'Ofício salvo em Meus Ofícios');
        return {
          ...prev,
          favoriteOffices: exists
            ? prev.favoriteOffices.filter((x) => x !== id)
            : [...prev.favoriteOffices, id],
        };
      });
    },
    [showToast]
  );

  const toggleFavoritePsalm = useCallback(
    (psalm: number) => {
      setPersisted((prev) => {
        const exists = prev.favoritePsalms.includes(psalm);
        showToast(exists ? 'Salmo removido dos favoritos' : `Salmo ${psalm} salvo nos favoritos`);
        return {
          ...prev,
          favoritePsalms: exists
            ? prev.favoritePsalms.filter((x) => x !== psalm)
            : [...prev.favoritePsalms, psalm],
        };
      });
    },
    [showToast]
  );

  const todayKey = liturgicalToday.isoDate;
  const todayReadItems = persisted.readByDate[todayKey] || [];

  const isReadToday = useCallback(
    (itemId: string) => todayReadItems.includes(itemId),
    [todayReadItems]
  );

  const toggleReadToday = useCallback(
    (itemId: string) => {
      setPersisted((prev) => {
        const cur = prev.readByDate[todayKey] || [];
        const exists = cur.includes(itemId);
        showToast(exists ? 'Marcação de leitura removida' : 'Marcado como lido hoje');
        return {
          ...prev,
          readByDate: {
            ...prev.readByDate,
            [todayKey]: exists ? cur.filter((x) => x !== itemId) : [...cur, itemId],
          },
        };
      });
    },
    [todayKey, showToast]
  );

  const setTheme = useCallback((theme: ThemePreference) => {
    setPersisted((prev) => ({ ...prev, theme }));
  }, []);

  const setFontSize = useCallback((fontSize: FontSizeOption) => {
    setPersisted((prev) => ({ ...prev, fontSize }));
  }, []);

  const setFontWeight = useCallback((fontWeight: FontWeightOption) => {
    setPersisted((prev) => ({ ...prev, fontWeight }));
  }, []);

  const setReminder = useCallback(
    (reminderEnabled: boolean, reminderTime: string) => {
      if (reminderEnabled && 'Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }
      setPersisted((prev) => ({ ...prev, reminderEnabled, reminderTime }));
      showToast(reminderEnabled ? `Lembrete diário definido para ${reminderTime}` : 'Lembrete diário desativado');
    },
    [showToast]
  );

  // Fase 4c: fallback clássico quando `navigator.clipboard.writeText`
  // falha (contexto não seguro, PWA). Só mostra "Não foi possível copiar
  // automaticamente" se ambos os métodos falharem; o rótulo de sucesso
  // não muda.
  const copyText = useCallback(
    async (text: string, label = 'Texto copiado para a área de transferência') => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
        return;
      } catch {
        // cai para o fallback com textarea
      }
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '0';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) {
          showToast(label);
          return;
        }
      } catch {
        // cai para a mensagem de falha
      }
      showToast('Não foi possível copiar automaticamente');
    },
    [showToast]
  );

  const shareText = useCallback(
    async (title: string, text: string) => {
      const formatted = `${title}\n\n${text}\n\n— Ofício Diário Reformado`;
      if (navigator.share) {
        try {
          await navigator.share({ title, text: formatted });
          return;
        } catch {
          // user cancelled or unsupported in iframe -> fallback to clipboard
        }
      }
      await copyText(formatted, 'Texto formatado copiado para compartilhar');
    },
    [copyText]
  );

  const value: AppContextValue = {
    activeTab,
    setActiveTab,
    maisSection,
    setMaisSection,
    activeOfficeId,
    openOffice,
    closeOffice,
    readingMode,
    setReadingMode,
    selectedPsalm,
    setSelectedPsalm,
    selectedPrayerId,
    setSelectedPrayerId,
    confessionalDocTarget,
    setConfessionalDocTarget,
    searchOpen,
    setSearchOpen,
    reflexaoDoDiaOpen,
    setReflexaoDoDiaOpen,
    liturgicalToday,
    theme: persisted.theme,
    isDarkActive,
    setTheme,
    fontSize: persisted.fontSize,
    setFontSize,
    fontWeight: persisted.fontWeight,
    setFontWeight,
    favoritePrayers: persisted.favoritePrayers,
    favoriteOffices: persisted.favoriteOffices,
    favoritePsalms: persisted.favoritePsalms,
    toggleFavoritePrayer,
    toggleFavoriteOffice,
    toggleFavoritePsalm,
    isReadToday,
    toggleReadToday,
    todayReadItems,
    reminderEnabled: persisted.reminderEnabled,
    reminderTime: persisted.reminderTime,
    setReminder,
    toast,
    showToast,
    copyText,
    shareText,
    bibleDataset,
    bibleLoading,
    bibleError,
    activeBibleReference,
    openBibleReference,
    closeBibleReference,
    account,
    firebaseConfigured: FIREBASE_CONFIGURED,
    signInWithGoogle,
    signOut,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
