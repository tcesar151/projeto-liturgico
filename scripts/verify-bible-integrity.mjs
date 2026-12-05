import fs from 'node:fs';
import path from 'node:path';

const EXPECTED_CHAPTERS = {
  GEN: 50, EXO: 40, LEV: 27, NUM: 36, DEU: 34, JOS: 24, JDG: 21, RUT: 4,
  '1SA': 31, '2SA': 24, '1KI': 22, '2KI': 25, '1CH': 29, '2CH': 36, EZR: 10, NEH: 13, EST: 10,
  JOB: 42, PSA: 150, PRO: 31, ECC: 12, SNG: 8, ISA: 66, JER: 52, LAM: 5, EZK: 48, DAN: 12,
  HOS: 14, JOL: 3, AMO: 9, OBA: 1, JON: 4, MIC: 7, NAM: 3, HAB: 3, ZEP: 3, HAG: 2, ZEC: 14, MAL: 4,
  MAT: 28, MRK: 16, LUK: 24, JHN: 21, ACT: 28, ROM: 16, '1CO': 16, '2CO': 13, GAL: 6, EPH: 6,
  PHP: 4, COL: 4, '1TH': 5, '2TH': 3, '1TI': 6, '2TI': 4, TIT: 3, PHM: 1, HEB: 13, JAS: 5,
  '1PE': 5, '2PE': 3, '1JN': 5, '2JN': 1, '3JN': 1, JUD: 1, REV: 22,
};

// Contagem canônica de versículos por Salmo na ARA (Salmos 1 a 150)
const EXPECTED_PSALM_VERSES = [
  6, 12, 8, 8, 12, 10, 17, 9, 20, 18, 7, 8, 6, 7, 5, 11, 15, 50, 14, 9,
  13, 31, 6, 10, 22, 12, 14, 9, 11, 12, 24, 11, 22, 22, 28, 12, 40, 22, 13, 17,
  13, 11, 5, 26, 17, 11, 9, 14, 20, 23, 19, 9, 6, 7, 23, 13, 11, 11, 17, 12,
  8, 12, 11, 10, 13, 20, 7, 35, 36, 5, 24, 20, 28, 23, 10, 12, 20, 72, 13, 19,
  16, 8, 18, 12, 13, 17, 7, 18, 52, 17, 16, 15, 5, 23, 11, 13, 12, 9, 9, 5,
  8, 28, 22, 35, 45, 48, 43, 13, 31, 7, 10, 10, 9, 8, 18, 19, 2, 29, 176, 7,
  8, 9, 4, 8, 5, 6, 5, 6, 8, 8, 3, 18, 3, 3, 21, 26, 9, 8, 24, 13,
  10, 7, 12, 15, 21, 10, 20, 14, 9, 6,
];

const KEY_PSALMS = [23, 34, 80, 82, 83, 84, 85, 100, 101, 102];

const jsonPath = path.resolve(process.cwd(), 'public/data/biblia-ara.json');
const bible = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

let booksFound = 0;
const missingBooks = [];
const chapterMismatches = [];
let totalChapters = 0;
let totalVerses = 0;
const emptyVerses = [];
const internalGaps = [];
const psalmMismatches = [];
const psalmMissingVerses = [];
const gluedWords = [];

for (const [code, expChaps] of Object.entries(EXPECTED_CHAPTERS)) {
  const book = bible[code];
  if (!book || !book.chapters) {
    missingBooks.push(code);
    continue;
  }
  booksFound++;
  const chapKeys = Object.keys(book.chapters);
  totalChapters += chapKeys.length;
  if (chapKeys.length !== expChaps) {
    chapterMismatches.push({ code, found: chapKeys.length, expected: expChaps });
  }

  for (const [cStr, verses] of Object.entries(book.chapters)) {
    const vNums = Object.keys(verses).map(Number).sort((a, b) => a - b);
    totalVerses += vNums.length;
    const maxV = vNums.length > 0 ? vNums[vNums.length - 1] : 0;
    const missingInChap = [];
    for (let v = 1; v <= maxV; v++) {
      if (verses[String(v)] === undefined) {
        missingInChap.push(v);
      }
    }
    if (missingInChap.length > 0) {
      internalGaps.push({ ref: `${code} ${cStr}`, missing: missingInChap });
    }

    for (const [vStr, text] of Object.entries(verses)) {
      if (typeof text !== 'string' || text.trim().length === 0) {
        emptyVerses.push(`${code} ${cStr}:${vStr}`);
        continue;
      }
      if (/SENHOR[a-zà-ú]|DEUS[a-zà-ú]|seusrebentos|[a-zà-ú][A-ZÀ-Ú]|;;/.test(text)) {
        gluedWords.push(`${code} ${cStr}:${vStr}`);
      }
    }
  }
}

const psaChaps = bible.PSA?.chapters ?? {};
for (let p = 1; p <= 150; p++) {
  const ch = psaChaps[String(p)] ?? {};
  const expected = EXPECTED_PSALM_VERSES[p - 1];
  const missing = [];
  for (let v = 1; v <= expected; v++) {
    if (!ch[String(v)] || String(ch[String(v)]).trim() === '') {
      missing.push(v);
    }
  }
  if (Object.keys(ch).length !== expected || missing.length > 0) {
    psalmMismatches.push({ psalm: p, found: Object.keys(ch).length, expected, missing });
    psalmMissingVerses.push(...missing.map((v) => `Sl ${p}:${v}`));
  }
}

console.log('=== Verificacao de Integridade: public/data/biblia-ara.json ===');
console.log(`Livros presentes: ${booksFound}/66 (ausentes: ${missingBooks.length ? missingBooks.join(', ') : 'nenhum'})`);
console.log(`Capitulos presentes: ${totalChapters}/1189 (divergencias: ${chapterMismatches.length})`);
console.log(`Versiculos totais: ${totalVerses}`);
console.log(`Versiculos vazios: ${emptyVerses.length}`);
console.log(`Capitulos com saltos/lacunas internas: ${internalGaps.length}`);
console.log(`Salmos com divergencia de versiculos (1-150): ${psalmMismatches.length} (total de versiculos faltantes nos Salmos: ${psalmMissingVerses.length})`);
console.log(`Ocorrencias de palavras coladas / corrupcoes (ex: SENHORé, seusrebentos, ;;): ${gluedWords.length}`);

console.log('\nSalmos-chave verificados:');
for (const p of KEY_PSALMS) {
  const ch = psaChaps[String(p)] ?? {};
  const expected = EXPECTED_PSALM_VERSES[p - 1];
  const missing = [];
  for (let v = 1; v <= expected; v++) {
    if (!ch[String(v)]) missing.push(v);
  }
  console.log(`  Sl ${p}: ${Object.keys(ch).length}/${expected} versiculos${missing.length ? ` (faltando: ${missing.join(', ')})` : ' (OK)'}`);
}

const hasErrors =
  missingBooks.length > 0 ||
  chapterMismatches.length > 0 ||
  emptyVerses.length > 0 ||
  internalGaps.length > 0 ||
  psalmMismatches.length > 0 ||
  gluedWords.length > 0;

if (hasErrors) {
  console.log('\nRESULTADO: FALHA DE INTEGRIDADE');
  process.exit(1);
} else {
  console.log('\nRESULTADO: INTEGRIDADE 100% VERIFICADA (0 lacunas, 0 erros)');
}
