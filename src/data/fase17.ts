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
export const BENCAOS_ROTACAO: {
  referencia: string;
  rotulo: string;
  texto: string;
}[] = [
  {
    referencia: 'Números 6.24-26',
    rotulo: 'Bênção de Arão',
    texto:
      'O Senhor te abençoe e te guarde.\nO Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti.\nO Senhor sobre ti levante o seu rosto e te dê a paz.',
  },
  {
    referencia: '2 Coríntios 13.13',
    rotulo: 'Bênção apostólica',
    texto:
      'A graça do Senhor Jesus Cristo, e o amor de Deus, e a comunhão do Espírito Santo sejam com todos vós.',
  },
  {
    referencia: 'Efésios 6.23-24',
    rotulo: 'Paz e graça',
    texto:
      'Paz seja com os irmãos, e amor com fé, da parte de Deus Pai e do Senhor Jesus Cristo. A graça seja com todos os que amam o nosso Senhor Jesus Cristo com amor sincero.',
  },
  {
    referencia: 'Gálatas 6.18',
    rotulo: 'A graça do Senhor Jesus Cristo',
    texto: 'A graça de nosso Senhor Jesus Cristo seja, irmãos, com o vosso espírito.',
  },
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
    titulo: 'Chamada, voto e invocação',
    texto:
      'Comece de pé, com a congregação em pé. Leia a chamada à adoração devagar, olhando para a igreja, porque é Deus quem chama o seu povo, e não o dirigente quem anima o ambiente. Depois do cântico e de um breve silêncio, pronuncie o voto e a saudação e espere a resposta da congregação antes de continuar. A oração de invocação pede a presença e a direção do Espírito Santo sobre todo o culto. Leia ou ore com as próprias palavras, sem pressa, e termine com um Amém claro, para a igreja responder junto.',
  },
  {
    titulo: 'Explicar sem interromper',
    texto:
      'Quem visita ou está aprendendo a liturgia precisa de ajuda, mas o culto não é uma aula sobre o culto. Use uma frase curta antes de cada momento novo, por exemplo, agora confessamos os pecados diante de Deus, e siga. Evite explicar a história de cada elemento durante o culto. Se algo precisa de ensino mais longo, faça isso na Escola Dominical, no boletim ou numa conversa depois. A melhor explicação é a repetição fiel, domingo após domingo, até a congregação conhecer o caminho.',
  },
  {
    titulo: 'Adaptar com critério',
    texto:
      'Adapte a liturgia à realidade da igreja local sem esvaziar o culto. Se faltar tempo, reduza cânticos e repetições antes de cortar movimentos inteiros. Se a congregação for pequena, use os textos prontos com simplicidade. Combine os ajustes com o conselho antes do domingo, e não no meio do culto, para ninguém ser pego de surpresa. O bloco de adaptação no topo desta página explica cada ajuste com calma.',
  },
  {
    titulo: 'Bênção e envio',
    texto:
      'A bênção não é um encerramento bonito. É Deus colocando o seu nome sobre o povo e enviando a igreja para a semana. Peça que a congregação fique de pé, pronuncie a bênção olhando para as pessoas, em ritmo lento, frase por frase, e deixe o Amém cantado responder. Só depois vêm os cumprimentos e o pós-lúdio. Quando um presbítero dirige, pronuncie no plural, como súplica de toda a igreja.',
  },
  {
    titulo: 'Critério geral',
    texto:
      'Ore e conduza com reverência, sinceridade, confissão e esperança, com palavras simples, objetivas e claras. Quem dirige não é o centro do culto: o centro é Cristo, presente na Palavra e nos sacramentos.',
  },
];

/**
 * Abertura do culto em rotação semanal: chamada à adoração, voto e
 * saudação, e oração de invocação. As referências da chamada e do voto
 * seguem as sugestões do Manual de Culto das IERB (2024, pp. 15-17) e a
 * ordem de culto do Guia Litúrgico Reformado; os textos de ligação e as
 * orações têm redação própria do aplicativo, fiéis a essa tradição.
 * A rotação é determinística por semanas desde o Advento, como a oração
 * por iluminação e a bênção, com deslocamentos diferentes em cada lista
 * para a combinação variar de domingo a domingo.
 */
export interface TextoRotacao {
  referencia: string;
  rotulo: string;
  texto: string;
}

export const CHAMADAS_ADORACAO_ROTACAO: TextoRotacao[] = [
  {
    referencia: 'Salmo 100.1-2',
    rotulo: 'Alegria diante do Senhor',
    texto:
      'Dirigente: Celebremos ao Senhor com alegria e apresentemo-nos diante dele com cânticos. Ele nos fez, e dele somos povo e rebanho do seu pastoreio.',
  },
  {
    referencia: 'Salmo 96.1-6',
    rotulo: 'Cântico novo ao Senhor',
    texto:
      'Dirigente: Cantemos ao Senhor um cântico novo e anunciemos a sua salvação. Grande é o Senhor e mui digno de louvor, porque ele fez os céus e reina com majestade.',
  },
  {
    referencia: 'Salmo 34.8-9',
    rotulo: 'Provai e vede',
    texto:
      'Dirigente: Provai e vede como o Senhor é bom. Bem-aventurado o homem que nele se refugia. Temei ao Senhor, vós, os seus santos, porque nada falta aos que o temem.',
  },
  {
    referencia: 'Salmo 91.1-2',
    rotulo: 'Refúgio e fortaleza',
    texto:
      'Dirigente: O que habita no esconderijo do Altíssimo descansará à sombra do Onipotente. Diremos ao Senhor: tu és o meu refúgio e a minha fortaleza, o meu Deus, em quem confio.',
  },
  {
    referencia: 'Salmo 106.1-3',
    rotulo: 'Louvai ao Senhor',
    texto:
      'Dirigente: Louvai ao Senhor, porque ele é bom, e a sua misericórdia dura para sempre. Quem pode contar os seus feitos poderosos e anunciar todo o seu louvor?',
  },
  {
    referencia: 'Salmo 72.18-19',
    rotulo: 'Bendito seja o Senhor',
    texto:
      'Dirigente: Bendito seja o Senhor Deus, o Deus de Israel, o único que opera maravilhas. Bendito seja para sempre o seu nome glorioso, e toda a terra se encha da sua glória.',
  },
  {
    referencia: 'Salmo 115.1',
    rotulo: 'Não a nós, Senhor',
    texto:
      'Dirigente: Não a nós, Senhor, não a nós, mas ao teu nome dá glória, por amor da tua misericórdia e da tua verdade. É assim que começamos: a glória é dele, não nossa.',
  },
];

export const VOTOS_SAUDACAO_ROTACAO: TextoRotacao[] = [
  {
    referencia: 'Salmo 121.1-2',
    rotulo: 'O nosso socorro',
    texto:
      'Dirigente: O nosso socorro está no nome do Senhor, que fez o céu e a terra.\nCongregação: Graça e paz da parte de Deus, nosso Pai, e do Senhor Jesus Cristo estejam com todos nós. Amém.',
  },
  {
    referencia: 'Salmo 124.8',
    rotulo: 'Socorro no nome do Senhor',
    texto:
      'Dirigente: O nosso socorro está no nome do Senhor, criador do céu e da terra.\nCongregação: A graça do Senhor Jesus Cristo, o amor de Deus e a comunhão do Espírito Santo sejam com todos nós. Amém.',
  },
  {
    referencia: 'Salmo 67.1-2',
    rotulo: 'Deus nos abençoe',
    texto:
      'Dirigente: Deus tenha misericórdia de nós e nos abençoe, e faça resplandecer sobre nós o seu rosto.\nCongregação: Para que na terra se conheça o teu caminho, e em todas as nações a tua salvação. Amém.',
  },
  {
    referencia: 'Salmo 113.1-2',
    rotulo: 'Louvai, servos do Senhor',
    texto:
      'Dirigente: Louvai, servos do Senhor, louvai o nome do Senhor. Bendito seja o seu nome, desde agora e para sempre.\nCongregação: Graça e paz vos sejam multiplicadas. Amém.',
  },
  {
    referencia: 'Salmo 134.1-2',
    rotulo: 'Bendizei ao Senhor',
    texto:
      'Dirigente: Bendizei ao Senhor, todos vós, servos do Senhor. Levantai as mãos para o santuário e bendizei ao Senhor.\nCongregação: De Sião nos abençoe o Senhor, que fez o céu e a terra. Amém.',
  },
  {
    referencia: 'Salmo 84.11',
    rotulo: 'Sol e escudo',
    texto:
      'Dirigente: O Senhor Deus é sol e escudo. O Senhor dá graça e glória, e nenhum bem sonega aos que andam retamente.\nCongregação: Ó Senhor dos Exércitos, bem-aventurado o homem que em ti confia. Amém.',
  },
  {
    referencia: 'Salmo 33.1-2',
    rotulo: 'Exultai no Senhor',
    texto:
      'Dirigente: Exultai no Senhor, vós, os justos. Aos retos convém o louvor. Celebrai ao Senhor com harpa e cânticos.\nCongregação: A nossa alma espera no Senhor, nosso auxílio e escudo. Amém.',
  },
  {
    referencia: 'Salmo 46.1',
    rotulo: 'Refúgio em tempos difíceis',
    texto:
      'Dirigente: Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.\nCongregação: Por isso não temeremos. O Senhor dos Exércitos está conosco. Amém.',
  },
];

export const ORACOES_INVOCACAO_ROTACAO: TextoRotacao[] = [
  {
    referencia: 'Salmo 19.14',
    rotulo: 'Pensamentos agradáveis a Deus',
    texto:
      'Senhor Jesus Cristo, enche a nossa adoração com a tua graça, para que todo pensamento, palavra e ação sejam agradáveis a ti, nossa Rocha e nosso Redentor. Amém.',
  },
  {
    referencia: 'João 4.23-24',
    rotulo: 'Adorar em espírito e em verdade',
    texto:
      'Deus eterno, tu procuras adoradores que te adorem em espírito e em verdade. Abre os nossos olhos para vermos a tua glória, os nossos ouvidos para ouvirmos a tua voz e os nossos corações para recebermos a tua Palavra com fé. Por Jesus Cristo, nosso Senhor. Amém.',
  },
  {
    referencia: 'Salmo 122.1',
    rotulo: 'Alegria de ir à casa do Senhor',
    texto:
      'Pai misericordioso, agradecemos-te por nos reunires para adorar-te e ouvir a tua Palavra. Faze brilhar sobre nós a tua graça, abençoa a pregação do Evangelho e fortalece-nos no caminho da fé e da obediência. Por Jesus Cristo, nosso Senhor. Amém.',
  },
  {
    referencia: 'Isaías 6.3',
    rotulo: 'Santo, santo, santo',
    texto:
      'Santo Deus, abençoa os que conduzem o culto neste dia, os que pregam, cantam, leem e ensinam as crianças. Dá a cada um paz e confiança vindas do Espírito Santo, para que a tua verdade seja proclamada com fidelidade e vivamos como corpo de Cristo. Por Jesus Cristo, nosso Senhor. Amém.',
  },
  {
    referencia: 'Salmo 95.6-7',
    rotulo: 'Vinde, adoremos',
    texto:
      'Ó Deus, nós nos reunimos alegremente para adorar-te. Não precisamos chamar-te para o meio de nós, porque já estás aqui. Precisamos de olhos de fé abertos, ouvidos atentos e corações ternos, para te conhecermos e te recebermos. Concede a cada um a bênção de que necessita, em nome de Jesus Cristo. Amém.',
  },
  {
    referencia: 'Efésios 1.3',
    rotulo: 'Toda bênção espiritual',
    texto:
      'Grande e glorioso Deus, damos-te graças porque em Cristo nos deste toda bênção espiritual. Tu nos escolheste, nos adotaste como filhos e nos selaste com o Espírito Santo. Todo louvor e glória sejam dados a ti, ó Deus, pela riqueza da tua graça. Amém.',
  },
];

/** Escolhe um item da rotação de forma determinística pela semana. */
export function escolherRotacao<T>(
  lista: readonly T[],
  semanasDesdeAdvento: number,
  deslocamento = 0
): T {
  const n = lista.length;
  return lista[(((semanasDesdeAdvento + deslocamento) % n) + n) % n];
}

/**
 * Como adaptar esta liturgia à realidade da igreja local. Bloco
 * expansível no topo da Liturgia Comum, com explicação didática para
 * quem está começando com a liturgia. Redação própria do aplicativo.
 */
export const ADAPTACAO_LITURGIA_LOCAL: { titulo: string; texto: string }[] = [
  {
    titulo: 'Primeiro, o que esta liturgia é',
    texto:
      'Esta liturgia é um caminho, não uma camisa de força. Ela organiza o culto em movimentos que a Bíblia mostra na adoração do povo de Deus: somos chamados por Deus, confessamos os pecados, ouvimos a declaração do perdão, somos edificados pela Palavra, respondemos com gratidão e ofertas, e somos enviados com a bênção. Adaptar não é apagar o caminho. É ajustar o passo ao tamanho e à realidade da sua igreja, sem perder a direção. Se você está começando, comece pelo esqueleto: chamada, confissão, perdão, leitura e pregação, oração, bênção. O resto pode entrar aos poucos, domingo após domingo.',
  },
  {
    titulo: 'Reduzir a quantidade de cânticos',
    texto:
      'Nem toda igreja tem equipe de louvor, hinários suficientes ou tempo para muitos cânticos, e isso não é falta de espiritualidade. Você pode cantar menos e cantar bem. Um caminho simples: um cântico de adoração depois da chamada, um de gratidão depois do perdão, um ligado ao tema da pregação e um final de envio. Se a igreja canta com dificuldade, prefira salmos e hinos conhecidos, repita os mesmos por algumas semanas e ensine um cântico novo por vez. Poucos cânticos cantados por toda a congregação edificam mais do que muitos cânticos que só a equipe canta.',
  },
  {
    titulo: 'Menos momentos na Escola Dominical',
    texto:
      'Na Escola Dominical, o tempo é curto e o objetivo principal é ensinar. Você não precisa reproduzir o culto inteiro. Mantenha uma abertura breve, com chamada ou leitura curta e oração, o estudo da lição e um encerramento com oração ou bênção. A confissão, a afirmação de fé e as leituras do lecionário podem ficar para o culto principal do domingo. Se a sua igreja faz Escola Dominical e culto em sequência, evite repetir os mesmos momentos nos dois: o que foi feito na escola não precisa ser refeito no culto.',
  },
  {
    titulo: 'Usar o catecismo litúrgico como afirmação de fé',
    texto:
      'A afirmação de fé é o momento em que a igreja diz em voz alta o que crê. O Credo Apostólico é o caminho mais conhecido, mas o catecismo litúrgico também pode cumprir esse papel, principalmente quando a pergunta do domingo conversa com as leituras e com a pregação. Nesse caso, leia a pergunta e a resposta em voz alta, com a congregação respondendo junto, e explique em uma frase por que aquela verdade importa para a vida. Assim, a igreja aprende a fé confessando, e não só ouvindo. Alterne: num domingo o Credo, no outro o catecismo, para a congregação conhecer os dois.',
  },
  {
    titulo: 'Priorizar uma leitura do lecionário para a edificação',
    texto:
      'O lecionário oferece várias leituras para o domingo: Antigo Testamento, salmo, epístola e evangelho. Ler todas é o ideal quando há tempo e leitores preparados, porque a igreja ouve a Bíblia inteira ao longo dos anos. Mas, se o culto ficaria longo demais ou a congregação se perderia, escolha uma leitura principal, normalmente o evangelho ou o texto da pregação, e leia essa com calma e bem feita. As outras podem ser citadas na pregação, lidas em casa durante a semana ou usadas no outro culto do domingo. Uma leitura bem ouvida edifica mais do que quatro leituras apressadas que ninguém acompanhou.',
  },
  {
    titulo: 'Outros ajustes que costumam ajudar',
    texto:
      'Igreja pequena ou sem pastor presente: um presbítero pode dirigir usando os textos prontos, e a bênção é pronunciada como súplica de todos, no plural. Culto com muitas crianças: encurte as leituras, inclua a oração pelas crianças e um cântico que elas conheçam. Visitantes e pessoas novas na fé: explique cada momento em uma frase curta antes de fazê-lo, por exemplo, agora confessamos os pecados porque Deus nos chama ao arrependimento. Tempo curto: corte repetições antes de cortar movimentos inteiros. É melhor manter chamada, confissão, perdão, Palavra e bênção, mesmo breves, do que um culto longo sem confissão ou sem bênção.',
  },
  {
    titulo: 'O que não deve ser adaptado',
    texto:
      'Adaptação tem limite. Não retire a leitura da Bíblia, a pregação, a oração e a bênção, porque são o coração do culto. Não troque os textos bíblicos por frases de efeito, e não transforme a confissão em momento de constrangimento público. A forma pode variar, o conteúdo da fé, não. Na dúvida, pergunte: este ajuste ajuda a congregação a ouvir a Deus e responder com fé? Se ajuda, é adaptação saudável. Se só enche ou só esvazia o culto, reveja.',
  },
];
