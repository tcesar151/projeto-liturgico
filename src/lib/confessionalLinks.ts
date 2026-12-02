export interface ConfessionalLinkItem {
  title: string;
  subtitle: string;
  url: string;
}

export interface ConfessionalDocumentGroup {
  id: string;
  title: string;
  description: string;
  links: ConfessionalLinkItem[];
}

export const CONFESSIONAL_DOCUMENT_GROUPS: ConfessionalDocumentGroup[] = [
  {
    id: 'westminster',
    title: 'Padrões de Westminster',
    description:
      'Símbolos de fé elaborados pela Assembleia de Westminster (1643–1648), referência clássica das igrejas presbiterianas e reformadas.',
    links: [
      {
        title: 'Confissão de Fé de Westminster',
        subtitle: 'Texto integral em português (Monergismo)',
        url: 'https://www.monergismo.com/textos/credos/cfw.htm',
      },
      {
        title: 'Catecismo Maior de Westminster',
        subtitle: '196 perguntas e respostas completas (Monergismo)',
        url: 'https://www.monergismo.com/textos/catecismos/catecismomaior_westminster.htm',
      },
      {
        title: 'Breve Catecismo de Westminster',
        subtitle: '107 perguntas para instrução e devoção (Monergismo)',
        url: 'https://www.monergismo.com/textos/catecismos/brevecatecismo_westminster.htm',
      },
    ],
  },
  {
    id: 'tres-formas',
    title: 'As Três Formas de Unidade',
    description:
      'Padrões confessionais históricos das Igrejas Reformadas Continentais, unindo piedade devocional e precisão doutrinária.',
    links: [
      {
        title: 'Catecismo de Heidelberg',
        subtitle: '52 Domingos de consolo e fé cristã (Monergismo)',
        url: 'https://www.monergismo.com/textos/catecismos/catecismo_heidelberg.htm',
      },
      {
        title: 'Confissão Belga',
        subtitle: '37 artigos da fé reformada (Monergismo)',
        url: 'https://www.monergismo.com/textos/credos/confissao_belga.htm',
      },
      {
        title: 'Cânones de Dort',
        subtitle: 'Doutrinas da Graça — Sínodo de Dort (Monergismo)',
        url: 'https://www.monergismo.com/textos/credos/dort.htm',
      },
    ],
  },
  {
    id: 'helvetica',
    title: 'Segunda Confissão Helvética',
    description:
      'Redigida por Heinrich Bullinger (1566), amplamente adotada pelas igrejas reformadas da Suíça e da Europa.',
    links: [
      {
        title: 'Segunda Confissão Helvética',
        subtitle: '30 capítulos em português (Monergismo)',
        url: 'https://www.monergismo.com/textos/credos/confissao_helvetica.htm',
      },
    ],
  },
  {
    id: '39-artigos',
    title: '39 Artigos da Religião',
    description:
      'Declaração doutrinária histórica da Reforma Inglesa, marco da teologia reformada e litúrgica anglicana.',
    links: [
      {
        title: 'Os Trinta e Nove Artigos da Religião',
        subtitle: 'Texto completo em português (Monergismo)',
        url: 'https://www.monergismo.com/textos/credos/39artigos.htm',
      },
    ],
  },
  {
    id: 'genebra',
    title: 'Catecismo da Igreja de Genebra',
    description:
      'Escrito por João Calvino em 1545 em formato catequético sobre a Fé, a Lei, a Oração e os Sacramentos.',
    links: [
      {
        title: 'Catecismo da Igreja de Genebra',
        subtitle: 'Texto integral organizado por temas (IPB Bom Pastor)',
        url: 'https://www.ipbompastor.org.br/simbolos-de-fe/documentos-de-fe/catecismo-de-genebra',
      },
    ],
  },
];

export interface CommandmentSupplicationItem {
  number: number;
  commandment: string;
  prayer: string;
}

export const SUPLICA_POR_SANTIDADE = {
  title: 'Súplica por Santidade',
  referenceText: 'Êxodo 20.3-17',
  rubric: '[*Pausa para exame de consciência e oração silenciosa após cada mandamento.*]',
  items: [
    {
      number: 1,
      commandment: 'Não terás outros deuses além de Mim.',
      prayer:
        'Senhor, que eu não tenha ídolos ou distrações em minha vida. Só Tu és Deus e Te amarei de todo o coração.',
    },
    {
      number: 2,
      commandment: 'Não farás para ti nenhum ídolo.',
      prayer: 'Guarda-me para não fazer de mim mesmo ou dos prazeres objetos de adoração.',
    },
    {
      number: 3,
      commandment: 'Não tomarás em vão o nome do Senhor, o teu Deus.',
      prayer: 'Que eu sempre fale de Ti com respeito, admiração e reverência.',
    },
    {
      number: 4,
      commandment: 'Lembra-te do dia de sábado, para santificá-lo.',
      prayer: 'Ajuda-me a guardar um dia para descanso, adoração e comunhão em Ti.',
    },
    {
      number: 5,
      commandment: 'Honra teu pai e tua mãe.',
      prayer: 'Ajuda-me a ser submisso a Ti e às pessoas que colocaste com autoridade sobre mim.',
    },
    {
      number: 6,
      commandment: 'Não matarás.',
      prayer: 'Ensina-me a ser perdoador, gentil e amoroso com todos.',
    },
    {
      number: 7,
      commandment: 'Não adulterarás.',
      prayer: 'Liberta-me para que eu tenha uma vida pura, correta e respeitosa para comigo mesmo e com os outros.',
    },
    {
      number: 8,
      commandment: 'Não furtarás.',
      prayer: 'Ajuda-me a não ser ganancioso, mas a compartilhar alegremente com os outros.',
    },
    {
      number: 9,
      commandment: 'Não darás falso testemunho.',
      prayer:
        'Senhor, ajuda-me a andar na verdade e evitar falsas suposições sobre outras pessoas e situações – não somente em minha própria mente, como também nas conversas com os outros.',
    },
    {
      number: 10,
      commandment: 'Não cobiçarás.',
      prayer: 'Que eu ame a Ti acima de tudo, porque "Teu amor é melhor que a vida".',
    },
  ] as CommandmentSupplicationItem[],
  gratitudeTitle: 'Gratidão:',
  gratitudePrayer:
    'Bendito és Tu, Deus Supremo, minha luz e salvação. Que eu glorifique e louve Teu nome para sempre. Conduziste Teus filhos à liberdade, iluminando-os com a coluna de nuvem pelo dia e a coluna de fogo à noite. Possa eu entrar na Luz da Tua presença e aclamar o Teu Cristo, que ressurgiu gloriosamente. Que toda escuridão seja banida do meu coração e mente. Bendito seja Deus, Trindade Santa — Pai, Filho e Espírito Santo. Amém!',
  plainText(): string {
    const lines = [
      'SÚPLICA POR SANTIDADE (Êxodo 20.3-17)',
      '[*Pausa para exame de consciência e oração silenciosa após cada mandamento.*]',
      '',
      ...this.items.map((it) => `${it.number}| ${it.commandment} ${it.prayer}`),
      '',
      `${this.gratitudeTitle} ${this.gratitudePrayer}`,
    ];
    return lines.join('\n');
  },
};

export const STANDARD_LITURGICAL_FALLBACKS = {
  iluminacao:
    '[*Pausa para silêncio e recolhimento antes da leitura da Palavra.*]\nDivino Espírito Santo, nosso Preceptor e Mestre da verdade: abre agora os nossos olhos espirituais, remove do nosso coração toda distração e concede-nos compreender, crer e obedecer às Sagradas Escrituras para a glória de Cristo. Amém.',
  lectioDivina: `[*Medite calmamente nas leituras bíblicas do dia seguindo os seis passos abaixo.*]
1. Observar: O que o texto bíblico diz claramente? Quais fatos, promessas, ordens ou atitudes se destacam?
2. Compreender: O que esta passagem ensina sobre o caráter de Deus, sobre a condição humana e sobre a redenção em Cristo?
3. Crer: Qual verdade do Evangelho ou promessa divina deve ser abraçada hoje com fé e confiança?
4. Autoexaminar: De que maneira a Palavra confronta os seus pensamentos, motivações, palavras ou omissões?
5. Praticar: Que ato concreto de obediência, arrependimento, misericórdia ou fidelidade você praticará hoje?
6. Orar: Converta o que ouviu na Escritura em oração fervorosa diante do Pai, em nome de Jesus.`,
  credoApostolico: `Creio em Deus Pai, Todo-Poderoso, Criador do céu e da terra.
E em Jesus Cristo, seu único Filho, nosso Senhor; o qual foi concebido pelo poder do Espírito Santo; nasceu da virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu ao hades; ao terceiro dia ressurgiu dos mortos; subiu ao céu e está sentado à mão direita de Deus Pai Todo-Poderoso, donde há de vir a julgar os vivos e os mortos.
Creio no Espírito Santo; na santa igreja universal; na comunhão dos santos; na remissão dos pecados; na ressurreição do corpo; na vida eterna. Amém.`,
  paiNosso: `Pai nosso, que estás nos céus, santificado seja o teu nome; venha o teu reino; seja feita a tua vontade, assim na terra como no céu; o pão nosso de cada dia nos dá hoje; e perdoa-nos as nossas dívidas, assim como nós também perdoamos aos nossos devedores; e não nos deixes cair em tentação; mas livra-nos do mal; pois teu é o reino, o poder e a glória para sempre. Amém.`,
  intercessaoEnvio: `[*Momento de intercessão pela Igreja, familiares, amigos, enfermos, enlutados, autoridades e pela proclamação do Evangelho.*]
Senhor Todo-Poderoso, entrega-nos em Tuas mãos fiéis; dirige os nossos passos na Tua vontade, guarda os que amamos e envia-nos em paz para Te servir neste mundo com fé, esperança e amor, por Jesus Cristo nosso Senhor. Amém.`,
};
