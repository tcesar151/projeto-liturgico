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
  linhaDesdobramentoAnual,
  notaDiaAgrupadoAnual,
  referenciasAnuaisExplicitas,
} from '../src/lib/oficioAnual';
import {
  buildOficioAnualMainPartsPlainText,
  buildOficioAnualPlainText,
} from '../src/lib/plainText';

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

// Exportação (copiar, baixar .txt, salvar como PDF): o texto completo
// tem de levar o ofício inteiro do dia, tema da semana,
// desdobramento, eixo, leituras com referência e texto, trecho
// confessional e, em dia agrupado, a nota breve. Conferido num dia
// agrupado real, 2027-01-01, e num dia comum, manhã e noite.
let exportacoesConferidas = 0;
for (const [rotulo, data] of [
  ['dia agrupado', new Date(2027, 0, 1, 12)],
  ['dia comum', new Date(2027, 0, 4, 12)],
] as const) {
  for (const turno of ['manha', 'noite'] as const) {
    const oficio = buildOficioAnual({
      data,
      turno,
      bibleDataset: dataset,
      coletaSemana: 'Coleta de conferência.',
    });
    const entrada = {
      oficio,
      titulo: turno === 'manha' ? 'Ofício da Manhã' : 'Ofício da Noite',
      dataFormatada: 'data de conferência',
      coletaSemana: 'Coleta de conferência.',
    };
    const texto = buildOficioAnualPlainText(entrada);
    const partesPrincipais = buildOficioAnualMainPartsPlainText(entrada);
    exportacoesConferidas += 1;
    const exigidos: [string, string][] = [
      ...oficio.semanas.map(
        (semana) =>
          [`Tema da semana: ${semana.temaDoutrinario}`, 'tema da semana'] as [
            string,
            string,
          ],
      ),
      ...oficio.diasModelo.flatMap((dia) => [
        [linhaDesdobramentoAnual(dia), 'desdobramento'] as [string, string],
        [dia.eixo, 'eixo do dia'] as [string, string],
      ]),
      ...oficio.leituras.map(
        (leitura) =>
          [`${leitura.label}: ${leitura.referenceText}`, 'referência da leitura'] as [
            string,
            string,
          ],
      ),
      ...oficio.trechosConfessionais.map(
        (item) =>
          [
            item.trecho ? item.trecho.ref : item.referenciaIndicada,
            'trecho confessional',
          ] as [string, string],
      ),
      ['Coleta de conferência.', 'coleta da semana'],
      [oficio.introito.url, 'link do intróito'],
    ];
    for (const [trecho, nome] of exigidos) {
      if (!texto.includes(trecho)) {
        erros.push(
          `Exportação ${rotulo} ${turno}: falta ${nome} (${trecho.slice(0, 60)})`,
        );
      }
    }
    const nota = notaDiaAgrupadoAnual(oficio.diasModelo.length);
    if (nota && !texto.includes(nota)) {
      erros.push(`Exportação ${rotulo} ${turno}: falta a nota de dia agrupado`);
    }
    if (!nota && texto.includes('foram reunidas neste ofício')) {
      erros.push(`Exportação ${rotulo} ${turno}: nota de agrupado em dia comum`);
    }
    if (texto.includes('[texto bíblico não disponível]')) {
      erros.push(`Exportação ${rotulo} ${turno}: leitura sem texto`);
    }
    if (texto.includes('[*') || partesPrincipais.includes('[*')) {
      erros.push(`Exportação ${rotulo} ${turno}: marcação litúrgica vazou`);
    }
    if (!partesPrincipais.includes('Tema da semana:')) {
      erros.push(`Partes principais ${rotulo} ${turno}: falta o tema da semana`);
    }
    if (partesPrincipais.length >= texto.length) {
      erros.push(
        `Partes principais ${rotulo} ${turno}: não é menor que o texto completo`,
      );
    }
    console.log(
      `Exportação ${rotulo} ${turno}: ${texto.length} caracteres, partes principais ${partesPrincipais.length}.`,
    );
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
    `Exportações conferidas: ${exportacoesConferidas}`,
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
