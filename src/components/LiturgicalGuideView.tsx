import React from 'react';
import { ArrowRight, Calendar, Compass } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { SEASON_THEMES } from '../lib/liturgicalCalendar';
import { LiturgicalSymbolIcon, LiturgicalSymbolId } from './LiturgicalSymbols';
import { HarmoniaAtalho } from './HarmoniaHinos';
import { LiturgicalColorId, SeasonId } from '../data/types';
import { getEstacaoDoutrinaByStageId } from '../data/estacoesDoutrina';
import { EstacaoDoutrinaCard } from './EstacaoDoutrinaCard';

interface CycleStage {
  id: string;
  seasonId: SeasonId;
  title: string;
  period: string;
  colorName: string;
  colorId: LiturgicalColorId;
  symbol: LiturgicalSymbolId;
  summary: string;
  redemptionFocus: string;
}

export const FAITH_CYCLE_STAGES: CycleStage[] = [
  {
    id: 'advento',
    seasonId: 'advento',
    title: 'Advento',
    period: '4 semanas antes do Natal',
    colorName: 'Azul-marinho',
    colorId: 'navy',
    symbol: 'velas',
    summary:
      'Tempo de vigilância, expectativa e arrependimento alegre que inaugura o novo ano cristão.',
    redemptionFocus:
      'Relembra a espera do Messias prometido ao Antigo Testamento e desperta a Igreja para a gloriosa segunda vinda de Cristo.',
  },
  {
    id: 'natal',
    seasonId: 'natal',
    title: 'Natal',
    period: '25 de dezembro a 5 de janeiro',
    colorName: 'Branco e Dourado',
    colorId: 'gold',
    symbol: 'chi-rho',
    summary:
      'Celebração do Verbo Eterno que se fez carne e habitou entre nós na humildade da manjedoura.',
    redemptionFocus:
      'Contempla a Encarnação do Filho de Deus — verdadeiro Deus e verdadeiro homem — como fundamento da nossa reconciliação.',
  },
  {
    id: 'epifania',
    seasonId: 'epifania',
    title: 'Epifania',
    period: '6 de janeiro até a terça antes das Cinzas',
    colorName: 'Branco e Dourado',
    colorId: 'gold',
    symbol: 'chi-rho',
    summary:
      'Manifestação da glória divina de Jesus Cristo às nações, no batismo do Jordão, nos sinais e na Transfiguração.',
    redemptionFocus:
      'Anuncia que a salvação não se restringe a um povo, mas ilumina os gentios com a luz do Evangelho.',
  },
  {
    id: 'quaresma',
    seasonId: 'quaresma',
    title: 'Quaresma',
    period: '40 dias (da Quarta-feira de Cinzas até a Semana Santa)',
    colorName: 'Roxo',
    colorId: 'purple',
    symbol: 'coroa-espinhos',
    summary:
      'Estação de sobriedade espiritual, autoexame pela Lei de Deus, arrependimento, oração e jejum.',
    redemptionFocus:
      'Prepara o coração cristão para contemplar os sofrimentos vicários de Cristo em nosso lugar.',
  },
  {
    id: 'semana-santa',
    seasonId: 'pascoa',
    title: 'Semana Santa (Ramos e Paixão)',
    period: 'Domingo de Ramos ao Sábado Santo',
    colorName: 'Roxo e Vermelho',
    colorId: 'crimson',
    symbol: 'ramos-oliveira',
    summary:
      'Acompanhar passo a passo o Cordeiro de Deus desde a entrada em Jerusalém até o sacrifício perfeito na cruz.',
    redemptionFocus:
      'Proclama a expiação definitiva dos nossos pecados na cruz do Calvário e o silêncio da sepultura.',
  },
  {
    id: 'pascoa',
    seasonId: 'pascoa',
    title: 'Tempo Pascoal & Ascensão',
    period: '50 dias da Ressurreição até Pentecostes',
    colorName: 'Branco e Dourado',
    colorId: 'gold',
    symbol: 'tumulo-vazio',
    summary:
      'A grande festa da Igreja: o túmulo está vazio, Cristo venceu a morte e subiu vitorioso à destra do Pai.',
    redemptionFocus:
      'Firma nossa fé na justificação pela ressurreição e na intercessão constante do Sumo Sacerdote exaltado.',
  },
  {
    id: 'pentecostes',
    seasonId: 'pascoa',
    title: 'Pentecostes & Santíssima Trindade',
    period: '50º dia após a Páscoa e Domingo seguinte',
    colorName: 'Vermelho / Branco',
    colorId: 'crimson',
    symbol: 'pomba-espirito',
    summary:
      'O derramamento do Espírito Santo que capacita a Igreja para o testemunho fiel até os confins da terra.',
    redemptionFocus:
      'Adoração ao Deus Triúno — Pai, Filho e Espírito Santo — que aplica eficazmente a redenção aos eleitos.',
  },
  {
    id: 'tempo-comum',
    seasonId: 'comum',
    title: 'Tempo Comum (Próprios)',
    period: 'Após a Trindade até o fim do Ano Cristão (Cristo Rei)',
    colorName: 'Verde',
    colorId: 'green',
    symbol: 'triqueta',
    summary:
      'O crescimento contínuo da Igreja na doutrina apostólica, na santidade diária e no serviço vocacional.',
    redemptionFocus:
      'Ensina que toda a vida ordinária — lar, trabalho, vocação e Igreja — pertence ao Senhor Jesus, o Alfa e o Ômega.',
  },
];

export const LITURGICAL_COLORS_INFO: {
  colorId: LiturgicalColorId;
  title: string;
  swatchClass: string;
  symbol: LiturgicalSymbolId;
  meaning: string;
  seasons: string;
}[] = [
  {
    colorId: 'navy',
    title: 'Azul-marinho (Esperança e Vigilância)',
    swatchClass: 'bg-[#1E3A5F] dark:bg-sky-500',
    symbol: 'velas',
    meaning:
      'Evoca o céu noturno que antecede o amanhecer da justiça. Expressa expectativa serena, vigilância na fé e anseio pela vinda do Rei.',
    seasons: 'Advento',
  },
  {
    colorId: 'gold',
    title: 'Branco e Dourado (Alegria, Pureza e Vitória)',
    swatchClass: 'bg-[#B48418] dark:bg-amber-400',
    symbol: 'chi-rho',
    meaning:
      'Simboliza a luz divina que dissipa as trevas, a pureza perfeita do Salvador e o triunfo real da ressurreição sobre a morte.',
    seasons: 'Natal, Epifania, Páscoa, Ascensão, Santíssima Trindade e Cristo Rei',
  },
  {
    colorId: 'purple',
    title: 'Roxo (Penitência, Sobriedade e Realeza Sofredora)',
    swatchClass: 'bg-[#5B21B6] dark:bg-purple-400',
    symbol: 'coroa-espinhos',
    meaning:
      'Representa o autoexame humilde, a contrição pelos pecados e a majestade do Rei que vestiu o manto de escárnio por amor de nós.',
    seasons: 'Quaresma e dias penitenciais',
  },
  {
    colorId: 'crimson',
    title: 'Vermelho (Sacrifício e Fogo do Espírito)',
    swatchClass: 'bg-[#991B1B] dark:bg-red-500',
    symbol: 'pomba-espirito',
    meaning:
      'Aponta simultaneamente para o sangue redentor vertido na cruz e para as línguas de fogo derramadas sobre a Igreja no Pentecostes.',
    seasons: 'Sexta-Feira Santa, Semana da Paixão e Pentecostes',
  },
  {
    colorId: 'green',
    title: 'Verde (Crescimento e Perseverança na Graça)',
    swatchClass: 'bg-[#166534] dark:bg-emerald-500',
    symbol: 'triqueta',
    meaning:
      'Símbolo da vida que floresce pela Palavra de Deus como árvore plantada junto a correntes de águas, perseverando na santificação cotidiana.',
    seasons: 'Tempo Comum (do Domingo após a Trindade até o Próprio 29)',
  },
];

/**
 * Fase 7 — estação do Ciclo da Fé correspondente ao dia atual, para a
 * explicação visível da estação na tela inicial (Hoje). A Semana Santa e
 * o Pentecostes/Trindade partilham o `seasonId` "pascoa" e distinguem-se
 * pelo ofício sazonal do dia.
 */
export function getSeasonStage(
  seasonId: SeasonId,
  seasonalOfficeId: string
): CycleStage | null {
  if (seasonId === 'pascoa') {
    if (
      seasonalOfficeId === 'pascoa-ramos' ||
      seasonalOfficeId.includes('santa')
    ) {
      return FAITH_CYCLE_STAGES.find((s) => s.id === 'semana-santa') ?? null;
    }
    if (
      seasonalOfficeId === 'pascoa-pentecostes' ||
      seasonalOfficeId === 'pascoa-trindade'
    ) {
      return FAITH_CYCLE_STAGES.find((s) => s.id === 'pentecostes') ?? null;
    }
    return FAITH_CYCLE_STAGES.find((s) => s.id === 'pascoa') ?? null;
  }
  return FAITH_CYCLE_STAGES.find((s) => s.seasonId === seasonId) ?? null;
}

export const LiturgicalGuideView: React.FC = () => {
  const { setActiveTab, setMaisSection, openOffice, liturgicalToday } = useAppState();
  const currentTheme = SEASON_THEMES[liturgicalToday.colorId];

  return (
    <div className="space-y-9 pb-10 max-w-4xl">
      {/* Pedagogical Introduction: Santificar o tempo */}
      <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-6 sm:p-8 space-y-4">
        <div className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-bold ${currentTheme.textAccentClass}`}>
          <LiturgicalSymbolIcon symbol="cruz-celta" className="w-4 h-4" />
          <span>Santificando o Tempo na História da Redenção</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50 tracking-tight">
          Por que os cristãos reformados litúrgicos seguem o ano cristão?
        </h2>

        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300">
          <p>
            Na vida moderna, o tempo costuma ser medido apenas pela pressa do trabalho, pelas férias ou pelo calendário comercial. A devoção cristã histórica convida a Igreja e a família a{' '}
            <strong className="font-bold text-stone-950 dark:text-stone-50">santificar o tempo</strong>: em vez de vivermos dias desconexos, caminhamos ano após ano por toda a história da redenção revelada nas Escrituras.
          </p>
          <p>
            Ao percorrer o calendário litúrgico com o <strong className="font-bold text-stone-950 dark:text-stone-50">Lecionário Reformado</strong>, somos conduzidos a meditar de forma equilibrada em todo o conselho de Deus — da expectativa messiânica do Advento à vitória do Túmulo Vazio na Páscoa, do derramamento do Espírito no Pentecostes à santidade ordinária do Tempo Comum.
          </p>
          <p>
            Celebrar o calendário litúrgico ajuda também a promover a <strong className="font-bold text-stone-950 dark:text-stone-50">constância nas leituras bíblicas</strong>: cada dia e cada domingo já trazem as leituras preparadas, para que a igreja não dependa apenas da disposição do momento. E dá <strong className="font-bold text-stone-950 dark:text-stone-50">variedade à pregação</strong>: ao seguir o ciclo do ano cristão, o púlpito percorre toda a história da redenção em vez de voltar sempre aos mesmos textos. É também um <strong className="font-bold text-stone-950 dark:text-stone-50">roteiro de estudos bíblicos</strong> que valoriza a amplitude da Escritura — com o lecionário e o ensino bíblico mensal, a igreja é conduzida por toda a Bíblia e não fica limitada a poucas passagens e poucos temas.
          </p>
          <p>
            Várias tradições cristãs históricas celebram o calendário litúrgico — reformadas, anglicanas, luteranas, ortodoxas e católicas romanas, entre outras — e cada uma adapta a celebração à sua própria realidade: às suas confissões, à sua ordem de culto e à vida da sua igreja local. Apesar das diferenças de forma, todas seguem os mesmos ciclos: o Advento e o Natal, a Epifania, a Quaresma e a Páscoa, o Pentecostes e o Tempo Comum, caminhando ano após ano pelos mesmos mistérios da fé.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            onClick={() => openOffice(liturgicalToday.seasonalOfficeId, false)}
            className="min-h-[44px] px-4 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
          >
            <span>Abrir Ofício Atual ({liturgicalToday.seasonName})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMaisSection('calendario')}
            className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 hover:border-stone-400 text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-200 inline-flex items-center gap-2 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Ver Calendário Interativo</span>
          </button>
        </div>

        <div className="pt-2">
          <HarmoniaAtalho
            texto="Entenda como ensinar as confissões reformadas em cada estação litúrgica"
            onClick={() => setMaisSection('harmonia-confissoes')}
          />
        </div>
      </section>

      {/* O Ciclo da Fé */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
            Estrutura Pedagógica do Ano Cristão
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50 tracking-tight">
            O Ciclo da Fé
          </h2>
          <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
            Cada estação litúrgica focaliza um momento decisivo da pessoa e da obra de Jesus Cristo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAITH_CYCLE_STAGES.map((stage) => {
            const theme = SEASON_THEMES[stage.colorId];
            const isCurrent =
              liturgicalToday.season === stage.seasonId &&
              !(stage.id === 'semana-santa' && !liturgicalToday.seasonalOfficeId.includes('santa')) &&
              !(stage.id === 'pentecostes' && liturgicalToday.seasonalOfficeId !== 'pascoa-pentecostes' && liturgicalToday.seasonalOfficeId !== 'pascoa-trindade');

            return (
              <div
                key={stage.id}
                className={`rounded-2xl border p-5 space-y-3 bg-white dark:bg-[#111A27] ${
                  isCurrent ? theme.borderAccentClass : 'border-stone-200/80 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${theme.softBgClass} ${theme.textAccentClass} shrink-0`}>
                      <LiturgicalSymbolIcon symbol={stage.symbol} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50 leading-snug">
                        {stage.title}
                      </h3>
                      <p className="text-xs font-bold text-stone-500 dark:text-stone-400">
                        {stage.period} · {stage.colorName}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {stage.summary}
                </p>

                <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400 pt-2 border-t border-stone-100 dark:border-slate-800/70">
                  <strong className="font-bold text-stone-800 dark:text-stone-200">
                    Foco na Redenção:{' '}
                  </strong>
                  {stage.redemptionFocus}
                </p>

                {(() => {
                  const estacao = getEstacaoDoutrinaByStageId(stage.id);
                  if (!estacao) return null;
                  return (
                    <div className="pt-3 border-t border-stone-100 dark:border-slate-800/70">
                      <EstacaoDoutrinaCard
                        estacao={estacao}
                        onVerHarmonia={() => setMaisSection('harmonia-confissoes')}
                      />
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      </section>

      {/* Significado das Cores Litúrgicas */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
            Linguagem Visual da Adoração
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50 tracking-tight">
            O Significado das Cores Litúrgicas
          </h2>
          <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
            As cores não são ornamentos arbitrários; elas sinalizam visivelmente a atitude devocional de cada estação.
          </p>
        </div>

        <div className="space-y-3">
          {LITURGICAL_COLORS_INFO.map((item) => {
            const theme = SEASON_THEMES[item.colorId];
            return (
              <div
                key={item.colorId}
                className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 flex flex-col sm:flex-row sm:items-start gap-4"
              >
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`w-4 h-4 rounded-full shrink-0 ${item.swatchClass}`} aria-hidden="true" />
                  <div className={`p-2 rounded-xl ${theme.softBgClass} ${theme.textAccentClass}`}>
                    <LiturgicalSymbolIcon symbol={item.symbol} className="w-5 h-5" />
                  </div>
                </div>
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-base font-bold text-stone-950 dark:text-stone-50">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {item.meaning}
                  </p>
                  <p className="text-xs font-bold text-stone-500 dark:text-stone-400">
                    Quando usamos: {item.seasons}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC] dark:bg-[#111A27] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50">
            Pronto para explorar o Lecionário e os Ofícios?
          </h3>
          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            Consulte as leituras diárias e semanais em sintonia com o ano cristão.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            onClick={() => setMaisSection('lecionario')}
            className="min-h-[44px] px-4 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-200 inline-flex items-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>Lecionário</span>
          </button>
          <button
            onClick={() => setActiveTab('oficios')}
            className="min-h-[44px] px-4 rounded-xl bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
          >
            <span>Todos os Ofícios</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
