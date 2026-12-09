export type NovoCanticoNumber = 1 | 5 | 6 | 12 | 44 | 148 | 274;

export const NOVO_CANTICO_URLS: Record<NovoCanticoNumber, string> = {
  1: 'https://www.youtube.com/watch?v=NTnY0e46FHA&list=RDNTnY0e46FHA&start_radio=1',
  5: 'https://www.youtube.com/watch?v=TH38wHhUsDo&list=RDTH38wHhUsDo&start_radio=1',
  6: 'https://www.youtube.com/watch?v=BbAhwGGK8mM&list=RDBbAhwGGK8mM&start_radio=1',
  12: 'https://www.youtube.com/watch?v=QK4GZCrceFo&list=RDQK4GZCrceFo&start_radio=1',
  44: 'https://www.youtube.com/watch?v=5pvCWv-qL8g&list=RD5pvCWv-qL8g&start_radio=1',
  148: 'https://www.youtube.com/watch?v=BT6ZvRBALj8&list=RDBT6ZvRBALj8&start_radio=1',
  274: 'https://www.youtube.com/watch?v=3pJ4XCo69ZE&list=RD3pJ4XCo69ZE&start_radio=1',
};

export const MORNING_CHANT_URL =
  'https://www.youtube.com/watch?v=FUKb4YGfnK4&list=RDFUKb4YGfnK4&start_radio=1';

export const MIDDAY_CHANT_URL =
  'https://www.youtube.com/watch?v=2f8dIVm9JJs&list=RD2f8dIVm9JJs&start_radio=1';

export const EVENING_HYMN_URL =
  'https://www.youtube.com/watch?v=VusUugQ5lyU&list=RDVusUugQ5lyU&start_radio=1';

export const KYRIE_IECLB_URL =
  'https://www.youtube.com/watch?v=n_60ylYF-p0&list=RDn_60ylYF-p0&start_radio=1';

export const EM_AMOR_POR_MIM_URL =
  'https://www.youtube.com/watch?v=gIq17i0Y8J8&list=RDgIq17i0Y8J8&start_radio=1';

export const PSALMS_PLAYLIST_URL =
  'https://www.youtube.com/playlist?list=PLn_QDQeLguWEqIvqNKkZTyPPvjnW14gqM';

// ---------------------------------------------------------------------------
// Hinos fixos da Fase 5 (links verificados no YouTube em 2026-12-09):
// depois da afirmação de fé e depois do Pai Nosso, por hora do ofício.
// Um link privado (Pentecostes, NgtlC6u-C5E) foi EXCLUÍDO e não entra
// aqui nem na rotação — ver PR da Fase 5.
// ---------------------------------------------------------------------------

export interface OfficeMomentHymn {
  sectionTitle: string;
  linkLabel: string;
  description: string;
  url: string;
}

const MOMENT_HYMNS_AFTER_AFFIRMATION: Record<'manha' | 'noite', OfficeMomentHymn> = {
  manha: {
    sectionTitle: 'Cântico após a Afirmação de Fé',
    linkLabel: 'Ouvir “Credo Niceno”',
    description: 'Cântico após a afirmação de fé do ofício da manhã.',
    url: 'https://www.youtube.com/watch?v=xDFnXRrOwYk',
  },
  noite: {
    sectionTitle: 'Cântico após a Afirmação de Fé',
    linkLabel: 'Ouvir “Credo Apostólico”',
    description: 'Cântico após a afirmação de fé do ofício da noite.',
    url: 'https://www.youtube.com/watch?v=Z7XUvYQaQKs',
  },
};

const MOMENT_HYMNS_AFTER_PAI_NOSSO: Record<'manha' | 'noite', OfficeMomentHymn> = {
  manha: {
    sectionTitle: 'Cântico após o Pai Nosso',
    linkLabel: 'Ouvir “Pai Nosso Sertanejo”',
    description: 'Cântico após o Pai Nosso do ofício da manhã.',
    url: 'https://www.youtube.com/watch?v=oqTY60wPGqI',
  },
  noite: {
    sectionTitle: 'Cântico após o Pai Nosso',
    linkLabel: 'Ouvir “Pai Nosso” (Grande Coral Evangélico)',
    description: 'Cântico após o Pai Nosso do ofício da noite.',
    url: 'https://www.youtube.com/watch?v=ALQN0FzCi6Y',
  },
};

/** Hino/cântico fixo depois da afirmação de fé (só manhã e noite). */
export function getHymnAfterAffirmation(
  timeOfDay: 'manha' | 'meio-dia' | 'noite'
): OfficeMomentHymn | null {
  if (timeOfDay === 'meio-dia') return null;
  return MOMENT_HYMNS_AFTER_AFFIRMATION[timeOfDay];
}

/** Hino/cântico fixo depois do Pai Nosso (só manhã e noite). */
export function getHymnAfterPaiNosso(
  timeOfDay: 'manha' | 'meio-dia' | 'noite'
): OfficeMomentHymn | null {
  if (timeOfDay === 'meio-dia') return null;
  return MOMENT_HYMNS_AFTER_PAI_NOSSO[timeOfDay];
}

export const INSTAGRAM_HANDLE_URL = 'https://www.instagram.com/reformado.tradicional/';

export interface OfficeFixedHymn {
  kind: 'morning' | 'midday' | 'evening';
  sectionTitle: string;
  linkLabel: string;
  description: string;
  url: string;
}

export function getOfficeFixedHymn(officeId: string): OfficeFixedHymn | null {
  if (
    officeId === 'oficio-manha-curto' ||
    officeId === 'oficio-manha-completo' ||
    /^semana-.*-matutino$/.test(officeId)
  ) {
    return {
      kind: 'morning',
      sectionTitle: 'Cântico Matutino',
      linkLabel: 'Cântico “Logo de manhã”',
      description: 'Ouça e cante o cântico matutino para iniciar o ofício da manhã.',
      url: MORNING_CHANT_URL,
    };
  }

  if (officeId === 'oficio-meio-dia') {
    return {
      kind: 'midday',
      sectionTitle: 'Cântico do Meio-Dia',
      linkLabel: 'Ouvir cântico do Meio-Dia',
      description: 'Ouça o cântico de oração indicado para o Ofício do Meio-Dia.',
      url: MIDDAY_CHANT_URL,
    };
  }

  if (
    officeId === 'oficio-noite-curto' ||
    officeId === 'oficio-noite-completo' ||
    /^semana-.*-vespertino$/.test(officeId)
  ) {
    return {
      kind: 'evening',
      sectionTitle: 'Cântico Noturno',
      linkLabel: 'Hino “Oração da noite”',
      description: 'Ouça e cante o hino noturno para o encerramento do dia.',
      url: EVENING_HYMN_URL,
    };
  }

  return null;
}

export type HymnTextSegment =
  | { type: 'text'; text: string }
  | { type: 'hymnLink'; text: string; url: string; hymnNumber?: NovoCanticoNumber };

const HYMN_NUM_GROUP = '0*(274|148|44|12|1|5|6)';

// Matches:
// 1. "(Hino NC 1)", "Hino NC 44", "HINO NC 274", "NC 148", "001 NC"
// 2. "Hino 5 do Novo Cântico", "Hino 12 | Novo Cântico", "Hino 12, Novo Cântico", "Hino 12 - Novo Cântico", "Hino 12 Novo Cântico"
// 3. "nº 5 Novo Cântico"
// 4. "Kyrie Eleison (IECLB)", "Kyrie (Livro de Canto da IECLB)", "KYRIE: (before Senhor, tem piedade)"
// 5. 'Cântico "Em Amor por Mim"' / '"Em Amor por Mim"'
const NOVO_CANTICO_RE = new RegExp(
  `(?<![\\p{L}\\d])(` +
    `(?:Hino\\s+NC|HINO\\s+NC|NC)\\s+${HYMN_NUM_GROUP}\\b` +
    `|${HYMN_NUM_GROUP}\\s+NC\\b` +
    `|(?:Hino|HINO)\\s+${HYMN_NUM_GROUP}\\b(?=\\s*(?:[,:\\-–—\\)|]|\\s*do)?\\s*Novo\\s+C[aâ]ntico)` +
    `|n[º°]\\s*${HYMN_NUM_GROUP}\\b(?=\\s+Novo\\s+C[aâ]ntico)` +
    `|Kyrie(?:\\s+Eleison)?(?:\\s*:)?\\s*\\((?:Livro\\s+de\\s+Canto\\s+(?:da\\s+)?)?IECLB\\)` +
    `|Kyrie(?:\\s+Eleison)?(?=\\s*:?\\s*[“"]?\\s*Senhor,\\s*tem\\s+piedade)` +
    `|(?:C[aâ]ntico\\s+)?[“"]Em\\s+Amor[,]?\\s+por\\s+Mim[”"]` +
    `)`,
  'giu'
);

// Same as above plus standalone "Hino 1" / "HINO 44" when already inside a Novo Cântico list/context
const GENERIC_HINO_RE = new RegExp(
  `(?<![\\p{L}\\d])(` +
    `(?:Hino\\s+NC|HINO\\s+NC|NC)\\s+${HYMN_NUM_GROUP}\\b` +
    `|${HYMN_NUM_GROUP}\\s+NC\\b` +
    `|(?:Hino|HINO)\\s+${HYMN_NUM_GROUP}\\b` +
    `|n[º°]\\s*${HYMN_NUM_GROUP}\\b(?=\\s+Novo\\s+C[aâ]ntico)` +
    `|Kyrie(?:\\s+Eleison)?(?:\\s*:)?\\s*\\((?:Livro\\s+de\\s+Canto\\s+(?:da\\s+)?)?IECLB\\)` +
    `|Kyrie(?:\\s+Eleison)?(?=\\s*:?\\s*[“"]?\\s*Senhor,\\s*tem\\s+piedade)` +
    `|(?:C[aâ]ntico\\s+)?[“"]Em\\s+Amor[,]?\\s+por\\s+Mim[”"]` +
    `)`,
  'giu'
);

export function tokenizeHymnReferences(
  input: string,
  includeGenericHino = false
): HymnTextSegment[] {
  if (!input) return [];

  const re = includeGenericHino ? GENERIC_HINO_RE : NOVO_CANTICO_RE;
  re.lastIndex = 0;

  const segments: HymnTextSegment[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = re.exec(input)) !== null) {
    const rawMatch = match[1];
    let url: string | undefined;
    let hymnNum: NovoCanticoNumber | undefined;

    if (/^kyrie/i.test(rawMatch)) {
      url = KYRIE_IECLB_URL;
    } else if (/em\s+amor/i.test(rawMatch)) {
      url = EM_AMOR_POR_MIM_URL;
    } else {
      const numStr = match[2] || match[3] || match[4] || match[5];
      if (numStr) {
        const parsed = Number(numStr) as NovoCanticoNumber;
        url = NOVO_CANTICO_URLS[parsed];
        hymnNum = parsed;
      }
    }

    if (!url) continue;

    if (match.index > cursor) {
      segments.push({ type: 'text', text: input.slice(cursor, match.index) });
    }

    segments.push({
      type: 'hymnLink',
      text: rawMatch,
      url,
      hymnNumber: hymnNum,
    });

    cursor = match.index + rawMatch.length;
  }

  if (cursor < input.length) {
    segments.push({ type: 'text', text: input.slice(cursor) });
  }

  return segments;
}

// ---------------------------------------------------------------------------
// Curated Direct-Link Hymn Integration (Hoje, Ofícios, Guias, Liturgias, Lecionário)
// ---------------------------------------------------------------------------
import {
  CURATED_HYMNS,
  CURATED_HYMN_BY_ID,
  CuratedHymn,
  HymnMomentBucket,
  HymnSeasonBucket,
  THEMATIC_GUIDE_HYMN_MAP,
} from '../data/hymns';
import { SeasonId } from '../data/types';

export type { CuratedHymn, HymnSeasonBucket, HymnMomentBucket };

export function resolveHymnSeasonBucket(season: SeasonId, contextId?: string): HymnSeasonBucket {
  if (contextId) {
    if (
      contextId === 'pascoa-ramos' ||
      /^pascoa-(segunda|terca|quarta|quinta|sexta)-santa$/.test(contextId)
    ) {
      return 'semana_santa';
    }
    if (contextId === 'pascoa-ascensao') {
      return 'ascensao';
    }
    if (contextId === 'pascoa-pentecostes') {
      return 'pentecostes';
    }
    if (contextId === 'pascoa-trindade') {
      return 'trindade';
    }
  }
  return season;
}

export function getSeasonHymnPool(bucket: HymnSeasonBucket): CuratedHymn[] {
  const eligible = CURATED_HYMNS.filter(
    (h) =>
      !h.isAlbumOrCollection &&
      !h.titleDivergentOnYoutube &&
      !h.ceiaOnly &&
      !h.funeralOnly &&
      h.seasons.includes(bucket)
  );

  if (bucket === 'ascensao') {
    // Ascensão tem 1 hino próprio (Hino 280) na fonte; combina hinos pascais de exaltação de Cristo
    // para garantir pelo menos 5 hinos distintos sem repetição no mesmo dia.
    const ascensionExtras = ['hino-145', 'hino-130', 'hino-141', 'hino-018', 'hino-137'];
    const combined = [...eligible];
    for (const id of ascensionExtras) {
      const item = CURATED_HYMN_BY_ID[id];
      if (item && !combined.some((c) => c.videoId === item.videoId)) {
        combined.push(item);
      }
    }
    return combined;
  }

  if (eligible.length >= 4) {
    return eligible;
  }

  // Fallback defensivo caso alguma estação venha com menos de 4 itens
  const fallbackIds = ['hino-028', 'hino-035', 'hino-025', 'hino-027'];
  const combined = [...eligible];
  for (const id of fallbackIds) {
    const item = CURATED_HYMN_BY_ID[id];
    if (item && !combined.some((c) => c.videoId === item.videoId)) {
      combined.push(item);
    }
    if (combined.length >= 4) break;
  }
  return combined;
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

function pickFromPool(
  pool: CuratedHymn[],
  indexSeed: number,
  excludeVideoIds: Set<string>,
  avoidPrevVideoId?: string
): CuratedHymn {
  const n = pool.length;
  const baseIdx = ((indexSeed % n) + n) % n;

  // Prefere item que não esteja em excludeVideoIds nem igual ao dia anterior no mesmo slot
  for (let step = 0; step < n; step++) {
    const candidate = pool[(baseIdx + step) % n];
    if (!excludeVideoIds.has(candidate.videoId) && candidate.videoId !== avoidPrevVideoId) {
      return candidate;
    }
  }
  // Segunda passagem: evita colisão no mesmo dia mesmo que precise repetir
  for (let step = 0; step < n; step++) {
    const candidate = pool[(baseIdx + step) % n];
    if (!excludeVideoIds.has(candidate.videoId)) {
      return candidate;
    }
  }
  return pool[baseIdx];
}

function computeRawDailySlots(dayNum: number, bucket: HymnSeasonBucket) {
  const seasonPool = getSeasonHymnPool(bucket);

  const used = new Set<string>();
  const hoje = pickFromPool(seasonPool, dayNum, used);
  used.add(hoje.videoId);

  const lecionario = pickFromPool(seasonPool, dayNum + 1, used);
  used.add(lecionario.videoId);

  const oficioEstacao = pickFromPool(seasonPool, dayNum + 2, used);
  used.add(oficioEstacao.videoId);

  const oficioDiario = pickFromPool(seasonPool, dayNum + 3, used);
  return { hoje, lecionario, oficioEstacao, oficioDiario };
}

export interface DailyHymnBundle {
  bucket: HymnSeasonBucket;
  hoje: CuratedHymn;
  lecionario: CuratedHymn;
  oficioEstacao: CuratedHymn;
  oficioDiario: CuratedHymn;
}

export function getDailyHymnBundle(
  date: Date,
  season: SeasonId,
  contextId?: string
): DailyHymnBundle {
  const bucket = resolveHymnSeasonBucket(season, contextId);
  const dayNum = toDayNumber(date);
  const seasonPool = getSeasonHymnPool(bucket);

  const prev = computeRawDailySlots(dayNum - 1, bucket);
  const used = new Set<string>();

  const hoje =
    bucket === 'ascensao'
      ? seasonPool[0]
      : pickFromPool(seasonPool, dayNum, used, prev.hoje.videoId);
  used.add(hoje.videoId);

  const lecionario = pickFromPool(seasonPool, dayNum + 1, used, prev.lecionario.videoId);
  used.add(lecionario.videoId);

  const oficioEstacao = pickFromPool(seasonPool, dayNum + 2, used, prev.oficioEstacao.videoId);
  used.add(oficioEstacao.videoId);

  const oficioDiario = pickFromPool(seasonPool, dayNum + 3, used, prev.oficioDiario.videoId);

  return {
    bucket,
    hoje,
    lecionario,
    oficioEstacao,
    oficioDiario,
  };
}

export function getHymnForOffice(
  officeId: string,
  officeGroup: 'diario' | 'semana' | 'estacao' | 'familia',
  officeSeason: SeasonId | undefined,
  date: Date,
  todaySeason: SeasonId,
  todaySeasonalOfficeId: string
): CuratedHymn {
  const activeSeason = officeSeason || todaySeason;
  const todayBundle = getDailyHymnBundle(date, todaySeason, todaySeasonalOfficeId);
  const dayNum = toDayNumber(date);

  if (officeGroup === 'estacao') {
    const officeBucket = resolveHymnSeasonBucket(activeSeason, officeId);
    if (officeId === todaySeasonalOfficeId) {
      return todayBundle.oficioEstacao;
    }
    const pool = getSeasonHymnPool(officeBucket);
    const prevUsed = new Set<string>([
      todayBundle.hoje.videoId,
      todayBundle.lecionario.videoId,
      todayBundle.oficioDiario.videoId,
    ]);
    const offset = hashString(officeId) % pool.length;
    const prevCandidate = pickFromPool(pool, dayNum - 1 + offset, prevUsed);
    return pickFromPool(pool, dayNum + offset, prevUsed, prevCandidate.videoId);
  }

  // Diário, Semana ou Família: gira dentro do tempo litúrgico ativo (sem repetir Hoje/Lecionário/Estação)
  const seasonPool = getSeasonHymnPool(todayBundle.bucket);
  if (officeId === 'oficio-manha-completo') {
    return todayBundle.oficioDiario;
  }

  const used = new Set<string>([
    todayBundle.hoje.videoId,
    todayBundle.lecionario.videoId,
    todayBundle.oficioEstacao.videoId,
    todayBundle.oficioDiario.videoId,
  ]);
  const offset =
    officeId === 'oficio-meio-dia'
      ? 4
      : officeId === 'oficio-noite-completo'
      ? 5
      : (hashString(officeId) % Math.max(1, seasonPool.length - 1)) + 4;
  const prevCandidate = pickFromPool(seasonPool, dayNum - 1 + offset, used);
  return pickFromPool(seasonPool, dayNum + offset, used, prevCandidate.videoId);
}

export function getThematicGuideHymn(guideId: string): CuratedHymn | null {
  const hymnId = THEMATIC_GUIDE_HYMN_MAP[guideId];
  return hymnId ? CURATED_HYMN_BY_ID[hymnId] || null : null;
}

export function getLectionaryEntryHymn(
  lectionaryId: string,
  entrySeason: SeasonId,
  entryIndex: number,
  date: Date,
  todaySeason: SeasonId,
  todayLectionaryId: string,
  todaySeasonalOfficeId: string
): CuratedHymn {
  if (lectionaryId === todayLectionaryId) {
    return getDailyHymnBundle(date, todaySeason, todaySeasonalOfficeId).lecionario;
  }
  const bucket = resolveHymnSeasonBucket(entrySeason, lectionaryId);
  const pool = getSeasonHymnPool(bucket);
  const weekSeed = Math.floor(toDayNumber(date) / 7);
  return pool[(entryIndex + weekSeed) % pool.length];
}

const SKIP_LITURGY_MODEL_IDS = new Set([
  'orientacoes-gerais',
  'referencias-biblicas',
  'leituras-enfermos',
  'ceia-44',
]);

const MOMENT_HYMN_POOLS: Record<HymnMomentBucket, string[]> = {
  invocacao: ['hino-035', 'hino-028', 'hino-153', 'hino-155', 'hino-048'],
  confissao: ['hino-036', 'hino-044', 'hino-181', 'hino-185', 'hino-013'],
  perdao: ['hino-030', 'hino-044', 'hino-178', 'hino-183'],
  louvor: ['hino-027', 'hino-157', 'hino-158', 'hino-187', 'hino-025'],
  palavra: ['hino-025', 'hino-043', 'hino-026', 'hino-192'],
  ceia: ['hino-038', 'hino-037'],
  consagracao: ['hino-031', 'hino-033', 'hino-176', 'hino-049'],
  consolo: ['hino-029', 'hino-045', 'hino-047', 'hino-180'],
  envio: ['hino-042', 'hino-040', 'hino-041'],
};

const FUNERAL_CONSOLO_HYMN_IDS = ['hino-196', 'hino-200', 'hino-202', 'hino-203', 'hino-206'];

function detectLiturgyMomentBucket(
  liturgyId: string,
  sectionTitle: string,
  sectionContent: string
): HymnMomentBucket | null {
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

  // Santa Ceia
  if (
    /santa ceia|comunhão|eucar|epiclese|narrativa da instituição|partição do pão|mesa do senhor/i.test(
      titleNorm
    )
  ) {
    return 'ceia';
  }

  // Envio / Bênção / Pós-liturgia
  if (/bênção|benção|envio|despedida|encerramento|hino final|pós-liturgia/i.test(titleNorm)) {
    return 'envio';
  }

  // Confissão / Contrição / Ato Penitencial / Autoexame
  if (/contrição|confissão|penitencial|arrependimento|autoexame/i.test(titleNorm)) {
    return 'confissao';
  }

  // Absolvição / Perdão / Graça
  if (/absolvição|perdão|graça|restauração/i.test(titleNorm)) {
    return 'perdao';
  }

  // Consolo (Fúnebre / Enfermos)
  if (
    (liturgyId === 'funebre' || liturgyId === 'visitacao-enfermos') &&
    /salmo|escrituras|consolo|meditação|encomendação|oração|recepção/i.test(titleNorm)
  ) {
    return 'consolo';
  }

  // Invocação / Chamada à Adoração / Abertura / Prelúdio
  if (/chamada à adoração|chamado à adoração|abertura|saudação|invocação|prelúdio|pré-lúdio/i.test(titleNorm)) {
    return 'invocacao';
  }

  // Gratidão / Louvor / Ofertório
  if (/gratidão|ações de graças|ofertório|louvor|adoração|salmo/i.test(titleNorm)) {
    return 'louvor';
  }

  // Consagração / Batismo / Ordenação / Dedicação / Matrimônio / Votos
  if (
    /consagração|dedicação|batismo|profissão|ordenação|instalação|alianças|votos|pedra fundamental|intercess/i.test(
      titleNorm
    )
  ) {
    return 'consagracao';
  }

  // Edificação / Palavra / Sermão / Leitura
  if (/edificação|palavra|sermão|leitura|escrituras|evangelho|meditação|reflexão|mensagem/i.test(titleNorm)) {
    return 'palavra';
  }

  // Se o corpo menciona explícitamente momento musical
  if (/cântico|hino|louvor|ofertório/i.test(bodyNorm)) {
    return 'louvor';
  }

  return null;
}

export function getLiturgyMomentSuggestedHymn(
  liturgyId: string,
  sectionTitle: string,
  sectionContent: string,
  sectionIndex: number
): CuratedHymn | null {
  if (SKIP_LITURGY_MODEL_IDS.has(liturgyId)) return null;
  if (!sectionContent.trim()) return null;

  const bucket = detectLiturgyMomentBucket(liturgyId, sectionTitle, sectionContent);
  if (!bucket) return null;

  const candidateIds =
    liturgyId === 'funebre' && bucket === 'consolo'
      ? FUNERAL_CONSOLO_HYMN_IDS
      : MOMENT_HYMN_POOLS[bucket];
  if (!candidateIds || candidateIds.length === 0) return null;

  const seed = hashString(`${liturgyId}:${sectionIndex}:${bucket}`);
  for (let i = 0; i < candidateIds.length; i++) {
    const hymn = CURATED_HYMN_BY_ID[candidateIds[(seed + i) % candidateIds.length]];
    if (!hymn) continue;
    // Evita sugerir exatamente o mesmo cântico se ele já estiver citado no texto da própria seção
    if (/vinho e pão/i.test(sectionContent) && hymn.id === 'hino-038') {
      continue;
    }
    return hymn;
  }

  return CURATED_HYMN_BY_ID[candidateIds[0]] || null;
}


