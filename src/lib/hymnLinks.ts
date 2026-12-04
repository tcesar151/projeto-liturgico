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
