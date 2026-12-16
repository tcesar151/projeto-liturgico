// Fase 17 — rubricas de cânticos, moldura dos cinco movimentos,
// bênção com opções, Lei como guia da nova vida, segunda forma curta
// da Santa Ceia e orientações para quem dirige o culto.
// Fase 18 — rubricas do catecismo nos dois cultos e das crianças,
// no bloco único de Edificação.
//
// Os conceitos foram adaptados do Manual de Culto das IERB (2024) e
// das propostas de Tiago, com redação própria do aplicativo. Nenhum
// texto do Guia Litúrgico Reformado é alterado e nenhum link de hino
// muda de lugar.

/** Rubricas de cânticos entre colchetes (textos aprovados na proposta). */
export const RUBRICAS_FASE17 = {
  preludio:
    'Pré-lúdio instrumental, suave, de 5 a 10 minutos antes do horário do culto. Este é um tempo de silêncio e oração. A congregação é convidada a se ajoelhar ou a se assentar em recolhimento, sem conversas paralelas. É também o momento da entrada do pastor e dos presbíteros, e de colocar a Bíblia sobre a mesa, em sinal de que a Palavra preside o culto.',
  adoracao:
    'Cântico de adoração, cantado de pé. Escolha uma canção de convite ao louvor ou de exaltação de um atributo de Deus, para a congregação responder à chamada com alegria e reverência. Ao final, todos se assentam.',
  confissao:
    'Cântico de confissão, cantado com a congregação sentada. Escolha um salmo, hino ou cântico sobre arrependimento, em tom suave e reflexivo, para preparar o coração para a oração de confissão. Hinos do Novo Cântico de confissão de pecados: 66 a 75.',
  certezaPerdao:
    'Cântico de certeza do perdão, cantado de pé. Depois da declaração do perdão, escolha um cântico mais alegre, de gratidão e confiança na graça de Deus, para a congregação responder com ânimo renovado.',
  edificacao:
    'Cântico de edificação. Escolha um cântico cujo tema converse com o texto e com a pregação do dia, consultando antes quem vai pregar ou ministrar o estudo, para preparar a congregação para ouvir a Palavra. Este cântico também pode ser cantado depois da pregação, como resposta de gratidão e consagração, junto ao ofertório.',
  ceia:
    'Cântico da Santa Ceia. Escolha um salmo, hino ou cântico sobre a Ceia do Senhor e o sacrifício de Cristo, em tom solene e sem agitação, para conduzir a congregação à reflexão e à comunhão com Cristo e com os irmãos. Durante a distribuição, o cântico pode continuar em volume suave.',
  ceiaDistribuicao:
    'Cântico da Santa Ceia durante a distribuição dos elementos. Escolha um salmo, hino ou cântico sobre a Ceia do Senhor e o sacrifício de Cristo, em tom solene e sem agitação, para acompanhar a distribuição e conduzir a congregação à reflexão e à comunhão.',
  consagracaoElementos: 'Oração de consagração dos elementos.',
  acaoDeGracasCeia: 'Oração de ação de graças pelo culto e pela Santa Ceia.',
  avisos: 'Momento adequado para avisos da igreja.',
  amemCantado:
    'Depois da bênção, a congregação responde cantando o Amém. O Amém pode ser tríplice, quádruplo, quíntuplo ou sétuplo. O mais tradicional é o Amém tríplice.',
  posludio:
    'Pós-lúdio instrumental suave, para um tempo breve de oração, ou um cântico alegre de comunhão, para os irmãos se cumprimentarem. É costume a congregação aguardar os presbíteros irem até a porta e saírem, para então cumprimentá-los e se despedir com calma.',
  // Fase 18 — rubricas do bloco único de Edificação.
  catecismoLeitura:
    'Leitura do catecismo. Esta leitura pode ser feita em um dos cultos do domingo, por exemplo na manhã de domingo. No outro culto do mesmo domingo, por exemplo à noite, pode ser feita outra leitura de afirmação de fé, como uma pergunta do Breve Catecismo. Assim, ao longo do dia, a igreja ouve e confessa a fé mais de uma vez, sem repetir a mesma leitura.',
  criancas:
    'Neste momento, pode ser incluída uma oração pelas crianças, acompanhada de um hino infantil, para que os pequenos também participem do culto e aprendam a adorar.',
} as const;

/** Bênçãos bíblicas em rotação para a seção final. Só referências:
 * o texto abre na Bíblia local, como as leituras já fazem. */
export const BENCAOS_ROTACAO: { referencia: string; rotulo: string }[] = [
  { referencia: 'Números 6.24-26', rotulo: 'Bênção de Arão' },
  { referencia: '2 Coríntios 13.13', rotulo: 'Bênção apostólica' },
  { referencia: 'Efésios 6.23-24', rotulo: 'Paz e graça' },
  { referencia: 'Gálatas 6.18', rotulo: 'A graça do Senhor Jesus Cristo' },
];

export const NOTA_BENCAO_PRESBITERO =
  'Quando um presbítero dirige o culto, a bênção é pronunciada na primeira pessoa do plural, como súplica de toda a igreja: “que o Senhor nos abençoe e nos guarde”.';

/** Sentido de cada cor litúrgica, para mostrar ao expandir as
 * leituras do lecionário. Chave: colorId do calendário do app. */
export const SENTIDO_COR_LITURGICA: Record<string, string> = {
  navy: 'Tempo de espera e vigilância. A igreja se prepara para a vinda do Senhor.',
  gold: 'Tempo de festa e alegria pela obra de Cristo. Celebra-se a luz que veio ao mundo.',
  purple: 'Tempo de arrependimento e recolhimento. A igreja se humilha diante de Deus e se prepara para a Páscoa.',
  green: 'Tempo de crescimento e esperança. A igreja amadurece na fé, semana após semana.',
  crimson: 'Tempo de celebração do Espírito Santo e do testemunho fiel da igreja.',
};

/** A Lei como guia da nova vida: atalho expansível depois do perdão. */
export const LEI_GUIA_NOVA_VIDA = {
  titulo: 'A Lei do Senhor como guia da nova vida',
  texto:
    'Depois de ouvir a declaração do perdão, a igreja pode reler a Lei de Deus não como acusação, mas como caminho de gratidão. Quem foi alcançado pela graça aprende, nos mandamentos, como viver a nova vida em amor a Deus e ao próximo. Os Dez Mandamentos estão na seção de Confissão, acima. Para meditar, leia também o resumo da Lei em Mateus 22.37-40, a entrega da vida a Deus em Romanos 12.1-2 e o louvor à Palavra no Salmo 119.105.',
};

/** Segunda forma curta da Santa Ceia, com redação própria do app.
 * A Leitura Litúrgica 44 continua sendo a forma principal. */
export const FORMA_BREVE_CEIA: { titulo: string; texto: string }[] = [
  {
    titulo: 'Instituição',
    texto:
      'Ministro: Na noite em que foi entregue, o Senhor Jesus tomou o pão, deu graças, partiu-o e disse: “Isto é o meu corpo, que é dado por vós; fazei isto em memória de mim”. Do mesmo modo tomou o cálice, dizendo: “Este cálice é a nova aliança no meu sangue, derramado por vós; fazei isto, todas as vezes que o beberdes, em memória de mim” (1 Coríntios 11.23-25).',
  },
  {
    titulo: 'Convite e advertência',
    texto:
      'Ministro: Esta é a mesa do Senhor. São convidados os que creem em Cristo, foram batizados e examinam a si mesmos com arrependimento e fé. Examine-se cada um, para não comer e beber sem discernir o corpo do Senhor (1 Coríntios 11.28-29). Quem ainda não professa a fé, permaneça em oração e considere o convite do Evangelho.',
  },
  {
    titulo: 'Oração de gratidão e consagração',
    texto:
      'Ministro: Pai eterno, damos-te graças por Jesus Cristo, teu Filho, que se entregou por nós. Recebe a nossa gratidão e, pelo teu Espírito Santo, faze que, ao participarmos deste pão e deste cálice com fé, sejamos unidos a Cristo e fortalecidos para viver em santidade e amor. Por Jesus Cristo, nosso Senhor. Todos: Amém.',
  },
  {
    titulo: 'Distribuição',
    texto:
      'Ministro: O corpo de Cristo, dado por ti. O sangue de Cristo, derramado por ti.\n[Os presbíteros distribuem os elementos com ordem e reverência. Durante a distribuição, a congregação pode cantar um salmo ou hino sobre a Ceia, em volume suave.]',
  },
  {
    titulo: 'Ação de graças',
    texto:
      'Ministro: Senhor, agradecemos-te por nos alimentares com Cristo, o pão da vida. Guarda-nos na comunhão da tua igreja e faze-nos frutificar em boas obras, até o dia em que cearemos contigo no teu reino. Todos: Amém.',
  },
];

/** Orientações para quem dirige o culto (bloco expansível no topo
 * da Liturgia Comum). Redação própria, em tom pastoral. */
export const ORIENTACOES_DIRIGENTE: { titulo: string; texto: string }[] = [
  {
    titulo: 'Antes do culto',
    texto:
      'Chegue cedo e ore com quem vai servir. Coloque a Bíblia sobre a mesa ou no púlpito, confira os hinos, as leituras e os elementos da Ceia, e deixe o pré-lúdio começar de 5 a 10 minutos antes, em silêncio e oração. A responsabilidade pelo culto é do conselho da igreja, e a oração antes do culto lembra isso a todos.',
  },
  {
    titulo: 'Abertura e anúncios',
    texto:
      'Faça a acolhida com calma e conduza a invocação com a congregação em pé. Anuncie cada cântico pelo nome e pelo número, dando tempo para a congregação encontrar a página. Anuncie as leituras pela referência completa e espere a igreja abrir o texto antes de ler.',
  },
  {
    titulo: 'Transições, postura e tempos',
    texto:
      'Entre um momento e outro, use frases curtas de ligação, sem pressa e sem comentários longos. O silêncio breve também conduz. Oriente com gestos simples quando a congregação deve ficar de pé ou se assentar, conforme as rubricas de cada momento: de pé na adoração e na certeza do perdão, sentada na confissão e durante a distribuição da Ceia.',
  },
  {
    titulo: 'Leituras e sermão',
    texto:
      'Leia com clareza e em ritmo que a congregação consiga acompanhar. A oração por iluminação vem antes da leitura principal e do sermão. Combine antes, com quem vai pregar, o cântico de edificação, para que o tema prepare a igreja para a Palavra.',
  },
  {
    titulo: 'Santa Ceia',
    texto:
      'Prepare a mesa antes do culto, com pão e vinho em quantidade suficiente. Conduza o exame de si mesmo com seriedade e calma, sem pressa. Na distribuição, cuide para que ninguém fique sem ser servido, e mantenha o cântico solene e suave durante todo o momento.',
  },
  {
    titulo: 'Encerramento',
    texto:
      'Dê os avisos depois da ação de graças, de forma breve. Pronuncie a bênção olhando para a congregação, conduza o Amém cantado e o pós-lúdio, e receba os irmãos à porta com os presbíteros. Quando um presbítero dirige o culto, a bênção é pronunciada na primeira pessoa do plural.',
  },
  {
    titulo: 'Critério geral',
    texto:
      'Ore e conduza com reverência, sinceridade, confissão e esperança, com palavras simples, objetivas e claras. Quem dirige não é o centro do culto: o centro é Cristo, presente na Palavra e nos sacramentos.',
  },
];
