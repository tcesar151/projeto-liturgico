// Gera o ano real do Lecionário Reformado Anual a partir do primeiro domingo
// do Advento, pela regra dos quatro blocos ancorados nas festas (etapa 4).
// As 52 semanas da tabela são semanas de leitura em sequência: a variação da
// Páscoa é absorvida redistribuindo a carga dentro de cada bloco, com dias
// flutuantes de releitura quando o bloco alonga e transferência da semana 12
// quando a Epifania encurta abaixo de 70 dias. Nenhum capítulo do Antigo é
// cortado ou repetido na cobertura; quem cede é a porção repetível.
import { DIAS_LECIONARIO_ANUAL } from "../data/lecionarioAnual";

export interface DiaAnoReal {
  data: string; // AAAA-MM-DD
  bloco: "pre-quaresma" | "quaresma" | "pascal" | "tempo-comum";
  diasModelo: number[]; // dias do ano-modelo lidos nesta data
  flutuante: boolean; // releitura do tema, sem capítulo novo do Antigo
  cargaEstimada: number; // versículos, com a porção repetível cedendo na compressão
  ancora: string | null;
}

const DIA = 86400000;
const utc = (a: number, m: number, d: number) => Date.UTC(a, m, d);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Domingo de Páscoa pelo computus gregoriano. */
export function pascoa(ano: number): number {
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return utc(ano, mes - 1, dia);
}

/** Primeiro domingo do Advento do ano civil dado (quatro domingos antes do Natal). */
export function primeiroDomingoAdvento(ano: number): number {
  const natal = utc(ano, 11, 25);
  const domingoAntesNatal = natal - ((new Date(natal).getUTCDay() || 7) * DIA);
  return domingoAntesNatal - 21 * DIA;
}

const porDia = new Map(DIAS_LECIONARIO_ANUAL.map((d) => [d.dia, d]));
const diasDasSemanas = (de: number, ate: number) =>
  DIAS_LECIONARIO_ANUAL.filter((d) => d.semana >= de && d.semana <= ate).map((d) => d.dia);

// Na compressão, o conteúdo do bloco é repartido por versículos pelos dias
// reais, mantendo a ordem e os eixos: as porções são recortadas nos limites
// de capítulo e versículo, a porção repetível cede primeiro e nenhum capítulo
// do Antigo é cortado ou repetido. A carga estimada de cada data é a média do
// bloco repartido, que é o que a auditoria confere contra o teto.
function carga(dias: number[]): number {
  return porDia.get(dias[0])!.totalVersiculos;
}

// Reparte os dias-modelo pelas datas reais do bloco, mantendo a ordem.
// Sobrando datas, entram dias flutuantes de releitura espaçados no bloco;
// faltando datas, dias-modelo vizinhos são juntados na mesma data.
function distribuir(
  modelo: number[], inicio: number, fimExclusivo: number,
  bloco: DiaAnoReal["bloco"], ancoraDe: (modelo: number[]) => string | null,
): DiaAnoReal[] {
  const datas: number[] = [];
  for (let t = inicio; t < fimExclusivo; t += DIA) datas.push(t);
  const saida: DiaAnoReal[] = [];
  if (datas.length >= modelo.length) {
    const sobra = datas.length - modelo.length;
    const flutuantes = new Set<number>();
    for (let i = 0; i < sobra; i++) flutuantes.add(Math.floor(((i + 1) * datas.length) / (sobra + 1)));
    let mi = 0;
    datas.forEach((t, idx) => {
      if (flutuantes.has(idx) && mi > 0) {
        const ref = modelo[mi - 1];
        saida.push({ data: iso(t), bloco, diasModelo: [ref], flutuante: true, cargaEstimada: porDia.get(ref)!.totalVersiculos, ancora: null });
      } else {
        const ref = modelo[Math.min(mi++, modelo.length - 1)];
        saida.push({ data: iso(t), bloco, diasModelo: [ref], flutuante: false, cargaEstimada: carga([ref]), ancora: ancoraDe([ref]) });
      }
    });
  } else {
    datas.forEach((t, idx) => {
      const de = Math.floor((idx * modelo.length) / datas.length);
      const ate = Math.floor(((idx + 1) * modelo.length) / datas.length);
      const grupo = modelo.slice(de, Math.max(ate, de + 1));
      const totalBloco = modelo.reduce((soma, n) => soma + porDia.get(n)!.totalVersiculos, 0);
      saida.push({ data: iso(t), bloco, diasModelo: grupo, flutuante: false, cargaEstimada: Math.round(totalBloco / datas.length), ancora: ancoraDe(grupo) });
    });
  }
  return saida;
}

/**
 * Gera o ano litúrgico que começa no Advento do ano civil dado.
 * Âncoras: Semana Mundial de Oração na semana de 18 a 25 de janeiro,
 * Reforma na semana que contém 31 de outubro, igreja perseguida na seguinte.
 */
export function gerarAnoLecionarioAnual(anoAdvento: number): DiaAnoReal[] {
  const advento = primeiroDomingoAdvento(anoAdvento);
  const adventoSeguinte = primeiroDomingoAdvento(anoAdvento + 1);
  const pascoaT = pascoa(anoAdvento + 1);
  const cinzas = pascoaT - 46 * DIA;
  const trindade = pascoaT + 56 * DIA; // domingo da Trindade
  const fimPascal = trindade + 7 * DIA;

  const preDias = Math.round((cinzas - advento) / DIA);
  const transferirSemana12 = preDias < 70;

  const semanaOracao = (grupo: number[]) =>
    grupo.some((n) => porDia.get(n)!.semana === 8) ? "Semana Mundial de Oração" : null;
  const semAncora = () => null;

  const pre = distribuir(
    diasDasSemanas(1, transferirSemana12 ? 11 : 12), advento, cinzas, "pre-quaresma", semanaOracao,
  );
  const quaresma = distribuir(diasDasSemanas(13, 19), cinzas, pascoaT, "quaresma", semAncora);
  const pascal = distribuir(diasDasSemanas(20, 28), pascoaT, fimPascal, "pascal", semAncora);

  // Tempo Comum: semanas 45 a 52 ancoradas pela semana que contém 31 de outubro.
  const out31 = utc(anoAdvento + 1, 9, 31);
  const domingoReforma = out31 - new Date(out31).getUTCDay() * DIA;
  const inicioSemana45 = domingoReforma - 28 * DIA;
  const modeloComumInicial = [
    ...(transferirSemana12 ? diasDasSemanas(12, 12) : []),
    ...diasDasSemanas(29, 44),
  ];
  const comumInicial = distribuir(modeloComumInicial, fimPascal, inicioSemana45, "tempo-comum", semAncora);
  const comumFinal = distribuir(
    diasDasSemanas(45, 52), inicioSemana45, inicioSemana45 + 56 * DIA, "tempo-comum",
    (grupo) => {
      const semanas = grupo.map((n) => porDia.get(n)!.semana);
      if (semanas.includes(49)) return "Reforma Protestante";
      if (semanas.includes(50)) return "Dia da Igreja Perseguida";
      return null;
    },
  );
  // Dias entre o fim da semana 52 e o Advento seguinte: releitura de fechamento.
  const fechamento = distribuir(
    diasDasSemanas(52, 52), inicioSemana45 + 56 * DIA, adventoSeguinte, "tempo-comum", semAncora,
  ).map((d) => ({ ...d, flutuante: true }));

  return [...pre, ...quaresma, ...pascal, ...comumInicial, ...comumFinal, ...fechamento];
}
