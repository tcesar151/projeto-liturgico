import { readFileSync } from 'node:fs';
import {
  CONJUNTOS_OFICIO_ANUAL,
  INTROITOS_OFICIO_ANUAL,
  PEDIDOS_INTERCESSAO_ANUAL,
} from '../src/data/cicloOficioAnual';
import { DIAS_LECIONARIO_ANUAL } from '../src/data/lecionarioAnual';
import type { LocalBibleDataset } from '../src/data/types';
import { buildBiblicalReading } from '../src/lib/bibleRepository';
import { gerarAnoLecionarioAnual } from '../src/lib/lecionarioAnualCalendario';
import {
  buildOficioAnual,
  buildOficioAnualScrollCards,
  referenciasAnuaisExplicitas,
} from '../src/lib/oficioAnual';

const dataset = JSON.parse(
  readFileSync(new URL('../public/data/biblia-ara.json', import.meta.url), 'utf8'),
) as LocalBibleDataset;

const erros: string[] = [];
const avisos: string[] = [];

if (CONJUNTOS_OFICIO_ANUAL.length !== 7) {
  erros.push(`Conjuntos semanais: ${CONJUNTOS_OFICIO_ANUAL.length}, esperado 7`);
}
if (INTROITOS_OFICIO_ANUAL.length !== 18) {
  erros.push(`Intróitos: ${INTROITOS_OFICIO_ANUAL.length}, esperado 18`);
}
if (PEDIDOS_INTERCESSAO_ANUAL.length !== 8) {
  erros.push(
    `Pedidos de intercessão: ${PEDIDOS_INTERCESSAO_ANUAL.length}, esperado 8`,
  );
}
const nc6 = INTROITOS_OFICIO_ANUAL.find((item) => item.fonte === 'Hinário Novo Cântico 6');
if (nc6?.primeiraLinha !== 'A Deus, supremo Benfeitor, anjos e homens deem louvor') {
  erros.push(`NC 6 com grafia inesperada: ${nc6?.primeiraLinha ?? 'ausente'}`);
}
for (const introito of INTROITOS_OFICIO_ANUAL) {
  if (!introito.titulo || !introito.primeiraLinha || !introito.url.startsWith('https://')) {
    erros.push(`Intróito incompleto: ${introito.fonte}`);
  }
}

let porcoes = 0;
let porcoesIndisponiveis = 0;
let divergenciasVersiculos = 0;
const divergencias: string[] = [];

for (const dia of DIAS_LECIONARIO_ANUAL) {
  for (const turno of ['manha', 'noite'] as const) {
    for (const porcao of dia[turno]) {
      porcoes += 1;
      const leitura = buildBiblicalReading({
        id: `auditoria-${dia.dia}-${turno}`,
        kind: 'lecionario',
        label: porcao.referencia,
        referenceText: porcao.referencia,
        dataset,
        references: referenciasAnuaisExplicitas(porcao.referencia),
      });
      const versiculos = leitura.available ? leitura.verses.length : 0;
      if (versiculos === 0) {
        porcoesIndisponiveis += 1;
        erros.push(`Dia ${dia.dia} ${turno}: ${porcao.referencia} não resolveu`);
      } else if (versiculos !== porcao.versiculos) {
        divergenciasVersiculos += 1;
        divergencias.push(
          `dia ${dia.dia} ${turno} ${porcao.referencia}: dados ${porcao.versiculos}, texto ARA ${versiculos}`,
        );
      }
    }
  }
}

const anosTeste = [2026, 2029, 2034, 2027];
let diasReaisConferidos = 0;
let trechosSemHarmonia = 0;
let diasAgrupados = 0;
let diasFlutuantes = 0;
let menorCarga = Number.POSITIVE_INFINITY;
let maiorCarga = 0;

for (const anoAdvento of anosTeste) {
  const ano = gerarAnoLecionarioAnual(anoAdvento);
  for (const diaReal of ano) {
    const [ano, mes, dia] = diaReal.data.split('-').map(Number);
    const data = new Date(ano, mes - 1, dia, 12);
    if (diaReal.diasModelo.length > 1) diasAgrupados += 1;
    if (diaReal.flutuante) diasFlutuantes += 1;

    for (const turno of ['manha', 'noite'] as const) {
      const oficio = buildOficioAnual({
        data,
        turno,
        bibleDataset: dataset,
        coletaSemana: 'Coleta de conferência.',
      });
      diasReaisConferidos += 1;
      menorCarga = Math.min(menorCarga, diaReal.cargaEstimada);
      maiorCarga = Math.max(maiorCarga, diaReal.cargaEstimada);

      if (oficio.passos.length !== 8) {
        erros.push(`${diaReal.data} ${turno}: ${oficio.passos.length} passos`);
      }
      if (!oficio.oracaoDiaria) {
        erros.push(`${diaReal.data} ${turno}: oração diária ausente`);
      }
      if (oficio.leituras.some((leitura) => !leitura.available)) {
        erros.push(`${diaReal.data} ${turno}: leitura indisponível`);
      }
      trechosSemHarmonia += oficio.trechosConfessionais.filter(
        (item) => !item.trecho || !item.harmoniaEntryId,
      ).length;
      const cards = buildOficioAnualScrollCards(oficio, 'Coleta de conferência.');
      if (cards.length === 0) erros.push(`${diaReal.data} ${turno}: Scroll vazio`);
      if (!cards.some((card) => card.link?.url === oficio.introito.url)) {
        erros.push(`${diaReal.data} ${turno}: link do intróito ausente no Scroll`);
      }
      if (cards.some((card) => (card.kind === 'leitura' || card.kind === 'salmo') && !card.verses?.length)) {
        erros.push(`${diaReal.data} ${turno}: cartão de versículos vazio`);
      }
    }
  }
}

if (divergencias.length > 0) {
  avisos.push(
    `${divergencias.length} porções com contagem dos dados diferente do texto ARA resolvido: ${divergencias.join('; ')}`,
  );
}

console.log(
  [
    `Dias-modelo: ${DIAS_LECIONARIO_ANUAL.length}`,
    `Porções conferidas: ${porcoes}`,
    `Porções indisponíveis: ${porcoesIndisponiveis}`,
    `Divergências de contagem de versículos: ${divergenciasVersiculos}`,
    `Ofícios reais conferidos: ${diasReaisConferidos}`,
    `Dias reais agrupados nos anos testados: ${diasAgrupados}`,
    `Dias flutuantes nos anos testados: ${diasFlutuantes}`,
    `Carga diária registrada: ${menorCarga} a ${maiorCarga} versículos`,
    `Trechos sem ligação com a Harmonia: ${trechosSemHarmonia}`,
    `Conjuntos: ${CONJUNTOS_OFICIO_ANUAL.length}; intróitos: ${INTROITOS_OFICIO_ANUAL.length}; pedidos de intercessão: ${PEDIDOS_INTERCESSAO_ANUAL.length}`,
  ].join('\n'),
);

for (const aviso of avisos) console.log(`AVISO: ${aviso}`);
if (erros.length > 0) {
  console.error(`ERROS (${erros.length}):\n${erros.slice(0, 50).join('\n')}`);
  process.exitCode = 1;
} else {
  console.log('Auditoria do ofício anual: sem erros.');
}
