import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import type { TurnoOficioAnual } from '../data/cicloOficioAnual';
import { abrirOficiosTab } from '../pages/OficiosPage';
import { pedirOficioAnual } from '../lib/oficioAnualNav';

// Melhoria do Lecionário Reformado Anual, PR 1 (explicação) e PR 2
// (navegação): textos pedagógicos da proposta aprovada pelo Tiago em
// melhoria-explicacao-e-navegacao.md, explicando como o anual
// funciona, os sete desdobramentos da semana e como ele reforça a
// doutrina reformada. No PR 2 a faixa compacta entra na tela inicial
// (marca 1c, mantendo também o cartão depois das leituras), o cartão
// de Ofícios sobe para o topo da aba (marca 2a) e o cartão do
// Lecionário Reformado Completo sai, porque o seletor das duas
// vistas faz o papel dele (marca 3a). Cada lugar tem o seu texto,
// sem repetir o mesmo em todos.

const cartaoClass =
  'rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3';
const tituloClass =
  'font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug';
const textoClass = 'text-sm text-stone-600 dark:text-[#BDB3A1] leading-relaxed';
const botaoClass =
  'min-h-[44px] px-4 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2';
const botaoSecundarioClass =
  'min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center gap-2';

/** Leva à aba Ofícios, Diários & Família, no cartão do anual. */
const useAbrirOficiosAnual = () => {
  const { setActiveTab } = useAppState();
  return () => {
    abrirOficiosTab('diarios');
    setActiveTab('oficios');
  };
};

/** Abre direto o ofício anual de hoje, manhã ou noite, em Ofícios. */
export const useAbrirTurnoAnual = () => {
  const { setActiveTab } = useAppState();
  return (turno: TurnoOficioAnual) => {
    pedirOficioAnual(turno);
    setActiveTab('oficios');
  };
};

/**
 * Explicação pedagógica curta de como o anual funciona, expandível
 * sem sair da tela. Em Ofícios ela ganha também os sete
 * desdobramentos em lista curta.
 */
export const ComoFuncionaAnual: React.FC<{
  comDesdobramentos?: boolean;
  rotulo?: string;
}> = ({ comDesdobramentos = false, rotulo = 'Como funciona' }) => {
  const [aberto, setAberto] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        className={botaoSecundarioClass}
      >
        <span>{rotulo}</span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform ${aberto ? 'rotate-180' : ''}`}
        />
      </button>
      {aberto && (
        <div className="mt-3 space-y-3">
          <p className={textoClass}>
            De manhã você lê salmo, Antigo Testamento e um trecho curto do Evangelho. À noite, Novo
            Testamento, uma leitura curta de sabedoria e salmo de novo. O Antigo e o Novo de cada
            dia conversam por um tema comum, o eixo do dia.
          </p>
          <p className={textoClass}>
            Cada semana tem um tema doutrinário da estação, desdobrado em sete dias: promessa,
            cumprimento, contraste, exemplo, ensino, prática e descanso. E todo dia um trecho curto
            das confissões reformadas acompanha a leitura, para a Bíblia ser lida junto com a fé que
            a igreja confessa.
          </p>
          {comDesdobramentos && (
            <p className={textoClass}>
              A semana anda assim: domingo, promessa, o que Deus prometeu; segunda, cumprimento,
              como Deus cumpriu em Cristo; terça, contraste, o que se opõe à promessa; quarta,
              exemplo, o tema na vida real, com pergunta de catecismo; quinta, ensino, a doutrina
              explicada; sexta, prática, o que muda na vida; sábado, descanso, exame e confiança na
              graça.
            </p>
          )}
          <p className={textoClass}>
            É indicado para quem nunca leu a Bíblia toda e quer mais consistência. Quem prefere
            acompanhar as leituras de cada estação com a igreja continua no Lecionário Reformado,
            sem perder nada.
          </p>
        </div>
      )}
    </div>
  );
};

/**
 * Tela inicial, marca 1c: faixa compacta como segundo bloco, logo
 * abaixo do cartão grande do ofício do dia e antes da Reflexão do
 * dia, com Manhã, Noite e Como funciona. O cartão depois das
 * leituras do dia continua existindo também.
 */
export const LecionarioAnualFaixaInicial: React.FC = () => {
  const abrirTurno = useAbrirTurnoAnual();
  return (
    <section
      aria-label="Lecionário Reformado Anual"
      className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/75 dark:bg-[#142030] p-4 sm:p-5 space-y-2.5"
    >
      <h2 className={tituloClass}>Lecionário Reformado Anual</h2>
      <p className={textoClass}>
        Bíblia toda em um ano, manhã e noite, no ritmo do ano cristão. O Lecionário Reformado segue
        por estação, como está.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => abrirTurno('manha')} className={botaoClass}>
          <span>Manhã</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => abrirTurno('noite')}
          className={botaoSecundarioClass}
        >
          <span>Noite</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <ComoFuncionaAnual />
      </div>
    </section>
  );
};

/** Tela inicial: cartão depois do painel das leituras do dia (marca 1c mantém os dois lugares). */
export const LecionarioAnualCartaoInicial: React.FC = () => {
  const abrir = useAbrirOficiosAnual();
  return (
    <section aria-label="Lecionário Reformado Anual" className={cartaoClass}>
      <h2 className={tituloClass}>Lecionário Reformado Anual</h2>
      <p className={textoClass}>
        Bíblia toda em um ano, manhã e noite, no ritmo do ano cristão. O Lecionário Reformado segue
        por estação, como está.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={abrir} className={botaoClass}>
          <span>Abrir os ofícios do anual</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <ComoFuncionaAnual />
      </div>
    </section>
  );
};

/**
 * Ofícios, aba Diários & Família, marca 2a: cartão do anual como
 * primeiro bloco da aba, antes do título Ofícios Diários e da grade,
 * com os botões de manhã e noite.
 */
export const LecionarioAnualCartaoOficios: React.FC<{
  onAbrirTurno: (turno: TurnoOficioAnual) => void;
}> = ({ onAbrirTurno }) => (
  <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F9F6EE]/75 dark:bg-[#142030] p-5 sm:p-6">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
          Lecionário Reformado Anual · Bíblia toda em um ano
        </div>
        <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] mt-1">
          Ofícios do Lecionário Reformado Anual
        </h3>
        <p className="text-sm text-stone-600 dark:text-[#BDB3A1] mt-1 leading-relaxed">
          Ofício de hoje, manhã e noite, para ler os 66 livros em um ano seguindo o ano cristão.
          Cada semana tem um tema doutrinário, cada dia um eixo ligando Antigo e Novo Testamento e
          um trecho das confissões. Indicado para quem nunca leu a Bíblia toda e quer mais
          consistência.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onAbrirTurno('manha')}
          className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2"
        >
          <span>Manhã</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button type="button" onClick={() => onAbrirTurno('noite')} className={botaoSecundarioClass}>
          <span>Noite</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
    <div className="mt-4">
      <ComoFuncionaAnual comDesdobramentos />
    </div>
  </div>
);

/**
 * Calendário Litúrgico Interativo: botão de expandir no fim da tela,
 * fechado por padrão, terminando com botão para os ofícios do anual
 * (marca 3a do Tiago).
 */
export const LecionarioAnualDiferencaExpansivel: React.FC = () => {
  const abrir = useAbrirOficiosAnual();
  const [aberto, setAberto] = useState(false);
  return (
    <section
      aria-label="Qual a diferença entre os dois lecionários?"
      className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        className="w-full min-h-[52px] px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-stone-200/35 dark:hover:bg-[#1B2B40]/40 transition-colors"
      >
        <span className={tituloClass}>Qual a diferença entre os dois lecionários?</span>
        <ChevronDown
          className={`w-5 h-5 shrink-0 text-stone-500 dark:text-[#BDB3A1] transition-transform ${
            aberto ? 'rotate-180' : ''
          }`}
        />
      </button>
      {aberto && (
        <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-3 border-t border-stone-200/65 dark:border-slate-800/75 pt-4">
          <p className={textoClass}>
            Os dois lecionários caminham pelo mesmo ano cristão, do Advento a Cristo Rei, mas
            servem a propósitos diferentes.
          </p>
          <p className={textoClass}>
            O Lecionário Reformado traz as leituras de cada estação, com coletas, catecismos e
            trechos das confissões. Ele acompanha o culto da igreja e a vida de oração de cada
            tempo do ano.
          </p>
          <p className={textoClass}>
            O Lecionário Reformado Anual usa esse mesmo ano para ler a Bíblia toda. De manhã, salmo,
            Antigo Testamento e um trecho do Evangelho. À noite, Novo Testamento, sabedoria e
            salmo. O Antigo e o Novo de cada dia se ligam por um tema comum, o eixo do dia, porque a
            fé reformada lê os dois Testamentos como uma só história de promessa e cumprimento em
            Cristo.
          </p>
          <p className={textoClass}>
            Cada semana tem um tema doutrinário da estação. Os sete dias desdobram esse tema:
            domingo, promessa; segunda, cumprimento; terça, contraste; quarta, exemplo, com
            pergunta de catecismo; quinta, ensino; sexta, prática; sábado, descanso. E todo dia um
            trecho curto das confissões acompanha a leitura, para a doutrina não ficar só na cabeça:
            ela é confessada, orada e vivida.
          </p>
          <p className={textoClass}>
            Se você nunca leu a Bíblia toda e quer mais consistência, comece pelo anual. Se quer
            acompanhar as leituras da estação com a igreja, fique com o Lecionário Reformado. Os
            dois podem andar juntos, sem pressa.
          </p>
          <button type="button" onClick={abrir} className={botaoClass}>
            <span>Abrir os ofícios do anual</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};

/** Sobre o Aplicativo: seção depois da apresentação do material. */
export const LecionarioAnualSobre: React.FC = () => (
  <section aria-label="Dois lecionários, dois caminhos" className={cartaoClass}>
    <h3 className={tituloClass}>Dois lecionários, dois caminhos</h3>
    <p className={textoClass}>
      O aplicativo tem dois lecionários, e os dois nascem do mesmo ano cristão.
    </p>
    <p className={textoClass}>
      O Lecionário Reformado segue as estações com as leituras de cada tempo, coletas, catecismos e
      trechos das confissões. É o caminho de quem ora com o calendário da igreja e quer a fé
      ensinada no ritmo do Advento, da Quaresma, da Páscoa e do Tempo Comum.
    </p>
    <p className={textoClass}>
      O Lecionário Reformado Anual lê a Bíblia toda em um ano, com ofício da manhã e da noite todos
      os dias. De manhã, salmo, Antigo Testamento e um trecho curto do Evangelho. À noite, Novo
      Testamento, uma leitura curta de sabedoria e salmo de novo. O Antigo e o Novo de cada dia
      conversam por um eixo temático, cada semana tem um tema doutrinário da estação e os sete dias
      desdobram esse tema em promessa, cumprimento, contraste, exemplo, ensino, prática e descanso.
    </p>
    <p className={textoClass}>
      Ele reforça a doutrina reformada de um jeito simples: a Escritura é lida inteira, também o
      Antigo Testamento, que é o que menos se lê; os dois Testamentos são lidos juntos, promessa e
      cumprimento em Cristo; e todo dia um trecho curto das confissões acompanha a leitura, com as
      16 confissões da Harmonia entrando ao longo do ano, nenhuma de fora. A confissão não fica
      acima da Bíblia. Ela ajuda a ler a Bíblia com a fé que a igreja confessou ao longo dos
      séculos, e a doutrina termina em oração, intercessão e dedicação, manhã e noite.
    </p>
    <p className={textoClass}>
      O anual é indicado para quem nunca leu a Bíblia toda e quer mais consistência. Nenhum dos dois
      substitui o outro. Escolha o que serve ao seu momento, ou use os dois em tempos diferentes do
      ano.
    </p>
  </section>
);

/** Entendendo o Calendário Litúrgico: última seção do guia. */
export const LecionarioAnualEntendendo: React.FC = () => (
  <section aria-label="E o Lecionário Reformado Anual?" className={cartaoClass}>
    <h2 className={tituloClass}>E o Lecionário Reformado Anual?</h2>
    <p className={textoClass}>
      O calendário litúrgico santifica o tempo contando, ano após ano, a história da redenção, do
      Advento a Cristo Rei. Os dois lecionários do aplicativo nascem desse mesmo calendário, e cada
      um guarda uma parte dele.
    </p>
    <p className={textoClass}>
      No Lecionário Reformado, as leituras de cada estação ensinam a fé no ritmo do ano da igreja.
      No Lecionário Reformado Anual, esse mesmo ano vira o caminho para ler a Bíblia toda: as
      estações guardam os temas, as semanas guardam as doutrinas e os dias, manhã e noite, guardam a
      leitura inteira da Escritura.
    </p>
    <p className={textoClass}>
      A semana do anual tem um ritmo próprio de ensino. Domingo, a promessa de Deus. Segunda, o
      cumprimento em Cristo. Terça, o contraste com o pecado e com o mundo. Quarta, o exemplo na
      vida real, com uma pergunta de catecismo para guardar na memória. Quinta, o ensino da
      doutrina. Sexta, a prática. Sábado, o descanso e o exame diante de Deus. Assim a pessoa não
      só avança capítulos. Ela aprende a ler a Bíblia como a fé reformada lê: promessa e
      cumprimento, lei e evangelho, doutrina confessada e vida transformada pela graça.
    </p>
    <p className={textoClass}>
      Todo dia, um trecho curto das confissões acompanha a leitura, e o Antigo e o Novo Testamento
      se ligam pelo eixo do dia. É a doutrina reformada reforçada no uso diário, sem pressa e sem
      atalho: Bíblia toda, ano cristão, confissão e oração andando juntos. Para quem nunca leu a
      Bíblia toda e quer mais consistência, é um bom lugar para começar.
    </p>
  </section>
);
