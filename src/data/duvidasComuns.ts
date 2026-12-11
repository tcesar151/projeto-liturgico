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
  'Se você está acostumado a cultos e devocionais mais espontâneos, ou tem receio de que uma estrutura fixa pareça ritualismo vazio, estas respostas mostram como a tradição reformada clássica fundamenta a liturgia, o calendário cristão e o ofício diário nas Escrituras.';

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
];
