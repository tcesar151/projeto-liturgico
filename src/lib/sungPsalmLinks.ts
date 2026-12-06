import {
  SUNG_PSALM_119_STANZAS,
  SUNG_PSALM_BY_ID,
  SUNG_PSALM_BY_NUMBER,
  SungPsalm,
} from '../data/psalms';
import { SeasonId } from '../data/types';
import { extractPsalmNumbersFromReferences, parseBibleReferences } from './bibleParser';
import { getDailyLectionaryBundle, getLectionarySubDays } from './lectionaryDetails';
import { getLiturgicalInfo, LiturgicalDayInfo } from './liturgicalCalendar';

export type SungPsalmSeasonBucket =
  | SeasonId
  | 'semana_santa'
  | 'ramos'
  | 'ascensao'
  | 'pentecostes'
  | 'trindade'
  | 'cristo_rei';

export interface ResolvedSungPsalm {
  psalm: SungPsalm;
  substituteNote?: string;
}

/**
 * Piscinas de rotação diária por estação litúrgica (somente salmos presentes na playlist).
 */
const SEASONAL_SUNG_POOLS: Record<SungPsalmSeasonBucket, string[]> = {
  advento: ['sl-126', 'sl-122', 'sl-146', 'sl-24', 'sl-137', 'sl-85'],
  natal: ['sl-96', 'sl-98', 'sl-148', 'sl-8', 'sl-113', 'sl-128'],
  epifania: ['sl-139', 'sl-36', 'sl-27', 'sl-19', 'sl-15', 'sl-40', 'sl-131', 'sl-103', 'sl-99', 'sl-2'],
  quaresma: ['sl-51', 'sl-119.9-16', 'sl-32', 'sl-91', 'sl-121', 'sl-63', 'sl-27', 'sl-19', 'sl-23', 'sl-126', 'sl-42', 'sl-142'],
  ramos: ['sl-24', 'sl-31', 'sl-47'],
  semana_santa: ['sl-36', 'sl-31', 'sl-142', 'sl-16', 'sl-46', 'sl-51'],
  pascoa: ['sl-16', 'sl-133', 'sl-150', 'sl-4', 'sl-23', 'sl-31', 'sl-148', 'sl-98', 'sl-1', 'sl-33', 'sl-46', 'sl-47', 'sl-93'],
  ascensao: ['sl-47', 'sl-93', 'sl-24', 'sl-21', 'sl-8', 'sl-15', 'sl-108'],
  pentecostes: ['sl-104', 'sl-51', 'sl-139', 'sl-133', 'sl-117', 'sl-87', 'sl-8'],
  trindade: ['sl-8', 'sl-104', 'sl-148', 'sl-33', 'sl-150'],
  cristo_rei: ['sl-100', 'sl-93', 'sl-46', 'sl-122', 'sl-2', 'sl-24', 'sl-47', 'sl-96', 'sl-98', 'sl-99', 'sl-21', 'sl-149'],
  comum: [
    'sl-1', 'sl-19', 'sl-119.9-16', 'sl-8', 'sl-104', 'sl-33',
    'sl-23', 'sl-27', 'sl-46', 'sl-91', 'sl-121', 'sl-131', 'sl-11', 'sl-16', 'sl-61',
    'sl-32', 'sl-51', 'sl-100', 'sl-103', 'sl-113', 'sl-117', 'sl-135', 'sl-146', 'sl-148', 'sl-149', 'sl-150',
    'sl-93', 'sl-94', 'sl-96', 'sl-98', 'sl-99', 'sl-10',
    'sl-122', 'sl-128', 'sl-133', 'sl-134', 'sl-87',
    'sl-42', 'sl-43', 'sl-137', 'sl-142',
  ],
};

/**
 * Piscinas dos Ofícios segundo os Livros de Oração Comum (LOCs) — apenas salmos na playlist.
 * - Manhã: Sl 8, 19, 63, 90, 100, 104, 122, 146, 148, 150, 27, 33 (Sl 95 ausente na playlist)
 * - Meio-dia: Sl 1, 15, 23, 27, Sl 119 (estrofes 9-16, 17-24, 41-48, 81-88 em ordem), 121, 131, 133
 * - Noite: Sl 4, 23, 31, 42, 91, 121, 134, 139 (Asas da alva)
 */
export const LOC_MORNING_POOL = [
  'sl-8',
  'sl-19',
  'sl-63',
  'sl-90',
  'sl-100',
  'sl-104',
  'sl-122',
  'sl-146',
  'sl-148',
  'sl-150',
  'sl-27',
  'sl-33',
];

export const LOC_MIDDAY_POOL = [
  'sl-1',
  'sl-119.9-16',
  'sl-15',
  'sl-119.17-24',
  'sl-23',
  'sl-119.41-48',
  'sl-27',
  'sl-119.81-88',
  'sl-121',
  'sl-131',
  'sl-133',
];

export const LOC_EVENING_POOL = [
  'sl-4',
  'sl-23',
  'sl-31',
  'sl-42',
  'sl-91',
  'sl-121',
  'sl-134',
  'sl-139',
];

const FEAST_SEASONAL_IDS = new Set([
  'natal-vespera',
  'natal-dia',
  'natal-circuncisao',
  'epifania-dia',
  'epifania-apresentacao',
  'quaresma-cinzas',
  'quaresma-anunciacao',
  'pascoa-segunda-santa',
  'pascoa-terca-santa',
  'pascoa-quarta-santa',
  'pascoa-quinta-santa',
  'pascoa-sexta-santa',
  'pascoa-ascensao',
  'comum-visitacao',
  'comum-transfiguracao',
  'comum-redencao',
  'comum-herois-fe',
  'comum-proprio-1nov',
]);

export function resolveSungPsalmSeasonBucket(
  season: SeasonId,
  contextId?: string
): SungPsalmSeasonBucket {
  if (contextId) {
    if (contextId === 'pascoa-ramos') return 'ramos';
    if (/^pascoa-(segunda|terca|quarta|quinta|sexta)-santa$/.test(contextId)) {
      return 'semana_santa';
    }
    if (contextId === 'pascoa-ascensao') return 'ascensao';
    if (contextId === 'pascoa-pentecostes') return 'pentecostes';
    if (contextId === 'pascoa-trindade') return 'trindade';
    if (contextId === 'comum-proprio-29') return 'cristo_rei';
  }
  return season;
}

function toDayNumber(date: Date): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * Resolve um número/estrofe de Salmo específico a partir de texto de referência bíblica.
 * Para o Salmo 119, só retorna se a referência corresponder a uma das 4 estrofes da playlist
 * (9-16, 17-24, 41-48, 81-88 — ou plano 1-88).
 */
export function resolveSungPsalm119FromText(referenceText: string): SungPsalm | null {
  if (!referenceText) return null;
  const normalized = referenceText.replace(/[–—]/g, '-');

  const stanzaChecks: { regex: RegExp; id: string }[] = [
    { regex: /119\s*[:.(]\s*(?:v\.?\s*)?9\s*-\s*16\b/i, id: 'sl-119.9-16' },
    { regex: /119\s*[:.(]\s*(?:v\.?\s*)?17\s*-\s*24\b/i, id: 'sl-119.17-24' },
    { regex: /119\s*[:.(]\s*(?:v\.?\s*)?41\s*-\s*48\b/i, id: 'sl-119.41-48' },
    { regex: /119\s*[:.(]\s*(?:v\.?\s*)?81\s*-\s*88\b/i, id: 'sl-119.81-88' },
  ];
  for (const check of stanzaChecks) {
    if (check.regex.test(normalized)) {
      return SUNG_PSALM_BY_ID[check.id] || null;
    }
  }

  // Plano de 2 meses: "Salmo 119 (v.1-88)" abrange todas as 4 estrofes
  if (/119\s*\(\s*v\.?\s*1\s*-\s*88\s*\)/i.test(normalized)) {
    return SUNG_PSALM_119_STANZAS[0] || null;
  }

  return null;
}

export function resolveSungPsalmsFromReferenceText(
  referenceText: string,
  lectionaryContextId?: string
): ResolvedSungPsalm[] {
  if (!referenceText.trim()) return [];
  const refs = parseBibleReferences(referenceText);
  const psalmNumbers = extractPsalmNumbersFromReferences(refs);
  if (psalmNumbers.length === 0) return [];

  const resolved: ResolvedSungPsalm[] = [];
  const seenIds = new Set<string>();

  for (const num of psalmNumbers) {
    if (num === 119) {
      const s119 = resolveSungPsalm119FromText(referenceText);
      if (s119 && !seenIds.has(s119.id)) {
        seenIds.add(s119.id);
        resolved.push({ psalm: s119 });
      }
      continue;
    }

    const direct = SUNG_PSALM_BY_NUMBER[num];
    if (direct && !seenIds.has(direct.id)) {
      seenIds.add(direct.id);
      resolved.push({ psalm: direct });
      continue;
    }

    // Batismo do Senhor (Epifania 1): sem Sl 29 na playlist, usa-se Sl 2 como substituto (Mt 3.17 cita Sl 2.7)
    if (num === 29 && lectionaryContextId === 'epifania-1') {
      const sub = SUNG_PSALM_BY_NUMBER[2];
      if (sub && !seenIds.has(sub.id)) {
        seenIds.add(sub.id);
        resolved.push({
          psalm: sub,
          substituteNote: 'Substituto de Sl 29 (Mt 3.17 cita Sl 2.7)',
        });
      }
    }
  }

  return resolved;
}

/**
 * Retorna o salmo cantado do Lecionário para um domingo/celebração e ano (A/B/C),
 * ou null se o salmo daquele domingo não existir na playlist.
 */
export function getLectionarySundaySungPsalm(
  lectionaryId: string,
  yearLetter: 'A' | 'B' | 'C',
  fallbackReadingsText?: string
): ResolvedSungPsalm | null {
  if (fallbackReadingsText) {
    const fromText = resolveSungPsalmsFromReferenceText(fallbackReadingsText, lectionaryId);
    if (fromText.length > 0) return fromText[0];
  }

  const subDays = getLectionarySubDays(lectionaryId);
  const target = subDays.find((b) => b.id === lectionaryId) || subDays[0];
  if (!target) return null;

  const d = target.details;
  const yearReadings =
    yearLetter === 'A'
      ? d.anoA || d.genericReadings
      : yearLetter === 'B'
      ? d.anoB || d.genericReadings
      : d.anoC || d.genericReadings;

  if (!yearReadings) return null;
  const resolved = resolveSungPsalmsFromReferenceText(yearReadings, lectionaryId);
  return resolved[0] || null;
}

function getTodayLectionaryUsedNumbers(dayInfo: LiturgicalDayInfo): Set<number> {
  const used = new Set<number>();
  const bundle = getDailyLectionaryBundle(dayInfo);
  if (bundle?.primaryReadings) {
    const nums = extractPsalmNumbersFromReferences(parseBibleReferences(bundle.primaryReadings));
    for (const n of nums) used.add(n);
  }
  const planM = extractPsalmNumbersFromReferences(parseBibleReferences(dayInfo.psalmPlanDay.morning));
  const planE = extractPsalmNumbersFromReferences(parseBibleReferences(dayInfo.psalmPlanDay.evening));
  for (const n of [...planM, ...planE]) used.add(n);
  return used;
}

function pickSungFromPool(
  poolIds: string[],
  seed: number,
  excludePsalmNums: Set<number>,
  avoidPrevId?: string
): SungPsalm {
  const n = poolIds.length;
  const baseIdx = ((seed % n) + n) % n;

  for (let step = 0; step < n; step++) {
    const id = poolIds[(baseIdx + step) % n];
    const item = SUNG_PSALM_BY_ID[id];
    if (item && !excludePsalmNums.has(item.psalm) && item.id !== avoidPrevId) {
      return item;
    }
  }
  for (let step = 0; step < n; step++) {
    const id = poolIds[(baseIdx + step) % n];
    const item = SUNG_PSALM_BY_ID[id];
    if (item && !excludePsalmNums.has(item.psalm)) {
      return item;
    }
  }
  for (let step = 0; step < n; step++) {
    const id = poolIds[(baseIdx + step) % n];
    const item = SUNG_PSALM_BY_ID[id];
    if (item && item.id !== avoidPrevId) {
      return item;
    }
  }
  return SUNG_PSALM_BY_ID[poolIds[baseIdx]] || SUNG_PSALM_BY_ID['sl-1'];
}

function computeDayBundleStep(
  dayInfo: LiturgicalDayInfo,
  prevBundle?: DailyOfficePsalmsBundle
): DailyOfficePsalmsBundle {
  const bucket = resolveSungPsalmSeasonBucket(dayInfo.season, dayInfo.seasonalOfficeId);
  const dayNum = toDayNumber(dayInfo.date);
  const lectNums = getTodayLectionaryUsedNumbers(dayInfo);

  const month = dayInfo.date.getMonth() + 1;
  const dom = dayInfo.date.getDate();

  let hoje: ResolvedSungPsalm | null;
  if (month === 10 && dom === 31) {
    hoje = { psalm: SUNG_PSALM_BY_NUMBER[46] };
  } else if (month === 11 && dom === 1) {
    const num = dayInfo.liturgicalYear === 'A' ? 34 : dayInfo.liturgicalYear === 'B' ? 24 : 149;
    hoje = { psalm: SUNG_PSALM_BY_NUMBER[num] };
  } else if (
    dayInfo.weekdayId === 'domingo' ||
    FEAST_SEASONAL_IDS.has(dayInfo.seasonalOfficeId)
  ) {
    hoje = getLectionarySundaySungPsalm(dayInfo.lectionaryId, dayInfo.liturgicalYear);
  } else {
    const pool = SEASONAL_SUNG_POOLS[bucket] || SEASONAL_SUNG_POOLS.comum;
    const prevHojeId = prevBundle?.hoje?.psalm.id;
    hoje = { psalm: pickSungFromPool(pool, dayNum, lectNums, prevHojeId) };
  }

  const used = new Set<number>(lectNums);
  if (hoje) used.add(hoje.psalm.psalm);

  const manha = pickSungFromPool(LOC_MORNING_POOL, dayNum, used, prevBundle?.manha.id);
  used.add(manha.psalm);

  const meioDia = pickSungFromPool(LOC_MIDDAY_POOL, dayNum, used, prevBundle?.meioDia.id);
  used.add(meioDia.psalm);

  const noite = pickSungFromPool(LOC_EVENING_POOL, dayNum, used, prevBundle?.noite.id);

  return { bucket, hoje, manha, meioDia, noite };
}

export interface DailyOfficePsalmsBundle {
  bucket: SungPsalmSeasonBucket;
  hoje: ResolvedSungPsalm | null;
  manha: SungPsalm;
  meioDia: SungPsalm;
  noite: SungPsalm;
}

const DAILY_BUNDLE_CACHE = new Map<string, DailyOfficePsalmsBundle>();

export function getDailySungPsalmBundle(dayInfo: LiturgicalDayInfo): DailyOfficePsalmsBundle {
  const cached = DAILY_BUNDLE_CACHE.get(dayInfo.isoDate);
  if (cached) return cached;

  // Aquecimento determinístico de 7 dias anteriores para garantir zero repetição consecutiva
  let prev: DailyOfficePsalmsBundle | undefined;
  for (let offset = 7; offset >= 1; offset--) {
    const dt = new Date(
      dayInfo.date.getFullYear(),
      dayInfo.date.getMonth(),
      dayInfo.date.getDate() - offset,
      12,
      0,
      0
    );
    const info = getLiturgicalInfo(dt);
    const existing = DAILY_BUNDLE_CACHE.get(info.isoDate);
    if (existing) {
      prev = existing;
    } else {
      const stepBundle = computeDayBundleStep(info, prev);
      DAILY_BUNDLE_CACHE.set(info.isoDate, stepBundle);
      prev = stepBundle;
    }
  }

  const current = computeDayBundleStep(dayInfo, prev);
  DAILY_BUNDLE_CACHE.set(dayInfo.isoDate, current);
  return current;
}

export function getSungPsalmForOffice(
  officeId: string,
  officeGroup: 'diario' | 'semana' | 'estacao' | 'familia',
  officeSeason: SeasonId | undefined,
  dayInfo: LiturgicalDayInfo,
  activeTimeOfDay: 'manha' | 'meio-dia' | 'noite'
): SungPsalm | null {
  const bundle = getDailySungPsalmBundle(dayInfo);
  const dayNum = toDayNumber(dayInfo.date);

  if (officeId === 'oficio-manha-completo') return bundle.manha;
  if (officeId === 'oficio-meio-dia') return bundle.meioDia;
  if (officeId === 'oficio-noite-completo') return bundle.noite;

  const usedToday = new Set<number>([
    bundle.manha.psalm,
    bundle.meioDia.psalm,
    bundle.noite.psalm,
  ]);
  if (bundle.hoje) usedToday.add(bundle.hoje.psalm.psalm);

  if (officeGroup === 'estacao') {
    const targetSeason = officeSeason || dayInfo.season;
    const officeBucket = resolveSungPsalmSeasonBucket(targetSeason, officeId);
    const pool = SEASONAL_SUNG_POOLS[officeBucket] || SEASONAL_SUNG_POOLS.comum;
    const offset = hashString(officeId) % Math.max(1, pool.length);
    const prevCandidate = pickSungFromPool(pool, dayNum - 1 + offset, usedToday);
    return pickSungFromPool(pool, dayNum + offset, usedToday, prevCandidate.id);
  }

  if (officeId === 'oficio-manha-curto' || /^semana-.*-matutino$/.test(officeId)) {
    const offset = 1 + (hashString(officeId) % Math.max(1, LOC_MORNING_POOL.length - 1));
    const prevCandidate = pickSungFromPool(LOC_MORNING_POOL, dayNum - 1 + offset, usedToday);
    return pickSungFromPool(LOC_MORNING_POOL, dayNum + offset, usedToday, prevCandidate.id);
  }

  if (officeId === 'oficio-noite-curto' || /^semana-.*-vespertino$/.test(officeId)) {
    const offset = 1 + (hashString(officeId) % Math.max(1, LOC_EVENING_POOL.length - 1));
    const prevCandidate = pickSungFromPool(LOC_EVENING_POOL, dayNum - 1 + offset, usedToday);
    return pickSungFromPool(LOC_EVENING_POOL, dayNum + offset, usedToday, prevCandidate.id);
  }

  // Ofício familiar / pequenos grupos: combina estação ativa + momento do dia, sem colisão com Hoje/Diários
  const timePool =
    activeTimeOfDay === 'noite'
      ? LOC_EVENING_POOL
      : activeTimeOfDay === 'meio-dia'
      ? LOC_MIDDAY_POOL
      : LOC_MORNING_POOL;
  const seasonPool = SEASONAL_SUNG_POOLS[bundle.bucket] || [];
  const merged = Array.from(new Set([...seasonPool, ...timePool]));
  const offset = hashString(officeId) % Math.max(1, merged.length);
  const prevCandidate = pickSungFromPool(merged, dayNum - 1 + offset, usedToday);
  return pickSungFromPool(merged, dayNum + offset, usedToday, prevCandidate.id);
}

/**
 * Sugere Salmos cantados presentes no conteúdo de um Guia Devocional Temático.
 * Não altera leituras nem ordem; apenas devolve os Salmos encontrados na playlist.
 */
export function getThematicGuideSuggestedPsalms(content: string): SungPsalm[] {
  return resolveSungPsalmsFromReferenceText(content).map((r) => r.psalm);
}

/**
 * Sugere Salmo cantado para um momento específico de um Modelo de Liturgia
 * quando o momento cita um Salmo ou solicita um cântico/salmo para o momento.
 */
const SKIP_LITURGY_MODEL_IDS = new Set([
  'orientacoes-gerais',
  'referencias-biblicas',
  'leituras-enfermos',
  'ceia-44',
]);

export function getLiturgyMomentSuggestedPsalm(
  liturgyId: string,
  sectionTitle: string,
  sectionContent: string,
  sectionIndex: number
): SungPsalm | null {
  if (SKIP_LITURGY_MODEL_IDS.has(liturgyId)) return null;
  if (!sectionContent.trim()) return null;

  const titleNorm = sectionTitle.toLowerCase();
  const bodyNorm = sectionContent.toLowerCase();

  // Ignorar blocos puramente administrativos ou silenciosos
  if (
    /^(?:avisos|anúncios|oração silenciosa|amém tríplice|divisão de classes|nota teológica|observação|dicas gerais|notas rápidas)/i.test(
      titleNorm
    )
  ) {
    return null;
  }

  // 1. Se a seção cita explicitamente Salmo(s) que estão na playlist, usa o primeiro confirmado
  const cited = resolveSungPsalmsFromReferenceText(`${sectionTitle}\n${sectionContent}`);
  if (cited.length > 0) {
    return cited[0].psalm;
  }

  // 2. Se a seção pede expressamente um salmo ("canta-se um salmo", "salmo ou hino", título com "salmo")
  const callsForPsalm = /salm/i.test(titleNorm) || /\bsalmo\b/i.test(bodyNorm);
  if (!callsForPsalm) {
    return null;
  }

  // Escolhe salmo da playlist coerente com o momento litúrgico
  let bucketIds: string[] = ['sl-100', 'sl-96', 'sl-98', 'sl-150'];
  if (/confiss|contri|penitenc|arrepend/i.test(titleNorm + ' ' + bodyNorm)) {
    bucketIds = ['sl-51', 'sl-32'];
  } else if (/chamada|abertura|sauda|invoca|acolhida/i.test(titleNorm)) {
    bucketIds = ['sl-100', 'sl-122', 'sl-24', 'sl-96'];
  } else if (/gratid|ações de graças|ofertório|louvor|adoração/i.test(titleNorm)) {
    bucketIds = ['sl-100', 'sl-103', 'sl-148', 'sl-150', 'sl-98'];
  } else if (/consolo|fúnebre|enfermos|luto/i.test(titleNorm + ' ' + liturgyId)) {
    bucketIds = ['sl-23', 'sl-46', 'sl-121', 'sl-27'];
  } else if (/palavra|edifica|escritura|leitura/i.test(titleNorm)) {
    bucketIds = ['sl-19', 'sl-119.9-16', 'sl-1'];
  } else if (/bênção|envio|encerramento/i.test(titleNorm)) {
    bucketIds = ['sl-121', 'sl-67' in SUNG_PSALM_BY_ID ? 'sl-67' : 'sl-134', 'sl-133'];
  }

  const seed = hashString(`${liturgyId}:${sectionIndex}`);
  const id = bucketIds[seed % bucketIds.length];
  return SUNG_PSALM_BY_ID[id] || null;
}
