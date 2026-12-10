// Fase 6 — Catecismo Anglicano (1662), do Livro de Oração Comum (LOC).
//
// Texto integral transcrito da edição da Igreja Anglicana Reformada do
// Brasil (IARB): "Catecismo Anglicano – LOC 1662". Correções limitadas a
// artefatos óbvios de extração do PDF (espaçamento quebrado, hifenização);
// o conteúdo, a ordem e as formulações do texto foram preservados.
//
// As secções (id catecismo-anglicano-1662-s1 … s9) seguem as divisões
// naturais do catecismo e são as mesmas referências usadas pelos excertos
// da Harmonia Temática das Confissões Reformadas
// (src/data/harmoniaTematica.ts). Para que o botão "Ler o texto integral"
// da Harmonia abra este catecismo, o documento ainda precisa ser incluído
// em src/data/confessionalDocs* com o id 'catecismo-anglicano-1662' e
// estas mesmas secções — ver CATECISMO_ANGLICANO_1662_SECTIONS abaixo.

export interface CatecismoAnglicanoSection {
  id: string;
  title: string;
  text: string;
}

export const CATECISMO_ANGLICANO_1662_SECTIONS: CatecismoAnglicanoSection[] = [
  {
    id: 'catecismo-anglicano-1662-s1',
    title: 'O nome cristão e o Batismo',
    text: `Pergunta. Qual é o seu nome?

Responder. M.F

Pergunta. Quem te deu este nome?

Responder. Meus Padrinhos e Madrinhas em meu Batismo; onde fui feito membro de Cristo, filho de Deus e herdeiro do reino dos céus.

Pergunta. O que seus padrinhos e madrinhas fizeram então por você?

Responder. Eles prometeram e juraram três coisas em meu nome. Primeiro, que eu deveria renunciar ao diabo e todas as suas obras, as pompas e vaidade deste mundo perverso, e todos os desejos pecaminosos da carne. Em segundo lugar, que devo acreditar em todos os artigos da fé cristã. E em terceiro lugar, que eu devo guardar a santa vontade e os mandamentos de Deus, e andar na mesma todos os dias da minha vida.

Pergunta. Não achas que és obrigado a crer e a fazer o que te prometeram?

Responder. Sim, em verdade: e com a ajuda de Deus assim o farei. E agradeço de coração ao nosso Pai celestial, que ele me chamou para este estado de salvação, por Jesus Cristo nosso Salvador. E rogo a Deus que me dê sua graça, para que eu continue na mesma até o fim de minha vida.`,
  },
  {
    id: 'catecismo-anglicano-1662-s2',
    title: 'Os Artigos da Crença (Credo Apostólico)',
    text: `Catequista. Ensaie os artigos de sua crença.

Responder. EU ACREDITO em Deus Pai Todo-Poderoso, Criador do céu e da terra: E em Jesus Cristo seu único Filho nosso Senhor, que foi concebido pelo Espírito Santo, nasceu da Virgem Maria, sofreu sob Pôncio Pilatos, foi crucificado, morto e sepultado: Ele desceu ao lugar dos mortos; No terceiro dia ele ressuscitou dos mortos; Ele subiu ao céu e está assentado à direita de Deus Pai Todo-Poderoso; De lá ele virá para julgar os vivos e os mortos.

Eu acredito no Espírito Santo; Na santa Igreja Católica; A Comunhão dos Santos; O perdão dos pecados; A ressurreição do corpo, e a vida eterna. Amém.

[Nota: “católica” significa “universal”: a santa Igreja Católica é a Igreja de Cristo em todos os tempos e lugares, e não uma igreja ou denominação específica.]

Pergunta. O que você aprende principalmente nestes artigos de sua crença?

Responder. Primeiro, aprendo a acreditar em Deus Pai, que me fez, e fez a todo o mundo.

Em segundo lugar, no Deus Filho, que me redimiu, e toda a humanidade.

Em terceiro lugar, em Deus o Espírito Santo, que me santifica, e a todo o povo eleito de Deus.`,
  },
  {
    id: 'catecismo-anglicano-1662-s3',
    title: 'Os Dez Mandamentos',
    text: `Pergunta. Você disse que seus padrinhos e madrinhas prometeram por você que você deveria guardar os mandamentos de Deus. Diga-me quantos são?

Responder. Dez.

Pergunta. Quais são eles?

Responder. O mesmo que Deus falou no capítulo vinte do Êxodo, dizendo: Eu sou o Senhor teu Deus, que te tirei da terra do Egito, da casa da servidão.

1. Não terás outros deuses além de mim.

2. Não farás para ti nenhuma imagem esculpida, nem a semelhança de qualquer coisa que está em cima no céu, ou embaixo na terra, ou nas águas embaixo da terra. Não te prostrarás diante delas, nem as adorarás. Pois eu, o Senhor teu Deus, sou um Deus zeloso e visito os pecados dos pais sobre os filhos até a terceira e quarta geração daqueles que me odeiam e mostro misericórdia a milhares daqueles que me amam e guardam meus mandamentos.

3. Não tomarás o nome do Senhor teu Deus em vão; porque o Senhor não terá por inocente o que tomar o seu nome em vão.

4. Lembra-te do dia do shabat, para mantê-lo santo. Seis dias trabalharás, e farás toda a tua obra, mas o sétimo dia é o shabat do SENHOR teu Deus, nele não farás obra alguma, nem tu, nem teu filho, nem tua filha, nem teu servo, nem tua serva, nem teu gado, nem teu estrangeiro que está dentro das tuas portas, pois em seis dias o SENHOR fez os céus e a terra, o mar e tudo que neles há, e descansou no sétimo dia. Portanto, o SENHOR abençoou o dia do shabat e o santificou.

5. Honra teu pai e tua mãe; para que se prolonguem os teus dias na terra que o Senhor teu Deus te dá.

6. Não Assassinarás

7. Não cometerás adultério.

8. Não roubarás.

9. Não dás testemunho falso contra o teu próximo.

10. Não cobiçarás a casa do teu próximo, não cobiçarás a mulher do teu próximo, nem o seu servo, nem a sua serva, nem o seu boi, nem o seu jumento, nem qualquer coisa que seja dele.

Pergunta. O que você aprende principalmente por esses mandamentos?

Responder. Aprendo duas coisas: meu dever para com Deus e meu dever para com o próximo.`,
  },
  {
    id: 'catecismo-anglicano-1662-s4',
    title: 'O dever para com Deus e para com o próximo',
    text: `Pergunta. Qual é o seu dever para com Deus?

Responder. Meu dever para com Deus é acreditar nele, temê-lo e amá-lo, com todo o meu coração, com toda a minha mente, com toda a minha alma e com todas as minhas forças; para adorá-lo, para lhe dar graças, para colocar toda minha confiança nele, para invocá-lo, para honrar seu santo nome e sua palavra, e para servi-lo verdadeiramente todos os dias de minha vida.

Pergunta. Qual é o seu dever para com o seu próximo?

Responder. Meu dever para com meu próximo é amá-lo como a mim mesmo e fazer a todos os homens o que eu gostaria que me fizessem: amar, honrar e socorrer meu pai e minha mãe: honrar e obedecer à rainha e a todos os que estão sobre a autoridade dela: Para me submeter a todos os meus governantes, professores, pastores e mestres espirituais: Para me orientar humildemente e reverentemente a todos os meus superiores: Para não ferir ninguém por palavra ou ação: Para ser verdadeiro e justo em todas as minhas negociações: Para não ter malícia nem ódio em meu coração: Para impedir minhas mãos de sonegar e roubar, e minha língua de falar mal, mentir e caluniar: Para manter meu corpo em temperança, sobriedade e castidade: Não cobiçar nem desejar outro bens dos Homens; mas aprender e trabalhar verdadeiramente para obter meu próprio sustento e cumprir meu dever naquele estado de vida para o qual agradará a Deus chamar-me.

Catequista. Meu bom filho, saiba disso, que tu não és capaz de fazer estas coisas por ti mesmo, nem de andar nos mandamentos de Deus e de servi-lo, sem sua graça especial; que tu deves aprender em todos os momentos a pedir por oração diligente. Deixe-me ouvir, portanto, se você pode orar o Pai Nosso.`,
  },
  {
    id: 'catecismo-anglicano-1662-s5',
    title: 'A Oração do Senhor (Pai Nosso)',
    text: `Responder. Pai NOSSO que estás nos céus, santificado seja o teu nome, venha o teu reino, seja feita a tua vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; E perdoa-nos as nossas dividas, assim como nós perdoamos aos nossos devedores; E não nos deixes cair em tentação, mas livra-nos do mal. Amém.

Pergunta. O que você deseja de Deus nesta Oração?

Responder. Desejo que meu Senhor Deus, nosso Pai celestial, que é o doador de toda a bondade, envie sua graça a mim e a todas as pessoas, para que possamos adorá-lo, servi-lo e obedecê-lo, como devemos fazer. E rogo a Deus que nos envie todas as coisas necessárias tanto para nossa alma como para nosso corpo; e que ele será misericordioso conosco e nos perdoará nossos pecados; e que vai agradar a ele nos salvar e nos defender em todos os perigos espiritual e corporais; e que ele nos protegerá de todo pecado e maldade, e de nosso inimigo espiritual, e da morte eterna. E isso eu espero que ele faça por sua misericórdia e bondade, por nosso Senhor Jesus Cristo. E, portanto, digo: Amém, que assim seja.`,
  },
  {
    id: 'catecismo-anglicano-1662-s6',
    title: 'Os Sacramentos — o que é um Sacramento',
    text: `Pergunta. QUANTOS sacramentos ordenou Cristo em sua Igreja?

Responder. Apenas dois, geralmente necessários para a salvação; isto é, Batismo e Ceia do Senhor.

Pergunta. O que queres dizer com esta palavra Sacramento?

Responder. Quero dizer um sinal externo e visível de uma graça espiritual e interna dada a nós, ordenada pelo próprio Cristo, como um meio pelo qual recebemos a mesma, e uma promessa para nos assegurar disso.

Pergunta. Quantas partes existem em um Sacramento?

Responder. Dois: o sinal visível externo e a graça espiritual interna.`,
  },
  {
    id: 'catecismo-anglicano-1662-s7',
    title: 'Os Sacramentos — o Batismo',
    text: `Pergunta. Qual é o sinal ou forma visível externo no Batismo?

Responder. Água: onde a pessoa é batizada, Em Nome do Pai e do Filho e do Espírito Santo.

Pergunta. Qual é a graça interior e espiritual?

Responder. Uma morte para o pecado e um novo nascimento para a justiça: por sermos, por natureza, nascidos no pecado e filhos da ira, somos feitos filhos da graça.

Pergunta. O que é exigido das pessoas para serem batizadas?

Responder. Arrependimento, por meio do qual eles abandonam o pecado; e fé, por meio da qual eles crêem firmemente nas promessas de Deus, feitas a eles naquele Sacramento.

Pergunta. Por que então os bebês são batizados, se por causa de sua tenra idade não podem realizá-los?

Responder. Porque eles prometem a ambos por meio de fianças: promessa que, quando chegarem à idade, eles próprios estão fadados a cumprir.`,
  },
  {
    id: 'catecismo-anglicano-1662-s8',
    title: 'Os Sacramentos — a Ceia do Senhor',
    text: `Pergunta. Por que o Sacramento da Ceia do Senhor foi ordenado?

Responder. Para a lembrança contínua do sacrifício da morte de Cristo e dos benefícios que recebemos por meio disso.

Pergunta. Qual é a parte externa ou sinal da Ceia do Senhor?

Responder. Pão e Vinho, que o Senhor ordenou que fossem recebidos.

Pergunta. Qual é a parte interna, ou coisa significada?

Responder. O Corpo e o Sangue de Cristo, que são verdadeiramente tomados e recebidos pelos fiéis na Ceia do Senhor.

Pergunta. Quais são os benefícios dos quais somos participantes?

Responder. O fortalecimento e o refrigério das nossas almas pelo Corpo e Sangue de Cristo, como os nossos corpos o são pelo Pão e pelo Vinho.

Pergunta. O que é exigido daqueles que vêm à Ceia do Senhor?

Responder. Para examinar a si mesmos, se eles se arrependem verdadeiramente de seus pecados anteriores, firmemente decididos a levar uma nova vida; tenha uma fé viva na misericórdia de Deus por meio de Cristo, com uma grata lembrança de sua morte; e seja caridoso com todos os homens.`,
  },
  {
    id: 'catecismo-anglicano-1662-s9',
    title: 'A instrução das crianças e a Confirmação',
    text: `O Reverendo de cada Paróquia deve diligentemente aos Domingos e Dias Santos, após a segunda Lição da Oração Vespertina, abertamente na Igreja instruir e examinar tantos Filhos de sua Paróquia enviados a ele, como ele achar conveniente, em alguma parte deste Catecismo.

E todos os pais, mães, mestres e damas farão com que seus filhos, servos e aprendizes (que não aprenderam o catecismo) venham à Igreja na hora indicada e obedientemente ouçam e sejam ordenados pelo, até que tenham aprendido tudo o que está aqui designado para que aprendam.

Assim que os Filhos atingirem uma idade competente e puderem dizer, em sua língua materna, o Credo, o Pai Nosso e os Dez Mandamentos; e também pode responder a outras questões deste curto Catecismo; devem ser levados ao bispo: E cada um terá um padrinho, ou uma madrinha, como testemunha de sua confirmação.

E sempre que o Bispo fornecer conhecimento para que as Crianças sejam trazidas a ele para sua Confirmação, o Reverendo de cada Paróquia trará ou enviará por escrito, com sua assinatura, os nomes de todas as pessoas dentro de sua Paróquia, como ele deve achar adequado ser apresentado ao Bispo para ser confirmado. E, se o bispo aprová-los, ele deve confirmá-los da maneira seguinte.`,
  },
];

export const CATECISMO_ANGLICANO_1662 = {
  id: 'catecismo-anglicano-1662',
  title: 'Catecismo Anglicano (1662)',
  origin: 'Catecismo Anglicano (1662)',
  source:
    'Catecismo Anglicano – LOC 1662, Igreja Anglicana Reformada do Brasil (IARB)',
  content:
    'Catecismo Anglicano – LOC 1662\nIgreja Anglicana Reformada do Brasil — IARB\n\n' +
    CATECISMO_ANGLICANO_1662_SECTIONS.map((s) => s.text).join('\n\n'),
};
