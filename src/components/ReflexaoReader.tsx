import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Info, Layers, X } from 'lucide-react';
import { ReflexaoDiaria } from '../data/reflexoesDiarias';
import { FontSizeOption, useAppState } from '../context/AppStateContext';
import { buildExportFilename } from '../lib/exportText';
import { formatIsoDate } from '../lib/liturgicalCalendar';
import { buildReflexaoPlainText } from '../lib/plainText';
import { marcarHabitoDaReflexaoScroll } from '../lib/produtividadeSync';
import { buildReflexaoScrollCards } from '../lib/scrollMode';
import { ExportTextActions } from './ExportTextActions';
import { getProseTextClass } from './LiturgicalMark';
import { ScrollReader } from './ScrollReader';
import { LiturgicalSymbolIcon } from './LiturgicalSymbols';

// Fase 14 — tela dedicada da Reflexão do dia (O Ciclo Diário /
// The Daily Round, adaptadas), aberta pelo botão "Ler reflexão de
// hoje" na tela inicial, no mesmo padrão dos ofícios: tela própria,
// com volta para a tela inicial, texto completo e opção de copiar a
// reflexão. O botão "Sobre as reflexões" fica acima da reflexão, com
// o texto fixo definido pelo autor.

const SOBRE_AS_REFLEXOES =
  'As reflexões diárias deste aplicativo são baseadas no livro inglês do século XIX "The Daily Round: Meditation, Prayer and Praise Adapted to the Course of the Christian Year" (publicado por volta de 1880–1885, de domínio público). A obra é de origem anglicana e foi publicada anonimamente no contexto da piedade da Igreja da Inglaterra da época. Elas foram levemente adaptadas para melhorar harmonia com a doutrina Reformada.';

interface ReflexaoReaderProps {
  reflexao: ReflexaoDiaria;
  fontSize: FontSizeOption;
  date: Date;
  onBack: () => void;
}

export const ReflexaoReader: React.FC<ReflexaoReaderProps> = ({
  reflexao,
  fontSize,
  date,
  onBack,
}) => {
  const [sobreOpen, setSobreOpen] = useState(false);
  // Fase 20 — modo Scroll da reflexão (leitura por deslize).
  const [scrollOpen, setScrollOpen] = useState(false);
  const { setActiveTab } = useAppState();
  const proseClass = getProseTextClass(fontSize);

  const scrollCards = useMemo(() => buildReflexaoScrollCards(reflexao, fontSize), [reflexao, fontSize]);

  // Fase 20 — ao concluir a reflexão no Scroll, marca o hábito de
  // reflexão/leitura na Produtividade, se ele existir.
  const handleScrollComplete = (): string | null => {
    const habitLabel = marcarHabitoDaReflexaoScroll();
    return habitLabel
      ? `Reflexão concluída. Hábito marcado na Produtividade: ${habitLabel}.`
      : null;
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const plainText = useMemo(() => buildReflexaoPlainText(reflexao), [reflexao]);
  const filename = useMemo(() => buildExportFilename('reflexao', date), [date]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm font-bold text-stone-700 dark:text-[#D8D0C0] hover:bg-stone-200/60 dark:hover:bg-[#1B2B40] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar</span>
        </button>
        <button
          type="button"
          onClick={() => setSobreOpen(true)}
          className="min-h-[36px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-[#BDB3A1] hover:bg-stone-100 dark:hover:bg-[#1B2B40] transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
          <span>Sobre as reflexões</span>
        </button>
      </div>

      <section
        aria-label="Reflexão do dia"
        className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#142030] p-5 sm:p-6 space-y-3 odr-sombra-suave odr-entrada"
      >
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold">
          <span className="text-[#9A7B14] dark:text-[#C9A227]">
            <LiturgicalSymbolIcon symbol="sarca-ardente" className="w-5 h-5" />
          </span>
          <span>Reflexão do dia</span>
        </span>

        <div className="odr-filete-dourado" aria-hidden="true" />

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
          {reflexao.titulo}
        </h2>

        <blockquote className="border-l-2 border-amber-700/60 dark:border-amber-500/50 pl-3.5 py-0.5">
          <p className={`font-serif italic text-stone-800 dark:text-[#D8D0C0] leading-relaxed ${proseClass}`}>
            {reflexao.verso}
          </p>
          {reflexao.referencia && (
            <cite className="block mt-1 text-xs font-bold not-italic text-stone-500 dark:text-[#BDB3A1]">
              {reflexao.referencia}
            </cite>
          )}
        </blockquote>

        {/* Fase 22 — botão do modo Scroll no topo, logo depois do
            título e do versículo, para a pessoa não precisar rolar
            até o fim da reflexão. */}
        <button
          type="button"
          onClick={() => setScrollOpen(true)}
          className="w-full min-h-[56px] rounded-2xl bg-[#0F2A44] hover:bg-[#143354] dark:bg-[#143354] dark:hover:bg-[#1A4066] text-[#F7F3EB] px-5 py-3.5 flex items-center gap-3.5 text-left transition-colors odr-sombra-suave odr-toque"
        >
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 ring-1 ring-[#C9A227]/60 shrink-0">
            <Layers className="w-6 h-6" />
          </span>
          <span className="min-w-0">
            <span className="block text-base sm:text-lg font-bold leading-snug">
              Ativar modo Scroll
            </span>
            <span className="block text-xs sm:text-sm text-[#F7F3EB]/80 leading-snug">
              Leia a reflexão por partes, deslizando até o Amém.
            </span>
          </span>
        </button>

        <div className={`space-y-3.5 text-stone-700 dark:text-[#D8D0C0] leading-relaxed ${proseClass}`}>
          <p className="odr-dropcap">{reflexao.exposicao}</p>
          <p>{reflexao.aplicacao}</p>
          <div>
            <h3 className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold mb-1.5">
              Oração
            </h3>
            <p className="font-serif italic">{reflexao.oracao}</p>
          </div>
          {reflexao.hino && (
            <div>
              <h3 className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-[#BDB3A1] font-bold mb-1.5">
                Hino
              </h3>
              <p className="font-serif italic whitespace-pre-line">{reflexao.hino}</p>
            </div>
          )}
        </div>

        <div className="odr-filete-dourado" aria-hidden="true" />

        <ExportTextActions
          text={plainText}
          filename={filename}
          title={`Reflexão do dia — ${reflexao.titulo}`}
          copyLabel="Copiar reflexão"
        />
      </section>

      {/* Fase 20 — modo Scroll em tela cheia */}
      {scrollOpen && (
        <ScrollReader
          title={reflexao.titulo}
          subtitle="Reflexão do dia"
          cards={scrollCards}
          storageKey={`reflexao:${formatIsoDate(date)}`}
          onExit={() => setScrollOpen(false)}
          onGoHome={() => {
            setScrollOpen(false);
            onBack();
            setActiveTab('hoje');
          }}
          secondaryAction={{
            label: 'Voltar à reflexão',
            onClick: () => setScrollOpen(false),
          }}
          onComplete={handleScrollComplete}
        />
      )}

      {sobreOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Sobre as reflexões"
          onClick={() => setSobreOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#F6F1E6] dark:bg-[#142030] border border-stone-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[86vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-stone-200/80 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <BookOpen className="w-4 h-4 text-stone-600 dark:text-[#D8D0C0] shrink-0" />
                <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-[#F4EFE4] leading-snug">
                  Sobre as reflexões
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSobreOpen(false)}
                aria-label="Fechar"
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-[#1B2B40]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-4 sm:p-6 text-sm sm:text-base text-stone-700 dark:text-[#D8D0C0] leading-relaxed">
              <p>{SOBRE_AS_REFLEXOES}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
