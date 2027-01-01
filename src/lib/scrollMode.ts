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
}

// Limites conservadores (correção Fase 20): com a fonte de leitura
// maior (23px) e a fonte reforçada, cartões acima destes tamanhos
// estouravam a altura da tela do celular e o texto ficava cortado.
// Mesmo assim, versículos ou frases isoladas muito longos podem
// passar do limite; nesses casos o leitor rola o texto dentro do
// cartão até o fim antes de trocar de cartão.
const MAX_CARD_CHARS = 380;
const MAX_VERSES_PER_CARD = 4;
const MAX_VERSE_CARD_CHARS = 460;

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
    // Frase isolada maior que o limite é partida por palavras, para
    // nenhum cartão nascer grande demais para a tela.
    const sentences = para.match(/[^.!?…]+[.!?…]+["”']?\s*|[^.!?…]+$/g) || [para];
    let current = '';
    const pushCurrent = () => {
      if (current) pieces.push(current);
      current = '';
    };
    for (const sentence of sentences) {
      const s = sentence.trim();
      if (!s) continue;
      if (s.length > maxChars) {
        pushCurrent();
        let rest = s;
        while (rest.length > maxChars) {
          let cut = rest.lastIndexOf(' ', maxChars);
          if (cut < Math.floor(maxChars * 0.5)) cut = maxChars;
          pieces.push(rest.slice(0, cut).trim());
          rest = rest.slice(cut).trim();
        }
        current = rest;
        continue;
      }
      if (current && current.length + s.length + 1 > maxChars) {
        pushCurrent();
        current = s;
      } else {
        current = current ? `${current} ${s}` : s;
      }
    }
    pushCurrent();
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

export function buildReadingScrollCards(
  reading: BiblicalReading,
  titlePrefix: string,
  excludePsalmNumbers?: ReadonlySet<number>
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
      // Fase 23: o mesmo salmo aparece uma vez só — sem repetir a
      // coleta de um salmo que já veio numa leitura principal.
      if (excludePsalmNumbers?.has(col.psalm)) continue;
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
    // Oração longa do mandamento vira cartões seguidos: o primeiro
    // traz o mandamento, os seguintes continuam a oração.
    const prayerChunks = chunkLiturgicalText(item.prayer);
    prayerChunks.forEach((chunk, idx) => {
      if (idx === 0) {
        cards.push({
          id: `suplica-${item.number}`,
          kind: 'suplica',
          title: SUPLICA_POR_SANTIDADE.title,
          footer: SUPLICA_POR_SANTIDADE.referenceText,
          suplicaItem: { ...item, prayer: chunk },
        });
      } else {
        cards.push({
          id: `suplica-${item.number}-${idx}`,
          kind: 'suplica',
          title: SUPLICA_POR_SANTIDADE.title,
          footer: SUPLICA_POR_SANTIDADE.referenceText,
          content: chunk,
        });
      }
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
          isChronologicalOffice
            ? '[*Abra as Escrituras Sagradas e leia a leitura do dia do plano cronológico.*]'
            : '[*Abra as Escrituras Sagradas seguindo o Lecionário Reformado e o Saltério do dia.*]'
        );
        continue;
      }

      if (bundle.coleta && !isChronologicalOffice) {
        pushTextCards('coleta-do-dia', 'Coleta do Dia / Estação Litúrgica', bundle.coleta);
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
            mainPsalms
          )
        );
      }

      // Leituras bíblicas completas do turno.
      for (const reading of dedupedReadings.filter((r) => r.kind === 'lecionario')) {
        cards.push(...buildReadingScrollCards(reading, reading.label));
      }

      if (bundle.catechism) {
        pushTextCards(
          'catecismo',
          isChronologicalOffice
            ? 'Pequeno Catecismo Reformado'
            : 'Catecismo (Pergunta & Resposta)',
          bundle.catechism
        );
      }
      if (bundle.confession && !isShortOffice && !isChronologicalOffice) {
        pushTextCards('documento-confessional', 'Documento Confessional', bundle.confession);
      }
      if (bundle.responsiveReading && !isShortOffice && !isChronologicalOffice) {
        pushTextCards('leitura-responsiva', 'Leitura Responsiva', bundle.responsiveReading);
      }
      continue;
    }

    if (step.rubric) {
      pushTextCards(`rubrica-${step.key}`, step.title, step.rubric);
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
  chunkLiturgicalText(reflexao.oracao).forEach((chunk, idx) => {
    cards.push({
      id: `reflexao-oracao-${idx}`,
      kind: 'texto',
      title: 'Oração',
      content: chunk,
    });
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
