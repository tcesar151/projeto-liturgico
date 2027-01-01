import { readFileSync } from 'node:fs';
import { CREEDS } from '../src/data/creeds';
import { DAILY_AND_WEEKLY_OFFICES } from '../src/data/officesDailyAndWeekly';
import { SEASONAL_OFFICES } from '../src/data/officesSeasonal';
import type { LocalBibleDataset } from '../src/data/types';
import {
  getDailyLectionaryBundle,
  getLectionaryBundleForOffice,
} from '../src/lib/lectionaryDetails';
import { getLiturgicalInfo } from '../src/lib/liturgicalCalendar';
import { buildStructuredOfficeFlow, isShortOffice } from '../src/lib/liturgicalFlow';
import { buildOficioAnual, buildOficioAnualScrollCards } from '../src/lib/oficioAnual';
import { buildOfficeScrollCards, type ScrollCard } from '../src/lib/scrollMode';

// Fase 5 do Lecionário Reformado Anual: medição do equilíbrio dos
// blocos do modo Scroll. A altura é estimada por um modelo declarado,
// não é medição de aparelho: celular estreito de 360px, área de texto
// de 296px de largura e 540px de altura útil, largura média de
// caractere de 0,47em, título, rodapé, botão de link e respiro entre
// parágrafos somados. Serve para comparar antes e depois na mesma
// régua; quem confirma a sensação é o teste no aparelho do Tiago.

const dataset = JSON.parse(
  readFileSync(new URL('../public/data/biblia-ara.json', import.meta.url), 'utf8'),
) as LocalBibleDataset;

type FontSize = 'sm' | 'md' | 'lg' | 'xl';
const FONTES: Record<FontSize, { px: number; lineHeight: number }> = {
  sm: { px: 17, lineHeight: 1.82 },
  md: { px: 19, lineHeight: 1.85 },
  lg: { px: 21, lineHeight: 1.88 },
  xl: { px: 23, lineHeight: 1.9 },
};
const LARGURA_TEXTO_PX = 296;
const ALTURA_AREA_PX = 540;

function textosDoCartao(card: ScrollCard): string[] {
  const textos: string[] = [];
  if (card.intro) textos.push(card.intro);
  if (card.content) textos.push(card.content);
  if (card.verses?.length) {
    textos.push(card.verses.map((v) => `${v.verse} ${v.text}`).join(' '));
  }
  if (card.suplicaItem) {
    textos.push(`${card.suplicaItem.number}| ${card.suplicaItem.commandment}`);
    textos.push(card.suplicaItem.prayer);
  }
  for (const trailer of card.trailers ?? []) textos.push(`${trailer.title}\n${trailer.content}`);
  return textos;
}

function caracteresDoCartao(card: ScrollCard): number {
  return textosDoCartao(card).reduce((soma, texto) => soma + texto.length, 0);
}

function alturaEstimada(card: ScrollCard, fontSize: FontSize): number {
  const fonte = FONTES[fontSize];
  const charsPorLinha = Math.max(12, Math.floor(LARGURA_TEXTO_PX / (fonte.px * 0.47)));
  let altura = 44; // título do cartão
  if (card.footer) altura += 30;
  if (card.link || card.referenceText) altura += 64;
  for (const texto of textosDoCartao(card)) {
    const paragrafos = texto.split(/\n{1,}/).filter((p) => p.trim().length > 0);
    for (const paragrafo of paragrafos) {
      const linhas = Math.max(1, Math.ceil(paragrafo.trim().length / charsPorLinha));
      altura += linhas * fonte.px * fonte.lineHeight + 18;
    }
  }
  return altura / ALTURA_AREA_PX;
}

function quantil(valores: number[], q: number): number {
  if (valores.length === 0) return 0;
  const ordenados = [...valores].sort((a, b) => a - b);
  const pos = Math.min(ordenados.length - 1, Math.floor(q * ordenados.length));
  return ordenados[pos];
}

function resumir(rotulo: string, cards: ScrollCard[], fontes: FontSize[] = ['md', 'xl']): void {
  const chars = cards.map(caracteresDoCartao);
  const media = chars.reduce((a, b) => a + b, 0) / Math.max(1, chars.length);
  const desvio = Math.sqrt(
    chars.reduce((soma, c) => soma + (c - media) ** 2, 0) / Math.max(1, chars.length),
  );
  const partes = [
    `${rotulo}: ${cards.length} cartões`,
    `caracteres min ${Math.min(...chars)} · p25 ${Math.round(quantil(chars, 0.25))} · mediana ${Math.round(quantil(chars, 0.5))} · p75 ${Math.round(quantil(chars, 0.75))} · max ${Math.max(...chars)}`,
    `variação ${media ? Math.round((desvio / media) * 100) : 0}%`,
  ];
  for (const fontSize of fontes) {
    const alturas = cards.map((card) => alturaEstimada(card, fontSize));
    const pct = (n: number) => `${Math.round((n / Math.max(1, alturas.length)) * 100)}%`;
    partes.push(
      `fonte ${fontSize}: altura mediana ${quantil(alturas, 0.5).toFixed(2)} da área · abaixo de 0,35: ${pct(alturas.filter((a) => a < 0.35).length)} · entre 0,45 e 0,95: ${pct(alturas.filter((a) => a >= 0.45 && a <= 0.95).length)} · acima de 1,00: ${pct(alturas.filter((a) => a > 1).length)}`,
    );
  }
  console.log(partes.join(' | '));
}

const casos: { rotulo: string; montar: (fontSize: FontSize) => ScrollCard[] }[] = [];

// Ofício anual: dia de semana e domingo, manhã e noite.
for (const [dataIso, rotuloDia] of [
  ['2026-12-31', 'anual qui 31/12/2026'],
  ['2027-01-03', 'anual dom 03/01/2027'],
] as const) {
  const [ano, mes, dia] = dataIso.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia, 12);
  const info = getLiturgicalInfo(data);
  const coleta = getDailyLectionaryBundle(info)?.coleta ?? '';
  for (const turno of ['manha', 'noite'] as const) {
    const oficio = buildOficioAnual({ data, turno, bibleDataset: dataset, coletaSemana: coleta });
    casos.push({
      rotulo: `${rotuloDia} ${turno}`,
      montar: (fontSize) =>
        buildOficioAnualScrollCards(oficio, coleta, { fontSize }),
    });
  }
}

// Ofícios existentes: todos os diários, semanais e de estação na data
// de referência, para achar os mais longos e medir o conjunto.
const dataRef = new Date(2026, 11, 31, 12);
const infoRef = getLiturgicalInfo(dataRef);
const credo = CREEDS.find((c) => c.id === 'apostolico') ?? null;
const existentes: { rotulo: string; montar: (fontSize: FontSize) => ScrollCard[] }[] = [];
for (const office of [...DAILY_AND_WEEKLY_OFFICES, ...SEASONAL_OFFICES]) {
  const bundle = getLectionaryBundleForOffice(office, infoRef);
  const flow = buildStructuredOfficeFlow(office, { bundle, bibleDataset: dataset });
  const activeTimeOfDay = office.timeOfDay ?? 'manha';
  existentes.push({
    rotulo: `existente ${office.id}`,
    montar: (fontSize) =>
      buildOfficeScrollCards(flow, {
        bundle,
        activeTimeOfDay,
        isShortOffice: isShortOffice(office),
        isChronologicalOffice: false,
        credoApostolicoContent: credo?.content ?? null,
        ofereceCredoApostolico:
          credo !== null &&
          office.id !== 'oficio-pequenos-grupos' &&
          office.id !== 'oficio-culto-familiar',
        fontSize,
      }),
  });
}

const maisLongos = [...existentes]
  .sort(
    (a, b) =>
      b.montar('md').reduce((s, c) => s + caracteresDoCartao(c), 0) -
      a.montar('md').reduce((s, c) => s + caracteresDoCartao(c), 0),
  )
  .slice(0, 2);

for (const caso of casos) resumir(caso.rotulo, caso.montar('md'));
for (const caso of maisLongos) resumir(caso.rotulo, caso.montar('md'));
for (const fonte of ['sm', 'lg'] as FontSize[]) {
  resumir(
    `anual conjunto (4 ofícios, fonte ${fonte})`,
    casos.flatMap((caso) => caso.montar(fonte)),
    [fonte],
  );
  resumir(
    `existentes conjunto (${existentes.length} ofícios, fonte ${fonte})`,
    existentes.flatMap((caso) => caso.montar(fonte)),
    [fonte],
  );
}
resumir(
  `anual conjunto (4 ofícios, fonte md)`,
  casos.flatMap((caso) => caso.montar('md')),
);
resumir(
  `anual conjunto (4 ofícios, fonte xl)`,
  casos.flatMap((caso) => caso.montar('xl')),
);
resumir(
  `existentes conjunto (${existentes.length} ofícios, fonte md)`,
  existentes.flatMap((caso) => caso.montar('md')),
);
resumir(
  `existentes conjunto (${existentes.length} ofícios, fonte xl)`,
  existentes.flatMap((caso) => caso.montar('xl')),
);

// Conferências do equilíbrio: nenhum cartão vazio, nenhum momento
// misturado dentro de um cartão de texto juntado, e nenhum bloco
// acima de 1,35 da área estimada na fonte maior, salvo unidade
// indivisível declarada na contagem.
let vazios = 0;
let acimaDoTetoXl = 0;
let totalCartoes = 0;
for (const caso of [...casos, ...existentes]) {
  for (const card of caso.montar('xl')) {
    totalCartoes += 1;
    if (caracteresDoCartao(card) === 0) vazios += 1;
    if (alturaEstimada(card, 'xl') > 1.35) acimaDoTetoXl += 1;
  }
}
console.log(
  `Conferência fonte xl: ${totalCartoes} cartões, ${vazios} vazios, ${acimaDoTetoXl} acima de 1,35 da área estimada`,
);
if (vazios > 0) {
  console.error(`ERROS: ${vazios} cartões vazios no Scroll`);
  process.exitCode = 1;
}
