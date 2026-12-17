import { BiblicalReading, ResolvedBibleVerse } from '../data/types';
import { ReflexaoDiaria } from '../data/reflexoesDiarias';
import { POST_READING_LITURGICAL_RESPONSE } from './bibleRepository';
import { SUPLICA_POR_SANTIDADE } from './confessionalLinks';
import { DailyOfficeLectionaryBundle } from './lectionaryDetails';
import { StructuredLiturgicalOffice } from './liturgicalFlow';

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
}

const MAX_CARD_CHARS = 520;
const MAX_VERSES_PER_CARD = 5;
const MAX_VERSE_CARD_CHARS = 640;

/** Divide um texto litúrgico em cartões confortáveis: agrupa
 * parágrafos até o limite e parte parágrafos longos por frases. */
export function chunkLiturgicalText(text: string, maxChars = MAX_CARD_CHARS): string[] {
  const paragraphs = text
    .split(/\n{1,}/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  if (paragraphs.length === 0) return [];

  const pieces: string[] = [];
  for (const para of paragraphs) {
    if (para.length <= maxChars) {
      pieces.push(para);
      continue;
    }
    // Parágrafo longo: parte por frases, sem cortar no meio da frase.
    const sentences = para.match(/[^.!?…]+[.!?…]+["”']?\s*|[^.!?…]+$/g) || [para];
    let current = '';
    for (const sentence of sentences) {
      const s = sentence.trim();
      if (!s) continue;
      if (current && current.length + s.length + 1 > maxChars) {
        pieces.push(current);
        current = s;
      } else {
        current = current ? `${current} ${s}` : s;
      }
    }
    if (current) pieces.push(current);
  }

  // Agrupa peças vizinhas pequenas num mesmo cartão.
  const cards: string[] = [];
  for (const piece of pieces) {
    const last = cards[cards.length - 1];
    if (last && last.length + piece.length + 2 <= maxChars) {
      cards[cards.length - 1] = `${last}\n\n${piece}`;
    } else {
      cards.push(piece);
    }
  }
  return cards;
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

function chunkVerses(verses: ResolvedBibleVerse[]): ResolvedBibleVerse[][] {
  const chunks: ResolvedBibleVerse[][] = [];
  let current: ResolvedBibleVerse[] = [];
  let chars = 0;
  for (const v of verses) {
    const len = v.text.length + 4;
    if (
      current.length > 0 &&
      (current.length >= MAX_VERSES_PER_CARD || chars + len > MAX_VERSE_CARD_CHARS)
    ) {
      chunks.push(current);
      current = [];
      chars = 0;
    }
    current.push(v);
    chars += len;
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

function readingCards(reading: BiblicalReading, titlePrefix: string): ScrollCard[] {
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
    });
    return cards;
  }

  const chunks = chunkVerses(reading.verses);
  chunks.forEach((chunk, idx) => {
    cards.push({
      id: `leitura-${reading.id}-${idx}`,
      kind: isPsalm ? 'salmo' : 'leitura',
      title: titlePrefix,
      footer: verseChunkFooter(chunk, reading.referenceText),
      verses: chunk,
      referenceText: reading.referenceText,
    });
  });

  // Resposta litúrgica ao fim de cada leitura, como no modo normal.
  cards.push({
    id: `resposta-${reading.id}`,
    kind: 'texto',
    title: 'Resposta',
    footer: reading.referenceText,
    content: POST_READING_LITURGICAL_RESPONSE,
  });

  if (reading.psalmCollects) {
    for (const col of reading.psalmCollects) {
      cards.push({
        id: `coleta-${reading.id}-${col.psalm}`,
        kind: 'coleta-salmo',
        title: `Coleta do Salmo ${col.psalm}`,
        footer: col.title || undefined,
        content: col.collect,
      });
    }
  }

  return cards;
}

function suplicaCards(): ScrollCard[] {
  const cards: ScrollCard[] = [
    {
      id: 'suplica-abertura',
      kind: 'suplica',
      title: `${SUPLICA_POR_SANTIDADE.title} (${SUPLICA_POR_SANTIDADE.referenceText})`,
      footer: SUPLICA_POR_SANTIDADE.referenceText,
      content: SUPLICA_POR_SANTIDADE.rubric,
    },
  ];
  for (const item of SUPLICA_POR_SANTIDADE.items) {
    cards.push({
      id: `suplica-${item.number}`,
      kind: 'suplica',
      title: SUPLICA_POR_SANTIDADE.title,
      footer: SUPLICA_POR_SANTIDADE.referenceText,
      suplicaItem: item,
    });
  }
  cards.push({
    id: 'suplica-gratidao',
    kind: 'suplica',
    title: SUPLICA_POR_SANTIDADE.title,
    footer: SUPLICA_POR_SANTIDADE.referenceText,
    content: `${SUPLICA_POR_SANTIDADE.gratitudeTitle} ${SUPLICA_POR_SANTIDADE.gratitudePrayer}`,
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
}

export function buildOfficeScrollCards(
  flow: StructuredLiturgicalOffice,
  options: OfficeScrollOptions
): ScrollCard[] {
  const { bundle, activeTimeOfDay, isShortOffice, isChronologicalOffice } = options;
  const cards: ScrollCard[] = [];

  const pushTextCards = (idPrefix: string, title: string, text: string, footer?: string) => {
    chunkLiturgicalText(text).forEach((chunk, idx) => {
      cards.push({
        id: `${idPrefix}-${idx}`,
        kind: 'texto',
        title,
        footer,
        content: chunk,
      });
    });
  };

  for (const step of flow.steps) {
    if (step.key === 'palavra') {
      if (!bundle) {
        pushTextCards(
          'palavra-sem-lecionario',
          step.title,
          '[*Abra as Escrituras Sagradas seguindo o Lecionário Reformado e o Saltério do dia.*]'
        );
        continue;
      }

      if (bundle.coleta && !isChronologicalOffice) {
        pushTextCards('coleta-do-dia', 'Coleta do Dia / Estação Litúrgica', bundle.coleta);
      }

      // Leituras adicionais dos salmos somente daquele turno: à noite,
      // os salmos da noite; de manhã (e ao meio-dia), os da manhã.
      const turnPsalms = flow.readings.filter((r) => {
        if (r.kind !== 'salmo') return false;
        const isMorning = r.label.includes('Manhã');
        return activeTimeOfDay === 'noite' ? !isMorning : isMorning;
      });
      for (const reading of turnPsalms) {
        cards.push(
          ...readingCards(
            reading,
            `Leitura do Salmo · ${activeTimeOfDay === 'noite' ? 'Noite' : 'Manhã'}`
          )
        );
      }

      // Leituras bíblicas completas do turno.
      for (const reading of flow.readings.filter((r) => r.kind === 'lecionario')) {
        cards.push(...readingCards(reading, reading.label));
      }

      if (bundle.catechism) {
        pushTextCards('catecismo', 'Catecismo (Pergunta & Resposta)', bundle.catechism);
      }
      if (bundle.confession && !isShortOffice) {
        pushTextCards('documento-confessional', 'Documento Confessional', bundle.confession);
      }
      if (bundle.responsiveReading && !isShortOffice && !isChronologicalOffice) {
        pushTextCards('leitura-responsiva', 'Leitura Responsiva', bundle.responsiveReading);
      }
      continue;
    }

    if (step.rubric) {
      cards.push({
        id: `rubrica-${step.key}`,
        kind: 'texto',
        title: step.title,
        content: step.rubric,
      });
    }
    if (step.content) {
      pushTextCards(`passo-${step.key}`, step.title, step.content);
    }

    // Súplica por Santidade: no Scroll ela entra por extenso, um
    // mandamento por cartão, logo depois da confissão.
    if (step.key === 'confissao') {
      cards.push(...suplicaCards());
    }

    // Opção de recitar o Credo Apostólico, como no modo normal.
    if (
      step.key === 'credo' &&
      options.ofereceCredoApostolico &&
      options.credoApostolicoContent &&
      !step.content.includes('Creio em Deus Pai, Todo-poderoso')
    ) {
      pushTextCards('credo-apostolico', 'Credo Apostólico', options.credoApostolicoContent);
    }
  }

  return cards;
}

export function buildReflexaoScrollCards(reflexao: ReflexaoDiaria): ScrollCard[] {
  const cards: ScrollCard[] = [
    {
      id: 'reflexao-verso',
      kind: 'texto',
      title: reflexao.titulo,
      footer: reflexao.referencia || undefined,
      content: `> ${reflexao.verso}`,
    },
  ];

  chunkLiturgicalText(reflexao.exposicao).forEach((chunk, idx) => {
    cards.push({
      id: `reflexao-exposicao-${idx}`,
      kind: 'texto',
      title: 'Reflexão',
      footer: reflexao.referencia || undefined,
      content: chunk,
    });
  });
  chunkLiturgicalText(reflexao.aplicacao).forEach((chunk, idx) => {
    cards.push({
      id: `reflexao-aplicacao-${idx}`,
      kind: 'texto',
      title: 'Aplicação',
      footer: reflexao.referencia || undefined,
      content: chunk,
    });
  });
  cards.push({
    id: 'reflexao-oracao',
    kind: 'texto',
    title: 'Oração',
    content: reflexao.oracao,
  });
  if (reflexao.hino) {
    chunkLiturgicalText(reflexao.hino).forEach((chunk, idx) => {
      cards.push({
        id: `reflexao-hino-${idx}`,
        kind: 'texto',
        title: 'Hino',
        content: chunk,
      });
    });
  }

  return cards;
}
