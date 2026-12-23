// Hinos e cânticos sugeridos para a Harmonia Litúrgica (tempos do ano
// cristão) e para a Harmonia Temática (temas das confissões).
//
// As faixas de números são as faixas temáticas dos hinários indicadas no
// Guia Litúrgico Reformado, parte temática (pp. 697–890) e, na Epifania,
// na Liturgia Comum do Guia. Siglas: NC = Novo Cântico; CSC = Cancioneiro
// Salmos e Cânticos; SH = Salmos e Hinos; CC = Cantor Cristão;
// EP = Hinário Episcopal; IERB = Hinário da IERB.
//
// Os links vêm somente do cancioneiro do próprio app
// (src/data/cancioneiro.ts): cada sugestão indica números do CSC e o link
// do YouTube é resolvido em tempo de execução a partir de
// CANCIONEIRO_SECOES, sem copiar URLs para cá. Nenhum link existente é
// removido, substituído ou movido; esta camada só acrescenta.

import { CANCIONEIRO_SECOES } from './cancioneiro';

export interface HymnLink {
  titulo: string;
  numero?: string;
  url: string;
}

export interface HymnSuggestion {
  /** Hinário ou fonte, ex.: "Novo Cântico (NC)". */
  fonte: string;
  /** Seção temática e faixa de números, ex.: "Advento, hinos 226–229". */
  referencia: string;
  nota?: string;
  /** Links do Cancioneiro Salmos e Cânticos no app, quando houver. */
  links?: HymnLink[];
}

/** Nota exibida acima das sugestões, em todas as entradas. */
export const HARMONIA_HINOS_NOTA =
  'Os números são faixas temáticas dos hinários, conforme o Guia Litúrgico Reformado (parte temática). Os links são somente do Cancioneiro Salmos e Cânticos, já presente no aplicativo.';

/** Resolve o link de um cântico do cancioneiro pelo número, ex.: "124A". */
export function getCanticoLink(numero: string): HymnLink | undefined {
  for (const secao of CANCIONEIRO_SECOES) {
    const cantico = secao.canticos.find((c) => c.numero === numero);
    if (cantico) {
      return { titulo: cantico.titulo, numero: cantico.numero, url: cantico.youtube };
    }
  }
  return undefined;
}

interface RawSuggestion extends Omit<HymnSuggestion, 'links'> {
  /** Números do Cancioneiro Salmos e Cânticos para linkar. */
  canticos?: string[];
}

function resolve(sugestoes: RawSuggestion[]): HymnSuggestion[] {
  return sugestoes.map(({ canticos, ...sugestao }) => {
    const links = (canticos ?? [])
      .map(getCanticoLink)
      .filter((l): l is HymnLink => l !== undefined);
    return links.length > 0 ? { ...sugestao, links } : sugestao;
  });
}

function resolveMap(
  mapa: Record<string, RawSuggestion[]>
): Record<string, HymnSuggestion[]> {
  return Object.fromEntries(
    Object.entries(mapa).map(([id, sugestoes]) => [id, resolve(sugestoes)])
  );
}

const NC = 'Novo Cântico (NC)';
const CSC = 'Cancioneiro Salmos e Cânticos (CSC)';
const SH = 'Salmos e Hinos (SH)';
const CC = 'Cantor Cristão (CC)';
const EP = 'Hinário Episcopal (EP)';
const IERB = 'Hinário da IERB';

/** Sugestões por tempo do ano cristão (ids de HARMONIA_LITURGICA). */
export const TEMPO_HINOS: Record<string, HymnSuggestion[]> = resolveMap({
  advento: [
    { fonte: NC, referencia: 'Advento, hinos 226–229; Advento e Natal, hinos 230–249; Esperança, hinos 184–191; Segunda Vinda, hinos 290–297' },
    {
      fonte: CSC,
      referencia: 'Advento e Natal, cânticos 123–124; Segunda Vinda, cânticos 134–140',
      canticos: ['114', '188', '138', '123'],
    },
    { fonte: SH, referencia: 'Advento, hinos 71–72' },
    { fonte: CC, referencia: 'Advento e Natal, hinos 26–33' },
    { fonte: EP, referencia: 'Advento e Natal, hinos 17–39' },
    { fonte: IERB, referencia: 'Advento, hinos 1–13' },
  ],
  natal: [
    { fonte: NC, referencia: 'Natal, hinos 230–249' },
    {
      fonte: CSC,
      referencia: 'Natal, cânticos 123–124A',
      canticos: ['123', '124A'],
    },
    { fonte: SH, referencia: 'Natal, hinos 73–92' },
    { fonte: CC, referencia: 'Natal, hinos 26–33' },
    { fonte: EP, referencia: 'Natal, hinos 17–39' },
    { fonte: IERB, referencia: 'Natal, hinos 14–47' },
  ],
  epifania: [
    {
      fonte: NC,
      referencia: 'Jesus Senhor, hinos 35–37',
      nota: 'Sugestões da Liturgia Comum do Guia Litúrgico Reformado.',
    },
    { fonte: NC, referencia: 'Evangelização, hinos 302–310' },
    {
      fonte: CSC,
      referencia: 'Cânticos sobre Cristo, luz e Rei, na seção de Cristo (89–117)',
      nota: 'O cancioneiro não tem seção própria de Epifania; estes cânticos servem ao tema da manifestação de Cristo às nações.',
      canticos: ['101', '96', '188'],
    },
  ],
  quaresma: [
    { fonte: NC, referencia: 'Contrição, hinos 66–76; Perdão, hinos 77–80' },
    {
      fonte: CSC,
      referencia: 'Contrição e Perdão, cânticos 147–151A; Salmos, cânticos 1–50',
      canticos: ['147', '149', '23'],
    },
    { fonte: EP, referencia: 'Contrição, hinos 279–281; Perdão, hino 282' },
    { fonte: IERB, referencia: 'Contrição e Perdão, hinos 283–304' },
    {
      fonte: 'Salmos penitenciais',
      referencia: 'Salmos 6, 32, 38, 51, 102, 130 e 143',
      nota: 'Índice de salmos do Guia Litúrgico Reformado, p. 642.',
    },
  ],
  'semana-santa': [
    {
      fonte: NC,
      referencia: 'Entrada Triunfal, hinos 257–259; Morte de Cristo, hinos 260–270; Santa Ceia, hinos 340–346',
    },
    {
      fonte: CSC,
      referencia: 'Paixão e Morte, cânticos 125–133; Santa Ceia, cânticos 281–284',
      canticos: ['98', '127', '282'],
    },
    { fonte: CC, referencia: 'Morte e Humilhação de Cristo, hinos 82–98' },
    {
      fonte: EP,
      referencia: 'Semana Santa, hinos 65–68; Sexta-feira da Paixão, hinos 69–72; Sábado Santo, hino 73',
    },
    { fonte: IERB, referencia: 'Semana Santa, hinos 78–94' },
  ],
  pascoa: [
    {
      fonte: NC,
      referencia: 'Ressurreição, hinos 271–279; Jesus Vencedor, hinos 49–54',
    },
    {
      fonte: CSC,
      referencia: 'Ressurreição, cânticos 118–122; Paixão e Ressurreição, cânticos 125–133',
      canticos: ['118', '128'],
    },
    { fonte: SH, referencia: 'Ressurreição e Ascensão, hinos 113–123' },
    { fonte: CC, referencia: 'Ressurreição, hinos 99–101' },
    { fonte: EP, referencia: 'Páscoa, hinos 74–85' },
  ],
  'ascensao-pentecostes': [
    {
      fonte: NC,
      referencia: 'Ascensão, hinos 280–281A; Espírito Santo, hinos 81–86',
    },
    {
      fonte: CSC,
      referencia: 'Espírito Santo, cânticos 152–154B; Segunda Vinda, cânticos 134–140',
      canticos: ['140', '152', '154B'],
    },
    { fonte: EP, referencia: 'Pentecostes, hinos 93–98; Espírito Santo, hinos 301–303' },
    { fonte: CC, referencia: 'Ascensão e Pentecostes, hinos 116–118' },
  ],
  'tempo-comum': [
    {
      fonte: NC,
      referencia: 'Deus Trino, hinos 3–10; Gratidão, hinos 55–65; Oração, hinos 127–130; Consagração, hinos 217–225; Proteção e Confiança, hinos 136–174',
    },
    {
      fonte: CSC,
      referencia: 'Deus Trino, cânticos 51–53; Gratidão, cânticos 141–146; Consagração, cânticos 241–260; Proteção e Confiança, cânticos 213–226; Oração, cânticos 208–212',
      canticos: ['51', '241'],
    },
    { fonte: SH, referencia: 'Deus Trino, hinos 29–36' },
    { fonte: EP, referencia: 'Trindade, hinos 99–103' },
    { fonte: IERB, referencia: 'Deus Trino, hinos 118–126' },
  ],
  'igreja-sacramentos': [
    {
      fonte: NC,
      referencia: 'Santa Ceia, hinos 340–346; Batismo, hinos 330–333; Profissão de Fé, hinos 337–339',
    },
    {
      fonte: CSC,
      referencia: 'Santa Ceia, cânticos 281–284',
      nota: 'O cancioneiro não tem cânticos próprios de batismo; para o batismo, use os hinários indicados.',
      canticos: ['282', '284', '64A'],
    },
    { fonte: SH, referencia: 'Batismo, hinos 537–539; Santa Ceia, hinos 540–548' },
    {
      fonte: CC,
      referencia: 'Santa Ceia, hinos 82–94 e 142–144; Batismo, hinos 145–147',
    },
    {
      fonte: EP,
      referencia: 'Batismo, hinos 142–144; Confirmação, hinos 145–147; Santa Comunhão, hinos 148–169',
    },
    {
      fonte: IERB,
      referencia: 'Batismo, hinos 234–241; Santa Ceia, hinos 242–254; Profissão de Fé, hinos 423–437',
    },
  ],
  reforma: [
    { fonte: NC, referencia: 'Bíblia, hinos 369–372; Fé, hinos 91–93' },
    {
      fonte: CSC,
      referencia: 'Palavra de Deus, cânticos 279–281A',
      canticos: ['267', '279', '280'],
    },
    { fonte: CC, referencia: 'Bíblia e Fé, hinos 136–138' },
    { fonte: EP, referencia: 'Bíblia, hinos 319–321' },
    { fonte: SH, referencia: 'Bíblia, hinos 257–260' },
  ],
  'ultimas-coisas': [
    {
      fonte: NC,
      referencia: 'Segunda Vinda, hinos 290–297; Esperança e Lar Celestial, hinos 184–196',
    },
    {
      fonte: CSC,
      referencia: 'Segunda Vinda, cânticos 134–140',
      canticos: ['138', '140'],
    },
    {
      fonte: SH,
      referencia: 'Segunda Vinda, hinos 124–133; Lar Celestial, hinos 560–592',
    },
    { fonte: CC, referencia: 'Segunda Vinda e Lar Celestial, hinos 102–115' },
    { fonte: IERB, referencia: 'Últimas Coisas, hinos 412–422' },
  ],
});

/** Sugestões por tema das confissões (ids de HARMONIA_TOPICOS). */
export const TEMA_HINOS: Record<string, HymnSuggestion[]> = resolveMap({
  escritura: [
    { fonte: NC, referencia: 'Bíblia, hinos 369–372; Fé, hinos 91–93' },
    {
      fonte: CSC,
      referencia: 'Palavra de Deus, cânticos 279–281A',
      canticos: ['267', '279', '280'],
    },
    { fonte: CC, referencia: 'Bíblia e Fé, hinos 136–138' },
    { fonte: EP, referencia: 'Bíblia, hinos 319–321' },
    { fonte: SH, referencia: 'Bíblia, hinos 257–260' },
  ],
  'deus-trindade': [
    {
      fonte: NC,
      referencia: 'Deus Trino, hinos 3–10; Deus Santo, hinos 11–14; Deus Soberano, hinos 15–21',
    },
    {
      fonte: CSC,
      referencia: 'Deus Trino, cânticos 51–53; Deus Santo, cânticos 54–64; Deus Soberano, cânticos 65–81',
      canticos: ['51', '62', '73'],
    },
    { fonte: SH, referencia: 'Deus Trino, hinos 29–36' },
    { fonte: EP, referencia: 'Trindade, hinos 99–103' },
    { fonte: IERB, referencia: 'Deus Trino, hinos 118–126' },
  ],
  cristo: [
    {
      fonte: NC,
      referencia: 'Jesus Senhor, hinos 35–37; Jesus Salvador, hinos 38–48; Jesus Vencedor, hinos 49–54',
    },
    {
      fonte: CSC,
      referencia: 'Cristo, cânticos 89–117; Ressurreição, cânticos 118–122',
      canticos: ['110', '114', '118'],
    },
    { fonte: CC, referencia: 'Jesus Cristo, hinos 34–81' },
    { fonte: EP, referencia: 'Jesus Cristo, hinos 226–235' },
  ],
  justificacao: [
    { fonte: NC, referencia: 'Salvação, hinos 94–98; Fé, hinos 91–93; Amor de Deus, hinos 87–90' },
    {
      fonte: CSC,
      referencia: 'Salvação, cânticos 164–170; Amor de Deus, cânticos 155–163',
      canticos: ['169', '168', '156'],
    },
    { fonte: CC, referencia: 'Amor de Deus, hinos 17–26' },
  ],
  eleicao: [
    {
      fonte: NC,
      referencia: 'Deus Soberano, hinos 15–21; Deus Providente, hinos 30–34',
      nota: 'O Guia não tem seção própria de eleição; as sugestões são dos temas próximos, a soberania e a providência de Deus.',
    },
    {
      fonte: CSC,
      referencia: 'Deus Soberano, cânticos 65–81; Deus Providente, cânticos 82–88',
      canticos: ['73', '81', '83'],
    },
    { fonte: SH, referencia: 'Deus Providente, hinos 39–42' },
  ],
  igreja: [
    {
      fonte: NC,
      referencia: 'Fraternidade, hinos 178–183; Igreja Militante, hinos 298–301',
    },
    {
      fonte: CSC,
      referencia: 'Fraternidade e Comunhão, cânticos 227–240',
      canticos: ['232', '236', '238'],
    },
    { fonte: CC, referencia: 'Comunhão, hinos 379–382' },
    { fonte: EP, referencia: 'Igreja e Comunhão, hinos 297–300' },
  ],
  sacramentos: [
    {
      fonte: NC,
      referencia: 'Santa Ceia, hinos 340–346; Batismo, hinos 330–333; Profissão de Fé, hinos 337–339',
    },
    {
      fonte: CSC,
      referencia: 'Santa Ceia, cânticos 281–284',
      nota: 'O cancioneiro não tem cânticos próprios de batismo; para o batismo, use os hinários indicados.',
      canticos: ['282', '284', '64A'],
    },
    { fonte: SH, referencia: 'Batismo, hinos 537–539; Santa Ceia, hinos 540–548' },
    {
      fonte: CC,
      referencia: 'Santa Ceia, hinos 82–94 e 142–144; Batismo, hinos 145–147',
    },
    {
      fonte: EP,
      referencia: 'Batismo, hinos 142–144; Confirmação, hinos 145–147; Santa Comunhão, hinos 148–169',
    },
    {
      fonte: IERB,
      referencia: 'Batismo, hinos 234–241; Santa Ceia, hinos 242–254; Profissão de Fé, hinos 423–437',
    },
  ],
  oracao: [
    { fonte: NC, referencia: 'Oração, hinos 127–130' },
    {
      fonte: CSC,
      referencia: 'Oração, cânticos 208–212',
      canticos: ['208', '212A'],
    },
    { fonte: SH, referencia: 'Oração, hinos 486–534' },
    { fonte: CC, referencia: 'Oração, hinos 274–282' },
    { fonte: EP, referencia: 'Oração, hinos 272–278' },
  ],
  'lei-de-deus': [
    {
      fonte: NC,
      referencia: 'Santificação, hinos 131–135; Aspiração e Fidelidade, hinos 116–126',
    },
    {
      fonte: CSC,
      referencia: 'Aspiração e Fidelidade, cânticos 186–207; Salmos, cânticos 1–50',
      canticos: ['193', '207', '7'],
    },
    {
      fonte: 'Salmos da Lei',
      referencia: 'Salmos 19, 50, 62, 111, 119 e 147',
      nota: 'Índice de salmos do Guia Litúrgico Reformado.',
    },
  ],
  'ultimas-coisas': [
    {
      fonte: NC,
      referencia: 'Segunda Vinda, hinos 290–297; Esperança e Lar Celestial, hinos 184–196',
    },
    {
      fonte: CSC,
      referencia: 'Segunda Vinda, cânticos 134–140',
      canticos: ['138', '140'],
    },
    {
      fonte: SH,
      referencia: 'Segunda Vinda, hinos 124–133; Lar Celestial, hinos 560–592',
    },
    { fonte: CC, referencia: 'Segunda Vinda e Lar Celestial, hinos 102–115' },
    { fonte: IERB, referencia: 'Últimas Coisas, hinos 412–422' },
  ],
  'criacao-providencia': [
    {
      fonte: NC,
      referencia: 'Deus Criador, hinos 22–29; Deus Providente, hinos 30–34',
    },
    {
      fonte: CSC,
      referencia: 'Deus Providente, cânticos 82–88; Salmos, cânticos 1–50',
      canticos: ['84', '82', '15'],
    },
    { fonte: SH, referencia: 'Deus Providente, hinos 39–42' },
    {
      fonte: 'Salmos do Criador',
      referencia: 'Salmos 8, 19, 33, 65, 104, 111, 145 e 147',
      nota: 'Índice de salmos do Guia Litúrgico Reformado.',
    },
  ],
  'pecado-queda': [
    { fonte: NC, referencia: 'Contrição, hinos 66–76; Perdão, hinos 77–80; Conversão, hinos 334–336' },
    {
      fonte: CSC,
      referencia: 'Contrição e Perdão, cânticos 147–151A; Conversão, cânticos 268–278',
      canticos: ['147', '149', '23'],
    },
    { fonte: EP, referencia: 'Contrição, hinos 279–281; Perdão, hino 282' },
    { fonte: IERB, referencia: 'Contrição e Perdão, hinos 283–304' },
  ],
  'fe-arrependimento': [
    {
      fonte: NC,
      referencia: 'Fé, hinos 91–93; Testemunho, hinos 99–106; Contrição, hinos 66–76; Conversão, hinos 334–336',
    },
    {
      fonte: CSC,
      referencia: 'Fé e Testemunho, cânticos 171–176; Contrição e Perdão, cânticos 147–151A; Conversão, cânticos 268–278',
      canticos: ['174', '147', '270'],
    },
    { fonte: EP, referencia: 'Contrição, hinos 279–281; Perdão, hino 282' },
  ],
  perseveranca: [
    {
      fonte: NC,
      referencia: 'Proteção e Confiança, hinos 136–174; Companhia do Senhor, hinos 107–115',
    },
    { fonte: NC, referencia: 'Esperança, hinos 184–196' },
    {
      fonte: CSC,
      referencia: 'Proteção e Confiança, cânticos 213–226; Companhia do Senhor, cânticos 177–185',
      canticos: ['224', '185', '138'],
    },
  ],
});
