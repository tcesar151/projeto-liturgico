// Pequeno Catecismo Reformado — Planner Escritura e Vida 2027
// (Tiago Cesar), p. 225–235. Fase 5.
// ATENÇÃO: este catecismo NÃO é um documento oficial de nenhuma
// denominação ou comunhão eclesiástica (ver NOTA_EXPLICATIVA, texto
// integral do Planner). Não apresentá-lo como documento oficial.

export interface PerguntaCatecismo {
  numero: number;
  pergunta: string;
  resposta: string;
  referencias: string;
}

export interface ParteCatecismo {
  titulo: string;
  perguntas: PerguntaCatecismo[];
}

export const CATECISMO_TITULO = "Pequeno Catecismo Reformado";
export const CATECISMO_SUBTITULO = "Um resumo da fé cristã para instrução, devoção e testemunho";

export const CATECISMO_NOTA_EXPLICATIVA: string[] = [
  "O Pequeno Catecismo Reformado não é um documento oficial de nenhuma denominação ou comunhão eclesiástica. É um recurso de instrução e devoção destinado a recordar as doutrinas fundamentais da fé cristã à luz das Sagradas Escrituras e do testemunho histórico da Igreja, especialmente dos credos Apostólico, Niceno-Constantinopolitano e Atanasiano e das confissões históricas da tradição reformada.",
  "Organizado em quatro partes, Criação, Queda, Redenção e Consumação, este catecismo procura apresentar a fé cristã como a verdade em que devemos crer, a graça que nos sustenta, a vida que somos chamados a viver e a esperança que orienta nossa missão no mundo.",
  "As respostas foram redigidas em linguagem acessível, reverente e pastoral. As referências bíblicas aparecem imediatamente após cada resposta, para facilitar a leitura e o aprofundamento. As referências bibliográficas encontram-se ao final, em seção própria. Este material não substitui as Escrituras, a instrução da Igreja ou os catecismos e as confissões oficiais de cada tradição reformada.",
];

export const PEQUENO_CATECISMO: ParteCatecismo[] = [
  {
    titulo: "Criação",
    perguntas: [
    {
      numero: 1,
      pergunta: "Qual é o nosso principal propósito na vida e na morte?",
      resposta: "Nosso principal propósito é glorificar a Deus e alegrar-nos nele para sempre. Fomos criados para conhecê-lo, amá-lo, adorá-lo e servi-lo, recebendo com gratidão seus dons e dedicando-lhe tudo o que somos e fazemos.",
      referencias: "Salmo 73.25-26; Romanos 11.36; 1 Coríntios 10.31.",
    },
    {
      numero: 2,
      pergunta: "Como podemos conhecer a Deus e reconhecer sua vontade?",
      resposta: "Conhecemos a Deus pelas obras da criação e pela providência, que manifestam seu poder e sua sabedoria. Contudo, é por sua Palavra escrita, as Sagradas Escrituras, que ele se revelou de maneira mais completa e nos ensinou o caminho da salvação em Jesus Cristo. A Bíblia é a única regra infalível de fé e prática, pela qual examinamos nossas crenças, julgamos nossas condutas e aprendemos a viver segundo a vontade de Deus. Cremos em um só Deus, que subsiste eternamente em três pessoas distintas: o Pai, o Filho e o Espírito Santo, iguais em divindade, glória e majestade.",
      referencias: "Salmo 19.1-4; Romanos 1.19-20; 2 Timóteo 3.16-17; 2 Pedro 1.19-21; Mateus 28.19.",
    },
    {
      numero: 3,
      pergunta: "Como Deus criou e sustenta todas as coisas?",
      resposta: "Deus criou todas as coisas do nada, pela sua Palavra poderosa, e continua sustentando e governando sua criação segundo sua sábia providência. Nada escapa ao seu conhecimento ou ao seu governo. Por isso, entregamos a ele nossas preocupações e ansiedades, confiando naquele que cuida de sua criação e conhece nossas necessidades. Essa confiança não nos dispensa de nossas responsabilidades, mas nos fortalece para cumpri-las com fidelidade.",
      referencias: "Gênesis 1.1; Salmo 24.1; Mateus 6.25-34; Colossenses 1.16-17; 1 Pedro 5.7.",
    },
    {
      numero: 4,
      pergunta: "O que significa ser criado à imagem de Deus?",
      resposta: "Significa que fomos criados para refletir, de maneira dependente e limitada, o caráter de nosso Criador, vivendo em comunhão com ele, amando o próximo e exercendo fielmente nossas responsabilidades. Toda pessoa é criatura de Deus e deve ser tratada com respeito e justiça. Na Igreja, somos chamados a reconhecer, desenvolver e exercer nossos dons e talentos para a edificação do corpo de Cristo e o serviço ao próximo, cada um segundo a graça que recebeu.",
      referencias: "Gênesis 1.26-28; Romanos 12.3-8; 1 Coríntios 12.4-27; 1 Pedro 4.10-11.",
    },
    {
      numero: 5,
      pergunta: "Para que Deus reúne um povo para si?",
      resposta: "Deus reúne um povo para adorá-lo, desfrutar de sua graça, crescer em santidade e tornar conhecidas suas obras entre as nações. A Igreja pode ser considerada visível, enquanto comunidade daqueles que professam a fé cristã e seus filhos, e invisível, enquanto totalidade dos verdadeiros eleitos, conhecidos perfeitamente por Deus. A verdadeira Igreja é reconhecida pela fiel pregação da Palavra de Deus, pela correta administração dos sacramentos instituídos por Cristo e pelo exercício bíblico da disciplina eclesiástica. Reunida por Deus, ela é também enviada ao mundo para proclamar o evangelho, fazer discípulos e testemunhar o Reino de Cristo.",
      referencias: "Mateus 28.18-20; Atos 2.42-47; Efésios 2.19-22; 1 Pedro 2.9-12; Efésios 5.23-27.",
    }
    ],
  },
  {
    titulo: "Queda",
    perguntas: [
    {
      numero: 6,
      pergunta: "O que é o pecado?",
      resposta: "Pecado é toda falta de conformidade com a santa vontade de Deus ou transgressão de sua lei. Pecamos em pensamentos, desejos, palavras e ações, tanto quando quebramos os santos mandamentos do Senhor como quando negligenciamos nossos deveres diante dele e do próximo. Pecamos quando deixamos de amar a Deus acima de todas as coisas e de amar nosso próximo como a nós mesmos.",
      referencias: "Êxodo 20.1-17; Mateus 22.37-40; Romanos 3.23; 1 João 3.4; Tiago 4.17.",
    },
    {
      numero: 7,
      pergunta: "Como o pecado entrou no mundo e quais são suas consequências?",
      resposta: "Por meio da desobediência de Adão, o pecado entrou no mundo e trouxe culpa, corrupção, sofrimento e morte. Toda a humanidade, caída em Adão, encontra-se sujeita à morte física, à morte espiritual e à condenação eterna, à parte da graça salvadora de Deus. A morte física consiste na separação entre corpo e alma; a morte espiritual, na condição de alienação de Deus e corrupção de nossa natureza, que nos incapacita de voltar a ele por nossas próprias forças; e a morte eterna, na justa condenação e separação definitiva da comunhão favorável de Deus. Por isso, necessitamos inteiramente da redenção que somente Cristo pode realizar.",
      referencias: "Gênesis 2.16-17; Gênesis 3; Romanos 5.12-19; Efésios 2.1-3; Apocalipse 20.14-15.",
    },
    {
      numero: 8,
      pergunta: "Podemos conquistar a salvação por nossas obras?",
      resposta: "Não. Nenhuma obra humana pode merecer o perdão ou reconciliar-nos com Deus. Somos salvos unicamente pela graça, mediante a fé em Jesus Cristo, e não por nossos méritos. As boas obras são fruto da salvação, não o preço pelo qual a compramos. É o Espírito Santo quem nos renova e nos concede capacidade para praticá-las, de modo que até nossa obediência é fruto da graça divina.",
      referencias: "Efésios 2.8-10; Romanos 3.28; Filipenses 2.12-13; Tito 3.4-7.",
    },
    {
      numero: 9,
      pergunta: "Como devemos enfrentar a tentação e o pecado?",
      resposta: "Devemos reconhecer nossa fraqueza e os inimigos que combatem nossa vida espiritual: o mundo em sua oposição a Deus, a carne com seus desejos pecaminosos e o diabo, que procura enganar e afastar-nos da verdade. Por isso, devemos vigiar e orar, resistir à tentação, confessar nossos pecados e buscar continuamente os meios de graça que Deus nos concedeu: a Palavra, os sacramentos, a oração e a comunhão da Igreja. Não devemos esconder nossas faltas nem desesperar por causa delas. Arrependidos, voltamo-nos para Cristo, que perdoa os seus e os conduz em novidade de vida.",
      referencias: "Mateus 26.41; Romanos 7.21-25; Efésios 2.1-3; Efésios 6.10-18; 1 João 1.8-9.",
    },
    {
      numero: 10,
      pergunta: "Qual é a função da lei de Deus na vida cristã?",
      resposta: "A lei revela a santidade de Deus, expõe nosso pecado e ensina como devemos viver em gratidão pela graça recebida. Ela nos chama a amar a Deus e ao próximo, rejeitando a mentira, a injustiça, a exploração, a imoralidade, a ganância e toda prática contrária à vontade do Senhor. Não somos justificados pela lei, mas, pela graça, somos conduzidos a obedecer-lhe como filhos amados, reconhecendo que os mandamentos de Deus são bons e que sua vontade é santa.",
      referencias: "Salmo 19.7-11; Mateus 5.17-20; Romanos 3.20; Romanos 13.8-10.",
    }
    ],
  },
  {
    titulo: "Redenção",
    perguntas: [
    {
      numero: 11,
      pergunta: "Quem é Jesus Cristo e como exerce sua obra de Mediador?",
      resposta: "Jesus Cristo é o Filho eterno de Deus, verdadeiro Deus e verdadeiro homem, uma só pessoa em duas naturezas, divina e humana. Como nosso Mediador, ele nos revela perfeitamente a vontade do Pai, oferece a si mesmo em sacrifício pelos nossos pecados e reina sobre nós como Senhor, governando-nos por sua Palavra e defendendo seu povo até a consumação de todas as coisas. Concebido pelo Espírito Santo e nascido da virgem Maria, viveu sem pecado, morreu por nossos pecados, ressuscitou corporalmente e subiu aos céus. Somente ele é o Mediador entre Deus e os seres humanos.",
      referencias: "Deuteronômio 18.15; Salmo 110.1-4; João 1.1-14; Hebreus 1.1-4; Hebreus 7.23-28.",
    },
    {
      numero: 12,
      pergunta: "Como Cristo nos salva por sua morte e ressurreição?",
      resposta: "Cristo morreu em nosso lugar, suportando a justa condenação que nossos pecados mereciam. Seu sacrifício foi único, perfeito e suficiente, não necessitando de repetição nem de complemento. Ele obedeceu perfeitamente à lei de Deus em nossa natureza humana e ofereceu a vida que não poderíamos oferecer por nós mesmos. Era necessário que fosse verdadeiro homem para obedecer em nosso lugar e sofrer a morte por nós; e verdadeiro Deus para que sua obra tivesse poder suficiente para nos salvar, sustentar o peso do juízo divino e vencer a morte. Ressuscitado em glória, ele confirmou sua vitória, assegurou nossa justificação e nos concedeu a esperança da vida eterna.",
      referencias: "Isaías 53.4-6; João 1.14; Romanos 4.25; Romanos 5.18-19; Hebreus 2.14-17; Hebreus 10.10-14.",
    },
    {
      numero: 13,
      pergunta: "Como recebemos os benefícios da redenção?",
      resposta: "Recebemos os benefícios da redenção unicamente pela graça, mediante a fé em Jesus Cristo. Somos justificados diante de Deus pela justiça de Cristo, e não pela nossa. O Espírito Santo nos une a Cristo, aplica-nos os benefícios de sua obra e nos transforma para uma vida de santidade. Deus fortalece nossa fé ordinariamente por meio da Palavra, dos sacramentos e da oração. Entre esses meios, a Palavra ocupa lugar fundamental, pois por ela Deus revela Cristo, chama-nos à fé, corrige-nos e nos ensina a viver segundo sua vontade. A graça que nos perdoa também nos conduz às boas obras.",
      referencias: "Romanos 5.1-2; Romanos 10.17; Efésios 2.8-10; 2 Timóteo 3.16-17; Atos 2.42.",
    },
    {
      numero: 14,
      pergunta: "O que é a verdadeira fé cristã?",
      resposta: "A verdadeira fé é confiar em Jesus Cristo, receber as promessas de Deus e descansar nele para o perdão e a vida eterna. Ela é operada pelo Espírito Santo por meio da Palavra e se evidencia em uma vida devota a Deus, na qual Cristo ocupa o centro de nossos afetos, pensamentos, decisões e ações. A fé não significa perfeição sem lutas, mas confiança perseverante em Cristo, acompanhada de arrependimento, amor, obediência e desejo crescente de agradar ao Senhor. Nossa segurança repousa na fidelidade de Cristo, que sustenta os seus.",
      referencias: "João 6.37-40; Romanos 10.17; Gálatas 2.20; Hebreus 10.23; 1 João 5.11-13.",
    },
    {
      numero: 15,
      pergunta: "Quem é o Espírito Santo e o que ele realiza em nós?",
      resposta: "O Espírito Santo é a terceira pessoa da Santíssima Trindade, verdadeiro Deus, que procede eternamente do Pai e do Filho. Ele nos regenera, concede fé, habita em nós e nos santifica. Convence-nos do pecado, da justiça e do juízo, ilumina as Escrituras, consola os aflitos e molda nosso caráter e nossa consciência à imagem de Cristo. Por meio da Palavra, dos sacramentos, da oração e da comunhão da Igreja, ele fortalece nossa fé, mortifica o pecado e produz em nós os frutos da nova vida. Assim, capacita-nos a servir ao Senhor, edificar a Igreja e testemunhar fielmente o evangelho.",
      referencias: "João 14.16-17,26; João 15.26; João 16.8-14; Romanos 8.13-16; Gálatas 5.22-23; 2 Coríntios 3.18.",
    },
    {
      numero: 16,
      pergunta: "O que é a Igreja e qual é a sua missão?",
      resposta: "A Igreja é o povo da aliança, reunido por Deus em Cristo, formado pela Palavra e vivificado pelo Espírito Santo. Ela é um só corpo, composto de diferentes membros, dons e vocações que se complementam para a edificação mútua e o serviço cristão. Nenhum membro deve considerar-se autossuficiente, pois todos dependem da graça de Deus e da contribuição dos demais. Na Igreja adoramos o Senhor, recebemos o ensino apostólico, participamos dos sacramentos, cuidamos uns dos outros e crescemos na fé. Como comunidade enviada por Cristo, proclamamos o evangelho, fazemos discípulos de todas as nações, praticamos a misericórdia e trabalhamos, por meios fiéis às Escrituras, para a proclamação e o estabelecimento do Reino de Cristo, até que ele venha em glória.",
      referencias: "Mateus 28.18-20; Atos 2.42-47; 1 Coríntios 12.12-27; Efésios 4.11-16; Apocalipse 11.15.",
    },
    {
      numero: 17,
      pergunta: "O que são o Batismo e a Ceia do Senhor?",
      resposta: "O Batismo e a Ceia do Senhor são os dois sacramentos instituídos por Jesus Cristo, sinais e selos da aliança da graça e meios pelos quais a graça de Deus é apontada e selada pelo Espírito Santo nos corações dos fiéis. Não são sinais vazios, mas ordenanças santas pelas quais Deus confirma suas promessas, fortalece a fé e manifesta a comunhão de seu povo com Cristo. No Batismo, somos assinalados com o sinal da aliança, em nome do Pai, do Filho e do Espírito Santo. Ele significa e sela a purificação dos pecados, a união com Cristo e a incorporação visível à comunidade da aliança. Os filhos dos fiéis também pertencem à comunidade da aliança; sendo pecadores que necessitam da graça e do perdão de Deus, devem receber o sinal do Batismo, conforme a ordenança divina. O Batismo não dispensa a fé, o arrependimento e a instrução cristã, mas chama o batizado a crescer na graça e na obediência. Na Ceia do Senhor, proclamamos a morte de Cristo e participamos verdadeiramente da comunhão de seu corpo e sangue. Cristo nos alimenta espiritualmente, não de maneira corporal ou local nos elementos, mas pela obra do Espírito Santo e mediante a fé. O pão e o cálice são sinais santos pelos quais o Senhor confirma suas promessas, nutre seu povo e fortalece a unidade da Igreja. A eficácia dos sacramentos não depende da piedade de quem os administra nem da dignidade de quem os recebe, mas da instituição de Cristo e do poder do Espírito Santo. Seus benefícios são recebidos pela fé, segundo a graça de Deus, e não por uma virtude automática dos elementos. Por isso, devemos recebê-los com reverência, fé, arrependimento e gratidão, discernindo o corpo do Senhor e vivendo em comunhão com sua Igreja.",
      referencias: "Gênesis 17.7-12; Mateus 28.19-20; Atos 2.38-39; Romanos 6.3-5; 1 Coríntios 10.16-17; 1 Coríntios 11.23-29; Colossenses 2.11-12.",
    },
    {
      numero: 18,
      pergunta: "Como devemos viver depois de receber a graça de Deus?",
      resposta: "Devemos viver em arrependimento, gratidão e obediência, amando a Deus de todo o coração e servindo ao próximo com sinceridade. Não devemos nos amoldar aos padrões deste mundo quando estes contradizem as Escrituras, nem aceitar ensinos que corrompem os padrões morais e éticos da Palavra ou distorcem a vocação cristã. Como mordomos de Deus, somos chamados a administrar fielmente nossos dons, recursos, trabalho e responsabilidades, sendo instrumentos de transformação de nosso meio pelo evangelho. Nossa vocação inclui anunciar Cristo, praticar a justiça, exercer misericórdia, rejeitar o mal e proclamar tanto a graça oferecida no evangelho como o juízo vindouro. Não buscamos impor o Reino por meios contrários a Cristo, mas testemunhar seu senhorio em palavras e obras.",
      referencias: "Miqueias 6.8; Romanos 12.1-2; Efésios 4.25-32; Tito 2.11-14; 1 Pedro 3.15.",
    },
    {
      numero: 19,
      pergunta: "Como devemos honrar a Deus em nosso corpo, sexualidade, casamento e família?",
      resposta: "Devemos glorificar a Deus também em nosso corpo e em nossos relacionamentos, reconhecendo que fomos criados por ele e chamados à santidade. Segundo o ensino bíblico, homens e mulheres possuem igual dignidade diante de Deus e, sem serem idênticos em suas vocações, recebem responsabilidades que se complementam na família e na Igreja. O casamento é a aliança entre um homem e uma mulher, marcada por fidelidade, amor sacrificial e compromisso. Os solteiros também são chamados a uma vida santa e frutífera, e o celibato pode ser uma vocação honrosa para aqueles que recebem esse dom ou não são chamados ao casamento. Rejeitamos a imoralidade e reconhecemos que nenhuma forma de corrupção sexual está além do poder redentor do evangelho: Deus chama pecadores ao arrependimento, oferece perdão em Cristo e concede, pelo Espírito, poder para uma vida renovada.",
      referencias: "Gênesis 1.27-28; Gênesis 2.24; Mateus 19.4-6,10-12; 1 Coríntios 6.18-20; 1 Coríntios 7.7-9,32-35; Efésios 5.21-33; 1 Coríntios 6.9-11.",
    },
    {
      numero: 20,
      pergunta: "Como devemos usar nossos dons, palavras, recursos e oportunidades?",
      resposta: "Devemos usar tudo o que recebemos de Deus em amor, segundo nossa vocação e para a glória do Senhor. Isso inclui trabalhar honestamente, cuidar da família, servir à Igreja, edificar o próximo e administrar os recursos com responsabilidade. Somos chamados a rejeitar o mal, posicionar-nos com fidelidade às Escrituras e não negociar a verdade por conveniência, popularidade ou vantagem pessoal. Nossa vida cotidiana deve ser um testemunho do evangelho. Em casa, no trabalho, na sociedade e na Igreja, buscamos servir com humildade, exercer nossos dons para o bem comum e demonstrar, por palavras e ações, que pertencemos a Cristo.",
      referencias: "Mateus 5.13-16; Romanos 12.9-13; Colossenses 3.17,23-24; Efésios 4.29; 1 Pedro 4.10-11.",
    }
    ],
  },
  {
    titulo: "Consumação",
    perguntas: [
    {
      numero: 21,
      pergunta: "O que acontece quando um cristão morre?",
      resposta: "Na morte, o corpo retorna ao pó, mas a alma do cristão é recebida na presença de Cristo, aguardando a ressurreição do corpo. Rejeitamos a doutrina do sono da alma, a ideia de uma segunda oportunidade de salvação após a morte, o purgatório como estado de purificação dos salvos e a reencarnação. A Escritura ensina que a vida presente é o tempo de ouvir o chamado de Deus e que, após a morte, aguardamos o juízo. A morte continua sendo uma inimiga, mas não pode separar os que pertencem ao Senhor do amor de Deus em Cristo Jesus. Nossa esperança repousa na promessa da ressurreição e da vida eterna.",
      referencias: "Lucas 16.19-31; Lucas 23.43; Filipenses 1.21-23; Hebreus 9.27; Apocalipse 6.9-11.",
    },
    {
      numero: 22,
      pergunta: "Como será a volta de Jesus Cristo?",
      resposta: "Jesus Cristo voltará pessoal, visível e gloriosamente, no tempo determinado pelo Pai. Ele ressuscitará os mortos, julgará toda a humanidade, derrotará definitivamente seus inimigos e consumará seu Reino. Os justos entrarão na vida eterna, enquanto os ímpios que permanecerem em sua incredulidade enfrentarão a justa condenação de Deus. Por isso, aguardamos sua vinda com esperança e vigilância, vivendo em santidade e anunciando o evangelho enquanto ainda é tempo.",
      referencias: "Mateus 24.30-31; Mateus 25.31-46; Atos 1.11; 1 Tessalonicenses 4.16-17; 2 Tessalonicenses 1.5-10.",
    },
    {
      numero: 23,
      pergunta: "O que devemos crer sobre o juízo e a condenação eterna?",
      resposta: "Cristo julgará os vivos e os mortos com perfeita justiça. Os que pertencem a ele serão acolhidos por causa da graça de Deus e da justiça de Cristo, recebida pela fé. Suas boas obras não serão o fundamento de sua justificação, mas manifestarão a realidade da fé que Deus operou neles. Os que persistirem na incredulidade sofrerão a justa condenação eterna. Essa verdade nos chama ao temor reverente diante de Deus, à seriedade na proclamação do evangelho e à compaixão pelos que ainda não conhecem a salvação em Cristo. Não anunciamos o juízo com orgulho ou crueldade, mas com fidelidade, lágrimas e esperança na misericórdia divina.",
      referencias: "Mateus 25.31-46; João 5.28-29; Romanos 2.6-8; Romanos 8.1; Apocalipse 20.11-15.",
    },
    {
      numero: 24,
      pergunta: "O que acontecerá com nossos corpos e com a criação?",
      resposta: "Deus ressuscitará os mortos, e os que estão em Cristo receberão corpos incorruptíveis, transformados para a vida eterna. O propósito final de Deus não é abandonar sua criação, mas libertá-la da corrupção e renovar todas as coisas sob o governo de Cristo. Nossa esperança inclui, portanto, a redenção do corpo e a restauração da criação. Essa promessa nos ensina a honrar a vida, cuidar responsavelmente do mundo criado e trabalhar fielmente, sem depositar nossa esperança última em projetos humanos, pois a renovação definitiva pertence ao Senhor.",
      referencias: "Romanos 8.19-23; 1 Coríntios 15.42-57; Filipenses 3.20-21; 2 Pedro 3.13.",
    },
    {
      numero: 25,
      pergunta: "O que é a vida eterna e como essa esperança orienta nossa vida presente?",
      resposta: "A vida eterna é conhecer e desfrutar de Deus para sempre, em comunhão perfeita com o Pai, por meio do Filho, no Espírito Santo. Na nova criação, Deus habitará com seu povo; não haverá mais morte, luto, choro ou dor. Essa é nossa maior esperança: contemplar a glória do Senhor e desfrutar plenamente de sua presença. Entretanto, a esperança do céu não nos autoriza a negligenciar nossa missão na terra. Enquanto aguardamos a consumação, somos chamados à santidade, ao serviço, à misericórdia e à proclamação do evangelho. Nossa esperança futura fortalece nossa fidelidade presente, pois sabemos que nosso trabalho no Senhor não é vão.",
      referencias: "João 17.3; Romanos 8.18-25; 1 Coríntios 15.58; Apocalipse 21.1-5; Apocalipse 22.1-5.",
    },
    {
      numero: 26,
      pergunta: "Como devemos viver enquanto aguardamos a consumação de todas as coisas?",
      resposta: "Devemos perseverar na fé, crescer em santidade, cuidar de nossas famílias, permanecer na comunhão da Igreja e servir fielmente em nossa vocação. Somos chamados a instruir nossos filhos na fé, cultivar lares marcados pela oração, pelo amor e pela obediência, e rejeitar tudo aquilo que se opõe à santa vontade de Deus. Enquanto aguardamos novos céus e nova terra, anunciamos o evangelho, fazemos discípulos, praticamos a misericórdia, defendemos a verdade e buscamos o bem de nossos próximos. Não trabalhamos para conquistar o Reino, mas porque pertencemos ao Rei. Rejeitamos o mal, resistimos à corrupção do mundo e procuramos ser testemunhas fiéis de Cristo em todas as áreas legítimas da vida. Nossa esperança não nos afasta do mundo, mas nos torna mais fiéis nele. Por isso, oramos, trabalhamos e proclamamos com a Igreja: Vem, Senhor Jesus!",
      referencias: "Deuteronômio 6.4-9; Salmo 78.4-7; Mateus 28.18-20; Efésios 6.1-4; 2 Pedro 3.11-14; Apocalipse 22.20.",
    }
    ],
  }
];

export const CATECISMO_CONCLUSAO = "Que este pequeno catecismo sirva à instrução das famílias, à formação de novos convertidos, ao discipulado da Igreja e à preparação dos cristãos para uma vida de fé, comunhão e missão. Que o conhecimento da verdade conduza à adoração, a adoração à santidade e a santidade ao testemunho fiel do evangelho, até que nosso Senhor Jesus Cristo venha em glória.";

export const CATECISMO_REFERENCIAS_BIBLIOGRAFICAS: string[] = [
  "ANGLICAN CHURCH IN NORTH AMERICA. To Be a Christian: An Anglican Catechism. Approved edition. Wheaton, IL: Crossway, 2020.",
  "BÍBLIA SAGRADA. Nova Almeida Atualizada. Barueri, SP: Sociedade Bíblica do Brasil, 2017.",
  "IGREJA DA ESCÓCIA. Confissão Escocesa. 1560.",
  "IGREJA REFORMADA. Catecismo de Heidelberg. 1563.",
  "IGREJA REFORMADA. Confissão Belga. 1561.",
  "IGREJA REFORMADA. Confissão de Fé de Westminster. 1647.",
  "IGREJA REFORMADA. Breve Catecismo de Westminster. 1647.",
  "IGREJA CRISTÃ. Credo Apostólico.",
  "IGREJA CRISTÃ. Credo Niceno-Constantinopolitano. 381.",
  "IGREJA CRISTÃ. Credo Atanasiano.",
];

export const CATECISMO_TOTAL_PERGUNTAS = PEQUENO_CATECISMO.reduce(
  (acc, parte) => acc + parte.perguntas.length,
  0
);
