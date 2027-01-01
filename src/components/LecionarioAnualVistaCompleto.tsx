import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import {
  DIAS_LECIONARIO_ANUAL,
  SEMANAS_LECIONARIO_ANUAL,
  DiaLecionarioAnual,
  SemanaLecionarioAnual,
} from '../data/lecionarioAnual';
import { encontrarTrechoConfessional, getDiaAnoRealAnual } from '../lib/oficioAnual';
import { pedirAbrirHarmonia } from './EstacaoDoutrinaCard';
import { ComoFuncionaAnual, useAbrirTurnoAnual } from './LecionarioAnualInfo';

// Melhoria do Lecionário Reformado Anual, PR 2 (navegação), marca
// 4a: vista do anual dentro do Lecionário Reformado Completo, na
// mesma tela do seletor. Semana atual em destaque, lista das 52
// semanas agrupadas por estação e subestação com a semana atual
// marcada e detalhe ao tocar, também na mesma tela. Só referências
// dos dados existentes: nenhum texto confessional, hino, link ou
// dado muda, e nenhum link externo novo entra.

const cartaoClass =
  'rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3';
const rotuloClass =
  'text-[11px] uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold';
const textoClass = 'text-sm text-stone-600 dark:text-[#BDB3A1] leading-relaxed';
const botaoClass =
  'min-h-[44px] px-4 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2';
const botaoSecundarioClass =
  'min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#0D1520]/60 text-sm font-bold text-stone-900 dark:text-[#F4EFE4] inline-flex items-center gap-2';

const diasDaSemana = (semana: number): DiaLecionarioAnual[] =>
  DIAS_LECIONARIO_ANUAL.filter((d) => d.semana === semana);

const referencias = (dia: DiaLecionarioAnual, turno: 'manha' | 'noite'): string =>
  dia[turno].map((porcao) => porcao.referencia).join(' · ');

/** Sete dias da semana com desdobramento e eixo; hoje marcado. */
const DiasResumidos: React.FC<{
  semana: SemanaLecionarioAnual;
  diasDeHoje: Set<number>;
}> = ({ semana, diasDeHoje }) => (
  <ul className="space-y-2">
    {diasDaSemana(semana.semana).map((dia) => (
      <li key={dia.dia} className="text-sm leading-relaxed">
        <span className="font-bold text-stone-900 dark:text-[#F4EFE4]">
          {dia.diaSemana}, {dia.desdobramento}
          {diasDeHoje.has(dia.dia) && ' · Hoje'}
          {': '}
        </span>
        <span className="text-stone-600 dark:text-[#BDB3A1]">{dia.eixo}</span>
      </li>
    ))}
  </ul>
);

export const LecionarioAnualVistaCompleto: React.FC = () => {
  const { setMaisSection } = useAppState();
  const abrirTurno = useAbrirTurnoAnual();

  // Semana atual e dias-modelo de hoje, pelo mesmo caminho do leitor
  // do ofício anual. Em dia agrupado ou flutuante pode haver mais de
  // um dia-modelo hoje; todos ficam marcados.
  const hoje = useMemo(() => getDiaAnoRealAnual(new Date()), []);
  const diasDeHoje = useMemo(() => new Set(hoje.diaAnoReal.diasModelo), [hoje]);
  const semanaAtual = useMemo(() => {
    const primeiroDia = DIAS_LECIONARIO_ANUAL.find((d) => diasDeHoje.has(d.dia));
    return (
      SEMANAS_LECIONARIO_ANUAL.find((s) => s.semana === primeiroDia?.semana) ??
      SEMANAS_LECIONARIO_ANUAL[0]
    );
  }, [diasDeHoje]);

  // Semana aberta no detalhe. A vista fica montada quando a pessoa
  // troca para a opção por estação, então voltar ao anual mostra a
  // mesma semana aberta, sem perder o lugar.
  const [semanaAberta, setSemanaAberta] = useState<number>(semanaAtual.semana);
  const detalhe =
    SEMANAS_LECIONARIO_ANUAL.find((s) => s.semana === semanaAberta) ?? semanaAtual;

  // As 52 semanas agrupadas por estação e subestação, na ordem do ano.
  const grupos = useMemo(() => {
    const saida: { estacao: string; semanas: SemanaLecionarioAnual[] }[] = [];
    for (const semana of SEMANAS_LECIONARIO_ANUAL) {
      const ultimo = saida[saida.length - 1];
      if (ultimo && ultimo.estacao === semana.estacao) ultimo.semanas.push(semana);
      else saida.push({ estacao: semana.estacao, semanas: [semana] });
    }
    return saida;
  }, []);

  const abrirSemana = (semana: number) => {
    setSemanaAberta(semana);
    const detalheEl = document.getElementById('lecionario-anual-detalhe');
    if (detalheEl && window.innerWidth < 1024) {
      detalheEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const verNaHarmonia = (dia: DiaLecionarioAnual) => {
    const trecho = encontrarTrechoConfessional(dia);
    if (trecho.harmoniaEntryId) pedirAbrirHarmonia(trecho.harmoniaEntryId);
    setMaisSection('harmonia-confissoes');
  };

  return (
    <div className="space-y-6">
      {/* Semana atual em destaque, com os botões de hoje. */}
      <section
        aria-label={`Semana atual do Lecionário Reformado Anual: semana ${semanaAtual.semana}, ${semanaAtual.estacao}`}
        className="rounded-2xl border border-[#C9A227]/50 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3 odr-sombra-suave"
      >
        <div className={rotuloClass}>
          Semana atual · Semana {semanaAtual.semana} · {semanaAtual.estacao}
        </div>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
          {semanaAtual.temaDoutrinario}
        </h2>
        <DiasResumidos semana={semanaAtual} diasDeHoje={diasDeHoje} />
        <div className="flex flex-wrap gap-2 pt-1">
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
          <ComoFuncionaAnual comDesdobramentos rotulo="Como funciona o anual" />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lista das 52 semanas por estação e subestação. */}
        <div className="lg:col-span-5 space-y-4 max-h-[65vh] overflow-y-auto pr-1">
          {grupos.map((grupo) => (
            <div key={grupo.estacao} className="space-y-2">
              <h3 className={rotuloClass}>{grupo.estacao}</h3>
              {grupo.semanas.map((semana) => {
                const selecionada = semana.semana === semanaAberta;
                const atual = semana.semana === semanaAtual.semana;
                return (
                  <button
                    key={semana.semana}
                    type="button"
                    onClick={() => abrirSemana(semana.semana)}
                    aria-current={selecionada ? 'true' : undefined}
                    className={`w-full p-4 rounded-xl border text-left transition-colors ${
                      selecionada
                        ? 'border-stone-900 dark:border-stone-100 bg-white dark:bg-[#162131]'
                        : 'border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] hover:border-stone-400'
                    }`}
                  >
                    <div className={rotuloClass}>
                      Semana {semana.semana}
                      {atual && ' · Semana atual'}
                    </div>
                    <div className="font-serif text-base font-bold text-stone-950 dark:text-[#F4EFE4] mt-0.5 leading-snug">
                      {semana.temaDoutrinario}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Detalhe da semana aberta, na mesma tela. */}
        <section
          id="lecionario-anual-detalhe"
          aria-label={`Semana ${detalhe.semana} do Lecionário Reformado Anual: ${detalhe.estacao}`}
          className={`${cartaoClass} lg:col-span-7 scroll-mt-20`}
        >
          <div className={rotuloClass}>
            Semana {detalhe.semana} · {detalhe.estacao}
            {detalhe.semana === semanaAtual.semana && ' · Semana atual'}
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
            {detalhe.temaDoutrinario}
          </h3>
          <div className="space-y-4">
            {diasDaSemana(detalhe.semana).map((dia) => {
              const ehHoje = diasDeHoje.has(dia.dia);
              return (
                <div
                  key={dia.dia}
                  className="rounded-xl border border-stone-200/75 dark:border-slate-800/80 bg-[#F9F6EE]/70 dark:bg-[#0D1520]/45 p-4 space-y-1.5"
                >
                  <h4 className="text-sm font-bold text-stone-950 dark:text-[#F4EFE4]">
                    {dia.diaSemana}, {dia.desdobramento}
                    {ehHoje && ' · Hoje'}
                  </h4>
                  <p className={textoClass}>
                    <strong className="font-bold text-stone-800 dark:text-[#D8D0C0]">
                      Eixo do dia:{' '}
                    </strong>
                    {dia.eixo}
                  </p>
                  <p className={textoClass}>
                    <strong className="font-bold text-stone-800 dark:text-[#D8D0C0]">
                      Manhã:{' '}
                    </strong>
                    {referencias(dia, 'manha')}
                  </p>
                  <p className={textoClass}>
                    <strong className="font-bold text-stone-800 dark:text-[#D8D0C0]">
                      Noite:{' '}
                    </strong>
                    {referencias(dia, 'noite')}
                  </p>
                  <p className={textoClass}>
                    <strong className="font-bold text-stone-800 dark:text-[#D8D0C0]">
                      Trecho confessional:{' '}
                    </strong>
                    {dia.trechoConfessional.referencia}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => verNaHarmonia(dia)}
                      className={botaoSecundarioClass}
                    >
                      <span>Ver na Harmonia</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    {ehHoje && (
                      <>
                        <button
                          type="button"
                          onClick={() => abrirTurno('manha')}
                          className={botaoClass}
                        >
                          <span>Abrir o ofício da manhã de hoje</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => abrirTurno('noite')}
                          className={botaoSecundarioClass}
                        >
                          <span>Abrir o ofício da noite de hoje</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
