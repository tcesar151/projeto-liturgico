import { SEASONAL_OFFICES } from '../data/officesSeasonal';
import { BiblicalReading, LocalBibleDataset, Office } from '../data/types';
import { resolveReadingListFromText } from './bibleRepository';
import { STANDARD_LITURGICAL_FALLBACKS } from './confessionalLinks';
import { DailyOfficeLectionaryBundle } from './lectionaryDetails';
import { LiturgicalSymbolId } from '../components/LiturgicalSymbols';

export type CanonicalLiturgicalStepKey =
  | 'invocacao'
  | 'confissao'
  | 'iluminacao'
  | 'palavra'
  | 'lectio'
  | 'credo'
  | 'pai-nosso'
  | 'intercessao';

export type LiturgicalStepKey = CanonicalLiturgicalStepKey | 'louvor' | 'encerramento';

export interface LiturgicalFlowStep {
  stepNumber: number;
  key: LiturgicalStepKey;
  title: string;
  symbol: LiturgicalSymbolId;
  content: string;
  rubric?: string;
}

export interface StructuredLiturgicalOffice {
  office: Office;
  steps: LiturgicalFlowStep[];
  /** True when the office's own Step 2 already embeds the full 10 commandments directly */
  hasEmbeddedDecalogue: boolean;
  readings: BiblicalReading[];
}

const STEP_META: Record<
  CanonicalLiturgicalStepKey,
  { number: number; title: string; symbol: LiturgicalSymbolId; defaultRubric: string }
> = {
  invocacao: {
    number: 1,
    title: 'Invocação & Louvor Inicial',
    symbol: 'triqueta',
    defaultRubric: '[*Aquiete o coração diante de Deus Trino e inicie em reverência e louvor.*]',
  },
  confissao: {
    number: 2,
    title: 'Lei de Deus & Confissão de Pecados',
    symbol: 'sarca-ardente',
    defaultRubric:
      '[*Pausa para exame de consciência, arrependimento sincero e confiança no perdão de Cristo.*]',
  },
  iluminacao: {
    number: 3,
    title: 'Oração por Iluminação',
    symbol: 'pomba-espirito',
    defaultRubric: '[*Peça a iluminação do Espírito Santo antes de abrir as Escrituras.*]',
  },
  palavra: {
    number: 4,
    title: 'BLOCO DE LEITURAS DA PALAVRA',
    symbol: 'biblia-aberta',
    defaultRubric:
      '[*Leia com atenção as Escrituras, os Salmos, a Coleta e os documentos da fé nesta sequência.*]',
  },
  lectio: {
    number: 5,
    title: 'Lectio Divina Reformada',
    symbol: 'biblia-aberta',
    defaultRubric: '[*Medite calmamente nas leituras do dia seguindo os seis passos indutivos abaixo.*]',
  },
  credo: {
    number: 6,
    title: 'Afirmação de Fé Credal (“Cremos…”)',
    symbol: 'cruz-celta',
    defaultRubric: '[*Professe com fé a verdade cristã em união com a Igreja de todos os tempos.*]',
  },
  'pai-nosso': {
    number: 7,
    title: 'Oração do Pai Nosso',
    symbol: 'triqueta',
    defaultRubric: '[*Ore pausadamente a oração que o Senhor Jesus ensinou aos seus discípulos.*]',
  },
  intercessao: {
    number: 8,
    title: 'Intercessão & Oração Final de Dedicação e Envio',
    symbol: 'alpha-omega',
    defaultRubric: '[*Interceda pela Igreja, família e próximo, consagrando o restante do dia a Deus.*]',
  },
};

function stripPdfArtifacts(raw: string): string {
  return raw
    .replace(/\(\s*COR\s+LITÚRGICA[^)]*\)/gi, '')
    .replace(/\bLITÚRGICA:\s*[A-ZÀ-Ú/\s]+\)?/gi, '')
    .replace(/^DOURADO\)\s*/gim, '')
    .replace(/\s*\(\s*(?:418|411|174|448)\s*\)/g, '')
    .replace(
      /OFÍCIOS\s+DO\s+TEMPO\s+(?:DO\s+|DA\s+|E\s+)?[A-ZÀ-Ú\s]+\.?(?:\s*\([^)]*\))?/gi,
      ''
    )
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function normalizeRubricBrackets(text: string): string {
  return text.replace(/\[([^\[\]]+)\]/g, (_m, inner: string) => {
    const cleaned = inner.replace(/^\*+|\*+$/g, '').trim();
    if (!cleaned) return '';
    return `[*${cleaned}*]`;
  });
}

/**
 * Rubricas `[*...*]` partidas em vários parágrafos pelo texto extraído
 * do PDF (ex.: a intercessão longa de um ofício, com a abertura `[*` num
 * parágrafo e o fecho `*]` noutro). O `LiturgicalText` divide o conteúdo
 * por quebras de linha, por isso a rubrica aparecia com os marcadores
 * literais `[*` e `*]` soltos, fora do cartão de rubrica. Junta as linhas
 * internas da rubrica num só parágrafo, sem tocar no texto.
 */
function joinMultilineRubrics(text: string): string {
  return text.replace(/\[\*[\s\S]*?\*\]/g, (rubric) => rubric.replace(/\s*\n+\s*/g, ' '));
}

/**
 * Colchete de fecho órfão — ex.: rubrica cuja abertura se perdeu na
 * extração do PDF ("...consolação do Salvador\nque sofreu em nosso
 * lugar]."). Sem `[` no mesmo parágrafo, o `]` ficava visível como texto
 * solto. Remove-o; parágrafos que contêm `[` não são tocados.
 */
function dropStrayClosingBrackets(text: string): string {
  return text
    .split('\n')
    .map((line) => (line.includes(']') && !line.includes('[') ? line.replace(/\]/g, '') : line))
    .join('\n');
}

function formatReadableLiturgicalText(text: string): string {
  let s = stripPdfArtifacts(text);
  const labels = [
    'Oração do Dia(?![\\p{L}\\d])',
    '(?:\\d+\\.\\s*)?INVOCAÇÃO E LOUVOR:?',
    'Invocação(?![\\p{L}\\d])',
    '(?:\\d+\\.\\s*)?CONFISSÃO E (?:CERTEZA DO PERDÃO|COMINAÇÃO|GRAÇA|PECADO):?',
    'CHAMADA À CONFISSÃO:?',
    'Chamada à confissão:?',
    'CONFISSÃO DE PECADOS:?',
    'Confissão de pecados:?',
    'Confissão:',
    'KYRIE(?![\\p{L}\\d])',
    'Kyrie(?![\\p{L}\\d])',
    'CERTEZA DO PERDÃO:?',
    'Certeza do perdão:?',
    'GRATIDÃO:?',
    'Gratidão:?',
    '(?:\\d+\\.\\s*)?ESCUTA DA PALAVRA:?',
    'Oração de [Ii]luminação:?',
    'ILUMINAÇÃO:?',
    'Iluminação:?',
    'Antes das leituras [Bb]íblicas:',
    'Roteiro de meditação indutiva[^:]*:',
    'Meditação [Ii]ndutiva:?',
    'Reflexão Indutiva:',
    'Lectio Divina:?',
    'AFIRMAÇÃO DE FÉ:?',
    'Afirmação de [Ff]é:?',
    'PAI NOSSO:?',
    'Pai Nosso:',
    '(?:\\d+\\.\\s*)?SÚPLICAS E (?:DEDICAÇÃO|ENTREGA):?',
    'Intercessão e [Ss]úplicas?:?',
    'Intercessão e Dedicação:?',
    'Dedicação final:?',
    'Dedicação:',
    'Salmo da noite\\s*\\(',
    'Conclusão(?![\\p{L}\\d])',
    'Cântico de Encerramento(?![\\p{L}\\d])',
  ];
  // A quebra vai ANTES de um eventual número ("2. Invocação..."), para o
  // número não ficar solto no fim do trecho anterior; e NÃO se insere
  // quebra quando o rótulo continua uma expressão da mesma linha
  // ("Versículo de Confissão:", "Oração de Iluminação", "CONFISSÃO E
  // CERTEZA DO PERDÃO") — nesses casos o carácter anterior ao espaço é
  // uma letra minúscula ou a conjunção "E". Também não se insere quebra
  // logo a seguir a um número ("2. | Invocação"): a quebra pertence
  // antes dele. Antes, a quebra caía a meio do título ("Versículo de" /
  // "Confissão:" em linhas separadas) e deixava o "2." solto no fim do
  // trecho anterior.
  const labelRe = new RegExp(
    `(?<!\\n)(?<![a-zà-ú])(?<!\\d\\.)(?<! E)\\s+(?=(?:\\d+\\.\\s*)?(?:${labels.join('|')}))`,
    'gu'
  );
  s = s.replace(labelRe, '\n\n');

  // Put numbered Decalogue & Lectio Divina items each on their own line
  s = s.replace(/(?<!\n)\s+(?=(?:10|[1-9])\|)/g, '\n');
  s = s.replace(
    /(?<!\n)\s+(?=(?:[1-6]\.\s*|[•●]\s*)(?:Observar|Observe|Compreender|Compreenda|Crer|Examinar-se|Examine-se|Autoexaminar|Praticar|Orar)\b)/gi,
    '\n'
  );
  s = s.replace(/(?<!\n)\s+(?=[•●]\s+)/g, '\n');

  // Unstick PDF-glued uppercase headings such as "ESCUTA DA PALAVRAEspírito" or "SÚPLICAS E DEDICAÇÃO["
  s = s.replace(/(ESCUTA\s+DA\s+PALAVRA):?(?=[A-ZÀ-Úa-zà-ú\[])/g, '$1\n');
  s = s.replace(/(SÚPLICAS\s+E\s+(?:DEDICAÇÃO|ENTREGA)):?(?=[A-ZÀ-Úa-zà-ú\[])/g, '$1\n');
  s = s.replace(/(Roteiro\s+de\s+meditação\s+indutiva[^:\n]*:)/gi, '\n\n$1');

  // Número solto numa linha só ("2." seguido do título na linha
  // seguinte): volta a juntar-se ao título, para não renderizar uma
  // linha só com o número. Cobre restos da extração do PDF e de quebras
  // inseridas acima.
  s = s.replace(/(^|\n)(\d{1,2}\.)\n+(?=[A-ZÀ-Ú"“\[])/g, '$1$2 ');

  s = normalizeRubricBrackets(s);
  s = joinMultilineRubrics(s);
  s = dropStrayClosingBrackets(s);
  return s.replace(/\n{3,}/g, '\n\n').trim();
}

function getCleanSeasonalRawText(officeId: string): string {
  const idx = SEASONAL_OFFICES.findIndex((o) => o.id === officeId);
  if (idx === -1) return '';

  const cur = SEASONAL_OFFICES[idx];
  const curRaw = cur.sections.map((s) => `${s.title}\n${s.content}`).join('\n');

  const startMarkerRe =
    /(?:OF[IÍ]CIO\s*(?:DEVOCIONAL|DA\s+SEMANA|DO\s+TEMPO|DA\s+QUARESMA|DA\s+EPIFANIA|DA\s+SEXTA|DA\s+QUARTA|DE\s+QUINTA|DA\s+NOITE|[-–—:])[^\n]*|(?:SEGUNDA|TERÇA|QUARTA|QUINTA)\s+SEMANA\s+DA\s+PÁSCOA[^\n]*|(?:1\.\s*)?PREPARAÇÃO(?![\p{L}\d])|1\.\s*Abertura(?![\p{L}\d]))/iu;

  let ownText = curRaw;
  const startMatch = curRaw.match(startMarkerRe);
  if (startMatch && startMatch.index !== undefined) {
    ownText = curRaw.slice(startMatch.index);
  }

  if (idx + 1 < SEASONAL_OFFICES.length) {
    const nextOffice = SEASONAL_OFFICES[idx + 1];
    const nextRaw = nextOffice.sections
      .map((s) => (s.title === 'Liturgia do Ofício' ? s.content : `${s.title}\n${s.content}`))
      .join('\n');

    const nextStartMatch = nextRaw.match(startMarkerRe);
    if (nextStartMatch && nextStartMatch.index !== undefined && nextStartMatch.index > 0) {
      const spilledTail = nextRaw.slice(0, nextStartMatch.index).trim();
      const cleanSpill = stripPdfArtifacts(spilledTail);
      if (cleanSpill.length > 5) {
        ownText = `${ownText}\n${cleanSpill}`;
      }
    }
  }

  ownText = ownText
    .replace(/^Liturgia do Ofício\s*\n*/i, '')
    .replace(/^(?:\(\s*COR\s+LITÚRGICA[^)]*\)\s*)+/i, '')
    .replace(/^OF[IÍ]CIO[^\n]*\n+/i, '')
    .replace(/^(?:SEGUNDA|TERÇA|QUARTA|QUINTA)\s+SEMANA\s+DA\s+PÁSCOA[^\n]*\n+/i, '');

  // Strip trailing next-office section headers or "DOMINGOS APÓS A TRINDADE" table headers leaked at the tail
  const trailingNextOfficeRe =
    /(?:\n|\s|:|•)+(?=(?:(?:•\s*)?DOMINGOS\s+APÓS\s+A\s+TRINDADE|OF[IÍ]CIO(?:S)?\s+(?:DE|DA|DO)\s+[A-ZÀ-Ú]|OF[IÍ]CIO\s*[-–—]\s*[A-ZÀ-Ú]))/;
  const trailingMatch = ownText.slice(120).match(trailingNextOfficeRe);
  if (trailingMatch && trailingMatch.index !== undefined) {
    ownText = ownText.slice(0, 120 + trailingMatch.index).trim();
  }

  return stripPdfArtifacts(ownText);
}

interface MarkerSplit {
  bucket: Exclude<CanonicalLiturgicalStepKey, 'palavra'>;
  idx: number;
}

/**
 * Títulos de secção do Guia que encabeçam um trecho de ofício, para
 * remover da frente de cada balde. A ordem importa: as formas completas
 * vêm antes das curtas, porque a alternativa curta (`CONFISSÃO`) é
 * prefixo da completa (`CONFISSÃO DE PECADOS`) — e, com a flag `i`, o
 * lookahead `[A-ZÀ-Ú]` a seguir casa também com minúsculas, por isso a
 * remoção ficava só com a primeira palavra e deixava o resto do título
 * como fragmento solto ("de Pecados e Certeza do Perdão.", "DE PECADOS",
 * "e Quietude"). Ver Fase 6, bug do screenshot de 2026-12-09 (Advento 2).
 */
const HEADING_STRIP_ALTERNATION = [
  'Liturgia\\s+do\\s+Ofício',
  'PREPARAÇÃO(?:\\s+E\\s+(?:LOUVOR|QUIETUDE))?',
  'Abertura(?:\\s+e\\s+Quietude)?',
  'INVOCAÇÃO\\s+E\\s+LOUVOR',
  'CONFISSÃO\\s+DE\\s+PECADOS(?:\\s+E\\s+CERTEZA\\s+DO\\s+PERDÃO)?\\.?',
  'Confissão\\s+de\\s+pecados(?:\\s+e\\s+Certeza\\s+do\\s+Perdão)?\\.?',
  'CONFISSÃO(?:\\s+E\\s+(?:GRAÇA|CERTEZA\\s+DO\\s+PERDÃO|COMINAÇÃO))?',
  'CONTRIÇÃO',
  'Momento\\s+da\\s+Palavra\\s+Iluminação',
  'ESCUTA\\s+DA\\s+PALAVRA(?:\\s+Iluminação)?',
  'Oração\\s+de\\s+Iluminação',
  'Oração\\s+por\\s+Iluminação',
  'PAI\\s+NOSSO(?:\\s+e\\s+Afirmação\\s+de\\s+Fé)?(?:\\s+PAI\\s+NOSSO)?',
  'AFIRMAÇÃO\\s+DE\\s+FÉ',
  'SÚPLICAS\\s+E\\s+(?:DEDICAÇÃO|ENTREGA)',
  'Intercessão\\s+e\\s+Dedicação',
].join('|');

/** Ofícios devocionais curtos (manhã e noite): a Fase 6 torna-os
 * realmente curtos — sem trecho confessional, sem leitura responsiva,
 * sem leituras adicionais dos salmos e sem o cartão da Súplica por
 * Santidade. A filtragem é só de exibição/cópia; os dados não são
 * apagados. Identificados pelo `id` (não há outro marcador nos dados). */
export const SHORT_OFFICE_IDS = new Set(['oficio-manha-curto', 'oficio-noite-curto']);

export function isShortOfficeId(officeId: string): boolean {
  return SHORT_OFFICE_IDS.has(officeId);
}

export function isShortOffice(office: Office): boolean {
  return isShortOfficeId(office.id);
}

function splitIntoLiturgicalBuckets(
  rawText: string
): Partial<Record<Exclude<CanonicalLiturgicalStepKey, 'palavra'>, string>> {
  const formatted = formatReadableLiturgicalText(rawText);

  const markerDefs: { bucket: Exclude<CanonicalLiturgicalStepKey, 'palavra'>; patterns: RegExp[] }[] = [
    {
      bucket: 'invocacao',
      patterns: [
        /(?:^|\n)(?:1\.\s*)?(?:PREPARAÇÃO(?:\s+E\s+LOUVOR)?|Abertura|Acolhida|Oração\s+(?:inicial|do\s+Dia)|Invocação(?:\s+e\s+Louvor)?)(?![\p{L}\d])/iu,
      ],
    },
    {
      bucket: 'confissao',
      patterns: [
        /(?:^|\n)(?:(?:3|4)\.\s*)?(?:CONFISSÃO(?:\s+E\s+(?:GRAÇA|CERTEZA\s+DO\s+PERDÃO|COMINAÇÃO|PECADO))?|Confissão\s+de\s+pecados(?:\s+e\s+Certeza\s+do\s+Perdão)?|CONTRIÇÃO|ORAÇÃO\s+DE\s+(?:AUTOEXAME|CONTRIÇÃO)|Exame\s+de\s+Consciência|Chamada\s+à\s+confissão|Certeza\s+do\s+perdão)(?![\p{L}\d])/iu,
      ],
    },
    {
      bucket: 'iluminacao',
      patterns: [
        /(?:^|\n)(?:(?:4|5)\.\s*)?(?:ESCUTA\s+DA\s+PALAVRA|(?:Momento\s+da\s+Palavra\s+)?(?:Oração\s+de\s+|Oração\s+por\s+)?ILUMINAÇÃO|Antes\s+das\s+leituras\s+[Bb]íblicas)(?![\p{L}\d])/iu,
      ],
    },
    {
      bucket: 'lectio',
      patterns: [
        /(?:^|\n)(?:[•●\s]*)(?:LECTIO\s+DIVINA|Roteiro\s+de\s+meditação\s+indutiva|Meditação\s+Indutiva|Reflexão\s+Indutiva|Leituras\s+Bíblicas\s+e\s+Meditação)(?![\p{L}\d])/iu,
      ],
    },
    {
      bucket: 'pai-nosso',
      patterns: [
        /(?:^|\n)(?:(?:[569]|10)\.\s*)?(?:[•●\s]*)(?:PAI\s+NOSSO(?:\s+e\s+[Aa]firmação\s+de\s+[Ff]é)?|Oração\s+do\s+Pai\s+Nosso)(?![\p{L}\d])/iu,
      ],
    },
    {
      bucket: 'credo',
      patterns: [
        /(?:^|\n)(?:10\.\s*)?(?:AFIRMAÇÃO\s+DE\s+FÉ|CREDO(?:\s+APOSTÓLICO)?)(?![\p{L}\d])(?!\s*PAI\s+NOSSO)/iu,
      ],
    },
    {
      bucket: 'intercessao',
      patterns: [
        /(?:^|\n)(?:(?:6|7|11)\.\s*)?(?:SÚPLICAS\s+E\s+(?:DEDICAÇÃO|ENTREGA)|Intercessão\s+e\s+(?:Dedicação|[Ss]úplicas?)|ORAÇÃO\s+DE\s+CONSAGRAÇÃO|Oração\s+Final\s+de\s+Dedicação|Conclusão(?:\s*:|\s*\n))(?![\p{L}\d])/iu,
      ],
    },
  ];

  const splits: MarkerSplit[] = [];
  for (const def of markerDefs) {
    let earliest = -1;
    for (const pat of def.patterns) {
      const m = pat.exec(formatted);
      if (m && m.index !== undefined) {
        if (earliest === -1 || m.index < earliest) {
          earliest = m.index;
        }
      }
    }
    if (earliest !== -1) {
      splits.push({ bucket: def.bucket, idx: earliest });
    }
  }

  splits.sort((a, b) => a.idx - b.idx);

  const buckets: Partial<Record<Exclude<CanonicalLiturgicalStepKey, 'palavra'>, string>> = {};

  if (splits.length === 0) {
    buckets.invocacao = formatted;
    return buckets;
  }

  if (splits[0].idx > 20) {
    buckets.invocacao = formatted.slice(0, splits[0].idx).trim();
  }

  for (let i = 0; i < splits.length; i++) {
    const cur = splits[i];
    const nextIdx = i + 1 < splits.length ? splits[i + 1].idx : formatted.length;
    let chunk = formatted.slice(cur.idx, nextIdx).trim();
    if (!chunk) continue;

    // Strip redundant leading numbered/section wrappers. Duas passagens
    // por volta (ver `HEADING_STRIP_ALTERNATION`): (1) insensível a
    // maiúsculas/minúsculas, para títulos terminados por `:`, `.`, quebra
    // de linha ou fim de texto; (2) sensível a maiúsculas/minúsculas,
    // para títulos seguidos na mesma linha pelo texto (ex.: "Abertura e
    // Quietude Ó Deus Trino...") — aqui o lookahead `[A-ZÀ-Ú]` tem de
    // distinguir maiúsculas de minúsculas, coisa que a flag `i` impede.
    // Repete-se até 3 vezes, porque um trecho pode trazer dois títulos
    // empilhados ("CONFISSÃO E CERTEZA DO PERDÃO" seguido de
    // "CONFISSÃO DE PECADOS:").
    for (let attempt = 0; attempt < 3; attempt++) {
      const before = chunk;
      chunk = chunk
        .replace(
          new RegExp(
            `^(?:\\d+\\.\\s*)?(?:${HEADING_STRIP_ALTERNATION})\\s*(?::\\s*|\\.\\s*|\\n+|\\s*$)`,
            'iu'
          ),
          ''
        )
        .replace(
          new RegExp(
            `^(?:\\d+\\.\\s*)?(?:${HEADING_STRIP_ALTERNATION})\\s*(?::\\s*|\\.\\s*|\\n+|\\s*$|\\s+(?=[A-ZÀ-Ú"“\\[\\(]))`,
            'u'
          ),
          ''
        )
        .replace(/^\d+\.\s+(?=(?:ORAÇÃO|PAI\s+NOSSO))/i, '')
        .trim();
      if (chunk === before) break;
    }

    if (!chunk) continue;

    if (cur.bucket === 'iluminacao') {
      const lectioSplit = chunk.search(
        /(?:^|\n)(?:\[\*[^\]]*\*\]\s*\n*)?(?:Roteiro\s+de\s+meditação\s+indutiva|Meditação\s+Indutiva|Reflexão\s+Indutiva|1\.\s*(?:Observar|Observe)|[•●]\s*(?:Observar|Observe))/iu
      );
      if (lectioSplit > 15) {
        const ilumPart = chunk.slice(0, lectioSplit).trim();
        const lectioPart = chunk.slice(lectioSplit).trim();
        buckets.iluminacao = buckets.iluminacao ? `${buckets.iluminacao}\n\n${ilumPart}` : ilumPart;
        buckets.lectio = buckets.lectio ? `${buckets.lectio}\n\n${lectioPart}` : lectioPart;
        continue;
      }
    }

    if (cur.bucket === 'pai-nosso') {
      const afMatch = chunk.search(
        /(?:^|\n)(?:AFIRMAÇÃO\s+DE\s+FÉ|Cremos\s+(?:que|e\s+confessamos|em\s+um\s+só\s+Deus)|Nós\s+cremos(?![\p{L}\d]))/iu
      );
      if (afMatch > 10) {
        const pnPart = chunk.slice(0, afMatch).trim();
        const afPart = chunk.slice(afMatch).replace(/^AFIRMAÇÃO\s+DE\s+FÉ\s*:?\s*/i, '').trim();
        buckets['pai-nosso'] = buckets['pai-nosso'] ? `${buckets['pai-nosso']}\n\n${pnPart}` : pnPart;
        buckets.credo = buckets.credo ? `${buckets.credo}\n\n${afPart}` : afPart;
        continue;
      }

      // If `pai-nosso` has a trailing "Salmo da noite (Sl 4)" or "Intercessão" after it, split to intercessao
      const salmoNoiteMatch = chunk.search(/(?:^|\n|\s)Salmo\s+da\s+noite\s*\(/i);
      if (salmoNoiteMatch >= 0) {
        const pnPart = chunk.slice(0, salmoNoiteMatch).trim();
        const tailPart = chunk.slice(salmoNoiteMatch).trim();
        if (pnPart) {
          buckets['pai-nosso'] = buckets['pai-nosso'] ? `${buckets['pai-nosso']}\n\n${pnPart}` : pnPart;
        }
        buckets.intercessao = buckets.intercessao
          ? `${tailPart}\n\n${buckets.intercessao}`
          : tailPart;
        continue;
      }
    }

    if (cur.bucket === 'credo') {
      const interMatch = chunk.search(
        /(?:^|\n)(?:(?:\d+\.\s*)?SÚPLICAS\s+E\s+(?:DEDICAÇÃO|ENTREGA)|Intercessão\s+e\s+súplica:|Conclusão(?:\s*:|\s*\n)|Dedicação\s+final:|Dedicação:)/iu
      );
      if (interMatch > 15) {
        const credoPart = chunk.slice(0, interMatch).trim();
        const interPart = chunk
          .slice(interMatch)
          .replace(/^(?:\d+\.\s*)?SÚPLICAS\s+E\s+(?:DEDICAÇÃO|ENTREGA)\s*\n*/i, '')
          .trim();
        buckets.credo = buckets.credo ? `${buckets.credo}\n\n${credoPart}` : credoPart;
        buckets.intercessao = buckets.intercessao
          ? `${buckets.intercessao}\n\n${interPart}`
          : interPart;
        continue;
      }
    }

    buckets[cur.bucket] = buckets[cur.bucket] ? `${buckets[cur.bucket]}\n\n${chunk}` : chunk;
  }

  return buckets;
}

function cleanPlaceholderLines(text: string): string {
  return text
    .replace(
      /\[?\*?Conferir\s+(?:as\s+)?leituras(?:\s+(?:da\s+semana|de\s+[^\]]+|do\s+dia))?\s+no\s+lecionário\*?\]?\.?/gi,
      ''
    )
    .replace(/\[?\*?Consulte\s+as\s+leituras(?:\s+[^\]]+)?\s+no\s+lecionário\*?\]?\.?/gi, '')
    .replace(/[•●]?\s*Leituras\s+do\s+Antigo\s+e\s+Novo\s+Testamento\s+do\s+lecionário\.?/gi, '')
    .replace(
      /[•●]?\s*Leitura\s+breve\s+do\s+salmo\s+da\s+(?:manhã|noite)\s+e\s+oração\s+espontânea\.?/gi,
      ''
    )
    .replace(
      /[•●]?\s*Leitura\s+do\s+salmo\s+da\s+(?:manhã|noite)\s+indicado\s+no\s+Lecionário\.?/gi,
      ''
    )
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function normalizeLectioText(raw: string): string {
  const cleaned = cleanPlaceholderLines(raw);
  if (!cleaned) return STANDARD_LITURGICAL_FALLBACKS.lectioDivina;
  return cleaned
    .replace(
      /(?<!\n)\s+(?=(?:[1-6]\.\s*|[•●]\s*)(?:Observar|Observe|Compreender|Compreenda|Crer|Examinar-se|Examine-se|Autoexaminar|Praticar|Orar)\b)/gi,
      '\n'
    )
    .trim();
}

export function resolveOfficeReadings(
  bundle: DailyOfficeLectionaryBundle | null,
  dataset: LocalBibleDataset | null,
  options?: {
    /** Fase 6 — modo cronológico: as leituras primárias seguem o plano
     * do Planner, por isso o rótulo deixa de ser "Leitura do
     * Lecionário" e passa a ser "Leitura Bíblia em ordem cronológica". */
    chronological?: boolean;
  }
): BiblicalReading[] {
  if (!bundle) return [];
  const lectionaryLabel = options?.chronological
    ? 'Leitura Bíblia em ordem cronológica'
    : 'Leitura do Lecionário';
  const lectReadings = bundle.primaryReadings
    ? resolveReadingListFromText(
        dataset,
        bundle.primaryReadings,
        'lecionario',
        lectionaryLabel
      )
    : [];
  const morningPsalms = resolveReadingListFromText(
    dataset,
    bundle.psalmMorning,
    'salmo',
    'Leitura do Salmo (Manhã)'
  );
  const eveningPsalms = resolveReadingListFromText(
    dataset,
    bundle.psalmEvening,
    'salmo',
    'Leitura do Salmo (Noite)'
  );
  return [...lectReadings, ...morningPsalms, ...eveningPsalms];
}

function mapFamilySectionMeta(title: string): {
  key: LiturgicalStepKey;
  symbol: LiturgicalSymbolId;
  rubric?: string;
} {
  const t = title.toLowerCase();
  if (t.includes('acolhida') || t.includes('chamada')) {
    return {
      key: 'invocacao',
      symbol: 'triqueta',
      rubric: '[*Reúna todos os presentes em ambiente tranquilo e acolhedor diante do Senhor.*]',
    };
  }
  if (t.includes('contrição')) {
    return {
      key: 'confissao',
      symbol: 'sarca-ardente',
      rubric: '[*Momento de humildade, leitura bíblica e arrependimento sincero diante de Deus.*]',
    };
  }
  if (t.includes('louvor') || t.includes('salmo')) {
    return {
      key: 'louvor',
      symbol: 'pomba-espirito',
      rubric: '[*Louve ao Senhor com o Salmo do dia, cânticos em conjunto e ações de graças.*]',
    };
  }
  if (t.includes('iluminação')) {
    return {
      key: 'iluminacao',
      symbol: 'pomba-espirito',
      rubric: '[*Peça a iluminação do Espírito Santo antes da leitura das Escrituras.*]',
    };
  }
  if (t.includes('leituras bíblicas')) {
    return {
      key: 'palavra',
      symbol: 'biblia-aberta',
      rubric:
        '[*Leia as Escrituras, o Salmo, a Coleta e o trecho confessional em revezamento com todos os presentes.*]',
    };
  }
  if (t.includes('reflexão e partilha')) {
    return {
      key: 'lectio',
      symbol: 'biblia-aberta',
      rubric: '[*Conduza a conversa sobre o texto lido seguindo as três etapas abaixo.*]',
    };
  }
  if (t.includes('afirmação') || t.includes('credo')) {
    return {
      key: 'credo',
      symbol: 'cruz-celta',
      rubric: '[*Confessem juntos em uníssono a fé cristã histórica.*]',
    };
  }
  if (t.includes('pai nosso')) {
    return {
      key: 'pai-nosso',
      symbol: 'triqueta',
      rubric: '[*Orem juntos a oração que o Senhor Jesus ensinou.*]',
    };
  }
  if (t.includes('conversa') || t.includes('intercessão') || t.includes('partilha')) {
    return {
      key: 'intercessao',
      symbol: 'alpha-omega',
      rubric: '[*Ouça cada membro com atenção e leve as necessidades em oração.*]',
    };
  }
  return {
    key: 'encerramento',
    symbol: 'alpha-omega',
    rubric: '[*Consagre a família e encerre em louvor e comunhão fraterna.*]',
  };
}

function buildFamilyOfficeSteps(office: Office): LiturgicalFlowStep[] {
  return office.sections.map((sec, idx) => {
    const meta = mapFamilySectionMeta(sec.title);
    const isWordBlock = meta.key === 'palavra';
    return {
      stepNumber: idx + 1,
      key: meta.key,
      title: isWordBlock ? 'BLOCO DE LEITURAS DA PALAVRA' : sec.title,
      symbol: meta.symbol,
      rubric: isWordBlock ? sec.content || meta.rubric : meta.rubric,
      content: isWordBlock ? '' : sec.content,
    };
  });
}

export function buildStructuredOfficeFlow(
  office: Office,
  options?: {
    bundle?: DailyOfficeLectionaryBundle | null;
    bibleDataset?: LocalBibleDataset | null;
    /** Fase 6 — modo cronológico (ver `resolveOfficeReadings`): só muda
     * o rótulo das leituras primárias; o resto do fluxo não muda. */
    chronological?: boolean;
  }
): StructuredLiturgicalOffice {
  const readings = resolveOfficeReadings(
    options?.bundle ?? null,
    options?.bibleDataset ?? null,
    { chronological: options?.chronological ?? false }
  );

  if (office.group === 'familia') {
    return {
      office,
      steps: buildFamilyOfficeSteps(office),
      hasEmbeddedDecalogue: false,
      readings,
    };
  }

  const rawCombined =
    office.group === 'estacao'
      ? getCleanSeasonalRawText(office.id)
      : office.sections
          .map((s) => (s.title === 'Liturgia do Ofício' ? s.content : `${s.title}\n${s.content}`))
          .join('\n\n');

  const buckets = splitIntoLiturgicalBuckets(rawCombined);

  const invocacaoText = cleanPlaceholderLines(
    buckets.invocacao ||
      'Ó Deus Trino — Pai, Filho e Espírito Santo — aqui nos aquietamos diante da Tua presença santa para render-Te louvor e adoração. Amém.'
  );

  const confissaoText = cleanPlaceholderLines(
    buckets.confissao ||
      'Senhor, Deus misericordioso, confessamos diante de Ti que temos pecado em pensamentos, palavras e ações. Perdoa-nos por amor de Jesus Cristo e renova-nos pelo Teu Espírito Santo. Amém.'
  );

  const hasEmbeddedDecalogue = /1\|\s*Não\s+terás\s+outros\s+deuses/i.test(confissaoText);

  const iluminacaoText = cleanPlaceholderLines(
    buckets.iluminacao || STANDARD_LITURGICAL_FALLBACKS.iluminacao
  );

  const lectioText = normalizeLectioText(
    buckets.lectio || STANDARD_LITURGICAL_FALLBACKS.lectioDivina
  );

  const credoText = cleanPlaceholderLines(
    buckets.credo || STANDARD_LITURGICAL_FALLBACKS.credoApostolico
  );

  let paiNossoText = cleanPlaceholderLines(buckets['pai-nosso'] || '');
  if (
    !paiNossoText ||
    /^[•●\-\s]*(?:Oração\s+do\s+)?Pai\s+Nosso\.?$/i.test(paiNossoText) ||
    paiNossoText.length < 40
  ) {
    paiNossoText = STANDARD_LITURGICAL_FALLBACKS.paiNosso;
  }

  const intercessaoText = cleanPlaceholderLines(
    buckets.intercessao || STANDARD_LITURGICAL_FALLBACKS.intercessaoEnvio
  );

  const order: CanonicalLiturgicalStepKey[] = [
    'invocacao',
    'confissao',
    'iluminacao',
    'palavra',
    'lectio',
    'credo',
    'pai-nosso',
    'intercessao',
  ];

  const contentMap: Record<CanonicalLiturgicalStepKey, string> = {
    invocacao: invocacaoText,
    confissao: confissaoText,
    iluminacao: iluminacaoText,
    palavra: '',
    lectio: lectioText,
    credo: credoText,
    'pai-nosso': paiNossoText,
    intercessao: intercessaoText,
  };

  const steps: LiturgicalFlowStep[] = order.map((key) => {
    const meta = STEP_META[key];
    return {
      stepNumber: meta.number,
      key,
      title: meta.title,
      symbol: meta.symbol,
      rubric: meta.defaultRubric,
      content: contentMap[key],
    };
  });

  return {
    office,
    steps,
    hasEmbeddedDecalogue,
    readings,
  };
}
