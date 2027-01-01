import { BiblicalReading, ResolvedBibleVerse } from '../data/types';
import { ReflexaoDiaria } from '../data/reflexoesDiarias';
import { POST_READING_LITURGICAL_RESPONSE } from './bibleRepository';
import { SUPLICA_POR_SANTIDADE } from './confessionalLinks';
import { DailyOfficeLectionaryBundle } from './lectionaryDetails';
import { dedupePsalmReadings, mainReadingPsalmNumbers, StructuredLiturgicalOffice } from './liturgicalFlow';

// Fase 20 — modo Scroll: leitura por deslize, um trecho por cartão, no
// espírito do BibleScroll. Este módulo só monta os cartões a partir dos
// dados que o aplicativo já tem (fluxo estruturado do ofício, bundle do
// lecionário e reflexão do dia); nenhum conteúdo novo é digitado aqui.
//
// Conteúdo do Scroll nos ofícios (pedido do Tiago, 2026-12-16): leitura
// mais longa, com as leituras bíblicas completas do turno, as leituras
// adicionais dos salmos somente daquele turno (manhã ou noite) e a
// Súplica por Santidade dos Dez Mandamentos. A ordem segue o ofício:
// cada passo vira cartões na sua ordem, e dentro do bloco da Palavra
// entram a coleta, os salmos do turno com suas coletas, as leituras
// completas, o catecismo, o documento confessional e a leitura
// responsiva — com as mesmas exclusões de exibição do modo normal nos
// ofícios curtos e no modo cronológico, exceto os salmos do turno e a
// súplica, que são justamente o acréscimo do Scroll.

export type ScrollCardKind = 'texto' | 'leitura' | 'salmo' | 'suplica' | 'coleta-salmo';

export type ScrollFontSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ScrollCard {
  id: string;
  kind: ScrollCardKind;
  /** Título do trecho, exibido no topo do cartão. */
  title: string;
  /** Referência exibida no rodapé do cartão. */
  footer?: string;
  /** Texto litúrgico (renderizado com LiturgicalText). */
  content?: string;
  /** Versículos de uma leitura bíblica (cartões de leitura/salmo). */
  verses?: ResolvedBibleVerse[];
  /** Referência completa da leitura, para resolver o salmo cantado. */
  referenceText?: string;
  /** Item da Súplica por Santidade (mandamento + oração). */
  suplicaItem?: { number: number; commandment: string; prayer: string };
  /** Link externo opcional do cartão, por exemplo o hino intróito. */
  link?: { label: string; url: string };
  /** Momento do ofício a que o cartão pertence. O equilíbrio só junta
   * cartões vizinhos do mesmo momento, nunca mistura momentos. */
  moment?: string;
  /** Texto curto de abertura que fica com o cartão que introduz,
   * por exemplo a rubrica da Súplica ou o versículo da reflexão. */
  intro?: string;
  /** Fechos curtos que ficam com o último cartão do momento, por
   * exemplo a resposta depois da leitura e a coleta do salmo. */
  trailers?: { title: string; content: string }[];
  /** Peso estimado do cartão em caracteres equivalentes, título,
   * rodapé, botão e fechos incluídos. A rolagem automática usa o
   * peso junto da contagem de palavras para o tempo de permanência. */
  weight?: number;
}

// Fase 5 do Lecionário Reformado Anual — equilíbrio dos blocos do
// Scroll (pedido do Tiago, 2026-12-31): a divisão antiga era gulosa,
// enchia um cartão até o limite e deixava o resto miúdo no seguinte,
// e rubricas e respostas viravam cartões de poucas linhas sozinhos.
// Agora cada momento é repartido em blocos de tamanho parecido,
// respeitando parágrafos e versículos inteiros, e o alvo encolhe
// conforme a fonte de leitura cresce, para o bloco caber na tela
// também com a fonte maior. Título e rubrica ficam com o texto que
// introduzem; momentos diferentes nunca se misturam num bloco só.
// A única quebra dentro de um parágrafo é quando ele sozinho passa
// do teto da tela: aí a quebra é no limite de frase, e frase maior
// que o teto é partida por palavras, para nada ficar inalcançável.

const TARGET_CHARS_BY_FONT: Record<ScrollFontSize, number> = {
  sm: 300,
  md: 260,
  lg: 230,
  xl: 200,
};
const MAX_VERSES_PER_CARD = 6;

export interface ScrollChunkOptions {
  fontSize?: ScrollFontSize;
  moment?: string;
  /** Altura estimada do enfeite do cartão, título, rodapé, botão e
   * intro, em px do modelo de celular estreito. Entra no peso da
   * repartição para cartão com mais enfeite receber menos texto. */
  overheadPx?: number;
}

function targetChars(options?: ScrollChunkOptions): number {
  return TARGET_CHARS_BY_FONT[options?.fontSize ?? 'md'];
}

// Melhoria do anual, PR 3, marca 6b do Tiago: aperto parcial da
// distribuição, só as duas mudanças mais seguras da proposta.
// Primeira: peso por altura estimada, não só por caracteres. O
// modelo é o mesmo da auditoria, celular estreito de 360px, área de
// texto de 296px, largura média de caractere de 0,47em e as fontes
// do modo leitura. Parágrafo pesa pelas linhas que ocupa, com o
// respiro entre parágrafos, e o enfeite do cartão, título, rodapé,
// botão e intro, entra no peso de cada bloco. O alvo continua o
// mesmo de antes, acrescido do enfeite típico, para a média não
// mudar de propósito: quem tem mais enfeite recebe menos texto,
// quem tem menos recebe mais, e os cartões ficam mais parecidos em
// altura, que é o que a pessoa sente ao rolar.
const FONT_METRICS: Record<ScrollFontSize, { px: number; lineHeight: number }> = {
  sm: { px: 17, lineHeight: 1.82 },
  md: { px: 19, lineHeight: 1.85 },
  lg: { px: 21, lineHeight: 1.88 },
  xl: { px: 23, lineHeight: 1.9 },
};
const TEXT_WIDTH_PX = 296;
const PARAGRAPH_GAP_PX = 18;
const TITLE_PX = 44;
const FOOTER_PX = 30;
const BUTTON_PX = 64;
/** Enfeite típico de um cartão, título, rodapé e parte do botão. */
const TYPICAL_OVERHEAD_PX = 92;

function charsPerLine(fontSize: ScrollFontSize): number {
  return Math.max(12, Math.floor(TEXT_WIDTH_PX / (FONT_METRICS[fontSize].px * 0.47)));
}

function linePx(fontSize: ScrollFontSize): number {
  const metric = FONT_METRICS[fontSize];
  return metric.px * metric.lineHeight;
}

/** Converte altura em px para o peso em caracteres equivalentes. */
function pxToWeight(px: number, fontSize: ScrollFontSize): number {
  return (px / linePx(fontSize)) * charsPerLine(fontSize);
}

/** Peso de um parágrafo pela altura: linhas inteiras e respiro. */
function paragraphWeight(text: string, fontSize: ScrollFontSize): number {
  const lines = Math.max(1, Math.ceil(text.trim().length / charsPerLine(fontSize)));
  return lines * charsPerLine(fontSize) + pxToWeight(PARAGRAPH_GAP_PX, fontSize);
}

/** Peso de um texto com parágrafos, pela altura estimada. */
function textHeightWeight(text: string, fontSize: ScrollFontSize): number {
  return text
    .split(/\n{1,}/)
    .filter((paragraph) => paragraph.trim().length > 0)
    .reduce((sum, paragraph) => sum + paragraphWeight(paragraph, fontSize), 0);
}

interface BalanceUnit {
  text: string;
  weight: number;
  /** Separador antes desta unidade quando junta com a anterior. */
  separator: string;
}

/** Reparte unidades inteiras em blocos de peso parecido: o número de
 * blocos vem do total dividido pelo alvo, e a repartição escolhe os
 * cortes que deixam os blocos mais próximos do alvo, penalizando
 * bloco miúdo e bloco acima do teto. */
function balanceUnits<T extends { weight: number }>(
  units: T[],
  target: number,
  maxUnitsPerBlock = Number.POSITIVE_INFINITY,
  overheadWeight = 0,
  typicalOverheadWeight = 0,
): T[][] {
  if (units.length === 0) return [];
  const total = units.reduce((sum, unit) => sum + unit.weight, 0);
  // Alvo total do cartão, texto mais enfeite típico. O enfeite real
  // de cada cartão entra na conta do bloco, então cartão com botão
  // e rodapé recebe menos texto que cartão só com título.
  const effectiveTarget = target + typicalOverheadWeight;
  // Segunda mudança da marca 6b: um bloco a mais quando o resto
  // aperta. Se a média por bloco passaria de cerca de 1,05 do alvo,
  // reparte em mais um bloco, em vez de deixar blocos de 1,2 alvo
  // perto do teto. Bloco um pouco mais leve é melhor que bloco que
  // estoura a tela, e a penalidade de bloco miúdo continua
  // guardando o outro lado.
  const capacityPerBlock = Math.max(1, effectiveTarget * 1.05 - overheadWeight);
  let blocks = Math.max(1, Math.ceil(total / capacityPerBlock));
  blocks = Math.max(blocks, Math.ceil(units.length / maxUnitsPerBlock));
  blocks = Math.min(blocks, units.length);
  if (total + overheadWeight <= effectiveTarget * 1.25 && units.length <= maxUnitsPerBlock) blocks = 1;

  const prefix = [0];
  for (const unit of units) prefix.push(prefix[prefix.length - 1] + unit.weight);
  const cost = (from: number, to: number): number => {
    const weight = prefix[to] - prefix[from] + overheadWeight;
    const ratio = weight / effectiveTarget;
    let value = (ratio - 1) ** 2;
    if (ratio > 1.25) value += (ratio - 1.25) ** 2 * 4;
    if (ratio < 0.5) value += (0.5 - ratio) ** 2 * 2;
    return value;
  };

  // Programação dinâmica: melhor custo usando b blocos até a unidade i.
  const INF = Number.POSITIVE_INFINITY;
  const dp: number[][] = Array.from({ length: blocks + 1 }, () =>
    Array(units.length + 1).fill(INF),
  );
  const cut: number[][] = Array.from({ length: blocks + 1 }, () =>
    Array(units.length + 1).fill(-1),
  );
  dp[0][0] = 0;
  for (let b = 1; b <= blocks; b++) {
    for (let i = b; i <= units.length; i++) {
      for (let j = b - 1; j < i; j++) {
        if (i - j > maxUnitsPerBlock || dp[b - 1][j] === INF) continue;
        const value = dp[b - 1][j] + cost(j, i);
        if (value < dp[b][i]) {
          dp[b][i] = value;
          cut[b][i] = j;
        }
      }
    }
  }

  const result: T[][] = [];
  let end = units.length;
  for (let b = blocks; b >= 1; b--) {
    const start = cut[b][end] >= 0 ? cut[b][end] : Math.max(0, end - 1);
    result.unshift(units.slice(start, end));
    end = start;
  }
  return result.filter((block) => block.length > 0);
}

function splitLongParagraph(paragraph: string, target: number, fontSize: ScrollFontSize): BalanceUnit[] {
  const maxChars = target * 1.25;
  const sentences =
    paragraph.match(/[^.!?…]+[.!?…]+["”']?\s*|[^.!?…]+$/g) || [paragraph];
  const units: BalanceUnit[] = [];
  for (const sentence of sentences) {
    const text = sentence.trim();
    if (!text) continue;
    if (text.length <= maxChars) {
      units.push({ text, weight: paragraphWeight(text, fontSize), separator: ' ' });
      continue;
    }
    // Frase isolada maior que o teto: parte por palavras em pedaços
    // de tamanho parecido, nunca no meio de uma palavra.
    const words = text.split(/\s+/);
    const pieces = Math.max(2, Math.ceil(text.length / target));
    const perPiece = Math.ceil(words.length / pieces);
    for (let i = 0; i < words.length; i += perPiece) {
      const piece = words.slice(i, i + perPiece).join(' ');
      units.push({ text: piece, weight: paragraphWeight(piece, fontSize), separator: ' ' });
    }
  }
  return units;
}

/** Divide um texto litúrgico em blocos equilibrados do mesmo momento:
 * parágrafos inteiros repartidos em blocos de tamanho parecido. */
export function chunkLiturgicalText(
  text: string,
  options?: ScrollChunkOptions | number,
): string[] {
  const target =
    typeof options === 'number' ? options : targetChars(options);
  const fontSize: ScrollFontSize =
    typeof options === 'number' ? 'md' : options?.fontSize ?? 'md';
  const overheadPx =
    typeof options === 'number' ? TITLE_PX : options?.overheadPx ?? TITLE_PX;
  const maxChars = target * 1.25;
  const paragraphs = text
    .split(/\n{1,}/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  if (paragraphs.length === 0) return [];

  const units: BalanceUnit[] = [];
  for (const paragraph of paragraphs) {
    if (paragraph.length <= maxChars) {
      units.push({ text: paragraph, weight: paragraphWeight(paragraph, fontSize), separator: '\n\n' });
    } else {
      const pieces = splitLongParagraph(paragraph, target, fontSize);
      pieces.forEach((piece, idx) => {
        units.push({
          ...piece,
          separator: idx === 0 ? '\n\n' : piece.separator,
        });
      });
    }
  }

  // Título curto ou fecho curto, como "CATECISMO DE HEIDELBERG:" ou
  // um "Amém." sozinho, nunca vira bloco órfão: gruda no vizinho.
  const glued: BalanceUnit[] = [];
  for (const unit of units) {
    const last = glued[glued.length - 1];
    if (unit.text.length < 45 && last) {
      last.text = `${last.text}${unit.separator}${unit.text}`;
      last.weight += unit.weight;
    } else {
      glued.push({ ...unit });
    }
  }
  if (glued.length > 1 && glued[0].text.length < 45) {
    const [first, second, ...rest] = glued;
    glued.splice(
      0,
      glued.length,
      {
        text: `${first.text}${second.separator}${second.text}`,
        weight: first.weight + second.weight,
        separator: first.separator,
      },
      ...rest,
    );
  }

  return balanceUnits(
    glued,
    target,
    Number.POSITIVE_INFINITY,
    pxToWeight(overheadPx, fontSize),
    pxToWeight(TYPICAL_OVERHEAD_PX, fontSize),
  ).map((block) =>
    block
      .map((unit, idx) => (idx === 0 ? unit.text : `${unit.separator}${unit.text}`))
      .join(''),
  );
}

function verseChunkFooter(verses: ResolvedBibleVerse[], fallback: string): string {
  if (verses.length === 0) return fallback;
  const first = verses[0];
  const last = verses[verses.length - 1];
  if (first.bookName === last.bookName && first.chapter === last.chapter) {
    return first.verse === last.verse
      ? `${first.bookName} ${first.chapter}.${first.verse}`
      : `${first.bookName} ${first.chapter}.${first.verse}–${last.verse}`;
  }
  return fallback;
}

function chunkVerses(
  verses: ResolvedBibleVerse[],
  options?: ScrollChunkOptions,
  trailerWeight = 0,
): ResolvedBibleVerse[][] {
  const target = targetChars(options);
  const units = verses.map((verse) => ({
    verse,
    weight: verse.text.length + 4,
  }));
  // O fecho curto, resposta e coleta, fica com o último bloco; a
  // repartição reserva o peso dele para o último bloco não nascer
  // maior que os outros.
  if (trailerWeight > 0 && units.length > 0) {
    units[units.length - 1] = {
      ...units[units.length - 1],
      weight: units[units.length - 1].weight + trailerWeight,
    };
  }
  const fontSize: ScrollFontSize = options?.fontSize ?? 'md';
  return balanceUnits(
    units,
    target,
    MAX_VERSES_PER_CARD,
    pxToWeight(TITLE_PX + FOOTER_PX + BUTTON_PX, fontSize),
    pxToWeight(TYPICAL_OVERHEAD_PX, fontSize),
  ).map((block) => block.map((unit) => unit.verse));
}

/** Peso estimado do cartão em caracteres equivalentes. */
export function scrollCardWeight(card: ScrollCard): number {
  let weight = card.title.length + (card.footer?.length ?? 0);
  if (card.intro) weight += card.intro.length;
  if (card.content) weight += card.content.length;
  if (card.verses) {
    weight += card.verses.reduce((sum, verse) => sum + verse.text.length + 4, 0);
  }
  if (card.suplicaItem) {
    weight += card.suplicaItem.commandment.length + card.suplicaItem.prayer.length;
  }
  for (const trailer of card.trailers ?? []) {
    weight += trailer.title.length + trailer.content.length;
  }
  if (card.link || card.referenceText) weight += 90;
  return weight;
}

/** Fecho do equilíbrio: junta cartões vizinhos miúdos do mesmo
 * momento, mesmo título e mesmo rodapé, quando a soma ainda cabe no
 * alvo, e carimba o peso de cada cartão para a rolagem automática.
 * Cartão de leitura, súplica, link ou fecho nunca é juntado aqui,
 * porque a repartição deles já nasce equilibrada. */
export function finalizeScrollCards(
  cards: ScrollCard[],
  options?: ScrollChunkOptions,
): ScrollCard[] {
  const target = targetChars(options);
  const merged: ScrollCard[] = [];
  for (const card of cards) {
    const last = merged[merged.length - 1];
    const canMerge =
      last &&
      last.kind === 'texto' &&
      card.kind === 'texto' &&
      last.moment !== undefined &&
      last.moment === card.moment &&
      last.title === card.title &&
      last.footer === card.footer &&
      !last.link &&
      !card.link &&
      !last.trailers?.length &&
      !card.trailers?.length &&
      !last.intro &&
      !card.intro &&
      last.content &&
      card.content &&
      (last.content.length < target * 0.5 || card.content.length < target * 0.5) &&
      last.content.length + card.content.length + 2 <= target * 1.25;
    if (canMerge) {
      last.content = `${last.content}\n\n${card.content}`;
    } else {
      merged.push({ ...card });
    }
  }
  for (const card of merged) card.weight = scrollCardWeight(card);
  return merged;
}

export function buildReadingScrollCards(
  reading: BiblicalReading,
  titlePrefix: string,
  excludePsalmNumbers?: ReadonlySet<number>,
  options?: ScrollChunkOptions
): ScrollCard[] {
  const cards: ScrollCard[] = [];
  const isPsalm = reading.kind === 'salmo' || (reading.psalmNumbers?.length ?? 0) > 0;

  if (!reading.available || reading.verses.length === 0) {
    cards.push({
      id: `leitura-${reading.id}`,
      kind: isPsalm ? 'salmo' : 'leitura',
      title: titlePrefix,
      footer: reading.referenceText,
      content: `[*Abra as Escrituras e leia ${reading.referenceText}.*]`,
      referenceText: reading.referenceText,
      moment: options?.moment ?? `leitura-${reading.id}`,
    });
    return finalizeScrollCards(cards, options);
  }

  // Resposta e coleta são fechos curtos do mesmo momento da leitura:
  // ficam com o último bloco, com o peso reservado na repartição,
  // em vez de virarem cartões miúdos sozinhos depois da leitura.
  const trailers: { title: string; content: string }[] = [
    { title: 'Resposta', content: POST_READING_LITURGICAL_RESPONSE },
  ];
  if (reading.psalmCollects) {
    for (const col of reading.psalmCollects) {
      // Fase 23: o mesmo salmo aparece uma vez só — sem repetir a
      // coleta de um salmo que já veio numa leitura principal.
      if (excludePsalmNumbers?.has(col.psalm)) continue;
      trailers.push({
        title: `Coleta do Salmo ${col.psalm}`,
        content: col.collect,
      });
    }
  }
  const trailerWeight = trailers.reduce(
    (sum, trailer) =>
      sum + textHeightWeight(`${trailer.title}\n${trailer.content}`, options?.fontSize ?? 'md'),
    0,
  );

  const ultimoVersiculo = reading.verses[reading.verses.length - 1];
  const trailersCabemNoUltimoBloco =
    trailerWeight <= targetChars(options) * 0.75 &&
    (ultimoVersiculo?.text.length ?? 0) <= targetChars(options) * 0.75;
  const chunks = chunkVerses(
    reading.verses,
    options,
    trailersCabemNoUltimoBloco ? trailerWeight : 0,
  );
  chunks.forEach((chunk, idx) => {
    cards.push({
      id: `leitura-${reading.id}-${idx}`,
      kind: isPsalm ? 'salmo' : 'leitura',
      title: titlePrefix,
      footer: verseChunkFooter(chunk, reading.referenceText),
      verses: chunk,
      referenceText: reading.referenceText,
      moment: options?.moment ?? `leitura-${reading.id}`,
      trailers:
        idx === chunks.length - 1 && trailersCabemNoUltimoBloco
          ? trailers
          : undefined,
    });
  });

  if (!trailersCabemNoUltimoBloco) {
    // Fecho pesado demais para o último bloco, por exemplo resposta
    // mais coletas de vários salmos: vira blocos equilibrados
    // próprios do mesmo momento, com os títulos preservados.
    const fecho = trailers
      .map((trailer) => `${trailer.title}\n${trailer.content}`)
      .join('\n\n');
    chunkLiturgicalText(fecho, options).forEach((chunk, idx) => {
      cards.push({
        id: `fecho-${reading.id}-${idx}`,
        kind: 'coleta-salmo',
        title: titlePrefix,
        footer: reading.referenceText,
        content: chunk,
        moment: options?.moment ?? `leitura-${reading.id}`,
      });
    });
  }

  return finalizeScrollCards(cards, options);
}

function suplicaCards(options?: ScrollChunkOptions): ScrollCard[] {
  const cards: ScrollCard[] = [];
  SUPLICA_POR_SANTIDADE.items.forEach((item, itemIdx) => {
    // Cada mandamento é um momento próprio: a oração dele é repartida
    // em blocos equilibrados, o primeiro traz o mandamento e, no
    // primeiro mandamento, a rubrica de abertura fica com ele em vez
    // de virar um cartão miúdo sozinha. A gratidão final fica como
    // fecho do último bloco.
    const isLastItem = itemIdx === SUPLICA_POR_SANTIDADE.items.length - 1;
    const prayerChunks = chunkLiturgicalText(item.prayer, {
      ...options,
      overheadPx: TITLE_PX + FOOTER_PX,
    });
    prayerChunks.forEach((chunk, idx) => {
      if (idx === 0) {
        cards.push({
          id: `suplica-${item.number}`,
          kind: 'suplica',
          title: SUPLICA_POR_SANTIDADE.title,
          footer: SUPLICA_POR_SANTIDADE.referenceText,
          moment: `suplica-${item.number}`,
          intro: itemIdx === 0 ? SUPLICA_POR_SANTIDADE.rubric : undefined,
          suplicaItem: { ...item, prayer: chunk },
        });
      } else {
        cards.push({
          id: `suplica-${item.number}-${idx}`,
          kind: 'suplica',
          title: SUPLICA_POR_SANTIDADE.title,
          footer: SUPLICA_POR_SANTIDADE.referenceText,
          moment: `suplica-${item.number}`,
          content: chunk,
        });
      }
    });
    if (isLastItem) {
      // A gratidão final é longa: blocos equilibrados próprios do
      // mesmo momento, em vez de pesar o último mandamento.
      const gratidao = `${SUPLICA_POR_SANTIDADE.gratitudeTitle} ${SUPLICA_POR_SANTIDADE.gratitudePrayer}`;
      chunkLiturgicalText(gratidao, {
        ...options,
        overheadPx: TITLE_PX + FOOTER_PX,
      }).forEach((chunk, idx) => {
        cards.push({
          id: `suplica-gratidao-${idx}`,
          kind: 'suplica',
          title: SUPLICA_POR_SANTIDADE.title,
          footer: SUPLICA_POR_SANTIDADE.referenceText,
          moment: 'suplica-gratidao',
          content: chunk,
        });
      });
    }
  });
  return cards;
}

export interface OfficeScrollOptions {
  bundle: DailyOfficeLectionaryBundle | null;
  activeTimeOfDay: 'manha' | 'meio-dia' | 'noite';
  isShortOffice: boolean;
  isChronologicalOffice: boolean;
  /** Texto integral do Credo Apostólico, quando a opção é oferecida. */
  credoApostolicoContent: string | null;
  ofereceCredoApostolico: boolean;
  /** Fonte de leitura atual: o alvo de altura do bloco acompanha. */
  fontSize?: ScrollFontSize;
}

export function buildOfficeScrollCards(
  flow: StructuredLiturgicalOffice,
  options: OfficeScrollOptions
): ScrollCard[] {
  const { bundle, activeTimeOfDay, isShortOffice, isChronologicalOffice } = options;
  const cards: ScrollCard[] = [];

  const chunkOptions: ScrollChunkOptions = { fontSize: options.fontSize };
  const pushTextCards = (
    idPrefix: string,
    title: string,
    text: string,
    footer?: string,
    moment?: string,
  ) => {
    chunkLiturgicalText(text, {
      ...chunkOptions,
      overheadPx: TITLE_PX + (footer ? FOOTER_PX : 0),
    }).forEach((chunk, idx) => {
      cards.push({
        id: `${idPrefix}-${idx}`,
        kind: 'texto',
        title,
        footer,
        content: chunk,
        moment: moment ?? idPrefix,
      });
    });
  };

  for (const step of flow.steps) {
    if (step.key === 'palavra') {
      if (!bundle) {
        pushTextCards(
          'palavra-sem-lecionario',
          step.title,
          isChronologicalOffice
            ? '[*Abra as Escrituras Sagradas e leia a leitura do dia do plano cronológico.*]'
            : '[*Abra as Escrituras Sagradas seguindo o Lecionário Reformado e o Saltério do dia.*]',
          undefined,
          'palavra',
        );
        continue;
      }

      if (bundle.coleta && !isChronologicalOffice) {
        pushTextCards('coleta-do-dia', 'Coleta do Dia / Estação Litúrgica', bundle.coleta, undefined, 'coleta-do-dia');
      }

      // Leituras adicionais dos salmos somente daquele turno: à noite,
      // os salmos da noite; de manhã (e ao meio-dia), os da manhã.
      // Fase 23: no modo cronológico não há salmos do plano — as
      // leituras de salmo são só o salmo próprio do ofício, quando
      // ele tem um. Nos dois modos, um salmo já presente nas
      // leituras principais não se repete.
      const dedupedReadings = dedupePsalmReadings(flow.readings);
      const mainPsalms = mainReadingPsalmNumbers(flow.readings);
      const turnPsalms = dedupedReadings.filter((r) => {
        if (r.kind !== 'salmo') return false;
        if (isChronologicalOffice) return true;
        const isMorning = r.label.includes('Manhã');
        return activeTimeOfDay === 'noite' ? !isMorning : isMorning;
      });
      for (const reading of turnPsalms) {
        cards.push(
          ...buildReadingScrollCards(
            reading,
            isChronologicalOffice
              ? 'Salmo do ofício'
              : `Leitura do Salmo · ${activeTimeOfDay === 'noite' ? 'Noite' : 'Manhã'}`,
            mainPsalms,
            chunkOptions
          )
        );
      }

      // Leituras bíblicas completas do turno.
      for (const reading of dedupedReadings.filter((r) => r.kind === 'lecionario')) {
        cards.push(...buildReadingScrollCards(reading, reading.label, undefined, chunkOptions));
      }

      if (bundle.catechism) {
        pushTextCards(
          'catecismo',
          isChronologicalOffice
            ? 'Pequeno Catecismo Reformado'
            : 'Catecismo (Pergunta & Resposta)',
          bundle.catechism,
          undefined,
          'catecismo',
        );
      }
      if (bundle.confession && !isShortOffice && !isChronologicalOffice) {
        pushTextCards('documento-confessional', 'Documento Confessional', bundle.confession, undefined, 'documento-confessional');
      }
      if (bundle.responsiveReading && !isShortOffice && !isChronologicalOffice) {
        pushTextCards('leitura-responsiva', 'Leitura Responsiva', bundle.responsiveReading, undefined, 'leitura-responsiva');
      }
      continue;
    }

    // Rubrica e conteúdo são o mesmo momento: a rubrica fica com o
    // texto que introduz, no mesmo bloco equilibrado, em vez de
    // virar um cartão miúdo sozinha antes do passo.
    const stepText = [step.rubric, step.content].filter(Boolean).join('\n\n');
    if (stepText) {
      pushTextCards(`passo-${step.key}`, step.title, stepText, undefined, step.key);
    }

    // Súplica por Santidade: no Scroll ela entra por extenso, um
    // mandamento por cartão, logo depois da confissão.
    if (step.key === 'confissao') {
      cards.push(...suplicaCards(chunkOptions));
    }

    // Opção de recitar o Credo Apostólico, como no modo normal.
    if (
      step.key === 'credo' &&
      options.ofereceCredoApostolico &&
      options.credoApostolicoContent &&
      !step.content.includes('Creio em Deus Pai, Todo-poderoso')
    ) {
      pushTextCards('credo-apostolico', 'Credo Apostólico', options.credoApostolicoContent, undefined, 'credo');
    }
  }

  return finalizeScrollCards(cards, chunkOptions);
}

export function buildReflexaoScrollCards(
  reflexao: ReflexaoDiaria,
  fontSize?: ScrollFontSize,
): ScrollCard[] {
  const chunkOptions: ScrollChunkOptions = { fontSize };
  const cards: ScrollCard[] = [];
  const pushText = (
    idPrefix: string,
    title: string,
    text: string,
    footer: string | undefined,
    moment: string,
    intro?: string,
  ) => {
    chunkLiturgicalText(text, {
      ...chunkOptions,
      overheadPx:
        TITLE_PX + (footer ? FOOTER_PX : 0) + (intro ? BUTTON_PX : 0),
    }).forEach((chunk, idx) => {
      cards.push({
        id: `${idPrefix}-${idx}`,
        kind: 'texto',
        title,
        footer,
        content: chunk,
        moment,
        intro: idx === 0 ? intro : undefined,
      });
    });
  };

  // O versículo de abertura fica com o primeiro bloco da reflexão,
  // em vez de virar um cartão miúdo sozinho.
  pushText(
    'reflexao-exposicao',
    'Reflexão',
    reflexao.exposicao,
    reflexao.referencia || undefined,
    'reflexao-exposicao',
    `> ${reflexao.verso}`,
  );
  pushText(
    'reflexao-aplicacao',
    'Aplicação',
    reflexao.aplicacao,
    reflexao.referencia || undefined,
    'reflexao-aplicacao',
  );
  pushText('reflexao-oracao', 'Oração', reflexao.oracao, undefined, 'reflexao-oracao');
  if (reflexao.hino) {
    pushText('reflexao-hino', 'Hino', reflexao.hino, undefined, 'reflexao-hino');
  }

  return finalizeScrollCards(cards, chunkOptions);
}
