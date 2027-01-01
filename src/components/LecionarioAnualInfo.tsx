import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { abrirOficiosTab } from '../pages/OficiosPage';

// Fase 4 do Lecionário Reformado Anual — textos de explicação da
// diferença entre os dois lecionários, aprovados pelo Tiago em
// fase4-textos-e-navegacao.md e usados exatamente como aprovados.
// Cada lugar tem o seu texto, sem repetir o mesmo em todos.

const cartaoClass =
  'rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3';
const tituloClass =
  'font-serif text-lg sm:text-xl font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug';
const textoClass = 'text-sm text-stone-600 dark:text-[#BDB3A1] leading-relaxed';
const botaoClass =
  'min-h-[44px] px-4 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2';

/** Leva à aba Ofícios, Diários & Família, no cartão do anual. */
const useAbrirOficiosAnual = () => {
  const { setActiveTab } = useAppState();
  return () => {
    abrirOficiosTab('diarios');
    setActiveTab('oficios');
  };
};

/** Tela inicial: cartão curto depois do painel das leituras do dia. */
export const LecionarioAnualCartaoInicial: React.FC = () => {
  const abrir = useAbrirOficiosAnual();
  return (
    <section aria-label="Lecionário Reformado Anual" className={cartaoClass}>
      <h2 className={tituloClass}>Lecionário Reformado Anual</h2>
      <p className={textoClass}>
        Um caminho para ler a Bíblia toda em um ano, manhã e noite, seguindo o ano cristão. É
        indicado para quem nunca leu a Bíblia toda e quer mais consistência. O Lecionário
        Reformado continua como está, com as leituras de cada estação.
      </p>
      <button type="button" onClick={abrir} className={botaoClass}>
        <span>Abrir os ofícios do anual</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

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
            O Lecionário Reformado Anual foi feito para ler a Bíblia toda em um ano. Cada dia tem
            ofício da manhã e da noite, com Antigo e Novo Testamento combinando, um trecho do
            Evangelho, salmo de manhã e à noite e uma leitura curta de sabedoria. Cada semana tem
            um tema doutrinário e cada dia um trecho das confissões reformadas.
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
      O aplicativo tem dois lecionários. O Lecionário Reformado segue o ano litúrgico com as
      leituras de cada estação, as coletas e os trechos das confissões. É o caminho de quem ora
      com o calendário da igreja.
    </p>
    <p className={textoClass}>
      O Lecionário Reformado Anual lê a Bíblia toda em um ano, com ofício da manhã e da noite todos
      os dias, tema doutrinário por semana e um trecho das confissões em cada dia. Ele é indicado
      para quem nunca leu a Bíblia toda e quer mais consistência na leitura.
    </p>
    <p className={textoClass}>
      Nenhum dos dois substitui o outro. Escolha o que serve ao seu momento, ou use os dois em
      tempos diferentes do ano.
    </p>
  </section>
);

/** Lecionário Reformado Completo: cartão abaixo do cabeçalho. */
export const LecionarioAnualCartaoCompleto: React.FC = () => {
  const abrir = useAbrirOficiosAnual();
  return (
    <section aria-label="Quer ler a Bíblia toda em um ano?" className={cartaoClass}>
      <h2 className={tituloClass}>Quer ler a Bíblia toda em um ano?</h2>
      <p className={textoClass}>
        Este lecionário traz as leituras de cada estação. Se o seu desejo é passar pela Bíblia
        inteira em um ano, com ofício da manhã e da noite e um trecho das confissões por dia,
        conheça o Lecionário Reformado Anual. Ele é indicado para quem nunca leu a Bíblia toda e
        quer mais consistência.
      </p>
      <button type="button" onClick={abrir} className={botaoClass}>
        <span>Ver os ofícios do Lecionário Reformado Anual</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

/** Entendendo o Calendário Litúrgico: última seção do guia. */
export const LecionarioAnualEntendendo: React.FC = () => (
  <section aria-label="E o Lecionário Reformado Anual?" className={cartaoClass}>
    <h2 className={tituloClass}>E o Lecionário Reformado Anual?</h2>
    <p className={textoClass}>
      O calendário litúrgico santifica o tempo contando, ano após ano, a história da redenção, do
      Advento a Cristo Rei. Os dois lecionários do aplicativo nascem desse mesmo calendário.
    </p>
    <p className={textoClass}>
      No Lecionário Reformado, as leituras de cada estação ensinam a fé no ritmo do ano da igreja.
      No Lecionário Reformado Anual, esse mesmo ano vira o caminho para ler a Bíblia toda: as
      estações guardam os temas, as semanas guardam as doutrinas e os dias, manhã e noite, guardam
      a leitura inteira da Escritura, com um trecho das confissões acompanhando cada dia.
    </p>
    <p className={textoClass}>
      Assim o tempo continua sendo do Senhor, e a Bíblia toda passa diante dos olhos no curso de um
      ano. Para quem nunca leu a Bíblia toda e quer mais consistência, é um bom lugar para começar.
    </p>
  </section>
);
