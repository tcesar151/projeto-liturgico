// Dúvidas comuns sobre a adoração reformada — Fase 8.
//
// Texto-base enviado por Tiago em 2026-12-10, adaptado para o contexto do
// aplicativo. A doutrina e as referências bíblicas foram mantidas exatas;
// nenhuma citação foi inventada. As referências são renderizadas como
// links clicáveis (BibleRefText) para o texto integral da Bíblia ARA local.
// Referências a confissões aparecem em texto, sem citação inventada.

export interface DuvidaComum {
  pergunta: string;
  resposta: string;
}

export interface ParteDuvidasComuns {
  titulo: string;
  perguntas: DuvidaComum[];
}

export const DUVIDAS_COMUNS_TITULO =
  'Por que seguir uma liturgia? Dúvidas comuns sobre a adoração reformada';

export const DUVIDAS_COMUNS_INTRODUCAO =
  'Se você está acostumado a cultos e devocionais mais espontâneos, ou tem receio de que uma estrutura fixa pareça ritualismo vazio, estas respostas mostram como a tradição reformada clássica fundamenta a liturgia, o calendário cristão e o ofício diário nas Escrituras. No fim, há também perguntas práticas sobre como usar os recursos do aplicativo no dia a dia, na família e na igreja.';

export const DUVIDAS_COMUNS_PARTES: ParteDuvidasComuns[] = [
  {
    titulo: 'Parte 1: Dúvidas sobre espiritualidade, espontaneidade e acolhimento',
    perguntas: [
      {
        pergunta:
          'Seguir um roteiro escrito não torna a oração e o culto mecânicos e frios?',
        resposta:
          'A constância não é inimiga da sinceridade, ela é o trilho por onde a fé caminha. Na Bíblia, a oração repetida com fé é ensinada pelo próprio Cristo no Pai Nosso (Mt 6.9-13) e praticada no livro de Salmos, o hinário e livro de orações inspirado do povo de Deus (Sl 119.164; Lc 11.1-2). A frieza espiritual não nasce da forma bíblica, mas do coração humano, como Jesus advertiu ao citar Isaías: "Este povo honra-me com os lábios, mas o seu coração está longe de mim" (Mt 15.8; Is 29.13). Isso pode ocorrer tanto em uma liturgia histórica quanto em uma reunião totalmente improvisada.',
      },
      {
        pergunta:
          'Uma liturgia pré-programada não limita a ação do Espírito Santo?',
        resposta:
          'O Espírito Santo não age apenas no improviso, Ele prometeu agir ordinariamente por meio da Palavra lida e pregada, da oração e dos sacramentos (Rm 10.17; 1Pe 1.23). Como a liturgia reformada é saturada das Escrituras do início ao fim, e as Escrituras são "a espada do Espírito" (Ef 6.17), ela prepara o ambiente exato em que o Espírito opera para gerar arrependimento, consolo e santificação (Jo 17.17; 2Tm 3.16-17). Além disso, a própria Escritura ordena que o culto congregacional seja planejado para a edificação mútua e não para a confusão (1Co 14.26, 33).',
      },
      {
        pergunta:
          'Essa linguagem e essa estrutura não afastam os visitantes?',
        resposta:
          'A própria Reforma removeu a verdadeira barreira ao abandonar o latim e celebrar o culto na língua do povo, obedecendo ao princípio apostólico de que tudo na igreja deve ser compreensível para edificar a todos (1Co 14.9, 16-19). Embora o culto exista primariamente para glorificar a Deus em espírito e em verdade (Jo 4.23-24), uma congregação que adora com reverência, clareza e alegria proclama o Evangelho de forma visível e audível a qualquer visitante (1Co 14.24-25; Hb 12.28). Além disso, o uso do Ofício Diário Reformado em casa, neste aplicativo, familiariza os cristãos com essa linguagem bíblica ao longo da semana (Dt 6.6-7).',
      },
      {
        pergunta:
          'Não há foco demais no intelecto e pouco espaço para a experiência com Deus?',
        resposta:
          'A Escritura não separa mente e coração, ela ordena que amemos a Deus de todo o coração, de toda a alma e de todo o entendimento (Mt 22.37) e que cantemos e oremos tanto com o espírito quanto com a mente (1Co 14.15; Cl 3.16). A liturgia conduz o adorador por inteiro: ilumina o entendimento com a verdade bíblica, confronta o pecado na confissão (1Jo 1.9), aquieta a consciência na certeza do perdão (Rm 5.1) e leva ao descanso em Cristo. A verdadeira experiência espiritual não depende de estímulos emocionais artificiais, mas da verdade da Palavra aplicada ao coração pelo Espírito Santo (Rm 12.1-2; Lc 24.32).',
      },
      {
        pergunta:
          'Igrejas e cristãos litúrgicos não acabam caindo no elitismo teológico?',
        resposta:
          'Quando isso ocorre, trata-se de um desvio pecaminoso que contradiz a própria essência da liturgia e do Evangelho (1Co 8.1; Fp 2.3). A doutrina e a ordem do culto existem para nos colocar de joelhos em humildade diante da majestade de Deus (Is 6.1-5; Tg 4.6), jamais para inflar o ego. Ao mesmo tempo, humildade não significa relativismo: somos chamados a zelar pela sã doutrina e instruir com mansidão e firmeza (2Tm 2.24-25; Tt 1.9), sem confundir convicção bíblica com soberba.',
      },
    ],
  },
  {
    titulo: 'Parte 2: Dúvidas teológicas sobre Reforma, Bíblia e tradição',
    perguntas: [
      {
        pergunta:
          'Usar uma liturgia histórica não fere o Princípio Regulador do Culto (PRC)?',
        resposta:
          'O culto reformado litúrgico é estritamente fiel aos elementos instituídos por Deus: leitura e pregação da Palavra (1Tm 4.13; 2Tm 4.2), oração (1Tm 2.1, 8), canto congregacional (Ef 5.19) e sacramentos (Mt 28.19; 1Co 11.23-26). Contudo, como ensina a Confissão de Fé de Westminster (Cap. I, Seção VI), as circunstâncias que organizam esses elementos, como horários, ordem das leituras e formas de resposta congregacional, como o "Amém" do povo em Ne 8.6 e 1Co 14.16, são ordenadas pela prudência cristã, seguindo a regra apostólica: "Tudo, porém, seja feito com decência e ordem" (1Co 14.40).',
      },
      {
        pergunta:
          'Manter estruturas antigas não é conservar resquícios do catolicismo romano?',
        resposta:
          'A Reforma Protestante foi uma reforma da Igreja segundo as Escrituras, não uma tentativa de apagar 1.500 anos de história cristã. A própria Bíblia nos exorta a reter o padrão das sãs palavras transmitidas desde os apóstolos (2Tm 1.13; Jd 3) e a caminhar nas veredas antigas da verdade (Jr 6.16). A postura reformada clássica rejeita tudo o que contraria a Bíblia (Gl 1.8), mas preserva com gratidão o patrimônio bíblico e edificante da Igreja Antiga (1Ts 5.21). Compartilhar raízes históricas com a igreja dos primeiros séculos não compromete em nada a pureza do Evangelho.',
      },
      {
        pergunta:
          'Acompanhar o Ano Litúrgico não diminui a importância do Dia do Senhor?',
        resposta:
          'Concordamos plenamente que o domingo, o Dia do Senhor (Ap 1.10; At 20.7; 1Co 16.2), é o único dia santo semanal instituído por Deus. O Calendário Cristão não é observado como obrigação de consciência ou superstição legalista (Rm 14.5-6; Cl 2.16-17), mas como uma ferramenta pedagógica (Segunda Confissão Helvética, Cap. XXIV). Ele ajuda a igreja e a família a percorrerem "todo o desígnio de Deus" (At 20.27) ao longo do ano, evitando que a leitura bíblica e a pregação fiquem presas apenas aos temas favoritos de cada pregador.',
      },
      {
        pergunta:
          'Celebrar a Santa Ceia toda semana não tira a centralidade da pregação?',
        resposta:
          'Na teologia reformada, Palavra e Sacramento não competem entre si, eles se completam, assim como ocorreu na Igreja Primitiva, que perseverava continuamente "na doutrina dos apóstolos e na comunhão, no partir do pão e nas orações" (At 2.42; At 20.7). O uso sistemático do lecionário garante que a Escritura seja lida e pregada amplamente, abrangendo extensas porções tanto do Antigo quanto do Novo Testamento. Já a Santa Ceia, conforme defendia o próprio João Calvino, é um meio ordinário de graça pelo qual Cristo alimenta espiritualmente o seu povo (1Co 10.16; 1Co 11.23-26). Aquilo que o Senhor instituiu para nossa edificação não se torna trivial nem perde seu valor pela frequência.',
      },
      {
        pergunta:
          'Cantar hinos cristãos não abandona a prática reformada da Salmodia Exclusiva?',
        resposta:
          'A tradição reformada concede aos Salmos um lugar de honra insubstituível no culto e na devoção diária, pois são o hinário inspirado por Deus. Contudo, o Novo Testamento orienta a igreja a edificar-se mutuamente cantando "salmos, hinos e cânticos espirituais" (Ef 5.19; Cl 3.16), e o próprio livro de Apocalipse registra cânticos redentivos dirigidos explicitamente ao Cordeiro exaltado (Ap 5.9-10). Por isso, o Saltério de Genebra, organizado sob supervisão de João Calvino, já incluía cânticos do Novo Testamento, como o Cântico de Simeão (Lc 2.29-32), e versões métricas dos Dez Mandamentos e do Credo Apostólico. Resgatar o canto dos Salmos é essencial, mas proibir hinos bíblicos e cristocêntricos vai além do que as próprias Escrituras ordenam.',
      },
    ],
  },
  {
    titulo: 'Parte 3: Como usar os recursos litúrgicos no dia a dia',
    perguntas: [
      {
        pergunta: 'Por onde começo, se nunca orei com um ofício?',
        resposta:
          'Comece pequeno e com calma. Escolha um horário fixo, de manhã ou à noite, e faça o ofício curto daquele momento. Leia em voz alta, sem pressa, e termine com uma oração sua, com as suas palavras. Cinco a dez minutos bem feitos valem mais do que uma hora apressada. Na primeira semana, não tente entender tudo: deixe a forma conduzir você. A familiaridade vem com a repetição, como acontece com um caminho que percorremos todos os dias (Sl 119.105).',
      },
      {
        pergunta: 'Preciso fazer todos os ofícios do dia para estar fazendo certo?',
        resposta:
          'Não. O ofício é um auxílio, não uma lei nova. Daniel orava três vezes ao dia (Dn 6.10), e a igreja antiga marcava as horas com salmos, mas a sua realidade pode permitir um só momento por dia, e isso já é um começo fiel. Quem trabalha cedo pode orar à noite. Quem tem crianças pequenas pode fazer o ofício curto da manhã em família. Constância pequena e real edifica mais do que um plano grande abandonado na segunda semana.',
      },
      {
        pergunta: 'Como uso as leituras do lecionário sem me perder?',
        resposta:
          'O lecionário já escolheu as leituras do dia, então você não precisa decidir por onde começar. Leia na ordem apresentada, toque nas referências para abrir o texto e ouça a narração quando estiver ocupado ou cansado. Se o dia estiver corrido, priorize uma leitura, normalmente o evangelho, e deixe as outras para depois. Ao longo do ano, você terá passado por toda a Bíblia, e não só pelos textos favoritos (At 20.27).',
      },
      {
        pergunta: 'Para que servem a confissão, a certeza do perdão e a afirmação de fé no ofício?',
        resposta:
          'Cada momento tem um papel. Na confissão, reconhecemos o pecado sem desculpas (1Jo 1.9). Na certeza do perdão, ouvimos que Deus perdoa em Cristo, e não por merecimento nosso (Rm 5.1). Na afirmação de fé, dizemos em voz alta o que cremos, com o Credo ou com o catecismo, para a verdade ficar gravada no coração. Juntos, esses momentos impedem a devoção de virar só pedidos: primeiro Deus fala, nós respondemos.',
      },
      {
        pergunta: 'Posso usar a Liturgia Comum para dirigir o culto da minha igreja?',
        resposta:
          'Sim, ela foi feita para isso. Abra a liturgia do domingo, leia antes o bloco de adaptação à igreja local e as orientações para quem dirige o culto. Combine com o conselho o que será mantido, reduzido ou explicado, escolha os cânticos com antecedência e use o botão de copiar para montar o boletim ou a ordem do culto. A chamada, o voto, a invocação e a bênção variam a cada domingo, em rotação, para a igreja não cair na monotonia.',
      },
      {
        pergunta: 'Como uso os salmos e o cancioneiro na devoção e no culto?',
        resposta:
          'Os salmos são o hinário inspirado do povo de Deus e podem ser lidos, orados e cantados (Ef 5.19; Cl 3.16). No aplicativo, cada salmo e cântico traz o título, a primeira linha e o link para ouvir. Uma prática simples: ouça o salmo cantado antes do ofício, ou cante junto no fim. Em família, escolha um salmo por semana e repita até todos saberem de cor. Quem canta a Palavra, guarda a Palavra.',
      },
      {
        pergunta: 'E se eu falhar um dia ou uma semana inteira?',
        resposta:
          'Volte sem culpa e sem tentar compensar. O ofício não é uma dívida que acumula, é uma mesa posta todos os dias. Não leia as leituras atrasadas de uma vez: abra o dia de hoje e recomece daí. A vida cristã é feita de retornos, e Deus recebe quem volta (Lm 3.22-23). Se as falhas se repetirem, diminua o plano: um ofício curto, num horário possível, é melhor do que um plano perfeito que nunca acontece.',
      },
      {
        pergunta: 'Como levo isso para a família e para as crianças?',
        resposta:
          'Comece com pouco e com alegria. Um salmo curto, uma leitura breve, uma pergunta simples sobre o texto e uma oração de uma frase por pessoa já formam um culto familiar (Dt 6.6-7). Deixe as crianças lerem um versículo, escolherem o cântico e fazerem o Amém em voz alta. O aplicativo traz ofícios de família e oração pelas crianças na Liturgia Comum. O objetivo não é uma aula longa, é a casa aprender, junta, a ouvir a Deus.',
      },
      {
        pergunta: 'Quais recursos do aplicativo ajudam quem está começando?',
        resposta:
          'Use a narração das leituras quando os olhos estiverem cansados ou as mãos ocupadas. Use o modo de leitura contínua para orar sem tocar na tela a toda hora. Toque nas referências para abrir a Bíblia local e nas cores do calendário para entender a estação do ano cristão. Copie a liturgia do domingo para preparar o culto ou compartilhar com a equipe. E volte a esta página sempre que uma dúvida nova aparecer: aprender a liturgia é um caminho, não uma prova.',
      },
    ],
  },
];
