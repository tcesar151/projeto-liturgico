// Liturgia Comum Presbiteriana — resolução do domingo atual e rotações.
//
// Mapeamento por âncoras do calendário do app (Ano A/B/C, tempo litúrgico,
// datas móveis). O Guia organiza as liturgias por mês, mas as datas móveis
// (Páscoa etc.) variam: em conflito, o calendário do app vence.
// Domingos sem âncora ("Domingo Comum") preenchem os intervalos entre as
// âncoras, na ordem do Guia. Se o ano tiver mais domingos que liturgias,
// o domingo repete a liturgia do domingo anterior, com aviso (fallback).
import {
  computeAdvent1,
  computeEaster,
  formatIsoDate,
  getLiturgicalInfo,
  getLiturgicalYearLetter,
} from './liturgicalCalendar';
import { NOVO_CANTICO_URLS } from './hymnLinks';
import { CANCIONEIRO_SECOES } from '../data/cancioneiro';
import { getDailyLectionaryBundle } from './lectionaryDetails';
import {
  COLETAS_ILUMINACAO,
  ENSINO_BIBLICO_MENSAL,
  LITURGIA_COMUM,
  LiturgiaComumDomingo,
  OFERTORIO_HINOS_HNC,
  OFERTORIO_REFERENCIAS,
  ROTACAO_CONFISSAO_PERDAO,
  RotacaoConfissaoPerdao,
  VERSICULOS_GRATIDAO,
  VERSICULOS_OFERTORIO,
} from '../data/liturgiaComum';

function normalizeDate(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0, 0);
}

function addDays(d: Date, days: number): Date {
  const res = new Date(d);
  res.setDate(res.getDate() + days);
  return normalizeDate(res);
}

function diffDays(a: Date, b: Date): number {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcA - utcB) / 86400000);
}

function iso(d: Date): string {
  return formatIsoDate(d);
}

/** Primeiro domingo de um mês (0-based). */
function firstSundayOfMonth(year: number, month0: number): Date {
  const d = new Date(year, month0, 1, 12, 0, 0, 0);
  return addDays(d, (7 - d.getDay()) % 7);
}

/** N-ésimo domingo de um mês (0-based, n a partir de 1). */
function nthSundayOfMonth(year: number, month0: number, n: number): Date {
  return addDays(firstSundayOfMonth(year, month0), 7 * (n - 1));
}

/** Domingo mais próximo de uma data fixa; em empate, o domingo anterior. */
function nearestSunday(year: number, month0: number, day: number): Date {
  const target = new Date(year, month0, day, 12, 0, 0, 0);
  const before = addDays(target, -target.getDay());
  const after = addDays(before, 7);
  const dBefore = Math.abs(diffDays(target, before));
  const dAfter = Math.abs(diffDays(after, target));
  return dAfter < dBefore ? after : before;
}

const DOMINGO_POR_ORDEM: Record<number, LiturgiaComumDomingo> = Object.fromEntries(
  LITURGIA_COMUM.map((s) => [s.ordem, s])
);

/**
 * Domingos sem âncora fixa ("Domingo Comum"), na ordem do Guia.
 * Preenchem os intervalos entre as âncoras.
 */
const DOMINGOS_COMUNS_ORDEM = [
  8, 9, 10, 11, 13, 19, 20, 21, 25, 26, 27, 28, 29, 30, 31, 35, 36, 37, 39, 40,
  41, 42, 44, 46, 47, 48, 50,
];

export interface LiturgiaComumResolucao {
  domingo: LiturgiaComumDomingo;
  /** Data do domingo resolvido. */
  data: Date;
  /** Ano do lecionário (A/B/C) para as leituras do Guia. */
  ano: 'A' | 'B' | 'C';
  /** Nome do tempo litúrgico do app para esse domingo. */
  tempoNome: string;
  /** Título da semana no calendário do app. */
  tituloSemana: string;
  /** Verdadeiro quando o Guia não traz liturgia própria para o domingo. */
  fallback: boolean;
  fallbackNota: string | null;
  /** Semanas desde o 1º Domingo do Advento (base das rotações). */
  semanasDesdeAdvento: number;
  confissaoPerdao: RotacaoConfissaoPerdao;
  versiculoOfertorio: { texto: string; referencia: string };
  versiculoGratidao: { texto: string; referencia: string };
  ensinoMes: number;
}

/**
 * Resolve a liturgia do domingo da data informada.
 * Se a data não for domingo, usa o próximo domingo (a liturgia a preparar).
 */
export function resolverLiturgiaComum(dataInput: Date): LiturgiaComumResolucao {
  let sunday = normalizeDate(dataInput);
  if (sunday.getDay() !== 0) {
    sunday = addDays(sunday, 7 - sunday.getDay());
  }

  const anoCivil = sunday.getFullYear();
  // Ano cristão: começa no 1º Domingo do Advento.
  const advent1DesteAno = computeAdvent1(anoCivil);
  const advent1 = sunday >= advent1DesteAno ? advent1DesteAno : computeAdvent1(anoCivil - 1);
  const anoPascal = advent1.getFullYear() + 1;
  const pascoa = computeEaster(anoPascal);
  const advent1Seguinte = computeAdvent1(anoPascal);

  const epifania = firstSundayOfMonth(anoPascal, 0);
  const primeiroDomingoFev = firstSundayOfMonth(anoPascal, 1);
  const segundoDomingoFev = nthSundayOfMonth(anoPascal, 1, 2);

  // Âncoras: data ISO -> ordem do Guia. Prioridade em caso de colisão:
  // datas fixas da IPB > ciclo pascal > ciclo da Epifania > Advento/Natal.
  const anchors: { data: Date; ordem: number; prioridade: number }[] = [
    { data: advent1, ordem: 51, prioridade: 4 },
    { data: addDays(advent1, 7), ordem: 52, prioridade: 4 },
    { data: addDays(advent1, 14), ordem: 53, prioridade: 4 },
    { data: addDays(advent1, 21), ordem: 54, prioridade: 4 },
    {
      // Primeiro domingo depois do dia de Natal (25 de dezembro).
      data: addDays(
        new Date(advent1.getFullYear(), 11, 25, 12, 0, 0, 0),
        7 - new Date(advent1.getFullYear(), 11, 25, 12, 0, 0, 0).getDay()
      ),
      ordem: 55,
      prioridade: 4,
    },
    { data: epifania, ordem: 1, prioridade: 3 },
    { data: addDays(epifania, 7), ordem: 2, prioridade: 3 },
    { data: addDays(epifania, 14), ordem: 3, prioridade: 3 },
    { data: addDays(epifania, 21), ordem: 4, prioridade: 3 },
    { data: addDays(epifania, 28), ordem: 5, prioridade: 3 },
    { data: addDays(pascoa, -7), ordem: 14, prioridade: 2 },
    { data: pascoa, ordem: 15, prioridade: 2 },
    { data: addDays(pascoa, 7), ordem: 16, prioridade: 2 },
    { data: addDays(pascoa, 14), ordem: 17, prioridade: 2 },
    { data: addDays(pascoa, 21), ordem: 18, prioridade: 2 },
    { data: addDays(pascoa, 42), ordem: 22, prioridade: 2 },
    { data: addDays(pascoa, 49), ordem: 23, prioridade: 2 },
    { data: addDays(pascoa, 56), ordem: 24, prioridade: 2 },
    { data: addDays(advent1Seguinte, -7), ordem: 49, prioridade: 2 },
    { data: nearestSunday(anoPascal, 2, 10), ordem: 12, prioridade: 1 },
    { data: primeiroDomingoFev, ordem: 6, prioridade: 1 },
    { data: segundoDomingoFev, ordem: 7, prioridade: 1 },
    { data: nthSundayOfMonth(anoPascal, 6, 4), ordem: 32, prioridade: 1 },
    { data: nearestSunday(anoPascal, 7, 2), ordem: 33, prioridade: 1 },
    { data: nthSundayOfMonth(anoPascal, 7, 2), ordem: 34, prioridade: 1 },
    { data: nearestSunday(anoPascal, 8, 7), ordem: 38, prioridade: 1 },
    { data: nearestSunday(anoPascal, 9, 12), ordem: 43, prioridade: 1 },
    { data: nearestSunday(anoPascal, 9, 31), ordem: 45, prioridade: 1 },
  ];

  // Resolver colisões por prioridade; o deslocado volta para a fila dos
  // domingos comuns, na ordem do Guia.
  const porData = new Map<string, { ordem: number; prioridade: number }>();
  const deslocados: number[] = [];
  for (const a of anchors) {
    const key = iso(a.data);
    const atual = porData.get(key);
    if (!atual) {
      porData.set(key, { ordem: a.ordem, prioridade: a.prioridade });
    } else if (a.prioridade < atual.prioridade) {
      deslocados.push(atual.ordem);
      porData.set(key, { ordem: a.ordem, prioridade: a.prioridade });
    } else {
      deslocados.push(a.ordem);
    }
  }

  // Fila dos domingos comuns: os sem âncora + os deslocados, em ordem do Guia.
  const filaComuns = [...DOMINGOS_COMUNS_ORDEM, ...deslocados]
    .filter((o, i, arr) => arr.indexOf(o) === i)
    .sort((a, b) => a - b);

  // Todos os domingos do ano cristão (do Advento 1 até o Advento 1 seguinte).
  const domingos: Date[] = [];
  for (let d = new Date(advent1); d < advent1Seguinte; d = addDays(d, 7)) {
    domingos.push(new Date(d));
  }

  const mapa = new Map<string, number>();
  let filaIdx = 0;
  let ultimoOrdem = 51; // Advento 1 abre o ano
  const fallbacks = new Set<string>();
  for (const d of domingos) {
    const key = iso(d);
    const fixo = porData.get(key);
    if (fixo) {
      mapa.set(key, fixo.ordem);
      ultimoOrdem = fixo.ordem;
      continue;
    }
    if (filaIdx < filaComuns.length) {
      const ordem = filaComuns[filaIdx];
      filaIdx += 1;
      mapa.set(key, ordem);
      ultimoOrdem = ordem;
    } else {
      // Ano com mais domingos que liturgias: repete a anterior, com aviso.
      mapa.set(key, ultimoOrdem);
      fallbacks.add(key);
    }
  }

  const ordem = mapa.get(iso(sunday)) ?? 51;
  const domingo = DOMINGO_POR_ORDEM[ordem];
  const fallback = fallbacks.has(iso(sunday));
  const info = getLiturgicalInfo(sunday);
  const semanas = Math.floor(diffDays(sunday, advent1) / 7);

  return {
    domingo,
    data: sunday,
    ano: getLiturgicalYearLetter(sunday),
    tempoNome: info.seasonName,
    tituloSemana: info.weekTitle,
    fallback,
    fallbackNota: fallback
      ? 'O Guia não traz liturgia própria para este domingo; usa-se a liturgia do domingo anterior, adaptada à realidade da igreja local.'
      : null,
    semanasDesdeAdvento: semanas,
    confissaoPerdao:
      ROTACAO_CONFISSAO_PERDAO[((semanas % 10) + 10) % 10],
    versiculoOfertorio:
      VERSICULOS_OFERTORIO[((semanas % VERSICULOS_OFERTORIO.length) + VERSICULOS_OFERTORIO.length) % VERSICULOS_OFERTORIO.length],
    versiculoGratidao:
      VERSICULOS_GRATIDAO[((semanas % VERSICULOS_GRATIDAO.length) + VERSICULOS_GRATIDAO.length) % VERSICULOS_GRATIDAO.length],
    ensinoMes: sunday.getMonth() + 1,
  };
}

/** Domingo da semana atual (hoje, se for domingo; senão, o próximo). */
export function proximoDomingo(dataInput: Date = new Date()): Date {
  const d = normalizeDate(dataInput);
  return d.getDay() === 0 ? d : addDays(d, 7 - d.getDay());
}

export function getEnsinoBiblicoDoMes(mes: number): string {
  const texto = ENSINO_BIBLICO_MENSAL.find((e) => e.mes === mes)?.texto ?? '';
  // Remove linhas soltas "REFORMADA"/"ESCRITURAS": fragmentos do cabeçalho
  // do Guia que ficaram no texto extraído do PDF, fora do conteúdo.
  return texto
    .split('\n')
    .filter((l) => l.trim() !== 'REFORMADA' && l.trim() !== 'ESCRITURAS')
    .join('\n');
}

/**
 * Fase 7 — temas gerais do ensino bíblico de um mês, já presentes no app
 * (ENSINO_BIBLICO_MENSAL, extraídos do Guia): um por série de estudos —
 * "Tema geral: ..." nos meses 1, 2 e 4–9 e "(Tema: ...)" nos meses 3, 10,
 * 11 e 12. Usado como fallback de "O que celebramos" na Liturgia Comum
 * quando o Guia não traz explicação própria para o domingo. Devolve []
 * quando o mês não tem tema definido — nesse caso, quem chama regista
 * a pendência em vez de inventar um tema.
 */
export function getTemasGeraisDoMes(mes: number): string[] {
  const texto = getEnsinoBiblicoDoMes(mes);
  if (!texto) return [];
  const temas: string[] = [];
  for (const m of texto.matchAll(/Tema geral:\s*([^\n]+)/g)) {
    const t = m[1].trim();
    if (t && !temas.includes(t)) temas.push(t);
  }
  for (const m of texto.matchAll(/\(Tema:\s*([^)]+)\)/g)) {
    const t = m[1].trim();
    if (t && !temas.includes(t)) temas.push(t);
  }
  return temas;
}

/**
 * Oração por iluminação da Liturgia Comum: uma das 15 coletas do Guia
 * (pp. 885–888), em rotação determinística por semanas desde o Advento —
 * nunca é a coleta do lecionário e nunca se repete no domingo seguinte.
 */
/**
 * Fase 7 (ajuste) — tema central de cada mês, usado como fallback único
 * de "O que celebramos" quando o domingo não tem explicação própria.
 * Critério: o título mensal da seção de Liturgia Comum no Guia Litúrgico
 * Reformado (ex.: "JANEIRO – EPIFANIA, ORAÇÃO E VOCAÇÃO CRISTÃ", p. 325).
 * Não é o primeiro tema das séries de estudos — o título do mês no Guia
 * é o tema central daquele mês.
 */
export const TEMAS_CENTRAIS_DO_MES: Record<number, string> = {
  1: 'Epifania, Oração e Vocação Cristã',
  2: 'Vida Cristã, Vocação e Testemunho',
  3: 'Palavra, Educação Cristã e Identidade Reformada',
  4: 'Paixão, Ressurreição e Vida Nova em Cristo',
  5: 'Cristo Pastor, Família e Comunhão',
  6: 'A Palavra de Deus, Missão e Vida no Espírito',
  7: 'Cuidado Pastoral, Serviço e Formação das Novas Gerações',
  8: 'Evangelização e Trabalho Cristão',
  9: 'Deus Criador, Providente e Sustentador',
  10: 'Salvação pela Graça e Centralidade das Escrituras',
  11: 'Esperança, Gratidão e Fidelidade ao Reino',
  12: 'Advento, Encarnação e Esperança Vigilante',
};

export function getTemaCentralDoMes(mes: number): string | null {
  return TEMAS_CENTRAIS_DO_MES[mes] ?? null;
}

export function getOracaoIluminacao(
  semanasDesdeAdvento: number
): { texto: string; referencia: string } {
  const n = COLETAS_ILUMINACAO.length;
  return COLETAS_ILUMINACAO[
    ((semanasDesdeAdvento % n) + n) % n
  ];
}

export function getColetaIluminacao(data: Date): string | null {
  const bundle = getDailyLectionaryBundle(getLiturgicalInfo(data));
  return bundle?.coleta || null;
}

export function getLeiturasLecionario(data: Date): {
  leituras: string;
  coleta: string;
} | null {
  const bundle = getDailyLectionaryBundle(getLiturgicalInfo(data));
  if (!bundle) return null;
  return { leituras: bundle.primaryReadings, coleta: bundle.coleta };
}

/**
 * Fase 23 — correspondência explícita entre sugestões da Liturgia Comum e
 * cânticos do Cancioneiro Salmos e Cânticos (CSC). Chave: "ordem|texto da
 * sugestão"; valor: números CSC conferidos domingo a domingo no relatório
 * de casamento (fase23-casamento-liturgia-comum). O link CSC entra SOMENTE
 * por esta tabela — nunca pela busca de números, para um número CSC não
 * receber link do Novo Cântico por coincidência (ex.: NC 280 ≠ CSC 280).
 * Título e URL vêm do cancioneiro (src/data/cancioneiro.ts), fonte única.
 * Entradas com dois cânticos (domingos 50 e 53) trazem dois números.
 */
const CORRESPONDENCIA_CSC_LITURGIA_COMUM: Record<string, string[]> = {
  "1|Cântico: Jesus é o Rei da Glória (101 CSC)": ["101"],
  "2|Cântico: Redenção (CSC 168)": ["168"],
  "3|Cântico: Geração de adoradores (CSC 192)": ["192"],
  "4|Cântico: Renova-me (CSC 207)": ["207"],
  "6|Cântico: Buscai Primeiro (CSC 241)": ["241"],
  "7|Cântico: Consagração (CSC 243)": ["243"],
  "8|Cântico: Oferta de Amor (CSC 253)": ["253"],
  "9|Cântico: Ajuntamento (CSC 227)": ["227"],
  "10|Cântico: Este é Meu Respirar (CSC 219)": ["219"],
  "11|Cântico: Coração Igual ao Teu (CSC 189)": ["189"],
  "12|Cântico: Igreja Presente (CSC 264)": ["264"],
  "13|Cântico: A Tua Palavra é Semente (CSC 280)": ["280"],
  "15|Cântico: Pão da Vida (CSC 130)": ["130"],
  "16|Cântico: Verdadeiro Adorador (CSC 205)": ["205"],
  "17|Cântico: Redenção (CSC 168)": ["168"],
  "18|Cântico: Salvador maravilhoso": ["107"],
  "19|“Este é Meu Respirar” (CSC 219)": ["219"],
  "20|“Vem Entre Nós Morar” (CSC 240A)": ["240A"],
  "21|Cântico: Disponível em tuas mãos (CSC 245)": ["245"],
  "22|Cântico: Jesus Virá- CSC 140": ["140"],
  "23|Cântico: “O Espírito de Deus Está Aqui” (CSC 154B)": ["154B"],
  "24|Cântico: “Pai de amor” (CSC 53)": ["53"],
  "25|Cântico: Ide e Pregai (CSC 262)": ["262"],
  "26|Cântico: “Buscai Primeiro”- CSC 241.": ["241"],
  "27|Cântico: Espírito Enche a Minha Vida (CSC 152)": ["152"],
  "28|Cântico: Eu Me Rendo (CSC 251)": ["251"],
  "29|Cântico: Aliança — 228 CSC": ["228"],
  "30|Em Adoração (CSC 247)": ["247"],
  "31|Igreja Presente (CSC 264)": ["264"],
  "32|Hino da UPA (CSC 261)": ["261"],
  "33|Vaso Novo (CSC 259)": ["259"],
  "34|Família (CSC 240)": ["240"],
  "35|Ide e Pregai (CSC 262)": ["262"],
  "36|Ide e Pregai (CSC 262)": ["262"],
  "37|Cântico: Ide e Pregai (CSC 262)": ["262"],
  "38|Cântico: Nosso Deus é soberano (CSC 73)": ["73"],
  "39|Cântico: Tu és soberano (CSC 81)": ["81"],
  "40|Cântico: A Bíblia É (CSC 279A)": ["279A"],
  "41|Cânticos: Brilhar Por Ti (CSC 186)": ["186"],
  "42|Cântico: Ó Quão Grande esse Nome é (CSC 102)": ["102"],
  "43|Cântico: Celebrai com Júbilo (Salmo 100) (CSC 34).": ["34"],
  "44|Cântico: A Tua Palavra é semente (CSC 280).": ["280"],
  "45|Cântico: Hino da Reforma Protestante (CSC 267)": ["267"],
  "46|Cântico: Maranata (CSC 138).": ["138"],
  "47|Cântico: Corpo e Família (CSC 236).": ["236"],
  "48|Cântico: Livre acesso (CSC- 194)": ["194"],
  "49|Cântico: Jesus é o Rei da Glória (CSC 101).": ["101"],
  "50|Cânticos: Te Agradeço (CSC 145): Vem de Ti, Senhor (CSC 146).": ["145", "146"],
  "51|Cântico: O Verbo (CSC 114).": ["114"],
  "52|Cântico: Brilha Jesus (CSC 188).": ["188"],
  "53|Cântico: Sola Scriptura (CSC 279); Gênesis (CSC 123).": ["279", "123"],
  "54|Cântico: Minh'alma Engrandece ao Senhor (CSC 61).": ["61"],
  "55|Cântico: Nasceu o Salvador (CSC 124A).": ["124A"],
};

const CANTICO_CSC_POR_NUMERO: Record<string, { titulo: string; youtube: string }> =
  Object.fromEntries(
    CANCIONEIRO_SECOES.flatMap((s) => s.canticos).map((c) => [
      c.numero,
      { titulo: c.titulo, youtube: c.youtube },
    ])
  );

export interface LinkSugestaoHino {
  fonte: 'NC' | 'CSC';
  /** Rótulo do link: "NC 44" ou "CSC 101 — Jesus é o Rei da Glória". */
  rotulo: string;
  url: string;
}

/**
 * Resolve os links de uma sugestão da Liturgia Comum: primeiro a
 * correspondência explícita CSC (domingo + texto); sem ela, o link do
 * Novo Cântico já existente (resolverLinkHino). Sugestões CSC fora da
 * tabela e faixas NC sem casamento ficam sem link.
 */
export function resolverLinksHino(
  domingoOrdem: number,
  sugestao: string
): LinkSugestaoHino[] {
  const numeros = CORRESPONDENCIA_CSC_LITURGIA_COMUM[`${domingoOrdem}|${sugestao}`];
  if (numeros) {
    return numeros.flatMap((numero) => {
      const cantico = CANTICO_CSC_POR_NUMERO[numero];
      return cantico
        ? [
            {
              fonte: 'CSC' as const,
              rotulo: `CSC ${numero} — ${cantico.titulo}`,
              url: cantico.youtube,
            },
          ]
        : [];
    });
  }
  const nc = resolverLinkHino(sugestao);
  return nc ? [{ fonte: 'NC' as const, rotulo: `NC ${nc.numero}`, url: nc.url }] : [];
}

/**
 * Resolve o link do Novo Cântico de um hino sugerido pelo Guia.
 * As sugestões do Guia são faixas (ex.: "Jesus Salvador (38–44)").
 * Reutiliza SOMENTE links já existentes no app (NOVO_CANTICO_URLS);
 * sem link verificado, devolve null — nunca inventa URL.
 * Fase 23: sugestão que menciona CSC nunca entra nesta busca (número CSC
 * não é número do Novo Cântico), e números de salmo ("Salmo 100") também
 * não contam como número de hino.
 */
export function resolverLinkHino(
  sugestao: string
): { numero: number; url: string } | null {
  if (/\bCSC\b/i.test(sugestao)) return null;
  const semSalmo = sugestao.replace(/Salmo\s+\d{1,3}/gi, '');
  const numeros = Array.from(semSalmo.matchAll(/\d{1,3}/g)).map((m) =>
    Number(m[0])
  );
  for (const n of numeros) {
    const url = (NOVO_CANTICO_URLS as Record<number, string>)[n];
    if (url) return { numero: n, url };
  }
  return null;
}

export { OFERTORIO_HINOS_HNC, OFERTORIO_REFERENCIAS };
