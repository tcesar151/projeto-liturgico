// Fase 4 — Harmonia Temática das Confissões Reformadas.
//
// Cada tópico reúne trechos curtos de várias confissões, catecismos e
// credos reformados (séculos XVI–XVII) sobre o mesmo tema, com a fonte
// identificada em cada trecho. Cada trecho tem docId/sectionId para abrir
// o texto integral offline em Mais › Afirmações de Fé & Credos.
// Fase 6: os excertos do Catecismo Anglicano (1662) usam o docId
// 'catecismo-anglicano-1662' (secções s1–s9, definidas em
// src/data/catecismoAnglicano1662.ts); o documento ainda precisa ser
// incluído em src/data/confessionalDocs* para o botão "Ler o texto
// integral" abrir o texto completo.

export interface HarmoniaExcerpt {
  /** Documento confessional (id em src/data/confessionalDocs.ts). */
  docId: string;
  /** Secção do documento (artigo/capítulo/pergunta). */
  sectionId: string;
  /** Referência exata, como aparece no documento. */
  ref: string;
  /** Citação curta, verificada contra o texto do documento. */
  quote: string;
}

export interface HarmoniaTopic {
  id: string;
  title: string;
  intro: string;
  excerpts: HarmoniaExcerpt[];
}

export const HARMONIA_TOPICOS: HarmoniaTopic[] = [
  {
    id: 'escritura',
    title: 'A Escritura Sagrada',
    intro:
      'As confissões concordam: a Escritura é a Palavra de Deus escrita, regra única e suficiente da fé e da vida.',
    excerpts: [
      {
        docId: 'belga',
        sectionId: 'belga-s3',
        ref: 'Confissão Belga, art. 3',
        quote:
          'Confessamos que a palavra de Deus não foi enviada nem produzida "por vontade humana, mas homens falaram da parte de Deus, movidos pelo Espírito Santo", como diz o apóstolo Pedro (2 Pedro 1:21).',
      },
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s1',
        ref: 'Confissão de Fé de Westminster, cap. I, art. I',
        quote:
          'Ainda que a luz da natureza e as obras da criação e da providência de tal modo manifestem a bondade, a sabedoria e o poder de Deus, que os homens ficam inescusáveis, contudo não são suficientes para dar aquele conhecimento de Deus e da sua vontade necessário para a salvação.',
      },
      {
        docId: 'artigos-39',
        sectionId: 'artigos-39-s6',
        ref: 'Trinta e Nove Artigos, art. VI',
        quote:
          'As Escrituras Sagradas contêm todas as coisas necessárias para a salvação; de modo que tudo o que nela não se lê, nem por ela se pode provar, não deve ser exigido de pessoa alguma que seja crido como artigo de Fé.',
      },
      {
        docId: 'helvetica',
        sectionId: 'helvetica-s1',
        ref: 'Segunda Confissão Helvética, cap. 1',
        quote:
          'Cremos e confessamos que as Escrituras Canônicas dos santos profetas e apóstolos de ambos os Testamentos são a verdadeira Palavra de Deus, e têm suficiente autoridade de si mesmas e não dos homens.',
      },
      {
        docId: 'genebra',
        sectionId: 'genebra-s1',
        ref: 'Confissão de Genebra, art. I',
        quote:
          'desejamos seguir somente a Escritura, sem misturar a ela nenhuma outra coisa que possa ser fabricada pela interpretação dos homens à parte da Palavra de Deus; e não pretendemos receber nenhuma outra doutrina para o nosso governo espiritual senão aquela que nos é ensinada pela mesma Palavra, sem acréscimo ou redução',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s3',
        ref: 'Catecismo Maior de Westminster, pergunta 3',
        quote:
          'As Escrituras Sagradas, o Velho e o Novo Testamento, são a Palavra de Deus, a única regra de fé e prática.',
      },
    ],
  },
  {
    id: 'deus-trindade',
    title: 'Deus e a Trindade',
    intro:
      'Um só Deus, eterno e incompreensível, distinto em três pessoas: o Pai, o Filho e o Espírito Santo.',
    excerpts: [
      {
        docId: 'belga',
        sectionId: 'belga-s1',
        ref: 'Confissão Belga, art. 1',
        quote:
          'Todos nós cremos com o coração e confessamos com a boca que há um só Deus, um único e simples ser espiritual. Ele é eterno, incompreensível, invisível, imutável, infinito, todo-poderoso; totalmente sábio, justo e bom, e uma fonte muito abundante de todo bem.',
      },
      {
        docId: 'escocesa',
        sectionId: 'escocesa-s1',
        ref: 'Confissão Escocesa, cap. 1',
        quote:
          'Confessamos e reconhecemos um só Deus, a quem, só, devemos apegar-nos, a quem, só, devemos servir, a quem, só, devemos adorar e em quem, só, devemos depositar nossa confiança. Ele é eterno, infinito, imensurável, incompreensível, onipotente, invisível; um em substância e, contudo, distinto em três pessoas, o Pai, o Filho e o Espírito Santo.',
      },
      {
        docId: 'artigos-39',
        sectionId: 'artigos-39-s1',
        ref: 'Trinta e Nove Artigos, art. I',
        quote:
          'Há um único Deus, vivo e verdadeiro, eterno, sem corpo, indivisível, não sujeito a paixões, de infinito poder, sabedoria e bondade; Criador e Sustentador de todas as coisas visíveis e invisíveis. E na unidade desta Divindade há três Pessoas, da mesma substância, poder e eternidade: o Pai, o Filho e o Espírito Santo.',
      },
      {
        docId: 'tetrapolitana',
        sectionId: 'tetrapolitana-s3',
        ref: 'Confissão Tetrapolitana, cap. II',
        quote:
          'Entre estas está o que a Igreja de Cristo até agora acreditou a respeito da Santa Trindade, a saber, que Deus Pai, Filho e Espírito Santo é um em substância, e não admite outra distinção que não seja a de pessoas.',
      },
      {
        docId: 'guanabara',
        sectionId: 'guanabara-s2',
        ref: 'Confissão da Guanabara, art. I',
        quote:
          'Cremos em um só Deus, imortal, invisível, criador do céu e da terra, e de todas as coisas, tanto visíveis como invisíveis, o qual é distinto em três pessoas: o Pai, o Filho e o Santo Espírito, que não constituem senão uma mesma substância em essência eterna e uma mesma vontade',
      },
      {
        docId: 'breve-catecismo',
        sectionId: 'breve-catecismo-s6',
        ref: 'Breve Catecismo de Westminster, pergunta 6',
        quote:
          'Há três pessoas na Divindade: o Pai, o Filho e o Espírito Santo, e estas três são um Deus, da mesma substância, iguais em poder e glória.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s2',
        ref: 'Catecismo Anglicano (1662), Os Artigos da Crença',
        quote:
          'Primeiro, aprendo a acreditar em Deus Pai, que me fez, e fez a todo o mundo. Em segundo lugar, no Deus Filho, que me redimiu, e toda a humanidade. Em terceiro lugar, em Deus o Espírito Santo, que me santifica, e a todo o povo eleito de Deus.',
      },
    ],
  },
  {
    id: 'cristo',
    title: 'Cristo, verdadeiro Deus e verdadeiro homem',
    intro:
      'O Filho, verdadeiro Deus, tomou a verdadeira natureza humana e a uniu a si numa só pessoa, para ser o Mediador.',
    excerpts: [
      {
        docId: 'belga',
        sectionId: 'belga-s19',
        ref: 'Confissão Belga, art. 19',
        quote:
          'Cremos que, por esta concepção, a pessoa do Filho está unida e conjugada inseparavelmente, com a natureza humana. Não há, então, dois filhos de Deus, nem duas pessoas, mas duas naturezas, unidas numa só pessoa, mantendo cada uma delas suas características distintas.',
      },
      {
        docId: 'artigos-39',
        sectionId: 'artigos-39-s2',
        ref: 'Trinta e Nove Artigos, art. II',
        quote:
          'O Filho, que é o Verbo do Pai, gerado da eternidade do Pai, verdadeiro e sempiterno Deus, e consubstancial com o Pai, tomou a natureza humana no ventre da bendita Virgem e da sua substância; de sorte que as duas inteiras e perfeitas Naturezas, isto é, Divina e Humana, se uniram em uma Pessoa, para nunca mais se separarem.',
      },
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s8',
        ref: 'Confissão de Fé de Westminster, cap. VIII, art. I',
        quote:
          'Aprouve a Deus em seu eterno propósito, escolher e ordenar o Senhor Jesus, seu Filho Unigênito, para ser o Mediador entre Deus e o homem, o Profeta, Sacerdote e Rei, o Cabeça e Salvador de sua Igreja.',
      },
      {
        docId: 'galicana',
        sectionId: 'galicana-s14',
        ref: 'Confissão Galicana, art. 14',
        quote:
          'Nós cremos que Jesus Cristo, sendo a Sabedoria de Deus e o seu eterno Filho, revestiu-se de nossa carne a fim de ser Deus e homem numa mesma pessoa e, na verdade, um homem como nós, capaz de sofrer no seu corpo e na sua alma, não diferente de nós senão no facto de ter sido isento de qualquer mácula.',
      },
      {
        docId: 'comp-calcedonia',
        sectionId: 'comp-calcedonia-s1',
        ref: 'Credo de Calcedônia (451)',
        quote:
          'Nosso senhor Jesus Cristo, perfeito em sua divindade e perfeito em sua humanidade, verdadeiro Deus e verdadeiro homem',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s36',
        ref: 'Catecismo Maior de Westminster, pergunta 36',
        quote:
          'O único Mediador do pacto da graça é o Senhor Jesus Cristo, que, sendo o eterno Filho de Deus, da mesma substância e igual ao Pai, no cumprimento do tempo fêz-se homem, e assim foi e continua a ser Deus e homem em duas naturezas perfeitas e distintas e uma só pessoa para sempre.',
      },
      {
        docId: 'guanabara',
        sectionId: 'guanabara-s3',
        ref: 'Confissão da Guanabara, art. II',
        quote:
          'Adorando nosso Senhor Jesus Cristo, não separamos uma natureza da outra, confessando as duas naturezas, a saber, divina e humana nele inseparáveis.',
      },
    ],
  },
  {
    id: 'justificacao',
    title: 'A justificação pela fé',
    intro:
      'O pecador é justificado somente pela fé em Cristo: Deus perdoa os pecados e aceita o crente como justo, por causa da obra de Cristo.',
    excerpts: [
      {
        docId: 'belga',
        sectionId: 'belga-s22',
        ref: 'Confissão Belga, art. 22',
        quote:
          'Por isso, dizemos, com razão, junto com o apóstolo Paulo, que somos justificados somente pela fé, ou pela fé sem as obras (Romanos 3:28). Entretanto, não entendemos isto como se a própria fé nos justificasse, mas ela é somente o instrumento com que abraçamos Cristo, nossa justiça.',
      },
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s11',
        ref: 'Confissão de Fé de Westminster, cap. XI, art. I',
        quote:
          'Os que Deus chama eficazmente, também livremente justifica. Esta justificação não consiste em Deus infundir neles a justiça, mas em perdoar os seus pecados e em considerar e aceitar as suas pessoas como justas.',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s60',
        ref: 'Catecismo de Heidelberg, pergunta 60 (Domingo 23)',
        quote:
          'Somente por verdadeira fé em Jesus Cristo. Mesmo que minha consciência me acuse de ter pecado gravemente contra todos os mandamentos de Deus, e de não ter guardado nenhum deles, e de ser ainda inclinado a todo mal, todavia Deus me dá, sem nenhum mérito meu, por pura graça, a perfeita satisfação, a justiça e a santidade de Cristo.',
      },
      {
        docId: 'tetrapolitana',
        sectionId: 'tetrapolitana-s4',
        ref: 'Confissão Tetrapolitana, cap. III',
        quote:
          'nossos pregadores ensinaram que toda esta justificação deve ser atribuída ao beneplácito de Deus e ao mérito de Cristo, e ser recebida somente pela fé.',
      },
      {
        docId: 'galicana',
        sectionId: 'galicana-s20',
        ref: 'Confissão Galicana, art. 20',
        quote:
          'Nós cremos que participamos da justiça de Jesus Cristo, porque as promessas de vida que nos são dadas nEle, estão adaptadas à nossa vida e sentimos o seu efeito quando as aceitamos',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s70',
        ref: 'Catecismo Maior de Westminster, pergunta 70',
        quote:
          'Justificação é um ato da livre graça de Deus para com os pecadores, no qual Ele os perdoa, aceita e considera justas as suas pessoas diante dEle, não por qualquer coisa neles operada, nem por eles feita mas unicamente pela perfeita obediência e plena satisfação de Cristo, a eles imputadas por Deus e recebidas só pela fé.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s1',
        ref: 'Catecismo Anglicano (1662), O nome cristão e o Batismo',
        quote:
          'E agradeço de coração ao nosso Pai celestial, que ele me chamou para este estado de salvação, por Jesus Cristo nosso Salvador.',
      },
    ],
  },
  {
    id: 'eleicao',
    title: 'Eleição e predestinação',
    intro:
      'Antes da fundação do mundo, Deus escolheu em Cristo os que seriam salvos — não por mérito previsto, mas pelo seu bom propósito.',
    excerpts: [
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s3',
        ref: 'Confissão de Fé de Westminster, cap. III, art. V',
        quote:
          'Segundo o seu eterno e imutável propósito e segundo o santo conselho e beneplácito da sua vontade, Deus antes que fosse o mundo criado, escolheu em Cristo para a glória eterna os homens que são predestinados para a vida.',
      },
      {
        docId: 'dort',
        sectionId: 'dort-s1',
        ref: 'Cânones de Dort, Cabeça I, art. 10',
        quote:
          'A causa desta eleição graciosa é somente o bom propósito de Deus.',
      },
      {
        docId: 'artigos-39',
        sectionId: 'artigos-39-s17',
        ref: 'Trinta e Nove Artigos, art. XVII',
        quote:
          'A predestinação para a Vida é o eterno propósito de Deus, pelo qual (antes de lançados os fundamentos do mundo) tem constantemente decretado por seu conselho a nós oculto, livrar da maldição e condenação os que elegeu em Cristo dentre o gênero humano, e conduzi-los por Cristo à salvação eterna.',
      },
      {
        docId: 'galicana',
        sectionId: 'galicana-s12',
        ref: 'Confissão Galicana, art. 12',
        quote:
          'Nós cremos que desta corrupção e condenação geral, na qual todos os homens estão mergulhados, Deus tira os que, em seu conselho eterno e imutável, Ele elegeu pela sua bondade e misericórdia em nosso Senhor Jesus Cristo, sem considerar suas obras',
      },
      {
        docId: 'escocesa',
        sectionId: 'escocesa-s8',
        ref: 'Confissão Escocesa, cap. 8',
        quote:
          'O mesmo eterno Deus e Pai, que somente pela graça nos escolheu em seu Filho, Jesus Cristo, antes que fossem lançados os fundamentos do mundo',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s12',
        ref: 'Catecismo Maior de Westminster, pergunta 12',
        quote:
          'Os decretos de Deus são os atos sábios, livres e santos do conselho da sua vontade, pelos quais, desde toda a eternidade, Ele, para a sua própria glória, imutavelmente predestinou tudo o que acontece',
      },
    ],
  },
  {
    id: 'igreja',
    title: 'A Igreja',
    intro:
      'Uma só igreja, santa e universal: os eleitos reunidos por Cristo, sob a sua Palavra, nos sacramentos e na disciplina.',
    excerpts: [
      {
        docId: 'belga',
        sectionId: 'belga-s27',
        ref: 'Confissão Belga, art. 27',
        quote:
          'Cremos e confessamos uma só igreja católica ou universal. Ela é uma santa congregação e assembléia dos verdadeiros crentes em Cristo, que esperam toda a sua salvação de Jesus Cristo, lavados pelo sangue dEle, santificados e selados pelo Espírito Santo.',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s54',
        ref: 'Catecismo de Heidelberg, pergunta 54 (Domingo 21)',
        quote:
          'Creio que o Filho de Deus reúne, protege e conserva, dentre todo o gênero humano, sua comunidade eleita para a vida eterna.',
      },
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s25',
        ref: 'Confissão de Fé de Westminster, cap. XXV, art. I',
        quote:
          'A Igreja Católica ou Universal, que é invisível, consta do número total dos eleitos que já foram, dos que agora são e dos que ainda serão reunidos em um só corpo sob Cristo, seu cabeça.',
      },
      {
        docId: 'genebra',
        sectionId: 'genebra-s18',
        ref: 'Confissão de Genebra, art. XVIII',
        quote:
          'entendemos que a marca própria para discernir retamente a Igreja de Jesus Cristo é que Seu santo evangelho seja ali pura e fielmente pregado, proclamado, ouvido e guardado, e que Seus sacramentos sejam retamente administrados',
      },
      {
        docId: 'galicana',
        sectionId: 'galicana-s26',
        ref: 'Confissão Galicana, art. 26',
        quote:
          'Nós cremos, portanto, que ninguém deve separar-se e contentar-se consigo mesmo, mas que todos os fiéis, juntos, devem guardar e manter a unidade da Igreja, submetendo-se ao ensinamento comum e ao jugo de Jesus Cristo',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s62',
        ref: 'Catecismo Maior de Westminster, pergunta 62',
        quote:
          'A Igreja visível é uma sociedade composta de todos quantos, em todos os tempos e lugares do mundo, professam a verdadeira religião, juntamente com seus filhos.',
      },
    ],
  },
  {
    id: 'sacramentos',
    title: 'Os Sacramentos',
    intro:
      'Dois sacramentos instituídos por Cristo: o Batismo e a Santa Ceia — sinais e selos visíveis da graça do pacto.',
    excerpts: [
      {
        docId: 'belga',
        sectionId: 'belga-s33',
        ref: 'Confissão Belga, art. 33',
        quote:
          'Pois os sacramentos são visíveis sinais e selos de uma realidade interna e invisível. Através deles, Deus opera em nós, pelo poder do Espírito Santo. […] nos contentamos com o número dos sacramentos que Cristo, nosso Mestre, instituiu e que não são mais de dois: o sacramento do batismo e o da santa ceia de Jesus Cristo.',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s66',
        ref: 'Catecismo de Heidelberg, pergunta 66 (Domingo 25)',
        quote:
          'São visíveis e santos sinais e selos. Deus os instituiu para nos fazer compreender melhor e para garantir a promessa do Evangelho, pelo uso deles.',
      },
      {
        docId: 'artigos-39',
        sectionId: 'artigos-39-s25',
        ref: 'Trinta e Nove Artigos, art. XXV',
        quote:
          'Os Sacramentos instituídos por Cristo não são unicamente designações ou indícios da profissão dos cristãos, mas antes testemunhos certos e firmes, e sinais eficazes da graça e da boa vontade de Deus para conosco, pelos quais ele opera invisivelmente em nós. São dois os Sacramentos instituídos por Cristo nosso Senhor no Evangelho, isto é, o Batismo e a Ceia do Senhor.',
      },
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s27',
        ref: 'Confissão de Fé de Westminster, cap. XXVII, art. I',
        quote:
          'Os sacramentos são santos sinais e selos do pacto da graça, imediatamente instituídos por Deus para representar Cristo e os seus benefícios e confirmar o nosso interesse nele.',
      },
      {
        docId: 'tetrapolitana',
        sectionId: 'tetrapolitana-s17',
        ref: 'Confissão Tetrapolitana, cap. XVI',
        quote:
          'Por esta razão, ele também lhes deu símbolos sagrados, os quais chamamos de sacramentos. Entre estes, o Batismo e a Ceia do Senhor são os principais.',
      },
      {
        docId: 'galicana',
        sectionId: 'galicana-s34',
        ref: 'Confissão Galicana, art. 34',
        quote:
          'Nós cremos que os Sacramentos foram acrescentados à Palavra para nos confirmar mais amplamente, a fim de nos servir de garantia e de prova da graça de Deus, de sorte que por causa de nossa fraqueza e ignorância, eles possam aliviar-nos e ajudar a nossa fé.',
      },
      {
        docId: 'guanabara',
        sectionId: 'guanabara-s10',
        ref: 'Confissão da Guanabara, art. IX',
        quote:
          'Cremos que o batismo é sacramento de penitência, e como uma entrada na igreja de Deus, para sermos incorporados em Jesus Cristo. Representa-nos a remissão de nossos pecados passados e futuros, a qual é adquirida plenamente, só pela morte de nosso Senhor Jesus.',
      },
      {
        docId: 'breve-catecismo',
        sectionId: 'breve-catecismo-s92',
        ref: 'Breve Catecismo de Westminster, pergunta 92',
        quote:
          'Um sacramento é uma santa ordenança, instituída por Cristo, na qual, por sinais sensíveis, Cristo e as bênçãos do novo pacto são representadas, seladas e aplicadas aos crentes.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s6',
        ref: 'Catecismo Anglicano (1662), Os Sacramentos — o Batismo',
        quote:
          'Quero dizer um sinal externo e visível de uma graça espiritual e interna dada a nós, ordenada pelo próprio Cristo, como um meio pelo qual recebemos a mesma, e uma promessa para nos assegurar disso.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s7',
        ref: 'Catecismo Anglicano (1662), Os Sacramentos — o Batismo',
        quote:
          'Água: onde a pessoa é batizada, Em Nome do Pai e do Filho e do Espírito Santo.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s8',
        ref: 'Catecismo Anglicano (1662), Os Sacramentos — a Ceia do Senhor',
        quote:
          'O Corpo e o Sangue de Cristo, que são verdadeiramente tomados e recebidos pelos fiéis na Ceia do Senhor.',
      },
    ],
  },
  {
    id: 'oracao',
    title: 'A oração',
    intro:
      'A oração é a parte principal da gratidão: o crente apresenta os seus desejos a Deus, em nome de Cristo, com confissão e ação de graças.',
    excerpts: [
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s116',
        ref: 'Catecismo de Heidelberg, pergunta 116 (Domingo 45)',
        quote:
          'Porque a oração é a parte principal da gratidão, que Deus requer de nós. Além disto, Deus quer conceder sua graça e seu Espírito Santo somente aos que continuamente Lhe pedem e agradecem, de todo o coração.',
      },
      {
        docId: 'breve-catecismo',
        sectionId: 'breve-catecismo-s98',
        ref: 'Breve Catecismo de Westminster, pergunta 98',
        quote:
          'A Oração é um santo oferecimento dos nossos desejos a Deus, por coisas conformes com a sua vontade, em nome de Cristo, com a confissão dos nossos pecados, e um agradecido reconhecimento das suas misericórdias.',
      },
      {
        docId: 'genebra',
        sectionId: 'genebra-s12',
        ref: 'Confissão de Genebra, art. XII',
        quote:
          'também confessamos que devemos invocá-Lo em todas as nossas necessidades em nome de Jesus Cristo, que é o nosso Mediador e Advogado, por quem temos acesso a Ele.',
      },
      {
        docId: 'galicana',
        sectionId: 'galicana-s19',
        ref: 'Confissão Galicana, art. 19',
        quote:
          'Nós cremos que é por esse meio que temos a liberdade e o privilégio de invocar a Deus, com plena confiança, e que Ele se mostrará como nosso Pai.',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s178',
        ref: 'Catecismo Maior de Westminster, pergunta 178',
        quote:
          'Oração é um oferecimento de nossos desejos a Deus, em nome de Cristo e com o auxílio de seu Espírito, e com a confissão de nossos pecados e um grato reconhecimento de suas misericórdias.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s5',
        ref: 'Catecismo Anglicano (1662), A Oração do Senhor (Pai Nosso)',
        quote:
          'Desejo que meu Senhor Deus, nosso Pai celestial, que é o doador de toda a bondade, envie sua graça a mim e a todas as pessoas, para que possamos adorá-lo, servi-lo e obedecê-lo, como devemos fazer.',
      },
    ],
  },
  {
    id: 'lei-de-deus',
    title: 'A Lei de Deus',
    intro:
      'A lei moral, dada a Adão e resumida nos Dez Mandamentos, continua a ser a regra da obediência do crente.',
    excerpts: [
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s19',
        ref: 'Confissão de Fé de Westminster, cap. XIX, art. I',
        quote:
          'Deus deu a Adão uma lei como um pacto de obras. Por este pacto Deus o obrigou, bem como toda sua posteridade, a uma obediência pessoal, inteira, exata e perpétua.',
      },
      {
        docId: 'breve-catecismo',
        sectionId: 'breve-catecismo-s40',
        ref: 'Breve Catecismo de Westminster, pergunta 40',
        quote:
          'A regra que Deus revelou primeiramente ao homem para sua obediência foi a lei moral.',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s92',
        ref: 'Catecismo de Heidelberg, pergunta 92 (Domingo 34)',
        quote:
          'Deus falou todas estas palavras: "Eu sou o SENHOR teu Deus, que te tirei da terra do Egito, da casa da servidão."',
      },
      {
        docId: 'genebra',
        sectionId: 'genebra-s3',
        ref: 'Confissão de Genebra, art. III',
        quote:
          'confessamos que toda a nossa vida deve ser regulada pelos mandamentos de Sua santa lei, na qual está contida toda a perfeição da justiça, e que não devemos ter outra regra de vida boa e justa, nem inventar outras boas obras para Lhe agradar, senão aquelas que estão contidas no que se segue',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s91',
        ref: 'Catecismo Maior de Westminster, pergunta 91',
        quote:
          'O dever que Deus requer do homem é obediência à sua vontade revelada.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s4',
        ref: 'Catecismo Anglicano (1662), O dever para com Deus e para com o próximo',
        quote:
          'Meu dever para com Deus é acreditar nele, temê-lo e amá-lo, com todo o meu coração, com toda a minha mente, com toda a minha alma e com todas as minhas forças.',
      },
    ],
  },
  {
    id: 'ultimas-coisas',
    title: 'Últimas coisas: a volta de Cristo e o juízo',
    intro:
      'Cristo ressurgiu e subiu ao céu, e voltará corporal e visivelmente para julgar os vivos e os mortos.',
    excerpts: [
      {
        docId: 'belga',
        sectionId: 'belga-s37',
        ref: 'Confissão Belga, art. 37',
        quote:
          'Finalmente, cremos conforme a palavra de Deus que, quando chegar o momento determinado pelo Senhor — o qual todas as criaturas desconhecem, e o número dos eleitos estiver completo, nosso Senhor Jesus Cristo virá do céu, corporal e visivelmente, assim como subiu ao céu (Atos 1:11), com grande glória e majestade. Ele se manifestará Juiz sobre vivos e mortos.',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s52',
        ref: 'Catecismo de Heidelberg, pergunta 52 (Domingo 19)',
        quote:
          'Que, em toda miséria e perseguição, espero, de cabeça erguida, o Juiz que vem do céu, a saber: o Cristo que antes se apresentou em meu lugar ao tribunal de Deus e tirou de mim toda a maldição. Ele lançará, na condenação eterna, todos os seus e meus inimigos.',
      },
      {
        docId: 'artigos-39',
        sectionId: 'artigos-39-s4',
        ref: 'Trinta e Nove Artigos, art. IV',
        quote:
          'Cristo verdadeiramente ressurgiu dos mortos e tomou de novo o seu corpo, com carne, ossos e tudo o mais pertencente à perfeição da natureza humana; com o que subiu ao Céu, e lá está assentado, até que volte a julgar todos os homens, no último dia.',
      },
      {
        docId: 'comp-apostolico',
        sectionId: 'comp-apostolico-s1',
        ref: 'Credo Apostólico',
        quote:
          'ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai Todo-Poderoso; donde há de vir a julgar os vivos e os mortos.',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s87',
        ref: 'Catecismo Maior de Westminster, pergunta 87',
        quote:
          'Devemos crer que no último dia haverá uma ressurreição geral dos mortos, dos justos e dos injustos; então os que se acharem vivos serão mudados em um momento, e os mesmos corpos dos mortos, que têm jazido na sepultura, estando então novamente unidos às suas almas para sempre, serão ressuscitados pelo poder de Cristo.',
      },
      {
        docId: 'breve-catecismo',
        sectionId: 'breve-catecismo-s38',
        ref: 'Breve Catecismo de Westminster, pergunta 38',
        quote:
          'Na ressurreição, os fieis, sendo ressuscitados em glória, serão publicamente reconhecidos e absolvidos no dia de juízo, e tornados perfeitamente felizes no pleno gozo de Deus por toda a eternidade.',
      },
    ],
  },
  {
    id: 'criacao-providencia',
    title: 'A Criação e a Providência',
    intro:
      'Deus criou todas as coisas do nada e continua a sustentá-las e governá-las pela sua providência — nada acontece por acaso.',
    excerpts: [
      {
        docId: 'belga',
        sectionId: 'belga-s12',
        ref: 'Confissão Belga, art. 12',
        quote:
          'Cremos que o Pai, por seu Verbo - quer dizer: por seu Filho -, criou, do nada, o céu, a terra e todas as criaturas, quando bem Lhe aprouve.',
      },
      {
        docId: 'galicana',
        sectionId: 'galicana-s8',
        ref: 'Confissão Galicana, art. 8',
        quote:
          'Nós cremos não somente que Deus criou todas as coisas, mas que ele as governa e as conduz, dispondo tudo o que acontece no mundo e dirigindo tudo segundo sua vontade.',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s27',
        ref: 'Catecismo de Heidelberg, pergunta 27 (Domingo 10)',
        quote:
          'É a força Todo-Poderoso e presente, com que Deus, pela sua mão, sustenta e governa o céu, a terra e todas as criaturas.',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s15',
        ref: 'Catecismo Maior de Westminster, pergunta 15',
        quote:
          'A obra da criação é aquela pela qual Deus, pela palavra do seu poder, fez do nada o mundo, e tudo quanto nele há, para si no espaço de seis dias, e tudo muito bom.',
      },
      {
        docId: 'breve-catecismo',
        sectionId: 'breve-catecismo-s11',
        ref: 'Breve Catecismo de Westminster, pergunta 11',
        quote:
          'As obras da providência de Deus são a sua maneira muito santa, sábia e poderosa de preservar e governar todas as suas criaturas, e todas as ações delas.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s2',
        ref: 'Catecismo Anglicano (1662), Os Artigos da Crença',
        quote:
          'EU ACREDITO em Deus Pai Todo-Poderoso, Criador do céu e da terra.',
      },
    ],
  },
  {
    id: 'pecado-queda',
    title: 'O pecado e a queda do homem',
    intro:
      'O homem foi criado bom, mas caiu pela desobediência de Adão; a sua natureza ficou corrompida e toda a sua descendência, sujeita ao pecado e à morte.',
    excerpts: [
      {
        docId: 'genebra',
        sectionId: 'genebra-s4',
        ref: 'Confissão de Genebra, art. IV',
        quote:
          'Reconhecemos que o homem em seu estado natural é inteiramente cego, nas trevas do entendimento, e cheio de corrupção e perversidade de coração, a tal ponto que por si mesmo não tem nenhum poder para ser capaz de compreender o verdadeiro conhecimento de Deus',
      },
      {
        docId: 'galicana',
        sectionId: 'galicana-s10',
        ref: 'Confissão Galicana, art. 10',
        quote:
          'Nós cremos que toda a descendência de Adão está infectada pelo contágio do pecado original, o qual é um mal hereditário e não somente uma imitação, como ensinam os pelagianos, os quais têm seus erros por nós reprovados.',
      },
      {
        docId: 'escocesa',
        sectionId: 'escocesa-s3',
        ref: 'Confissão Escocesa, cap. 3',
        quote:
          'Por essa transgressão, geralmente conhecida como pecado original, a imagem de Deus foi totalmente deformada no homem, e ele e seus filhos se tornaram, por natureza, inimigos de Deus, escravos de Satanás e servos do pecado',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s7',
        ref: 'Catecismo de Heidelberg, pergunta 7 (Domingo 3)',
        quote:
          'Da queda e desobediência de nossos primeiros pais, Adão e Eva, no paraíso. Ali, nossa natureza tornou-se tão envenenada, que todos nós somos concebidos e nascidos em pecado.',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s24',
        ref: 'Catecismo Maior de Westminster, pergunta 24',
        quote:
          'Pecado é qualquer falta de conformidade com a lei de Deus, ou a transgressão de qualquer lei por Ele dada como regra, à criatura racional.',
      },
      {
        docId: 'dort',
        sectionId: 'dort-s3',
        ref: 'Cânones de Dort, Cabeça III e IV, art. 1',
        quote:
          'Mas, desviando-se de Deus sob instigação do diabo e pela sua própria livre vontade, ele se privou destes dons excelentes. Em lugar disso trouxe sobre si cegueira, trevas terríveis, leviano e perverso juízo em seu entendimento; malícia, rebeldia e dureza em sua vontade e seu coração; também impureza em todos os seus afetos.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s7',
        ref: 'Catecismo Anglicano (1662), Os Sacramentos — o Batismo',
        quote:
          'Uma morte para o pecado e um novo nascimento para a justiça: por sermos, por natureza, nascidos no pecado e filhos da ira, somos feitos filhos da graça.',
      },
    ],
  },
  {
    id: 'fe-arrependimento',
    title: 'A fé salvadora e o arrependimento',
    intro:
      'A fé é dom de Deus, operado pelo Espírito Santo por meio da Palavra: o crente recebe a Cristo e, arrependido, volta-se para Deus.',
    excerpts: [
      {
        docId: 'genebra',
        sectionId: 'genebra-s11',
        ref: 'Confissão de Genebra, art. XI',
        quote:
          'Confessamos que a entrada que temos para tão grandes tesouros e para tão grandes riquezas da bondade de Deus, que nos é prodigalizada, é pela fé; pois, com firme confiança e certeza de coração, cremos nas promessas do evangelho e recebemos a Jesus Cristo como Ele nos é oferecido pelo Pai e nos é descrito pela Palavra de Deus.',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s21',
        ref: 'Catecismo de Heidelberg, pergunta 21 (Domingo 7)',
        quote:
          'A verdadeira fé é o conhecimento e a certeza de que é verdade tudo o que Deus nos revelou em sua Palavra. É também a plena confiança de que Deus concedeu, por pura graça, não só a outros, mas também a mim, a remissão dos pecados, a justiça eterna e a salvação, somente pelos méritos de Cristo.',
      },
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s14',
        ref: 'Confissão de Fé de Westminster, cap. XIV, art. I',
        quote:
          'A graça da fé, pela qual os eleitos são habilitados a crer para a salvação das suas almas, é a obra que o Espírito de Cristo faz nos corações deles, e é ordinariamente operada pelo ministério da palavra',
      },
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s15',
        ref: 'Confissão de Fé de Westminster, cap. XV, art. II',
        quote:
          'Movido pelo reconhecimento e sentimento, não só do perigo, mas também da impureza e odiosidade do pecado como contrários à santa natureza e justa lei de Deus; apreendendo a misericórdia divina manifestada em Cristo aos que são penitentes, o pecador pelo arrependimento, de tal maneira sente e aborrece os seus pecados, que, deixando-os, se volta para Deus, tencionando e procurando andar com ele em todos os caminhos dos seus mandamentos.',
      },
      {
        docId: 'breve-catecismo',
        sectionId: 'breve-catecismo-s86',
        ref: 'Breve Catecismo de Westminster, pergunta 86',
        quote:
          'Fé em Jesus Cristo é uma graça salvadora, pela qual o recebemos e confiamos só nEle para a salvação, como Ele nos é oferecido.',
      },
      {
        docId: 'catecismo-anglicano-1662',
        sectionId: 'catecismo-anglicano-1662-s1',
        ref: 'Catecismo Anglicano (1662), O nome cristão e o Batismo',
        quote:
          'Em segundo lugar, que devo acreditar em todos os artigos da fé cristã.',
      },
    ],
  },
  {
    id: 'perseveranca',
    title: 'A perseverança dos santos e a certeza da salvação',
    intro:
      'Os que Deus chamou eficazmente são guardados por Ele até ao fim: não podem cair total e finalmente do estado da graça.',
    excerpts: [
      {
        docId: 'dort',
        sectionId: 'dort-s4',
        ref: 'Cânones de Dort, Cabeça V, art. 1',
        quote:
          'Aqueles que, de acordo com o seu propósito, Deus chama à comunhão do seu Filho, nosso Senhor Jesus Cristo, e regenera pelo seu Santo Espírito, Ele certamente os livra do domínio e da escravidão do pecado.',
      },
      {
        docId: 'westminster-cfw',
        sectionId: 'westminster-cfw-s17',
        ref: 'Confissão de Fé de Westminster, cap. XVII, art. I',
        quote:
          'Os que Deus aceitou em seu Bem-amado, os que ele chamou eficazmente e santificou pelo seu Espírito, não podem decair do estado da graça, nem total, nem finalmente; mas, com toda a certeza hão de perseverar nesse estado até o fim e serão eternamente salvos.',
      },
      {
        docId: 'catecismo-maior',
        sectionId: 'catecismo-maior-s79',
        ref: 'Catecismo Maior de Westminster, pergunta 79',
        quote:
          'Os crentes verdadeiros, em razão do amor imutável de Deus e do seu decreto e pacto de lhes dar a perseverança, da união inseparável entre eles e Cristo, da contínua intercessão de Cristo por eles e do Espírito e semente de Deus permanecendo neles, nunca poderão total e finalmente cair do estado de graça, mas são conservados pelo poder de Deus, mediante a fé para a salvação.',
      },
      {
        docId: 'breve-catecismo',
        sectionId: 'breve-catecismo-s36',
        ref: 'Breve Catecismo de Westminster, pergunta 36',
        quote:
          'As bênçãos que nesta vida acompanham a justificação, adoção e santificação, ou delas procedem, são: certeza do amor de Deus, paz de consciência, gozo no Espírito Santo, aumento de graça, e perseverança nela até ao fim.',
      },
      {
        docId: 'heidelberg',
        sectionId: 'heidelberg-s1',
        ref: 'Catecismo de Heidelberg, pergunta 1 (Domingo 1)',
        quote:
          'Com seu precioso sangue Ele pagou por todos os meus pecados e me libertou de todo o domínio do diabo. Agora Ele me protege de tal maneira que, sem a vontade do meu Pai do céu, não perderei nem um fio de cabelo.',
      },
    ],
  },

];
