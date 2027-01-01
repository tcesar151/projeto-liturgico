// Texto simples (plain text) para "Copiar" — ofício e Liturgia Comum.
//
// Fase 4c: a cópia tem de espelhar a tela, na mesma ordem. Antes, o texto
// copiado do ofício era montado à mão em OfficeReader e perdia rubricas,
// o Credo Apostólico opcional, as leituras secundárias, os links "Ouvir
// salmo" por leitura, a Súplica por Santidade quando o Decálogo já estava
// embutido e o bloco "Leituras Bíblicas" dos ofícios de família (que vive
// em `step.rubric`, com `content` vazio).
//
// Estas funções são puras (sem React) para poderem ser testadas em Node
// com os dados reais do app.

import { BiblicalReading, LocalBibleDataset, Office } from '../data/types';
import { POST_READING_LITURGICAL_RESPONSE, resolveReadingListFromText } from './bibleRepository';
import { SUPLICA_POR_SANTIDADE } from './confessionalLinks';
import { CuratedHymn, OfficeFixedHymn, OfficeMomentHymn, PSALMS_PLAYLIST_URL } from './hymnLinks';
import { DailyOfficeLectionaryBundle } from './lectionaryDetails';
import { LiturgicalDayInfo } from './liturgicalCalendar';
import { dedupePsalmReadings, isShortOfficeId, StructuredLiturgicalOffice } from './liturgicalFlow';
import { LiturgiaComumResolucao, getTemaCentralDoMes, resolverLinksHino } from './liturgiaComum';
import { OFERTORIO_HINOS_HNC, OFERTORIO_REFERENCIAS } from '../data/liturgiaComum';
import {
  ADAPTACAO_LITURGIA_LOCAL,
  BENCAOS_ROTACAO,
  CHAMADAS_ADORACAO_ROTACAO,
  escolherRotacao,
  FORMA_BREVE_CEIA,
  NOTA_BENCAO_PRESBITERO,
  ORACOES_INVOCACAO_ROTACAO,
  RUBRICAS_FASE17,
  VOTOS_SAUDACAO_ROTACAO,
} from '../data/fase17';
import { ParsedLiturgySection } from './liturgyFormatter';
import { ReflexaoDiaria } from '../data/reflexoesDiarias';
import { SungPsalm } from '../data/psalms';
import {
  linhaDesdobramentoAnual,
  notaDiaAgrupadoAnual,
  OficioAnualDoDia,
} from './oficioAnual';
import { ResolvedSungPsalm, resolveSungPsalmsFromReferenceText } from './sungPsalmLinks';

/** Marcador explícito quando o texto bíblico não está disponível: a cópia
 * nunca deve mostrar só a referência, em silêncio, como se o texto lá
 * estivesse. */
export const TEXTO_BIBLICO_INDISPONIVEL = '[texto bíblico não disponível]';

/**
 * Limpa a marcação litúrgica para texto simples: a rubrica `[*...*]`
 * (itálico entre colchetes na tela) passa a `[...]`; rubricas `[...]` sem
 * asterisco ficam como estão. Normaliza quebras de linha em excesso.
 */
export function cleanLiturgicalMarkup(text: string): string {
  return text
    .replace(/\[\*([^\]]*?)\*\]/g, '[$1]')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Linha "Ouvir salmo" para um salmo cantado resolvido (mesmo formato
 * do link inline do painel do lecionário). */
export function formatSungPsalmLinkLine(item: ResolvedSungPsalm): string {
  const { psalm, substituteNote } = item;
  const stanza = psalm.stanza ? `.${psalm.stanza}` : '';
  const note = substituteNote ? ` · ${substituteNote}` : '';
  return `Ouvir salmo: Sl ${psalm.psalm}${stanza} — ${psalm.title} (${psalm.origin}) (${psalm.url})${note}`;
}

/** Links "Ouvir salmo" para os salmos citados numa referência bíblica.
 * Reutiliza SOMENTE os salmos cantados já existentes no app; sem salmo
 * resolvido, devolve lista vazia — nunca inventa URL. */
export function formatSungPsalmLinks(
  referenceText: string,
  lectionaryContextId?: string
): string[] {
  return resolveSungPsalmsFromReferenceText(referenceText, lectionaryContextId).map(
    formatSungPsalmLinkLine
  );
}

/**
 * Uma leitura bíblica em texto simples: rótulo + referência, texto
 * integral dos versos (ou o marcador de indisponível), resposta
 * litúrgica pós-leitura, coletas dos salmos e links "Ouvir salmo".
 *
 * `includePsalmCollects` / `includeSungPsalmLinks` (por omissão `true`)
 * permitem a cópia das partes principais (Fase 6), que não leva nem as
 * coletas dos salmos nem links.
 */
export function formatBiblicalReading(
  reading: BiblicalReading,
  sungPsalmContextId?: string,
  options?: {
    includePsalmCollects?: boolean;
    includeSungPsalmLinks?: boolean;
    /** Fase 23: salmos cuja coleta e link já apareceram numa leitura
     * anterior do mesmo ofício — não repetir (o mesmo salmo aparece
     * uma vez só). */
    excludePsalmNumbers?: ReadonlySet<number>;
  }
): string {
  const lines: string[] = [`${reading.label}: ${reading.referenceText}`];
  if (reading.available && reading.verses.length > 0) {
    lines.push(reading.verses.map((v) => `${v.verse} ${v.text}`).join(' '));
    lines.push(POST_READING_LITURGICAL_RESPONSE);
  } else {
    lines.push(TEXTO_BIBLICO_INDISPONIVEL);
  }
  if (options?.includePsalmCollects !== false && reading.psalmCollects) {
    for (const col of reading.psalmCollects) {
      if (options?.excludePsalmNumbers?.has(col.psalm)) continue;
      lines.push(`Coleta (Salmo ${col.psalm}): ${cleanLiturgicalMarkup(col.collect)}`);
    }
  }
  if (options?.includeSungPsalmLinks !== false) {
    const links = resolveSungPsalmsFromReferenceText(
      reading.referenceText,
      sungPsalmContextId
    ).filter((item) => !options?.excludePsalmNumbers?.has(item.psalm.psalm));
    lines.push(...links.map(formatSungPsalmLinkLine));
  }
  return lines.join('\n');
}

/** Súplica por Santidade (Êxodo 20.3-17) em texto simples, com a marcação
 * litúrgica limpa. É o texto integral do cartão opcional do passo 2. */
export function formatSuplicaPorSantidade(): string {
  return cleanLiturgicalMarkup(SUPLICA_POR_SANTIDADE.plainText());
}

export interface OfficePlainTextInput {
  office: Office;
  structuredFlow: StructuredLiturgicalOffice;
  officeBundle: DailyOfficeLectionaryBundle | null;
  dayInfo: LiturgicalDayInfo;
  fixedHymn: OfficeFixedHymn | null;
  dailyOfficeHymn: CuratedHymn | null;
  dailyOfficeSungPsalm: SungPsalm | null;
  bibleDataset: LocalBibleDataset | null;
  activeTimeOfDay: 'manha' | 'meio-dia' | 'noite';
  /** Conteúdo integral do Credo Apostólico (`CREEDS` id `apostolico`), ou null. */
  credoApostolicoContent: string | null;
  /** Verdadeiro quando a tela oferece o cartão "recitar o Credo Apostólico". */
  ofereceCredoApostolico: boolean;
  /** Hino fixo da Fase 5 depois da afirmação de fé (manhã/noite), ou null. */
  hymnAfterAffirmation?: OfficeMomentHymn | null;
  /** Hino fixo da Fase 5 depois do Pai Nosso (manhã/noite), ou null. */
  hymnAfterPaiNosso?: OfficeMomentHymn | null;
  /** Leitura cronológica da Fase 5 (dia + referência), quando o ofício
   * está no modo cronológico; a cópia espelha a tela e usa essa leitura. */
  leituraCronologica?: { dia: number; leitura: string } | null;
}

/**
 * Texto simples do ofício completo, espelhando a tela na mesma ordem:
 * cabeçalho, hino fixo, hino do dia, salmo cantado; depois os passos,
 * cada um com título + rubrica + conteúdo; no passo 4, o painel do
 * lecionário (contexto, coleta, leituras com texto integral, salmos da
 * manhã e da noite, coletas dos salmos, links "Ouvir salmo", leituras
 * secundárias, catecismo, documento confessional e leitura responsiva).
 *
 * Leituras sem texto disponível saem com o marcador
 * `[texto bíblico não disponível]`, nunca só a referência em silêncio.
 */
export function buildOfficePlainText(input: OfficePlainTextInput): string {
  const {
    office,
    structuredFlow,
    officeBundle,
    dayInfo,
    fixedHymn,
    dailyOfficeHymn,
    dailyOfficeSungPsalm,
    bibleDataset,
    activeTimeOfDay,
    credoApostolicoContent,
    ofereceCredoApostolico,
    hymnAfterAffirmation,
    hymnAfterPaiNosso,
    leituraCronologica,
  } = input;

  // Fase 6 — a cópia espelha a tela: nos ofícios curtos não entram o
  // trecho de documento confessional, a leitura responsiva, as leituras
  // adicionais dos salmos (plano de 2 meses) nem o cartão da Súplica por
  // Santidade; no modo cronológico não entram a coleta do tempo
  // litúrgico nem a leitura responsiva.
  const isShortOffice = isShortOfficeId(office.id);
  const isChronological = leituraCronologica != null;

  const parts: string[] = [office.title];
  if (office.subtitle) parts.push(office.subtitle);
  if (office.liturgicalColor) parts.push(`Cor litúrgica: ${office.liturgicalColor}`);
  if (leituraCronologica) {
    parts.push(
      `Leitura cronológica — Dia ${leituraCronologica.dia}: ${leituraCronologica.leitura} (Planner Escritura e Vida, lectio continua)`
    );
  }
  parts.push('');

  if (fixedHymn) {
    parts.push(`${fixedHymn.sectionTitle.toUpperCase()}: ${fixedHymn.linkLabel} (${fixedHymn.url})`);
    parts.push('');
  }
  // Fase 23: no modo cronológico ficam o hino fixo do ofício e os
  // cânticos fixos dos momentos; o hino do dia por estação e o salmo
  // cantado do ofício não entram (o salmo cantado aparece junto da
  // leitura, quando a leitura cita um salmo).
  if (dailyOfficeHymn && !isChronological) {
    parts.push(`HINO DO DIA: ${dailyOfficeHymn.title} — ${dailyOfficeHymn.origin} (${dailyOfficeHymn.url})`);
    parts.push('');
  }
  if (dailyOfficeSungPsalm && !isChronological) {
    parts.push(
      `SALMO CANTADO DESTE OFÍCIO: Sl ${dailyOfficeSungPsalm.psalm}${
        dailyOfficeSungPsalm.stanza ? `.${dailyOfficeSungPsalm.stanza}` : ''
      } — ${dailyOfficeSungPsalm.title} (${dailyOfficeSungPsalm.origin}) (${dailyOfficeSungPsalm.url})`
    );
    parts.push('');
  }
  // Fase 5b: links do ofício (ex. "Cante o catecismo com os seus
  // filhos" no culto familiar) — a cópia espelha a tela.
  if (office.musicLinks && office.musicLinks.length > 0) {
    parts.push('CANTE O CATECISMO COM OS SEUS FILHOS:');
    for (const m of office.musicLinks) {
      parts.push(`- ${m.title} (${m.url})`);
    }
    parts.push('');
  }

  for (const step of structuredFlow.steps) {
    parts.push(`${String(step.stepNumber).padStart(2, '0')}. ${step.title.toUpperCase()}`);

    if (step.key === 'palavra') {
      // A rubrica do passo também entra na cópia: nos ofícios de família
      // o conteúdo do bloco "Leituras Bíblicas" vive aqui (`content` vazio).
      if (step.rubric) parts.push(cleanLiturgicalMarkup(step.rubric));

      if (officeBundle) {
        // Linha de contexto do painel (como na tela, variante embutida).
        // Fase 23: no modo cronológico, só o dia do plano, sem ano de
        // ciclo nem estação — e "leitura cronológica" é dita uma vez
        // só, no cabeçalho da cópia.
        parts.push(
          isChronological
            ? officeBundle.contextTitle
            : `${officeBundle.contextTitle} · ${dayInfo.formattedDate} · Ano ${dayInfo.liturgicalYear} (Ciclo Diário ${dayInfo.dailyCycleYear})`
        );
        if (officeBundle.coleta && !isChronological) parts.push(`Coleta:\n${cleanLiturgicalMarkup(officeBundle.coleta)}\n`);

        if (structuredFlow.readings.length > 0) {
          // `structuredFlow.readings` (via `resolveOfficeReadings`) já traz
          // as leituras do lecionário E os salmos da manhã e da noite com o
          // texto integral. Na tela o painel ordena os salmos pela hora do
          // dia (à noite, o salmo da noite vem primeiro); a cópia faz igual.
          // Fase 23: no modo cronológico não há salmos do plano — as
          // leituras de salmo são só o salmo próprio do ofício, quando
          // ele tem um, já sem repetir salmo da leitura do dia.
          const dedupedReadings = dedupePsalmReadings(structuredFlow.readings);
          const lectionaryReadings = dedupedReadings.filter((r) => r.kind === 'lecionario');
          const psalmReadings = dedupedReadings.filter((r) => r.kind === 'salmo');
          const morningPsalms = psalmReadings.filter((r) => r.label.includes('Manhã'));
          const eveningPsalms = psalmReadings.filter(
            (r) => r.label.includes('Noite')
          );
          const otherPsalms = psalmReadings.filter(
            (r) => !morningPsalms.includes(r) && !eveningPsalms.includes(r)
          );
          const orderedPsalms =
            activeTimeOfDay === 'noite'
              ? [...eveningPsalms, ...morningPsalms, ...otherPsalms]
              : [...morningPsalms, ...eveningPsalms, ...otherPsalms];

          // Nos ofícios curtos as leituras adicionais dos salmos (plano
          // de 2 meses) não são exibidas — e por isso também não entram
          // na cópia; nos outros ofícios entram sempre (na tela ficam
          // atrás da seta expansível, mas a cópia inclui o conteúdo
          // expansível, como já faz com as leituras secundárias e com a
          // Súplica por Santidade). No modo cronológico o salmo próprio
          // do ofício entra sempre, inclusive nos ofícios curtos.
          const seenPsalmNumbers = new Set<number>();
          const readingsToPrint = [
            ...lectionaryReadings,
            ...(isShortOffice && !isChronological ? [] : orderedPsalms),
          ];
          for (const reading of readingsToPrint) {
            // O painel passa o id da entrada do lecionário só para as
            // leituras do lecionário (ex.: substituto de Sl 29 na Epifania 1);
            // as leituras de salmo resolvem sem contexto. No modo
            // cronológico nenhum substituto do lecionário entra: o
            // link só aparece quando o salmo vem da leitura do dia ou
            // do salmo próprio do ofício.
            const contextId =
              reading.kind === 'lecionario' && !isChronological
                ? officeBundle.entry.id
                : undefined;
            parts.push(
              formatBiblicalReading(reading, contextId, {
                excludePsalmNumbers: seenPsalmNumbers,
              })
            );
            for (const n of reading.psalmNumbers || []) seenPsalmNumbers.add(n);
            parts.push('');
          }

          // "Outras leituras do ciclo": na tela ficam atrás de um botão
          // expansível no painel; na cópia entram sempre, com texto integral.
          if (!isChronological && officeBundle.secondaryReadings && officeBundle.secondaryReadingsLabel) {
            const secondaryResolved = resolveReadingListFromText(
              bibleDataset,
              officeBundle.secondaryReadings,
              'lecionario',
              officeBundle.secondaryReadingsLabel
            );
            if (secondaryResolved.length > 0) {
              parts.push(`Outras leituras do ciclo (${officeBundle.secondaryReadingsLabel}):`);
              for (const reading of secondaryResolved) {
                parts.push(
                  formatBiblicalReading(reading, officeBundle.entry.id, {
                    excludePsalmNumbers: seenPsalmNumbers,
                  })
                );
                for (const n of reading.psalmNumbers || []) seenPsalmNumbers.add(n);
                parts.push('');
              }
            }
          }
        } else {
          // Sem leituras resolvidas (ex.: Bíblia local indisponível):
          // referências como na tela, mas com o marcador explícito.
          if (officeBundle.primaryReadings) {
            parts.push(
              isChronological
                ? `Leitura do dia: ${officeBundle.primaryReadings}`
                : `Leituras do Lecionário (${officeBundle.readingsLabel}): ${officeBundle.primaryReadings}`
            );
          }
          if (isChronological) {
            if (officeBundle.salmoDoOficio) {
              parts.push(`Salmo do ofício: ${officeBundle.salmoDoOficio}`);
            }
          } else if (!isShortOffice) {
            parts.push(
              `Leitura do Salmo: Manhã: ${officeBundle.psalmMorning} · Noite: ${officeBundle.psalmEvening} (${PSALMS_PLAYLIST_URL})`
            );
          }
          parts.push(TEXTO_BIBLICO_INDISPONIVEL);
        }
        if (officeBundle.catechism) {
          parts.push(
            isChronological
              ? `Pequeno Catecismo Reformado:\n${cleanLiturgicalMarkup(officeBundle.catechism)}`
              : `Catecismo:\n${cleanLiturgicalMarkup(officeBundle.catechism)}`
          );
        }
        if (officeBundle.confession && !isShortOffice && !isChronological) {
          parts.push(`Documento Confessional:\n${cleanLiturgicalMarkup(officeBundle.confession)}`);
        }
        if (officeBundle.responsiveReading && !isShortOffice && !isChronological) {
          parts.push(`Leitura Responsiva:\n${cleanLiturgicalMarkup(officeBundle.responsiveReading)}`);
        }
      } else {
        parts.push(
          cleanLiturgicalMarkup(
            isChronological
              ? '[*Abra as Escrituras Sagradas e leia a leitura do dia do plano cronológico.*]'
              : '[*Abra as Escrituras Sagradas seguindo o Lecionário Reformado e o Saltério do dia.*]'
          )
        );
      }
    } else {
      if (step.rubric) parts.push(cleanLiturgicalMarkup(step.rubric));
      if (step.content) parts.push(cleanLiturgicalMarkup(step.content));

      // Passo 2 — Súplica por Santidade: o cartão está na tela mesmo
      // quando o Decálogo já está embutido no passo 2, por isso entra
      // sempre (antes só entrava quando `!hasEmbeddedDecalogue`) —
      // exceto nos ofícios curtos, onde o cartão não é exibido.
      if (step.key === 'confissao' && !isShortOffice) {
        parts.push('', 'Opção de Confissão: Súplica por Santidade (Êxodo 20.3-17)');
        parts.push(formatSuplicaPorSantidade());
      }

      // Passo 6 — Credo Apostólico: entra quando a tela oferece o cartão
      // (ofícios que ainda não trazem o credo no próprio texto).
      if (
        step.key === 'credo' &&
        ofereceCredoApostolico &&
        credoApostolicoContent &&
        !step.content.includes('Creio em Deus Pai, Todo-poderoso')
      ) {
        parts.push('', 'Opção: recitar o Credo Apostólico');
        parts.push(cleanLiturgicalMarkup(credoApostolicoContent));
      }

      // Fase 5 — hino fixo depois da afirmação de fé e depois do Pai Nosso.
      if (step.key === 'credo' && hymnAfterAffirmation) {
        parts.push(
          '',
          `${hymnAfterAffirmation.sectionTitle.toUpperCase()}: ${hymnAfterAffirmation.linkLabel} (${hymnAfterAffirmation.url})`
        );
      }
      if (step.key === 'pai-nosso' && hymnAfterPaiNosso) {
        parts.push(
          '',
          `${hymnAfterPaiNosso.sectionTitle.toUpperCase()}: ${hymnAfterPaiNosso.linkLabel} (${hymnAfterPaiNosso.url})`
        );
      }
    }
    parts.push('');
  }

  return parts.join('\n');
}

/**
 * "Súplica por Santidade: ..." embutida no texto do passo 2 de um
 * ofício (só o Ofício da Manhã Completo a traz inline, entre a certeza
 * do perdão e a gratidão): nas partes principais a súplica fica de fora,
 * por isso remove-se o trecho entre "Súplica por Santidade:" e a
 * "Gratidão:" (ou "Antes das leituras bíblicas:") seguinte. Sem essa
 * ocorrência, o texto sai intacto.
 */
export function stripInlineSuplicaPorSantidade(text: string): string {
  return text
    .replace(
      /\s*Súplica por Santidade:[\s\S]*?(?=\nGratidão:|\nAntes das leituras bíblicas:|\n•|$)/,
      ''
    )
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * "Copiar partes principais" (Fase 6): só o essencial do ofício, com
 * foco maior nas leituras. Inclui, nesta ordem: oração de preparação
 * (passo 1), versículo de contrição, certeza do perdão e gratidão
 * (passo 2 — a gratidão vive dentro do texto do passo 2), oração por
 * iluminação (passo 3), coleta da semana, apenas as leituras principais
 * do lecionário — sem as leituras adicionais dos salmos (plano de 2
 * meses), sem as leituras secundárias do ciclo, sem coletas dos salmos
 * e sem links —, afirmação de fé (passo 6), Pai Nosso (passo 7) e a
 * rubrica das intercessões e dedicação (passo 8, só a rubrica).
 *
 * Ficam de fora: hinos e links, meditação indutiva (passo 5),
 * catecismo, trecho de documento confessional, Súplica por Santidade
 * (o cartão e o trecho embutido no passo 2 do Ofício da Manhã
 * Completo), coletas dos salmos e leitura responsiva. No modo
 * cronológico a coleta da semana não entra (o ofício não a exibe) e as
 * leituras principais são a leitura cronológica do dia.
 */
export function buildOfficeMainPartsPlainText(input: OfficePlainTextInput): string {
  const { office, structuredFlow, officeBundle, leituraCronologica } = input;
  const isChronological = leituraCronologica != null;

  const parts: string[] = [office.title];
  if (office.subtitle) parts.push(office.subtitle);
  if (leituraCronologica) {
    parts.push(
      `Leitura cronológica — Dia ${leituraCronologica.dia}: ${leituraCronologica.leitura} (Planner Escritura e Vida, lectio continua)`
    );
  }
  parts.push('');

  const findStep = (key: string) => structuredFlow.steps.find((s) => s.key === key);

  const pushStepContent = (key: 'invocacao' | 'confissao' | 'iluminacao' | 'credo' | 'pai-nosso') => {
    const step = findStep(key);
    if (!step) return;
    parts.push(`${String(step.stepNumber).padStart(2, '0')}. ${step.title.toUpperCase()}`);
    if (step.rubric) parts.push(cleanLiturgicalMarkup(step.rubric));
    if (step.content) {
      const content =
        key === 'confissao' ? stripInlineSuplicaPorSantidade(step.content) : step.content;
      if (content) parts.push(cleanLiturgicalMarkup(content));
    }
    parts.push('');
  };

  // 01 Oração de preparação
  pushStepContent('invocacao');
  // 02 Versículo de contrição, certeza do perdão e gratidão
  pushStepContent('confissao');
  // 03 Oração por iluminação
  pushStepContent('iluminacao');

  // 04 Coleta da semana + leituras principais
  const wordStep = findStep('palavra');
  if (wordStep) {
    parts.push(`${String(wordStep.stepNumber).padStart(2, '0')}. ${wordStep.title.toUpperCase()}`);
    // A rubrica canónica do passo 4 ("Leia com atenção as Escrituras,
    // os Salmos, a Coleta e os documentos da fé...") não entra aqui,
    // porque os salmos e os documentos ficam de fora das partes
    // principais. Nos ofícios de família a rubrica é o próprio bloco de
    // leituras, por isso mantém-se.
    if (wordStep.rubric && office.group === 'familia') {
      parts.push(cleanLiturgicalMarkup(wordStep.rubric));
    }
  }
  if (officeBundle) {
    if (officeBundle.coleta && !isChronological) {
      parts.push(`Coleta da semana:\n${cleanLiturgicalMarkup(officeBundle.coleta)}\n`);
    }
    const mainReadings = structuredFlow.readings.filter((r) => r.kind === 'lecionario');
    // Fase 23: no modo cronológico, o salmo próprio do ofício faz
    // parte das leituras principais (no modo do lecionário ele já
    // aparece dentro do texto do próprio ofício).
    const ownPsalmReadings = isChronological
      ? dedupePsalmReadings(structuredFlow.readings).filter((r) => r.kind === 'salmo')
      : [];
    const readingsToPrint = [...mainReadings, ...ownPsalmReadings];
    if (readingsToPrint.length > 0) {
      parts.push(isChronological ? 'Leitura do dia:' : `${officeBundle.readingsLabel}:`);
      for (const reading of readingsToPrint) {
        parts.push(
          formatBiblicalReading(reading, undefined, {
            includePsalmCollects: false,
            includeSungPsalmLinks: false,
          })
        );
        parts.push('');
      }
    } else if (officeBundle.primaryReadings) {
      parts.push(
        isChronological
          ? `Leitura do dia: ${officeBundle.primaryReadings}`
          : `${officeBundle.readingsLabel}: ${officeBundle.primaryReadings}`
      );
      parts.push(TEXTO_BIBLICO_INDISPONIVEL);
      parts.push('');
    }
  }
  parts.push('');

  // 06 Afirmação de fé
  pushStepContent('credo');
  // 07 Pai Nosso
  pushStepContent('pai-nosso');

  // 08 Só a rubrica das intercessões e dedicação (sem o texto da oração).
  const intercessionStep = findStep('intercessao');
  if (intercessionStep) {
    parts.push(
      `${String(intercessionStep.stepNumber).padStart(2, '0')}. ${intercessionStep.title.toUpperCase()}`
    );
    if (intercessionStep.rubric) parts.push(cleanLiturgicalMarkup(intercessionStep.rubric));
    parts.push('');
  }

  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Texto para narração do ofício: só o texto litúrgico e bíblico, na
 * ordem do ofício, sem links de hino ou cântico. Regras que espelham
 * a tela: sem a coleta nem a leitura responsiva no modo cronológico;
 * sem o trecho confessional e a leitura responsiva nos ofícios
 * curtos; nas leituras, só as principais (os salmos adicionais do
 * plano de dois meses ficam de fora em todos os ofícios) e sem a
 * Súplica por Santidade. Fase 23: no modo cronológico a narração
 * segue a mesma limpeza da tela — leitura do dia do plano, salmo
 * próprio do ofício quando houver, perguntas gerais da Lectio e a
 * pergunta do Pequeno Catecismo Reformado, sem coleta do dia,
 * salmos do plano, catecismo nem documento da semana.
 */
export function buildOfficeSpeechText(input: OfficePlainTextInput): string {
  const { office, structuredFlow, officeBundle, leituraCronologica } = input;
  const isShortOffice = isShortOfficeId(office.id);
  const isChronological = leituraCronologica != null;

  const parts = [office.title];
  if (office.subtitle) parts.push(office.subtitle);
  for (const step of structuredFlow.steps) {
    parts.push(`${step.title}.`);
    if (step.key === 'palavra' && officeBundle) {
      if (officeBundle.coleta && !isChronological) parts.push(officeBundle.coleta);
      const speechReadings = dedupePsalmReadings(structuredFlow.readings).filter(
        (r) => r.kind === 'lecionario' || (isChronological && r.kind === 'salmo')
      );
      for (const reading of speechReadings) {
        parts.push(`${reading.label}: ${reading.referenceText}`);
        if (reading.available && reading.verses.length > 0) {
          parts.push(reading.verses.map((v) => `${v.verse} ${v.text}`).join(' '));
          parts.push(POST_READING_LITURGICAL_RESPONSE);
        }
      }
      if (officeBundle.catechism) parts.push(officeBundle.catechism);
      if (officeBundle.confession && !isShortOffice && !isChronological) {
        parts.push(officeBundle.confession);
      }
      if (officeBundle.responsiveReading && !isShortOffice && !isChronological) {
        parts.push(officeBundle.responsiveReading);
      }
    } else {
      parts.push(
        step.key === 'confissao'
          ? stripInlineSuplicaPorSantidade(step.content)
          : step.content
      );
    }
  }
  return parts.join('\n');
}

export interface LiturgiaComumPlainTextInput {
  resolucao: LiturgiaComumResolucao;
  /** Data formatada como na tela ("domingo, 29 de novembro de 2026"). */
  dataFormatada: string;
  /** Bundle do lecionário do domingo (2ª opção), ou null. */
  bundleLecionario: DailyOfficeLectionaryBundle | null;
  oracaoIluminacao: { texto: string; referencia: string };
  /** Texto do ensino bíblico do mês ('' quando não há). */
  ensinoMes: string;
  /** Nome do mês do ensino bíblico (ex.: "janeiro"). */
  mesEnsinoNome: string;
  /** Secções da Leitura Litúrgica 44 — Santa Ceia (vazio quando não há). */
  secoesCeia44: ParsedLiturgySection[];
  /** Conteúdo integral do Pai Nosso, ou null (usa o texto da tela). */
  paiNossoContent: string | null;
  /** Conteúdo integral dos 10 Mandamentos, ou null. */
  dezMandamentosContent: string | null;
  /** Conteúdo integral do Credo Apostólico, ou null. */
  credoApostolicoContent: string | null;
  /** Bloco de Heidelberg da afirmação de fé. */
  afirmacaoHeidelberg: string;
  /** Bloco do Breve Catecismo da afirmação de fé, ou null. */
  afirmacaoBreve: string | null;
}

/**
 * Texto simples da Liturgia Comum Presbiteriana de um domingo, na ordem
 * exata da tela (`LiturgiaComumView`): título, data/tempo/semana/ano,
 * notas, secções 01–13, Leitura 44 (Santa Ceia) e rodapé com a fonte.
 * Hinos sem link verificado saem como "sem link verificado" — nunca se
 * inventa URL. A 2ª opção do lecionário traz só referências (sem versos).
 */
export function buildLiturgiaComumPlainText(input: LiturgiaComumPlainTextInput): string {
  const {
    resolucao: res,
    dataFormatada,
    bundleLecionario,
    oracaoIluminacao,
    ensinoMes,
    mesEnsinoNome,
    secoesCeia44,
    paiNossoContent,
    dezMandamentosContent,
    credoApostolicoContent,
    afirmacaoHeidelberg,
    afirmacaoBreve,
  } = input;
  const { domingo } = res;

  const parts: string[] = [
    'LITURGIA COMUM PRESBITERIANA',
    domingo.titulo,
  ];
  if (domingo.subtitulo) parts.push(domingo.subtitulo);
  parts.push(
    `${dataFormatada} · ${res.tempoNome} · ${res.tituloSemana} · Ano ${res.ano}`,
    ''
  );

  if (res.fallback && res.fallbackNota) {
    parts.push(cleanLiturgicalMarkup(res.fallbackNota), '');
  }
  parts.push(
    '[Essa liturgia pode ser adaptada à realidade da igreja local.]',
    ''
  );
  parts.push('COMO ADAPTAR À IGREJA LOCAL');
  for (const a of ADAPTACAO_LITURGIA_LOCAL) {
    parts.push(a.titulo);
    parts.push(a.texto);
  }
  parts.push('');

  // Fase 17 — movimento e pré-lúdio, como na tela.
  parts.push('CONVITE E PREPARAÇÃO');
  parts.push(`[${RUBRICAS_FASE17.preludio}]`, '');

  // 01 Chamada à adoração e acolhida, em rotação semanal
  const chamada = escolherRotacao(
    CHAMADAS_ADORACAO_ROTACAO,
    res.semanasDesdeAdvento,
    0
  );
  const voto = escolherRotacao(VOTOS_SAUDACAO_ROTACAO, res.semanasDesdeAdvento, 3);
  const invocacao = escolherRotacao(
    ORACOES_INVOCACAO_ROTACAO,
    res.semanasDesdeAdvento,
    1
  );
  parts.push('01. CHAMADA À ADORAÇÃO E ACOLHIDA');
  parts.push(`Chamada à adoração — ${chamada.rotulo} (${chamada.referencia})`);
  parts.push(chamada.texto);
  parts.push(
    domingo.acolhida
      ? cleanLiturgicalMarkup(domingo.acolhida)
      : 'Sem acolhida registrada no Guia para este domingo.'
  );
  parts.push('', `[${RUBRICAS_FASE17.adoracao}]`, '');
  parts.push('01b. VOTO, SAUDAÇÃO E ORAÇÃO DE INVOCAÇÃO');
  parts.push(`Voto e saudação — ${voto.rotulo} (${voto.referencia})`);
  parts.push(voto.texto);
  parts.push(`Oração de invocação — ${invocacao.rotulo} (${invocacao.referencia})`);
  parts.push(invocacao.texto);
  parts.push('');

  // 02 O que celebramos — Fase 7 (ajuste): sem explicação própria,
  // usa-se o tema central do mês (título mensal do Guia).
  parts.push('02. O QUE CELEBRAMOS');
  if (domingo.explicacao) {
    parts.push(cleanLiturgicalMarkup(domingo.explicacao));
  } else {
    const temaCentral = getTemaCentralDoMes(res.ensinoMes);
    if (temaCentral) {
      parts.push(
        `O Guia não traz uma explicação própria para este domingo. Tema central deste mês (${mesEnsinoNome}): ${temaCentral}.`
      );
    } else {
      parts.push('Sem explicação registrada no Guia para este domingo.');
    }
  }
  parts.push('');

  // 03 Confissão de pecados (Fase 18: a Confissão vem antes da Edificação)
  parts.push('CONFISSÃO');
  parts.push('03. CONFISSÃO DE PECADOS');
  parts.push(
    `${res.confissaoPerdao.confissao.fragmento} (${res.confissaoPerdao.confissao.referencia})`
  );
  parts.push(`[${RUBRICAS_FASE17.confissao}]`);
  parts.push(cleanLiturgicalMarkup(res.confissaoPerdao.confissao.texto));
  if (dezMandamentosContent) {
    parts.push('Os 10 Mandamentos (Êxodo 20.3–17):');
    parts.push(cleanLiturgicalMarkup(dezMandamentosContent));
  }
  parts.push(
    `cf. ${res.confissaoPerdao.confissao.referencia} — Guia, Contricção e Arrependimento.`
  );
  parts.push('');

  // 04 Declaração de perdão
  parts.push('04. DECLARAÇÃO DE PERDÃO');
  parts.push(
    `${res.confissaoPerdao.perdao.texto} (${res.confissaoPerdao.perdao.referencia})`
  );
  parts.push(`[${RUBRICAS_FASE17.certezaPerdao}]`);
  parts.push('');

  // 05 Gratidão
  parts.push('05. GRATIDÃO');
  parts.push(`${res.versiculoGratidao.texto} (${res.versiculoGratidao.referencia})`);
  parts.push('');

  // Fase 18 — Edificação em bloco único, depois da Gratidão.
  // 06 Leituras bíblicas (referências, como na tela)
  parts.push('EDIFICAÇÃO');
  parts.push(`06. LEITURAS BÍBLICAS — ANO ${res.ano}`);
  const leiturasManha = domingo.leituras.manha[res.ano];
  const leiturasNoite = domingo.leituras.noite[res.ano];
  parts.push('Manhã');
  if (leiturasManha.length > 0) {
    for (const ref of leiturasManha) parts.push(`- ${ref}`);
  } else {
    parts.push(`Sem leitura da manhã indicada no Guia para o Ano ${res.ano}.`);
  }
  parts.push('Noite');
  if (leiturasNoite.length > 0) {
    for (const ref of leiturasNoite) parts.push(`- ${ref}`);
  } else {
    parts.push(`Sem leitura da noite indicada no Guia para o Ano ${res.ano}.`);
  }
  parts.push('Toque na referência para ler o texto integral na Bíblia local.', '');

  // 2ª opção do Lecionário (referências + coleta, catecismo, documento
  // confessional e leitura responsiva do bundle; sem inventar versos)
  if (bundleLecionario) {
    parts.push('2ª OPÇÃO — LEITURAS DO LECIONÁRIO PARA ESTE DOMINGO');
    if (bundleLecionario.primaryReadings) {
      parts.push(`Leituras (${bundleLecionario.readingsLabel}): ${bundleLecionario.primaryReadings}`);
    }
    if (bundleLecionario.coleta) {
      parts.push(`Coleta:\n${cleanLiturgicalMarkup(bundleLecionario.coleta)}`);
    }
    if (bundleLecionario.catechism) {
      parts.push(`Catecismo:\n${cleanLiturgicalMarkup(bundleLecionario.catechism)}`);
    }
    if (bundleLecionario.confession) {
      parts.push(`Documento Confessional:\n${cleanLiturgicalMarkup(bundleLecionario.confession)}`);
    }
    if (bundleLecionario.responsiveReading) {
      parts.push(`Leitura Responsiva:\n${cleanLiturgicalMarkup(bundleLecionario.responsiveReading)}`);
    }
    parts.push('');
  }

  // 07 Catecismo litúrgico
  parts.push('07. CATECISMO LITÚRGICO');
  parts.push(`Pergunta ${domingo.catecismo.numero}: ${domingo.catecismo.pergunta}`);
  parts.push(`Resposta: ${cleanLiturgicalMarkup(domingo.catecismo.resposta)}`);
  parts.push(`[${RUBRICAS_FASE17.catecismoLeitura}]`);
  parts.push('');

  // 08 Hinos e cânticos sugeridos
  parts.push('08. HINOS E CÂNTICOS SUGERIDOS');
  if (domingo.hinos.length === 0) {
    parts.push('Sem indicação de hino ou cântico no Guia para este domingo.');
  } else {
    for (const h of domingo.hinos) {
      const rotulo = h.startsWith('Cântico:') ? 'Cântico' : 'Hino sugerido';
      // Fase 23 — mesmos links da tela: CSC por correspondência explícita
      // (dois links nas entradas com dois cânticos) e NC já existente.
      const links = resolverLinksHino(domingo.ordem, h);
      parts.push(
        links.length > 0
          ? `${rotulo}: ${h} — ${links
              .map((l) => `Ouvir ${l.rotulo}: ${l.url}`)
              .join('; ')}`
          : `${rotulo}: ${h} — sem link verificado`
      );
    }
  }
  parts.push('');

  // Ensino bíblico do mês
  if (ensinoMes) {
    parts.push(`ENSINO BÍBLICO — SUGESTÕES PARA ${mesEnsinoNome.toUpperCase()}`);
    parts.push(cleanLiturgicalMarkup(ensinoMes));
    parts.push('');
  }

  parts.push(`[${RUBRICAS_FASE17.edificacao}]`, '');

  // 09 Oração por iluminação
  parts.push('09. ORAÇÃO POR ILUMINAÇÃO');
  parts.push(cleanLiturgicalMarkup(oracaoIluminacao.texto));
  parts.push(
    'Coleta por iluminação do Guia (pp. 885–888), em rotação — varia a cada domingo.' +
      (oracaoIluminacao.referencia ? ` Ref.: ${oracaoIluminacao.referencia}` : '')
  );
  parts.push('');
  parts.push(`[${RUBRICAS_FASE17.criancas}]`, '');
  parts.push(
    '[Momento de ensino bíblico: divisão de classes na escola dominical ou sermão no culto solene]',
    ''
  );

  // 10 Ofertório
  parts.push('DEDICAÇÃO');
  parts.push('10. OFERTÓRIO');
  parts.push('[Momento de ofertório, com cântico relacionado ao sermão]');
  parts.push(
    `${res.versiculoOfertorio.texto} (${res.versiculoOfertorio.referencia})`
  );
  parts.push(`Hinos do HNC relacionados: ${OFERTORIO_HINOS_HNC.join(', ')} — sem link verificado`);
  parts.push(`Referências para o ofertório: ${OFERTORIO_REFERENCIAS.join('; ')}`);
  parts.push('');

  // 11 Afirmação de fé
  parts.push('11. AFIRMAÇÃO DE FÉ');
  parts.push(domingo.afirmacaoTitulo);
  if (afirmacaoHeidelberg) {
    parts.push(cleanLiturgicalMarkup(afirmacaoHeidelberg));
  }
  if (afirmacaoBreve) {
    parts.push('BREVE CATECISMO DE WESTMINSTER');
    parts.push(cleanLiturgicalMarkup(afirmacaoBreve));
  }
  if (credoApostolicoContent) {
    parts.push('Credo Apostólico:');
    parts.push(cleanLiturgicalMarkup(credoApostolicoContent));
  }
  parts.push('');
  parts.push(
    '[Oração pastoral: intercessão pelas necessidades da igreja, pelos enfermos, pela cidade, pelo país, pelos ministros e pela Igreja perseguida]',
    ''
  );

  // 12 Pai Nosso
  parts.push('12. PAI NOSSO');
  parts.push(
    paiNossoContent
      ? cleanLiturgicalMarkup(paiNossoContent)
      : 'Pai Nosso que estás nos céus, santificado seja o teu nome. Venha o teu reino, seja feita a tua vontade, assim na terra como no céu.'
  );
  parts.push('');

  // Leitura 44 — Santa Ceia (forma principal) e forma breve (Fase 17)
  if (secoesCeia44.length > 0) {
    parts.push('LEITURA LITÚRGICA 44 — SANTA CEIA DO SENHOR');
    for (const sec of secoesCeia44) {
      parts.push(sec.title);
      if (sec.content) parts.push(cleanLiturgicalMarkup(sec.content));
    }
    parts.push(`[${RUBRICAS_FASE17.ceia}]`);
    parts.push('');
    parts.push('FORMA BREVE DA CEIA (ALTERNATIVA)');
    for (const parte of FORMA_BREVE_CEIA) {
      parts.push(parte.titulo);
      parts.push(cleanLiturgicalMarkup(parte.texto));
    }
    parts.push('');
  }

  // Fase 17 — sequência depois da Leitura 44
  parts.push(`[${RUBRICAS_FASE17.consagracaoElementos}]`);
  parts.push(`[${RUBRICAS_FASE17.ceiaDistribuicao}]`);
  parts.push(`[${RUBRICAS_FASE17.acaoDeGracasCeia}]`);
  parts.push(`[${RUBRICAS_FASE17.avisos}]`);
  parts.push('');

  // 13 Bênção e envio
  parts.push('BÊNÇÃO');
  parts.push('13. BÊNÇÃO E ENVIO');
  const bencao =
    BENCAOS_ROTACAO[
      ((res.semanasDesdeAdvento % BENCAOS_ROTACAO.length) + BENCAOS_ROTACAO.length) %
        BENCAOS_ROTACAO.length
    ];
  parts.push(`Bênção — ${bencao.rotulo} (${bencao.referencia})`);
  parts.push(bencao.texto);
  parts.push(NOTA_BENCAO_PRESBITERO);
  parts.push('Envio');
  parts.push(cleanLiturgicalMarkup(domingo.envio));
  parts.push(`[${RUBRICAS_FASE17.amemCantado}]`);
  parts.push('');
  parts.push(`[${RUBRICAS_FASE17.posludio}]`);
  parts.push('');

  parts.push(
    `Fonte: Guia Litúrgico Reformado — Liturgia Comum Presbiteriana (Guia p. ${domingo.paginaPdf}). Leituras, catecismo, hinos, confissão, perdão e ofertório seguem o Guia; a oração por iluminação é uma das 15 coletas do Guia (pp. 885–888), em rotação.`
  );

  return parts.join('\n');
}

/**
 * Fase 14 — texto simples da Reflexão do dia (O Ciclo Diário /
 * The Daily Round, adaptada), para "Copiar reflexão": espelha a tela
 * da reflexão na mesma ordem — título do dia litúrgico, texto bíblico
 * com a referência, exposição, aplicação, oração e estrofe de hino.
 */
export function buildReflexaoPlainText(reflexao: ReflexaoDiaria): string {
  const parts: string[] = [];

  parts.push('REFLEXÃO DO DIA');
  parts.push(reflexao.titulo);
  parts.push('');

  parts.push(reflexao.verso);
  if (reflexao.referencia) parts.push(reflexao.referencia);
  parts.push('');

  parts.push(cleanLiturgicalMarkup(reflexao.exposicao));
  parts.push('');
  parts.push(cleanLiturgicalMarkup(reflexao.aplicacao));
  parts.push('');

  parts.push('ORAÇÃO');
  parts.push(cleanLiturgicalMarkup(reflexao.oracao));

  if (reflexao.hino) {
    parts.push('');
    parts.push('HINO');
    parts.push(cleanLiturgicalMarkup(reflexao.hino));
  }

  parts.push('');
  parts.push('Fonte: O Ciclo Diário (The Daily Round), reflexão adaptada — Ofício Diário Reformado.');

  return parts.join('\n');
}

/**
 * Exportação do ofício do Lecionário Reformado Anual (manhã e noite):
 * as mesmas saídas dos outros ofícios, copiar, baixar (.txt),
 * compartilhar e salvar como PDF, pelo mesmo `ExportTextActions`.
 * O texto completo espelha a tela do ofício anual na mesma ordem:
 * cabeçalho, os oito passos com rubrica e conteúdo e, no bloco da
 * Palavra, tema da semana, nota de dia agrupado quando houver,
 * desdobramento e eixo do dia, coleta da semana, leituras com
 * referência e texto integral e trecho confessional do dia.
 */
export interface OficioAnualPlainTextInput {
  oficio: OficioAnualDoDia;
  /** Título da tela, ex.: "Ofício da Manhã · Lecionário Reformado Anual". */
  titulo: string;
  /** Data formatada como na tela, ex.: "sexta-feira, 1 de janeiro de 2027". */
  dataFormatada: string;
  coletaSemana: string;
}

function cabecalhoOficioAnual(input: OficioAnualPlainTextInput): string[] {
  const { oficio, titulo, dataFormatada } = input;
  const semanas =
    oficio.semanas
      .map((semana) => `Semana ${semana.semana} · ${semana.estacao}`)
      .join(' · ') +
    (oficio.diaAnoReal.flutuante ? ' · Dia flutuante de releitura' : '') +
    (oficio.diaAnoReal.ancora ? ` · ${oficio.diaAnoReal.ancora}` : '');
  return [titulo, `Lecionário Reformado Anual · ${dataFormatada}`, semanas, ''];
}

function blocoPalavraAnual(
  input: OficioAnualPlainTextInput,
  options?: { partesPrincipais?: boolean }
): string[] {
  const { oficio, coletaSemana } = input;
  const partesPrincipais = options?.partesPrincipais === true;
  const parts: string[] = [];

  for (const semana of oficio.semanas) {
    parts.push(
      `Semana ${semana.semana} · ${semana.estacao}\nTema da semana: ${semana.temaDoutrinario}`
    );
  }
  const nota = notaDiaAgrupadoAnual(oficio.diasModelo.length);
  if (nota) parts.push(nota);
  parts.push(
    [
      'Eixo do dia',
      ...oficio.diasModelo.map(
        (dia) => `${linhaDesdobramentoAnual(dia)}\n${dia.eixo}`
      ),
    ].join('\n')
  );
  if (coletaSemana) {
    parts.push(`Coleta da semana\n${cleanLiturgicalMarkup(coletaSemana)}`);
  }
  for (const leitura of oficio.leituras) {
    parts.push(
      partesPrincipais
        ? formatBiblicalReading(leitura, undefined, {
            includePsalmCollects: false,
            includeSungPsalmLinks: false,
          })
        : formatBiblicalReading(leitura)
    );
  }
  if (!partesPrincipais) {
    parts.push(
      [
        'Trecho confessional do dia',
        ...oficio.trechosConfessionais.map((item) =>
          item.trecho
            ? `“${item.trecho.quote}”\n${item.trecho.ref}`
            : item.referenciaIndicada
        ),
      ].join('\n\n')
    );
  }
  return parts;
}

export function buildOficioAnualPlainText(
  input: OficioAnualPlainTextInput
): string {
  const { oficio } = input;
  const parts: string[] = cabecalhoOficioAnual(input);

  for (const passo of oficio.passos) {
    parts.push(
      `${String(passo.stepNumber).padStart(2, '0')}. ${passo.title.toUpperCase()}`
    );
    if (passo.rubric) parts.push(cleanLiturgicalMarkup(passo.rubric));
    if (passo.key === 'palavra') {
      parts.push(...blocoPalavraAnual(input));
    } else if (passo.content) {
      parts.push(cleanLiturgicalMarkup(passo.content));
      if (passo.key === 'invocacao') {
        parts.push(`Ouvir o intróito: ${oficio.introito.url}`);
      }
    }
    parts.push('');
  }

  return parts.join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * "Copiar partes principais" do ofício anual, como nos outros
 * ofícios: só o essencial, invocação, confissão, iluminação, tema,
 * eixo, coleta e leituras sem coletas dos salmos nem links, credo,
 * Pai Nosso e só a rubrica da intercessão. Ficam de fora a lectio
 * divina, o trecho confessional e o link do intróito.
 */
export function buildOficioAnualMainPartsPlainText(
  input: OficioAnualPlainTextInput
): string {
  const { oficio } = input;
  const parts: string[] = cabecalhoOficioAnual(input);

  for (const passo of oficio.passos) {
    if (passo.key === 'lectio') continue;
    parts.push(
      `${String(passo.stepNumber).padStart(2, '0')}. ${passo.title.toUpperCase()}`
    );
    if (passo.rubric) parts.push(cleanLiturgicalMarkup(passo.rubric));
    if (passo.key === 'palavra') {
      parts.push(...blocoPalavraAnual(input, { partesPrincipais: true }));
    } else if (passo.key !== 'intercessao' && passo.content) {
      parts.push(cleanLiturgicalMarkup(passo.content));
    }
    parts.push('');
  }

  return parts.join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
}
