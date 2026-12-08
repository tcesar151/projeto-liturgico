// Fase 4 — Harmonia Temática das Confissões Reformadas.
//
// Estrutura inspirada na "Harmonia das Confissões Reformadas"
// (Beeke & Ferguson), que harmoniza Belga, Heidelberg, Segunda Helvética,
// Escocesa, Trinta e Nove Artigos, Westminster e Cânones de Dort por
// assunto. ATENÇÃO: o livro é uma obra moderna protegida (© 2006 Editora
// Cultura Cristã, original © 1999) e NÃO foi transcrito aqui — nem os seus
// comentários nem a sua introdução. Os trechos abaixo são citações curtas
// dos textos confessionais antigos (séculos XVI–XVII) extraídos dos PDFs
// enviados pelo Tiago (Compêndio Confessional e 39 Artigos), com a fonte
// identificada em cada trecho. Cada trecho tem docId/sectionId para abrir
// o texto integral offline em Mais › Afirmações de Fé & Credos.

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
    ],
  },
];
