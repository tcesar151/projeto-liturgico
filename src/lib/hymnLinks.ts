export const NOVO_CANTICO_URLS: Record<1 | 5 | 6 | 12, string> = {
  1: 'https://www.youtube.com/watch?v=NTnY0e46FHA&list=RDNTnY0e46FHA&start_radio=1',
  5: 'https://www.youtube.com/watch?v=TH38wHhUsDo&list=RDTH38wHhUsDo&start_radio=1',
  6: 'https://www.youtube.com/watch?v=BbAhwGGK8mM&list=RDBbAhwGGK8mM&start_radio=1',
  12: 'https://www.youtube.com/watch?v=5pvCWv-qL8g&list=RD5pvCWv-qL8g&start_radio=1',
};

export const MORNING_CHANT_URL =
  'https://www.youtube.com/watch?v=FUKb4YGfnK4&list=RDFUKb4YGfnK4&start_radio=1';

export const EVENING_HYMN_URL =
  'https://www.youtube.com/watch?v=VusUugQ5lyU&list=RDVusUugQ5lyU&start_radio=1';

export const PSALMS_PLAYLIST_URL =
  'https://www.youtube.com/playlist?list=PLn_QDQeLguWEqIvqNKkZTyPPvjnW14gqM';

export const INSTAGRAM_HANDLE_URL = 'https://www.instagram.com/reformado.tradicional/';

export interface OfficeFixedHymn {
  kind: 'morning' | 'evening';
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
  | { type: 'hymnLink'; text: string; url: string; hymnNumber: 1 | 5 | 6 | 12 };

// Matches:
// 1. "(Hino NC 1)", "Hino NC 5", "HINO NC 12", "NC 6", "NC 1"
// 2. "Hino 5 do Novo Cântico", "Hino 12, Novo Cântico", "Hino 12 - Novo Cântico", "Hino 12 Novo Cântico"
// 3. "nº 5 Novo Cântico"
const NOVO_CANTICO_RE =
  /(?<![\p{L}\d])((?:Hino\s+NC|HINO\s+NC|NC)\s+(12|1|5|6)\b|(?:Hino|HINO)\s+(12|1|5|6)\b(?=\s*(?:[,:\-–—\)]|\s*do)?\s*Novo\s+C[aâ]ntico)|n[º°]\s*(12|1|5|6)\b(?=\s+Novo\s+C[aâ]ntico))/gu;

// Same as above plus standalone "Hino 1" / "HINO 1" when already inside a Novo Cântico list/context
const GENERIC_HINO_RE =
  /(?<![\p{L}\d])((?:Hino\s+NC|HINO\s+NC|NC)\s+(12|1|5|6)\b|(?:Hino|HINO)\s+(12|1|5|6)\b|n[º°]\s*(12|1|5|6)\b(?=\s+Novo\s+C[aâ]ntico))/gu;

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
    const numStr = match[2] || match[3] || match[4];
    const hymnNum = Number(numStr) as 1 | 5 | 6 | 12;
    const url = NOVO_CANTICO_URLS[hymnNum];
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
