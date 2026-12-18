// Fase 23 — montagem do ofício cronológico sem elementos do
// lecionário (limpeza completa, marcas 8A e 9A do questionário).
//
// A partir do bundle do dia, o bundle cronológico mantém só a
// leitura do dia do plano cronológico: saem a coleta do dia, os
// salmos do plano de dois meses (com as coletas de cada salmo), o
// catecismo e o documento confessional da semana, a leitura
// responsiva da semana e as leituras secundárias do ciclo. No lugar
// do catecismo da semana entra uma pergunta do Pequeno Catecismo
// Reformado em rotação pelo dia do plano, para a pessoa percorrer
// as 26 perguntas ao longo do ano. O salmo próprio do ofício, quando
// o ofício tem um, é registrado em `salmoDoOficio` e resolvido como
// leitura no fluxo do ofício (ver `resolveOfficeReadings`).

import {
  CATECISMO_TOTAL_PERGUNTAS,
  PEQUENO_CATECISMO,
  PerguntaCatecismo,
} from '../data/pequenoCatecismo';
import { getNumeroPerguntaPequenoCatecismo } from '../data/leituraCronologica';
import { DailyOfficeLectionaryBundle } from './lectionaryDetails';
import { OFFICE_OWN_PSALM_REFS } from './liturgicalFlow';

export interface PerguntaPequenoCatecismoDoDia extends PerguntaCatecismo {
  /** Título da parte do catecismo (Criação, Queda, Redenção, Consumação). */
  parteTitulo: string;
}

/** Pergunta do Pequeno Catecismo Reformado para um dia do plano. */
export function getPerguntaPequenoCatecismoDoDia(dia: number): PerguntaPequenoCatecismoDoDia {
  const numero = getNumeroPerguntaPequenoCatecismo(dia, CATECISMO_TOTAL_PERGUNTAS);
  for (const parte of PEQUENO_CATECISMO) {
    const pergunta = parte.perguntas.find((p) => p.numero === numero);
    if (pergunta) return { ...pergunta, parteTitulo: parte.titulo };
  }
  const primeira = PEQUENO_CATECISMO[0].perguntas[0];
  return { ...primeira, parteTitulo: PEQUENO_CATECISMO[0].titulo };
}

/**
 * Texto da pergunta do dia para exibição, cópia, Scroll e narração.
 * As referências bíblicas ficam no texto e viram links clicáveis na
 * tela pelo mesmo caminho das demais referências do aplicativo.
 */
export function formatPerguntaPequenoCatecismo(pergunta: PerguntaPequenoCatecismoDoDia): string {
  return [
    `Pergunta ${pergunta.numero}: ${pergunta.pergunta}`,
    `Resposta: ${pergunta.resposta}`,
    `Referências: ${pergunta.referencias}`,
  ].join('\n');
}

/**
 * Bundle do ofício cronológico a partir do bundle do dia. O
 * cabeçalho mostra só o dia do plano, sem ano de ciclo nem estação,
 * e a leitura do dia é a do plano cronológico. `entry` e `details`
 * são mantidos apenas como registro interno; nenhum campo do
 * lecionário é exibido a partir deles neste modo (os links "Ouvir
 * salmo" não usam o contexto do lecionário, para não trazerem
 * substitutos ligados a ele).
 */
export function buildChronologicalBundle(
  base: DailyOfficeLectionaryBundle,
  leituraCronologica: { dia: number; leitura: string },
  officeId: string
): DailyOfficeLectionaryBundle {
  const pergunta = getPerguntaPequenoCatecismoDoDia(leituraCronologica.dia);
  return {
    ...base,
    contextTitle: `Dia ${leituraCronologica.dia} do plano`,
    readingsLabel: 'Leitura do dia',
    primaryReadings: leituraCronologica.leitura,
    secondaryReadings: undefined,
    secondaryReadingsLabel: undefined,
    coleta: '',
    psalmMorning: '',
    psalmEvening: '',
    catechism: formatPerguntaPequenoCatecismo(pergunta),
    confession: '',
    responsiveReading: '',
    cronologicoDia: leituraCronologica.dia,
    salmoDoOficio: OFFICE_OWN_PSALM_REFS[officeId],
    pequenoCatecismoNumero: pergunta.numero,
  };
}
