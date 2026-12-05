import { BiblicalReference, VerseRangeSpec } from '../data/types';

export interface BibleBookDef {
  code: string;
  name: string;
  singleChapter?: boolean;
  aliases: string[];
}

export const BIBLE_BOOKS: BibleBookDef[] = [
  // Multi-book / numbered books first
  {
    code: '1SA',
    name: '1 Samuel',
    aliases: ['1 Samuel', '1º Samuel', '1ª Samuel', 'I Samuel', '1Sm', '1 Sm', 'I Sm', 'ISm', '1Sam', '1 Sam', 'I Sam'],
  },
  {
    code: '2SA',
    name: '2 Samuel',
    aliases: ['2 Samuel', '2º Samuel', '2ª Samuel', 'II Samuel', '2Sm', '2 Sm', 'II Sm', 'IISm', '2Sam', '2 Sam', 'II Sam'],
  },
  {
    code: '1KI',
    name: '1 Reis',
    aliases: ['1 Reis', '1º Reis', 'I Reis', '1Rs', '1 Rs', 'I Rs', 'IRs', '1Re', '1 Re', 'I Re'],
  },
  {
    code: '2KI',
    name: '2 Reis',
    aliases: ['2 Reis', '2º Reis', 'II Reis', '2Rs', '2 Rs', 'II Rs', 'IIRs', '2Re', '2 Re', 'II Re'],
  },
  {
    code: '1CH',
    name: '1 Crônicas',
    aliases: [
      '1 Crônicas',
      '1 Cronicas',
      '1ª Crônicas',
      '1º Crônicas',
      'I Crônicas',
      'I Cronicas',
      '1Cr',
      '1 Cr',
      'I Cr',
      'ICr',
    ],
  },
  {
    code: '2CH',
    name: '2 Crônicas',
    aliases: [
      '2 Crônicas',
      '2 Cronicas',
      '2ª Crônicas',
      '2º Crônicas',
      'II Crônicas',
      'II Cronicas',
      '2Cr',
      '2 Cr',
      'II Cr',
      'IICr',
    ],
  },
  {
    code: '1CO',
    name: '1 Coríntios',
    aliases: [
      '1 Coríntios',
      '1 Corintios',
      '1ª Coríntios',
      '1º Coríntios',
      'I Coríntios',
      'I Corintios',
      '1Co',
      '1 Co',
      'I Co',
      'ICo',
      '1Cor',
      '1 Cor',
      'I Cor',
      'ICor',
    ],
  },
  {
    code: '2CO',
    name: '2 Coríntios',
    aliases: [
      '2 Coríntios',
      '2 Corintios',
      '2ª Coríntios',
      '2º Coríntios',
      'II Coríntios',
      'II Corintios',
      '2Co',
      '2 Co',
      'II Co',
      'IICo',
      '2Cor',
      '2 Cor',
      'II Cor',
      'IICor',
    ],
  },
  {
    code: '1TH',
    name: '1 Tessalonicenses',
    aliases: [
      '1 Tessalonicenses',
      '1ª Tessalonicenses',
      'I Tessalonicenses',
      '1Ts',
      '1 Ts',
      'I Ts',
      'ITs',
      '1Tess',
      '1 Tess',
      'I Tess',
      'I Tes',
      '1 Tes',
    ],
  },
  {
    code: '2TH',
    name: '2 Tessalonicenses',
    aliases: [
      '2 Tessalonicenses',
      '2ª Tessalonicenses',
      'II Tessalonicenses',
      '2Ts',
      '2 Ts',
      'II Ts',
      'IITs',
      '2Tess',
      '2 Tess',
      'II Tess',
      'II Tes',
      '2 Tes',
    ],
  },
  {
    code: '1TI',
    name: '1 Timóteo',
    aliases: [
      '1 Timóteo',
      '1 Timoteo',
      '1ª Timóteo',
      '1º Timóteo',
      'I Timóteo',
      'I Timoteo',
      '1Tm',
      '1 Tm',
      'I Tm',
      'ITm',
      '1Tim',
      '1 Tim',
      'I Tim',
    ],
  },
  {
    code: '2TI',
    name: '2 Timóteo',
    aliases: [
      '2 Timóteo',
      '2 Timoteo',
      '2ª Timóteo',
      '2º Timóteo',
      'II Timóteo',
      'II Timoteo',
      '2Tm',
      '2 Tm',
      'II Tm',
      'IITm',
      '2Tim',
      '2 Tim',
      'II Tim',
    ],
  },
  {
    code: '1PE',
    name: '1 Pedro',
    aliases: ['1 Pedro', '1ª Pedro', '1º Pedro', 'I Pedro', '1Pe', '1 Pe', 'I Pe', 'IPe', '1Ped', '1 Ped', 'I Ped', '1Pd', '1 Pd'],
  },
  {
    code: '2PE',
    name: '2 Pedro',
    aliases: ['2 Pedro', '2ª Pedro', '2º Pedro', 'II Pedro', '2Pe', '2 Pe', 'II Pe', 'IIPe', '2Ped', '2 Ped', 'II Ped', '2Pd', '2 Pd'],
  },
  {
    code: '1JN',
    name: '1 João',
    aliases: ['1 João', '1 Joao', '1ª João', '1º João', 'I João', 'I Joao', '1Jo', '1 Jo', 'I Jo', 'IJo'],
  },
  {
    code: '2JN',
    name: '2 João',
    singleChapter: true,
    aliases: ['2 João', '2 Joao', '2ª João', '2º João', 'II João', 'II Joao', '2Jo', '2 Jo', 'II Jo', 'IIJo'],
  },
  {
    code: '3JN',
    name: '3 João',
    singleChapter: true,
    aliases: ['3 João', '3 Joao', '3ª João', '3º João', 'III João', 'III Joao', '3Jo', '3 Jo', 'III Jo', 'IIIJo'],
  },

  // Single-name OT & NT books
  { code: 'GEN', name: 'Gênesis', aliases: ['Gênesis', 'Genesis', 'Gên', 'Gen', 'Gn'] },
  { code: 'EXO', name: 'Êxodo', aliases: ['Êxodo', 'Exodo', 'Êxo', 'Exo', 'Êx', 'Ex'] },
  { code: 'LEV', name: 'Levítico', aliases: ['Levítico', 'Levitico', 'Lev', 'Lv'] },
  { code: 'NUM', name: 'Números', aliases: ['Números', 'Numeros', 'Núm', 'Num', 'Nm'] },
  { code: 'DEU', name: 'Deuteronômio', aliases: ['Deuteronômio', 'Deuteronomio', 'Deut', 'Dt'] },
  { code: 'JOS', name: 'Josué', aliases: ['Josué', 'Josue', 'Jos', 'Js'] },
  { code: 'JDG', name: 'Juízes', aliases: ['Juízes', 'Juizes', 'Jz'] },
  { code: 'RUT', name: 'Rute', aliases: ['Rute', 'Rt'] },
  { code: 'EZR', name: 'Esdras', aliases: ['Esdras', 'Ed'] },
  { code: 'NEH', name: 'Neemias', aliases: ['Neemias', 'Ne'] },
  { code: 'EST', name: 'Ester', aliases: ['Ester', 'Et'] },
  { code: 'JOB', name: 'Jó', aliases: ['Jó'] },
  { code: 'PSA', name: 'Salmos', aliases: ['Salmos', 'Salmo', 'Sal', 'Sls', 'Sl'] },
  { code: 'PRO', name: 'Provérbios', aliases: ['Provérbios', 'Proverbios', 'Prov', 'Pv'] },
  { code: 'ECC', name: 'Eclesiastes', aliases: ['Eclesiastes', 'Ecl', 'Ec'] },
  {
    code: 'SNG',
    name: 'Cânticos',
    aliases: ['Cântico dos Cânticos', 'Cantico dos Canticos', 'Cantares', 'Cânticos', 'Canticos', 'Cântico', 'Cantico', 'Ct'],
  },
  { code: 'ISA', name: 'Isaías', aliases: ['Isaías', 'Isaias', 'Isa', 'Is'] },
  { code: 'JER', name: 'Jeremias', aliases: ['Jeremias', 'Jer', 'Jr'] },
  { code: 'LAM', name: 'Lamentações', aliases: ['Lamentações', 'Lamentacoes', 'Lam', 'Lm'] },
  { code: 'EZK', name: 'Ezequiel', aliases: ['Ezequiel', 'Eze', 'Ez'] },
  { code: 'DAN', name: 'Daniel', aliases: ['Daniel', 'Dan', 'Dn'] },
  { code: 'HOS', name: 'Oséias', aliases: ['Oséias', 'Oseias', 'Os'] },
  { code: 'JOL', name: 'Joel', aliases: ['Joel', 'Jl'] },
  { code: 'AMO', name: 'Amós', aliases: ['Amós', 'Amos', 'Am'] },
  { code: 'OBA', name: 'Obadias', singleChapter: true, aliases: ['Obadias', 'Ob'] },
  { code: 'JON', name: 'Jonas', aliases: ['Jonas', 'Jn'] },
  { code: 'MIC', name: 'Miquéias', aliases: ['Miquéias', 'Miqueias', 'Miq', 'Mq'] },
  { code: 'NAM', name: 'Naum', aliases: ['Naum', 'Na'] },
  { code: 'HAB', name: 'Habacuque', aliases: ['Habacuque', 'Hab', 'Hc'] },
  { code: 'ZEP', name: 'Sofonias', aliases: ['Sofonias', 'Sof', 'Sf'] },
  { code: 'HAG', name: 'Ageu', aliases: ['Ageu', 'Ag'] },
  { code: 'ZEC', name: 'Zacarias', aliases: ['Zacarias', 'Zac', 'Zc'] },
  { code: 'MAL', name: 'Malaquias', aliases: ['Malaquias', 'Mal', 'Ml'] },

  { code: 'MAT', name: 'Mateus', aliases: ['Mateus', 'Mat', 'Mt'] },
  { code: 'MRK', name: 'Marcos', aliases: ['Marcos', 'Mar', 'Mc'] },
  { code: 'LUK', name: 'Lucas', aliases: ['Lucas', 'Luc', 'Lc'] },
  { code: 'JHN', name: 'João', aliases: ['João', 'Joao', 'Jão', 'Jo'] },
  { code: 'ACT', name: 'Atos', aliases: ['Atos dos Apóstolos', 'Atos', 'Act', 'At'] },
  { code: 'ROM', name: 'Romanos', aliases: ['Romanos', 'Rom', 'Rm'] },
  { code: 'GAL', name: 'Gálatas', aliases: ['Gálatas', 'Galatas', 'Gál', 'Gal', 'Gl'] },
  { code: 'EPH', name: 'Efésios', aliases: ['Efésios', 'Efesios', 'Ef'] },
  { code: 'PHP', name: 'Filipenses', aliases: ['Filipenses', 'Fil', 'Fl', 'Fp'] },
  { code: 'COL', name: 'Colossenses', aliases: ['Colossenses', 'Col', 'Cl'] },
  { code: 'TIT', name: 'Tito', aliases: ['Tito', 'Tt'] },
  { code: 'PHM', name: 'Filemom', singleChapter: true, aliases: ['Filemom', 'Filemon', 'Fm'] },
  { code: 'HEB', name: 'Hebreus', aliases: ['Hebreus', 'Heb', 'Hb', 'He'] },
  { code: 'JAS', name: 'Tiago', aliases: ['Tiago', 'Tgo', 'Tg'] },
  { code: 'JUD', name: 'Judas', singleChapter: true, aliases: ['Judas', 'Jd'] },
  { code: 'REV', name: 'Apocalipse', aliases: ['Apocalipse', 'Apoc', 'Ap'] },
];

const BOOK_MAX_CHAPTERS: Record<string, number> = {
  GEN: 50, EXO: 40, LEV: 27, NUM: 36, DEU: 34, JOS: 24, JDG: 21, RUT: 4,
  '1SA': 31, '2SA': 24, '1KI': 22, '2KI': 25, '1CH': 29, '2CH': 36,
  EZR: 10, NEH: 13, EST: 10, JOB: 42, PSA: 150, PRO: 31, ECC: 12, SNG: 8,
  ISA: 66, JER: 52, LAM: 5, EZK: 48, DAN: 12, HOS: 14, JOL: 3, AMO: 9,
  OBA: 1, JON: 4, MIC: 7, NAM: 3, HAB: 3, ZEP: 3, HAG: 2, ZEC: 14, MAL: 4,
  MAT: 28, MRK: 16, LUK: 24, JHN: 21, ACT: 28, ROM: 16, '1CO': 16, '2CO': 13,
  GAL: 6, EPH: 6, PHP: 4, COL: 4, '1TH': 5, '2TH': 3, '1TI': 6, '2TI': 4,
  TIT: 3, PHM: 1, HEB: 13, JAS: 5, '1PE': 5, '2PE': 3, '1JN': 5, '2JN': 1,
  '3JN': 1, JUD: 1, REV: 22,
};

const ALIAS_LOOKUP = new Map<string, BibleBookDef>();
const BOOK_BY_CODE = new Map<string, BibleBookDef>();
const ALL_ALIASES: string[] = [];

for (const book of BIBLE_BOOKS) {
  BOOK_BY_CODE.set(book.code, book);
  for (const alias of book.aliases) {
    ALIAS_LOOKUP.set(alias, book);
    ALL_ALIASES.push(alias);
  }
}

// Sort longest first so "1 João" matches before "João", "Isaías" before "Is", etc.
ALL_ALIASES.sort((a, b) => b.length - a.length);

export function getBookDefByCode(bookCode: string): BibleBookDef | undefined {
  return BOOK_BY_CODE.get(bookCode);
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const BOOK_ALTERNATION = ALL_ALIASES.map((a) => escapeRegex(a).replace(/\s+/g, '\\s+')).join('|');

const NUMBERED_BOOK_TAIL =
  '(?:Samuel|Reis|Cr[oô]nicas|Cor[ií]ntios|Tessalonicenses|Tim[oó]teo|Pedro|Jo[aã]o|Sm|Rs|Cr|Co|Ts|Tm|Pe|Jo|Cor|Ped|Tim|Tess|Tes)\\b';

const CHAPTER_NUM_EXPR =
  `(?:[123](?!\\d|\\s*${NUMBERED_BOOK_TAIL})|[4-9](?!\\d)|[1-9]\\d{1,2}(?!\\d))`;

const VERSE_HEAD_NUM_EXPR =
  `(?:[123](?!\\d|[ºª]|\\s+${NUMBERED_BOOK_TAIL}|\\s*(?:Sm|Rs|Cr|Co|Ts|Tm|Pe|Jo)\\b)|[4-9](?!\\d|[ºª])|[1-9]\\d{1,2}(?!\\d|[ºª]))`;

const VERSE_RANGE_EXPR =
  `(?:${VERSE_HEAD_NUM_EXPR}[abc]?(?:\\s*[-–—]\\s*(?:\\d+[:.])?${VERSE_HEAD_NUM_EXPR}[abc]?)?|\\[\\d+(?:[-–—]\\d+)?\\])`;

const PAREN_VERSE_SPEC =
  `\\(\\s*v\\.?\\s*\\d{1,3}(?:\\s*[-–—]\\s*\\d{1,3})?(?:\\s*,\\s*\\d{1,3}(?:\\s*[-–—]\\s*\\d{1,3})?)*\\s*\\)`;

const BIBLE_CITATION_RE = new RegExp(
  `(?<![\\p{L}\\d])(${BOOK_ALTERNATION})(?:\\.\\s*|\\s+)(${CHAPTER_NUM_EXPR})(?:\\s*${PAREN_VERSE_SPEC}|(?:\\s*[:.]\\s*(?:${VERSE_RANGE_EXPR}(?:\\s*,\\s*(?!\\d+\\s*[:.]\\s*\\d)${VERSE_RANGE_EXPR})*))?(?:\\s*[-–—]\\s*(?:\\d{1,3}\\s*[:.]\\s*)?${VERSE_HEAD_NUM_EXPR}[abc]?(?:\\s*\\[\\d+[-–—]\\d+\\])?)?)`,
  'gu'
);

// Matches trailing comma-separated or semicolon-separated chapter/chapter:verse items in the same book
const TRAILING_COMMA_ITEM_RE =
  /^(\s*,\s*)(\d{1,3}(?:\s*\(\s*v\.?\s*\d{1,3}(?:\s*[-–—]\s*\d{1,3})?\s*\)|\s*[:.]\s*\d{1,3}[abc]?(?:\s*[-–—]\s*(?:\d{1,3}[:.])?\d{1,3}[abc]?)?)?(?:\s*[-–—]\s*\d{1,3}[abc]?)?)/;

const TRAILING_SEMI_ITEM_RE =
  /^(\s*;\s*)(\d{1,3}\s*[:.]\s*\d{1,3}[abc]?(?:\s*[-–—]\s*(?:\d{1,3}[:.])?\d{1,3}[abc]?)?(?:\s*,\s*\d{1,3}[abc]?(?:\s*[-–—]\s*\d{1,3}[abc]?)?)*)/;

export type BibleTextSegment =
  | { type: 'text'; text: string }
  | {
      type: 'link';
      text: string;
      reference: string;
      bookCode: string;
      chapter: number;
      parsed: BiblicalReference;
    };

function normalizeSpaces(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

function stripVerseSuffixNum(token: string): number {
  const m = token.match(/\d+/);
  return m ? Number(m[0]) : 0;
}

/**
 * Parses the numeric/verse portion after the book name into structured VerseRangeSpec[] items.
 * Handles:
 * - "23" -> chapter 23 full
 * - "9–10" -> chapters 9 and 10 full
 * - "78 (v.1–36)" -> chapter 78, verses 1..36
 * - "20.3-17" / "3:16" -> chapter 20, verses 3..17 / chapter 3, verse 16
 * - "61:1-4, 8-11" -> chapter 61 verses 1..4 and 8..11
 * - "1:1-2:3" / "52:13-53:12" -> cross-chapter span
 * - Single-chapter books ("Filemom 1-21", "Judas 14-15", "2 João 1:4-9", "2 João 4-9")
 */
export function parseCitationBody(
  bookDef: BibleBookDef,
  rawText: string,
  bodyAfterBook: string
): BiblicalReference {
  const cleaned = bodyAfterBook.replace(/\[(\d+(?:[-–—]\d+)?)\]/g, ', $1').trim();
  const ranges: VerseRangeSpec[] = [];

  // Parenthetical Psalm plan format: "78 (v.1–36)" or "119 (v. 1–88)"
  const parenMatch = cleaned.match(/^(\d{1,3})\s*\(\s*v\.?\s*([^)]+)\)/i);
  if (parenMatch) {
    const ch = bookDef.singleChapter ? 1 : Number(parenMatch[1]);
    const parts = parenMatch[2].split(',').map((s) => s.trim()).filter(Boolean);
    for (const part of parts) {
      const rm = part.match(/^(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?$/);
      if (rm) {
        const sv = Number(rm[1]);
        const ev = rm[2] ? Number(rm[2]) : sv;
        ranges.push({ chapter: ch, startVerse: sv, endVerse: ev });
      }
    }
    return {
      raw: rawText,
      bookCode: bookDef.code,
      bookName: bookDef.name,
      startChapter: ch,
      endChapter: ch,
      ranges,
    };
  }

  // Single-chapter book without explicit "1:" (e.g. "Judas 14-15", "Filemom 1-21", "2 João 4-9")
  if (bookDef.singleChapter && !/^\d{1,3}\s*[:.]/.test(cleaned)) {
    const parts = cleaned.split(',').map((s) => s.trim()).filter(Boolean);
    for (const part of parts) {
      const rm = part.match(/^(\d{1,3}[abc]?)(?:\s*[-–—]\s*(\d{1,3}[abc]?))?$/i);
      if (rm) {
        const sv = stripVerseSuffixNum(rm[1]);
        const ev = rm[2] ? stripVerseSuffixNum(rm[2]) : sv;
        if (sv === 1 && !rm[2]) {
          // Bare "Obadias 1" or "Judas 1" -> full chapter 1
          ranges.push({ chapter: 1 });
        } else {
          ranges.push({ chapter: 1, startVerse: sv, endVerse: ev });
        }
      }
    }
    if (ranges.length === 0) ranges.push({ chapter: 1 });
    return {
      raw: rawText,
      bookCode: bookDef.code,
      bookName: bookDef.name,
      startChapter: 1,
      endChapter: 1,
      ranges,
    };
  }

  // Cross-chapter verse span like "52:13-53:12" or "1:1-2:3" or "19.16-20.17"
  const crossMatch = cleaned.match(
    /^(\d{1,3})\s*[:.]\s*(\d{1,3}[abc]?)\s*[-–—]\s*(\d{1,3})\s*[:.]\s*(\d{1,3}[abc]?)(?:\s*,(.*))?$/i
  );
  if (crossMatch) {
    const startCh = bookDef.singleChapter ? 1 : Number(crossMatch[1]);
    const startV = stripVerseSuffixNum(crossMatch[2]);
    const endCh = bookDef.singleChapter ? 1 : Number(crossMatch[3]);
    const endV = stripVerseSuffixNum(crossMatch[4]);

    if (endCh > startCh) {
      ranges.push({ chapter: startCh, startVerse: startV });
      for (let c = startCh + 1; c < endCh; c++) {
        ranges.push({ chapter: c });
      }
      ranges.push({ chapter: endCh, startVerse: 1, endVerse: endV });
    } else {
      ranges.push({ chapter: startCh, startVerse: startV, endVerse: endV });
    }

    return {
      raw: rawText,
      bookCode: bookDef.code,
      bookName: bookDef.name,
      startChapter: startCh,
      endChapter: endCh,
      ranges,
    };
  }

  // Standard "<ch>[:.]<verseSpecs>"
  const chVerseMatch = cleaned.match(/^(\d{1,3})\s*[:.]\s*(.+)$/);
  if (chVerseMatch) {
    const ch = bookDef.singleChapter ? 1 : Number(chVerseMatch[1]);
    const verseBody = chVerseMatch[2];
    const parts = verseBody.split(',').map((s) => s.trim()).filter(Boolean);
    let maxCh = ch;

    for (const part of parts) {
      const subCross = part.match(/^(\d{1,3}[abc]?)\s*[-–—]\s*(\d{1,3})\s*[:.]\s*(\d{1,3}[abc]?)$/i);
      if (subCross) {
        const sv = stripVerseSuffixNum(subCross[1]);
        const ec = Number(subCross[2]);
        const ev = stripVerseSuffixNum(subCross[3]);
        if (ec > ch) {
          ranges.push({ chapter: ch, startVerse: sv });
          for (let c = ch + 1; c < ec; c++) ranges.push({ chapter: c });
          ranges.push({ chapter: ec, startVerse: 1, endVerse: ev });
          maxCh = Math.max(maxCh, ec);
        } else {
          ranges.push({ chapter: ch, startVerse: sv, endVerse: ev });
        }
        continue;
      }

      const rm = part.match(/^(\d{1,3}[abc]?)(?:\s*[-–—]\s*(\d{1,3}[abc]?))?$/i);
      if (rm) {
        const sv = stripVerseSuffixNum(rm[1]);
        const ev = rm[2] ? stripVerseSuffixNum(rm[2]) : sv;
        ranges.push({ chapter: ch, startVerse: sv, endVerse: ev });
      }
    }

    if (ranges.length === 0) ranges.push({ chapter: ch });
    return {
      raw: rawText,
      bookCode: bookDef.code,
      bookName: bookDef.name,
      startChapter: ch,
      endChapter: maxCh,
      ranges,
    };
  }

  // Chapter or chapter range without verse spec (e.g. "23" or "9–10")
  const chRangeMatch = cleaned.match(/^(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?$/);
  if (chRangeMatch) {
    const startCh = Number(chRangeMatch[1]);
    const endCh = chRangeMatch[2] ? Number(chRangeMatch[2]) : startCh;
    const lo = Math.min(startCh, endCh);
    const hi = Math.max(startCh, endCh);
    for (let c = lo; c <= hi; c++) {
      ranges.push({ chapter: c });
    }
    return {
      raw: rawText,
      bookCode: bookDef.code,
      bookName: bookDef.name,
      startChapter: lo,
      endChapter: hi,
      ranges,
    };
  }

  const fallbackCh = Number(cleaned.match(/\d+/)?.[0] || 1);
  return {
    raw: rawText,
    bookCode: bookDef.code,
    bookName: bookDef.name,
    startChapter: fallbackCh,
    endChapter: fallbackCh,
    ranges: [{ chapter: fallbackCh }],
  };
}

export function tokenizeBibleReferences(input: string): BibleTextSegment[] {
  if (!input) return [];

  const segments: BibleTextSegment[] = [];
  let cursor = 0;

  BIBLE_CITATION_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = BIBLE_CITATION_RE.exec(input)) !== null) {
    if (match.index < cursor) continue;

    const rawBook = normalizeSpaces(match[1]);
    const bookDef = ALIAS_LOOKUP.get(rawBook);
    if (!bookDef) continue;

    let mainText = match[0];
    let endAfterMain = match.index + mainText.length;
    const nextChar = input[endAfterMain];
    if (nextChar && /[ºª°]/.test(nextChar)) continue;

    // For plural "Salmos <ch>:<v1>-<v2>, <psalm2>, <psalm3>", keep only the first Psalm in mainText
    // so the comma-separated Psalm numbers become separate clickable chapter links.
    const isPluralPsalms = bookDef.code === 'PSA' && /^S(?:almos|ls)\b/i.test(rawBook);
    if (isPluralPsalms) {
      const pluralPsalmSplit = mainText.match(
        /^((?:Salmos|Sls)\s+\d{1,3}\s*[:.]\s*\d{1,3}[abc]?\s*[-–—]\s*\d{1,3}[abc]?)((?:\s*,\s*\d{1,3})+)$/i
      );
      if (pluralPsalmSplit) {
        mainText = pluralPsalmSplit[1];
        endAfterMain = match.index + mainText.length;
      }
    }

    const bookEndIdx = mainText.indexOf(match[2], match[1].length);
    const numericBody = mainText.slice(bookEndIdx).trim();
    const parsedMain = parseCitationBody(bookDef, mainText, numericBody);

    const maxChapters = BOOK_MAX_CHAPTERS[bookDef.code] ?? 150;
    if (
      !bookDef.singleChapter &&
      (parsedMain.startChapter < 1 ||
        parsedMain.startChapter > maxChapters ||
        (parsedMain.endChapter ?? parsedMain.startChapter) > maxChapters)
    ) {
      continue;
    }

    if (match.index > cursor) {
      segments.push({ type: 'text', text: input.slice(cursor, match.index) });
    }

    const hasVerseInFirst =
      /^\d{1,3}\s*[:.]/.test(numericBody) || /^\d{1,3}\s*\(\s*v\.?/i.test(numericBody);

    segments.push({
      type: 'link',
      text: mainText,
      reference: mainText,
      bookCode: bookDef.code,
      chapter: parsedMain.startChapter,
      parsed: parsedMain,
    });

    cursor = endAfterMain;

    if (!bookDef.singleChapter) {
      let allowBareChapterAfterComma = !hasVerseInFirst || isPluralPsalms;
      while (cursor < input.length) {
        const rest = input.slice(cursor);
        const commaMatch = rest.match(TRAILING_COMMA_ITEM_RE);
        const semiMatch = !commaMatch ? rest.match(TRAILING_SEMI_ITEM_RE) : null;
        const contMatch = commaMatch || semiMatch;
        if (!contMatch) break;

        const sep = contMatch[1];
        const item = contMatch[2];
        const itemHasVerse = /^\d{1,3}\s*[:.]/.test(item) || /^\d{1,3}\s*\(\s*v\.?/i.test(item);
        const itemFirstNum = Number(item.match(/^\d{1,3}/)?.[0] || 0);

        if (commaMatch && !itemHasVerse && !allowBareChapterAfterComma) {
          break;
        }
        if (itemFirstNum < 1 || itemFirstNum > maxChapters) break;

        const afterItemStart = rest.slice(sep.length);
        const startsNumberedBook =
          /^(?:[123][ºª]?\s*(?:Samuel|Reis|Crônicas|Cronicas|Coríntios|Corintios|Tessalonicenses|Timóteo|Timoteo|Pedro|João|Joao|Sm|Rs|Cr|Co|Ts|Tm|Pe|Jo|Cor|Ped|Tim|Tess|Tes))\b/i.test(
            afterItemStart
          );
        if (startsNumberedBook) break;

        const fullRefLabel = `${bookDef.name} ${item}`;
        const parsedCont = parseCitationBody(bookDef, fullRefLabel, item);

        segments.push({ type: 'text', text: sep });
        segments.push({
          type: 'link',
          text: item,
          reference: fullRefLabel,
          bookCode: bookDef.code,
          chapter: parsedCont.startChapter,
          parsed: parsedCont,
        });

        cursor += sep.length + item.length;
        if (!itemHasVerse) allowBareChapterAfterComma = true;
      }
    }
  }

  if (cursor < input.length) {
    segments.push({ type: 'text', text: input.slice(cursor) });
  }

  return segments;
}

export function parseBibleReferences(input: string): BiblicalReference[] {
  const segments = tokenizeBibleReferences(input);
  const refs: BiblicalReference[] = [];
  for (const seg of segments) {
    if (seg.type === 'link') {
      refs.push(seg.parsed);
    }
  }
  return refs;
}

export function extractPsalmNumbersFromReferences(refs: BiblicalReference[]): number[] {
  const nums: number[] = [];
  const seen = new Set<number>();
  for (const ref of refs) {
    if (ref.bookCode !== 'PSA') continue;
    for (const r of ref.ranges) {
      if (r.chapter >= 1 && r.chapter <= 150 && !seen.has(r.chapter)) {
        seen.add(r.chapter);
        nums.push(r.chapter);
      }
    }
  }
  return nums;
}
