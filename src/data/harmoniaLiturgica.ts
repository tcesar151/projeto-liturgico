// Harmonia Litúrgica das Confissões — nova área dentro da Harmonia Temática.
// Trechos extraídos literalmente das seções já presentes em
// src/data/confessionalDocs*.ts (mesmos docId/sectionId), resumidos
// apenas por corte de sentença. Sugestões doutrinárias: redação própria,
// a partir dos trechos confessionais do Lecionário Reformado, das
// sugestões/catecismo da Liturgia Comum Presbiteriana e dos tópicos
// existentes da Harmonia Temática.

import type { HarmoniaExcerpt } from './harmoniaTematica';

export interface HarmoniaLiturgicaSubtopic {
  title: string;
  period: string;
  intro: string;
  suggestions: string[];
  excerpts: HarmoniaExcerpt[];
  subtopics?: HarmoniaLiturgicaSubtopic[];
}

export interface HarmoniaLiturgicaEntry {
  id: string;
  title: string;
  theme: string;
  dates: string;
  intro: string;
  suggestions: string[];
  teachingNotes: string[];
  lectionary: string;
  excerpts: HarmoniaExcerpt[];
  subtopics?: HarmoniaLiturgicaSubtopic[];
}

export const HARMONIA_LITURGICA: HarmoniaLiturgicaEntry[] = [
  {
    id: "advento",
    title: "Advento",
    theme: "Espera, promessa e vinda do Senhor",
    dates: "Quatro domingos antes do Natal; datas ligadas: 1º ao 4º Domingo do Advento",
    intro: "O Advento ensina a igreja a esperar com vigilância: Deus cumpre suas promessas no tempo certo, Cristo já veio em humildade e voltará em glória. Para ensinar, ligue profecia, eleição graciosa e esperança escatológica sem transformar a espera em ansiedade.",
    lectionary: "Lecionário: domingos do Advento (Anos A/B/C); Liturgia Comum: domingos de dezembro e ensino sobre promessa.",
    suggestions: ["Ensine os dois adventos de Cristo: encarnação passada e retorno futuro.", "Mostre que a eleição é consolo para quem espera, não especulação fria.", "Use as leituras de Isaías e dos Evangelhos para mostrar promessa e cumprimento.", "Ensine as antífonas do Ó como oração da igreja que espera.", "Ligue João Batista ao arrependimento concreto antes do Natal.", "Mostre Maria como exemplo de fé que recebe a promessa, sem devoção mariana.", "Trabalhe paciência e esperança com quem sofre no fim do ano.", "Use o catecismo litúrgico nas semanas de dezembro para firmar a promessa."],
    teachingNotes: ["Cuidado: não reduzir o Advento a preparação sentimental para o Natal.", "Pergunta para a classe: o que significa vigiar sem medo?", "Evite transformar profecia em calendário de especulações.", "Pergunta: que promessa de Deus sustenta sua família hoje?", "Aplique: um ato de misericórdia por semana do Advento."],
    excerpts: [
      {
        docId: "escocesa",
        sectionId: "escocesa-s8",
        ref: "Confissão Escocesa, Capítulo 8 — A Eleição",
        quote: "O mesmo eterno Deus e Pai, que somente pela graça nos escolheu em seu Filho, Jesus Cristo, antes que fossem lançados os fundamentos do mundo, [1] designou-o para ser nosso chefe, [2] nosso irmão, [3] nosso pastor e o grande bispo de nossas almas [4].",
      },
      {
        docId: "belga",
        sectionId: "belga-s16",
        ref: "Confissão Belga, Artigo 16 — ELEIÇÃO ETERNA POR DEUS",
        quote: "Cremos que Deus, quando o pecado do primeiro homem lançou Adão e toda a sua descendência na perdição [1] mostrou-se como Ele é, a saber: misericordioso e justo.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s3",
        ref: "Confissão de Fé de Westminster, Capítulo III — DOS ETERNOS DECRETOS DE DEUS",
        quote: "I. Desde toda a eternidade, Deus, pelo muito sábio e santo conselho da sua própria vontade, ordenou livre e inalteravelmente tudo quanto acontece, porém de modo que nem Deus é o autor do pecado, nem violentada é a vontade da criatura, nem é tirada a liberdade ou contingência das causas secundárias, antes estabelecidas. Isa. 45:6-7; Rom.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s52",
        ref: "Catecismo de Heidelberg, Pergunta 52 — Domingo 19",
        quote: "Que consolo traz a você a volta de Cristo \"para julgar os vivos e os mortos\"? R. Que, em toda miséria e perseguição, espero, de cabeça erguida, o Juiz que vem do céu, a saber: o Cristo que antes se apresentou em meu lugar ao tribunal de Deus e tirou de mim toda a maldição (1).",
      },
      {
        docId: "frm",
        sectionId: "frm-s73",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, XII. Escatologia — 3. A segunda vinda de Cristo",
        quote: "A ressurreição de Cristo, seguida do envio do Espírito Santo, inaugurou uma nova era, que a Escritura denomina de últimos dias. O cristão neste tempo presente vive na realidade “semiescatológica” do “já”, da obra consumada por Cristo, e do “ainda não”, da consumação futura.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s20",
        ref: "Breve Catecismo de Westminster, Pergunta 20 pecado e miséria?",
        quote: "Deixou Deus todo o gênero humano perecer no estado de R. Tendo Deus, unicamente pela sua boa vontade desde toda a eternidade, escolhido alguns para a vida eterna, entrou com eles em um pacto de graça, para os livrar do estado de pecado e miséria, e trazer a um estado de salvação por meio de um Redentor. Ref.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s12",
        ref: "Confissão Galicana (La Rochelle), Artigo 12 — A nossa eleição em Jesus Cristo",
        quote: "III. JESUS CRISTO Nós cremos que desta corrupção e condenação geral, na qual todos os homens estão mergulhados, Deus tira os que, em seu conselho eterno e imutável, Ele elegeu pela sua bondade e misericórdia em nosso Senhor Jesus Cristo, sem considerar suas obras, deixando os outros naquela mesma corrupção e condenação, para demonstrar…",
      },
      {
        docId: "dort",
        sectionId: "dort-s1",
        ref: "Cânones de Dort, Cabeça I — A Divina Eleição e Reprovação",
        quote: "1. Todos os homens pecaram em Adão, estão debaixo da maldição de Deus e são condenados à morte eterna. Por isso Deus não teria feito injustiça a ninguém se Ele tivesse resolvido deixar toda a raça humana no pecado e sob a maldição e condená-la por causa do seu pecado, de acordo com estas palavras do apóstolo: \"...",
      },
      {
        docId: "catecismo-genebra",
        sectionId: "catecismo-genebra-s1-2",
        ref: "Catecismo da Igreja de Genebra, Perguntas 1 a 2 — Editora Cultura Cristã, tradução de Eduardo Assis Gonçalves e Timóteo Klein Cardoso",
        quote: "1. O ministro: Qual é o principal propósito da vida humana? O discípulo: É conhecer a Deus. 2. O ministro: Por que você diz isso? O discípulo: Porque ele nos criou e nos colocou no mundo para ser glorificado em nós. E é justo que dediquemos nossa vida à sua glória, já que ele é o princípio de tudo.",
      },
    ],
  },
  {
    id: "natal",
    title: "Natal",
    theme: "A encarnação do Filho de Deus",
    dates: "25 de dezembro; Vigília e Dia de Natal; domingos do Natal",
    intro: "O Natal confessa que o Filho eterno assumiu verdadeira natureza humana, sem deixar de ser Deus. É doutrina de consolo: o Mediador é Deus conosco, capaz de salvar e de se compadecer.",
    lectionary: "Lecionário: Natal e domingos seguintes; Liturgia Comum: celebrações de dezembro.",
    suggestions: ["Explique as duas naturezas em uma só pessoa, sem misturar nem separar.", "Ligue manjedoura e cruz: ele nasceu para morrer e ressuscitar.", "Use Heidelberg 35-36 para ensinar o proveito da encarnação.", "Ensine a humilhação de Cristo: manjedoura, pobreza e obediência.", "Ligue Natal e adoção: o Filho se fez homem para sermos filhos de Deus.", "Mostre os pastores e magos como graça para simples e distantes.", "Fale da paz de Cristo sem sentimentalismo de fim de ano.", "Use cânticos de Natal para ensinar doutrina cantando."],
    teachingNotes: ["Cuidado: não falar de Jesus como apenas exemplo moral ou criança especial.", "Pergunta: por que o Salvador precisava ser verdadeiro Deus e verdadeiro homem?", "Cuidado com o consumismo: gratidão e generosidade combinam com o Natal.", "Pergunta: o que muda porque Deus se fez homem?", "Aplique: visite alguém sozinho nesta semana."],
    excerpts: [
      {
        docId: "escocesa",
        sectionId: "escocesa-s6",
        ref: "Confissão Escocesa, Capítulo 6 — Da Encarnação de Cristo",
        quote: "Quando chegou a plenitude do tempo, Deus enviou ao mundo o seu Filho [1] – sua eterna sabedoria, a substância da sua própria glória – o qual assumiu a natureza humana da substância de uma mulher, uma virgem, e isso por obra do Espírito Santo [2].",
      },
      {
        docId: "belga",
        sectionId: "belga-s18",
        ref: "Confissão Belga, Artigo 18 — A ENCARNAÇÃO DO FILHO DE DEUS",
        quote: "Confessamos, então, que Deus cumpriu a promessa, feita aos pais antigos pela boca dos seus santos profetas [1], quando enviou ao mundo seu próprio, único e eterno Filho, no tempo determinado por Ele [2].",
      },
      {
        docId: "belga",
        sectionId: "belga-s19",
        ref: "Confissão Belga, Artigo 19 — AS DUAS NATUREZAS DE CRISTO",
        quote: "Cremos que, por esta concepção, a pessoa do Filho está unida e conjugada inseparavelmente, com a natureza humana [1]. Não há, então, dois filhos de Deus, nem duas pessoas, mas duas naturezas, unidas numa só pessoa, mantendo cada uma delas suas características distintas.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s14",
        ref: "Confissão Galicana (La Rochelle), Artigo 14 — A divindade e humanidade de Jesus Cristo",
        quote: "Nós cremos que Jesus Cristo, sendo a Sabedoria de Deus e o seu eterno Filho, revestiu-se de nossa carne a fim de ser Deus e homem numa mesma pessoa e, na verdade, um homem como nós, capaz de sofrer no seu corpo e na sua alma, não diferente de nós senão no facto de ter sido isento de qualquer mácula.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s15",
        ref: "Confissão Galicana (La Rochelle), Artigo 15 — As duas naturezas de Cristo",
        quote: "Nós cremos que numa mesma pessoa, a saber, Jesus Cristo, as duas naturezas estão verdadeira e inseparavelmente unidas, cada uma delas conservando, entretanto, as suas características específicas, se bem que, nesta união das duas naturezas, a natureza divina, conservando sua qualidade própria, permanece não criada, infinita e preenchendo…",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s35",
        ref: "Catecismo de Heidelberg, Pergunta 35 — Domingo 14",
        quote: "O que você entende, quando diz que Cristo \"foi concebido pelo Espírito Santo e nasceu da virgem Maria\"? R. Entendo que o eterno Filho de Deus, que é e permanece verdadeiro e eterno Deus(1), tornou-se verdadeiro homem (2) , da carne e do sangue da virgem Maria (3) , por obra do Espírito Santo.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s36",
        ref: "Catecismo de Heidelberg, Pergunta 36 — Domingo 14",
        quote: "Que importância tem para você Cristo ter sido concebido e nascido sem pecado? R. Que Ele e nosso Mediador(1) e com sua inocência e perfeita santidade, cobre diante de Deus meu pecado (2) no qual fui concebido e nascido. (1) Hb 2:16-18; Hb 7:26,27. (2) Sl 32:1; Is 53:11; Rm 8:3,4; 1Co 1:30,31; Gl 4:4,5; 1Pe 1:18,19; 1Pe 3:18.",
      },
      {
        docId: "frm",
        sectionId: "frm-s16",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, III. A pessoa e a obra de Cristo — 2. O Filho encarnado de Deus tem uma pessoa divina e duas naturezas",
        quote: "A pessoa divina do Filho de Deus, a segunda pessoa da Trindade, assumiu natureza humana completa no ventre da virgem Maria e nasceu como o homem Jesus de Nazaré. Ele agora tem duas naturezas, uma divina e outra humana, que permanecem íntegras e distintas em si mesmas, mas são ao mesmo tempo unidas na sua divina pessoa e por meio dela.",
      },
      {
        docId: "tetrapolitana",
        sectionId: "tetrapolitana-s3",
        ref: "Confissão Tetrapolitana, Capítulo II — Da Santa Trindade e do mistério do Cristo encarnado",
        quote: "Visto que, portanto, os santos sermões foram derivados dessa fonte e as contendas perigosas cessaram, aqueles em quem havia qualquer desejo de piedade obtiveram um conhecimento muito mais certo da doutrina de Cristo e começaram a expressá-lo em suas vidas.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s22",
        ref: "Breve Catecismo de Westminster, Pergunta 22",
        quote: "Como Cristo, sendo o Filho de Deus, se fez homem? R. Cristo, o Filho de Deus, fez-se homem tomando um verdadeiro corpo, e uma alma racional, sendo concebido pelo poder do Espirito Santo no ventre da virgem Maria, e nascido dela, mas sem pecado. Ref. Hb 2.14; Mt 26.38; Lc 2.52; 1.31, 35; Hb 4.15.",
      },
      {
        docId: "guanabara",
        sectionId: "guanabara-s3",
        ref: "Confissão da Guanabara, Artigo II",
        quote: "Adorando nosso Senhor Jesus Cristo, não separamos uma natureza da outra, confessando as duas naturezas, a saber, divina e humana nele inseparáveis.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s37",
        ref: "Catecismo Maior de Westminster, Pergunta 37",
        quote: "Sendo Cristo o Filho de Deus, como se fêz homem? Cristo, o Filho de Deus, fêz-se homem tomando para si um verdadeiro corpo e uma alma racional sendo concebido pelo poder do Espírito Santo no ventre da Virgem Maria, da sua substância e nascido dela, mas sem pecado. João 1:14; Mat. 26:38; Luc. 1:31, 35-42; Heb. 4:15, e 7:26.",
      },
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s2",
        ref: "Trinta e Nove Artigos da Religião, Artigo II",
        quote: "O Filho, que é o Verbo do Pai, gerado da eternidade do Pai, verdadeiro e sempiterno Deus, e consubstancial com o Pai, tomou a natureza humana no ventre da bendita Virgem e da sua substância; de sorte que as duas inteiras e perfeitas Naturezas, isto é, Divina e Humana, se uniram em uma Pessoa, para nunca mais se separarem, das quais resultou Cristo, verdadeiro Deus e verdadeiro Homem; que verdadeiramente padeceu, foi crucificado, morto e sepultado, para reconciliar seu Pai conosco, e ser vítima, não só pela culpa original, mas também pelos atuais pecados dos homens.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s40",
        ref: "Catecismo Maior de Westminster, Pergunta 40",
        quote: "Qual a necessidade de o Mediador ser Deus e homem em uma só\n\nEra necessário que o Mediador, que havia de reconciliar o homem com Deus, fosse Deus e homem e isto em uma só pessoa, para que as obras próprias de cada natureza fossem aceitas por Deus a nosso favor e que nós confiássemos nelas como as obras da pessoa inteira.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s33",
        ref: "Catecismo de Heidelberg, Pergunta 33",
        quote: "Por que Cristo é chamado \"o único Filho de Deus\", se nós também somos filhos de Deus?\n\nR. Porque só Cristo é, por natureza, o Filho eterno de Deus(1).",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s39",
        ref: "Catecismo Maior de Westminster, Pergunta 39",
        quote: "Qual a necessidade de o Mediador ser homem?\n\nEra necessário que o Mediador fosse homem para poder levantar a nossa natureza e obedecer à lei, sofrer e interceder por nós em nossa natureza, e simpatizar com as nossas enfermidades; para que recebêssemos a adoção de filhos, e tivéssemos conforto e acesso com confiança ao trono da graça.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s38",
        ref: "Catecismo Maior de Westminster, Pergunta 38",
        quote: "Qual a necessidade de o Mediador ser Deus?\n\nEra necessário que o Mediador fosse Deus para poder sustentar a natureza humana e guardá-la de cair debaixo da ira infinita de Deus e do poder da morte; para dar valor e eficácia aos seus sofrimentos, obediência e intercessão; e para satisfazer a justiça de Deus, conseguir o seu favor,\n\nadquirir um povo peculiar, dar a este povo o seu Espírito, vencer todos os seus inimigos e conduzi-lo à salvação eterna.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s27",
        ref: "Breve Catecismo de Westminster, Pergunta 27",
        quote: "Em que consistiu a humilhação de Cristo?\n\nR. A humilhação de Cristo consistiu em Ele nascer, e isso em condição baixa, feito sujeito à lei; em sofrer as misérias desta vida, a ira de Deus e amaldiçoada morte na cruz; em ser sepultado, e permanecer debaixo do poder da morte durante certo tempo.",
      },
    ],
  },
  {
    id: "epifania",
    title: "Epifania",
    theme: "Cristo manifestado às nações",
    dates: "6 de janeiro; domingos da Epifania; Batismo do Senhor",
    intro: "A Epifania celebra a manifestação de Cristo como luz do mundo e Rei das nações. O ensino deve unir cristologia e missão: quem Cristo é determina por que a igreja o anuncia a todos os povos.",
    lectionary: "Lecionário: Epifania e domingos seguintes; Liturgia Comum: Epifania do Senhor (primeiro domingo de janeiro).",
    suggestions: ["Mostre Cristo como profeta, sacerdote e rei.", "Ligue os magos, o batismo de Jesus e o chamado dos discípulos.", "Ensine que a luz de Cristo expõe e cura, não apenas inspira.", "Ensine o batismo de Jesus e o nosso batismo em nome do Pai, do Filho e do Espírito.", "Mostre Cristo chamando discípulos comuns para segui-lo.", "Ligue luz e santidade: quem viu a luz não vive nas trevas.", "Trabalhe evangelização pessoal com vizinhos e colegas.", "Use os milagres como sinais do Reino, não espetáculo."],
    teachingNotes: ["Cuidado: missão sem cristologia vira ativismo; cristologia sem missão vira museu.", "Pergunta: onde a luz de Cristo precisa ser anunciada em nossa cidade?", "Evite reduzir Epifania a história dos magos apenas.", "Pergunta: quem ainda não ouviu de Cristo perto de você?", "Aplique: convide alguém para o culto neste mês."],
    excerpts: [
      {
        docId: "belga",
        sectionId: "belga-s10",
        ref: "Confissão Belga, Artigo 10 — JESUS CRISTO É DEUS",
        quote: "Cremos que Jesus Cristo, segundo sua natureza divina, é o único Filho de Deus [1], gerado desde a eternidade. Ele não foi feito, nem criado - pois, assim, Ele seria uma criatura, - mas é de igual substância do pai, co-eterno, \"o resplendor da glória e a expressão exata do seu Ser\" (Hebreus 1:3), igual a Ele em tudo [2].",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s11",
        ref: "Segunda Confissão Helvética, Capítulo 11 — De Jesus Cristo, verdadeiro Deus e verdadeiro homem, único — Salvador do mundo",
        quote: "Cristo é verdadeiro Deus. Além disso, ensinamos que o Filho de Deus, nosso Senhor Jesus Cristo, foi, desde a eternidade, predestinado ou préordenado pelo Pai para ser o Salvador do Mundo.",
      },
      {
        docId: "frm",
        sectionId: "frm-s9",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, I. A doutrina de Deus — 7. Deus se revelou de maneira plena e total em Jesus Cristo",
        quote: "Deus falou plena e finalmente em Jesus Cristo, que cumpriu a antiga aliança feita com Israel e com todos os seus eleitos. Ele é ao mesmo tempo o profeta e a Palavra, o sacerdote e o sacrifício, o rei e o reino. Não é necessária nenhuma revelação adicional da parte de Deus, pois ele é Deus em si mesmo em carne humana.",
      },
      {
        docId: "frm",
        sectionId: "frm-s15",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, III. A pessoa e a obra de Cristo — 1. A glória de Cristo",
        quote: "No centro do cristianismo está a pessoa de Jesus Cristo. Sua glória e majestade são de tal ordem que adorá-lo e exaltá-lo é o dever e o desejo de todo crente.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s29",
        ref: "Catecismo de Heidelberg, Pergunta 29 — Domingo 11",
        quote: "O nome \"Jesus\" significa \"Salvador\". Por que o Filho de Deus tem este nome? R. Porque Ele nos salva de todos os nossos pecados (1) e porque, em ninguém mais, devemos buscar ou podemos encontrar salvação (2). (1) Mt 1:21; Hb 7:25. (2) Is 43:11; Jo 15:4,5; At 4:11,12; 1Tm 2:5; 1Jo 5:11,12.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s31",
        ref: "Catecismo de Heidelberg, Pergunta 31 — Domingo 12",
        quote: "O nome \"Cristo\" significa \"Ungido\". Por que Jesus tem também este nome? R. Porque Ele foi ordenado por Deus Pai e ungido(1) com o Espírito Santo para ser nosso supremo Profeta e Mestre, nosso único Sumo Sacerdote e nosso eterno Rei.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s13",
        ref: "Confissão Galicana (La Rochelle), Artigo 13 — A nossa salvação está em Cristo",
        quote: "Nós cremos que em Jesus Cristo, tudo o que era necessário para nossa salvação nos foi ofertado e comunicado. Nós cremos que Jesus Cristo, que nos foi dado para que sejamos salvos, foi feito para nós sabedoria, justiça, santificação e redenção, de sorte que ao nos separarmos dele, renunciamos à misericórdia do Pai que é o nosso único…",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s23",
        ref: "Breve Catecismo de Westminster, Pergunta 23",
        quote: "Que funções exerce Cristo como nosso Redentor? R. Cristo, como nosso Redentor, exerce as funções de profeta, sacerdote e rei, tanto no seu estado de humilhação como no de exaltação. Ref. At 3.22; Hb 5.5-6; Sl 2.6; Jo 1.49.",
      },
      {
        docId: "escocesa",
        sectionId: "escocesa-s7",
        ref: "Confissão Escocesa, Capítulo 7",
        quote: "Por que Devia o Mediador ser Verdadeiro Deus e Verdadeiro Homem Reconhecemos e confessamos que esta admirável união entre a divindade e a humanidade, em Jesus Cristo, procedeu do decreto eterno e imutável de Deus, do qual decorre e depende toda a nossa salvação [1]. 1. Ef 1:3-6.",
      },
      {
        docId: "belga",
        sectionId: "belga-s17",
        ref: "Confissão Belga, Artigo 17",
        quote: "O SALVADOR, PROMETIDO POR DEUS\n\nCremos que nosso bom Deus, vendo que o homem havia se lançado assim na morte corporal e espiritual e se havia feito totalmente miserável, foi pessoalmente em busca do homem, quando este, tremendo, fugia de sua presença [1].",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s32",
        ref: "Catecismo de Heidelberg, Pergunta 32",
        quote: "Por que você e chamado cristão (1) ?\n\nR. Porque pela fé sou membro de Cristo e, por isso, também sou ungido (2) para ser profeta, sacerdote e rei. Como profeta confesso o nome dEle (3) ; Como sacerdote ofereço minha vida a Ele como sacrifício vivo de gratidão (4) ; e como rei combato (5) , nesta vida, o pecado e o diabo, de livre consciência, e depois, na vida eterna, vou reinar com Ele sobre todas as criaturas (6).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s1",
        ref: "Catecismo de Heidelberg, Pergunta 1",
        quote: "Qual é o seu único fundamento, na vida e na morte?\n\nO meu único fundamento é meu fiel Salvador Jesus Cristo (l). A Ele pertenço, em corpo e alma, na vida e na morte (2) , e não pertenço a mim mesmo (3).",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s8",
        ref: "Confissão de Fé de Westminster, Capítulo VIII",
        quote: "I. Aprouve a Deus em seu eterno propósito, escolher e ordenar o Senhor Jesus, seu Filho Unigênito, para ser o Mediador entre Deus e o homem, o Profeta, Sacerdote e Rei, o Cabeça e Salvador de sua Igreja, o Herdeiro de todas as coisas e o Juiz do Mundo; e deu-lhe desde toda a eternidade um povo para ser sua semente e para, no tempo devido, ser por ele remido, chamado, justificado, santificado e glorificado.",
      },
      {
        docId: "belga",
        sectionId: "belga-s20",
        ref: "Confissão Belga, Artigo 20",
        quote: "A JUSTIÇA E A MISERICÓRDIA DE DEUS EM CRISTO\n\nCremos que Deus, perfeitamente misericordioso e justo, enviou seu Filho para assumir a natureza humana em que foi cometida a desobediência [1].",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s21",
        ref: "Breve Catecismo de Westminster, Pergunta 21",
        quote: "Quem é o Redentor dos escolhidos de Deus?\n\nR. O único redentor dos escolhidos de Deus é o Senhor Jesus Cristo que, sendo o eterno Filho de Deus, se fez homem, e assim foi e continua a ser Deus e homem em duas naturezas distintas, e uma só pessoa, para sempre.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s71",
        ref: "Catecismo de Heidelberg, Pergunta 71",
        quote: "Onde Cristo prometeu lavar-nos com seu sangue e seu Espírito, tão certo como somos lavados com a água do batismo?\n\nR. Na instituição do batismo, onde Ele diz: \"Ide, portanto, fazei discípulos de todas as nações, batizando-os em nome do Pai e do Filho e do Espírito Santo\" (Mateus 28:19).",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s94",
        ref: "Breve Catecismo de Westminster, Pergunta 94",
        quote: "Que é o Batismo?\n\nR. O Batismo é o sacramento no qual o lavar com água em nome do Pai, do Filho e do Espírito Santo significa e sela a nossa união com Cristo, a participação das bênçãos do pacto da graça, e a promessa de pertencermos ao Senhor.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s72",
        ref: "Catecismo de Heidelberg, Pergunta 72",
        quote: "Então, a própria água do batismo é a purificação dos pecados?\n\nR. Não (1) , pois somente o sangue de Jesus Cristo e o Espírito Santo nos purificam de todos os pecados (2).",
      },
      {
        docId: "belga",
        sectionId: "belga-s22",
        ref: "Confissão Belga, Artigo 22",
        quote: "A JUSTIFICAÇÃO PELA FÉ EM CRISTO\n\nCremos que, para obtermos verdadeiro conhecimento desse grande mistério, o Espírito Santo acende, em nosso coração, verdadeira fé [1].",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s18",
        ref: "Confissão Galicana (La Rochelle), Artigo 18",
        quote: "Nós cremos que toda nossa justiça está fundamentada na remissão de nossos pecados e que a nossa única alegria se encontra nesse perdão, como disse Davi.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s60",
        ref: "Catecismo de Heidelberg, Pergunta 60",
        quote: "Como você é justo perante Deus?\n\nR. Somente por verdadeira fé em Jesus Cristo (1).\n\nMesmo que minha consciência me acuse de ter pecado gravemente contra todos os mandamentos de Deus, e de não ter guardado nenhum deles, e de ser ainda inclinado a todo mal (2) , todavia Deus me dá, sem nenhum mérito meu, por pura graça (3) , a perfeita satisfação, a justiça e a santidade de Cristo (4).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s61",
        ref: "Catecismo de Heidelberg, Pergunta 61",
        quote: "Por que você diz que é justo somente pela fé?\n\nR. Eu o digo não porque sou agradável a Deus graças ao valor da minha fé, mas porque somente a satisfação por Cristo e a justiça e santidade dEle me justificam perante Deus (1).",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s11",
        ref: "Confissão de Fé de Westminster, Capítulo XI",
        quote: "I. Os que Deus chama eficazmente, também livremente justifica. Esta justificação não consiste em Deus infundir neles a justiça, mas em perdoar os seus pecados e em considerar e aceitar as suas pessoas como justas.",
      },
      {
        docId: "belga",
        sectionId: "belga-s23",
        ref: "Confissão Belga, Artigo 23",
        quote: "NOSSA JUSTIÇA PERANTE DEUS EM CRISTO\n\nCremos que nossa verdadeira felicidade consiste no perdão dos pecados, por causa de Jesus Cristo, e que isto significa para nós a justiça perante Deus [1].",
      },
      {
        docId: "belga",
        sectionId: "belga-s13",
        ref: "Confissão Belga, Artigo 13",
        quote: "Cremos que o bom Deus, depois de ter criado todas as coisas, não as abandonou, nem as entregou ao acaso ou a sorte [1], mas que as dirige e governa conforme sua santa vontade, de tal maneira que neste mundo nada acontece sem sua determinação [2].",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s27",
        ref: "Catecismo de Heidelberg, Pergunta 27",
        quote: "O que é a providência de Deus?\n\nR. É a força Todo-Poderoso e presente (1) , com que Deus, pela sua mão, sustenta e governa o céu, a terra e todas as criaturas (2).",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s5",
        ref: "Confissão de Fé de Westminster, Capítulo V",
        quote: "I. Pela sua muito sábia providência, segundo a sua infalível presciência e o livre e imutável conselho da sua própria vontade, Deus, o grande Criador de todas as coisas, para o louvor da glória da sua sabedoria, poder, justiça, bondade e misericórdia, sustenta, dirige, dispõe e governa todas as suas criaturas, todas as ações e todas as coisas, desde a maior até a menor.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s11",
        ref: "Breve Catecismo de Westminster, Pergunta 11",
        quote: "Quais são as obras da providência de Deus?\n\nR. As obras da providência de Deus são a sua maneira muito santa, sábia e poderosa de preservar e governar todas as suas criaturas, e todas as ações delas.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s28",
        ref: "Catecismo de Heidelberg, Pergunta 28",
        quote: "Para que serve saber da criação e da providência de Deus?\n\nR. Para que tenhamos paciência(1) em toda adversidade e mostremos gratidão (2) em toda prosperidade e para que, quanto ao futuro, tenhamos a firme confiança em nosso fiel Deus e Pai, de que criatura alguma nos pode separar do amor dEle (3).",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s6",
        ref: "Segunda Confissão Helvética, Capítulo 6",
        quote: "Todas as coisas são governadas pela providência de Deus. Cremos que tudo o que há no céu e na terra, e em todas as criaturas, é preservado e governado pela providência deste Deus sábio, eterno e onipotente.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s8",
        ref: "Confissão Galicana (La Rochelle), Artigo 8",
        quote: "Nós cremos não somente que Deus criou todas as coisas, mas que ele as governa e as conduz, dispondo tudo o que acontece no mundo e dirigindo tudo segundo sua vontade.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s10",
        ref: "Confissão de Fé de Westminster, Capítulo X",
        quote: "I. Todos aqueles que Deus predestinou para a vida, e só esses, é ele servido, no tempo por ele determinado e aceito, chamar eficazmente pela sua palavra e pelo seu Espírito, tirando-os por Jesus Cristo daquele estado de pecado e morte em que estão por natureza, e transpondo-os para a graça e salvação.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s31",
        ref: "Breve Catecismo de Westminster, Pergunta 31",
        quote: "Que é vocação eficaz?\n\nR. Vocação eficaz é a obra do Espírito Santo, pela qual, convencendo-nos do nosso pecado, e da nossa miséria, iluminando nossos entendimentos pelo conhecimento de Cristo, e renovando a nossa vontade, nos persuade e habilita a abraçar Jesus Cristo, que nos é oferecido de graça no Evangelho.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s87",
        ref: "Catecismo de Heidelberg, Pergunta 87",
        quote: "Não podem ser salvos, então, aqueles que continuam vivendo sem Deus e sem gratidão e não se convertem a Ele?\n\nR. De maneira alguma, porque a Escritura diz que nenhum impuro, idólatra, adúltero, ladrão, avarento, bêbado, maldizente, assaltante ou semelhante herdará o reino de Deus (1).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s51",
        ref: "Catecismo de Heidelberg, Pergunta 51",
        quote: "Que importância tem, para nós, essa glória de Cristo, nosso Cabeça?\n\nR. Primeiro: por seu Espírito Santo, Ele derrama sobre nós, seus membros, os dons celestiais(1).",
      },
    ],
  },
  {
    id: "quaresma",
    title: "Quaresma",
    theme: "Arrependimento, lei e graça",
    dates: "Quarta-feira de Cinzas e domingos da Quaresma",
    intro: "A Quaresma é tempo de exame, confissão e retorno ao Senhor. As confissões ajudam a ensinar pecado sem desespero: a lei revela a miséria, o evangelho anuncia o Mediador.",
    lectionary: "Lecionário: Cinzas e domingos da Quaresma; Liturgia Comum: confissão e perdão em rotação temática.",
    suggestions: ["Use a lei como espelho e guia, não como escada para o céu.", "Ensine arrependimento como graça, não como pagamento.", "Prepare a congregação para a Semana Santa com confissão concreta.", "Ensine confissão de pecados com a lei e o evangelho lado a lado.", "Trabalhe jejum e oração como meios, não mérito.", "Mostre a tentação de Cristo como vitória do segundo Adão.", "Prepare a igreja para a Ceia com exame e consolo.", "Use salmos penitenciais na devoção da família."],
    teachingNotes: ["Cuidado: jejum e disciplina não substituem fé nem produzem mérito.", "Pergunta: que pecado precisa ser confessado nominalmente nesta semana?", "Cuidado: Quaresma não é penitência para pagar pecados.", "Pergunta: que pecado você precisa confessar e abandonar?", "Aplique: reconcilie-se com alguém antes da Páscoa."],
    excerpts: [
      {
        docId: "helvetica",
        sectionId: "helvetica-s8",
        ref: "Segunda Confissão Helvética, Capítulo 8 — Da queda do homem, do pecado e sua causa",
        quote: "A queda do homem. Desde o inicio foi o homem Por Deus criado à imagem de Deus, em justiça e santidade de verdade, bom e reto, mas, por instigação da serpente e pela sua própria culpa, ele se afastou da bondade e da retidão e tornou-se sujeito ao pecado, à morte e a várias calamidades.",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s14",
        ref: "Segunda Confissão Helvética, Capítulo 14 — Do arrependimento e da conversão do homem",
        quote: "A doutrina do arrependimento está ligada ao Evangelho. Pois assim diz o Senhor no Evangelho: “Que em seu nome se pregasse arrependimento para remissão de pecados a todas as nações” (Lc 24.47).",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s6",
        ref: "Confissão de Fé de Westminster, Capítulo VI — DA QUEDA DO HOMEM, DO PECADO E DO — SEU CASTIGO",
        quote: "I. Nossos primeiros pais, seduzidos pela astúcia e tentação de Satanás, pecaram, comendo do fruto proibido. Segundo o seu sábio e santo conselho, foi Deus servido permitir este pecado deles, havendo determinado ordená-lo para a sua própria glória. Gen. 3:13; II Cor. 11:3; Rom. 11:32 e 5:20-21. II.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s15",
        ref: "Confissão de Fé de Westminster, Capítulo XV — DO ARREPENDIMENTO PARA A VIDA",
        quote: "I. O arrependimento para a vida é uma graça evangélica, cuja doutrina deve ser tão pregada por todo o ministro do Evangelho como a da fé em Cristo. At. 11: 18; Luc. 24:47; Mar. 1: 15; At. 20:21. II.",
      },
      {
        docId: "belga",
        sectionId: "belga-s15",
        ref: "Confissão Belga, Artigo 15 — O PECADO ORIGINAL",
        quote: "Cremos que, pela desobediência de Adão, o pecado original se estendeu por todo o gênero humano [1]. Este pecado é uma depravação de toda a natureza humana [2] e um mal hereditário, com que até as crianças no ventre de suas mães estão contaminadas [3]. É a raiz que produz no homem todo tipo de pecado.",
      },
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s9",
        ref: "Trinta e Nove Artigos da Religião, Artigo IX — DO PECADO ORIGINAL",
        quote: "O Pecado Original não consiste na imitação de Adão (como em vão propagam os pelagianos); é, porém, a falta e corrupção da Natureza de todo homem, gerado naturalmente da semente de Adão; pelas quais o homem dista muitíssimo da retidão original e é de sua própria natureza inclinado ao mal, de sorte que a carne sempre cobiça contra o…",
      },
      {
        docId: "genebra",
        sectionId: "genebra-s9",
        ref: "Confissão de Genebra, Artigo IX — A remissão dos pecados sempre necessária aos crentes",
        quote: "Finalmente, que esta regeneração se efetua em nós de tal modo que, até que sejamos despojados deste corpo mortal, sempre habita em nós uma grande quantidade de imperfeição e enfermidade; de tal maneira que somos sempre pobres e miseráveis pecadores diante da face de Deus.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s87",
        ref: "Breve Catecismo de Westminster, Pergunta 87",
        quote: "Que é arrependimento para a vida? R. Arrependimento para a vida é uma graça salvadora pela qual o pecador, tendo um verdadeiro sentimento do seu pecado e percepção da misericórdia de Deus em Cristo, se enche de tristeza e de horror pelos seus pecados, abandona-os e volta para Deus, inteiramente resolvido a prestarlhe nova obediência.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s12",
        ref: "Catecismo de Heidelberg, Pergunta 12 — Domingo 5",
        quote: "Então, conforme o justo julgamento de Deus, merecemos castigo, nesta vida e na futura. Como podemos escapar deste castigo e, de novo, ser aceitos por Deus em graça? R. Deus quer que sua justiça seja cumprida (1). Por isso, nós mesmos devemos satisfazer essa justiça, ou um outro por nós (2).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s7",
        ref: "Catecismo de Heidelberg, Pergunta 7",
        quote: "De onde vem, então, esta natureza corrompida do homem?\n\nR. Da queda e desobediência de nossos primeiros pais, Adão e Eva, no paraíso (1). Ali, nossa natureza tornou-se tão envenenada, que todos nós somos concebidos e nascidos em pecado (2).",
      },
      {
        docId: "belga",
        sectionId: "belga-s14",
        ref: "Confissão Belga, Artigo 14",
        quote: "A CRIAÇÃO DO HOMEM. SUA QUEDA E SUA INCAPACIDADE DE FAZER O BEM\n\nCremos que Deus criou o homem do pó da terra [1], e o fez e formou conforme sua imagem e semelhança: bom, justo e santo [2], capaz de concordar, em tudo, com a vontade de Deus.",
      },
      {
        docId: "dort",
        sectionId: "dort-s3",
        ref: "Cânones de Dort, Cabeça III e IV",
        quote: "1. No princípio o homem foi criado à imagem de Deus. Foi adornado em seu entendimento com o verdadeiro e salutar conhecimento de Deus e de todas as coisas espirituais.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s8",
        ref: "Catecismo de Heidelberg, Pergunta 8",
        quote: "Mas nós somos tão corrompidos que não podemos fazer bem algum e que somos inclinados a todo mal? R. Somos sim (l) , se não nascermos de novo pelo Espírito de Deus (2).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s21",
        ref: "Catecismo de Heidelberg, Pergunta 21",
        quote: "O que é a verdadeira fé?\n\nR. A verdadeira fé é o conhecimento e a certeza de que é verdade tudo o que Deus nos revelou em sua Palavra(1). É também a plena confiança (2) de que Deus concedeu, por pura graça, não só a outros, mas também a mim, a remissão dos pecados, a justiça eterna e a salvação (3) , somente pelos méritos de Cristo (4).",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s14",
        ref: "Confissão de Fé de Westminster, Capítulo XIV",
        quote: "I. A graça da fé, pela qual os eleitos são habilitados a crer para a salvação das suas almas, é a obra que o Espírito de Cristo faz nos corações deles, e é ordinariamente operada pelo ministério da palavra; por esse ministério, bem como pela administração dos sacramentos e pela oração, ela é aumentada e fortalecida.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s20",
        ref: "Catecismo de Heidelberg, Pergunta 20",
        quote: "Todos os homens, então, tornam-se salvos por Cristo, assim como pereceram em Adão?\n\nR. Não(1), somente aqueles que pela verdadeira fé são unidos a Cristo e aceitam todos os seus benefícios (2).",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s86",
        ref: "Breve Catecismo de Westminster, Pergunta 86",
        quote: "Que é fé em Jesus Cristo?\n\nR. Fé em Jesus Cristo é uma graça salvadora, pela qual o recebemos e confiamos só nEle para a salvação, como Ele nos é oferecido.",
      },
      {
        docId: "belga",
        sectionId: "belga-s24",
        ref: "Confissão Belga, Artigo 24",
        quote: "Cremos que a verdadeira fé, tendo sido acesa no homem pelo ouvir da Palavra de Deus e pela obra do Espírito Santo [1], regenera o homem e o torna um homem novo [2].",
      },
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s12",
        ref: "Trinta e Nove Artigos da Religião, Artigo XII",
        quote: "Ainda que as Boas Obras, que são os frutos da Fé, e seguem a Justificação, não possam expiar os nossos pecados, nem suportar a severidade do juízo de Deus, são, todavia, agradáveis e aceitáveis a Deus em Cristo e brotam necessariamente de uma verdadeira e viva Fé; tanto que por elas se pode conhecer tão evidentemente uma Fé viva como uma árvore se julga pelo fruto.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s33",
        ref: "Breve Catecismo de Westminster, Pergunta 33",
        quote: "Que é justificação?\n\nR. Justificação é um ato da livre graça de Deus, no qual Ele perdoa todos os nossos pecados, e nos aceita como justos diante de Si, somente por causa da justiça de Cristo a nós imputada, e recebida só pela fé.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s59",
        ref: "Catecismo de Heidelberg, Pergunta 59",
        quote: "Mas que proveito tem sua fé no Evangelho?\n\nR. O proveito é que sou justo perante Deus, em Cristo, e herdeiro da vida eterna (1).\n\n(1) Hc 2:4; Jo 3:36; Rm 1:17.",
      },
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s11",
        ref: "Trinta e Nove Artigos da Religião, Artigo XI",
        quote: "Somos reputados justos perante Deus, somente pelo mérito de nosso Senhor e Salvador Jesus Cristo pela Fé, e não por nossos próprios merecimentos e obras.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s70",
        ref: "Catecismo Maior de Westminster, Pergunta 70",
        quote: "Que é justificação?\n\nJustificação é um ato da livre graça de Deus para com os pecadores, no qual Ele os perdoa, aceita e considera justas as suas pessoas diante dEle, não por qualquer coisa neles operada, nem por eles feita mas unicamente pela perfeita obediência e plena satisfação de Cristo, a eles imputadas por Deus e recebidas só pela fé.",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s15",
        ref: "Segunda Confissão Helvética, Capítulo 15",
        quote: "Que é justificação? Segundo o apóstolo no seu tratamento da justificação, justificar significa “perdoar pecados”, “absolver de culpa e castigo”, “receber em graça” e “declarar justo”.",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s9",
        ref: "Segunda Confissão Helvética, Capítulo 9",
        quote: "Nesta questão, que sempre produziu muitos conflitos na Igreja, ensinamos que se deve considerar uma tríplice condição ou estado do homem.\n\nQual era o homem antes da queda.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s88",
        ref: "Catecismo de Heidelberg, Pergunta 88",
        quote: "Quantas partes há na verdadeira conversão do homem?\n\nR. Duas: a morte do velho homem e o nascimento do novo homem (1).\n\n(1) Rm 6:4-6; 1Co 5:7; 2Co 7:10; Ef 4:22-24; Cl 3:5-10.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s35",
        ref: "Breve Catecismo de Westminster, Pergunta 35",
        quote: "Que é santificação?\n\nR. É a obra da livre graça de Deus, pela qual somos renovados em todo o nosso ser, segundo a imagem de Deus, e habilitados a morrer cada vez mais para o pecado e a viver para a retidão.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s89",
        ref: "Catecismo de Heidelberg, Pergunta 89",
        quote: "O que é a morte do velho homem?\n\nR. É a profunda tristeza por causa dos pecados e a vontade de odiá-los e evitá-los, cada vez mais (1).\n\n(1) Jl 2:13; Rm 8:13.",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s16",
        ref: "Segunda Confissão Helvética, Capítulo 16",
        quote: "Que é a fé? A fé cristã não é opinião e convicção humana, mas confiança extremamente firme, e o claro e inabalável assentimento do espírito, e finalmente a apreensão certíssima da verdade de Deus apresentadas nas Escrituras e no Credo dos Apóstolos, assim como apreensão do próprio Deus, o supremo bem, e especialmente da promessa de Deus e de Cristo, que é o cumprimento de todas as promessas.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s16",
        ref: "Confissão de Fé de Westminster, Capítulo XVI",
        quote: "I. Boas obras são somente aquelas que Deus ordena em sua santa palavra, não as que, sem autoridade dela, são aconselhadas pelos homens movidos de um zelo cego ou sob qualquer outro pretexto de boa intenção.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s75",
        ref: "Catecismo Maior de Westminster, Pergunta 75",
        quote: "Que é santificação?\n\nSantificação é a obra da graça de Deus, pela qual os que Deus escolheu, antes da fundação do mundo, para serem santos, são nesta vida, pela poderosa operação do seu Espírito, aplicando a morte e a ressurreição de Cristo, renovados no homem interior, segundo a imagem de Deus, tendo os germes do arrependimento que conduz à vida e de todas as outras graças salvadoras implantadas em seus corações, e tendo essas graças de tal forma excitadas, aumentadas e fortalecidas, que eles morrem, cada vez mais para o pecado e ressuscitam para novidade de vida.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s7",
        ref: "Confissão de Fé de Westminster, Capítulo VII",
        quote: "I. Tão grande é a distância entre Deus e a criatura, que, embora as criaturas racionais lhe devam obediência como ao seu Criador, nunca poderiam\n\nfruir nada dele como bemaventurança e recompensa, senão por alguma voluntária condescendência da parte de Deus, a qual foi ele servido significar por meio de um pacto.",
      },
    ],
  },
  {
    id: "semana-santa",
    title: "Semana Santa",
    theme: "A cruz e a satisfação de Cristo",
    dates: "Domingo de Ramos, Quinta-feira Santa, Sexta-feira Santa",
    intro: "Na Semana Santa a igreja contempla a obediência passiva e ativa de Cristo. As confissões guardam a centralidade da satisfação: Cristo morreu pelos pecadores, uma vez por todas.",
    lectionary: "Lecionário: Ramos, Quinta e Sexta-feira Santa; Liturgia Comum: domingos e celebrações da Paixão.",
    suggestions: ["Ensine a cruz como justiça e amor de Deus juntos.", "Distinga sacrifício único de Cristo e resposta de gratidão do povo.", "Na Ceia, ligue memória, comunhão e proclamação da morte do Senhor.", "Ensine a entrada triunfal e o Rei manso que reina pela cruz.", "Mostre a Ceia como comunhão com Cristo crucificado e ressuscitado.", "Explique a expiação: Cristo morreu pelos pecadores, em nosso lugar.", "Trabalhe o silêncio do sábado e a espera com esperança.", "Ligue cruz e vida diária: tomar a cruz é seguir o Senhor."],
    teachingNotes: ["Cuidado: não apresentar a cruz como derrota temporária nem como exemplo apenas.", "Pergunta: o que a cruz revela sobre Deus e sobre nós?", "Evite detalhes sensacionalistas do sofrimento; pregue o significado.", "Pergunta: o que a cruz diz sobre o amor de Deus por você?", "Aplique: perdoe como você foi perdoado."],
    excerpts: [
      {
        docId: "belga",
        sectionId: "belga-s21",
        ref: "Confissão Belga, Artigo 21 — A SATISFAÇÃO POR CRISTO",
        quote: "Cremos que Jesus Cristo é um eterno Sumo Sacerdote, segundo a ordem de Melquisedeque, o que Deus confirmou por juramento [1]. Perante seu Pai e para apaziguar-Lhe a ira, Ele se apresentou em nosso nome, por satisfação própria [2], sacrificando-se a si mesmo e derramando seu precioso sangue, para purificação dos nossos pecados [3],…",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s16",
        ref: "Confissão Galicana (La Rochelle), Artigo 16 — A morte de Cristo",
        quote: "IV. A OBRA DA SALVAÇÃO Nós cremos que Deus, ao enviar seu Filho ao mundo, quis mostrar o seu amor e a sua inestimável bondade para conosco ao conduzi-lo à morte e ao ressuscitá-lo, para cumprir toda justiça e para nos adquirir a vida celeste. Jo 3.16; 15.13; 1 Jo 4.9; Rm 4.25; 1 Tm 1.14,15.",
      },
      {
        docId: "dort",
        sectionId: "dort-s2",
        ref: "Cânones de Dort, Cabeça II — A Morte de Cristo e a Redenção do Homem por meio — Dela",
        quote: "1. Deus é não só supremamente misericordioso mas também supremamente justo. E como Ele se revelou em sua Palavra, sua justiça exige que nossos pecados, cometidos contra sua infinita majestade, sejam punidos nesta vida e na futura, em corpo e alma. Não podemos escapar destas punições a menos que seja cumprida a justiça de Deus. 2.",
      },
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s31",
        ref: "Trinta e Nove Artigos da Religião, Artigo XXXI — DA ÚNICA OBLAÇÃO DE CRISTO CONSUMADA NA CRUZ",
        quote: "A oblação uma vez consumada é a perfeita redenção, propiciação e satisfação por todos os pecados, tanto originais como atuais, do mundo inteiro; e não há nenhuma outra satisfação pelos pecados, senão esta unicamente.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s37",
        ref: "Catecismo de Heidelberg, Pergunta 37 — Domingo 15",
        quote: "O que você quer dizer com a palavra \"padeceu\"? R. Que Cristo, em corpo e alma, durante toda a sua vida na terra, mas principalmente no final, suportou a ira de Deus contra os pecados de todo o gênero humano(1).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s40",
        ref: "Catecismo de Heidelberg, Pergunta 40 — Domingo 16",
        quote: "Por que Cristo devia sofrer a morte? R. Porque a justiça e a verdade de Deus(1) exigiam a morte do Filho de Deus; não houve outro meio de pagar nossos pecados (2). (1) Gn 2:17. (2) Rm 8:3,4; Fp 2:8; Hb 2:9,14,15.",
      },
      {
        docId: "frm",
        sectionId: "frm-s18",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, III. A pessoa e a obra de Cristo — 4. O Filho encarnado de Deus foi perfeitamente capaz de nos reconciliar com seu Pai",
        quote: "O homem Jesus Cristo pôde assumir nosso lugar na cruz e pagar o preço do nosso pecado, não por causa de qualquer superioridade a nós, natural ou objetiva, mas porque era perfeitamente obediente a seu Pai e, portanto, sem pecado nenhum.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s25",
        ref: "Breve Catecismo de Westminster, Pergunta 25",
        quote: "Como exerce Cristo as funções de sacerdote? R. Cristo exerce as funções de sacerdote, oferecendo-se a si mesmo uma vez em sacrifício, para satisfazer a justiça divina, reconciliar-nos com Deus e fazendo contínua intercessão por nós. Ref. Hb 9.28; Rm 3.24-26; 10.4; Hb 2.17; 7.25; Is 53.12.",
      },
      {
        docId: "escocesa",
        sectionId: "escocesa-s9",
        ref: "Confissão Escocesa, Capítulo 9",
        quote: "A Morte, a Paixão e o Sepultamento de Cristo [Confessamos] que nosso Senhor Jesus Cristo se ofereceu ao Pai em sacrifício voluntário por nós, [1] que sofreu a contradição dos pecadores, que foi ferido e açoitado pelas nossas transgressões, [2] que, sendo o Cordeiro de Deus puro e inocente [3] foi condenado na presença de um juiz terreno,…",
      },
      {
        docId: "guanabara",
        sectionId: "guanabara-s17",
        ref: "Confissão da Guanabara, Artigo XVI",
        quote: "Cremos que Jesus Cristo é o nosso único Mediador, intercessor e advogado, pelo qual temos acesso ao Pai, e que, justificados no seu sangue, seremos livres da morte, e por ele já reconciliados teremos plena vitória contra a morte.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s44",
        ref: "Catecismo Maior de Westminster, Pergunta 44",
        quote: "Como exerce Cristo as funções de sacerdote? Cristo exerce as funções de sacerdote oferecendo-se a si mesmo uma vez em sacrifício sem mácula, a Deus, para ser a reconciliação pelos pecados do seu povo e fazendo contínua intercessão por ele. Heb. 9:14, 28, e 2:17, e 7:35.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s39",
        ref: "Catecismo de Heidelberg, Pergunta 39",
        quote: "Cristo \"foi crucificado\". Isto tem mais sentido do que morrer de outra maneira?\n\nR. Tem sim, porque pela crucificação tenho certeza de que Ele tomou sobre si (1) a maldição que pesava sobre mim.",
      },
    ],
  },
  {
    id: "pascoa",
    title: "Páscoa",
    theme: "Ressurreição e vida nova",
    dates: "Domingo da Ressurreição e domingos da Páscoa",
    intro: "A Páscoa confessa que Cristo ressuscitou corporalmente e que sua vitória é aplicada aos crentes. Ensinar a ressurreição é ensinar justificação, santificação e esperança da ressurreição dos mortos.",
    lectionary: "Lecionário: Vigília Pascal, Domingo da Ressurreição e domingos da Páscoa.",
    suggestions: ["Mostre os proveitos da ressurreição: justiça, vida nova e garantia futura.", "Ligue batismo e vida nova sem separar sinal e realidade.", "Consolide os enlutados com a esperança corporal, não apenas espiritual.", "Ensine a ressurreição do corpo, não só imortalidade da alma.", "Mostre Cristo ressuscitado aparecendo aos discípulos com paz.", "Ligue Páscoa e batismo: mortos e ressuscitados com Cristo.", "Trabalhe esperança no luto com a vitória sobre a morte.", "Use os domingos da Páscoa para ensinar a nova criação."],
    teachingNotes: ["Cuidado: ressurreição não é metáfora de recomeço pessoal.", "Pergunta: como a ressurreição muda nossa semana comum?", "Cuidado: não trate a ressurreição como símbolo apenas.", "Pergunta: como a ressurreição muda seu medo da morte?", "Aplique: console alguém enlutado com essa esperança."],
    excerpts: [
      {
        docId: "escocesa",
        sectionId: "escocesa-s10",
        ref: "Confissão Escocesa, Capítulo 10 — A Ressurreição",
        quote: "Visto que era impossível que as dores da morte pudessem reter cativo o Autor da vida, [1] cremos sem nenhuma dúvida que nosso Senhor Jesus Cristo foi crucificado morto e sepultado, o qual desceu ao inferno, ressuscitou para nossa justificação [2] e para a destruição daquele que era o autor do pecado, e nos trouxe de novo a vida, a nós…",
      },
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s4",
        ref: "Trinta e Nove Artigos da Religião, Artigo IV — DA RESSURREIÇÃO DE CRISTO",
        quote: "Cristo verdadeiramente ressurgiu dos mortos e tomou de novo o seu corpo, com carne, ossos e tudo o mais pertencente à perfeição da natureza humana; com o que subiu ao Céu, e lá está assentado, até que volte a julgar todos os homens, no último dia.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s45",
        ref: "Catecismo de Heidelberg, Pergunta 45 — Domingo 17",
        quote: "Que importância tem, para nós, a ressurreição de Cristo? R. Primeiro: pela ressurreição, Ele venceu a morte, para que nós pudéssemos participar da justiça, que Ele conquistou por sua morte (1). Segundo: nos também, por seu poder, somos ressuscitados para a nova vida (2).",
      },
      {
        docId: "frm",
        sectionId: "frm-s19",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, III. A pessoa e a obra de Cristo — 5. A natureza da ressurreição do corpo de Cristo",
        quote: "Depois de dois dias na sepultura, Jesus de Nazaré ressurgiu dos mortos com a natureza humana transformada, mas ainda reconhecível. Seu corpo ressurreto era capaz de transcender as leis naturais da física, mas conservava ainda suas propriedades físicas.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s28",
        ref: "Breve Catecismo de Westminster, Pergunta 28",
        quote: "Em que consiste a exaltação de Cristo? R. A exaltação de Cristo consiste em Ele ressurgir dos mortos no terceiro dia; em subir ao Céu e estar sentado à mão direita de Deus Pai, e em vir para julgar o mundo no último dia. Ref. 1Co 15.4; Ef 1.20-21; At 17.31.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s38",
        ref: "Breve Catecismo de Westminster, Pergunta 38 ressurreição?",
        quote: "Quais são as bênçãos que os fieis recebem de Cristo na R. Na ressurreição, os fieis, sendo ressuscitados em glória, serão publicamente reconhecidos e absolvidos no dia de juízo, e tornados perfeitamente felizes no pleno gozo de Deus por toda a eternidade. Ref. 1Co 15.43; Mt 10.32; 25.34; Sl 16.11.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s17",
        ref: "Confissão Galicana (La Rochelle), Artigo 17 — A nossa reconciliação",
        quote: "Nós cremos que, pelo sacrifício único que o Senhor Jesus ofereceu sobre a cruz, somos reconciliados com Deus, a fim de sermos tomados por justos diante dEle e considerados como tais. Nós não podemos, com efeito, serlhe agradáveis e participar de sua adoção, a menos que Ele nos perdoe os erros e os enterre.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s32",
        ref: "Confissão de Fé de Westminster, Capítulo XXXII — DO ESTADO DO HOMEM DEPOIS DA",
        quote: "MORTE E DA RESSURREIÇÃO DOS MORTOS I. Os corpos dos homens, depois da morte, convertem-se em pó e vêm a corrupção; mas as suas almas (que nem morrem nem dormem), tendo uma substância imortal, voltam imediatamente para Deus que as deu.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s52",
        ref: "Catecismo Maior de Westminster, Pergunta 52",
        quote: "Como foi Cristo exaltado na sua ressurreição? Cristo foi exaltado na sua ressurreição em não ter visto a corrupção na morte (pela qual não era possível que Ele fosse retido), e o mesmo corpo em que sofrera, com as suas propriedades essenciais (sem a mortalidade e outras enfermidades comuns a esta vida), tendo realmente unido à sua alma,…",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s73",
        ref: "Catecismo Maior de Westminster, Pergunta 73",
        quote: "Como justifica a fé o pecador diante de Deus?\n\nA fé justifica o pecador diante de Deus, não por causa das outras graças que sempre a acompanham, nem por causa das boas obras que são os frutos dela, nem como se fosse a graça da fé, ou qualquer ato dela, que lhe é imputado para a justificação; mas unicamente porque a fé é o instrumento pelo qual o pecador recebe e aplica a si Cristo e a sua justiça.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s64",
        ref: "Catecismo de Heidelberg, Pergunta 64",
        quote: "Mas essa doutrina não faz com que os homens se tornem descuidosos e ímpios?\n\nR. Não, pois é impossível que aqueles que estão implantados em Cristo, por verdadeira fé, deixem de produzir frutos de gratidão (1).",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s77",
        ref: "Catecismo Maior de Westminster, Pergunta 77",
        quote: "Em que difere a justificação da santificação?\n\nAinda que a santificação seja inseparavelmente unida com a justificação, contudo elas diferem nisto: na justificação Deus imputa a justiça de Cristo, e na santificação o seu Espírito infunde a graça e dá forças para a exercer.",
      },
      {
        docId: "belga",
        sectionId: "belga-s27",
        ref: "Confissão Belga, Artigo 27",
        quote: "A IGREJA CATÓLICA OU UNIVERSAL\n\nCremos e confessamos uma só igreja católica ou universal [1]. Ela é uma santa congregação e assembléia [2] dos verdadeiros crentes em Cristo, que esperam toda a sua salvação de Jesus Cristo [3], lavados pelo sangue dEle, santificados e selados pelo Espírito Santo [4].",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s25",
        ref: "Confissão de Fé de Westminster, Capítulo XXV",
        quote: "I. A Igreja Católica ou Universal, que é invisível, consta do número total dos eleitos que já foram, dos que agora são e dos que ainda serão reunidos em um só corpo sob Cristo, seu cabeça; ela é a esposa, o corpo, a plenitude daquele que cumpre tudo em todas as coisas.",
      },
      {
        docId: "belga",
        sectionId: "belga-s28",
        ref: "Confissão Belga, Artigo 28",
        quote: "Esta santa assembléia é a congregação daqueles que são salvos, e fora dela não há salvação [1]. Cremos, então, que ninguém, qualquer que seja a posição ou qualidade, deve viver afastado dela e contentar-se com sua própria pessoa.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s26",
        ref: "Confissão de Fé de Westminster, Capítulo XXVI",
        quote: "I. Todos os santos que pelo seu Espírito e pela fé estão unidos a Jesus Cristo, seu Cabeça, têm com Ele comunhão nas suas graças, nos seus sofrimentos, na sua morte, na sua ressurreição e na sua glória, e, estando unidos uns aos outros no amor, participam dos mesmos dons e graças e estão obrigados ao cumprimento dos deveres públicos e particulares que contribuem para o seu mútuo proveito, tanto no homem interior como no exterior.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s55",
        ref: "Catecismo Maior de Westminster, Pergunta 55",
        quote: "Como faz Cristo a sua intercessão?\n\nCristo faz a sua intercessão apresentando-se em nossa natureza continuamente perante o Pai no céu, pelo mérito da sua obediência e sacrifício cumpridos na terra, declarando ser a Sua vontade que seja aplicado a todos os crentes respondendo a todas acusações contra eles; adquirindo-lhes paz de consciência, não obstante as faltas diárias, dandolhes acesso com confiança ao trono da graça e aceitação das suas pessoas e serviços.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s50",
        ref: "Catecismo de Heidelberg, Pergunta 50",
        quote: "Por que se acrescenta: \"e está sentado à direita de Deus\"?\n\nR. Porque Cristo subiu ao céu para mani festar-se, lá mesmo, como o Cabeça de sua igreja cristã(1) e para governar tudo em nome de seu Pai (2).",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s54",
        ref: "Catecismo Maior de Westminster, Pergunta 54",
        quote: "Como é Cristo exaltado em sentar-se à destra de Deus?\n\nCristo é exaltado em sentar-se à destra de Deus, em ser Ele, como Deushomem, elevado ao mais alto favor de Deus o Pai, tendo toda a plenitude de gozo, glória e poder sobre todas as coisas no céu e na terra; em reunir e defender a sua Igreja e subjugar os seus inimigos; em fornecer aos seus ministros e ao seu povo dons e graças e em fazer intercessão por eles.",
      },
      {
        docId: "belga",
        sectionId: "belga-s26",
        ref: "Confissão Belga, Artigo 26",
        quote: "Cremos que nenhum acesso temos a Deus, senão pelo único Mediador [1] e Advogado Jesus Cristo, o Justo [2]. Porque Ele se tornou homem e uniu as naturezas divina e humana, para que nós, homens, tivéssemos acesso à majestade divina [3].",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s75",
        ref: "Catecismo de Heidelberg, Pergunta 75",
        quote: "Como a santa ceia ensina e garante que você tem parte no único sacrifício de Cristo na cruz e em todos os seus benefícios?\n\nR. Da seguinte maneira: Cristo me mandou, assim como a todos os fiéis, comer do pão partido e beber do cálice, em sua memória.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s93",
        ref: "Breve Catecismo de Westminster, Pergunta 93",
        quote: "Quais são os sacramentos do Novo Testamento?\n\nR. Os sacramentos do Novo Testamento são o Batismo e a Ceia do Senhor.\n\nRef. At 10.47-48; 1Co 11.23-26.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s161",
        ref: "Catecismo Maior de Westminster, Pergunta 161",
        quote: "Como os sacramentos se tornam meios eficazes da salvação? Os sacramentos tornam-se meios eficazes da salvação, não porque tenham qualquer poder em si, nem qualquer virtude derivada da piedade ou da intenção de quem os administra, mas unicamente pela operação do Espírito Santo e pela bênção de Cristo que os instituiu.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s47",
        ref: "Catecismo de Heidelberg, Pergunta 47",
        quote: "Cristo, então, não está conosco até o fim do mundo, como nos prometeu(1)?\n\nR. Cristo é verdadeiro homem e verdadeiro Deus. Segundo sua natureza humana não está agora na terra (2) , mas segundo sua divindade, majestade, graça e Espirito jamais se afasta de nós (3).",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s56",
        ref: "Catecismo Maior de Westminster, Pergunta 56",
        quote: "Como há de ser Cristo exaltado em vir segunda vez para julgar o\n\nCristo há de ser exaltado na sua vinda para julgar o mundo, em que, tendo sido injustamente julgado e condenado pelos homens maus, virá segunda vez no último dia com grande poder e na plena manifestação da sua glória e da do seu Pai, com todos os seus santos e anjos, com brado, com voz de arcanjo e com a trombeta de Deus, para julgar o mundo em retidão.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s48",
        ref: "Catecismo de Heidelberg, Pergunta 48",
        quote: "Mas se a natureza humana não está em todo lugar onde a natureza divina está, as duas naturezas de Cristo não são separadas uma da outra?\n\nR. De maneira nenhuma; a natureza divina de Cristo não pode ser limitada e está presente em todo lugar.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s29",
        ref: "Breve Catecismo de Westminster, Pergunta 29",
        quote: "Como nos tornamos participantes da redenção adquirida\n\nR. Tornamo-nos participantes da redenção adquirida por Cristo pela eficaz aplicação dela a nós pelo Seu Santo Espírito.",
      },
    ],
  },
  {
    id: "ascensao-pentecostes",
    title: "Ascensão e Pentecostes",
    theme: "Cristo exaltado e o Espírito derramado",
    dates: "Ascensão (40 dias após a Páscoa) e Pentecostes (50 dias)",
    intro: "A Ascensão confessa Cristo entronizado e intercedendo; Pentecostes confessa o Espírito que aplica a redenção, reúne a igreja e capacita para testemunho.",
    lectionary: "Lecionário: Ascensão e Pentecostes; Liturgia Comum: domingos de maio/junho conforme o ano.",
    suggestions: ["Ensine a sessão de Cristo à direita do Pai como governo presente.", "Mostre o Espírito como pessoa divina, não força impessoal.", "Ligue Pentecostes, pregação, batismo e vida comum da igreja.", "Ensine Cristo à direita do Pai intercedendo pela igreja.", "Mostre o Espírito como pessoa divina, não força impessoal.", "Ligue Pentecostes e missão: o Espírito capacita testemunhas.", "Trabalhe dons do Espírito para edificação, com ordem e amor.", "Ensine a igreja como templo do Espírito Santo."],
    teachingNotes: ["Cuidado: não buscar o Espírito separado de Cristo e da Palavra.", "Pergunta: que dons o Espírito deu para servir, não para exibição?", "Evite buscar experiências acima da Palavra.", "Pergunta: onde você precisa do consolo do Espírito hoje?", "Aplique: ore pelo avivamento da igreja local."],
    excerpts: [
      {
        docId: "escocesa",
        sectionId: "escocesa-s11",
        ref: "Confissão Escocesa, Capítulo 11 — A Ascensão",
        quote: "Não duvidamos, de modo nenhum, que exatamente o mesmo corpo que nasceu da Virgem, foi crucificado, morto e sepultado, e que ele ressurgiu e subiu aos céus, para cumprimento de todas as coisas, [1] onde em nosso nome e para a nossa consolação recebeu todo o poder no céu e na terra, [2] onde ele está sentado, à destra do Pai, tendo sido…",
      },
      {
        docId: "escocesa",
        sectionId: "escocesa-s12",
        ref: "Confissão Escocesa, Capítulo 12 — A Fé no Espírito Santo",
        quote: "Esta fé e a sua certeza não procedem da carne e do sangue, isto é, de uma faculdade natural que há em nós, mas são a inspiração do Espírito Santo, [1] que nós confessamos ser Deus, igual com o Pai e com seu Filho, [2] que nos santifica e nos conduz em toda verdade pela sua operação, sem o qual permaneceríamos para sempre inimigos de Deus…",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s46",
        ref: "Catecismo de Heidelberg, Pergunta 46 — Domingo 18",
        quote: "O que você quer dizer com as palavras: \"subiu ao céu\"? R. Que Cristo, à vista de seus discípulos, foi elevado da terra ao céu(1) e lá esta para nosso bem (2) , até que volte para julgar os vivos e os mortos (3). (1) Mt 16:19; Lc 24:51; At 1:9. (2) Rm 8:34; Ef 4:10; Cl 3:1; Hb 4:14; Hb 7:24,25; Hb 9:24. (3) Mt 24:30; At 1:11.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s49",
        ref: "Catecismo de Heidelberg, Pergunta 49 — Domingo 18",
        quote: "Que importância tem, para nós, a ascensão de Cristo? R. Primeiro: Ele é, no céu, nosso Advogado junto a seu Pai(1). Segundo: em Cristo temos nossa carne no céu, como garantia segura de que Ele, como nosso Cabeça, também nos levará para si, como seus membros (2).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s53",
        ref: "Catecismo de Heidelberg, Pergunta 53 — Domingo 20",
        quote: "O que você crê sobre o Espírito Santo? R. Primeiro: creio que Ele é verdadeiro e eterno Deus com o Pai e o Filho (1). Segundo: que Ele foi dado também a mim (2). Por uma verdadeira fé, Ele me torna participante de Cristo e de todos os seus benefícios (3). Ele me fortalece (4) e fica comigo para sempre (4).",
      },
      {
        docId: "belga",
        sectionId: "belga-s11",
        ref: "Confissão Belga, Artigo 11 — O ESPÍRITO SANTO É DEUS",
        quote: "Cremos e confessamos, também, que o Espírito Santo procede do Pai e do Filho, desde a eternidade. Ele não foi feito, nem criado, nem gerado; mas procede de ambos [1].",
      },
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s5",
        ref: "Trinta e Nove Artigos da Religião, Artigo V — DO ESPÍRITO SANTO",
        quote: "O Espírito Santo, procedente do Pai e do Filho, é da mesma substância, majestade e glória que o Pai e o Filho, verdadeiro e eterno Deus.",
      },
      {
        docId: "frm",
        sectionId: "frm-s22",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, IV. A pessoa e a obra do Espírito Santo — 3. O envio do Espírito Santo em Pentecostes",
        quote: "A vinda do Espírito Santo em Pentecostes foi o início de uma nova obra de Deus na vida dos crentes, que levou à fundação da igreja cristã. Os dons revelacionais extraordinários concedidos naquela época eram sinais singulares do início de uma era messiânica e não podem ser automaticamente reivindicados nem exigidos como prova decisiva do…",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s30",
        ref: "Breve Catecismo de Westminster, Pergunta 30 — Cristo?",
        quote: "Como nos aplica o Espírito a redenção adquirida por R. O Espírito aplica-nos a redenção adquirida por Cristo, operando em nós a fé, e unindo-nos a Cristo por meio dela em nossa vocação eficaz. Ref. Gl 2.20; Ef 2.8; 1Co 12.12-13.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s53",
        ref: "Catecismo Maior de Westminster, Pergunta 53",
        quote: "Como foi Cristo exaltado na sua ascensão? Cristo foi exaltado na sua ascensão em ter, depois da sua ressurreição, aparecido muitas vezes aos seus apóstolos e conversado com eles, falandolhes das coisas pertencentes ao seu reino, impondo-lhes.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s6",
        ref: "Breve Catecismo de Westminster, Pergunta 6",
        quote: "Quantas pessoas há na Divindade?\n\nR. Há três pessoas na Divindade: o Pai, o Filho e o Espírito Santo, e estas três são um Deus, da mesma substância, iguais em poder e glória.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s25",
        ref: "Catecismo de Heidelberg, Pergunta 25",
        quote: "Por que você fala de três Pessoas: Pai, Filho e Espírito Santo, visto que há um só Deus (1) ?\n\nR. Porque Deus se revelou, em sua Palavra, de tal maneira que estas três Pessoas distintas são o único, verdadeiro e eterno Deus (2).",
      },
      {
        docId: "belga",
        sectionId: "belga-s8",
        ref: "Confissão Belga, Artigo 8",
        quote: "A TRINDADE: UM SÓ DEUS, TRÊS PESSOAS\n\nConforme esta verdade e esta palavra de Deus, cremos em um só Deus [1], que é um único ser, em que há três Pessoas: o Pai, o Filho e o Espírito Santo [2].",
      },
    ],
  },
  {
    id: "tempo-comum",
    title: "Tempo Comum e Trindade",
    theme: "Deus Trino, igreja e vida cristã",
    dates: "Domingo da Trindade e domingos após Pentecostes",
    intro: "O Tempo Comum é a escola longa da vida cristã: conhecer o Deus Trino, crescer em santificação, orar, guardar o Dia do Senhor e viver a lei como gratidão.",
    lectionary: "Lecionário: domingos após Pentecostes; Liturgia Comum: ensino bíblico mensal e catecismo em rotação.",
    suggestions: ["Ensine a Trindade a partir do batismo e da bênção, não como enigma abstrato.", "Use os Dez Mandamentos como caminho de gratidão.", "Forme hábitos: Palavra, oração, Ceia, comunhão e serviço.", "Divida o período em blocos: Trindade, criação, Palavra, fé, santificação, lei, oração, igreja, vocação e missão.", "Percorra os Dez Mandamentos e o Pai Nosso em séries de semanas.", "Use o catecismo em rotação para cobrir a doutrina ao longo dos meses.", "Ensine mordomia, família e trabalho como parte da vida cristã.", "Feche o período preparando a igreja para Cristo Rei e o Advento."],
    teachingNotes: ["Cuidado: vida cristã não é moralismo; é fruto da união com Cristo.", "Pergunta: que prática simples sustenta nossa fé neste mês?", "Cuidado: Tempo Comum não é tempo vazio; é a escola longa da fé.", "Pergunta: que doutrina sua igreja mais precisa reaprender?", "Aplique: escolha um bloco por mês e ensine com constância."],
    excerpts: [
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s1",
        ref: "Trinta e Nove Artigos da Religião, Artigo I — DA FÉ NA SANTÍSSIMA TRINDADE",
        quote: "Há um único Deus, vivo e verdadeiro, eterno, sem corpo, indivisível, não sujeito à paixões, de infinito poder, sabedoria e bondade; Criador e Sustentador de todas as coisas visíveis e invisíveis. E na unidade desta Divindade há três Pessoas, da mesma substância, poder e eternidade: o Pai, o Filho e o Espírito Santo.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s2",
        ref: "Confissão de Fé de Westminster, Capítulo II — DE DEUS E DA SANTÍSSIMA TRINDADE",
        quote: "I. Há um só Deus vivo e verdadeiro, o qual é infinito em seu ser e perfeições. Ele é um espírito puríssimo, invisível, sem corpo, membros ou paixões; é imutável, imenso, eterno, incompreensível, - onipotente, onisciente, santíssimo, completamente livre e absoluto, fazendo tudo para a sua própria glória e segundo o conselho da sua própria…",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s24",
        ref: "Catecismo de Heidelberg, Pergunta 24 — Domingo 8",
        quote: "Como se divide este Credo? R. Em três partes. A primeira trata de Deus Pai e da nossa criação. A segunda de Deus Filho e da nossa salvação. A terceira de Deus Espírito Santo e da nossa santificação.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s54",
        ref: "Catecismo de Heidelberg, Pergunta 54 — Domingo 21",
        quote: "O que você crê sobre \"a santa igreja universal de Cristo\"? R. Creio que o Filho de Deus (1) reúne, protege e conserva (2) , dentre todo o gênero humano (3) , sua comunidade (4) eleita para a vida eterna (5). Isto Ele fez por seu Espírito e sua Palavra (6) , na unidade da verdadeira fe (7) , desde o princípio do mundo até o fim (8).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s86",
        ref: "Catecismo de Heidelberg, Pergunta 86 — Domingo 32",
        quote: "Visto que fomos libertados de nossa miséria, por Cristo, sem mérito algum de nossa parte, somente pela graça, por que ainda devemos fazer boas obras? R.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s13",
        ref: "Confissão de Fé de Westminster, Capítulo XIII — DA SANTIFICAÇÃO",
        quote: "I. Os que são eficazmente chamados e regenerados, tendo criado em si um novo coração e um novo espírito, são além disso santificados real e pessoalmente, pela virtude da morte e ressurreição de Cristo, pela sua palavra e pelo seu Espírito, que neles habita; o domínio do corpo do pecado é neles todo destruído, as suas várias…",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s21",
        ref: "Confissão de Fé de Westminster, Capítulo XXI — DO CULTO RELIGIOSO E DO DOMINGO",
        quote: "I. A luz da natureza mostra que há um Deus que tem domínio e soberania sobre tudo, que é bom e faz bem a todos, e que, portanto, deve ser temido, amado, louvado, invocado, crido e servido de todo o coração, de toda a alma e de toda a força; mas o modo aceitável de adorar o verdadeiro Deus é instituído por ele mesmo e tão limitado pela…",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s23",
        ref: "Segunda Confissão Helvética, Capítulo 23 — Das orações da Igreja, do cântico e das horas canônicas",
        quote: "Vernáculo. Certo é que se permite a quem quer que seja orar em particular em qualquer língua que entenda, mas as orações públicas nas reuniões de culto devem ser feitas em vernáculo, a língua conhecida do povo. Oração.",
      },
      {
        docId: "frm",
        sectionId: "frm-s52",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, VIII. A Igreja — 3. A adoração a Deus",
        quote: "A responsabilidade primária da igreja é a adoração a Deus. A natureza e o conteúdo dessa 16 adoração são determinados pelo próprio Deus, conforme nos são revelados na Escritura. A adoração deve incluir o cântico de louvor a Deus, a leitura e a pregação da Escritura e a oração.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s20",
        ref: "Confissão Galicana (La Rochelle), Artigo 20",
        quote: "Nós cremos que Deus nos faz participar desta justiça (art.18) pela fé somente, porque ele disse que Jesus Cristo sofreu para obter nossa salvação, para que todo aquele que nEle crê não pereça.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s19",
        ref: "Confissão de Fé de Westminster, Capítulo XIX",
        quote: "I. Deus deu a Adão uma lei como um pacto de obras. Por este pacto Deus o obrigou, bem como toda sua posteridade, a uma obediência pessoal, inteira, exata e perpétua; prometeu-lhe a vida sob a condição dele cumprir com a lei e o ameaçou com a morte no caso dele violá-la; e dotou-o com o poder e capacidade de guardá-la.",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s12",
        ref: "Segunda Confissão Helvética, Capítulo 12",
        quote: "A vontade de Deus nos é exposta na lei de Deus. Ensinamos que a vontade de Deus nos é exposta na Lei de Deus: o que ele quer ou não quer que façamos, o que é bom e justo, ou o que é mau e injusto.",
      },
      {
        docId: "belga",
        sectionId: "belga-s25",
        ref: "Confissão Belga, Artigo 25",
        quote: "Cremos que as cerimônias e figuras da lei terminaram com a vinda de Cristo e que, assim, todas as sombras chegaram ao fim [1]. Por isso, os cristãos não devem mais usá-las.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s116",
        ref: "Catecismo de Heidelberg, Pergunta 116",
        quote: "Por que a oração e necessária aos cristãos?\n\nR. Porque a oração é a parte principal da gratidão, que Deus requer de nós (1). Além disto, Deus quer conceder sua graça e seu Espírito Santo somente aos que continuamente Lhe pedem e agradecem, de todo o coração (2).",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s103",
        ref: "Catecismo de Heidelberg, Pergunta 103",
        quote: "O que Deus ordena no quarto mandamento?\n\nR. Primeiro: o ministério do Evangelho e as escolas cristãs devem ser mantidos (1) , e eu devo reunir-me fielmente com o povo de Deus, especialmente no dia de descanso (2) , para conhecer a palavra de Deus (3) , para participar dos sacramentos (4) , para invocar publicamente ao Senhor\n\nDeus (5) e para praticar a caridade cristã para com os necessitados (6).",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s144",
        ref: "Catecismo Maior de Westminster, Pergunta 144",
        quote: "Quais são os deveres exigidos no nono mandamento? Os deveres exigidos no nono mandamento são: conservar e promover a verdade entre os homens e a boa reputação de nosso próximo, assim como a nossa; evidenciar e manter a verdade, e de coração, sincera, livre, clara e plenamente falar a verdade, somente a verdade, em questões de julgamento e justiça e em todas as mais coisas, quaisquer que sejam; considerar caridosamente os nossos semelhantes; amar, desejar e ter regozijo pela sua boa reputação;entristecer-nos pelas suas fraquezas e encobri-las, e mostrar franco reconhecimento dos seus dons e graças; defender sua inocência; receber prontamente boas informações a seu respeito e rejeitar as que são maldizentes, lisonjeadoras e caluniadoras; prezar e cuidar de nossa boa reputação e defendê-la quando for necessário; cumprir as promessas lícitas; empenhar e praticar tudo o que é verdadeiro, honesto, amável e de boa fama.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s195",
        ref: "Catecismo Maior de Westminster, Pergunta 195",
        quote: "O que pedimos na sexta petição? Na sexta petição, que é: “Não nos deixes cair em tentação, mas livra-nos do mal” - reconhecendo que o mui sábio, justo e gracioso Deus, por diversos fins, santos e justos, pode dispor as coisas de maneira que sejamos assaltados, frustrados e feitos por algum tempo cativos pelas tentações; que\n\nSatanás, o mundo e a carne estão prontos e são poderosos para nos desviar e enlaçar, que nós, depois do perdão de nossos pecados, devido à nossa corrupção, fraqueza e falta de vigilância, estamos, não somente sujeitos a ser tentados e dispostos a nos expor às tentações, mas também, de nós mesmos, incapazes e indispostos para lhes resistir, sair ou tirar proveito delas: e que somos dignos de ser deixados sob o seu poder -, pedimos que Deus de tal forma reja o mundo e tudo o que nele há, subjugue a carne, restrinja a Satanás, disponha tudo, conceda e abençoe todos os meios de graça e nos desperte à vigilância no seu uso; que nós e todo o seu povo sejamos guardados, pela sua providência, de sermos tentados ao pecado; ou que, quando tentados, sejamos poderosamente sustentados pelo Espírito, e habilitados a ficar firmes na hora da tentação; ou, quando, fracassados, sejamos levantados novamente, recuperados da queda, e que façamos dela uso e proveito santos; que a nossa santificação e salvação sejam aperfeiçoadas, Satanás calcado aos nossos pés e nós inteiramente libertados o pecado, da tentação e de todo o mal, para sempre.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s25",
        ref: "Confissão Galicana (La Rochelle), Artigo 25",
        quote: "V. A IGREJA E SUA NATUREZA\n\nPorque nós conhecemos Jesus Cristo e todas as suas graças somente pelo Evangelho, cremos que a ordem da Igreja, a qual foi estabelecida por Cristo, deve ser sagrada e inviolável, e que, por conseguinte, a Igreja não pode se manter sem que haja pastores encarregados de a ensinar.",
      },
      {
        docId: "frm",
        sectionId: "frm-s43",
        ref: "FRM, VII. As Escrituras Sagradas — 4. As Escrituras são aplicadas por Deus, o Espírito Santo",
        quote: "Deus traz para si homens e mulheres pela pregação da sua Palavra. O Espírito Santo usa a pregação, o ensino e o estudo das Escrituras para nos tornar sábios para a salvação mediante a fé em Cristo Jesus e para nos dar a mente dele.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s3",
        ref: "Breve Catecismo de Westminster, Pergunta 3",
        quote: "Qual é a coisa principal que as Escrituras nos ensinam?\n\nR. A coisa principal que as Escrituras nos ensinam é o que o homem deve crer acerca de Deus, o dever que Deus requer do homem.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s98",
        ref: "Breve Catecismo de Westminster, Pergunta 98",
        quote: "O que é Oração?\n\nR. A Oração é um santo oferecimento dos nossos desejos a Deus, por coisas conformes com a sua vontade, em nome de Cristo, com a confissão dos nossos pecados, e um agradecido reconhecimento das suas misericórdias.",
      },
    ],
    subtopics: [
          {
                "title": "Trindade e conhecimento de Deus",
                "period": "Domingo da Trindade e primeiras semanas",
                "intro": "Ensine quem Deus é antes de ensinar o que fazer: um só Deus em três pessoas, conhecido pela Escritura e confessado no batismo e na bênção.",
                "suggestions": [
                      "Comece pelo Credo: Pai criador, Filho redentor, Espírito santificador.",
                      "Mostre que a Trindade aparece na oração, no batismo e na bênção, não só na doutrina.",
                      "Evite analogias que dividem Deus em partes ou fazem das pessoas máscaras."
                ],
                "excerpts": [
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s3",
                            "ref": "Segunda Confissão Helvética, Capítulo 3 — De Deus, sua unidade e Trindade",
                            "quote": "Deus é uno. Cremos e ensinamos que Deus é um em essência ou natureza, subsistindo por si mesmo, todo suficiente em si mesmo, invisível, incorpóreo, imenso, eterno, criador de todas as coisas, visíveis e invisíveis, o supremo-bem, vivo, vivificador e preservador de todas as coisas, onipotente e supremamente sábio, clemente ou misericordioso, justo e verdadeiro."
                      },
                      {
                            "docId": "galicana",
                            "sectionId": "galicana-s6",
                            "ref": "Confissão Galicana (La Rochelle), Artigo 6 — A Trindade",
                            "quote": "Esta Escritura Santa ensina-nos que na única e simples essência divina que confessamos, há três Pessoas, O Pai, o Filho e o Santo Espírito: O Pai é a primeira causa, princípio e origem de todas as coisas. O Filho, a sua Palavra e sabedoria eterna. O Espírito Santo, a sua virtude, poder e eficácia."
                      },
                      {
                            "docId": "frm",
                            "sectionId": "frm-s7",
                            "ref": "Declaração de Fé da Fraternidade Reformada Mundial, I. A doutrina de Deus — 5. O Pai, o Filho e o Espírito Santo formam uma Trindade de pessoas iguais",
                            "quote": "Em Jesus Cristo, Deus se revela como uma Trindade de pessoas, tornando o cristianismo singular entre as religiões monoteístas do mundo. Deus não é uma mônada solitária, mas uma Trindade de Pai, Filho e Espírito Santo, os quais vivem em comunhão pessoal para sempre."
                      },
                      {
                            "docId": "belga",
                            "sectionId": "belga-s8",
                            "ref": "Confissão Belga, Artigo 8",
                            "quote": "A TRINDADE: UM SÓ DEUS, TRÊS PESSOAS Conforme esta verdade e esta palavra de Deus, cremos em um só Deus [1], que é um único ser, em que há três Pessoas: o Pai, o Filho e o Espírito Santo [2]. Estas são, realmente e desde a eternidade, distintas conforme os atributos próprios de cada Pessoa. O Pai é a causa, a origem e o princípio de todas as coisas visíveis e invisíveis [3]."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s25",
                            "ref": "Catecismo de Heidelberg, Pergunta 25 — Domingo 8",
                            "quote": "Por que você fala de três Pessoas: Pai, Filho e Espírito Santo, visto que há um só Deus (1) ? R. Porque Deus se revelou, em sua Palavra, de tal maneira que estas três Pessoas distintas são o único, verdadeiro e eterno Deus (2). (1) Dt 6:4; Is 44:6; Is 45:5; 1Co 8:4,6; Ef 4:5,6."
                      },
                      {
                            "docId": "breve-catecismo",
                            "sectionId": "breve-catecismo-s6",
                            "ref": "Breve Catecismo de Westminster, Pergunta 6",
                            "quote": "Quantas pessoas há na Divindade? R. Há três pessoas na Divindade: o Pai, o Filho e o Espírito Santo, e estas três são um Deus, da mesma substância, iguais em poder e glória. Ref. Mt 3.16-17; 28.19; 2Co 13.13; Jo 1.1; 3.18; At 5.3-4; Hb 1.3; Jo 10.30."
                      }
                ]
          },
          {
                "title": "Criação e providência",
                "period": "Semanas após a Trindade",
                "intro": "Deus fez todas as coisas e governa todas as coisas. O Tempo Comum ensina gratidão pela criação e confiança na providência no trabalho, na família e no sofrimento.",
                "suggestions": [
                      "Ligue criação e mordomia: o mundo é de Deus, somos administradores.",
                      "Ensine providência sem fatalismo: Deus usa meios, oração e trabalho.",
                      "Nos dias difíceis, a providência é consolo, não explicação fria de cada dor."
                ],
                "excerpts": [
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s4",
                            "ref": "Confissão de Fé de Westminster, Capítulo IV — DA CRIAÇÃO",
                            "quote": "I. Ao princípio aprouve a Deus o Pai, o Filho e o Espírito Santo, para a manifestação da glória do seu eterno poder, sabedoria e bondade, criar ou fazer do nada, no espaço de seis dias, e tudo muito bom, o mundo e tudo o que nele há, visíveis ou invisíveis. Rom. 9:36; Heb. 1:2; João 1:2-3, Rom. 1:20; Sal. 104:24; Jer. 10: 12; Gen. 1; At. 17:24; Col. 1: 16; Exo. 20: 11. II."
                      },
                      {
                            "docId": "belga",
                            "sectionId": "belga-s12",
                            "ref": "Confissão Belga, Artigo 12 — A CRIAÇÃO DO MUNDO; OS ANJOS",
                            "quote": "Cremos que o Pai, por seu Verbo - quer dizer: por seu Filho -, criou, do nada, o céu, a terra e todas as criaturas, quando bem Lhe aprouve [1]. A cada criatura Ele deu sua própria natureza e forma e sua própria função para servir ao seu Criador."
                      },
                      {
                            "docId": "belga",
                            "sectionId": "belga-s13",
                            "ref": "Confissão Belga, Artigo 13 — A PROVIDÊNCIA DE DEUS",
                            "quote": "Cremos que o bom Deus, depois de ter criado todas as coisas, não as abandonou, nem as entregou ao acaso ou a sorte [1], mas que as dirige e governa conforme sua santa vontade, de tal maneira que neste mundo nada acontece sem sua determinação [2]. Contudo, Deus não é o autor, nem tem culpa do pecado que se comete [3]."
                      },
                      {
                            "docId": "galicana",
                            "sectionId": "galicana-s8",
                            "ref": "Confissão Galicana (La Rochelle), Artigo 8 — A providência de Deus",
                            "quote": "Nós cremos não somente que Deus criou todas as coisas, mas que ele as governa e as conduz, dispondo tudo o que acontece no mundo e dirigindo tudo segundo sua vontade. Certamente nós não cremos que Deus seja o autor do mal ou que alguma culpa lhe possa ser atribuída, porque, ao contrário, sua vontade é a regra soberana e infalível de toda a retidão e verdadeira justiça."
                      },
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s6",
                            "ref": "Segunda Confissão Helvética, Capítulo 6 — Da providência de Deus",
                            "quote": "Todas as coisas são governadas pela providência de Deus. Cremos que tudo o que há no céu e na terra, e em todas as criaturas, é preservado e governado pela providência deste Deus sábio, eterno e onipotente. Davi o testifica e diz: “Excelso é o Senhor acima de todas as nações, e a sua glória acima dos céus."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s27",
                            "ref": "Catecismo de Heidelberg, Pergunta 27 — Domingo 10",
                            "quote": "O que é a providência de Deus? R. É a força Todo-Poderoso e presente (1) , com que Deus, pela sua mão, sustenta e governa o céu, a terra e todas as criaturas (2). Assim, ervas e plantas, chuva e seca (3) , anos frutíferos e infrutíferos, comida e bebida, saúde e doença, riqueza e pobreza e todas as coisas (4) não nos sobrevêm por acaso, mas de sua mão paternal (5)."
                      }
                ]
          },
          {
                "title": "Escritura, pregação e meios de graça",
                "period": "Ao longo de todo o Tempo Comum",
                "intro": "A igreja vive da Palavra pregada, dos sacramentos e da oração. Reserve semanas para ensinar como Deus alimenta seu povo pelos meios que ele mesmo instituiu.",
                "suggestions": [
                      "Mostre a pregação como meio ordinário de fé, não palestra religiosa.",
                      "Ensine a ler a Bíblia em casa com o lecionário e o catecismo.",
                      "Ligue Palavra e sacramentos: os sinais confirmam a promessa ouvida."
                ],
                "excerpts": [
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s1",
                            "ref": "Segunda Confissão Helvética, Capítulo 1 — Da Sagrada Escritura como a verdadeira Palavra de Deus",
                            "quote": "Escritura Canônica. Cremos e confessamos que as Escrituras Canônicas dos santos profetas e apóstolos de ambos os Testamentos são a verdadeira Palavra de Deus, e têm suficiente autoridade de si mesmas e não dos homens. O próprio Deus falou aos patriarcas, aos profetas e aos apóstolos, e ainda nos fala a nós pelas Santas Escrituras."
                      },
                      {
                            "docId": "belga",
                            "sectionId": "belga-s3",
                            "ref": "Confissão Belga, Artigo 3 — A PALAVRA DE DEUS",
                            "quote": "Confessamos que a palavra de Deus não foi enviada nem produzida \"por vontade humana, mas homens falaram da parte de Deus, movidos pelo Espírito Santo\", como diz o apóstolo Pedro (2 Pedro 1:21). Depois, Deus, por seu cuidado especial para conosco e para com a nossa salvação, mandou seus servos, os profetas e os apóstolos, escreverem sua palavra revelada [1]."
                      },
                      {
                            "docId": "galicana",
                            "sectionId": "galicana-s25",
                            "ref": "Confissão Galicana (La Rochelle), Artigo 25 — O ministério da pregação e dos Sacramentos",
                            "quote": "V. A IGREJA E SUA NATUREZA Porque nós conhecemos Jesus Cristo e todas as suas graças somente pelo Evangelho, cremos que a ordem da Igreja, a qual foi estabelecida por Cristo, deve ser sagrada e inviolável, e que, por conseguinte, a Igreja não pode se manter sem que haja pastores encarregados de a ensinar."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s65",
                            "ref": "Catecismo de Heidelberg, Pergunta 65 — Domingo 25",
                            "quote": "Visto que somente a fé nos faz participar de Cristo e de todos os seus benefícios, de onde vem esta fé? R. Vem do Espírito Santo (1) que a produz em nossos corações pela pregação do Evangelho (2) , e a fortalece pelo uso dos sacramentos (3). (1) Jo 3:5; 1Co 2:12; 1Co 12:3; Ef 1:17, 18; Ef 2:8; Fp 1:29. (2) At 16:14; Rm 10:17; 1Pe 1:23. (3) Mt 28:19."
                      },
                      {
                            "docId": "frm",
                            "sectionId": "frm-s43",
                            "ref": "Declaração de Fé da Fraternidade Reformada Mundial, VII. As Escrituras Sagradas — 4. As Escrituras são aplicadas por Deus, o Espírito Santo",
                            "quote": "Deus traz para si homens e mulheres pela pregação da sua Palavra. O Espírito Santo usa a pregação, o ensino e o estudo das Escrituras para nos tornar sábios para a salvação mediante a fé em Cristo Jesus e para nos dar a mente dele."
                      },
                      {
                            "docId": "catecismo-maior",
                            "sectionId": "catecismo-maior-s3",
                            "ref": "Catecismo Maior de Westminster, Pergunta 3",
                            "quote": "Que é a Palavra de Deus? As Escrituras Sagradas, o Velho e o Novo Testamento, são a Palavra de Deus, a única regra de fé e prática. II Tim. 3:16; II Pedro 1:19 21; Isa. 8:20; Luc. 16:29, 31; Gal. 1:8-9."
                      }
                ]
          },
          {
                "title": "Fé, arrependimento e justificação",
                "period": "Primeira metade do Tempo Comum",
                "intro": "Antes de falar de obras, firme o fundamento: somos aceitos por Deus somente pela fé em Cristo, e a fé verdadeira sempre vem acompanhada de arrependimento.",
                "suggestions": [
                      "Distinga justificação e santificação sem separar as duas.",
                      "Ensine arrependimento como volta diária, não só conversão inicial.",
                      "Aponte para Cristo quando a consciência acusar: a certeza não está no desempenho."
                ],
                "excerpts": [
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s11",
                            "ref": "Confissão de Fé de Westminster, Capítulo XI — DA JUSTIFICAÇÃO",
                            "quote": "I. Os que Deus chama eficazmente, também livremente justifica. Esta justificação não consiste em Deus infundir neles a justiça, mas em perdoar os seus pecados e em considerar e aceitar as suas pessoas como justas."
                      },
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s14",
                            "ref": "Confissão de Fé de Westminster, Capítulo XIV — DA FÉ SALVADORA",
                            "quote": "I. A graça da fé, pela qual os eleitos são habilitados a crer para a salvação das suas almas, é a obra que o Espírito de Cristo faz nos corações deles, e é ordinariamente operada pelo ministério da palavra; por esse ministério, bem como pela administração dos sacramentos e pela oração, ela é aumentada e fortalecida. Heb. 10:39; II Cor. 4:13; Ef. 1:17-20, e 2:8; Mat."
                      },
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s15",
                            "ref": "Confissão de Fé de Westminster, Capítulo XV — DO ARREPENDIMENTO PARA A VIDA",
                            "quote": "I. O arrependimento para a vida é uma graça evangélica, cuja doutrina deve ser tão pregada por todo o ministro do Evangelho como a da fé em Cristo. At. 11: 18; Luc. 24:47; Mar. 1: 15; At. 20:21. II."
                      },
                      {
                            "docId": "belga",
                            "sectionId": "belga-s22",
                            "ref": "Confissão Belga, Artigo 22",
                            "quote": "A JUSTIFICAÇÃO PELA FÉ EM CRISTO Cremos que, para obtermos verdadeiro conhecimento desse grande mistério, o Espírito Santo acende, em nosso coração, verdadeira fé [1]. Esta fé abraça Jesus Cristo com todos os seus méritos, apropria-se dEle e nada mais busca fora dEle [2]."
                      },
                      {
                            "docId": "galicana",
                            "sectionId": "galicana-s20",
                            "ref": "Confissão Galicana (La Rochelle), Artigo 20 — A justificação pela fé",
                            "quote": "Nós cremos que Deus nos faz participar desta justiça (art.18) pela fé somente, porque ele disse que Jesus Cristo sofreu para obter nossa salvação, para que todo aquele que nEle crê não pereça."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s21",
                            "ref": "Catecismo de Heidelberg, Pergunta 21 — Domingo 7",
                            "quote": "O que é a verdadeira fé? R. A verdadeira fé é o conhecimento e a certeza de que é verdade tudo o que Deus nos revelou em sua Palavra(1). É também a plena confiança (2) de que Deus concedeu, por pura graça, não só a outros, mas também a mim, a remissão dos pecados, a justiça eterna e a salvação (3) , somente pelos méritos de Cristo (4)."
                      }
                ]
          },
          {
                "title": "Santificação e boas obras",
                "period": "Meio do Tempo Comum",
                "intro": "A vida cristã é fruto da união com Cristo. Boas obras são gratidão, não moeda para comprar o céu.",
                "suggestions": [
                      "Use Heidelberg 86-91: libertados pela graça, vivemos em gratidão.",
                      "Ensine mortificação e vivificação com linguagem simples e pastoral.",
                      "Celebre frutos pequenos e constantes, sem exigir perfeição imediata."
                ],
                "excerpts": [
                      {
                            "docId": "belga",
                            "sectionId": "belga-s24",
                            "ref": "Confissão Belga, Artigo 24 — A SANTIFICAÇÃO",
                            "quote": "Cremos que a verdadeira fé, tendo sido acesa no homem pelo ouvir da Palavra de Deus e pela obra do Espírito Santo [1], regenera o homem e o torna um homem novo [2]. Esta verdadeira fé o faz viver na vida nova e o liberta da escravidão do pecado [3]. Por isso, é impossível que esta fé justificadora leve os homens a se descuidarem da vida piedosa e santa [4]."
                      },
                      {
                            "docId": "frm",
                            "sectionId": "frm-s34",
                            "ref": "Declaração de Fé da Fraternidade Reformada Mundial, V. A obra de salvação realizada por Deus — 10. A obra de santificação do Espírito Santo",
                            "quote": "O Espírito Santo trabalha na vida dos que foram justificados e adotados para fazê-los santos e transformá-los à semelhança de Cristo. A obra de Deus nos crentes inclui a vontade de fazer e de cumprir aquilo que ele requer. A obediência ativa aos mandamentos de Deus é essencial."
                      },
                      {
                            "docId": "artigos-39",
                            "sectionId": "artigos-39-s12",
                            "ref": "Trinta e Nove Artigos da Religião, Artigo XII — DAS BOAS OBRAS",
                            "quote": "Ainda que as Boas Obras, que são os frutos da Fé, e seguem a Justificação, não possam expiar os nossos pecados, nem suportar a severidade do juízo de Deus, são, todavia, agradáveis e aceitáveis a Deus em Cristo e brotam necessariamente de uma verdadeira e viva Fé; tanto que por elas se pode conhecer tão evidentemente uma Fé viva como uma árvore se julga pelo fruto."
                      },
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s16",
                            "ref": "Segunda Confissão Helvética, Capítulo 16 — Da fé e das boas obras, e da sua recompensa, e do mérito do homem",
                            "quote": "Que é a fé? A fé cristã não é opinião e convicção humana, mas confiança extremamente firme, e o claro e inabalável assentimento do espírito, e finalmente a apreensão certíssima da verdade de Deus apresentadas nas Escrituras e no Credo dos Apóstolos, assim como apreensão do próprio Deus, o supremo bem, e especialmente da promessa de Deus e de Cristo, que é o cumprimento de todas"
                      },
                      {
                            "docId": "escocesa",
                            "sectionId": "escocesa-s13",
                            "ref": "Confissão Escocesa, Capítulo 13 — A Causa das Boas Obras",
                            "quote": "Assim, confessamos que a causa das boas obras não é nosso livre arbítrio, mas o Espírito de Jesus, nosso Senhor, que habita em nossos corações pela verdadeira fé, produz as obras, quais Deus as preparou para que andássemos nelas."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s88",
                            "ref": "Catecismo de Heidelberg, Pergunta 88 — Domingo 33",
                            "quote": "Quantas partes há na verdadeira conversão do homem? R. Duas: a morte do velho homem e o nascimento do novo homem (1). (1) Rm 6:4-6; 1Co 5:7; 2Co 7:10; Ef 4:22-24; Cl 3:5-10."
                      }
                ]
          },
          {
                "title": "Lei de Deus e gratidão",
                "period": "Semanas dos Dez Mandamentos",
                "intro": "A lei mostra o pecado, refreia o mal e guia o crente agradecido. Percorra os mandamentos um a um nas semanas longas do Tempo Comum.",
                "suggestions": [
                      "Ensine cada mandamento com seu lado positivo: o que Deus protege e promove.",
                      "Ligue lei e evangelho: Cristo cumpriu a lei e escreve a lei no coração.",
                      "Aplique à vida real: família, trabalho, palavras, bens e descanso."
                ],
                "excerpts": [
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s19",
                            "ref": "Confissão de Fé de Westminster, Capítulo XIX — DA LEI DE DEUS",
                            "quote": "I. Deus deu a Adão uma lei como um pacto de obras. Por este pacto Deus o obrigou, bem como toda sua posteridade, a uma obediência pessoal, inteira, exata e perpétua; prometeu-lhe a vida sob a condição dele cumprir com a lei e o ameaçou com a morte no caso dele violá-la; e dotou-o com o poder e capacidade de guardá-la. Gen. 1:26, e 2:17; Ef. 4:24; Rom."
                      },
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s12",
                            "ref": "Segunda Confissão Helvética, Capítulo 12 — Da lei de Deus",
                            "quote": "A vontade de Deus nos é exposta na lei de Deus. Ensinamos que a vontade de Deus nos é exposta na Lei de Deus: o que ele quer ou não quer que façamos, o que é bom e justo, ou o que é mau e injusto. Portanto, confessamos que a Lei é boa e santa. A lei natural."
                      },
                      {
                            "docId": "frm",
                            "sectionId": "frm-s66",
                            "ref": "Declaração de Fé da Fraternidade Reformada Mundial, XI. Lei e ética — 3. Cristo como o cumprimento da lei",
                            "quote": "Cristo cumpriu as exigências da lei, fazendo-se maldição em favor do seu povo escolhido. Aqueles que foram trazidos à fé em Cristo expressam seu amor pelo Senhor na obediência aos seus mandamentos segundo a capacitação do Espírito Santo."
                      },
                      {
                            "docId": "belga",
                            "sectionId": "belga-s25",
                            "ref": "Confissão Belga, Artigo 25 — CRISTO, O CUMPRIMENTO DA LEI",
                            "quote": "Cremos que as cerimônias e figuras da lei terminaram com a vinda de Cristo e que, assim, todas as sombras chegaram ao fim [1]. Por isso, os cristãos não devem mais usá-las. Contudo, para nós, sua verdade e substância permanecem em Cristo Jesus, em quem têm seu cumprimento [2]."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s91",
                            "ref": "Catecismo de Heidelberg, Pergunta 91 — Domingo 33",
                            "quote": "Que são boas obras? R. São somente aquelas que são feitas com verdadeira fé (1) conforme a lei de Deus (2) e para sua glória (5) ; não são aquelas que se baseiam em nossa própria opinião ou em tradições humanas (4). (1) Rm 14:23. (2) Lv 18:4; 1Sm 15:22; Ef 2:10. (3) 1Co 10:31. (4) Is 29:13,14; Ez 20:18,19; Mt 15:7-9."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s94",
                            "ref": "Catecismo de Heidelberg, Pergunta 94 — Domingo 34",
                            "quote": "O que Deus ordena no primeiro mandamento? R. Primeiro: para não perder minha salvação, devo evitar e fugir de toda idolatria (1) , feitiçaria, adivinhação e superstição (2). Também não posso invocar os santos ou outras criaturas (3)."
                      }
                ]
          },
          {
                "title": "Oração, culto e Dia do Senhor",
                "period": "Ao longo do Tempo Comum",
                "intro": "O povo de Deus se reúne no Dia do Senhor e ora em nome de Cristo. Ensine a oração do Pai Nosso petição por petição.",
                "suggestions": [
                      "Percorra o Pai Nosso em seis semanas, uma petição por domingo.",
                      "Ensine o domingo como dom e descanso, não fardo nem dia comum.",
                      "Forme o hábito: culto público, devoção em família e oração pessoal."
                ],
                "excerpts": [
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s22",
                            "ref": "Segunda Confissão Helvética, Capítulo 22 — Do culto e das reuniões na Igreja",
                            "quote": "Como deve ser o culto. Embora se permita a todos os homens lerem as Escrituras particularmente em casa, pela instrução edificando-se mutuamente na verdadeira religião, no entanto, para que a Palavra de Deus seja anunciada convenientemente ao povo, e se façam publicamente orações e súplicas, bem como sejam os sacramentos administrados de modo próprio, e se levantem ofertas para "
                      },
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s5",
                            "ref": "Segunda Confissão Helvética, Capítulo 5 — Da adoração, do culto e da invocação de Deus por Jesus Cristo, único Mediador",
                            "quote": "Somente Deus deve ser adorado e cultuado. Ensinamos que somente o verdadeiro Deus deve ser adorado e cultuado. Esta honra não concedemos a nenhum outro, segundo o mandamento do Senhor: “Ao Senhor teu Deus adorarás, e só a ele darás culto” (Mt 4.10)."
                      },
                      {
                            "docId": "genebra",
                            "sectionId": "genebra-s13",
                            "ref": "Confissão de Genebra, Artigo XIII — A oração inteligível",
                            "quote": "Além disso, sendo a oração nada mais do que hipocrisia e fantasia se não proceder dos afetos interiores do coração, concordamos que todas as orações devem ser feitas com claro entendimento. E, por esta razão, aprendemos a oração de nosso Senhor para compreender devidamente o que Lhe devemos pedir: \"Pai nosso que estás nos céus... mas livra-nos do mal."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s103",
                            "ref": "Catecismo de Heidelberg, Pergunta 103 — Domingo 38",
                            "quote": "O que Deus ordena no quarto mandamento? R. Primeiro: o ministério do Evangelho e as escolas cristãs devem ser mantidos (1) , e eu devo reunir-me fielmente com o povo de Deus, especialmente no dia de descanso (2) , para conhecer a palavra de Deus (3) , para participar dos sacramentos (4) , para invocar publicamente ao Senhor Deus (5) e para praticar a caridade cristã para com os"
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s116",
                            "ref": "Catecismo de Heidelberg, Pergunta 116 — Domingo 45",
                            "quote": "Por que a oração e necessária aos cristãos? R. Porque a oração é a parte principal da gratidão, que Deus requer de nós (1). Além disto, Deus quer conceder sua graça e seu Espírito Santo somente aos que continuamente Lhe pedem e agradecem, de todo o coração (2). (1) Sl 50:14,15. (2) Mt 7:7,8; Lc 11:9,10; 1Ts 5:17,18."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s117",
                            "ref": "Catecismo de Heidelberg, Pergunta 117 — Domingo 45",
                            "quote": "Como devemos orar, para que a oração seja agradável a Deus e Ele nos ouça? R. Primeiro: devemos invocar, de todo o coração (1) , o único e verdadeiro Deus, que se revelou a nós em sua palavra (2) , e orar por tudo o que Ele nos ordenou pedir (3). Segundo: devemos muito bem conhecer nossa necessidade e miséria (4) , a fim de nos humilharmos perante sua majestade (5)."
                      }
                ]
          },
          {
                "title": "Igreja, comunhão e ofícios",
                "period": "Segunda metade do Tempo Comum",
                "intro": "Cristo reúne, protege e conserva sua igreja por sua Palavra e Espírito. Ensine membros, ofícios, disciplina e comunhão dos santos.",
                "suggestions": [
                      "Ensine a igreja como corpo, não plateia de consumidores.",
                      "Explique presbíteros, diáconos e pastor como serviço, não status.",
                      "Disciplina é remédio para restaurar, exercida com mansidão."
                ],
                "excerpts": [
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s25",
                            "ref": "Confissão de Fé de Westminster, Capítulo XXV — DA IGREJA",
                            "quote": "I. A Igreja Católica ou Universal, que é invisível, consta do número total dos eleitos que já foram, dos que agora são e dos que ainda serão reunidos em um só corpo sob Cristo, seu cabeça; ela é a esposa, o corpo, a plenitude daquele que cumpre tudo em todas as coisas. Ef. 1: 10, 22-23; Col. 1: 18. II."
                      },
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s26",
                            "ref": "Confissão de Fé de Westminster, Capítulo XXVI — DA COMUNHÃO DOS SANTOS",
                            "quote": "I. Todos os santos que pelo seu Espírito e pela fé estão unidos a Jesus Cristo, seu Cabeça, têm com Ele comunhão nas suas graças, nos seus sofrimentos, na sua morte, na sua ressurreição e na sua glória, e, estando unidos uns aos outros no amor, participam dos mesmos dons e graças e estão obrigados ao cumprimento dos deveres públicos e particulares que contribuem para o seu mútu"
                      },
                      {
                            "docId": "belga",
                            "sectionId": "belga-s28",
                            "ref": "Confissão Belga, Artigo 28 — O DEVER DE JUNTAR-SE À IGREJA",
                            "quote": "Esta santa assembléia é a congregação daqueles que são salvos, e fora dela não há salvação [1]. Cremos, então, que ninguém, qualquer que seja a posição ou qualidade, deve viver afastado dela e contentar-se com sua própria pessoa."
                      },
                      {
                            "docId": "belga",
                            "sectionId": "belga-s30",
                            "ref": "Confissão Belga, Artigo 30 — O GOVERNO DA IGREJA",
                            "quote": "Cremos que esta verdadeira igreja deve ser governada conforme a ordem espiritual, que nosso Senhor nos ensinou na sua Palavra [1]. Deve haver ministros ou pastores para pregarem a Palavra de Deus e administrarem os sacramentos [2]; deve haver também presbíteros [3] e diaconos [4] para formarem, com os pastores, o conselho da igreja [5]."
                      },
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s18",
                            "ref": "Segunda Confissão Helvética, Capítulo 18 — Dos ministros da Igreja, sua instituição e deveres",
                            "quote": "Deus usa ministros na edificação da Igreja. Deus sempre usou ministros para reunir ou estabelecer para si a Igreja, e para o governo e preservação da mesma; e ainda os usa e sempre os usará, enquanto a Igreja permanecer na terra. Portanto, a origem, a instituição e o ofício de ministros é uma ordenação muito antiga de Deus mesmo e não inovação de homens."
                      },
                      {
                            "docId": "heidelberg",
                            "sectionId": "heidelberg-s55",
                            "ref": "Catecismo de Heidelberg, Pergunta 55 — Domingo 21",
                            "quote": "Como você entende as palavras: \"a comunhão dos santos\"? R. Primeiro: entendo que todos os crentes, juntos e cada um por si, têm, como membros, comunhão com Cristo, o Senhor, e todos os seus ricos dons (1). Segundo: que todos devem sentir-se obrigados a usar seus dons com vontade e alegria para o bem dos outros membros (2). (1) Rm 8:32; 1Co 6:17; 1Co 12:12,13; 1Jo 1:3."
                      }
                ]
          },
          {
                "title": "Família, vocação, mordomia e vida pública",
                "period": "Semanas de ensino prático",
                "intro": "A fé reformada alcança casa, trabalho, dinheiro e cidade. O Tempo Comum é o lugar de ensinar vocação, mordomia e o papel das autoridades.",
                "suggestions": [
                      "Ensine trabalho como vocação diante de Deus, qualquer que seja o ofício.",
                      "Mordomia: dízimos, ofertas, generosidade e cuidado com a criação.",
                      "Ore pelas autoridades e ensine cidadania sem partidarismo no púlpito."
                ],
                "excerpts": [
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s23",
                            "ref": "Confissão de Fé de Westminster, Capítulo XXIII — DO MAGISTRADO CIVIL",
                            "quote": "I. Deus, o Senhor Supremo e Rei de todo o mundo, para a sua glória e para o bem público, constituiu sobre o povo magistrados civis que lhe são sujeitos, e a este fim, os armou com o poder da espada para defesa e incentivo dos bons e castigo dos malfeitores. Rom. 13:1-4; I Ped. 2:13-14. II."
                      },
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s24",
                            "ref": "Confissão de Fé de Westminster, Capítulo XXIV — DO MATRIMÔNIO E DO DIVÓRCIO",
                            "quote": "I. O casamento deve ser entre um homem e uma mulher; ao homem não é licito ter mais de urna mulher nem à mulher mais de um marido, ao mesmo tempo. Gen. 2:24; Mat. 19:4-6; Rom. 7:3. II. O matrimônio foi ordenado para o mútuo auxílio de marido e mulher, para a propagação da raça humana por uma sucessão legítima e da Igreja por uma semente santa, e para impedir a impureza. Gen."
                      },
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s29",
                            "ref": "Segunda Confissão Helvética, Capítulo 29 — Do celibato, casamento e administração dos negócios domésticos.",
                            "quote": "Pessoas solteiras. Os que têm do céu o dom do celibato, de modo que, de coração ou de toda a alma podem ser puros e continentes e não são levados pelos ardores do sexo, sirvam ao Senhor nessa vocação, enquanto se sentirem dotados do dom divino. E não se julguem melhores do que os outros, mas sirvam o Senhor continuamente em simplicidade e humildade (1 Co 7.7 ss)."
                      },
                      {
                            "docId": "helvetica",
                            "sectionId": "helvetica-s28",
                            "ref": "Segunda Confissão Helvética, Capítulo 28 — Dos bens da Igreja",
                            "quote": "Os bens da Igreja e seu justo uso. A Igreja de Cristo conta com recursos provindos da generosidade de príncipes e da liberalidade dos fiéis, que doaram seus bens à Igreja. Necessita a Igreja de tais recursos, e desde os tempos antigos têm-nos tido para a manutenção de tudo o que lhe é necessário."
                      },
                      {
                            "docId": "escocesa",
                            "sectionId": "escocesa-s24",
                            "ref": "Confissão Escocesa, Capítulo 24 — Do Magistrado Civil",
                            "quote": "Confessamos e reconhecemos que impérios, reinos, domínios e cidades foram diferenciados e ordenados por Deus; o poder e a autoridade neles – dos imperadores nos impérios, dos reis nos reinos, dos duques e príncipes em seus domínios, e dos outros magistrados nas cidades – são uma santa ordenança de Deus destinada à manifestação de sua própria glória e à singular utilidade do gên"
                      },
                      {
                            "docId": "galicana",
                            "sectionId": "galicana-s40",
                            "ref": "Confissão Galicana (La Rochelle), Artigo 40 — A obediência devida às autoridades",
                            "quote": "Nós afirmamos, portanto, que é preciso obedecer às suas leis e regulamentos, pagar os impostos, tributos e outros encargos e consentir esta obediência de boa e franca vontade – mesmo que as autoridades possam ser infiéis - desde que a soberania absoluta de Deus permaneça intocada."
                      }
                ]
          },
          {
                "title": "Missão, compaixão e perseverança",
                "period": "Reta final do Tempo Comum, rumo a Cristo Rei",
                "intro": "A igreja anuncia Cristo com palavras e obras e persevera até o fim porque Deus guarda os seus. Feche o período com missão e certeza da salvação.",
                "suggestions": [
                      "Missão nasce da compaixão e da verdade, não de técnicas de mercado.",
                      "Ensine perseverança como obra de Deus que sustenta, não força humana.",
                      "Prepare a igreja para o Advento: quem persevera espera o Rei."
                ],
                "excerpts": [
                      {
                            "docId": "frm",
                            "sectionId": "frm-s60",
                            "ref": "Declaração de Fé da Fraternidade Reformada Mundial, X. Missão e evangelismo — 1. Nosso chamado para sermos testemunhas de Deus com palavras e obras",
                            "quote": "Nossa missão no mundo decorre da nossa paixão pela glória de Deus e de nossa certeza da vinda do seu reino. A igreja, como comunidade de Cristo, é o instrumento de Deus para o evangelismo, que é a pregação e o partilhar do evangelho de Jesus Cristo, por meio de palavras e obras, segundo o qual Cristo morreu pelos nossos pecados e foi ressuscitado dos mortos conforme as Escritur"
                      },
                      {
                            "docId": "frm",
                            "sectionId": "frm-s62",
                            "ref": "Declaração de Fé da Fraternidade Reformada Mundial, X. Missão e evangelismo — 3. A compaixão dos cristãos pelo mundo",
                            "quote": "Reiteramos a grande necessidade de os cristãos se revestirem de compaixão em nome de Cristo, em meio de pobreza, enfermidades, injustiças e todas as formas da miséria humana. Preocupamo-nos por haver milhões de pessoas neste mundo vivendo em pobreza desesperada."
                      },
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s17",
                            "ref": "Confissão de Fé de Westminster, Capítulo XVII — DA PERSEVERANÇA DOS SANTOS",
                            "quote": "I. Os que Deus aceitou em seu Bem-amado, os que ele chamou eficazmente e santificou pelo seu Espírito, não podem decair do estado da graça, nem total, nem finalmente; mas, com toda a certeza hão de perseverar nesse estado até o fim e serão eternamente salvos. Fil. 1: 6; João 10: 28-29; I Ped. 1:5, 9. II."
                      },
                      {
                            "docId": "westminster-cfw",
                            "sectionId": "westminster-cfw-s18",
                            "ref": "Confissão de Fé de Westminster, Capítulo XVIII — DA CERTEZA DA GRAÇA E DA SALVAÇÃO",
                            "quote": "I. Ainda que os hipócritas e os outros não regenerados podem iludir-se vãmente com falsas esperanças e carnal presunção de se acharem no favor de Deus e em estado de Salvação, esperança essa que perecerá, contudo, os que verdadeiramente crêem no Senhor Jesus e o amam com sinceridade, procurando andar diante dele em toda a boa consciência, podem, nesta vida, certificar-se de se "
                      },
                      {
                            "docId": "dort",
                            "sectionId": "dort-s4",
                            "ref": "Cânones de Dort, Cabeça V — A Perseverança dos Santos",
                            "quote": "1. Aqueles que, de acordo com o seu propósito, Deus chama à comunhão do seu Filho, nosso Senhor Jesus Cristo, e regenera pelo seu Santo Espírito, Ele certamente os livra do domínio e da escravidão do pecado. Mas nesta vida, Ele não os livra totalmente da carne e do corpo de pecado (Rom 7:24). 2."
                      },
                      {
                            "docId": "frm",
                            "sectionId": "frm-s63",
                            "ref": "Declaração de Fé da Fraternidade Reformada Mundial, X. Missão e evangelismo — 4. A transformação da comunidade humana",
                            "quote": "Entendemos que a transformação da comunidade humana seja a reversão completa, na totalidade da vida e da Terra, dos efeitos do pecado, que alienaram homens e mulheres de Deus, de si mesmos, dos outros, do ambiente e da restauração da ordem de Deus na criação. A intenção de Deus é que todos os seres humanos sejam plenos portadores da sua imagem."
                      }
                ]
          }
    ],
  },
  {
    id: "igreja-sacramentos",
    title: "Igreja e Sacramentos",
    theme: "Meios de graça no ano cristão",
    dates: "Batismo, Santa Ceia, profissão de fé e domingos comuns",
    intro: "As confissões ensinam que Cristo alimenta sua igreja pela Palavra e pelos sacramentos. Batismo e Ceia são sinais e selos da aliança, eficazes pelo Espírito e recebidos pela fé.",
    lectionary: "Lecionário e Liturgia Comum: catecismo, afirmação de fé, batismo e Ceia ao longo do ano.",
    suggestions: ["Ensine sacramento como sinal e selo, não como magia nem mero símbolo vazio.", "Prepare para a Ceia com exame, fé e reconciliação.", "Valorize a igreja visível, seus ofícios e disciplina pastoral.", "Ensine batismo como sinal e selo da aliança, uma só vez.", "Mostre a Ceia como alimento espiritual e comunhão com Cristo.", "Explique profissão de fé e admissão à mesa com cuidado pastoral.", "Trabalhe disciplina e restauração de membros.", "Ligue sacramentos e pregação: Palavra visível e audível juntas."],
    teachingNotes: ["Cuidado: eficácia sacramental não depende do ministro, mas de Cristo e do Espírito.", "Pergunta: como temos recebido os meios de graça com fé?", "Cuidado: sacramentos não são magia nem simples lembrança.", "Pergunta: o que Deus promete no batismo e na Ceia?", "Aplique: prepare-se para a próxima Ceia com exame e gratidão."],
    excerpts: [
      {
        docId: "belga",
        sectionId: "belga-s33",
        ref: "Confissão Belga, Artigo 33 — OS SACRAMENTOS",
        quote: "Cremos que nosso bom Deus, atento à nossa ignorância e fraqueza, instituiu os sacramentos, a fim de nos selar suas promessas e nos conceder penhores de sua benevolência e graça para conosco e, também, alimentar e sustentar nossa fé [1].",
      },
      {
        docId: "belga",
        sectionId: "belga-s34",
        ref: "Confissão Belga, Artigo 34 — O SANTO BATISMO",
        quote: "Cremos e confessamos que Jesus Cristo, o qual é \"o fim da lei\" (Romanos 10:4), derramando seu sangue, acabou com qualquer outro derramamento de sangue, que se possa ou queira realizar para reconciliação dos pecados. Tendo abolido a circuncisão, que se praticava com sangue, Ele instituiu, em lugar dela, o sacramento do batismo [1].",
      },
      {
        docId: "belga",
        sectionId: "belga-s35",
        ref: "Confissão Belga, Artigo 35 — A SANTA CEIA",
        quote: "Cremos e confessamos que nosso Salvador Jesus Cristo ordenou e instituiu o sacramento da santa ceia [1], a fim de alimentar e sustentar aqueles que Ele já fez nascer de novo e incorporou à sua família, que é a sua igreja. Agora, aqueles que nasceram de novo têm duas vidas diferentes [2].",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s27",
        ref: "Confissão de Fé de Westminster, Capítulo XXVII — DOS SACRAMENTOS",
        quote: "I. Os sacramentos são santos sinais e selos do pacto da graça, imediatamente instituídos por Deus para representar Cristo e os seus benefícios e confirmar o nosso interesse nele, bem como para fazer uma diferença visível entre os que pertencem à Igreja e o resto do mundo, e solenemente obrigá-los ao serviço de Deus em Cristo, segundo a…",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s28",
        ref: "Confissão de Fé de Westminster, Capítulo XXVIII — DO BATISMO",
        quote: "I. O batismo é um sacramento do Novo Testamento, instituído por Jesus Cristo, não só para solenemente admitir na Igreja a pessoa batizada, mas também para servir-lhe de sinal e selo do pacto da graça, de sua união com Cristo, da regeneração, da remissão dos pecados e também da sua consagração a Deus por Jesus Cristo a fim de andar em…",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s29",
        ref: "Confissão de Fé de Westminster, Capítulo XXIX — DA CEIA DO SENHOR",
        quote: "I . Na noite em que foi traído, nosso Senhor Jesus instituiu o sacramento do seu corpo e sangue, chamado Ceia do Senhor, para ser observado em sua Igreja até ao Fim do mundo, a fim de lembrar perpetuamente o sacrifício que em sua morte Ele fez de si mesmo; selar aos verdadeiros crentes os benefícios provenientes.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s65",
        ref: "Catecismo de Heidelberg, Pergunta 65 — Domingo 25",
        quote: "Visto que somente a fé nos faz participar de Cristo e de todos os seus benefícios, de onde vem esta fé? R. Vem do Espírito Santo (1) que a produz em nossos corações pela pregação do Evangelho (2) , e a fortalece pelo uso dos sacramentos (3). (1) Jo 3:5; 1Co 2:12; 1Co 12:3; Ef 1:17, 18; Ef 2:8; Fp 1:29. (2) At 16:14; Rm 10:17; 1Pe 1:23.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s69",
        ref: "Catecismo de Heidelberg, Pergunta 69 — Domingo 26",
        quote: "Como o batismo ensina e garante a você que o único sacrifício de Cristo na cruz é para seu bem? R. Cristo instituiu essa lavagem com água (1) e acrescentou a promessa de lavar, com seu sangue e Espírito, a impureza da minha alma (isto é, todos os meus pecados) (2) tão certo como por fora fico limpo com a água que tira a sujeira do corpo.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s92",
        ref: "Breve Catecismo de Westminster, Pergunta 92",
        quote: "Que é um sacramento? R. Um sacramento é uma santa ordenança, instituída por Cristo, na qual, por sinais sensíveis, Cristo e as bênçãos do novo pacto são representadas, seladas e aplicadas aos crentes. Ref. Mt 26.26-28; 28.19; Rm 4.11.",
      },
      {
        docId: "frm",
        sectionId: "frm-s54",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, VIII. A Igreja — 5. Os sacramentos",
        quote: "O sacramento é um sinal externo e visível de uma graça interna e espiritual. Foi instituído por Cristo e é representante da sua obra. As igrejas Protestantes reconhecem apenas dois: o batismo e a Ceia do Senhor (ou Eucaristia ou Santa Comunhão).",
      },
      {
        docId: "guanabara",
        sectionId: "guanabara-s6",
        ref: "Confissão da Guanabara, Artigo V",
        quote: "Cremos que no santíssimo sacramento da ceia, com as figuras corporais do pão e do vinho, as almas fiéis são realmente e de fato alimentadas com a própria substância do nosso Senhor Jesus, como nossos corpos são alimentados de alimentos, e assim não entendemos dizer que o pão e o vinho sejam transformados ou transubstanciados no seu…",
      },
      {
        docId: "guanabara",
        sectionId: "guanabara-s10",
        ref: "Confissão da Guanabara, Artigo IX",
        quote: "Cremos que o batismo é sacramento de penitência, e como uma entrada na igreja de Deus, para sermos incorporados em Jesus Cristo. Representa-nos a remissão de nossos pecados passados e futuros, a qual é adquirida plenamente, só pela morte de nosso Senhor Jesus.",
      },
    ],
  },
  {
    id: "reforma",
    title: "Reforma e Escritura",
    theme: "Sola Scriptura e os solas",
    dates: "31 de outubro; Domingo da Reforma; Dia da Bíblia",
    intro: "A Reforma recolocou a Escritura como regra suprema e Cristo como único Mediador. Ensinar esse tempo é formar discernimento: tradição serve à Palavra, não a substitui.",
    lectionary: "Lecionário: domingos próximos a 31/10; Liturgia Comum: ensino sobre Escritura e confissão.",
    suggestions: ["Apresente os cinco solas como resumo do evangelho, não como slogans.", "Ensine a ler a Bíblia com a igreja histórica e sob a Bíblia.", "Mostre justificação pela fé como consolo para consciências aflitas.", "Ensine os cinco solas com textos das confissões.", "Mostre a Reforma como retorno à Escritura, não invenção nova.", "Trabalhe justificação pela fé como artigo que sustenta a igreja.", "Conte a história com gratidão, sem triunfalismo denominacional.", "Ligue Reforma e culto: Palavra, oração, salmos e sacramentos."],
    teachingNotes: ["Cuidado: celebrar a Reforma sem arrependimento vira triunfalismo.", "Pergunta: que tradição nossa precisa ser testada pela Escritura?", "Evite caricaturas de outros cristãos ao ensinar a Reforma.", "Pergunta: onde nossa igreja precisa voltar à Escritura?", "Aplique: leia uma confissão reformada neste mês."],
    excerpts: [
      {
        docId: "belga",
        sectionId: "belga-s3",
        ref: "Confissão Belga, Artigo 3 — A PALAVRA DE DEUS",
        quote: "Confessamos que a palavra de Deus não foi enviada nem produzida \"por vontade humana, mas homens falaram da parte de Deus, movidos pelo Espírito Santo\", como diz o apóstolo Pedro (2 Pedro 1:21).",
      },
      {
        docId: "helvetica",
        sectionId: "helvetica-s1",
        ref: "Segunda Confissão Helvética, Capítulo 1 — Da Sagrada Escritura como a verdadeira Palavra de Deus",
        quote: "Escritura Canônica. Cremos e confessamos que as Escrituras Canônicas dos santos profetas e apóstolos de ambos os Testamentos são a verdadeira Palavra de Deus, e têm suficiente autoridade de si mesmas e não dos homens. O próprio Deus falou aos patriarcas, aos profetas e aos apóstolos, e ainda nos fala a nós pelas Santas Escrituras.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s1",
        ref: "Confissão de Fé de Westminster, Capítulo I — DA ESCRITURA SAGRADA",
        quote: "I. Ainda que a luz da natureza e as obras da criação e da providência de tal modo manifestem a bondade, a sabedoria e o poder de Deus, que os homens ficam inescusáveis, contudo não são suficientes para dar aquele conhecimento de Deus e da sua vontade necessário para a salvação; por isso foi o Senhor servido, em diversos tempos e…",
      },
      {
        docId: "artigos-39",
        sectionId: "artigos-39-s6",
        ref: "Trinta e Nove Artigos da Religião, Artigo VI — DA SUFICIÊNCIA DAS ESCRITURAS SAGRADAS PARA A SALVAÇÃO",
        quote: "As Escrituras Sagradas contêm todas as coisas necessárias para a salvação; de modo que tudo o que nela não se lê, nem por ela se pode provar, não deve ser exigido de pessoa alguma que seja crido como artigo de Fé ou julgado como exigido ou necessário para a salvação.",
      },
      {
        docId: "galicana",
        sectionId: "galicana-s4",
        ref: "Confissão Galicana (La Rochelle), Artigo 4 — A Escritura, regra da fé",
        quote: "Nós reconhecemos que estes livros são canônicos e regra infalível de nossa fé, não tanto por comum acordo e consentimento da Igreja, mas pelo testemunho e a persuasão do Espírito Santo, que nos faz distingui-los dos outros livros eclesiásticos, sobre os quais, ainda que sejam úteis, neles não se pode fundamentar nenhum artigo de fé.",
      },
      {
        docId: "cambridge",
        sectionId: "cambridge-s3",
        ref: "Declaração de Cambridge, Tese 1: Sola Scriptura",
        quote: "Reafirmamos a Escritura inerrante como fonte única de revelação divina escrita, única para constranger a consciência. A Bíblia sozinha ensina tudo o que é necessário para nossa salvação do pecado, e é o padrão pelo qual todo comportamento cristão deve ser avaliado.",
      },
      {
        docId: "cambridge",
        sectionId: "cambridge-s5",
        ref: "Declaração de Cambridge, Tese 2: Solo Christus",
        quote: "Reafirmamos que nossa salvação é realizada unicamente pela obra mediatória do Cristo histórico. Sua vida sem pecado e sua expiação por si só são suficientes para nossa justificação e reconciliação com o Pai.",
      },
      {
        docId: "cambridge",
        sectionId: "cambridge-s7",
        ref: "Declaração de Cambridge, Tese 3: Sola Gratia",
        quote: "Reafirmamos que na salvação somos resgatados da ira de Deus unicamente pela sua graça. A obra sobrenatural do Espírito Santo é que nos leva a Cristo, soltando-nos de nossa servidão ao pecado e erguendo-nos da morte espiritual à vida espiritual. Negamos que a salvação seja em qualquer sentido obra humana.",
      },
      {
        docId: "cambridge",
        sectionId: "cambridge-s9",
        ref: "Declaração de Cambridge, Tese 4: Sola Fide",
        quote: "Reafirmamos que a justificação é somente pela graça somente por intermédio da fé somente por causa de Cristo. Na justificação a retidão de Cristo nos é imputada como o único meio possível de satisfazer a perfeita justiça de Deus.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s2",
        ref: "Breve Catecismo de Westminster, Pergunta 2 glorificar e gozar?",
        quote: "Que regra deu Deus para nos dirigir na maneira de o R. A Palavra de Deus, que se acha nas Escrituras do Velho e do Novo Testamentos, é a única regra para nos dirigir na maneira de o glorificar e gozar. Ref. Lc 24.27, 44; 2Pe 3.2, 15-16; 2Tm 3.15-17; Lc 16.29-31; Gl 1.8-9; Jo 15.10- 11; Is 8.20; Hb 1:1 comparado com Lc 1.1-4 e Jo 20.30-31.",
      },
      {
        docId: "chicago",
        sectionId: "chicago-s3",
        ref: "Declaração de Chicago sobre a Inerrância da Bíblia, Artigo I",
        quote: "Afirmamos que as Sagradas Escrituras devem ser recebidas como a Palavra oficial de Deus. Negamos que a autoridade das Escrituras provenha da Igreja, da tradição ou de qualquer outra fonte humana.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s3",
        ref: "Catecismo Maior de Westminster, Pergunta 3",
        quote: "Que é a Palavra de Deus? As Escrituras Sagradas, o Velho e o Novo Testamento, são a Palavra de Deus, a única regra de fé e prática. II Tim. 3:16; II Pedro 1:19 21; Isa. 8:20; Luc. 16:29, 31; Gal. 1:8-9.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s4",
        ref: "Breve Catecismo de Westminster, Pergunta 4",
        quote: "Quem é Deus?\n\nR. Deus é espírito, infinito, eterno e imutável em seu ser, sabedoria, poder, santidade, justiça, bondade e verdade.\n\nRef. Jo 4.24; Ex 3.14; Sl 145.3; 90.2; Tg 1.17; Rm 11.33; Gn 17.1, Ap 4.8; Ex 34.6- 7.",
      },
      {
        docId: "belga",
        sectionId: "belga-s1",
        ref: "Confissão Belga, Artigo 1",
        quote: "Todos nós cremos com o coração e confessamos com a boca [1] que há um só Deus [2], um único e simples ser espiritual [3].",
      },
      {
        docId: "frm",
        sectionId: "frm-s26",
        ref: "FRM, V. A obra de salvação realizada por Deus — 2. A chamada e a eleição da parte de Deus",
        quote: "A chamada de Deus aos seres humanos é para que se arrependam e creiam. Ninguém é capaz de atender a essa chamada sem a ação do Espírito Santo. Embora muitos possam receber a mensagem pelo ouvir ou lê-la diretamente da Bíblia, ou indiretamente na literatura cristã, nem todos são escolhidos.",
      },
    ],
  },
  {
    id: "ultimas-coisas",
    title: "Cristo Rei e Últimas Coisas",
    theme: "Juízo, ressurreição e nova criação",
    dates: "Últimos domingos do ano cristão; Cristo Rei",
    intro: "O ano termina olhando para o fim: Cristo voltará, julgará vivos e mortos e renovará todas as coisas. A escatologia reformada produz vigilância, consolo e santidade.",
    lectionary: "Lecionário: últimos domingos após Pentecostes e Cristo Rei, antes do Advento.",
    suggestions: ["Ensine juízo final com seriedade e esperança para os que estão em Cristo.", "Ligue perseverança e certeza da graça.", "Mostre a nova criação como destino da história, não fuga do mundo.", "Ensine a volta de Cristo como esperança e vigilância.", "Mostre o juízo final com seriedade e consolo para os crentes.", "Trabalhe céu, nova criação e ressurreição do corpo.", "Fale da morte do crente como ganho, sem negar o luto.", "Feche o ano ligando Cristo Rei ao Advento que recomeça."],
    teachingNotes: ["Cuidado: não usar profecia para especulação de datas.", "Pergunta: como viver hoje à luz do retorno de Cristo?", "Evite datas e especulações sobre o fim.", "Pergunta: você está pronto para encontrar o Senhor?", "Aplique: viva hoje como quem espera o Rei."],
    excerpts: [
      {
        docId: "belga",
        sectionId: "belga-s37",
        ref: "Confissão Belga, Artigo 37 — O JUÍZO FINAL",
        quote: "Finalmente, cremos conforme a palavra de Deus que, quando chegar o momento determinado pelo Senhor [1] - o qual todas as criaturas desconhecem, e o número dos eleitos estiver completo [2], nosso Senhor Jesus Cristo virá do céu, corporal e visivelmente [3], assim como subiu ao céu (Atos 1:11), com grande glória e majestade [4].",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s33",
        ref: "Confissão de Fé de Westminster, Capítulo XXXIII — DO JUIZO FINAL",
        quote: "I. Deus já determinou um dia em que, segundo a justiça, há de julgar o mundo por Jesus Cristo, a quem foram pelo Pai entregues o poder e o juízo.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s57",
        ref: "Catecismo de Heidelberg, Pergunta 57 — Domingo 22",
        quote: "Que consolo traz a você \"a ressurreição da carne\"? R. Meu consolo é que depois desta vida minha alma será imediatamente elevada para Cristo, seu Cabeça (1). E que também está minha carne, ressuscitada pelo poder de Cristo, será unida novamente à minha alma e se tornará semelhante ao corpo glorioso de Cristo (2).",
      },
      {
        docId: "frm",
        sectionId: "frm-s73",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, XII. Escatologia — 3. A segunda vinda de Cristo",
        quote: "A ressurreição de Cristo, seguida do envio do Espírito Santo, inaugurou uma nova era, que a Escritura denomina de últimos dias. O cristão neste tempo presente vive na realidade “semiescatológica” do “já”, da obra consumada por Cristo, e do “ainda não”, da consumação futura.",
      },
      {
        docId: "frm",
        sectionId: "frm-s74",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, XII. Escatologia — 4. A ressurreição dos mortos",
        quote: "Os mortos que pertencem a Cristo serão ressurretos pelo seu poder, com corpo semelhante ao 21 dele e apropriado para o estado eterno de comunhão com Deus e gozo perpétuo. Quanto aos perdidos, eles também serão ressuscitados, mas para o juízo e o castigo eterno.",
      },
      {
        docId: "frm",
        sectionId: "frm-s75",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, XII. Escatologia — 5. O juízo final",
        quote: "Cristo retornará a este mundo como seu juiz, pois é o Filho do Homem e o Rei que reina sobre ele eternamente. Ele julgará os vivos e os mortos e não mostrará nenhum favoritismo nem parcialidade.",
      },
      {
        docId: "frm",
        sectionId: "frm-s77",
        ref: "Declaração de Fé da Fraternidade Reformada Mundial, XII. Escatologia — 7. A nova criação",
        quote: "Após a volta de Cristo, Deus recriará o universo físico, e seu povo ressurreto, investido de imortalidade e perfeição, viverá sob o governo de Cristo neste novo céu e nova terra para sempre.",
      },
      {
        docId: "westminster-cfw",
        sectionId: "westminster-cfw-s17",
        ref: "Confissão de Fé de Westminster, Capítulo XVII — DA PERSEVERANÇA DOS SANTOS",
        quote: "I. Os que Deus aceitou em seu Bem-amado, os que ele chamou eficazmente e santificou pelo seu Espírito, não podem decair do estado da graça, nem total, nem finalmente; mas, com toda a certeza hão de perseverar nesse estado até o fim e serão eternamente salvos. Fil. 1: 6; João 10: 28-29; I Ped. 1:5, 9. II.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s37",
        ref: "Breve Catecismo de Westminster, Pergunta 37 hora da morte?",
        quote: "Quais são as bênçãos que os fiéis recebem de Cristo na R. As almas dos fiéis na hora da morte são aperfeiçoadas em santidade, e imediatamente entram na glória; e os corpos que continuam unidos Cristo, descansam na sepultura até a ressurreição. Ref. Ap 14.13; Lc 23.43; At 7.55, 59; Fp 1.23; 1Ts 4.14; Jo 5.28-29; 14.2-3; Hb 12.22-23.",
      },
      {
        docId: "guanabara",
        sectionId: "guanabara-s5",
        ref: "Confissão da Guanabara, Artigo IV",
        quote: "Cremos que nosso Senhor Jesus Cristo virá julgar os vivos e os mortos, em forma visível e humana como subiu ao céu, executando tal juízo na forma em que nos predisse no capítulo vinte e cinco de Mateus, tendo todo o poder de julgar, a Ele dado pelo Pai, sendo homem.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s87",
        ref: "Catecismo Maior de Westminster, Pergunta 87",
        quote: "Que devemos crer acerca da ressurreição? Devemos crer que no último dia haverá uma ressurreição geral dos mortos, dos justos e dos injustos; então os que se acharem vivos serão mudados em um momento, e os mesmos corpos dos mortos, que têm jazido na sepultura, estando então novamente unidos às suas almas para sempre, serão ressuscitados…",
      },
      {
        docId: "dort",
        sectionId: "dort-s4",
        ref: "Cânones de Dort, Cabeça V",
        quote: "1. Aqueles que, de acordo com o seu propósito, Deus chama à comunhão do seu Filho, nosso Senhor Jesus Cristo, e regenera pelo seu Santo Espírito, Ele certamente os livra do domínio e da escravidão do pecado.",
      },
      {
        docId: "breve-catecismo",
        sectionId: "breve-catecismo-s102",
        ref: "Breve Catecismo de Westminster, Pergunta 102",
        quote: "Pelo que oramos na segunda petição?\n\nR. Na segunda petição, que é: \"Venha o Teu reino\", pedimos que o reino de Satanás seja destruído e que o reino da graça seja adiantado; que nós e os outros a ele sejamos guiados e nele guardados, e que cedo venha o reino da glória.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s58",
        ref: "Catecismo de Heidelberg, Pergunta 58",
        quote: "Que consolo traz a você o artigo sobre a vida eterna?\n\nR. Meu consolo é que, como já percebo no meu coração o início da alegria eterna (1) , depois desta vida terei a salvação perfeita.",
      },
      {
        docId: "heidelberg",
        sectionId: "heidelberg-s123",
        ref: "Catecismo de Heidelberg, Pergunta 123",
        quote: "Qual é a segunda petição?\n\nR. \"Venha o teu reino\". Quer dizer: Governa-nos por tua palavra e por teu Espírito, de tal maneira que, cada vez mais, nos submetamos a Ti (1) ;conserve e aumenta tua igreja (2) ;destrói as obras do diabo, e todo poder que se levanta contra Ti, e todos os maus planos que são inventados contra tua santa Palavra (3) ;até que venha a plenitude de teu reino (4) ,em que Tu serás tudo em todos (5).",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s89",
        ref: "Catecismo Maior de Westminster, Pergunta 89",
        quote: "Que sucederá aos ímpios no dia do juízo?\n\nNo dia do juízo os ímpios serão postos à mão esquerda de Cristo, e sob clara evidência e plena convicção das suas próprias consciências terão pronunciada contra si a terrível, porem justa, sentença de condenação;\n\nentão serão excluídos da presença favorável de Deus e da gloriosa comunhão com Cristo, com e seus santos, e com todos os santos anjos e lançados no inferno, para serem punidos com tormentos indizíveis, do corpo e da alma, com o diabo e seus anjos para sempre.",
      },
      {
        docId: "catecismo-maior",
        sectionId: "catecismo-maior-s90",
        ref: "Catecismo Maior de Westminster, Pergunta 90",
        quote: "Que sucederá aos justos no dia do juízo?\n\nNo dia do juízo os justos, sendo arrebatados para encontrar a Cristo nas nuvens, serão postas à sua destra e ali, abertamente, reconhecidos e justificados, se unirão com Ele para julgar os réprobos, anjos e homens; e serão recebidos no céu, onde serão plenamente e para sempre libertados de todo o pecado e miséria, cheios de gozos inefáveis, feitos perfeitamente santos e felizes, no corpo e na alma, na companhia de inumeráveis santos e anjos, mas especialmente na imediata visão e fruição de Deus o Pai, de nosso Senhor Jesus Cristo e do Espírito Santo, por toda a eternidade.",
      },
    ],
  },
];
