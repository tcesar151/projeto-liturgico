// Produtividade & Oração — sincronização com o Firestore (Fase 5c).
//
// O app continua offline-first: os dados vivem no localStorage
// (chave odr_produtividade_v1) e funcionam 100% sem login e sem
// internet. Quando o usuário está logado com Google, os dados também
// são sincronizados no Firestore, no documento
//   usuarios/{uid}/produtividade/atual
// o mesmo padrão já usado para "Já li hoje" e favoritos
// (usuarios/{uid}/progresso/atual, ver AppStateContext).
//
// Cada usuário só lê/escreve o seu próprio documento (ver as regras
// do Firestore no corpo da PR da Fase 5c). Nada de um usuário é
// exposto a outro.
//
// REGRA DE MERGE (primeira sincronização após o login, e sempre que
// local e nuvem divergirem):
// - Cada secção (planejamento, hábitos, oração, resolução,
//   evangelização) tem o seu próprio carimbo de data/hora
//   (sectionUpdatedAt, em milissegundos), guardado no localStorage
//   (odr_produtividade_meta_v1) e na nuvem.
// - Em conflito direto numa secção, vence o lado com o carimbo mais
//   recente; a outra secção do mesmo lado não é tocada.
// - Sem carimbo em nenhum dos lados (dados antigos, de antes da
//   Fase 5c): para campos de texto, vence o lado não vazio; para
//   listas (hábitos, pessoas, evangelização, resoluções anteriores),
//   faz-se a união por id — nada se perde dos dois lados. Nas
//   listas, quando o mesmo hábito existe nos dois lados, o estado
//   "feito" é a união (basta um lado marcado para contar como feito).
// - Dados locais antigos sem carimbo recebem o carimbo da hora da
//   migração (primeira abertura após a atualização), para não serem
//   apagados por uma nuvem vazia ou mais antiga.
// - Apagar um item num aparelho só se propaga quando a secção desse
//   aparelho tem carimbo mais recente que a do outro; numa união sem
//   carimbos, um item apagado de um lado pode reaparecer se ainda
//   existir do outro lado. É o preço de nunca apagar dados sem
//   certeza — e está documentado no corpo da PR.

import { doc, getDoc, setDoc, type Firestore } from 'firebase/firestore';

export const PRODUTIVIDADE_STORAGE_KEY = 'odr_produtividade_v1';
export const PRODUTIVIDADE_META_STORAGE_KEY = 'odr_produtividade_meta_v1';

/** Secções independentes para o merge por carimbo de data/hora. */
export type ProdutividadeSectionKey =
  | 'planejamento'
  | 'habitos'
  | 'oracao'
  | 'resolucao'
  | 'evangelizacao';

export const PRODUTIVIDADE_SECTIONS: ProdutividadeSectionKey[] = [
  'planejamento',
  'habitos',
  'oracao',
  'resolucao',
  'evangelizacao',
];

export interface PrayerPerson {
  id: string;
  nome: string;
  motivo: string;
  oradoHoje: boolean;
}

export interface EvangelizacaoEntry {
  id: string;
  quem: string;
  situacao: string;
  literaturas: string;
  motivosOracao: string;
  acoes: string;
}

export interface ProdutividadeState {
  prioridadesSemana: string;
  leiturasSemana: string;
  /** Fase 5b: gastos essenciais da semana (Planner). */
  gastosEssenciaisSemana: string;
  habitos: { id: string; label: string; feito: boolean }[];
  pessoasOracao: PrayerPerson[];
  resolucaoHoje: string;
  resolucoesAnteriores: string[];
  evangelizacao: EvangelizacaoEntry[];
}

export const DEFAULT_HABITOS = [
  { id: 'oficio', label: 'Ofício Diário (manhã)', feito: false },
  { id: 'leitura', label: 'Leitura bíblica do dia', feito: false },
  { id: 'oracao-outros', label: 'Oração pelos outros', feito: false },
  { id: 'resolucao', label: 'Resolução espiritual do dia', feito: false },
];

export const DEFAULT_PRODUTIVIDADE_STATE: ProdutividadeState = {
  prioridadesSemana: '',
  leiturasSemana: '',
  gastosEssenciaisSemana: '',
  habitos: DEFAULT_HABITOS,
  pessoasOracao: [],
  resolucaoHoje: '',
  resolucoesAnteriores: [],
  evangelizacao: [],
};

/** A que secção pertence cada campo (para carimbar só a secção editada). */
export const FIELD_SECTION: Record<keyof ProdutividadeState, ProdutividadeSectionKey> = {
  prioridadesSemana: 'planejamento',
  leiturasSemana: 'planejamento',
  gastosEssenciaisSemana: 'planejamento',
  habitos: 'habitos',
  pessoasOracao: 'oracao',
  resolucaoHoje: 'resolucao',
  resolucoesAnteriores: 'resolucao',
  evangelizacao: 'evangelizacao',
};

export interface ProdutividadeMeta {
  /** Carimbo (ms desde epoch) da última edição local de cada secção. */
  sectionUpdatedAt: Partial<Record<ProdutividadeSectionKey, number>>;
  /** Última sincronização com a nuvem bem-sucedida (ms), ou null. */
  lastSyncedAt: number | null;
}

export const EMPTY_PRODUTIVIDADE_META: ProdutividadeMeta = {
  sectionUpdatedAt: {},
  lastSyncedAt: null,
};

/** Documento guardado no Firestore (usuarios/{uid}/produtividade/atual). */
export interface ProdutividadeCloudDoc extends ProdutividadeState {
  sectionUpdatedAt: Partial<Record<ProdutividadeSectionKey, number>>;
  updatedAt: string;
}

/** Estado da sincronização, para o indicador discreto na tela. */
export type ProdutividadeSyncStatus =
  | 'local' // sem login (ou sem Firebase): só neste aparelho
  | 'carregando' // a buscar a nuvem após o login
  | 'sincronizando' // a enviar alterações locais
  | 'sincronizado' // logado e em dia com a nuvem
  | 'offline' // logado, mas sem ligação/permissão: salvo só localmente
  | 'erro'; // logado, mas a sincronização falhou

// ---------------------------------------------------------------------------
// Armazenamento local
// ---------------------------------------------------------------------------

export function loadLocalProdutividade(): ProdutividadeState {
  try {
    const raw = localStorage.getItem(PRODUTIVIDADE_STORAGE_KEY);
    if (!raw) return DEFAULT_PRODUTIVIDADE_STATE;
    const parsed = JSON.parse(raw) as Partial<ProdutividadeState>;
    return {
      ...DEFAULT_PRODUTIVIDADE_STATE,
      ...parsed,
      habitos: parsed.habitos || DEFAULT_HABITOS,
    };
  } catch {
    return DEFAULT_PRODUTIVIDADE_STATE;
  }
}

export function saveLocalProdutividade(state: ProdutividadeState): void {
  try {
    localStorage.setItem(PRODUTIVIDADE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function loadLocalProdutividadeMeta(): ProdutividadeMeta {
  try {
    const raw = localStorage.getItem(PRODUTIVIDADE_META_STORAGE_KEY);
    if (!raw) return EMPTY_PRODUTIVIDADE_META;
    const parsed = JSON.parse(raw) as Partial<ProdutividadeMeta>;
    return {
      sectionUpdatedAt: parsed.sectionUpdatedAt || {},
      lastSyncedAt: parsed.lastSyncedAt ?? null,
    };
  } catch {
    return EMPTY_PRODUTIVIDADE_META;
  }
}

export function saveLocalProdutividadeMeta(meta: ProdutividadeMeta): void {
  try {
    localStorage.setItem(PRODUTIVIDADE_META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // ignore
  }
}

/** Verdadeiro quando a secção tem algum conteúdo diferente do padrão. */
export function sectionHasContent(
  state: ProdutividadeState,
  section: ProdutividadeSectionKey
): boolean {
  switch (section) {
    case 'planejamento':
      return Boolean(
        state.prioridadesSemana.trim() ||
          state.leiturasSemana.trim() ||
          state.gastosEssenciaisSemana.trim()
      );
    case 'habitos':
      return (
        state.habitos.some((h) => h.feito) ||
        state.habitos.some((h) => h.id.startsWith('custom-'))
      );
    case 'oracao':
      return state.pessoasOracao.length > 0;
    case 'resolucao':
      return Boolean(state.resolucaoHoje.trim()) || state.resolucoesAnteriores.length > 0;
    case 'evangelizacao':
      return state.evangelizacao.length > 0;
  }
}

/**
 * Migração de dados antigos (anteriores à Fase 5c, sem carimbos):
 * as secções com conteúdo recebem o carimbo da hora atual, para que
 * a primeira sincronização não as trate como mais antigas que a nuvem.
 * Devolve null quando não há nada a migrar.
 */
export function migrateLegacyProdutividadeMeta(
  state: ProdutividadeState,
  meta: ProdutividadeMeta
): ProdutividadeMeta | null {
  if (Object.keys(meta.sectionUpdatedAt).length > 0) return null;
  const now = Date.now();
  const sectionUpdatedAt: Partial<Record<ProdutividadeSectionKey, number>> = {};
  let changed = false;
  for (const section of PRODUTIVIDADE_SECTIONS) {
    if (sectionHasContent(state, section)) {
      sectionUpdatedAt[section] = now;
      changed = true;
    }
  }
  if (!changed) return null;
  return { ...meta, sectionUpdatedAt };
}

// ---------------------------------------------------------------------------
// Merge local x nuvem (função pura — testável sem Firebase nem browser)
// ---------------------------------------------------------------------------

function isEmptyText(value: string): boolean {
  return value.trim() === '';
}

function unionById<T extends { id: string }>(local: T[], cloud: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of [...local, ...cloud]) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    out.push(item);
  }
  return out;
}

function mergeHabitos(
  local: ProdutividadeState['habitos'],
  cloud: ProdutividadeState['habitos']
): ProdutividadeState['habitos'] {
  const byId = new Map<string, { id: string; label: string; feito: boolean }>();
  for (const h of [...cloud, ...local]) {
    const prev = byId.get(h.id);
    if (!prev) {
      byId.set(h.id, { ...h });
    } else {
      // Mesmo hábito nos dois lados: o rótulo local vence (pode ter
      // sido editado) e basta um lado marcado para contar como feito.
      byId.set(h.id, { ...prev, label: h.label || prev.label, feito: prev.feito || h.feito });
    }
  }
  // Mantém a ordem local primeiro (hábitos padrão + criados), e os
  // hábitos que só existem na nuvem entram no fim.
  const ordered: { id: string; label: string; feito: boolean }[] = [];
  for (const h of local) {
    const merged = byId.get(h.id);
    if (merged) ordered.push(merged);
  }
  for (const h of cloud) {
    if (!local.some((x) => x.id === h.id)) {
      const merged = byId.get(h.id);
      if (merged) ordered.push(merged);
    }
  }
  return ordered;
}

function pickSectionFields(
  section: ProdutividadeSectionKey,
  source: ProdutividadeState
): Partial<ProdutividadeState> {
  switch (section) {
    case 'planejamento':
      return {
        prioridadesSemana: source.prioridadesSemana,
        leiturasSemana: source.leiturasSemana,
        gastosEssenciaisSemana: source.gastosEssenciaisSemana,
      };
    case 'habitos':
      return { habitos: source.habitos };
    case 'oracao':
      return { pessoasOracao: source.pessoasOracao };
    case 'resolucao':
      return {
        resolucaoHoje: source.resolucaoHoje,
        resolucoesAnteriores: source.resolucoesAnteriores,
      };
    case 'evangelizacao':
      return { evangelizacao: source.evangelizacao };
  }
}

/** União sem carimbos (legado): mistura os dois lados sem perder nada. */
function mergeSectionWithoutTimestamps(
  section: ProdutividadeSectionKey,
  local: ProdutividadeState,
  cloud: ProdutividadeState
): Partial<ProdutividadeState> {
  switch (section) {
    case 'planejamento': {
      const pick = (l: string, c: string) =>
        isEmptyText(l) && !isEmptyText(c) ? c : l;
      return {
        prioridadesSemana: pick(local.prioridadesSemana, cloud.prioridadesSemana),
        leiturasSemana: pick(local.leiturasSemana, cloud.leiturasSemana),
        gastosEssenciaisSemana: pick(
          local.gastosEssenciaisSemana,
          cloud.gastosEssenciaisSemana
        ),
      };
    }
    case 'habitos':
      return { habitos: mergeHabitos(local.habitos, cloud.habitos) };
    case 'oracao':
      return { pessoasOracao: unionById(local.pessoasOracao, cloud.pessoasOracao) };
    case 'resolucao':
      return {
        resolucaoHoje: isEmptyText(local.resolucaoHoje)
          ? cloud.resolucaoHoje
          : local.resolucaoHoje,
        resolucoesAnteriores: Array.from(
          new Set([...local.resolucoesAnteriores, ...cloud.resolucoesAnteriores])
        ).slice(0, 30),
      };
    case 'evangelizacao':
      return { evangelizacao: unionById(local.evangelizacao, cloud.evangelizacao) };
  }
}

export function mergeProdutividade(
  local: ProdutividadeState,
  localMeta: ProdutividadeMeta,
  cloud: ProdutividadeCloudDoc
): { state: ProdutividadeState; meta: ProdutividadeMeta } {
  const merged: ProdutividadeState = { ...local };
  const sectionUpdatedAt: Partial<Record<ProdutividadeSectionKey, number>> = {
    ...localMeta.sectionUpdatedAt,
  };
  const now = Date.now();

  for (const section of PRODUTIVIDADE_SECTIONS) {
    const localTs = localMeta.sectionUpdatedAt[section] ?? 0;
    const cloudTs = cloud.sectionUpdatedAt?.[section] ?? 0;
    if (cloudTs > localTs) {
      // Nuvem mais recente: a secção da nuvem vence por inteiro.
      Object.assign(merged, pickSectionFields(section, cloud));
      sectionUpdatedAt[section] = cloudTs;
    } else if (localTs > cloudTs) {
      // Local mais recente: fica o local; nada a fazer.
      sectionUpdatedAt[section] = localTs;
    } else {
      // Empate (ou sem carimbo em nenhum dos lados): mistura os dois
      // lados sem apagar nada e carimba o resultado com a hora do merge,
      // para que a próxima sincronização leve o resultado aos dois lados.
      const mixed = mergeSectionWithoutTimestamps(section, local, cloud);
      const before = JSON.stringify(pickSectionFields(section, merged));
      Object.assign(merged, mixed);
      const after = JSON.stringify(pickSectionFields(section, merged));
      sectionUpdatedAt[section] =
        before === after ? Math.max(localTs, cloudTs) || 0 : now;
      if (sectionUpdatedAt[section] === 0) delete sectionUpdatedAt[section];
    }
  }

  return {
    state: merged,
    meta: { ...localMeta, sectionUpdatedAt },
  };
}

// ---------------------------------------------------------------------------
// Firestore (recebe o db pronto; nunca inventa configuração)
// ---------------------------------------------------------------------------

export function produtividadeDocRef(db: Firestore, uid: string) {
  return doc(db, 'usuarios', uid, 'produtividade', 'atual');
}

export async function fetchCloudProdutividade(
  db: Firestore,
  uid: string
): Promise<ProdutividadeCloudDoc | null> {
  const snap = await getDoc(produtividadeDocRef(db, uid));
  if (!snap.exists()) return null;
  const data = snap.data() as Partial<ProdutividadeCloudDoc>;
  return {
    ...DEFAULT_PRODUTIVIDADE_STATE,
    ...data,
    habitos: data.habitos || DEFAULT_HABITOS,
    sectionUpdatedAt: data.sectionUpdatedAt || {},
    updatedAt: data.updatedAt || '',
  };
}

export async function uploadCloudProdutividade(
  db: Firestore,
  uid: string,
  state: ProdutividadeState,
  meta: ProdutividadeMeta
): Promise<void> {
  await setDoc(
    produtividadeDocRef(db, uid),
    {
      prioridadesSemana: state.prioridadesSemana,
      leiturasSemana: state.leiturasSemana,
      gastosEssenciaisSemana: state.gastosEssenciaisSemana,
      habitos: state.habitos,
      pessoasOracao: state.pessoasOracao,
      resolucaoHoje: state.resolucaoHoje,
      resolucoesAnteriores: state.resolucoesAnteriores,
      evangelizacao: state.evangelizacao,
      sectionUpdatedAt: meta.sectionUpdatedAt,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}

// ---------------------------------------------------------------------------
// Fase 20 — marcação automática de hábito ao concluir o modo Scroll
// ---------------------------------------------------------------------------

function normalizeHabitLabel(label: string): string {
  return label
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}


/**
 * Grava no aparelho a marcação de um hábito como feito, carimbando a
 * secção de hábitos com a hora atual — o mesmo caminho de qualquer
 * edição manual na Produtividade, por isso a sincronização existente
 * leva a marca à nuvem na próxima abertura da Produtividade (o merge
 * por carimbo faz o local mais recente vencer). Devolve o rótulo do
 * hábito marcado, ou null quando nada foi marcado.
 */
function marcarHabitoLocal(
  predicate: (h: { id: string; label: string; feito: boolean }) => boolean,
  createIfMissing?: { id: string; label: string }
): string | null {
  const state = loadLocalProdutividade();
  const meta = loadLocalProdutividadeMeta();
  const found = state.habitos.find(predicate);

  if (found) {
    if (found.feito) return found.label;
    saveLocalProdutividade({
      ...state,
      habitos: state.habitos.map((h) => (h.id === found.id ? { ...h, feito: true } : h)),
    });
    saveLocalProdutividadeMeta({
      ...meta,
      sectionUpdatedAt: { ...meta.sectionUpdatedAt, habitos: Date.now() },
    });
    return found.label;
  }

  if (!createIfMissing) return null;
  saveLocalProdutividade({
    ...state,
    habitos: [...state.habitos, { ...createIfMissing, feito: true }],
  });
  saveLocalProdutividadeMeta({
    ...meta,
    sectionUpdatedAt: { ...meta.sectionUpdatedAt, habitos: Date.now() },
  });
  return createIfMissing.label;
}

/**
 * Ao concluir um ofício no modo Scroll, marca o hábito do ofício
 * daquele turno (manhã ou noite). Se o hábito do turno não existir
 * (ex.: o da noite, que não vem na lista padrão), ele é criado já
 * marcado, para a conclusão nunca ficar sem registro.
 */
export function marcarHabitoDoOficioScroll(turno: 'manha' | 'noite'): string | null {
  if (turno === 'noite') {
    return marcarHabitoLocal(
      (h) => {
        const label = normalizeHabitLabel(h.label);
        return (
          h.id === 'oficio-noite' ||
          ((label.includes('oficio') || label.includes('devocional')) && label.includes('noite'))
        );
      },
      { id: 'oficio-noite', label: 'Ofício Diário (noite)' }
    );
  }
  return marcarHabitoLocal(
    (h) => {
      const label = normalizeHabitLabel(h.label);
      return (
        h.id === 'oficio' ||
        ((label.includes('oficio') || label.includes('devocional')) &&
          (label.includes('manha') || !label.includes('noite')))
      );
    },
    { id: 'oficio', label: 'Ofício Diário (manhã)' }
  );
}

/**
 * Ao concluir a reflexão do dia no modo Scroll, marca o hábito de
 * reflexão/leitura se ele existir (o padrão é "Leitura bíblica do
 * dia"). Não cria hábito novo: sem hábito correspondente, nada muda.
 */
export function marcarHabitoDaReflexaoScroll(): string | null {
  return marcarHabitoLocal((h) => {
    const label = normalizeHabitLabel(h.label);
    return h.id === 'leitura' || label.includes('reflexao') || label.includes('leitura');
  });
}

/** Assinatura do conteúdo sincronizável — evita reenvios idênticos. */
export function produtividadeSyncSignature(
  state: ProdutividadeState,
  meta: ProdutividadeMeta
): string {
  return JSON.stringify({ state, sectionUpdatedAt: meta.sectionUpdatedAt });
}
