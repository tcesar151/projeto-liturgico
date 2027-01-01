import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookMarked,
  BookOpenText,
  Calendar,
  ChevronRight,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Heart,
  Home,
  Info,
  Moon,
  Music,
  ScrollText,
  Settings,
  Share2,
  Sun,
  Users,
} from 'lucide-react';
import { LiturgicalCalendarView } from '../components/LiturgicalCalendarView';
import {
  LecionarioAnualDiferencaExpansivel,
  LecionarioAnualEntendendo,
  LecionarioAnualSobre,
} from '../components/LecionarioAnualInfo';
import { LecionarioAnualVistaCompleto } from '../components/LecionarioAnualVistaCompleto';
import { LiturgiaComumView } from '../components/LiturgiaComumView';
import { HarmoniaLiturgicaView } from '../components/HarmoniaLiturgicaView';
import { HarmoniaAtalho, HarmoniaHinosTema } from '../components/HarmoniaHinos';
import { ConfessionalDocReader } from '../components/ConfessionalDocReader';
import { FirebaseLoginButton } from '../components/FirebaseLoginButton';
import { ProdutividadeView } from '../components/ProdutividadeView';
import { LiturgicalGuideView } from '../components/LiturgicalGuideView';
import { BibleRefText, LiturgicalText, getProseTextClass } from '../components/LiturgicalMark';
import { SupportProject } from '../components/SupportProject';
import { CancioneiroView } from '../components/CancioneiroView';
import { LiturgicalSymbolIcon } from '../components/LiturgicalSymbols';
import { PsalmCollectCard } from '../components/PsalmCollectCard';
import { FontSizeOption, MaisSection, ThemePreference, useAppState } from '../context/AppStateContext';
import { extractPsalmNumbersFromReferences, parseBibleReferences } from '../lib/bibleParser';
import { CONFESSIONAL_DOCUMENT_GROUPS } from '../lib/confessionalLinks';
import {
  getLectionaryEntryHymn,
  getLiturgyMomentSuggestedHymn,
  getThematicGuideHymn,
} from '../lib/hymnLinks';
import { getLectionarySubDays, ParsedWeekdayReading } from '../lib/lectionaryDetails';
import { computeBibleSunday, getLiturgicalInfo } from '../lib/liturgicalCalendar';
import { parseLiturgySections } from '../lib/liturgyFormatter';
import {
  getLectionarySundaySungPsalm,
  getLiturgyMomentSuggestedPsalm,
  getThematicGuideSuggestedPsalms,
  resolveSungPsalmsFromReferenceText,
} from '../lib/sungPsalmLinks';
import { CREEDS } from '../data/creeds';
import { CONFESSIONAL_DOCS } from '../data/confessionalDocs';
import { HARMONIA_TOPICOS } from '../data/harmoniaTematica';
import {
  CATECISMO_CONCLUSAO,
  CATECISMO_NOTA_EXPLICATIVA,
  CATECISMO_REFERENCIAS_BIBLIOGRAFICAS,
  CATECISMO_SUBTITULO,
  CATECISMO_TITULO,
  CATECISMO_TOTAL_PERGUNTAS,
  PEQUENO_CATECISMO,
} from '../data/pequenoCatecismo';
import { DEVOTIONAL_GUIDES } from '../data/devotionalGuides';
import { LECTIONARY_ENTRIES } from '../data/lectionary';
import { LITURGY_MODELS } from '../data/liturgies';
import { DAILY_AND_WEEKLY_OFFICES } from '../data/officesDailyAndWeekly';
import { SEASONAL_OFFICES } from '../data/officesSeasonal';
import { PRAYERS, SICK_PRAYERS } from '../data/prayers';
import { PSALM_COLLECTS } from '../data/psalms';
import { LiturgyModel, SeasonId } from '../data/types';
import { getEstacaoDoutrinaBySeasonId } from '../data/estacoesDoutrina';
import { EstacaoDoutrinaCard } from '../components/EstacaoDoutrinaCard';

const LITURGY_CATEGORY_LABELS: Record<LiturgyModel['category'], string> = {
  culto: 'Culto Solene & EBD',
  sacramentos: 'Sacramentos & Profissão de Fé',
  ordenacao: 'Ordenações & Instalação',
  ocasioes: 'Matrimônio & Ocasiões',
  pastoral: 'Cuidado Pastoral & Fúnebre',
  orientacoes: 'Orientações & Referências',
};

// Fase 6 — os quatro credos ecumênicos do Compêndio Confessional
// (comp-apostolico, comp-niceno, comp-calcedonia, comp-atanasio) já
// estão listados acima como Credos (src/data/creeds.ts); para haver uma
// única entrada por credo, eles são omitidos da lista de "Documentos
// Confessionais (offline)" abaixo. Os documentos em si continuam em
// CONFESSIONAL_DOCS, por isso os links "Ler o texto integral" da
// Harmonia Temática continuam a funcionar.
const COMP_CREDOS_JA_LISTADOS = new Set([
  'comp-apostolico',
  'comp-niceno',
  'comp-calcedonia',
  'comp-atanasio',
]);

// Fase 6 — Princípios de liturgia, resumidos do Diretório para a
// Adoração Pública do Guia Litúrgico Reformado (baseado no diretório da
// Orthodox Presbyterian Church – OPC), cap. I (pp. 22–30) e cap. II
// (pp. 31–34).
// Fase 7 — cada princípio ganhou `refs`: referências bíblicas clicáveis
// (texto integral ARA, via BibleRefText).
// Fase 9: texto reescrito a partir do texto-base do Tiago, inspirado no
// Guia, para ser profundo e claro para quem não está acostumado com a
// tradição litúrgica: 7 princípios (antes 5), com dois novos: cântico
// congregacional e salmodia inclusiva; credos, confissões e catecismos.
// Novas referências: Neemias 8:8; Colossenses 3:16; Efésios 5:19;
// Judas 1:3; 2 Timóteo 1:13-14; Salmo 96:9; 1 Coríntios 10:16.
// Fase 22 — 12 princípios em quatro blocos, textos escritos com
// palavras próprias a partir do Guia Litúrgico Reformado (Diretório
// para a Adoração Pública, capítulos I, II e V; "Liturgia: um serviço
// santo a Deus"; Instruções para o Culto Familiar) e do Manual de
// Culto das IERB (2024), nos modelos de culto, nas orações, nas cores
// e no ano eclesiástico. Sem ordens de celebração e sem costumes
// locais. Referências bíblicas clicáveis na ARA; referências
// confessionais nomeadas sem alterar os textos confessionais.
const PRINCIPIOS_LITURGIA: {
  bloco: string;
  itens: { title: string; body: string; refs: string }[];
}[] = [
  {
    bloco: 'Fundamentos',
    itens: [
      {
        title: 'Um encontro da aliança com Deus',
        body: 'O culto público não é uma reunião comum nem um espetáculo religioso. É um encontro real entre o Deus vivo e o seu povo, dentro da aliança que Ele mesmo estabeleceu. Deus toma sempre a iniciativa: convoca a igreja, acolhe os que chegam, purifica os corações pela confissão e pelo perdão, consagra o povo pela sua Palavra, alimenta-o à sua mesa e o envia de volta ao mundo com a sua bênção. Em cada um desses momentos, Cristo é o Mediador que nos apresenta ao Pai, e o Espírito Santo é quem torna o culto vivo, aplicando ao coração aquilo que é lido, pregado, cantado e recebido nos sacramentos.\n\nPor isso, a ordem do culto tem a forma de um diálogo. Deus fala, e a igreja responde; Deus dá, e a igreja recebe com fé e gratidão. Quem participa assim não assiste de fora: entra na presença do Rei, ouve a sua voz, confessa os pecados, recebe o perdão, senta-se à mesa e sai abençoado para viver a semana diante de Deus.',
        refs: 'Hebreus 10:25; Efésios 2:18; Hebreus 12:22-24',
      },
      {
        title: 'Adoração guiada pela Bíblia',
        body: 'Somente Deus tem o direito de dizer como deseja ser adorado. Na tradição reformada, esse cuidado recebe o nome de Princípio Regulador do Culto: os elementos do culto, aquilo que a igreja faz diante de Deus, precisam ter base clara nas Escrituras. A leitura e a pregação da Palavra, a oração, o cântico, os sacramentos e as ofertas não nasceram da criatividade humana; foram ordenados por Deus para o bem do seu povo.\n\nIsso não significa rigidez em tudo. As circunstâncias do culto, como o horário, o lugar, a língua e a melodia de um cântico, são ordenadas com prudência e decência, conforme o que edifica a congregação. A diferença é importante: nos elementos, obedecemos; nas circunstâncias, agimos com sabedoria. Assim, a igreja é protegida de modismos e de tradições vazias, e a liberdade verdadeira aparece onde Deus a colocou, dentro da sua Palavra.',
        refs: 'João 4:23-24; Deuteronômio 12:32; 1 Coríntios 14:40',
      },
      {
        title: 'O Dia do Senhor',
        body: 'Deus reservou um dia em cada sete para o descanso santo e para o culto do seu povo. No Antigo Testamento, esse dia era o sábado; com a ressurreição de Cristo, a igreja passou a se reunir no primeiro dia da semana, o Dia do Senhor. Nele, deixamos de lado os trabalhos comuns, não por preguiça, mas para nos dedicarmos a Deus, à sua Palavra e uns aos outros. O descanso também é um presente: ele nos lembra de que o mundo é sustentado por Deus, e não pelo nosso esforço.\n\nGuardar o Dia do Senhor pede preparo. Arrumar a casa, deixar as tarefas adiantadas e dormir bem na véspera ajuda a chegar ao culto com o coração disposto. No domingo, cabem o culto público, a leitura e a meditação na Palavra, o convívio com os irmãos e as obras de misericórdia e de necessidade, como cuidar de um enfermo. Assim, o dia inteiro, e não só uma hora dele, é santificado para o Senhor.',
        refs: 'Êxodo 20:8-11; Marcos 2:27-28; Atos 20:7; Hebreus 10:25',
      },
    ],
  },
  {
    bloco: 'Os elementos do culto',
    itens: [
      {
        title: 'Centrado nos meios de graça e na pregação expositiva',
        body: 'Deus fortalece a fé do seu povo por instrumentos simples que Ele mesmo instituiu, chamados meios de graça: a Palavra lida e pregada, a oração e os sacramentos. A leitura pública das Escrituras é a voz de Deus falando à congregação, e por isso a igreja lê a Bíblia de forma ampla e equilibrada ao longo do ano, com o auxílio do lecionário, para ouvir todo o conselho de Deus, e não apenas os trechos preferidos. A Lei de Deus também é lida: ela funciona como espelho, mostrando o nosso pecado, e como guia, mostrando o caminho da gratidão.\n\nO centro da proclamação é a pregação expositiva, em que o pastor explica o sentido do texto bíblico e o aplica ao coração da igreja, anunciando Cristo em toda a Escritura. A pregação fiel não entretém nem impressiona; ela confronta, consola e alimenta. É pela Palavra pregada que a fé nasce e cresce, e é diante dela que o povo responde com confissão, cântico e obediência.',
        refs: 'Atos 2:42; Neemias 8:8; Romanos 10:17; 2 Timóteo 4:2',
      },
      {
        title: 'A oração da igreja',
        body: 'A oração atravessa o culto inteiro. Começamos invocando o nome de Deus, confessamos os pecados depois de ouvir a sua Lei, pedimos iluminação para entender a Palavra, intercedemos pela igreja, pelas autoridades, pelos enfermos e por todos os homens, e oramos juntos o Pai Nosso, a oração que o próprio Senhor ensinou. A oração pública é a voz da congregação inteira, e por isso quem ora em nome de todos deve falar com clareza e simplicidade, para que cada pessoa possa acompanhar e dizer o seu Amém com entendimento.\n\nA tradição reformada aprendeu com Calvino quatro cuidados para orar bem: reverência diante da majestade de Deus, sinceridade de quem reconhece a própria necessidade, confiança posta somente na bondade de Deus, e não em nós mesmos, e esperança firme de ser ouvido. Orar assim, no culto e em casa, forma um povo que depende de Deus em tudo e que aprende a pedir, agradecer e interceder com as palavras da própria Escritura.',
        refs: 'Mateus 6:9-13; 1 Timóteo 2:1-2; Salmo 51:17; Hebreus 4:16',
      },
      {
        title: 'Cântico congregacional e salmodia inclusiva',
        body: 'No culto reformado, quem canta é a congregação inteira. A voz unida da igreja é o principal instrumento, e os músicos servem a essa voz, sustentando o canto do povo em vez de substituí-lo. Cantamos os Salmos bíblicos, o hinário inspirado por Deus, que coloca nos nossos lábios palavras para cada estação da vida cristã, do louvor ao lamento. Junto deles, cantamos hinos históricos e cânticos fiéis às Escrituras. Essa prática é a salmodia inclusiva: os Salmos têm o lugar de honra, sem excluir os demais cânticos que ensinam a verdade.\n\nA igreja antiga também nos deixou os cânticos ordinários da liturgia, como o Kyrie, o Gloria, o Sanctus e o Agnus Dei, e o Saltério de Genebra incluiu cânticos tirados da própria Bíblia, como o Cântico de Simeão e os Dez Mandamentos. Para escolher o que cantar, olhamos o texto antes da melodia: a letra precisa ser verdadeira, clara e edificante, e a música precisa servir às palavras e caber na voz do povo. Assim, cantando, a igreja ensina e admoesta a si mesma com a verdade do Evangelho.',
        refs: 'Colossenses 3:16; Efésios 5:19; Salmo 95:1-2',
      },
      {
        title: 'Enraizado nos credos, confissões e catecismos',
        body: 'A fé cristã tem história e solidez. Por isso, a igreja confessa junta os credos antigos, como o Credo Apostólico e o Credo Niceno, e aprende com as confissões e os catecismos da Reforma, como Westminster e Heidelberg. No culto, a confissão corporativa da fé coloca nos lábios de todos a mesma verdade, e a leitura e o ensino do catecismo formam a congregação com doutrina clara, pergunta a pergunta, semana após semana.\n\nEsses documentos não substituem a Bíblia. Eles funcionam como mapas fiéis que resumem o ensino das Escrituras, unem a nossa voz à dos cristãos de todos os séculos e protegem a igreja contra erros e modismos passageiros. No lar, o catecismo ajuda os pais a ensinar os filhos com palavras certas e curtas. Uma igreja enraizada assim sabe o que crê, sabe por que crê e consegue dar razão da sua esperança com mansidão.',
        refs: 'Judas 1:3; 2 Timóteo 1:13-14; Romanos 10:9-10',
      },
      {
        title: 'A Ceia do Senhor toda semana',
        body: 'Palavra e sacramento caminham juntos. Os sacramentos são sinais e selos da promessa de Deus: sinais, porque mostram visivelmente a graça anunciada na Palavra; selos, porque confirmam essa promessa ao coração de quem crê. A eficácia deles não está no ato humano de administrá-los, nem em quem os recebe por costume, mas na promessa de Deus e na obra do Espírito Santo, que une os eleitos a Cristo e os alimenta pela fé, como ensinam o Catecismo Menor de Westminster, na pergunta 91, e a Confissão Escocesa. O batismo, por sua vez, é o sinal da aliança aplicado uma só vez, e a sua força repousa na graça de Deus, não na mão de quem batiza.\n\nPor isso, buscamos celebrar a Ceia do Senhor todos os domingos, como a igreja dos apóstolos fazia. No culto, ouvimos o Evangelho na pregação e o recebemos visivelmente no pão e no vinho. A mesa semanal renova a nossa comunhão com Cristo e uns com os outros, e nos lembra de que a vida cristã é sustentada por Deus, domingo após domingo, até o dia em que cearemos com Ele no seu Reino.',
        refs: 'Atos 20:7; 1 Coríntios 10:16; 1 Coríntios 11:23-26; Mateus 28:19',
      },
    ],
  },
  {
    bloco: 'Ordem, tempo e espaço',
    itens: [
      {
        title: 'Reverente, ordenado e sobriamente belo',
        body: 'Deus é santo e majestoso, e por isso entramos na sua presença com reverência, alegria e gratidão. A ordem do culto expressa essa reverência: cada momento tem o seu lugar, o diálogo entre Deus e o povo se alterna com calma, e todos participam ativamente, lendo, orando, cantando e respondendo com o Amém. Nada é feito para distrair; tudo é feito para que a Palavra seja ouvida com clareza e o coração seja conduzido a Deus.\n\nO mesmo cuidado aparece no espaço do culto. Buscamos uma beleza sóbria, digna e acolhedora, sem ostentação: o púlpito com a Bíblia, a mesa da comunhão e a pia batismal ficam visíveis, porque apontam para a Palavra e para os sacramentos, o centro do encontro. A simplicidade e a ordem do ambiente servem à adoração, e não a si mesmas. Assim, o culto inteiro, do primeiro cântico à bênção final, forma um povo reverente, atento e cheio de alegria santa.',
        refs: 'Salmo 96:9; Hebreus 12:28; 1 Coríntios 14:40',
      },
      {
        title: 'O ano cristão e as cores litúrgicas',
        body: 'A igreja conta o tempo de um jeito próprio. O ano cristão percorre a história da redenção ao longo dos meses: o Advento nos prepara para a vinda de Cristo, o Natal celebra o seu nascimento, a Epifania mostra o Salvador às nações, a Quaresma nos chama ao arrependimento, a Páscoa proclama a ressurreição, o Pentecostes celebra a descida do Espírito, e o Tempo Comum nos faz crescer na vida ordinária da fé. Seguindo esse caminho ano após ano, o povo de Deus medita em todo o conselho de Deus, e o tempo comum da vida é santificado pela memória das obras de Cristo.\n\nAs cores litúrgicas acompanham esse caminho e ensinam sem palavras. O branco e o dourado marcam as grandes festas de Cristo, como o Natal e a Páscoa. O roxo, e o azul-marinho usado no Advento, falam de preparação, penitência e esperança vigilante. O verde é a cor do crescimento no Tempo Comum. O vermelho lembra o Espírito Santo e o testemunho dos mártires. O preto aparece nos dias de luto, como a Sexta-feira Santa. Quem aprende as cores aprende a ler o ano da igreja com os olhos.',
        refs: 'Lucas 4:16-21; Romanos 14:5-6; Colossenses 2:16-17',
      },
    ],
  },
  {
    bloco: 'A vida da igreja',
    itens: [
      {
        title: 'Crianças, famílias e o culto no lar',
        body: 'As crianças da aliança pertencem ao povo de Deus e têm lugar no culto público. Elas ouvem a Palavra, aprendem os cânticos, veem os sacramentos e crescem dentro da vida da igreja, assentadas com as suas famílias. Longe de serem um incômodo, as crianças no culto são um sinal de que a fé é transmitida de geração em geração, como Deus ordenou ao seu povo desde o princípio.\n\nEm casa, o culto doméstico continua o que o culto público começou. Ele é simples e constante: uma leitura da Bíblia, um salmo ou hino, algumas perguntas do catecismo e oração, em poucos minutos, todos os dias. O culto no lar não substitui o culto público, nem compete com ele; ele prepara a família para o domingo e prolonga o domingo pela semana. Pais que oram e leem com os filhos plantam a Palavra no coração deles, e a casa inteira aprende a viver diante de Deus.',
        refs: 'Deuteronômio 6:6-7; Salmo 78:4; Efésios 6:4; Mateus 19:14',
      },
      {
        title: 'Ofertas, misericórdia e envio',
        body: 'A oferta faz parte da adoração. Quando entregamos os dízimos e as ofertas, reconhecemos que tudo o que temos vem de Deus e devolvemos a Ele, com alegria e gratidão, uma parte do que recebemos. A oferta não é um pagamento nem um intervalo no culto: é um ato de culto, que sustenta a obra da igreja e ensina o coração a não se apegar às riquezas. Junto dela, a igreja também socorre os necessitados, porque a misericórdia com o próximo anda de mãos dadas com a adoração a Deus.\n\nO culto termina com o envio. Depois de ouvir a Palavra e de se alimentar à mesa, o povo recebe a bênção e é enviado de volta à semana, para viver a fé em casa, no trabalho e na cidade. A bênção não é uma despedida comum: é a palavra de Deus colocada sobre o seu povo, que sai guardado por Ele. Assim, o culto do domingo se prolonga em serviço, misericórdia e testemunho até o próximo Dia do Senhor.',
        refs: '2 Coríntios 9:7; Números 6:24-26; 2 Coríntios 13:13; Miqueias 6:8',
      },
    ],
  },
];

const LectionaryPsalmExtras: React.FC<{
  referenceText: string;
  blockId: string;
  fontSize: FontSizeOption;
  sungPrefix?: string;
}> = ({ referenceText, blockId, fontSize, sungPrefix = 'Ouvir salmo' }) => {
  const psalmNumbers = useMemo(
    () => extractPsalmNumbersFromReferences(parseBibleReferences(referenceText)),
    [referenceText]
  );
  const sungPsalms = useMemo(
    () => resolveSungPsalmsFromReferenceText(referenceText, blockId),
    [referenceText, blockId]
  );

  if (psalmNumbers.length === 0 && sungPsalms.length === 0) return null;

  return (
    <div className="mt-2.5 space-y-2.5">
      {sungPsalms.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {sungPsalms.map(({ psalm, substituteNote }) => (
            <a
              key={psalm.id}
              href={psalm.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start sm:items-center gap-1.5 text-xs font-bold text-stone-800 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
            >
              <Music className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0 text-stone-500 dark:text-[#BDB3A1]" />
              <span className="leading-snug">
                <span>{sungPrefix}: </span>
                <span className="underline decoration-stone-400/75 underline-offset-2">
                  Sl {psalm.psalm}
                  {psalm.stanza ? `.${psalm.stanza}` : ''} — {psalm.title}
                </span>{' '}
                <span className="font-normal text-stone-500 dark:text-[#BDB3A1]">
                  ({psalm.origin})
                </span>
                {substituteNote && (
                  <span className="font-normal text-stone-500 dark:text-[#BDB3A1]">
                    {' '}· {substituteNote}
                  </span>
                )}
              </span>
              <ExternalLink className="w-3 h-3 shrink-0 mt-0.5 sm:mt-0 opacity-75" />
            </a>
          ))}
        </div>
      )}

      {psalmNumbers.map((pNum) => (
        <PsalmCollectCard
          key={`lect-extra-${blockId}-${pNum}`}
          psalm={pNum}
          fontSize={fontSize}
          showPsalmNumber
          variant="compact"
        />
      ))}
    </div>
  );
};

export const MaisPage: React.FC = () => {
  const {
    maisSection,
    setMaisSection,
    fontSize,
    setFontSize,
    fontWeight,
    setFontWeight,
    theme,
    setTheme,
    reminderEnabled,
    reminderTime,
    setReminder,
    copyText,
    shareText,
    favoriteOffices,
    favoritePrayers,
    favoritePsalms,
    openOffice,
    setActiveTab,
    setSelectedPrayerId,
    setSelectedPsalm,
    todayReadItems,
    liturgicalToday,
    confessionalDocTarget,
    setConfessionalDocTarget,
  } = useAppState();

  const [creedCat, setCreedCat] = useState<string>('all');
  const [selectedCreedId, setSelectedCreedId] = useState<string | null>(null);
  // Fase 4 — documento confessional offline selecionado (Mais › Credos).
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [selectedDocSectionId, setSelectedDocSectionId] = useState<string | null>(null);

  // Fase 4 — navegação profunda: a Liturgia Comum ou a Harmonia Temática
  // pedem para abrir um documento/secção específicos.
  useEffect(() => {
    if (!confessionalDocTarget) return;
    setSelectedCreedId(null);
    setSelectedDocId(confessionalDocTarget.docId);
    setSelectedDocSectionId(confessionalDocTarget.sectionId);
    setMaisSection('credos');
    setConfessionalDocTarget(null);
  }, [confessionalDocTarget, setConfessionalDocTarget, setMaisSection]);

  // Fase 4 — abrir um documento confessional offline a partir da Harmonia.
  const abrirDocumentoConfessional = (docId: string, sectionId: string) => {
    setSelectedCreedId(null);
    setSelectedDocId(docId);
    setSelectedDocSectionId(sectionId);
    setMaisSection('credos');
  };
  const [liturgyCat, setLiturgyCat] = useState<string>('all');
  const [selectedLiturgyId, setSelectedLiturgyId] = useState<string | null>(null);
  // Melhoria do Lecionário Reformado Anual, PR 2, marca 3a: seletor
  // das duas vistas do Lecionário Reformado Completo, abrindo na
  // opção por estação como sempre foi. As duas vistas ficam
  // montadas, então trocar de opção não perde o lugar de cada uma.
  const [vistaLecionario, setVistaLecionario] = useState<'estacao' | 'anual'>('estacao');
  const [lectSeason, setLectSeason] = useState<SeasonId | 'all'>(liturgicalToday.season);
  const [selectedLectId, setSelectedLectId] = useState<string | null>(liturgicalToday.lectionaryId);
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [reminderTimeDraft, setReminderTimeDraft] = useState(reminderTime);

  const allOffices = useMemo(() => [...DAILY_AND_WEEKLY_OFFICES, ...SEASONAL_OFFICES], []);
  const allPrayers = useMemo(() => [...PRAYERS, ...SICK_PRAYERS], []);
  const currentBibleSunday = useMemo(() => {
    const year = liturgicalToday.date.getFullYear();
    const bDate = computeBibleSunday(year);
    const info = getLiturgicalInfo(bDate);
    return {
      year,
      day: bDate.getDate(),
      lectionaryId: info.lectionaryId,
    };
  }, [liturgicalToday.date]);

  const renderBackHeader = (title: string, subtitle?: string) => (
    <div className="space-y-2 pb-4 border-b border-stone-200/80 dark:border-slate-800/80">
      <button
        onClick={() => {
          setSelectedCreedId(null);
          setSelectedDocId(null);
          setSelectedDocSectionId(null);
          setSelectedLiturgyId(null);
          setSelectedGuideId(null);
          setMaisSection('menu');
        }}
        className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-[#D8D0C0] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/60"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar ao menu Mais</span>
      </button>
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-[#F4EFE4]">
        {title}
      </h1>
      {subtitle && <p className="text-sm font-bold text-stone-600 dark:text-[#BDB3A1]">{subtitle}</p>}
    </div>
  );

  // --- HUB MENU ---
  if (maisSection === 'menu') {
    const items: {
      id: MaisSection;
      title: string;
      desc: string;
      icon: React.FC<{ className?: string }>;
    }[] = [
      {
        id: 'credos',
        title: 'Afirmações de Fé & Credos',
        desc: 'Apostólico, Niceno, Atanasiano, Calcedônia, Confissões e afirmações sazonais',
        icon: ScrollText,
      },
      {
        id: 'liturgias',
        title: 'Modelos de Liturgia',
        desc: 'Culto Solene, EBD, Batismo, Santa Ceia, Matrimônio, Ordenação e pastoral',
        icon: FileText,
      },
      {
        id: 'liturgia-comum',
        title: 'Liturgia Comum Presbiteriana',
        desc: 'A liturgia deste domingo, do Guia Litúrgico Reformado, com leituras, catecismo e hinos',
        icon: BookOpenText,
      },
      {
        id: 'harmonia-confissoes',
        title: 'Harmonia Temática das Confissões Reformadas',
        desc: 'Por tempos litúrgicos e por temas: trechos das confissões com sugestões doutrinárias para ensinar',
        icon: BookMarked,
      },
      {
        id: 'principios-liturgia',
        title: 'Princípios de Liturgia',
        desc: 'O culto centrado nos meios de graça: reverente, litúrgico, com a Ceia do Senhor toda semana',
        icon: BookOpenText,
      },
      {
        id: 'catecismo-reformado',
        title: 'Pequeno Catecismo Reformado',
        desc: `Resumo da fé cristã em ${CATECISMO_TOTAL_PERGUNTAS} perguntas (Criação, Queda, Redenção e Consumação), do Planner Escritura e Vida`,
        icon: BookOpenText,
      },
      {
        id: 'cancioneiro',
        title: 'Cânticos do Cancioneiro',
        desc: 'Sugestões de cânticos por tema, com links para ouvir',
        icon: Music,
      },
      {
        id: 'produtividade',
        title: 'Produtividade & Oração',
        desc: 'Planejamento da semana, hábitos, pessoas e motivos de oração, resolução espiritual e plano de evangelização pessoal',
        icon: Heart,
      },
      {
        id: 'lecionario',
        title: 'Lecionário Reformado Completo',
        desc: 'Leituras dominicais (Anos A/B/C), diárias (Anos 1/2), catecismos e coletas',
        icon: Compass,
      },
      {
        id: 'calendario',
        title: 'Calendário Litúrgico Interativo',
        desc: 'Cores, estações e leituras para qualquer data (tabela 2026–2050)',
        icon: Calendar,
      },
      {
        id: 'entendendo-calendario',
        title: 'Entendendo o Calendário Litúrgico',
        desc: 'O Ciclo da Fé, o significado das cores litúrgicas e como santificar o tempo',
        icon: BookOpenText,
      },
      {
        id: 'culto-familiar',
        title: 'Culto Familiar & Prática Devocional',
        desc: 'Instruções de 1647, ofício familiar, prática devocional e leituras temáticas',
        icon: Users,
      },
      {
        id: 'favoritos',
        title: 'Favoritos & Leitura de Hoje',
        desc: `${favoriteOffices.length} ofícios, ${favoritePrayers.length} orações e ${favoritePsalms.length} salmos salvos`,
        icon: Heart,
      },
      {
        id: 'configuracoes',
        title: 'Configurações',
        desc: 'Tamanho da fonte, modo claro/escuro automático e lembrete diário',
        icon: Settings,
      },
      {
        id: 'sobre',
        title: 'Sobre o Aplicativo',
        desc: 'Recursos do aplicativo, como usar, e a apresentação do material — Ofício Diário Reformado e Guia Litúrgico Reformado',
        icon: Info,
      },
    ];

    return (
      <div className="space-y-6 pb-8">
        <header>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
            <span className="text-[#9A7B14] dark:text-[#C9A227]">
              <LiturgicalSymbolIcon symbol="cinco-solas" className="w-5 h-5" />
            </span>
            Recursos e Acervo Completo
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-[#F4EFE4] mt-1">
            Mais Recursos
          </h1>
          <p className="text-sm text-stone-600 dark:text-[#BDB3A1] mt-1">
            Credos históricos, modelos litúrgicos, lecionário reformado, calendário e preferências.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <button
                key={it.id}
                onClick={() => setMaisSection(it.id)}
                className="min-h-[82px] p-4 sm:p-5 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 dark:hover:border-slate-600 text-left flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-xl bg-[#F9F6EE] dark:bg-[#0D1520] text-stone-700 dark:text-[#D8D0C0] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                      {it.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-500 dark:text-[#BDB3A1] mt-0.5 line-clamp-2">
                      {it.desc}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- CREDOS ---
  if (maisSection === 'credos') {
    // Fase 4 — documento confessional offline (texto integral).
    if (selectedDocId) {
      return (
        <div className="space-y-6 pb-8">
          <ConfessionalDocReader
            key={`${selectedDocId}-${selectedDocSectionId || ''}`}
            docId={selectedDocId}
            initialSectionId={selectedDocSectionId}
            onBack={() => {
              setSelectedDocId(null);
              setSelectedDocSectionId(null);
            }}
          />
        </div>
      );
    }
    const activeCreed = selectedCreedId ? CREEDS.find((c) => c.id === selectedCreedId) : null;
    if (activeCreed) {
      return (
        <div className="space-y-6 pb-8 max-w-2xl">
          <button
            onClick={() => setSelectedCreedId(null)}
            className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-[#D8D0C0] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/60"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar aos Credos</span>
          </button>

          <header className="pb-4 border-b border-stone-200/80 dark:border-slate-800/80">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-[#F4EFE4]">
              {activeCreed.title}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => copyText(`${activeCreed.title}\n\n${activeCreed.content}`, 'Credo copiado')}
                className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar</span>
              </button>
              <button
                onClick={() => shareText(activeCreed.title, activeCreed.content)}
                className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Compartilhar</span>
              </button>
            </div>
          </header>

          <LiturgicalText content={activeCreed.content} fontSize={fontSize} serifProse />
        </div>
      );
    }

    const filteredCreeds = creedCat === 'all' ? CREEDS : CREEDS.filter((c) => c.category === creedCat);

    return (
      <div className="space-y-6 pb-8">
        {renderBackHeader('Afirmações de Fé & Credos', 'Símbolos ecumênicos, reformados, afirmações sazonais e textos fundamentais.')}

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            ['all', 'Todos'],
            ['ecumenico', 'Credos Ecumênicos'],
            ['reformado', 'Reformados'],
            ['sazonal', 'Afirmações Sazonais'],
            ['fundamental', 'Mandamentos & Pai Nosso'],
          ].map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setCreedCat(k)}
              className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap ${
                creedCat === k
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#142030] text-stone-600 dark:text-[#BDB3A1]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredCreeds.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCreedId(c.id)}
              className="p-5 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 text-left space-y-2 transition-colors"
            >
              <h3 className="text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                {c.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-[#BDB3A1] line-clamp-2">
                {c.content}
              </p>
            </button>
          ))}
        </div>

        {/* Fase 4 — Documentos Confessionais (texto integral, offline) */}
        <section className="pt-4 border-t border-stone-200/80 dark:border-slate-800/80 space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
              <LiturgicalSymbolIcon symbol="cruz-celta" className="w-4 h-4 shrink-0" />
              <span>Documentos Confessionais (offline)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4]">
              Confissões, Catecismos e Credos — Texto Integral
            </h2>
            <p className={`${getProseTextClass(fontSize)} text-stone-800 dark:text-[#D8D0C0]`}>
              Textos históricos dos séculos XVI–XVII e declarações modernas de fé, disponíveis offline no
              app — toque num documento para ler por capítulo, artigo ou
              pergunta. Os credos ecumênicos (Apostólico, Niceno, Atanasiano
              e Calcedônia) estão listados acima, na lista de Credos.
            </p>
          </div>

          {(
            [
              ['credo', 'Credos'],
              ['confissao', 'Confissões'],
              ['catecismo', 'Catecismos'],
              ['sinodo', 'Sínodo de Dordrecht'],
              ['declaracao', 'Declarações'],
            ] as const
          ).map(([cat, label]) => {
            const docs = CONFESSIONAL_DOCS.filter(
              (d) => d.category === cat && !COMP_CREDOS_JA_LISTADOS.has(d.id)
            );
            if (docs.length === 0) return null;
            return (
              <div key={cat} className="space-y-2.5">
                <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-stone-700 dark:text-[#D8D0C0] pt-2">
                  {label}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {docs.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => {
                        setSelectedDocId(d.id);
                        setSelectedDocSectionId(null);
                      }}
                      className="p-5 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 text-left space-y-2 transition-colors"
                    >
                      <h4 className="text-base font-bold text-stone-950 dark:text-[#F4EFE4]">
                        {d.title}
                      </h4>
                      <p className="text-sm text-stone-700 dark:text-[#D8D0C0]">
                        {d.subtitle} · {d.sections.length}{' '}
                        {d.sections.length === 1 ? 'secção' : 'secções'} ·
                        offline
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* External Confessional Documents in Portuguese */}
        <section className="pt-4 border-t border-stone-200/80 dark:border-slate-800/80 space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
              <LiturgicalSymbolIcon symbol="cruz-celta" className="w-4 h-4 shrink-0" />
              <span>Biblioteca Confessional Reformada</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4]">
              Documentos ainda não disponíveis offline
            </h2>
            <p className="text-sm text-stone-600 dark:text-[#BDB3A1]">
              Links externos confiáveis para leitura integral de documentos
              que ainda não estão disponíveis em texto integral offline no
              aplicativo. Os documentos já presentes acima, na secção
              “Documentos Confessionais (offline)”, não são repetidos aqui.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONFESSIONAL_DOCUMENT_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 space-y-3"
              >
                <div>
                  <h3 className="text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                    {group.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-[#BDB3A1] mt-1 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-slate-800/70">
                  {group.links.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F9F6EE] dark:bg-[#0D1520]/70 hover:bg-[#F6F1E6] dark:hover:bg-[#1B2B40] flex items-center justify-between gap-3 transition-colors group"
                    >
                      <div className="min-w-0">
                        <span className="block text-sm font-bold text-stone-900 dark:text-[#F4EFE4] group-hover:text-amber-800 dark:group-hover:text-amber-300 transition-colors">
                          {lnk.title}
                        </span>
                        <span className="block text-xs text-stone-500 dark:text-[#BDB3A1] truncate">
                          {lnk.subtitle}
                        </span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-stone-800 dark:group-hover:text-stone-100 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // --- LITURGIAS ---
  // --- LITURGIA COMUM PRESBITERIANA ---
  if (maisSection === 'liturgia-comum') {
    return (
      <div className="space-y-6 pb-8">
        {renderBackHeader(
          'Liturgia Comum Presbiteriana',
          'A liturgia deste domingo, do Guia Litúrgico Reformado — leituras, catecismo, hinos, confissão e envio.'
        )}

        {/* Fase 22 — atalho para os Princípios de Liturgia */}
        <button
          type="button"
          onClick={() => setMaisSection('principios-liturgia')}
          className="w-full max-w-2xl min-h-[52px] rounded-2xl border border-stone-300/90 dark:border-slate-700 bg-white dark:bg-[#142030] px-5 py-3 flex items-center gap-3.5 text-left odr-sombra-suave odr-toque"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0F2A44]/8 dark:bg-sky-950/60 text-[#0F2A44] dark:text-sky-300 shrink-0">
            <Compass className="w-5 h-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm sm:text-base font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
              Conhecer os Princípios de Liturgia
            </span>
            <span className="block text-xs sm:text-sm text-stone-500 dark:text-[#BDB3A1] leading-snug">
              Por que o culto é ordenado assim
            </span>
          </span>
        </button>

        <LiturgiaComumView />
      </div>
    );
  }

  // --- HARMONIA TEMÁTICA DAS CONFISSÕES REFORMADAS (Fase 4) ---
  if (maisSection === 'harmonia-confissoes') {
    return (
      <div className="space-y-6 pb-8">
        {renderBackHeader(
          'Harmonia Temática das Confissões Reformadas',
          'Os mesmos temas da fé, em várias confissões reformadas — com a referência exata de cada trecho.'
        )}

        <p className={`${getProseTextClass(fontSize)} text-stone-800 dark:text-[#D8D0C0] max-w-2xl`}>
          Cada tópico reúne trechos de várias confissões, catecismos e credos
          sobre o mesmo tema. Os trechos são citações curtas dos textos
          antigos (séculos XVI–XVII), disponíveis offline no app — toque em
          “Ler o texto integral” para abrir o documento completo.
        </p>

        <HarmoniaLiturgicaView
          fontSize={fontSize}
          onOpenDocument={abrirDocumentoConfessional}
        />

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4] pt-2">
          Harmonia por temas
        </h2>

        <div className="space-y-5">
          {HARMONIA_TOPICOS.map((topico) => (
            <section
              key={topico.id}
              className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-4"
            >
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4]">
                  {topico.title}
                </h2>
                <p className="text-sm text-stone-600 dark:text-[#BDB3A1] mt-1">
                  {topico.intro}
                </p>
              </div>

              <HarmoniaHinosTema temaId={topico.id} />

              <div className="space-y-4">
                {topico.excerpts.map((ex) => (
                  <div
                    key={`${ex.docId}-${ex.sectionId}`}
                    className="rounded-xl border border-stone-200/70 dark:border-slate-800/70 bg-stone-50 dark:bg-[#0D1520]/50 p-4 space-y-2"
                  >
                    <div className="font-serif">
                      <LiturgicalText content={`“${ex.quote}”`} fontSize={fontSize} />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-stone-700 dark:text-[#D8D0C0]">
                        {ex.ref}
                      </span>
                      <button
                        onClick={() =>
                          abrirDocumentoConfessional(ex.docId, ex.sectionId)
                        }
                        className="text-sm font-bold text-stone-800 dark:text-[#D8D0C0] underline decoration-stone-500/80 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 min-h-[44px] inline-flex items-center px-2 -mx-2"
                      >
                        Ler o texto integral
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  // --- PRINCÍPIOS DE LITURGIA (Fase 6; ampliado na Fase 22) ---
  if (maisSection === 'principios-liturgia') {
    let numeroSumario = 0;
    let numeroCorpo = 0;
    return (
      <div className="space-y-6 pb-8 max-w-2xl">
        {renderBackHeader(
          'Princípios de Liturgia',
          'Como o culto cristão é ordenado segundo a Bíblia e a tradição reformada.'
        )}

        <LiturgicalText
          content="O culto público é um encontro real e pactual entre o Deus Trino e o seu povo. Mais do que uma reunião entre irmãos ou um evento para despertar emoções, trata-se de um diálogo sagrado: Deus fala conosco por meio da sua Palavra e nos alimenta espiritualmente pelos sacramentos, enquanto nós respondemos a Ele com louvor, confissão, oração e obediência. Os doze princípios abaixo, em quatro blocos, explicam os pilares que sustentam a nossa adoração."
          fontSize={fontSize}
        />

        {/* Fase 22 — sumário com âncoras para cada princípio */}
        <nav
          aria-label="Sumário dos Princípios de Liturgia"
          className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-4 odr-sombra-suave"
        >
          {PRINCIPIOS_LITURGIA.map((bloco) => (
            <div key={bloco.bloco} className="space-y-1.5">
              <p className="text-xs uppercase tracking-[0.14em] font-bold text-[#0F2A44] dark:text-sky-300">
                {bloco.bloco}
              </p>
              <ul className="space-y-1">
                {bloco.itens.map((item) => {
                  numeroSumario += 1;
                  const n = numeroSumario;
                  return (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() =>
                          document
                            .getElementById(`principio-${n}`)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                        className="text-left text-sm sm:text-base font-medium text-stone-800 dark:text-[#D8D0C0] hover:text-[#0F2A44] dark:hover:text-sky-300 transition-colors min-h-[44px] flex items-start py-2"
                      >
                        <span className="font-bold text-[#8A6D1B] dark:text-[#C9A227]">{n}.&nbsp;</span>
                        {item.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {PRINCIPIOS_LITURGIA.map((bloco) => (
          <div key={bloco.bloco} className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#0F2A44] dark:text-sky-200 pt-2">
              {bloco.bloco}
            </h2>
            {bloco.itens.map((sec) => {
              numeroCorpo += 1;
              const n = numeroCorpo;
              return (
                <section
                  key={sec.title}
                  id={`principio-${n}`}
                  className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3.5 scroll-mt-20 odr-sombra-suave"
                >
                  <p className="text-xs uppercase tracking-[0.14em] font-bold text-[#8A6D1B] dark:text-[#C9A227]">
                    Princípio {n}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                    {sec.title}
                  </h3>
                  <LiturgicalText content={sec.body} fontSize={fontSize} />
                  <p className={`${getProseTextClass(fontSize)} text-stone-700 dark:text-[#D8D0C0] pt-2`}>
                    <span className="font-bold">Referências bíblicas:</span>{' '}
                    <BibleRefText
                      text={sec.refs}
                      linkClassName="underline decoration-stone-500/80 dark:decoration-stone-400/80 underline-offset-2 text-stone-900 dark:text-[#F4EFE4] hover:text-amber-800 dark:hover:text-amber-300 hover:decoration-amber-600/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 rounded-sm transition-colors font-semibold inline-block px-1 py-1 -my-1"
                    />
                  </p>
                </section>
              );
            })}
          </div>
        ))}

        <p className="text-sm sm:text-base text-stone-700 dark:text-[#D8D0C0] leading-relaxed">
          Fontes: Guia Litúrgico Reformado (Diretório para a Adoração
          Pública, capítulos I, II e V; “Liturgia: um serviço santo a Deus”;
          Instruções para o Culto Familiar) e Manual de Culto das IERB
          (2024).
        </p>

        {/* Fase 22 — caminho de volta para a Liturgia Comum */}
        <button
          type="button"
          onClick={() => setMaisSection('liturgia-comum')}
          className="w-full min-h-[52px] rounded-2xl bg-[#0F2A44] hover:bg-[#143354] dark:bg-[#143354] dark:hover:bg-[#1A4066] text-[#F7F3EB] px-5 py-3 flex items-center gap-3.5 text-left transition-colors odr-sombra-suave odr-toque"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 ring-1 ring-[#C9A227]/60 shrink-0">
            <BookOpenText className="w-5 h-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm sm:text-base font-bold leading-snug">
              Ver a Liturgia Comum Presbiteriana
            </span>
            <span className="block text-xs sm:text-sm text-[#F7F3EB]/80 leading-snug">
              Os princípios em prática, na liturgia deste domingo
            </span>
          </span>
        </button>
      </div>
    );
  }

  if (maisSection === 'liturgias') {
    const activeLit = selectedLiturgyId ? LITURGY_MODELS.find((l) => l.id === selectedLiturgyId) : null;
    if (activeLit) {
      const parsedSections = parseLiturgySections(activeLit.content, activeLit.title);
      const copyPayload = [activeLit.title, activeLit.subtitle, '', activeLit.content]
        .filter((v) => v !== undefined)
        .join('\n');

      let cardCounter = 0;

      return (
        <div className="space-y-6 pb-10 max-w-2xl">
          <button
            onClick={() => setSelectedLiturgyId(null)}
            className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-[#D8D0C0] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/60"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar aos Modelos de Liturgia</span>
          </button>

          <header className="pb-5 border-b border-stone-200/80 dark:border-slate-800/80 space-y-2">
            <div className="text-xs uppercase tracking-[0.14em] font-bold text-stone-500 dark:text-[#BDB3A1]">
              {LITURGY_CATEGORY_LABELS[activeLit.category]}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-950 dark:text-[#F4EFE4] tracking-tight">
              {activeLit.title}
            </h1>
            {activeLit.subtitle && (
              <p className="text-sm font-bold text-stone-600 dark:text-[#BDB3A1]">
                {activeLit.subtitle}
              </p>
            )}
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                onClick={() => copyText(copyPayload, 'Liturgia copiada')}
                className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/50 text-xs font-bold text-stone-700 dark:text-[#D8D0C0] flex items-center gap-1.5 hover:border-stone-400"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar</span>
              </button>
              <button
                onClick={() => shareText(activeLit.title, copyPayload)}
                className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/50 text-xs font-bold text-stone-700 dark:text-[#D8D0C0] flex items-center gap-1.5 hover:border-stone-400"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Compartilhar</span>
              </button>
            </div>
          </header>

          {/* Isolated cards per liturgical moment */}
          <div className="space-y-4">
            {parsedSections.map((sec) => {
              if (sec.isGroupHeader) {
                return (
                  <div
                    key={sec.id}
                    className="pt-4 pb-1.5 border-b border-stone-300/70 dark:border-slate-700/70"
                  >
                    <h2 className="text-sm uppercase tracking-[0.12em] font-bold text-stone-700 dark:text-[#D8D0C0]">
                      {sec.title}
                    </h2>
                  </div>
                );
              }

              cardCounter += 1;
              const showSingleTitleMatch =
                parsedSections.length === 1 && sec.title === activeLit.title;
              const suggestedHymn = getLiturgyMomentSuggestedHymn(
                activeLit.id,
                sec.title,
                sec.content,
                cardCounter
              );
              const suggestedPsalm = getLiturgyMomentSuggestedPsalm(
                activeLit.id,
                sec.title,
                sec.content,
                cardCounter
              );

              return (
                <section
                  key={sec.id}
                  className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-4"
                >
                  {!showSingleTitleMatch && (
                    <header
                      className={`flex items-baseline gap-2.5 ${
                        sec.content ? 'pb-3 border-b border-stone-200/65 dark:border-slate-800/75' : ''
                      }`}
                    >
                      <span className="text-xs font-mono tabular-nums font-bold text-stone-400 dark:text-[#F4EFE4]0 shrink-0">
                        {String(cardCounter).padStart(2, '0')}
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4] tracking-tight">
                        {sec.title}
                      </h2>
                    </header>
                  )}

                  {sec.content && <LiturgicalText content={sec.content} fontSize={fontSize} />}

                  {(suggestedHymn || suggestedPsalm) && (
                    <div className="pt-3 border-t border-stone-200/60 dark:border-slate-800/75 space-y-2">
                      {suggestedHymn && (
                        <div>
                          <a
                            href={suggestedHymn.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-start sm:items-center gap-2 text-xs sm:text-sm text-stone-700 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                          >
                            <Music className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0 text-stone-500 dark:text-[#BDB3A1] group-hover:text-amber-700 dark:group-hover:text-amber-300" />
                            <span className="leading-snug">
                              <span className="font-bold text-stone-900 dark:text-[#F4EFE4]">
                                Hino sugerido:
                              </span>{' '}
                              <span className="underline decoration-stone-400/75 underline-offset-2 font-medium">
                                {suggestedHymn.title}
                              </span>{' '}
                              <span className="text-stone-500 dark:text-[#BDB3A1]">
                                ({suggestedHymn.origin})
                              </span>
                            </span>
                            <ExternalLink className="w-3 h-3 shrink-0 opacity-75 mt-0.5 sm:mt-0" />
                          </a>
                        </div>
                      )}

                      {suggestedPsalm && (
                        <div>
                          <a
                            href={suggestedPsalm.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-start sm:items-center gap-2 text-xs sm:text-sm text-stone-700 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                          >
                            <Music className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0 text-stone-500 dark:text-[#BDB3A1] group-hover:text-amber-700 dark:group-hover:text-amber-300" />
                            <span className="leading-snug">
                              <span className="font-bold text-stone-900 dark:text-[#F4EFE4]">
                                Salmo sugerido:
                              </span>{' '}
                              <span className="underline decoration-stone-400/75 underline-offset-2 font-medium">
                                Sl {suggestedPsalm.psalm}
                                {suggestedPsalm.stanza ? `.${suggestedPsalm.stanza}` : ''} —{' '}
                                {suggestedPsalm.title}
                              </span>{' '}
                              <span className="text-stone-500 dark:text-[#BDB3A1]">
                                ({suggestedPsalm.origin})
                              </span>
                            </span>
                            <ExternalLink className="w-3 h-3 shrink-0 opacity-75 mt-0.5 sm:mt-0" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      );
    }

    const filteredLits =
      liturgyCat === 'all'
        ? LITURGY_MODELS
        : LITURGY_MODELS.filter((l) => l.category === liturgyCat);

    return (
      <div className="space-y-6 pb-8">
        {renderBackHeader('Modelos de Liturgia', 'Ordens de culto solene, sacramentos, ordenações, atos pastorais e celebrações.')}

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            ['all', `Todos (${LITURGY_MODELS.length})`],
            ['culto', 'Culto Solene & EBD'],
            ['sacramentos', 'Batismo, Profissão & Ceia'],
            ['ordenacao', 'Ordenações & Instalação'],
            ['ocasioes', 'Matrimônio & Ocasiões'],
            ['pastoral', 'Cuidado Pastoral & Fúnebre'],
            ['orientacoes', 'Orientações & Referências'],
          ].map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setLiturgyCat(k)}
              className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap ${
                liturgyCat === k
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#142030] text-stone-600 dark:text-[#BDB3A1]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredLits.map((lit) => (
            <button
              key={lit.id}
              onClick={() => setSelectedLiturgyId(lit.id)}
              className="p-5 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 dark:hover:border-slate-600 text-left flex items-center justify-between gap-3 transition-colors"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                  {LITURGY_CATEGORY_LABELS[lit.category]}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4] tracking-tight">
                  {lit.title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-[#BDB3A1] line-clamp-2 leading-relaxed">
                  {lit.subtitle || lit.content}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- LECIONÁRIO ---
  if (maisSection === 'lecionario') {
    const activeLect = selectedLectId
      ? LECTIONARY_ENTRIES.find((l) => l.id === selectedLectId)
      : null;

    const filteredLect =
      lectSeason === 'all'
        ? LECTIONARY_ENTRIES
        : LECTIONARY_ENTRIES.filter((l) => l.season === lectSeason);

    const subDays = activeLect ? getLectionarySubDays(activeLect.id) : [];
    const weekdayOrder: ParsedWeekdayReading['weekdayId'][] = [
      'segunda',
      'terca',
      'quarta',
      'quinta',
      'sexta',
      'sabado',
    ];

    return (
      <div className="space-y-6 pb-8">
        {renderBackHeader(
          vistaLecionario === 'anual'
            ? 'Lecionário Reformado Anual'
            : 'Lecionário Reformado Completo',
          'Ciclo de leituras bíblicas, coletas, catecismos, confissões e leituras responsivas.'
        )}

        {/* Marca 3a: seletor logo abaixo do cabeçalho, com nome e
            linha de diferença. O cartão antigo do anual saiu: o
            seletor faz o papel dele. */}
        <div
          role="tablist"
          aria-label="Escolha o lecionário"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {(
            [
              [
                'estacao',
                'Lecionário Reformado',
                'leituras por estação, com a igreja',
              ],
              [
                'anual',
                'Lecionário Reformado Anual',
                'Bíblia toda em um ano, manhã e noite',
              ],
            ] as ['estacao' | 'anual', string, string][]
          ).map(([id, nome, diferenca]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={vistaLecionario === id}
              onClick={() => setVistaLecionario(id)}
              className={`min-h-[56px] px-4 py-3 rounded-xl text-left transition-colors ${
                vistaLecionario === id
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#142030] text-stone-900 dark:text-[#F4EFE4] hover:border-stone-400'
              }`}
            >
              <span className="block font-serif text-base sm:text-lg font-bold leading-snug">
                {nome}
              </span>
              <span
                className={`block text-xs sm:text-sm leading-snug ${
                  vistaLecionario === id
                    ? 'text-stone-200 dark:text-stone-700'
                    : 'text-stone-500 dark:text-[#BDB3A1]'
                }`}
              >
                {diferenca}
              </span>
            </button>
          ))}
        </div>

        <p className="text-sm text-stone-600 dark:text-[#BDB3A1] leading-relaxed">
          {vistaLecionario === 'anual'
            ? 'Os 66 livros em um ano, manhã e noite, seguindo o ano cristão. Cada semana tem um tema doutrinário desdobrado em promessa, cumprimento, contraste, exemplo, ensino, prática e descanso, e cada dia um trecho das confissões. Indicado para quem nunca leu a Bíblia toda e quer mais consistência, sem deixar a doutrina reformada de lado: a leitura inteira da Escritura anda junto com a fé que a igreja confessa.'
            : 'Leituras de cada tempo do ano cristão, com coletas, catecismos e trechos das confissões. É o caminho de quem acompanha o culto e a oração de cada estação. Para ler a Bíblia inteira em um ano, abra a aba do anual aqui em cima.'}
        </p>

        {/* Vista por estação, comportamento atual sem mudança: atalho
            da Harmonia, filtros, cartão de doutrinas, lista e
            detalhe. Fica montada ao trocar para o anual. */}
        <div className={vistaLecionario === 'estacao' ? 'space-y-6' : 'hidden'}>
        <HarmoniaAtalho
          texto="Entenda como ensinar as confissões reformadas em cada estação litúrgica"
          onClick={() => setMaisSection('harmonia-confissoes')}
        />

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              ['all', 'Todas as Estações'],
              ['advento', 'Advento'],
              ['natal', 'Natal'],
              ['epifania', 'Epifania'],
              ['quaresma', 'Quaresma'],
              ['pascoa', 'Tempo Pascoal'],
              ['comum', 'Tempo Comum'],
            ] as [SeasonId | 'all', string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setLectSeason(k)}
              className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap ${
                lectSeason === k
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#142030] text-stone-600 dark:text-[#BDB3A1]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        {lectSeason !== 'all' &&
          (() => {
            const estacao = getEstacaoDoutrinaBySeasonId(lectSeason);
            if (!estacao) return null;
            return (
              <section
                aria-label={`Doutrinas e leituras da estação ${estacao.titulo}`}
                className="rounded-2xl border border-[#C9A227]/50 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3 odr-sombra-suave"
              >
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4]">
                  {estacao.titulo}: o que esta estação ensina
                </h2>
                <EstacaoDoutrinaCard
                  estacao={estacao}
                  onVerHarmonia={() => setMaisSection('harmonia-confissoes')}
                />
              </section>
            );
          })()}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2 max-h-[65vh] overflow-y-auto pr-1">
            {filteredLect.map((item) => {
              const selected = item.id === selectedLectId;
              const isTodayWeek = item.id === liturgicalToday.lectionaryId;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedLectId(item.id);
                    const detailEl = document.getElementById('lectionary-detail-panel');
                    if (detailEl && window.innerWidth < 1024) {
                      detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={`w-full p-4 rounded-xl border text-left transition-colors ${
                    selected
                      ? 'border-stone-900 dark:border-stone-100 bg-white dark:bg-[#162131]'
                      : 'border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400'
                  }`}
                >
                  <div className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-[#BDB3A1] font-bold">
                    {item.color}
                    {isTodayWeek && ' · Semana Atual'}
                  </div>
                  <div className="font-serif text-base font-bold text-stone-950 dark:text-[#F4EFE4] mt-0.5">
                    {item.weekTitle}
                  </div>
                  {item.dateWindow && (
                    <div className="text-xs font-bold text-stone-500 dark:text-[#BDB3A1] mt-0.5">
                      {item.dateWindow}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div id="lectionary-detail-panel" className="lg:col-span-7 scroll-mt-20">
            {activeLect ? (
              <div className="space-y-6">
                {(() => {
                  const activeLectIndex = Math.max(
                    0,
                    LECTIONARY_ENTRIES.findIndex((l) => l.id === activeLect.id)
                  );
                  const lectHymn = getLectionaryEntryHymn(
                    activeLect.id,
                    activeLect.season,
                    activeLectIndex,
                    liturgicalToday.date,
                    liturgicalToday.season,
                    liturgicalToday.lectionaryId,
                    liturgicalToday.seasonalOfficeId
                  );
                  const lectSundaySungPsalm = getLectionarySundaySungPsalm(
                    activeLect.id,
                    liturgicalToday.liturgicalYear
                  );
                  return (
                    <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-7 space-y-3">
                      <div className="text-xs uppercase tracking-wider text-stone-500 dark:text-[#BDB3A1] font-bold">
                        Cor litúrgica: {activeLect.color}
                      </div>
                      <h2 className="font-serif text-2xl font-bold text-stone-950 dark:text-[#F4EFE4]">
                        {activeLect.weekTitle}
                      </h2>
                      {activeLect.dateWindow && (
                        <p className="text-xs font-bold text-stone-500 dark:text-[#BDB3A1]">
                          {activeLect.dateWindow}
                        </p>
                      )}
                      {activeLect.id === currentBibleSunday.lectionaryId && (
                        <p className="text-xs font-bold text-stone-700 dark:text-[#D8D0C0]">
                          Dia da Bíblia em {currentBibleSunday.year}: {currentBibleSunday.day} de dezembro (2º Domingo de Dezembro)
                        </p>
                      )}

                      <div className="pt-3 border-t border-stone-200/70 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                            <Music className="w-3.5 h-3.5 shrink-0" />
                            <span>Hino sugerido para o domingo</span>
                          </div>
                          <p className="text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                            {lectHymn.title}
                          </p>
                          <p className="text-xs text-stone-500 dark:text-[#BDB3A1]">
                            {lectHymn.origin}
                          </p>
                        </div>
                        <a
                          href={lectHymn.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-[#F9F6EE] dark:bg-[#0D1520]/60 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                        >
                          <span>Ouvir hino</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
                        </a>
                      </div>

                      {lectSundaySungPsalm && (
                        <div className="pt-3 border-t border-stone-200/70 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                              <Music className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                Salmo cantado do domingo (Ano {liturgicalToday.liturgicalYear})
                              </span>
                            </div>
                            <p className="text-sm font-bold text-stone-900 dark:text-[#F4EFE4] leading-snug">
                              Sl {lectSundaySungPsalm.psalm.psalm}
                              {lectSundaySungPsalm.psalm.stanza
                                ? `.${lectSundaySungPsalm.psalm.stanza}`
                                : ''}{' '}
                              — {lectSundaySungPsalm.psalm.title}
                            </p>
                            <p className="text-xs text-stone-500 dark:text-[#BDB3A1]">
                              {lectSundaySungPsalm.psalm.origin}
                              {lectSundaySungPsalm.substituteNote
                                ? ` · ${lectSundaySungPsalm.substituteNote}`
                                : ''}
                            </p>
                          </div>
                          <a
                            href={lectSundaySungPsalm.psalm.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-[#F9F6EE] dark:bg-[#0D1520]/60 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                          >
                            <span>Ouvir salmo do domingo</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {(() => {
                  const estacao = getEstacaoDoutrinaBySeasonId(activeLect.season);
                  if (!estacao) return null;
                  return (
                    <section
                      aria-label={`Doutrinas e leituras da estação ${estacao.titulo}`}
                      className="rounded-2xl border border-[#C9A227]/50 bg-white dark:bg-[#142030] p-5 sm:p-7 space-y-3"
                    >
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4]">
                        Nesta estação ({estacao.titulo})
                      </h3>
                      <EstacaoDoutrinaCard
                        estacao={estacao}
                        compacto
                        onVerHarmonia={() => setMaisSection('harmonia-confissoes')}
                      />
                    </section>
                  );
                })()}

                {subDays.map((block) => {
                  const d = block.details;
                  const weekdayItems = weekdayOrder
                    .map((wid) => d.weekdays[wid])
                    .filter((w): w is ParsedWeekdayReading => Boolean(w && (w.ano1 || w.ano2)));

                  const hasTopReadings = Boolean(d.anoA || d.anoB || d.anoC || d.genericReadings);

                  return (
                    <section
                      key={block.id}
                      aria-label={block.title}
                      className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-7 space-y-5"
                    >
                      {(subDays.length > 1 || block.subtitle) && (
                        <header className="pb-3.5 border-b border-stone-200/75 dark:border-slate-800/80">
                          {block.subtitle && (
                            <div className="text-[11px] uppercase tracking-[0.14em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                              {block.subtitle}
                            </div>
                          )}
                          <h3 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] mt-0.5 tracking-tight">
                            {block.title}
                          </h3>
                        </header>
                      )}

                      {/* 1. Coleta */}
                      {d.coleta && (
                        <div className="space-y-2 rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-[#F9F6EE]/70 dark:bg-[#0D1520]/45 p-4 sm:p-5">
                          <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-[#F4EFE4]">
                            Coleta
                          </h4>
                          <LiturgicalText content={d.coleta} fontSize={fontSize} />
                        </div>
                      )}

                      {/* 2. Leituras do Domingo / Dia Festivo */}
                      {hasTopReadings && (
                        <div className="space-y-3 rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-[#F9F6EE]/45 dark:bg-[#0D1520]/35 p-4 sm:p-5">
                          <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-[#F4EFE4]">
                            {subDays.length > 1
                              ? `Leituras de ${block.title}`
                              : 'Leituras do Domingo / Celebração'}
                          </h4>

                          <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-stone-800 dark:text-[#D8D0C0]">
                            {d.anoA && (
                              <div className="rounded-lg bg-white/85 dark:bg-[#0D1520]/60 border border-stone-200/60 dark:border-slate-800/70 px-3.5 py-2.5">
                                <div>
                                  <span className="font-bold text-stone-950 dark:text-[#F4EFE4] mr-1.5">
                                    Ano A:
                                  </span>
                                  <BibleRefText text={d.anoA} />
                                </div>
                                <LectionaryPsalmExtras
                                  referenceText={d.anoA}
                                  blockId={block.id}
                                  fontSize={fontSize}
                                  sungPrefix="Ouvir salmo do domingo"
                                />
                              </div>
                            )}
                            {d.anoB && (
                              <div className="rounded-lg bg-white/85 dark:bg-[#0D1520]/60 border border-stone-200/60 dark:border-slate-800/70 px-3.5 py-2.5">
                                <div>
                                  <span className="font-bold text-stone-950 dark:text-[#F4EFE4] mr-1.5">
                                    Ano B:
                                  </span>
                                  <BibleRefText text={d.anoB} />
                                </div>
                                <LectionaryPsalmExtras
                                  referenceText={d.anoB}
                                  blockId={block.id}
                                  fontSize={fontSize}
                                  sungPrefix="Ouvir salmo do domingo"
                                />
                              </div>
                            )}
                            {d.anoC && (
                              <div className="rounded-lg bg-white/85 dark:bg-[#0D1520]/60 border border-stone-200/60 dark:border-slate-800/70 px-3.5 py-2.5">
                                <div>
                                  <span className="font-bold text-stone-950 dark:text-[#F4EFE4] mr-1.5">
                                    Ano C:
                                  </span>
                                  <BibleRefText text={d.anoC} />
                                </div>
                                <LectionaryPsalmExtras
                                  referenceText={d.anoC}
                                  blockId={block.id}
                                  fontSize={fontSize}
                                  sungPrefix="Ouvir salmo do domingo"
                                />
                              </div>
                            )}
                            {d.genericReadings && !d.anoA && !d.anoB && !d.anoC && (
                              <div className="rounded-lg bg-white/85 dark:bg-[#0D1520]/60 border border-stone-200/60 dark:border-slate-800/70 px-3.5 py-2.5 space-y-1.5">
                                {d.genericReadings.split('\n').map((line, lIdx) => (
                                  <div key={lIdx}>
                                    <BibleRefText text={line} />
                                  </div>
                                ))}
                                <LectionaryPsalmExtras
                                  referenceText={d.genericReadings}
                                  blockId={block.id}
                                  fontSize={fontSize}
                                  sungPrefix="Ouvir salmo do domingo"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* 3. Trecho do Catecismo (destaque visual) */}
                      {d.catechism && (
                        <div className="space-y-2.5 rounded-xl border border-amber-300/75 dark:border-amber-800/60 bg-[#FBF7EB] dark:bg-amber-950/20 p-4 sm:p-5">
                          <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-[#F4EFE4]">
                            Trecho do Catecismo
                          </h4>
                          <LiturgicalText content={d.catechism} fontSize={fontSize} />
                        </div>
                      )}

                      {/* 4. Trecho do Documento Confessional (destaque visual) */}
                      {d.confession && (
                        <div className="space-y-2.5 rounded-xl border border-stone-300/85 dark:border-slate-700/85 bg-[#F8FAFC] dark:bg-[#0D1520]/65 p-4 sm:p-5">
                          <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-[#F4EFE4]">
                            Trecho do Documento Confessional
                          </h4>
                          <LiturgicalText content={d.confession} fontSize={fontSize} />
                        </div>
                      )}

                      {/* 5. Leitura Responsiva (completa) */}
                      {d.responsiveReading && (
                        <div className="space-y-2.5 pt-2 border-t border-stone-200/70 dark:border-slate-800/75">
                          <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-[#F4EFE4]">
                            Leitura Responsiva
                          </h4>
                          <LiturgicalText content={d.responsiveReading} fontSize={fontSize} />
                        </div>
                      )}

                      {/* 6. Leituras da Semana (Segunda a Sábado — Ano 1 e Ano 2 separados) */}
                      {weekdayItems.length > 0 && (
                        <div className="space-y-3 pt-3 border-t border-stone-200/75 dark:border-slate-800/80">
                          <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-stone-950 dark:text-[#F4EFE4]">
                            Leituras da Semana (Ciclo Diário: Ano 1 e Ano 2)
                          </h4>

                          <div className="space-y-3">
                            {weekdayItems.map((wd) => (
                              <div
                                key={wd.weekdayId}
                                className="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-[#FAF8F4] dark:bg-[#0D1520]/45 p-4 space-y-2.5"
                              >
                                <h5 className="text-sm font-bold text-stone-950 dark:text-[#F4EFE4]">
                                  {wd.weekdayLabel}
                                </h5>

                                <div className="grid grid-cols-1 gap-2">
                                  {wd.ano1 && (
                                    <div className="rounded-lg bg-white dark:bg-[#0D1520]/75 border border-stone-200/70 dark:border-slate-800 px-3 py-2 text-xs sm:text-sm leading-relaxed text-stone-800 dark:text-[#D8D0C0]">
                                      <div>
                                        <span className="inline-block text-[11px] uppercase tracking-wider font-bold text-stone-950 dark:text-[#F4EFE4] mr-2">
                                          Ano 1:
                                        </span>
                                        <BibleRefText text={wd.ano1} />
                                      </div>
                                      <LectionaryPsalmExtras
                                        referenceText={wd.ano1}
                                        blockId={`${block.id}-${wd.weekdayId}-1`}
                                        fontSize={fontSize}
                                        sungPrefix="Ouvir salmo"
                                      />
                                    </div>
                                  )}

                                  {wd.ano2 && (
                                    <div className="rounded-lg bg-white dark:bg-[#0D1520]/75 border border-stone-200/70 dark:border-slate-800 px-3 py-2 text-xs sm:text-sm leading-relaxed text-stone-800 dark:text-[#D8D0C0]">
                                      <div>
                                        <span className="inline-block text-[11px] uppercase tracking-wider font-bold text-stone-950 dark:text-[#F4EFE4] mr-2">
                                          Ano 2:
                                        </span>
                                        <BibleRefText text={wd.ano2} />
                                      </div>
                                      <LectionaryPsalmExtras
                                        referenceText={wd.ano2}
                                        blockId={`${block.id}-${wd.weekdayId}-2`}
                                        fontSize={fontSize}
                                        sungPrefix="Ouvir salmo"
                                      />
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-8 text-center text-sm text-stone-500">
                Selecione uma semana do lecionário à esquerda para ler as referências e confissões.
              </div>
            )}
          </div>
        </div>
        </div>

        {/* Marca 4a: vista do anual na mesma tela, também montada ao
            trocar de opção, para a semana aberta não se perder. */}
        <div className={vistaLecionario === 'anual' ? '' : 'hidden'}>
          <LecionarioAnualVistaCompleto />
        </div>
      </div>
    );
  }

  // --- CALENDÁRIO ---
  if (maisSection === 'calendario') {
    return (
      <div className="space-y-6 pb-8">
        {renderBackHeader('Calendário Litúrgico Interativo', 'Consulte o tempo litúrgico, a cor e as leituras de qualquer data.')}
        <HarmoniaAtalho
          texto="Entenda como ensinar as confissões reformadas em cada estação litúrgica"
          onClick={() => setMaisSection('harmonia-confissoes')}
        />
        <LiturgicalCalendarView />
        <LecionarioAnualDiferencaExpansivel />
      </div>
    );
  }

  // --- ENTENDENDO O CALENDÁRIO LITÚRGICO ---
  if (maisSection === 'entendendo-calendario') {
    return (
      <div className="space-y-6 pb-8">
        {renderBackHeader(
          'Entendendo o Calendário Litúrgico',
          'O Ciclo da Fé, o significado das cores litúrgicas e a santificação do tempo na história da redenção.'
        )}
        <LiturgicalGuideView />
        <LecionarioAnualEntendendo />
      </div>
    );
  }

  // --- CULTO FAMILIAR, PRÁTICA DEVOCIONAL & GUIAS ---
  if (maisSection === 'culto-familiar' || maisSection === 'guias') {
    const activeGuide = selectedGuideId
      ? DEVOTIONAL_GUIDES.find((g) => g.id === selectedGuideId)
      : null;

    if (activeGuide) {
      const guideHymn =
        activeGuide.category === 'leituras_tematicas'
          ? getThematicGuideHymn(activeGuide.id)
          : null;
      const guideSungPsalms =
        activeGuide.category === 'leituras_tematicas'
          ? getThematicGuideSuggestedPsalms(activeGuide.content)
          : [];

      return (
        <div className="space-y-6 pb-8 max-w-2xl">
          <button
            onClick={() => setSelectedGuideId(null)}
            className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-[#D8D0C0] hover:bg-stone-200/50 dark:hover:bg-[#1B2B40]/60"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar aos Guias</span>
          </button>

          <header className="pb-4 border-b border-stone-200/80 dark:border-slate-800/80">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-[#F4EFE4]">
              {activeGuide.title}
            </h1>
          </header>

          <LiturgicalText content={activeGuide.content} fontSize={fontSize} serifProse />

          {guideHymn && (
            <section
              aria-label="Hino sugerido para este momento"
              className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/75 dark:bg-[#142030] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                  <Music className="w-3.5 h-3.5 shrink-0" />
                  <span>Hino sugerido para este momento</span>
                </div>
                <p className="text-sm font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
                  {guideHymn.title}
                </p>
                <p className="text-xs text-stone-600 dark:text-[#BDB3A1]">
                  {guideHymn.origin}
                </p>
              </div>
              <a
                href={guideHymn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Ouvir hino</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </a>
            </section>
          )}

          {activeGuide.musicLinks && activeGuide.musicLinks.length > 0 && (
            <section
              aria-label="Música sugerida para este momento"
              className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/75 dark:bg-[#142030] p-4 sm:p-5 space-y-2.5"
            >
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                <Music className="w-3.5 h-3.5 shrink-0" />
                <span>Música sugerida para este momento</span>
              </div>
              {activeGuide.musicLinks.map((m) => (
                <div key={m.url} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug min-w-0">
                    {m.title}
                  </p>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Ouvir música</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
                  </a>
                </div>
              ))}
            </section>
          )}

          {guideSungPsalms.length > 0 && (
            <section
              aria-label="Salmos cantados sugeridos para este momento"
              className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/75 dark:bg-[#142030] p-4 sm:p-5 space-y-2.5"
            >
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                <Music className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {guideSungPsalms.length > 1
                    ? 'Salmos cantados sugeridos para este momento'
                    : 'Salmo cantado sugerido para este momento'}
                </span>
              </div>
              <div className="space-y-2">
                {guideSungPsalms.map((p) => (
                  <div key={p.id}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start sm:items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-800 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                    >
                      <Music className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0 text-stone-500 dark:text-[#BDB3A1]" />
                      <span className="leading-snug">
                        <span className="underline decoration-stone-400/75 underline-offset-2">
                          Sl {p.psalm}
                          {p.stanza ? `.${p.stanza}` : ''} — {p.title}
                        </span>{' '}
                        <span className="font-normal text-stone-500 dark:text-[#BDB3A1]">
                          ({p.origin})
                        </span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0 opacity-75" />
                    </a>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      );
    }

    const familyGuides = DEVOTIONAL_GUIDES.filter(
      (g) => g.category === 'culto_familiar' || g.category === 'pratica'
    );
    const thematicReadings = DEVOTIONAL_GUIDES.filter((g) => g.category === 'leituras_tematicas');

    return (
      <div className="space-y-8 pb-8">
        {renderBackHeader(
          'Culto Familiar & Prática Devocional',
          'Instruções históricas para o culto no lar, disciplinas espirituais e leituras bíblicas por tema.'
        )}

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
            Ofícios para o Lar e Comunidade
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              onClick={() => openOffice('oficio-culto-familiar', false)}
              className="p-5 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 text-left flex items-center justify-between"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                  Ofício Devocional para Culto Familiar
                </h3>
                <p className="text-xs font-bold text-stone-500 mt-1">Ordem completa para a família</p>
              </div>
              <Home className="w-5 h-5 text-stone-400" />
            </button>

            <button
              onClick={() => openOffice('oficio-pequenos-grupos', false)}
              className="p-5 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 text-left flex items-center justify-between"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                  Ofício para Pequenos Grupos
                </h3>
                <p className="text-xs font-bold text-stone-500 mt-1">Grupos de pastoreio e familiares</p>
              </div>
              <Users className="w-5 h-5 text-stone-400" />
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
            Instruções e Prática Devocional
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {familyGuides.map((g) => (
              <button
                key={g.id}
                onClick={() => setSelectedGuideId(g.id)}
                className="p-5 rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 text-left space-y-1.5"
              >
                <h3 className="font-serif text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
                  {g.title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-[#BDB3A1] line-clamp-2">{g.content}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
            Guia Devocional de Leituras Bíblicas por Momento
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {thematicReadings.map((g) => {
              const gHymn = getThematicGuideHymn(g.id);
              const gPsalms = getThematicGuideSuggestedPsalms(g.content);
              const gPrimaryPsalm = gPsalms[0];
              return (
                <div
                  key={g.id}
                  className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 transition-colors flex flex-col justify-between overflow-hidden"
                >
                  <button
                    onClick={() => setSelectedGuideId(g.id)}
                    className="p-4 text-left space-y-1 flex-1"
                  >
                    <h3 className="font-serif text-base font-bold text-stone-950 dark:text-[#F4EFE4]">
                      {g.title}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-[#BDB3A1] line-clamp-2">{g.content}</p>
                  </button>
                  {(gHymn || gPrimaryPsalm || (g.musicLinks && g.musicLinks.length > 0)) && (
                    <div className="px-4 py-2.5 border-t border-stone-100 dark:border-slate-800/75 bg-[#FAF8F4] dark:bg-[#0D1520]/40 space-y-1.5">
                      {gHymn && (
                        <div>
                          <a
                            href={gHymn.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                          >
                            <Music className="w-3.5 h-3.5 shrink-0 text-stone-500" />
                            <span className="underline decoration-stone-400/70 underline-offset-2 truncate">
                              {gHymn.title}
                            </span>
                            <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                          </a>
                        </div>
                      )}
                      {gPrimaryPsalm && (
                        <div>
                          <a
                            href={gPrimaryPsalm.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                          >
                            <Music className="w-3.5 h-3.5 shrink-0 text-stone-500" />
                            <span className="underline decoration-stone-400/70 underline-offset-2 truncate">
                              Sl {gPrimaryPsalm.psalm}
                              {gPrimaryPsalm.stanza ? `.${gPrimaryPsalm.stanza}` : ''} —{' '}
                              {gPrimaryPsalm.title} ({gPrimaryPsalm.origin})
                            </span>
                            <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                          </a>
                        </div>
                      )}
                      {g.musicLinks?.map((m) => (
                        <div key={m.url}>
                          <a
                            href={m.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 dark:text-[#D8D0C0] hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                          >
                            <Music className="w-3.5 h-3.5 shrink-0 text-stone-500" />
                            <span className="underline decoration-stone-400/70 underline-offset-2 truncate">
                              {m.title}
                            </span>
                            <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // --- FAVORITOS ---
  // --- PEQUENO CATECISMO REFORMADO (Fase 5) ---
  if (maisSection === 'catecismo-reformado') {
    return (
      <div className="space-y-6 pb-8 max-w-2xl">
        {renderBackHeader(CATECISMO_TITULO, CATECISMO_SUBTITULO)}

        <div className="rounded-2xl border border-amber-600/30 dark:border-amber-700/40 bg-amber-500/10 dark:bg-amber-950/40 p-4 sm:p-5 space-y-2">
          <h2 className="font-serif text-base font-bold text-stone-900 dark:text-[#F4EFE4]">
            Nota explicativa
          </h2>
          {CATECISMO_NOTA_EXPLICATIVA.map((par, i) => (
            <LiturgicalText key={i} content={par} fontSize={fontSize} />
          ))}
        </div>

        {PEQUENO_CATECISMO.map((parte) => (
          <section key={parte.titulo} className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4] border-b border-stone-200/70 dark:border-slate-800/70 pb-2">
              {parte.titulo}
            </h2>
            {parte.perguntas.map((q) => (
              <article
                key={q.numero}
                className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3.5"
              >
                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
                  <span className="text-[#8A6D1B] dark:text-[#C9A227]">{q.numero}.</span>{' '}
                  {q.pergunta}
                </h3>
                <LiturgicalText content={q.resposta} fontSize={fontSize} />
                {q.referencias && (
                  <p className={`${getProseTextClass(fontSize)} text-stone-700 dark:text-[#D8D0C0] pt-1`}>
                    <span className="font-bold">Referências bíblicas:</span>{' '}
                    <BibleRefText
                      text={q.referencias}
                      linkClassName="underline decoration-stone-500/80 dark:decoration-stone-400/80 underline-offset-2 text-stone-900 dark:text-[#F4EFE4] hover:text-amber-800 dark:hover:text-amber-300 hover:decoration-amber-600/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 rounded-sm transition-colors font-semibold inline-block px-1 py-1 -my-1"
                    />
                  </p>
                )}
              </article>
            ))}
          </section>
        ))}

        <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/80 dark:bg-[#142030] p-4 sm:p-5 space-y-2">
          <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-[#F4EFE4]">Conclusão</h2>
          <LiturgicalText content={CATECISMO_CONCLUSAO} fontSize={fontSize} />
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-[#F4EFE4]">
            Referências bibliográficas
          </h2>
          <ul className="space-y-1">
            {CATECISMO_REFERENCIAS_BIBLIOGRAFICAS.map((r, i) => (
              <li key={i} className="text-sm text-stone-700 dark:text-[#D8D0C0] leading-relaxed">
                • {r}
              </li>
            ))}
          </ul>
          <p className="text-sm text-stone-700 dark:text-[#D8D0C0] pt-2">
            Fonte: Planner Escritura e Vida 2027 (Tiago Cesar), p. 225–235.
          </p>
        </section>
      </div>
    );
  }

  // --- CÂNTICOS DO CANCIONEIRO (Fase 23) ---
  if (maisSection === 'cancioneiro') {
    return (
      <div className="space-y-6 pb-8">
        <CancioneiroView onBack={() => setMaisSection('menu')} />
      </div>
    );
  }

  // --- PRODUTIVIDADE & ORAÇÃO (Fase 5) ---
  if (maisSection === 'produtividade') {
    return (
      <div className="space-y-6 pb-8">
        {renderBackHeader(
          'Produtividade & Oração',
          'Planejar a semana, orar pelos outros e viver resoluções espirituais concretas.'
        )}
        <ProdutividadeView />
      </div>
    );
  }

  if (maisSection === 'favoritos') {
    const favOffs = allOffices.filter((o) => favoriteOffices.includes(o.id));
    const favPrs = allPrayers.filter((p) => favoritePrayers.includes(p.id));
    const favPs = PSALM_COLLECTS.filter((c) => favoritePsalms.includes(c.psalm));

    return (
      <div className="space-y-7 pb-8">
        {renderBackHeader('Favoritos & Leitura de Hoje', `Itens marcados como lidos hoje: ${todayReadItems.length}.`)}

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
            Meus Ofícios ({favOffs.length})
          </h2>
          {favOffs.length === 0 ? (
            <p className="text-sm text-stone-500">Nenhum ofício favoritado ainda.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {favOffs.map((o) => (
                <button
                  key={o.id}
                  onClick={() => openOffice(o.id, false)}
                  className="p-4 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#142030] text-left flex items-center justify-between"
                >
                  <span className="font-serif font-bold text-stone-900 dark:text-[#F4EFE4]">{o.title}</span>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
            Minhas Orações ({favPrs.length})
          </h2>
          {favPrs.length === 0 ? (
            <p className="text-sm text-stone-500">Nenhuma oração favoritada ainda.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {favPrs.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPrayerId(p.id);
                    setActiveTab('oracoes');
                  }}
                  className="p-4 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#142030] text-left flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-stone-500">#{p.number} · {p.category}</div>
                    <div className="font-serif font-bold text-stone-900 dark:text-[#F4EFE4]">{p.title}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-[#F4EFE4]">
            Meus Salmos ({favPs.length})
          </h2>
          {favPs.length === 0 ? (
            <p className="text-sm text-stone-500">Nenhum salmo favoritado ainda.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {favPs.map((c) => (
                <button
                  key={c.psalm}
                  onClick={() => {
                    setSelectedPsalm(c.psalm);
                    setActiveTab('salmos');
                  }}
                  className="p-4 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#142030] text-left flex items-center justify-between"
                >
                  <span className="font-serif font-bold text-stone-900 dark:text-[#F4EFE4]">Salmo {c.psalm}</span>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  // --- SOBRE O MATERIAL ---
  if (maisSection === 'sobre') {
    // Fase 7 — o guia do aplicativo vem primeiro: a secção é sobre o
    // aplicativo em si (recursos e como usar); a apresentação do
    // material e o guia do lecionário vêm depois.
    const aboutDocs = DEVOTIONAL_GUIDES.filter((g) => g.category === 'sobre').sort(
      (a, b) =>
        (a.id === 'sobre-aplicativo' ? 0 : a.id === 'sobre-material' ? 1 : 2) -
        (b.id === 'sobre-aplicativo' ? 0 : b.id === 'sobre-material' ? 1 : 2)
    );

    return (
      <div className="space-y-8 pb-10 max-w-2xl">
        {renderBackHeader(
          'Sobre o Aplicativo',
          'Recursos do aplicativo e como usar — com a apresentação do material e o guia do Lecionário Reformado.'
        )}

        {aboutDocs.map((doc) => {
          const sections = parseLiturgySections(doc.content, doc.title);
          return (
            <div key={doc.id} className="space-y-4">
              <div className="pt-1 space-y-1">
                <div className="text-xs uppercase tracking-[0.14em] font-bold text-stone-500 dark:text-[#BDB3A1]">
                  {doc.id === 'sobre-material'
                    ? 'Apresentação e Propósito'
                    : doc.id === 'sobre-aplicativo'
                      ? 'O aplicativo e seus recursos'
                      : 'Guia do Lecionário'}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4] tracking-tight">
                  {doc.title}
                </h2>
              </div>

              <div className="space-y-4">
                {sections.map((sec, idx) => {
                  const isIntroEpigraph = idx === 0 && sec.title === doc.title;
                  return (
                    <section
                      key={sec.id}
                      className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3.5"
                    >
                      {!isIntroEpigraph && (
                        <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4] tracking-tight pb-2.5 border-b border-stone-200/65 dark:border-slate-800/75">
                          {sec.title}
                        </h3>
                      )}
                      <LiturgicalText content={sec.content} fontSize={fontSize} />
                    </section>
                  );
                })}
              </div>
            </div>
          );
        })}

        <LecionarioAnualSobre />

        <a
          href="https://bio.uiclap.com/Reformado.tradicional"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 dark:hover:border-slate-600 p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="min-w-0">
            <div className="font-serif text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
              Adquirir os livros
            </div>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-[#BDB3A1] mt-0.5">
              Guia Litúrgico Reformado, Ofício Diário Reformado e Planner
              Escritura e Vida — todos os livros do projeto.
            </p>
          </div>
          <ExternalLink className="w-4 h-4 text-stone-400 shrink-0" />
        </a>

        {/* Fase 23 — cartão de apoio também dentro do Sobre */}
        <SupportProject />

        {/* Play Store — privacidade e exclusão de conta acessíveis no app */}
        <a
          href="/privacidade/"
          className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 dark:hover:border-slate-600 p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="min-w-0">
            <div className="font-serif text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
              Política de privacidade
            </div>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-[#BDB3A1] mt-0.5">
              Quais dados o aplicativo usa e para quê.
            </p>
          </div>
          <ExternalLink className="w-4 h-4 text-stone-400 shrink-0" />
        </a>

        <a
          href="/exclusao-de-conta/"
          className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400 dark:hover:border-slate-600 p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="min-w-0">
            <div className="font-serif text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4]">
              Excluir minha conta e meus dados
            </div>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-[#BDB3A1] mt-0.5">
              Como pedir a exclusão da conta e dos dados sincronizados.
            </p>
          </div>
          <ExternalLink className="w-4 h-4 text-stone-400 shrink-0" />
        </a>
      </div>
    );
  }

  // --- CONFIGURAÇÕES ---
  return (
    <div className="space-y-6 pb-8 max-w-2xl">
      {renderBackHeader('Configurações', 'Personalize a leitura, a aparência e os lembretes de oração.')}

      {/* Font Size */}
      <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-stone-900 dark:text-[#F4EFE4]">
          <BookMarked className="w-4 h-4" />
          <span>Tamanho da fonte</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              ['sm', 'Pequena'],
              ['md', 'Média'],
              ['lg', 'Grande'],
              ['xl', 'Extra Grande'],
            ] as [FontSizeOption, string][]
          ).map(([id, lbl]) => (
            <button
              key={id}
              onClick={() => setFontSize(id)}
              className={`min-h-[44px] px-3 rounded-xl text-sm font-medium border transition-colors ${
                fontSize === id
                  ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100'
                  : 'border-stone-200 dark:border-slate-700 text-stone-700 dark:text-[#D8D0C0]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        {/* Fase 17 — fonte reforçada: traço mais grosso nos textos de
            leitura, para idosos e quem tem miopia grave. */}
        <div className="pt-2 space-y-2">
          <div className="text-sm font-bold text-stone-900 dark:text-[#F4EFE4]">
            Peso da fonte de leitura
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['normal', 'Normal'],
                ['reforcada', 'Reforçada'],
              ] as ['normal' | 'reforcada', string][]
            ).map(([id, lbl]) => (
              <button
                key={id}
                onClick={() => setFontWeight(id)}
                className={`min-h-[44px] px-3 rounded-xl text-sm border transition-colors ${
                  id === 'reforcada' ? 'font-semibold' : 'font-medium'
                } ${
                  fontWeight === id
                    ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100'
                    : 'border-stone-200 dark:border-slate-700 text-stone-700 dark:text-[#D8D0C0]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
          <p className="text-xs text-stone-500 dark:text-[#BDB3A1] leading-relaxed">
            A fonte reforçada engrossa o traço dos textos de leitura, como os
            ofícios, a Liturgia Comum e as reflexões. Ela combina com qualquer
            tamanho. O ajuste de tamanho de fonte do aparelho também se soma a
            este.
          </p>
        </div>
      </section>

      {/* Theme */}
      <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-stone-900 dark:text-[#F4EFE4]">
          <Sun className="w-4 h-4" />
          <span>Aparência e modo escuro</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ['light', 'Claro', Sun],
              ['dark', 'Escuro', Moon],
              ['auto', 'Automático', Compass],
            ] as [ThemePreference, string, React.FC<{ className?: string }>][]
          ).map(([id, lbl, Icon]) => (
            <button
              key={id}
              onClick={() => setTheme(id)}
              className={`min-h-[44px] px-3 rounded-xl text-sm font-medium border flex items-center justify-center gap-2 transition-colors ${
                theme === id
                  ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100'
                  : 'border-stone-200 dark:border-slate-700 text-stone-700 dark:text-[#D8D0C0]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{lbl}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Conta & login opcional (Fase 5) */}
      <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-stone-900 dark:text-[#F4EFE4]">
          <Users className="w-4 h-4" />
          <span>Conta (opcional)</span>
        </div>
        <FirebaseLoginButton />
      </section>

      {/* Daily Prayer Reminder */}
      <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-stone-600 dark:text-[#D8D0C0] mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-[#F4EFE4]">
                Lembrete diário de oração
              </div>
              <p className="text-xs text-stone-500 dark:text-[#BDB3A1] mt-0.5">
                Receba uma notificação no horário escolhido enquanto o aplicativo estiver aberto ou autorizado no navegador.
              </p>
            </div>
          </div>

          <button
            onClick={() => setReminder(!reminderEnabled, reminderTimeDraft)}
            className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              reminderEnabled
                ? 'bg-emerald-700 text-white'
                : 'border border-stone-200 dark:border-slate-700 text-stone-700 dark:text-[#D8D0C0]'
            }`}
          >
            {reminderEnabled ? 'Ativo' : 'Ativar'}
          </button>
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-stone-100 dark:border-slate-800/70">
          <label htmlFor="reminder-time" className="text-xs font-medium text-stone-600 dark:text-[#BDB3A1]">
            Horário do lembrete:
          </label>
          <input
            id="reminder-time"
            type="time"
            value={reminderTimeDraft}
            onChange={(e) => {
              setReminderTimeDraft(e.target.value);
              if (reminderEnabled) setReminder(true, e.target.value);
            }}
            className="min-h-[40px] px-3 rounded-xl border border-stone-200 dark:border-slate-700 bg-[#F6F1E6] dark:bg-[#0D1520] text-sm tabular-nums"
          />
        </div>
      </section>
    </div>
  );
};
