import { LECTIONARY_ENTRIES } from '../data/lectionary';
import { LectionaryEntry, Office } from '../data/types';
import { LiturgicalDayInfo } from './liturgicalCalendar';

export interface ParsedWeekdayReading {
  weekdayId: 'segunda' | 'terca' | 'quarta' | 'quinta' | 'sexta' | 'sabado';
  weekdayLabel: string;
  ano1: string;
  ano2: string;
}

export interface ParsedLectionaryDetails {
  id: string;
  weekTitle: string;
  cleanBody: string;
  coleta: string;
  anoA: string;
  anoB: string;
  anoC: string;
  genericReadings: string;
  catechism: string;
  confession: string;
  responsiveReading: string;
  weekdays: Partial<Record<ParsedWeekdayReading['weekdayId'], ParsedWeekdayReading>>;
}

const ENTRY_ANCHORS: Record<string, RegExp> = {
  'advento-1': /PRIMEIRO DOMINGO DO ADVENTO/i,
  'advento-2': /SEGUNDO DOMINGO DO ADVENTO/i,
  'advento-3': /TERCEIRO DOMINGO DO ADVENTO/i,
  'advento-4': /QUARTO DOMINGO DO ADVENTO/i,
  'natal-dia': /VÉSPERA DE NATAL/i,
  'natal-semana-1': /DOMINGO DEPOIS DO NATAL\s*\(/i,
  'natal-semana-2': /SEGUNDO DOMINGO DEPOIS DO NATAL/i,
  'epifania-dia': /EPIFANIA\s*\(6 de janeiro/i,
  'epifania-1': /PRIMEIRO DOMINGO DEPOIS DA EPIFANIA/i,
  'epifania-2': /SEGUNDO DOMINGO DEPOIS DA EPIFANIA/i,
  'epifania-3': /Terceiro Domingo depois da Epifania/i,
  'epifania-4': /QUARTO DOMINGO DEPOIS DA EPIFANIA/i,
  'epifania-apresentacao': /APRESENTAÇÃO DE CRISTO/i,
  'epifania-5': /QUINTO DOMINGO DEPOIS DA EPIFANIA/i,
  'epifania-6': /SEXTO DOMINGO DEPOIS DA EPIFANIA/i,
  'epifania-7': /SÉTIMO DOMINGO DEPOIS DA EPIFANIA/i,
  'epifania-8': /OITAVO DOMINGO DEPOIS DA EPIFANIA/i,
  'epifania-transfiguracao': /ÚLTIMO DOMINGO ANTES DA QUARESMA/i,
  'quaresma-cinzas': /Quarta-feira de Cinzas/i,
  'quaresma-1': /PRIMEIRO DOMINGO DA QUARESMA/i,
  'quaresma-anunciacao': /ANUNCIAÇÃO DO SENHOR/i,
  'quaresma-2': /SEGUNDO DOMINGO DA QUARESMA/i,
  'quaresma-3': /TERCEIRO DOMINGO DA QUARESMA/i,
  'quaresma-4': /Quarto Domingo da Quaresma/i,
  'quaresma-5': /QUINTO DOMINGO DA QUARESMA/i,
  'pascoa-ramos': /DOMINGO DE RAMOS/i,
  'pascoa-sexta-santa': /SEXTA-FEIRA SANTA\b/i,
  'pascoa-ressurreicao': /DOMINGO DE PÁSCOA\b/i,
  'pascoa-2': /2º DOMINGO DA PÁSCOA/i,
  'pascoa-3': /3º Domingo da Páscoa/i,
  'pascoa-4': /4º Domingo da Páscoa/i,
  'pascoa-5': /5º Domingo da Páscoa/i,
  'pascoa-6': /6º Domingo da Páscoa/i,
  'pascoa-ascensao': /ASCENSÃO\b/i,
  'pascoa-7': /SÉTIMO DOMINGO DA PÁSCOA|7º Domingo da Páscoa/i,
  'pascoa-pentecostes': /PENTECOSTES/i,
  'pascoa-trindade': /SANTÍSSIMA TRINDADE/i,
  'comum-proprio-1': /PRÓPRIO 1\b/i,
  'comum-proprio-2': /PRÓPRIO 2\b/i,
  'comum-proprio-3': /PRÓPRIO 3\b/i,
  'comum-proprio-4': /PRÓPRIO 4\b/i,
  'comum-visitacao': /VISITAÇÃO\b/i,
  'comum-proprio-5': /PRÓPRIO 5\b/i,
  'comum-proprio-6': /PRÓPRIO 6\b/i,
  'comum-proprio-7': /PRÓPRIO 7\b/i,
  'comum-proprio-8': /PRÓPRIO 8\b/i,
  'comum-proprio-9': /PRÓPRIO 9\b/i,
  'comum-proprio-10': /PRÓPRIO 10\b/i,
  'comum-proprio-11': /PRÓPRIO 11\b/i,
  'comum-proprio-12': /PRÓPRIO 12\b/i,
  'comum-proprio-13': /PRÓPRIO 13\b/i,
  'comum-transfiguracao': /TRANSFIGURAÇÃO DO SENHOR/i,
  'comum-proprio-14': /PRÓPRIO 14\b/i,
  'comum-proprio-15': /PRÓPRIO 15\b/i,
  'comum-proprio-16': /PRÓPRIO 16\b/i,
  'comum-proprio-17': /PRÓPRIO 17\b/i,
  'comum-proprio-18': /PRÓPRIO 18\b/i,
  'comum-proprio-19': /PRÓPRIO 19\b/i,
  'comum-redencao': /DIA DA REDENÇÃO|SANTA CRUZ/i,
  'comum-proprio-20': /PRÓPRIO 20\b/i,
  'comum-proprio-21': /PRÓPRIO 21\b/i,
  'comum-proprio-22': /PRÓPRIO 22\b/i,
  'comum-proprio-23': /PRÓPRIO 23\b/i,
  'comum-proprio-24': /PRÓPRIO 24\b/i,
  'comum-proprio-25': /PRÓPRIO 25\b/i,
  'comum-proprio-26': /PRÓPRIO 26\b/i,
  'comum-herois-fe': /DIA DOS HERÓIS DA FÉ/i,
  'comum-proprio-27': /PRÓPRIO 27\b/i,
  'comum-proprio-28': /PRÓPRIO 28\b/i,
  'comum-proprio-29': /PRÓPRIO 29\b/i,
};

function stitchAdjacentOverlaps(prevText: string, nextText: string): string {
  if (!prevText) return nextText;
  if (!nextText) return prevText;
  const maxCheck = Math.min(prevText.length, nextText.length, 3000);
  for (let len = maxCheck; len >= 40; len -= 1) {
    const suffix = prevText.slice(prevText.length - len);
    if (nextText.startsWith(suffix)) {
      return prevText + nextText.slice(len);
    }
  }
  const probe = nextText.slice(0, 80).trim();
  if (probe.length >= 30) {
    const idx = prevText.lastIndexOf(probe);
    if (idx !== -1 && prevText.length - idx < 3500) {
      return prevText.slice(0, idx) + nextText;
    }
  }
  return prevText + '\n' + nextText;
}

function getCleanEntryBody(index: number): string {
  const entry = LECTIONARY_ENTRIES[index];
  if (!entry) return '';
  const curText = entry.extraContent || '';
  const prevText = index > 0 ? LECTIONARY_ENTRIES[index - 1].extraContent || '' : '';
  const nextText =
    index + 1 < LECTIONARY_ENTRIES.length ? LECTIONARY_ENTRIES[index + 1].extraContent || '' : '';

  const ownAnchor = ENTRY_ANCHORS[entry.id];
  const nextEntry = index + 1 < LECTIONARY_ENTRIES.length ? LECTIONARY_ENTRIES[index + 1] : null;
  const nextAnchor = nextEntry ? ENTRY_ANCHORS[nextEntry.id] : null;

  let startSlice = curText;
  const ownMatch = ownAnchor ? curText.match(ownAnchor) : null;

  if (ownMatch && ownMatch.index !== undefined) {
    startSlice = curText.slice(ownMatch.index);
  } else if (ownAnchor && prevText) {
    const prevMatch = prevText.match(ownAnchor);
    if (prevMatch && prevMatch.index !== undefined) {
      startSlice = stitchAdjacentOverlaps(prevText.slice(prevMatch.index), curText);
    }
  }

  if (nextAnchor) {
    const tailPart = startSlice.slice(25);
    const nextMatch = tailPart.match(nextAnchor);
    if (nextMatch && nextMatch.index !== undefined) {
      startSlice = startSlice.slice(0, 25 + nextMatch.index).trim();
    } else if (nextText) {
      const combinedWithNext = stitchAdjacentOverlaps(startSlice, nextText);
      const tailCombined = combinedWithNext.slice(25);
      const nextMatch2 = tailCombined.match(nextAnchor);
      if (nextMatch2 && nextMatch2.index !== undefined) {
        startSlice = combinedWithNext.slice(0, 25 + nextMatch2.index).trim();
      }
    }
  }

  return startSlice.trim();
}

const WEEKDAY_KEY_MAP: Record<string, { id: ParsedWeekdayReading['weekdayId']; label: string }> = {
  SEGUNDA: { id: 'segunda', label: 'Segunda-feira' },
  TERCA: { id: 'terca', label: 'Terça-feira' },
  QUARTA: { id: 'quarta', label: 'Quarta-feira' },
  QUINTA: { id: 'quinta', label: 'Quinta-feira' },
  SEXTA: { id: 'sexta', label: 'Sexta-feira' },
  SABADO: { id: 'sabado', label: 'Sábado' },
};

function normUpperKey(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
}

function cleanInlineMarkers(s: string): string {
  return s.replace(/^[•\s]+/, '').replace(/\s+/g, ' ').trim();
}

function extractColetaFromSection(readingsSection: string): string {
  if (!readingsSection) return '';

  const stopRe =
    /(?=\n?\s*(?:[•\s]*Ano\s+[ABC]\b|ANO\s+[ABC]\s*:|Ano\s+1\s+e\s+Ano\s+2|Ano\s+A,\s*B\s+e\s+C|Leituras(?:\s+(?:bíblicas|principais))?\s*:|CATECISMO|Catecismo|SEGUNDA\s+CONF|CONFISSÃO|Confissão\s+(?:de|Belga|Escocesa|Helvética|La\s+Rochelle)|TRINTA|Cânones|DECLARAÇÃO\s+DA\s+FRATERNIDADE|Dirigente:|SEGUNDA-FEIRA:|Números\s+6\.22|Isaías\s+60\.1|$))/;

  const m = readingsSection.match(
    new RegExp(`\\b(?:Coletas?(?:\\s*\\(oração\\))?)\\s*:\\s*([\\s\\S]*?)${stopRe.source}`, 'i')
  );
  if (m && m[1].trim().length >= 15) {
    return m[1]
      .replace(/Amém\.\s+(?=Deus\s+(?:Todo-poderoso|misericordioso))/g, 'Amém.\n\n')
      .trim();
  }
  const m2 = readingsSection.match(
    new RegExp(`\\bColeta\\s+([\\s\\S]*?)${stopRe.source}`, 'i')
  );
  if (m2 && m2[1].trim().length >= 15) {
    return m2[1]
      .replace(/Amém\.\s+(?=Deus\s+(?:Todo-poderoso|misericordioso))/g, 'Amém.\n\n')
      .trim();
  }
  return '';
}

function parseTopBlockFields(
  topBlock: string,
  entryFallback?: LectionaryEntry
): Pick<
  ParsedLectionaryDetails,
  'coleta' | 'anoA' | 'anoB' | 'anoC' | 'genericReadings' | 'catechism' | 'confession' | 'responsiveReading'
> {
  // 1. Responsive reading
  let responsiveReading = '';
  let preResponsive = topBlock;
  const dirMatch = topBlock.match(/(?:^|\n|\s)(Dirigente\s*:)/);
  if (dirMatch && dirMatch.index !== undefined) {
    const startIdx = topBlock.indexOf('Dirigente:', dirMatch.index);
    if (startIdx !== -1) {
      responsiveReading = topBlock
        .slice(startIdx)
        .replace(/\s+(Congregação:|Dirigente:|Todos:)/g, '\n$1')
        .trim();
      preResponsive = topBlock.slice(0, startIdx).trim();
    }
  }

  // 2. Catechism & Confession
  const catechismRegex =
    /(?:\(?\s*(?:Pergunta(?:\s+\d+)?\s+d[eo]\s+)?(?:Breve\s+)?Catecismo\b[^.\n]*(?:\)|:)?|CATECISMO\b[^\n]*|PERGUNTA\s+70\.\s*CATECISMO[^\n]*)/i;
  const confessionRegex =
    /(?:Confissão\s+(?:de\s+Westminster|Belga|Escocesa|(?:de\s+)?La\s+Rochelle|de\s+Genebra)|Segunda\s+Confissão\s+Helvética|CONFISSÃO\s+(?:DE\s+WESTMINSTER|BELGA|ESCOCESA|(?:DE\s+)?LA\s+ROCHELLE)|SEGUNDA\s+CONFISSÃO\s+HELVÉTICA|TRINTA\s+E\s+NOVE\s+ARTIGOS|Trinta\s+e\s+Nove\s+Artigos|Cânones\s+de\s+Dort|CÂNONES\s+DE\s+DORT|DECLARAÇÃO\s+DA\s+FRATERNIDADE\s+MUNDIAL)/;

  const catMatch = preResponsive.match(catechismRegex);
  const confMatch = preResponsive.match(confessionRegex);

  const catIdx = catMatch && catMatch.index !== undefined ? catMatch.index : -1;
  const confIdx = confMatch && confMatch.index !== undefined ? confMatch.index : -1;

  const splitPoints: { kind: 'cat' | 'conf'; idx: number }[] = [];
  if (catIdx !== -1) splitPoints.push({ kind: 'cat', idx: catIdx });
  if (confIdx !== -1) splitPoints.push({ kind: 'conf', idx: confIdx });
  splitPoints.sort((a, b) => a.idx - b.idx);

  let readingsSection = preResponsive;
  let catechism = '';
  let confession = '';

  if (splitPoints.length > 0) {
    readingsSection = preResponsive.slice(0, splitPoints[0].idx).trim();
    for (let s = 0; s < splitPoints.length; s++) {
      const curP = splitPoints[s];
      const endP = s + 1 < splitPoints.length ? splitPoints[s + 1].idx : preResponsive.length;
      const chunk = preResponsive.slice(curP.idx, endP).trim();
      if (curP.kind === 'cat') catechism = chunk;
      else confession = chunk;
    }
  }

  // 3. Coleta
  const coleta = extractColetaFromSection(readingsSection);

  // 4. Readings (Ano A/B/C or Generic)
  const extractYearLineFrom = (source: string, letter: 'A' | 'B' | 'C'): string => {
    const re = new RegExp(
      `(?:^|\\n|\\s)[•\\s]*Ano\\s+${letter}\\b(?!\\s*,\\s*[BC]\\b)(?:\\s*:\\s*|\\s+(?=(?:[1-3]\\s*)?[A-ZÀ-Ú]))([^\\n]+?)(?=\\s*(?:[•\\s]*Ano\\s+[ABC]\\b|\\(?Pergunta(?:\\s+\\d+)?\\s+d[eo]\\s+(?:Breve\\s+)?Catecismo|\\(?CATECISMO|\\(?Breve\\s+Catecismo|CONFISSÃO|Segunda\\s+Confissão|TRINTA\\s+E\\s+NOVE|CÂNONES|Cânones|DECLARAÇÃO\\s+DA\\s+FRATERNIDADE|\\n|$))`,
      'i'
    );
    const m = source.match(re);
    if (m) return cleanInlineMarkers(m[1]);
    return '';
  };

  let anoA = extractYearLineFrom(readingsSection, 'A');
  let anoB = extractYearLineFrom(readingsSection, 'B');
  let anoC = extractYearLineFrom(readingsSection, 'C');

  // Some entries (e.g. Sexta-Feira Santa, Páscoa) place Ano A/B/C right after Catechism
  if (!anoA && !anoB && !anoC && preResponsive !== readingsSection) {
    anoA = extractYearLineFrom(preResponsive, 'A');
    anoB = extractYearLineFrom(preResponsive, 'B');
    anoC = extractYearLineFrom(preResponsive, 'C');
  }

  if (catechism) {
    catechism = catechism
      .replace(/(?:^|\n)\s*[•\s]*Ano\s+A\b[\s\S]*$/i, '')
      .replace(/(?:^|\n)\s*[•\s]*Leituras\s*:[\s\S]*$/i, '')
      .replace(/^\(/, '')
      .replace(/\s+(Pergunta\b|R:|Resposta:|P:)/g, '\n$1')
      .trim();
  }

  let genericReadings = '';
  if (!anoA && !anoB && !anoC) {
    const cleanGen = (s: string) =>
      cleanInlineMarkers(s).replace(/\s+(Comunhão\s+(?:Matutina|Vespertina)\s*:)/gi, '\n$1');

    const genMatch =
      readingsSection.match(/Leituras(?:\s+(?:Bíblicas|principais))?\s*:\s*([\s\S]+?)$/i) ||
      readingsSection.match(/Ano\s+1\s+e\s+Ano\s+2[^:]*:\s*([\s\S]+?)$/i) ||
      readingsSection.match(/Ano\s+A,\s*B\s+e\s+C\s*:?\s*([\s\S]+?)$/i);

    if (genMatch) {
      genericReadings = cleanGen(genMatch[1]);
    } else {
      const afterAmen = readingsSection.match(/Amém\.?\s*([^\n]+(?:\n[^\n]+)*)$/i);
      if (afterAmen && !/^\(Esta\s+oração/i.test(afterAmen[1].trim())) {
        genericReadings = cleanGen(afterAmen[1]);
      } else if (preResponsive !== readingsSection) {
        const genPostCat = preResponsive.match(
          /•\s*Leituras(?:\s+(?:Bíblicas|principais))?\s*:\s*([^\n]+)/i
        );
        if (genPostCat) {
          genericReadings = cleanGen(genPostCat[1]);
        }
      }
    }
  }

  const stripTrailingDocHeader = (raw: string) => {
    if (!raw) return '';
    return cleanInlineMarkers(
      raw
        .replace(/\(?(?:Breve\s+)?Catecismo[\s\S]*$/i, '')
        .replace(/CATECISMO[\s\S]*$/i, '')
        .replace(/(?:Segunda\s+)?Confissão[\s\S]*$/i, '')
        .replace(/TRINTA\s+E\s+NOVE[\s\S]*$/i, '')
        .replace(/Cânones[\s\S]*$/i, '')
        .replace(/COLETA[\s\S]*$/i, '')
    );
  };

  if (entryFallback && !genericReadings) {
    if (!anoA && entryFallback.anoA) anoA = stripTrailingDocHeader(entryFallback.anoA);
    if (!anoB && entryFallback.anoB) anoB = stripTrailingDocHeader(entryFallback.anoB);
    if (!anoC && entryFallback.anoC) anoC = stripTrailingDocHeader(entryFallback.anoC);
  }

  return {
    coleta,
    anoA,
    anoB,
    anoC,
    genericReadings,
    catechism,
    confession,
    responsiveReading,
  };
}

function parseWeekdaysBlock(weekdayBlock: string): ParsedLectionaryDetails['weekdays'] {
  const weekdays: ParsedLectionaryDetails['weekdays'] = {};
  if (!weekdayBlock) return weekdays;

  const dayRegex =
    /(SEGUNDA-FEIRA|TERÇA-FEIRA|QUARTA-FEIRA|QUINTA-FEIRA|SEXTA-FEIRA|SÁBADO)\s*:/gi;
  const matches: { day: string; idx: number; len: number }[] = [];
  let dm: RegExpExecArray | null;
  while ((dm = dayRegex.exec(weekdayBlock)) !== null) {
    matches.push({ day: dm[1], idx: dm.index, len: dm[0].length });
  }

  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const nextIdx = i + 1 < matches.length ? matches[i + 1].idx : weekdayBlock.length;
    const chunk = weekdayBlock.slice(cur.idx + cur.len, nextIdx).trim();
    const baseKey = normUpperKey(cur.day.split('-')[0]);
    const dayMeta = WEEKDAY_KEY_MAP[baseKey];
    if (!dayMeta) continue;

    const ano1Match = chunk.match(/ANO\s*1\s*:\s*([\s\S]*?)(?=ANO\s*2\s*:|$)/i);
    const ano2Match = chunk.match(/ANO\s*2\s*:\s*([\s\S]*?)$/i);

    weekdays[dayMeta.id] = {
      weekdayId: dayMeta.id,
      weekdayLabel: dayMeta.label,
      ano1: ano1Match ? cleanInlineMarkers(ano1Match[1]) : '',
      ano2: ano2Match ? cleanInlineMarkers(ano2Match[1]) : '',
    };
  }

  return weekdays;
}

function parseEntryDetails(index: number): ParsedLectionaryDetails {
  const entry = LECTIONARY_ENTRIES[index];
  let body = getCleanEntryBody(index);

  // Isolate Sexta-Feira Santa strictly before Páscoa Vigília Pascal
  if (entry.id === 'pascoa-sexta-santa') {
    const vigilIdx = body.search(/PÁSCOA\s+VIGÍLIA\s+PASCAL/i);
    if (vigilIdx > 0) {
      body = body.slice(0, vigilIdx).trim();
    }
  }

  const firstWeekdayMatch = body.match(
    /(?:^|\n|\s)(SEGUNDA-FEIRA|TERÇA-FEIRA|QUARTA-FEIRA|QUINTA-FEIRA|SEXTA-FEIRA|SÁBADO)\s*:/i
  );
  let topBlock =
    firstWeekdayMatch && firstWeekdayMatch.index !== undefined
      ? body.slice(0, firstWeekdayMatch.index).trim()
      : body;
  const weekdayBlock =
    firstWeekdayMatch && firstWeekdayMatch.index !== undefined
      ? body.slice(firstWeekdayMatch.index).trim()
      : '';

  // For natal-dia entry, isolate Véspera de Natal in default topBlock (Dec 25 has its own extractor)
  if (entry.id === 'natal-dia') {
    const xmasIdx = topBlock.search(/NATAL DE NOSSO SENHOR JESUS CRISTO/i);
    if (xmasIdx > 0) {
      topBlock = topBlock.slice(0, xmasIdx).trim();
    }
  }

  // For natal-semana-1, isolate 1º Domingo Depois do Natal before Circuncisão (Jan 1 has its own extractor)
  if (entry.id === 'natal-semana-1') {
    const circIdx = topBlock.search(/CIRCUNCISÃO DO SENHOR/i);
    if (circIdx > 0) {
      topBlock = topBlock.slice(0, circIdx).trim();
    }
  }

  // For pascoa-ramos, isolate Domingo de Ramos topBlock before Segunda-feira da Semana Santa
  if (entry.id === 'pascoa-ramos') {
    const monHolyIdx = topBlock.search(/Segunda-feira da Semana Santa/i);
    if (monHolyIdx > 0) {
      topBlock = topBlock.slice(0, monHolyIdx).trim();
    }
  }

  const topFields = parseTopBlockFields(topBlock, entry);

  let weekdays = parseWeekdaysBlock(weekdayBlock);

  // Weekdays between Dec 26 and Dec 31 belong to Natal Semana 1 (stored in the tail of natal-dia & head of natal-semana-1)
  if (entry.id === 'natal-semana-1' && Object.keys(weekdays).length === 0) {
    const xmasIdx = LECTIONARY_ENTRIES.findIndex((e) => e.id === 'natal-dia');
    if (xmasIdx !== -1) {
      const prevBody = getCleanEntryBody(xmasIdx);
      const wdMatch = prevBody.match(
        /(?:^|\n|\s)(SEGUNDA-FEIRA|TERÇA-FEIRA|QUARTA-FEIRA|QUINTA-FEIRA|SEXTA-FEIRA|SÁBADO)\s*:/i
      );
      if (wdMatch && wdMatch.index !== undefined) {
        weekdays = parseWeekdaysBlock(prevBody.slice(wdMatch.index).trim());
      }
    }
  }

  return {
    id: entry.id,
    weekTitle: entry.weekTitle,
    cleanBody: body,
    ...topFields,
    weekdays,
  };
}

const PARSED_CACHE = new Map<string, ParsedLectionaryDetails>();

export function getParsedLectionaryDetails(lectionaryId: string): ParsedLectionaryDetails | null {
  if (PARSED_CACHE.has(lectionaryId)) {
    return PARSED_CACHE.get(lectionaryId)!;
  }
  const idx = LECTIONARY_ENTRIES.findIndex((e) => e.id === lectionaryId);
  if (idx === -1) return null;
  const parsed = parseEntryDetails(idx);
  PARSED_CACHE.set(lectionaryId, parsed);
  return parsed;
}

export interface DailyOfficeLectionaryBundle {
  entry: LectionaryEntry;
  details: ParsedLectionaryDetails;
  contextTitle: string;
  isSunday: boolean;
  readingsLabel: string;
  primaryReadings: string;
  secondaryReadingsLabel?: string;
  secondaryReadings?: string;
  coleta: string;
  psalmMorning: string;
  psalmEvening: string;
  catechism: string;
  confession: string;
  responsiveReading: string;
  /** Fase 23 — modo cronológico: dia do plano (1–365) quando o bundle
   * foi montado para o ofício cronológico. Presente só nesse modo;
   * coleta, salmos do plano, documento confessional e leitura
   * responsiva vêm vazios, e `catechism` traz a pergunta do Pequeno
   * Catecismo Reformado em rotação pelo dia do plano. */
  cronologicoDia?: number;
  /** Fase 23 — referência do salmo próprio do ofício no modo
   * cronológico (ex.: "Salmo 121" no Ofício do Meio-Dia), quando o
   * ofício tem um. */
  salmoDoOficio?: string;
  /** Fase 23 — número da pergunta do Pequeno Catecismo Reformado em
   * `catechism`, no modo cronológico. */
  pequenoCatecismoNumero?: number;
}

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

const SEASONAL_TO_LECTIONARY_MAP: Record<string, string> = {
  'natal-vespera': 'natal-dia',
  'natal-circuncisao': 'natal-semana-1',
  'pascoa-segunda-santa': 'pascoa-ramos',
  'pascoa-terca-santa': 'pascoa-ramos',
  'pascoa-quarta-santa': 'pascoa-ramos',
  'pascoa-quinta-santa': 'pascoa-ramos',
  'comum-proprio-1nov': 'comum-herois-fe',
};

const HOLY_WEEK_MARKERS: Record<string, { regex: RegExp; title: string }> = {
  'pascoa-segunda-santa': {
    regex: /Segunda-feira da Semana Santa/i,
    title: 'Segunda-feira da Semana Santa',
  },
  'pascoa-terca-santa': {
    regex: /Terça-feira da Semana Santa/i,
    title: 'Terça-feira da Semana Santa',
  },
  'pascoa-quarta-santa': {
    regex: /Quarta-feira da Semana Santa/i,
    title: 'Quarta-feira da Semana Santa',
  },
  'pascoa-quinta-santa': {
    regex: /Quinta-feira da Semana Santa/i,
    title: 'Quinta-feira da Semana Santa',
  },
};

function extractChristmasDayDetails(details: ParsedLectionaryDetails): ParsedLectionaryDetails | null {
  const marker = /NATAL DE NOSSO SENHOR JESUS CRISTO/i;
  const idx = details.cleanBody.search(marker);
  if (idx === -1) return null;
  const slice = details.cleanBody.slice(idx);
  const firstWd = slice.search(
    /(?:^|\n|\s)(SEGUNDA-FEIRA|TERÇA-FEIRA|QUARTA-FEIRA|QUINTA-FEIRA|SEXTA-FEIRA|SÁBADO)\s*:/i
  );
  const top = firstWd !== -1 ? slice.slice(0, firstWd).trim() : slice.trim();
  const parsed = parseTopBlockFields(top);

  return {
    ...details,
    weekTitle: 'Natal de Nosso Senhor Jesus Cristo (25 de dezembro)',
    ...parsed,
    genericReadings: '',
    catechism: parsed.catechism || details.catechism,
    confession: parsed.confession || details.confession,
    responsiveReading: parsed.responsiveReading || details.responsiveReading,
  };
}

function extractCircumcisionDetails(details: ParsedLectionaryDetails): ParsedLectionaryDetails | null {
  const marker = /CIRCUNCISÃO DO SENHOR/i;
  const idx = details.cleanBody.search(marker);
  if (idx === -1) return null;
  const slice = details.cleanBody.slice(idx).trim();
  const parsed = parseTopBlockFields(slice);

  return {
    ...details,
    weekTitle: 'Circuncisão do Senhor (1º de janeiro)',
    ...parsed,
    weekdays: {},
  };
}

function extractEasterVigilDetails(): ParsedLectionaryDetails | null {
  const sextaIdx = LECTIONARY_ENTRIES.findIndex((e) => e.id === 'pascoa-sexta-santa');
  if (sextaIdx === -1) return null;
  const fullBody = getCleanEntryBody(sextaIdx);
  const vigilIdx = fullBody.search(/PÁSCOA\s+VIGÍLIA\s+PASCAL/i);
  if (vigilIdx === -1) return null;
  const slice = fullBody.slice(vigilIdx).trim();
  const parsed = parseTopBlockFields(slice);

  return {
    id: 'pascoa-vigilia-pascal',
    weekTitle: 'Sábado Santo — Vigília Pascal',
    cleanBody: slice,
    ...parsed,
    weekdays: {},
  };
}

function extractHolyWeekDayDetails(
  palmDetails: ParsedLectionaryDetails,
  seasonalOfficeId: string
): ParsedLectionaryDetails | null {
  const meta = HOLY_WEEK_MARKERS[seasonalOfficeId];
  if (!meta) return null;

  const startIdx = palmDetails.cleanBody.search(meta.regex);
  if (startIdx === -1) return null;

  const orderedMarkers = [
    /Segunda-feira da Semana Santa/i,
    /Terça-feira da Semana Santa/i,
    /Quarta-feira da Semana Santa/i,
    /Quinta-feira da Semana Santa/i,
  ];
  const myOrderIdx = Object.keys(HOLY_WEEK_MARKERS).indexOf(seasonalOfficeId);
  let endIdx = palmDetails.cleanBody.length;
  if (myOrderIdx >= 0 && myOrderIdx + 1 < orderedMarkers.length) {
    const nextMatchIdx = palmDetails.cleanBody
      .slice(startIdx + 10)
      .search(orderedMarkers[myOrderIdx + 1]);
    if (nextMatchIdx !== -1) {
      endIdx = startIdx + 10 + nextMatchIdx;
    }
  }

  const slice = palmDetails.cleanBody.slice(startIdx, endIdx).trim();
  const parsed = parseTopBlockFields(slice);

  return {
    ...palmDetails,
    weekTitle: meta.title,
    coleta: parsed.coleta,
    anoA: parsed.anoA,
    anoB: parsed.anoB,
    anoC: parsed.anoC,
    genericReadings: parsed.genericReadings,
    catechism: parsed.catechism,
    confession: parsed.confession,
    responsiveReading: parsed.responsiveReading,
    weekdays: {},
  };
}

export interface LectionarySubDayBlock {
  id: string;
  title: string;
  subtitle?: string;
  details: ParsedLectionaryDetails;
}

export function getLectionarySubDays(lectionaryId: string): LectionarySubDayBlock[] {
  const details = getParsedLectionaryDetails(lectionaryId);
  if (!details) return [];

  if (lectionaryId === 'natal-dia') {
    const blocks: LectionarySubDayBlock[] = [
      {
        id: 'natal-vespera',
        title: 'Véspera de Natal',
        subtitle: '24 de dezembro',
        details: {
          ...details,
          weekTitle: 'Véspera de Natal (24 de dezembro)',
          weekdays: {},
        },
      },
    ];
    const xmasDay = extractChristmasDayDetails(details);
    if (xmasDay) {
      blocks.push({
        id: 'natal-dia',
        title: 'Natal de Nosso Senhor Jesus Cristo',
        subtitle: '25 de dezembro',
        details: { ...xmasDay, weekdays: {} },
      });
    }
    return blocks;
  }

  if (lectionaryId === 'natal-semana-1') {
    const blocks: LectionarySubDayBlock[] = [
      {
        id: 'natal-semana-1',
        title: details.weekTitle,
        subtitle: '26 a 31 de dezembro',
        details,
      },
    ];
    const circ = extractCircumcisionDetails(details);
    if (circ) {
      blocks.push({
        id: 'natal-circuncisao',
        title: 'Circuncisão do Senhor',
        subtitle: '1º de janeiro',
        details: circ,
      });
    }
    return blocks;
  }

  if (lectionaryId === 'pascoa-ramos') {
    const blocks: LectionarySubDayBlock[] = [
      {
        id: 'pascoa-ramos',
        title: 'Domingo de Ramos',
        subtitle: 'Abertura da Semana Santa',
        details,
      },
    ];
    for (const hwId of Object.keys(HOLY_WEEK_MARKERS)) {
      const hw = extractHolyWeekDayDetails(details, hwId);
      if (hw) {
        blocks.push({
          id: hwId,
          title: hw.weekTitle,
          subtitle: 'Semana Santa',
          details: hw,
        });
      }
    }
    return blocks;
  }

  if (lectionaryId === 'pascoa-sexta-santa') {
    const blocks: LectionarySubDayBlock[] = [
      {
        id: 'pascoa-sexta-santa',
        title: 'Sexta-Feira Santa',
        subtitle: 'Paixão do Senhor',
        details,
      },
    ];
    const vigil = extractEasterVigilDetails();
    if (vigil) {
      blocks.push({
        id: 'pascoa-vigilia-pascal',
        title: 'Sábado Santo — Vigília Pascal',
        subtitle: 'Noite da Ressurreição',
        details: vigil,
      });
    }
    return blocks;
  }

  return [
    {
      id: details.id,
      title: details.weekTitle,
      details,
    },
  ];
}

function buildBundleFromDetails(
  entry: LectionaryEntry,
  rawDetails: ParsedLectionaryDetails,
  contextTitle: string,
  dayInfo: LiturgicalDayInfo,
  seasonalIdForReadings: string,
  useTodayWeekdayReadings: boolean
): DailyOfficeLectionaryBundle {
  let details = rawDetails;

  if (seasonalIdForReadings === 'natal-dia') {
    const xmasDay = extractChristmasDayDetails(details);
    if (xmasDay) details = xmasDay;
  } else if (seasonalIdForReadings === 'natal-circuncisao') {
    const circ = extractCircumcisionDetails(details);
    if (circ) details = circ;
  } else if (dayInfo.weekTitle === 'Sábado Santo' && seasonalIdForReadings === 'pascoa-sexta-santa') {
    const vigil = extractEasterVigilDetails();
    if (vigil) details = vigil;
  } else if (HOLY_WEEK_MARKERS[seasonalIdForReadings]) {
    const hwDay = extractHolyWeekDayDetails(details, seasonalIdForReadings);
    if (hwDay) details = hwDay;
  }

  const isSunday = dayInfo.weekdayId === 'domingo';
  const isFeastDay = FEAST_SEASONAL_IDS.has(seasonalIdForReadings);

  let readingsLabel = '';
  let primaryReadings = '';
  let secondaryReadingsLabel: string | undefined;
  let secondaryReadings: string | undefined;

  if (!useTodayWeekdayReadings || dayInfo.weekdayId === 'domingo' || isFeastDay) {
    const yearMap: Record<'A' | 'B' | 'C', string> = {
      A: details.anoA,
      B: details.anoB,
      C: details.anoC,
    };
    const activeSun = yearMap[dayInfo.liturgicalYear] || details.genericReadings;
    readingsLabel = details.genericReadings
      ? `Leituras Bíblicas (${contextTitle})`
      : isSunday || !useTodayWeekdayReadings
      ? `Leituras Bíblicas (Ano ${dayInfo.liturgicalYear})`
      : `Leituras Bíblicas de Hoje (${contextTitle} · Ano ${dayInfo.liturgicalYear})`;
    primaryReadings = activeSun;
  } else {
    const wd = details.weekdays[dayInfo.weekdayId];
    if (wd && (wd.ano1 || wd.ano2)) {
      const activeIs1 = dayInfo.dailyCycleYear === 1;
      readingsLabel = `Leituras de ${wd.weekdayLabel} · Ano ${dayInfo.dailyCycleYear} (Ciclo Diário)`;
      primaryReadings = activeIs1 ? wd.ano1 || wd.ano2 : wd.ano2 || wd.ano1;
      const otherYear = activeIs1 ? 2 : 1;
      const otherText = activeIs1 ? wd.ano2 : wd.ano1;
      if (otherText) {
        secondaryReadingsLabel = `Leituras de ${wd.weekdayLabel} · Ano ${otherYear}`;
        secondaryReadings = otherText;
      }
    } else {
      const yearMap: Record<'A' | 'B' | 'C', string> = {
        A: details.anoA,
        B: details.anoB,
        C: details.anoC,
      };
      const fallback = yearMap[dayInfo.liturgicalYear] || details.genericReadings;
      readingsLabel = details.genericReadings
        ? 'Leituras Bíblicas da Celebração'
        : `Leituras da Semana (Ano ${dayInfo.liturgicalYear})`;
      primaryReadings = fallback;
    }
  }

  return {
    entry,
    details,
    contextTitle,
    isSunday,
    readingsLabel,
    primaryReadings,
    secondaryReadingsLabel,
    secondaryReadings,
    coleta: details.coleta,
    psalmMorning: dayInfo.psalmPlanDay.morning,
    psalmEvening: dayInfo.psalmPlanDay.evening,
    catechism: details.catechism,
    confession: details.confession,
    responsiveReading: details.responsiveReading,
  };
}

export function getDailyLectionaryBundle(
  dayInfo: LiturgicalDayInfo
): DailyOfficeLectionaryBundle | null {
  const entry =
    LECTIONARY_ENTRIES.find((e) => e.id === dayInfo.lectionaryId) || LECTIONARY_ENTRIES[0];
  if (!entry) return null;

  const details = getParsedLectionaryDetails(entry.id);
  if (!details) return null;

  return buildBundleFromDetails(
    entry,
    details,
    dayInfo.weekTitle,
    dayInfo,
    dayInfo.seasonalOfficeId,
    true
  );
}

export function getLectionaryBundleForOffice(
  office: Office,
  dayInfo: LiturgicalDayInfo
): DailyOfficeLectionaryBundle | null {
  // For daily/weekly/family offices OR today's current seasonal office, return today's complete bundle
  if (office.group !== 'estacao' || office.id === dayInfo.seasonalOfficeId) {
    return getDailyLectionaryBundle(dayInfo);
  }

  // For any specific seasonal office opened from the Estações catalog, load its matching Lectionary entry
  const targetLectId = SEASONAL_TO_LECTIONARY_MAP[office.id] || office.id;
  const entry = LECTIONARY_ENTRIES.find((e) => e.id === targetLectId);
  if (!entry) {
    return getDailyLectionaryBundle(dayInfo);
  }

  const details = getParsedLectionaryDetails(entry.id);
  if (!details) {
    return getDailyLectionaryBundle(dayInfo);
  }

  return buildBundleFromDetails(
    entry,
    details,
    office.title,
    dayInfo,
    office.id,
    false
  );
}
