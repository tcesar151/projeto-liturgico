import {
  getConjuntoOficioAnual,
  getIntroitoOficioAnual,
  PEDIDOS_INTERCESSAO_ANUAL,
  TurnoOficioAnual,
} from '../data/cicloOficioAnual';
import { HARMONIA_LITURGICA } from '../data/harmoniaLiturgica';
import type { HarmoniaExcerpt } from '../data/harmoniaTematica';
import {
  DIAS_LECIONARIO_ANUAL,
  DiaLecionarioAnual,
  SEMANAS_LECIONARIO_ANUAL,
  SemanaLecionarioAnual,
} from '../data/lecionarioAnual';
import {
  ROTACAO_CONFISSAO_PERDAO,
  VERSICULOS_GRATIDAO,
} from '../data/liturgiaComum';
import { DAILY_AND_WEEKLY_OFFICES } from '../data/officesDailyAndWeekly';
import { PRAYERS } from '../data/prayers';
import {
  BiblicalReading,
  BiblicalReference,
  LocalBibleDataset,
} from '../data/types';
import { parseBibleReferences } from './bibleParser';
import { buildBiblicalReading } from './bibleRepository';
import { STANDARD_LITURGICAL_FALLBACKS } from './confessionalLinks';
import {
  DiaAnoReal,
  gerarAnoLecionarioAnual,
  primeiroDomingoAdvento,
} from './lecionarioAnualCalendario';
import { getOracaoIluminacao } from './liturgiaComum';
import {
  LECTIO_DIVINA_GERAL_CRONOLOGICO,
  LiturgicalFlowStep,
} from './liturgicalFlow';
import {
  buildReadingScrollCards,
  chunkLiturgicalText,
  finalizeScrollCards,
  ScrollCard,
  ScrollChunkOptions,
} from './scrollMode';

export interface TrechoConfessionalAnual {
  diaModelo: number;
  referenciaIndicada: string;
  harmoniaEntryId: string | null;
  trecho: HarmoniaExcerpt | null;
}

export interface OficioAnualDoDia {
  data: Date;
  dataIso: string;
  turno: TurnoOficioAnual;
  diaAnoReal: DiaAnoReal;
  indiceDiaAno: number;
  diasModelo: DiaLecionarioAnual[];
  semanas: SemanaLecionarioAnual[];
  conjunto: ReturnType<typeof getConjuntoOficioAnual>;
  introito: ReturnType<typeof getIntroitoOficioAnual>;
  oracaoDiaria: { id: string; title: string; content: string } | null;
  confissaoPerdao: (typeof ROTACAO_CONFISSAO_PERDAO)[number];
  versiculoGratidao: (typeof VERSICULOS_GRATIDAO)[number];
  iluminacao: ReturnType<typeof getOracaoIluminacao>;
  leituras: BiblicalReading[];
  trechosConfessionais: TrechoConfessionalAnual[];
  dedicacaoFinal: string;
  passos: LiturgicalFlowStep[];
}

const DIA_MS = 86400000;

/**
 * Melhoria do Lecionário Reformado Anual (PR 1, explicação): frase
 * curta de cada desdobramento da semana, para a pessoa aprender o
 * ritmo promessa, cumprimento, contraste, exemplo, ensino, prática e
 * descanso usando o ofício, manhã, noite e Scroll (marca 5a).
 */
export const FRASES_DESDOBRAMENTO_ANUAL: Record<string, string> = {
  promessa:
    'O que Deus prometeu. A semana abre olhando para a palavra que Deus deu e que sustenta a fé do povo dele.',
  cumprimento:
    'Como Deus cumpriu, e cumpre, o que prometeu, acima de tudo em Cristo.',
  contraste:
    'O que se opõe à promessa: o pecado, o mundo e o coração que resiste. É o dia de enxergar o problema sem disfarce.',
  exemplo:
    'Pessoas e situações da Bíblia que mostram o tema acontecendo na vida real, para imitar o que é bom e fugir do que é mau. No meio da semana, o trecho confessional do dia é uma pergunta de catecismo, Heidelberg, Breve Catecismo ou Genebra, em rodízio.',
  ensino:
    'A doutrina da semana explicada com calma, para a cabeça entender o que o coração já ouviu nas leituras.',
  'prática':
    'O que muda na vida: arrependimento, obediência, oração e amor ao próximo, sem ficar só na teoria.',
  descanso:
    'A semana fecha em confiança e exame diante de Deus, descansando na graça antes de um novo domingo.',
};

/** "Hoje é dia de promessa. ..." com a frase curta do desdobramento. */
export function linhaDesdobramentoAnual(dia: DiaLecionarioAnual): string {
  const frase = FRASES_DESDOBRAMENTO_ANUAL[dia.desdobramento];
  return frase
    ? `Hoje é dia de ${dia.desdobramento}. ${frase}`
    : `Hoje é dia de ${dia.desdobramento}.`;
}

/**
 * Nota breve para o dia agrupado, quando o calendário real reúne as
 * leituras de mais de um dia na mesma data. Linguagem simples, sem
 * termos de bastidor, para quem usa entender por que há leituras a
 * mais hoje. Devolve null em dia comum.
 */
export function notaDiaAgrupadoAnual(quantidadeDias: number): string | null {
  if (quantidadeDias < 2) return null;
  const dias = quantidadeDias === 2 ? 'dois' : String(quantidadeDias);
  return `Hoje as leituras de ${dias} dias foram reunidas neste ofício, para nenhuma ficar de fora e a Bíblia toda ser lida no ano.`;
}

/**
 * Bloco do eixo de cada dia, sempre com o desdobramento e a frase
 * curta antes do eixo, também em dia agrupado ou de releitura. Em
 * dia agrupado a nota breve abre o bloco, no modo normal e no
 * Scroll.
 */
export function textoEixosAnual(diasModelo: DiaLecionarioAnual[]): string {
  const nota = notaDiaAgrupadoAnual(diasModelo.length);
  const eixos = diasModelo
    .map((dia) => `${linhaDesdobramentoAnual(dia)}\nEixo do dia: ${dia.eixo}`)
    .join('\n\n');
  return nota ? `${nota}\n\n${eixos}` : eixos;
}

function isoLocal(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

function dataUtc(data: Date): number {
  return Date.UTC(data.getFullYear(), data.getMonth(), data.getDate());
}

export function getDiaAnoRealAnual(data: Date): {
  diaAnoReal: DiaAnoReal;
  indiceDiaAno: number;
} {
  const alvo = dataUtc(data);
  const anoCivil = data.getFullYear();
  const anoAdvento =
    alvo >= primeiroDomingoAdvento(anoCivil) ? anoCivil : anoCivil - 1;
  const ano = gerarAnoLecionarioAnual(anoAdvento);
  const indice = ano.findIndex((dia) => dia.data === isoLocal(data));
  if (indice >= 0) return { diaAnoReal: ano[indice], indiceDiaAno: indice };

  // A geração cobre do Advento ao Advento seguinte. Este retorno só
  // protege a tela de uma data fora do intervalo calculado.
  const ultimo = ano[ano.length - 1];
  return { diaAnoReal: ultimo, indiceDiaAno: ano.length - 1 };
}

/**
 * As referências do ano-modelo usam continuações do mesmo livro depois
 * de ponto e vírgula, por exemplo "Is 3:11-26; 4; 5:1-12". O resolvedor
 * geral lê só o primeiro trecho nesses casos. Aqui cada continuação
 * recebe o nome do livro antes de ser resolvida, sem mudar o resolvedor
 * usado pelos ofícios existentes.
 */
export function referenciasAnuaisExplicitas(referencia: string): BiblicalReference[] {
  const limpa = referencia.replace(/\s+festivo$/i, '').trim();
  const segmentos = limpa
    .split(';')
    .map((segmento) => segmento.trim())
    .filter(Boolean);
  const referencias: BiblicalReference[] = [];
  let nomeLivro = '';

  segmentos.forEach((segmento, indice) => {
    const texto =
      indice > 0 && /^\d/.test(segmento) && nomeLivro
        ? `${nomeLivro} ${segmento}`
        : segmento;
    const resolvidas = parseBibleReferences(texto);
    if (resolvidas.length > 0 && !nomeLivro) {
      nomeLivro = resolvidas[0].bookName;
    }
    referencias.push(...resolvidas);
  });

  return referencias;
}

function rotuloLeitura(
  turno: TurnoOficioAnual,
  indice: number,
  total: number,
): string {
  if (turno === 'manha') {
    if (indice === 0) return 'Salmo da manhã';
    if (indice === 1) return 'Antigo Testamento';
    if (indice === 2) return 'Evangelho';
    return total > 3 ? 'Leitura festiva' : 'Leitura';
  }
  if (indice === 0) return 'Novo Testamento';
  if (indice === 1) return 'Sabedoria';
  if (indice === 2) return 'Salmo da noite';
  return 'Leitura';
}

function textoVersiculos(
  dataset: LocalBibleDataset | null,
  referencia: string,
  textoReserva: string,
): string {
  const leitura = buildBiblicalReading({
    id: `versiculo-${referencia}`,
    kind: 'inline',
    label: referencia,
    referenceText: referencia,
    dataset,
    references: referenciasAnuaisExplicitas(referencia),
  });
  if (!leitura.available || leitura.verses.length === 0) return textoReserva;
  return leitura.verses.map((versiculo) => versiculo.text).join(' ');
}

/**
 * Trecho confessional de um dia do ano-modelo e a entrada da
 * Harmonia onde ele mora, para o botão Ver na Harmonia. Exportado
 * no PR 2 da melhoria (navegação) para o detalhe da semana no
 * Lecionário Reformado Completo usar o mesmo caminho do leitor.
 */
export function encontrarTrechoConfessional(
  dia: DiaLecionarioAnual,
): TrechoConfessionalAnual {
  const sectionId = dia.trechoConfessional.sectionId;
  if (sectionId) {
    for (const entrada of HARMONIA_LITURGICA) {
      const trecho = entrada.excerpts.find(
        (item) => item.sectionId === sectionId,
      );
      if (trecho) {
        return {
          diaModelo: dia.dia,
          referenciaIndicada: dia.trechoConfessional.referencia,
          harmoniaEntryId: entrada.id,
          trecho,
        };
      }
      for (const subtopico of entrada.subtopics ?? []) {
        const trechoSubtopico = subtopico.excerpts.find(
          (item) => item.sectionId === sectionId,
        );
        if (trechoSubtopico) {
          return {
            diaModelo: dia.dia,
            referenciaIndicada: dia.trechoConfessional.referencia,
            harmoniaEntryId: entrada.id,
            trecho: trechoSubtopico,
          };
        }
      }
    }
  }
  return {
    diaModelo: dia.dia,
    referenciaIndicada: dia.trechoConfessional.referencia,
    harmoniaEntryId: null,
    trecho: null,
  };
}

function getDedicacaoFinal(turno: TurnoOficioAnual): string {
  const oficio = DAILY_AND_WEEKLY_OFFICES.find(
    (item) =>
      item.id ===
      (turno === 'manha' ? 'oficio-manha-completo' : 'oficio-noite-completo'),
  );
  const conclusao = oficio?.sections.find((secao) =>
    /conclusão/i.test(secao.title),
  );
  return conclusao?.content ?? STANDARD_LITURGICAL_FALLBACKS.intercessaoEnvio;
}

export function buildOficioAnual(params: {
  data: Date;
  turno: TurnoOficioAnual;
  bibleDataset: LocalBibleDataset | null;
  coletaSemana: string;
}): OficioAnualDoDia {
  const { data, turno, bibleDataset, coletaSemana } = params;
  const { diaAnoReal, indiceDiaAno } = getDiaAnoRealAnual(data);
  const diasModelo = diaAnoReal.diasModelo
    .map((numero) => DIAS_LECIONARIO_ANUAL.find((dia) => dia.dia === numero))
    .filter((dia): dia is DiaLecionarioAnual => Boolean(dia));
  const semanas = Array.from(
    new Map(
      diasModelo.map((dia) => {
        const semana = SEMANAS_LECIONARIO_ANUAL.find(
          (item) => item.semana === dia.semana,
        );
        return [dia.semana, semana] as const;
      }),
    ).values(),
  ).filter((semana): semana is SemanaLecionarioAnual => Boolean(semana));

  const conjunto = getConjuntoOficioAnual(data.getDay());
  const introito = getIntroitoOficioAnual(indiceDiaAno);
  const oracaoDiariaId =
    turno === 'manha'
      ? conjunto.oracaoDiariaManhaId
      : conjunto.oracaoDiariaNoiteId;
  const oracaoDiaria =
    PRAYERS.find((oracao) => oracao.id === oracaoDiariaId) ?? null;
  const confissaoPerdao =
    ROTACAO_CONFISSAO_PERDAO[conjunto.indiceConfissaoPerdao];
  const versiculoGratidao =
    VERSICULOS_GRATIDAO[conjunto.indiceVersiculoGratidao];
  const iluminacao = getOracaoIluminacao(Math.floor(indiceDiaAno / 7));

  const leituras = diasModelo.flatMap((dia) =>
    dia[turno].map((porcao, indice) =>
      buildBiblicalReading({
        id: `anual-${dia.dia}-${turno}-${indice}`,
        kind: 'lecionario',
        label: `${rotuloLeitura(turno, indice, dia[turno].length)} · Leituras de hoje`,
        referenceText: porcao.referencia,
        dataset: bibleDataset,
        references: referenciasAnuaisExplicitas(porcao.referencia),
      }),
    ),
  );

  const trechosConfessionais = diasModelo.map(encontrarTrechoConfessional);
  const dedicacaoFinal = getDedicacaoFinal(turno);

  const invocacaoTexto = textoVersiculos(
    bibleDataset,
    conjunto.versiculoInvocacao,
    `[*Abra as Escrituras e leia ${conjunto.versiculoInvocacao}.*]`,
  );
  const certezaTexto = textoVersiculos(
    bibleDataset,
    confissaoPerdao.perdao.referencia,
    confissaoPerdao.perdao.texto,
  );
  const gratidaoTexto = textoVersiculos(
    bibleDataset,
    versiculoGratidao.referencia,
    versiculoGratidao.texto,
  );

  const eixos = textoEixosAnual(diasModelo);
  const temas = semanas
    .map(
      (semana) =>
        `Semana ${semana.semana} · ${semana.estacao}\n${semana.temaDoutrinario}`,
    )
    .join('\n\n');
  const trechosTexto = trechosConfessionais
    .map((item) =>
      item.trecho
        ? `“${item.trecho.quote}”\n${item.trecho.ref}`
        : item.referenciaIndicada,
    )
    .join('\n\n');

  const passos: LiturgicalFlowStep[] = [
    {
      stepNumber: 1,
      key: 'invocacao',
      title: 'Invocação & Louvor Inicial',
      symbol: 'triqueta',
      rubric:
        '[*Aquiete o coração diante de Deus Trino e inicie em reverência e louvor.*]',
      content: [
        `Versículo de invocação (${conjunto.versiculoInvocacao})\n${invocacaoTexto}`,
        oracaoDiaria
          ? `Oração de invocação e gratidão (${oracaoDiaria.title})\n${oracaoDiaria.content}`
          : '',
        `Hino intróito (${introito.fonte})\n${introito.titulo}\n${introito.primeiraLinha}`,
      ]
        .filter(Boolean)
        .join('\n\n'),
    },
    {
      stepNumber: 2,
      key: 'confissao',
      title: 'Lei de Deus & Confissão de Pecados',
      symbol: 'sarca-ardente',
      rubric:
        '[*Pausa para exame de consciência, arrependimento sincero e confiança no perdão de Cristo.*]',
      content: [
        `Versículo de confissão (${confissaoPerdao.confissao.referencia})\n${confissaoPerdao.confissao.fragmento}`,
        `Oração de confissão\n${confissaoPerdao.confissao.texto}`,
        `Versículo de certeza do perdão (${confissaoPerdao.perdao.referencia})\n${certezaTexto}\n\n${confissaoPerdao.perdao.texto}`,
        `Versículo de gratidão (${versiculoGratidao.referencia})\n${gratidaoTexto}\n\n[*A oração diária do início deste ofício também é a oração de gratidão de hoje.*]`,
      ].join('\n\n'),
    },
    {
      stepNumber: 3,
      key: 'iluminacao',
      title: 'Oração por Iluminação',
      symbol: 'pomba-espirito',
      rubric:
        '[*Peça a iluminação do Espírito Santo antes de abrir as Escrituras.*]',
      content: iluminacao.referencia
        ? `${iluminacao.texto}\n${iluminacao.referencia}`
        : iluminacao.texto,
    },
    {
      stepNumber: 4,
      key: 'palavra',
      title: 'BLOCO DE LEITURAS DA PALAVRA',
      symbol: 'biblia-aberta',
      rubric:
        '[*Leia com atenção as Escrituras, os Salmos, a Coleta e os documentos da fé nesta sequência.*]',
      content: [
        temas,
        eixos,
        coletaSemana ? `Coleta da semana\n${coletaSemana}` : '',
        leituras
          .map((leitura) => `${leitura.label}: ${leitura.referenceText}`)
          .join('\n'),
        `Trecho confessional do dia\n${trechosTexto}`,
      ]
        .filter(Boolean)
        .join('\n\n'),
    },
    {
      stepNumber: 5,
      key: 'lectio',
      title: 'Lectio Divina Reformada',
      symbol: 'biblia-aberta',
      rubric:
        '[*Medite calmamente nas leituras do dia seguindo os seis passos indutivos abaixo.*]',
      content: LECTIO_DIVINA_GERAL_CRONOLOGICO,
    },
    {
      stepNumber: 6,
      key: 'credo',
      title: 'Afirmação de Fé Credal (“Cremos…”)',
      symbol: 'cruz-celta',
      rubric:
        '[*Professe com fé a verdade cristã em união com a Igreja de todos os tempos.*]',
      content: STANDARD_LITURGICAL_FALLBACKS.credoApostolico,
    },
    {
      stepNumber: 7,
      key: 'pai-nosso',
      title: 'Oração do Pai Nosso',
      symbol: 'triqueta',
      rubric:
        '[*Ore pausadamente a oração que o Senhor Jesus ensinou aos seus discípulos.*]',
      content: STANDARD_LITURGICAL_FALLBACKS.paiNosso,
    },
    {
      stepNumber: 8,
      key: 'intercessao',
      title: 'Intercessão & Oração Final de Dedicação e Envio',
      symbol: 'alpha-omega',
      rubric:
        '[*Interceda pela Igreja, família e próximo, consagrando o restante do dia a Deus.*]',
      content: [
        'Intercessão\n' +
          PEDIDOS_INTERCESSAO_ANUAL.map((pedido) => `• ${pedido}`).join('\n'),
        `Dedicação final\n${dedicacaoFinal}`,
      ].join('\n\n'),
    },
  ];

  return {
    data,
    dataIso: isoLocal(data),
    turno,
    diaAnoReal,
    indiceDiaAno,
    diasModelo,
    semanas,
    conjunto,
    introito,
    oracaoDiaria,
    confissaoPerdao,
    versiculoGratidao,
    iluminacao,
    leituras,
    trechosConfessionais,
    dedicacaoFinal,
    passos,
  };
}

export function buildOficioAnualScrollCards(
  oficio: OficioAnualDoDia,
  coletaSemana: string,
  options?: ScrollChunkOptions,
): ScrollCard[] {
  const cards: ScrollCard[] = [];
  const pushText = (
    idPrefix: string,
    title: string,
    text: string,
    footer?: string,
    moment?: string,
  ) => {
    chunkLiturgicalText(text, {
      ...options,
      overheadPx: 44 + (footer ? 30 : 0),
    }).forEach((chunk, indice) => {
      cards.push({
        id: `${idPrefix}-${indice}`,
        kind: 'texto',
        title,
        footer,
        content: chunk,
        moment: moment ?? idPrefix,
      });
    });
  };

  for (const passo of oficio.passos) {
    if (passo.key === 'palavra') {
      // Rubrica, tema, eixo e coleta abrem o bloco da Palavra como um
      // só momento equilibrado, com os títulos preservados no texto,
      // em vez de quatro cartões miúdos seguidos.
      const temas = oficio.semanas
        .map(
          (semana) =>
            `Semana ${semana.semana} · ${semana.estacao}\n${semana.temaDoutrinario}`,
        )
        .join('\n\n');
      const abertura = [
        passo.rubric,
        temas ? `Tema doutrinário da semana\n${temas}` : '',
        textoEixosAnual(oficio.diasModelo),
        coletaSemana ? `Coleta da semana\n${coletaSemana}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');
      pushText('anual-palavra-abertura', passo.title, abertura, undefined, 'anual-palavra-abertura');
      for (const leitura of oficio.leituras) {
        cards.push(...buildReadingScrollCards(leitura, leitura.label, undefined, options));
      }
      for (const item of oficio.trechosConfessionais) {
        pushText(
          `anual-trecho-${item.diaModelo}`,
          'Trecho confessional do dia',
          item.trecho ? `“${item.trecho.quote}”` : item.referenciaIndicada,
          item.trecho?.ref ?? item.referenciaIndicada,
          `anual-trecho-${item.diaModelo}`,
        );
      }
      continue;
    }

    // Rubrica e conteúdo são o mesmo momento: ficam no mesmo bloco
    // equilibrado, como nos ofícios existentes.
    const textoPasso = [passo.rubric, passo.content].filter(Boolean).join('\n\n');
    if (textoPasso) {
      pushText(`anual-${passo.key}`, passo.title, textoPasso, undefined, `anual-${passo.key}`);
    }
    if (passo.key === 'invocacao' && cards.length > 0) {
      // O intróito já está no texto da invocação; o link fica com o
      // último bloco dela, em vez de repetir título e primeira linha
      // num cartão miúdo separado.
      const ultimo = cards[cards.length - 1];
      ultimo.link = { label: 'Ouvir o intróito', url: oficio.introito.url };
      ultimo.footer = oficio.introito.fonte;
    }
  }

  return finalizeScrollCards(cards, options);
}

export function diasEntreDatas(inicio: Date, fim: Date): number {
  return Math.round((dataUtc(fim) - dataUtc(inicio)) / DIA_MS);
}
