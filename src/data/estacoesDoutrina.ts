import type { SeasonId } from './types';

/**
 * Catálogo das estações do Lecionário Reformado (Fase 44).
 *
 * Fonte: os trechos de documentos confessionais que já estão dentro de
 * cada entrada do Lecionário Reformado (conferência de 2026-12-29),
 * complementados pelo padrão das leituras dominicais dos Anos A/B/C.
 * Westminster e Heidelberg predominam nos trechos, seguidos da 2ª
 * Helvética, Belga, Escocesa, La Rochelle e Catecismo de Genebra.
 * Este arquivo é a fonte única: home, "Entendendo o Calendário
 * Litúrgico" e "Lecionário Reformado Completo" leem daqui. Os trechos
 * literais continuam na Harmonia Litúrgica, sem duplicação.
 */
export interface EstacaoDoutrina {
  /** Id do estágio do Ciclo da Fé (semana-santa e pentecostes são
   * recortes do Tempo Pascoal). */
  id: string;
  seasonId: SeasonId;
  titulo: string;
  /** Linha resumida da home: "Nesta estação, a igreja confessa: ..." */
  confessa: string;
  /** Linha resumida da home: "Leituras predominantes: ..." */
  leiturasResumo: string;
  /** Doutrinas concentradas nos trechos confessionais da estação. */
  doutrinas: string[];
  /** Tipos de leitura predominantes, com os livros e o padrão A/B/C. */
  leituras: string;
  /** O que a estação agrega à formação da igreja. */
  agrega: string;
  /** Entrada correspondente na Harmonia Litúrgica das Confissões. */
  harmoniaId: string;
  harmoniaTitulo: string;
}

export const ESTACOES_DOUTRINA: EstacaoDoutrina[] = [
  {
    id: 'advento',
    seasonId: 'advento',
    titulo: 'Advento',
    confessa:
      'os dois adventos de Cristo, a promessa cumprida e o juízo que vem',
    leiturasResumo:
      'Isaías, Evangelhos da vigilância e cânticos de Maria e Zacarias',
    doutrinas: [
      'Fim principal do homem: conhecer e glorificar a Deus (Catecismo de Genebra 1–2)',
      'Cristo Mediador, Profeta, Sacerdote e Rei (Confissão de Westminster 8)',
      'Eleição graciosa e o Redentor dos eleitos (Breve Catecismo 21)',
      'Fé em Cristo que recebe a promessa (Breve Catecismo 86)',
      'Juízo final e vigilância (Confissão de Westminster 33)',
      'Encarnação anunciada (Confissão Belga 18)',
    ],
    leituras:
      'Profecia de Isaías domina o Antigo Testamento; os Evangelhos são escatológicos (Mateus 24, Marcos 13, Lucas 21) e migram para a infância no 4º domingo; as epístolas exortam à vigilância (Romanos 13 e 15, 1 Tessalonicenses, Filipenses); Magnificat e Benedictus aparecem como cânticos.',
    agrega:
      'Ensina a esperar sem ansiedade e sem sentimentalismo: a igreja confessa que Deus cumpre a promessa no tempo dele e vigia até o retorno de Cristo.',
    harmoniaId: 'advento',
    harmoniaTitulo: 'Advento',
  },
  {
    id: 'natal',
    seasonId: 'natal',
    titulo: 'Natal',
    confessa:
      'a encarnação do Filho, as duas naturezas de Cristo e a adoção',
    leiturasResumo: 'o nascimento em Lucas e Mateus, Isaías e João 1',
    doutrinas: [
      'Encarnação necessária: ele tomou a nossa carne para reparar a desobediência (Catecismo de Genebra 50)',
      'Concebido pelo Espírito Santo, nascido da virgem Maria (Catecismo de Heidelberg 35)',
      'Cristo, único Salvador e verdadeiro Messias (2ª Confissão Helvética 10)',
      'Eleição em Cristo e pacto da graça (Confissão de Westminster 3; Breve Catecismo 30)',
      'Lei e miséria do homem (Catecismo de Heidelberg 3)',
      'Sacramento como selo do sacrifício de Cristo (Catecismo de Heidelberg 69)',
    ],
    leituras:
      'Narrativas do nascimento em Lucas e Mateus, profecia de Isaías, o Salmo 148 como louvor da criação e epístolas cristológicas (Hebreus 2, Gálatas 4, Colossenses 3, Efésios 1), com o prólogo de João 1.',
    agrega:
      'Fundamenta quem é o Salvador: verdadeiro Deus e verdadeiro homem, Mediador capaz de salvar e de se compadecer, e a manjedoura já aponta para a cruz.',
    harmoniaId: 'natal',
    harmoniaTitulo: 'Natal',
  },
  {
    id: 'epifania',
    seasonId: 'epifania',
    titulo: 'Epifania',
    confessa:
      'Cristo manifestado às nações, o seu batismo e o chamado ao discipulado',
    leiturasResumo: 'Isaías, os sinais em João e 1 Coríntios',
    doutrinas: [
      'O Salvador prometido e manifestado (Confissão Belga 17)',
      'Batismo de Cristo e o nosso batismo (Catecismo de Heidelberg 71; Confissão Escocesa 21; 2ª Confissão Helvética 20)',
      'Justificação pela fé (Confissão Belga 22)',
      'Providência de Deus (Confissão Belga 13)',
      'Vocação eficaz e boas obras (Confissão de Westminster 10 e 16)',
      'Cristo verdadeiro Deus e verdadeiro homem, sua glória e intercessão (Catecismo de Heidelberg 49; 2ª Confissão Helvética 11)',
    ],
    leituras:
      'Isaías é o livro mais presente, com o Servo do Senhor; Atos aparece no Batismo do Senhor; João traz os sinais (Cordeiro de Deus, Caná); os sinóticos começam com o chamado dos discípulos; 1 Coríntios é lido em sequência, com dons, corpo de Cristo e ressurreição.',
    agrega:
      'Mostra quem Cristo é em público: luz das nações. E chama a igreja a segui-lo, a viver o batismo e a testemunhar.',
    harmoniaId: 'epifania',
    harmoniaTitulo: 'Epifania',
  },
  {
    id: 'quaresma',
    seasonId: 'quaresma',
    titulo: 'Quaresma',
    confessa:
      'o pecado e a queda, a obediência de Cristo em nosso lugar e a justificação pela fé',
    leiturasResumo: 'João, Gênesis, Romanos e salmos penitenciais',
    doutrinas: [
      'Pecado, queda e sua gravidade (Confissão de Westminster 6; Catecismo Maior 149)',
      'Verdadeira fé (Catecismo de Heidelberg 21)',
      'Justificação (Breve Catecismo 33)',
      'Santificação (2ª Confissão Helvética 9; Catecismo Maior 75)',
      'Aliança de Deus com o seu povo, nos domingos da aliança (Confissões Escocesa e Belga)',
      'Encarnação como fundamento da obediência de Cristo (Catecismo de Heidelberg 35)',
    ],
    leituras:
      'O Evangelho de João domina (Nicodemos, samaritana, cego de nascença, Lázaro); o Antigo Testamento é de aliança (Gênesis, Êxodo 20, Ezequiel 37); Romanos é a epístola central, com queda e justificação; os salmos são penitenciais e de confiança (32, 51, 95, 130, 23).',
    agrega:
      'Exame de consciência com fundamento: a lei mostra o pecado, Cristo cumpre o que não cumprimos e a fé recebe a graça.',
    harmoniaId: 'quaresma',
    harmoniaTitulo: 'Quaresma',
  },
  {
    id: 'semana-santa',
    seasonId: 'pascoa',
    titulo: 'Semana Santa (Ramos e Paixão)',
    confessa:
      'a satisfação de Cristo na cruz e Cristo como único Advogado',
    leiturasResumo: 'a Paixão nos Evangelhos, Isaías 53 e o Salmo 118',
    doutrinas: [
      'Ofício de Rei de Cristo (Breve Catecismo 26)',
      'Cristo, único Advogado (Confissão Belga 26)',
      'Crucificação e Ceia do Senhor (Catecismo de Heidelberg 39 e 75)',
      'Morte de Cristo por nós (Confissão Escocesa 9)',
      'Reconciliação pelo sacrifício único (Confissão de La Rochelle 17)',
    ],
    leituras:
      'A entrada em Jerusalém e a narrativa da Paixão nos Evangelhos, o Servo sofredor de Isaías 53, o Salmo 118 em Ramos e os textos da instituição da Ceia.',
    agrega:
      'Acompanha o Cordeiro de Deus até o sacrifício perfeito: a expiação definitiva dos nossos pecados e o silêncio da sepultura.',
    harmoniaId: 'semana-santa',
    harmoniaTitulo: 'Semana Santa',
  },
  {
    id: 'pascoa',
    seasonId: 'pascoa',
    titulo: 'Tempo Pascoal e Ascensão',
    confessa:
      'a cruz, a ressurreição, a ascensão e o Espírito derramado',
    leiturasResumo:
      'Atos, João 10 e 14 a 17, 1 Pedro, 1 João e Apocalipse',
    doutrinas: [
      'Proveito da ressurreição de Cristo (Catecismo de Heidelberg 45; Confissão Escocesa 10)',
      'Justificação (Catecismo Maior 70)',
      'Fé salvadora e santificação (Confissão de Westminster 14; Breve Catecismo 35)',
      'Igreja como povo de Deus (Confissão de Westminster 25; Confissão Belga 27)',
      'Intercessão de Cristo exaltado (Catecismo Maior 55)',
      'Sacramento como selo da promessa (Catecismo de Heidelberg 75)',
    ],
    leituras:
      'Atos substitui o Antigo Testamento como primeira leitura, da Páscoa a Pentecostes: a igreja nascente pregando o Cristo ressurreto. João 10 e 14 a 17 trazem o Bom Pastor e os discursos de despedida. A epístola muda por ano: 1 Pedro (A), 1 João (B), Apocalipse (C). Salmo 118 na Páscoa e Salmo 23 no domingo do Bom Pastor.',
    agrega:
      'O coração do ano: Cristo morreu, ressuscitou e subiu ao céu. A igreja vive dessa vida nova, unida a ele, e a anuncia.',
    harmoniaId: 'pascoa',
    harmoniaTitulo: 'Páscoa',
  },
  {
    id: 'pentecostes',
    seasonId: 'pascoa',
    titulo: 'Pentecostes e Santíssima Trindade',
    confessa:
      'o derramamento do Espírito Santo e o Deus Triúno',
    leiturasResumo: 'Atos 2, João 14 a 16 e os textos da Trindade',
    doutrinas: [
      'Deus e a Santíssima Trindade (Breve Catecismo 6; 2ª Confissão Helvética 3)',
      'Fé como obra do Espírito (Confissão Escocesa 12)',
      'Igreja capacitada para o testemunho (Confissão de Westminster 25)',
    ],
    leituras:
      'Atos 2 no Pentecostes, as promessas do Consolador em João 14 a 16 e, no Domingo da Trindade, os textos que confessam Pai, Filho e Espírito Santo.',
    agrega:
      'Adoração ao Deus Triúno, que aplica eficazmente a redenção aos eleitos e capacita a igreja para o testemunho até os confins da terra.',
    harmoniaId: 'ascensao-pentecostes',
    harmoniaTitulo: 'Ascensão e Pentecostes',
  },
  {
    id: 'tempo-comum',
    seasonId: 'comum',
    titulo: 'Tempo Comum (Próprios)',
    confessa:
      'o ensino contínuo de Cristo, a santificação e a perseverança até Cristo Rei',
    leiturasResumo:
      'o Evangelho sinótico do ano, as epístolas em sequência e os profetas',
    doutrinas: [
      'Escritura e revelação (Confissão de Westminster 1; Confissão de La Rochelle 2 e 5; Confissão Belga 3)',
      'Eleição e vocação eficaz (Confissão de Westminster 3 e 10; Catecismo Maior 7)',
      'Aliança e providência (Confissão de Westminster 7; Breve Catecismo 11; 2ª Confissão Helvética 6)',
      'Fé verdadeira, arrependimento e justificação (Catecismo de Heidelberg 21 e 60; Breve Catecismo 33 e 87)',
      'Regeneração e santificação (Confissão de Westminster 13; 2ª Confissão Helvética 15 e 16; Catecismo Maior 75)',
      'Lei, deveres e oração (Catecismo Maior 144, 149, 153 e 195; Breve Catecismo 39)',
      'Igreja e encarnação (Confissão Belga 28; Catecismo de Heidelberg 35)',
      'Últimas coisas: juízo final, ressurreição e vida eterna (Confissão de Westminster 32 e 33; Catecismo de Heidelberg 52; Confissão Belga 37)',
    ],
    leituras:
      'Leitura semicontínua é a marca da estação: o Evangelho sinótico do ano inteiro (Mateus no Ano A, Marcos no B, Lucas no C, com João 6 no meio do Ano B), as epístolas em blocos (Romanos, Coríntios, Gálatas, Efésios, Filipenses, Colossenses, Hebreus, Tiago, Timóteo), o Antigo Testamento em narrativas e profetas (Gênesis, Samuel, Reis, Isaías, Jeremias, Amós, Ezequiel) e salmo responsivo em todos os domingos.',
    agrega:
      'Crescimento e perseverança: é a escola longa da vida cristã, o corpo inteiro da fé reformada em sequência de ensino, da Escritura e da eleição até a santificação, a igreja e as últimas coisas, fechando em Cristo Rei.',
    harmoniaId: 'tempo-comum',
    harmoniaTitulo: 'Tempo Comum e Trindade',
  },
];

export function getEstacaoDoutrinaByStageId(
  stageId: string,
): EstacaoDoutrina | null {
  return ESTACOES_DOUTRINA.find((e) => e.id === stageId) ?? null;
}

/** Estação do lecionário (6 grupos): o Tempo Pascoal usa o recorte
 * principal; Semana Santa e Pentecostes têm recortes próprios no
 * calendário e na home. */
export function getEstacaoDoutrinaBySeasonId(
  seasonId: SeasonId,
): EstacaoDoutrina | null {
  if (seasonId === 'pascoa') return getEstacaoDoutrinaByStageId('pascoa');
  if (seasonId === 'comum') return getEstacaoDoutrinaByStageId('tempo-comum');
  return ESTACOES_DOUTRINA.find((e) => e.seasonId === seasonId) ?? null;
}
