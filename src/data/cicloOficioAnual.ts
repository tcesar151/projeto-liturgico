import { CANCIONEIRO_SECOES } from './cancioneiro';
import { NOVO_CANTICO_URLS } from '../lib/hymnLinks';

// Fase 3 do Lecionário Reformado Anual: ciclo do ofício montado somente
// com recursos que já estavam no aplicativo. Este arquivo guarda as
// ligações aprovadas pelo Tiago, sem redigitar orações nem letras de
// hinos. Marcas dele: 1b, a oração diária também faz o papel de
// gratidão; 2a, o intróito avança um por dia; 3b, grafia atualizada na
// primeira linha do NC 6; 4a, lista de intróitos aprovada como está.

export type TurnoOficioAnual = 'manha' | 'noite';

export interface ConjuntoOficioAnual {
  diaSemana: number; // 0 = domingo
  nomeDia: string;
  versiculoInvocacao: string;
  oracaoDiariaManhaId: string;
  oracaoDiariaNoiteId: string;
  indiceConfissaoPerdao: number;
  indiceVersiculoGratidao: number;
}

export const CONJUNTOS_OFICIO_ANUAL: ConjuntoOficioAnual[] = [
  {
    diaSemana: 0,
    nomeDia: 'Domingo',
    versiculoInvocacao: 'Salmos 50:15',
    oracaoDiariaManhaId: 'prayer-1',
    oracaoDiariaNoiteId: 'prayer-2',
    indiceConfissaoPerdao: 0,
    indiceVersiculoGratidao: 0,
  },
  {
    diaSemana: 1,
    nomeDia: 'Segunda-feira',
    versiculoInvocacao: 'Salmos 86:5-7',
    oracaoDiariaManhaId: 'prayer-3',
    oracaoDiariaNoiteId: 'prayer-4',
    indiceConfissaoPerdao: 1,
    indiceVersiculoGratidao: 1,
  },
  {
    diaSemana: 2,
    nomeDia: 'Terça-feira',
    versiculoInvocacao: 'Salmos 145:18-19',
    oracaoDiariaManhaId: 'prayer-5',
    oracaoDiariaNoiteId: 'prayer-6',
    indiceConfissaoPerdao: 2,
    indiceVersiculoGratidao: 2,
  },
  {
    diaSemana: 3,
    nomeDia: 'Quarta-feira',
    versiculoInvocacao: 'Joel 2:32',
    oracaoDiariaManhaId: 'prayer-7',
    oracaoDiariaNoiteId: 'prayer-8',
    indiceConfissaoPerdao: 3,
    indiceVersiculoGratidao: 3,
  },
  {
    diaSemana: 4,
    nomeDia: 'Quinta-feira',
    versiculoInvocacao: 'Mateus 7:7-11',
    oracaoDiariaManhaId: 'prayer-9',
    oracaoDiariaNoiteId: 'prayer-10',
    indiceConfissaoPerdao: 4,
    indiceVersiculoGratidao: 4,
  },
  {
    diaSemana: 5,
    nomeDia: 'Sexta-feira',
    versiculoInvocacao: 'João 14:13-14',
    oracaoDiariaManhaId: 'prayer-11',
    oracaoDiariaNoiteId: 'prayer-12',
    indiceConfissaoPerdao: 5,
    indiceVersiculoGratidao: 5,
  },
  {
    diaSemana: 6,
    nomeDia: 'Sábado',
    versiculoInvocacao: 'Hebreus 4:16',
    oracaoDiariaManhaId: 'prayer-13',
    oracaoDiariaNoiteId: 'prayer-14',
    indiceConfissaoPerdao: 6,
    indiceVersiculoGratidao: 6,
  },
];

export interface IntroitoOficioAnual {
  id: string;
  fonte: string;
  titulo: string;
  primeiraLinha: string;
  url: string;
}

const introitosNovoCantico: IntroitoOficioAnual[] = [
  {
    id: 'nc-1',
    fonte: 'Hinário Novo Cântico 1',
    titulo: 'Doxologia',
    primeiraLinha: 'Justo é o Senhor em seus santos caminhos',
    url: NOVO_CANTICO_URLS[1],
  },
  {
    id: 'nc-5',
    fonte: 'Hinário Novo Cântico 5',
    titulo: 'Trindade adorada',
    primeiraLinha: 'Glória seja ao Pai, ao Filho e ao Santo Espírito',
    url: NOVO_CANTICO_URLS[5],
  },
  {
    id: 'nc-6',
    fonte: 'Hinário Novo Cântico 6',
    titulo: 'Doxologia',
    // Marca 3b do Tiago: grafia atualizada somente nesta primeira linha.
    primeiraLinha: 'A Deus, supremo Benfeitor, anjos e homens deem louvor',
    url: NOVO_CANTICO_URLS[6],
  },
  {
    id: 'nc-12',
    fonte: 'Hinário Novo Cântico 12',
    titulo: 'Glória a Deus',
    primeiraLinha: 'Santo! Santo! Santo! Deus dos Exércitos',
    url: NOVO_CANTICO_URLS[12],
  },
  {
    id: 'nc-44',
    fonte: 'Hinário Novo Cântico 44',
    titulo: 'Louvores ao Senhor',
    primeiraLinha: 'Louvemos ao Senhor, ao Pai da eternidade',
    url: NOVO_CANTICO_URLS[44],
  },
];

const NUMEROS_INTROITOS_CANCIONEIRO = [
  '32',
  '34',
  '41',
  '47',
  '49',
  '52',
  '57',
  '62',
  '65',
  '67',
  '70',
  '72',
  '79',
] as const;

const canticosPorNumero = new Map(
  CANCIONEIRO_SECOES.flatMap((secao) =>
    secao.canticos.map((cantico) => [cantico.numero, cantico] as const),
  ),
);

const introitosCancioneiro: IntroitoOficioAnual[] =
  NUMEROS_INTROITOS_CANCIONEIRO.flatMap((numero) => {
    const cantico = canticosPorNumero.get(numero);
    if (!cantico) return [];
    return [
      {
        id: `csc-${numero}`,
        fonte: `Cancioneiro Salmos e Cânticos ${numero}`,
        titulo: cantico.titulo,
        primeiraLinha: cantico.primeiraLinha,
        url: cantico.youtube,
      },
    ];
  });

export const INTROITOS_OFICIO_ANUAL: IntroitoOficioAnual[] = [
  ...introitosNovoCantico,
  ...introitosCancioneiro,
];

export const PEDIDOS_INTERCESSAO_ANUAL = [
  'Familiares',
  'Amigos',
  'Igreja local e universal',
  'Cristãos perseguidos',
  'Enfermos',
  'Cidade',
  'País',
  'Pessoas afastadas da fé',
] as const;

export function getConjuntoOficioAnual(diaSemana: number): ConjuntoOficioAnual {
  const indice = ((diaSemana % 7) + 7) % 7;
  return CONJUNTOS_OFICIO_ANUAL[indice];
}

export function getIntroitoOficioAnual(indiceDiaAno: number): IntroitoOficioAnual {
  const total = INTROITOS_OFICIO_ANUAL.length;
  const indice = ((indiceDiaAno % total) + total) % total;
  return INTROITOS_OFICIO_ANUAL[indice];
}
