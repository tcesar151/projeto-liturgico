import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ChevronUp, ExternalLink, Flame, Home, Music, X } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { ScrollCard } from '../lib/scrollMode';
import { resolveSungPsalmsFromReferenceText } from '../lib/sungPsalmLinks';
import { getProseTextClass, LiturgicalText } from './LiturgicalMark';

// Fase 20 — modo Scroll: leitura em tela cheia, um trecho por cartão,
// avançando só por deslize (para cima avança, para baixo volta), com
// vibração leve a cada deslize e barra lateral discreta de progresso,
// no espírito do BibleScroll. No último deslize, a chama se acende com
// brilho suave e "Amém" em letra grande. A posição é guardada no
// aparelho por dia: sair no meio e voltar continua do cartão onde
// parou. Sem narração aqui — a narração continua no modo normal.

interface ScrollReaderProps {
  title: string;
  subtitle?: string;
  cards: ScrollCard[];
  /** Chave de posição guardada (por ofício/reflexão e por dia). */
  storageKey: string;
  onExit: () => void;
  /** "Voltar ao início" da tela de conclusão. */
  onGoHome: () => void;
  /** Segundo botão da conclusão (ex.: abrir a reflexão do dia). */
  secondaryAction?: { label: string; onClick: () => void };
  /** Chamado uma vez ao chegar à conclusão; devolve uma nota curta
   * para mostrar sob o "Amém" (ex.: hábito marcado), ou null. */
  onComplete?: () => string | null;
}

const SWIPE_THRESHOLD = 48;

function loadSavedIndex(storageKey: string, total: number): number {
  try {
    const raw = localStorage.getItem(`odr_scroll_${storageKey}`);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { index?: number };
    const idx = typeof parsed.index === 'number' ? parsed.index : 0;
    return Math.min(Math.max(idx, 0), total);
  } catch {
    return 0;
  }
}

function saveIndex(storageKey: string, index: number): void {
  try {
    localStorage.setItem(
      `odr_scroll_${storageKey}`,
      JSON.stringify({ index, savedAt: Date.now() }),
    );
  } catch {
    // ignore
  }
}

/**
 * Limpeza das posições antigas do Scroll (renovação PR3): cada dia
 * cria uma chave odr_scroll_* nova e nenhuma era apagada. Mantém só
 * os últimos 7 dias. A idade vem do savedAt guardado junto da posição
 * ou, nas chaves antigas sem savedAt, da data ISO que já faz parte da
 * chave (oficio:<id>:2026-12-22, reflexao:2026-12-22). Chave sem data
 * nenhuma e que não é a atual também sai. A chave atual nunca sai.
 */
const SCROLL_RETENCAO_MS = 7 * 24 * 60 * 60 * 1000;

function limparPosicoesAntigasDoScroll(storageKeyAtual: string): void {
  try {
    const limite = Date.now() - SCROLL_RETENCAO_MS;
    const atual = `odr_scroll_${storageKeyAtual}`;
    const apagar: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const chave = localStorage.key(i);
      if (!chave || !chave.startsWith('odr_scroll_') || chave === atual) continue;
      let quando: number | null = null;
      try {
        const parsed = JSON.parse(localStorage.getItem(chave) ?? '') as {
          savedAt?: number;
        };
        if (typeof parsed.savedAt === 'number') quando = parsed.savedAt;
      } catch {
        // Valor ilegível: tenta a data da chave abaixo.
      }
      if (quando === null) {
        const dataNaChave = chave.match(/(\d{4})-(\d{2})-(\d{2})/);
        if (dataNaChave) {
          quando = new Date(
            Number(dataNaChave[1]),
            Number(dataNaChave[2]) - 1,
            Number(dataNaChave[3]),
          ).getTime();
        }
      }
      if (quando === null || quando < limite) apagar.push(chave);
    }
    for (const chave of apagar) localStorage.removeItem(chave);
  } catch {
    // localStorage indisponível: a leitura segue sem limpeza.
  }
}

function vibrateLight(): void {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(12);
    }
  } catch {
    // Aparelho sem vibração: segue sem vibrar.
  }
}

const SungPsalmButton: React.FC<{ referenceText: string }> = ({ referenceText }) => {
  const sungItems = useMemo(
    () => resolveSungPsalmsFromReferenceText(referenceText),
    [referenceText]
  );
  if (sungItems.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {sungItems.map(({ psalm }) => (
        <a
          key={psalm.id}
          href={psalm.url}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 inline-flex items-center gap-2"
        >
          <Music className="w-4 h-4 shrink-0" />
          <span>
            Ouvir salmo cantado: Sl {psalm.psalm}
            {psalm.stanza ? `.${psalm.stanza}` : ''}
          </span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
        </a>
      ))}
    </div>
  );
};

export const ScrollReader: React.FC<ScrollReaderProps> = ({
  title,
  subtitle,
  cards,
  storageKey,
  onExit,
  onGoHome,
  secondaryAction,
  onComplete,
}) => {
  const { fontSize, fontWeight } = useAppState();
  const total = cards.length;
  const [index, setIndex] = useState<number>(() => loadSavedIndex(storageKey, total));
  const [direction, setDirection] = useState<1 | -1>(1);
  const [completionNote, setCompletionNote] = useState<string | null>(null);
  const completedRef = useRef(false);
  const touchStartY = useRef<number | null>(null);
  const touchStartScrollTop = useRef(0);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const [hasMoreBelow, setHasMoreBelow] = useState(false);

  const isCompletion = index >= total;
  const card = isCompletion ? null : cards[index];
  const proseClass = getProseTextClass(fontSize, true);

  // Trava a rolagem da página enquanto o Scroll está aberto.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    saveIndex(storageKey, index);
  }, [storageKey, index]);

  // Uma vez por abertura: apaga posições de mais de 7 dias.
  useEffect(() => {
    limparPosicoesAntigasDoScroll(storageKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ao chegar à conclusão pela primeira vez nesta abertura, dispara o
  // gatilho (marcar leitura/hábito). Voltar e avançar de novo não
  // dispara outra vez.
  useEffect(() => {
    if (isCompletion && !completedRef.current) {
      completedRef.current = true;
      if (onComplete) {
        const note = onComplete();
        if (note) setCompletionNote(note);
      }
    }
  }, [isCompletion, onComplete]);

  const goNext = () => {
    if (index >= total) return;
    setDirection(1);
    setIndex((i) => Math.min(i + 1, total));
    vibrateLight();
  };

  const goPrev = () => {
    if (index <= 0) return;
    setDirection(-1);
    setIndex((i) => Math.max(i - 1, 0));
    vibrateLight();
  };

  // Indicador discreto de que o cartão ainda tem texto abaixo da
  // dobra: aparece só quando o texto rola e não chegou ao fim.
  const updateHasMoreBelow = () => {
    const area = scrollAreaRef.current;
    if (!area) {
      setHasMoreBelow(false);
      return;
    }
    setHasMoreBelow(area.scrollTop + area.clientHeight < area.scrollHeight - 4);
  };

  useEffect(() => {
    const raf = requestAnimationFrame(updateHasMoreBelow);
    window.addEventListener('resize', updateHasMoreBelow);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateHasMoreBelow);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, fontSize, fontWeight]);

  // Avanço só por deslize: se o gesto rolou o texto do cartão, ele
  // foi uma rolagem, não uma troca de cartão. Só troca de cartão
  // quando o texto já está no fim (avançando) ou no topo (voltando)
  // e o gesto não rolou nada.
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0]?.clientY ?? null;
    touchStartScrollTop.current = scrollAreaRef.current?.scrollTop ?? 0;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startY = touchStartY.current;
    touchStartY.current = null;
    if (startY === null) return;
    const endY = e.changedTouches[0]?.clientY;
    if (endY === undefined) return;
    const delta = startY - endY; // positivo = deslizou para cima
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;

    const area = scrollAreaRef.current;
    if (area && Math.abs(area.scrollTop - touchStartScrollTop.current) > 4) return;
    if (delta > 0) {
      if (area && area.scrollTop + area.clientHeight < area.scrollHeight - 4) return;
      goNext();
    } else {
      if (area && area.scrollTop > 4) return;
      goPrev();
    }
  };

  // Setas do teclado como apoio de acessibilidade (o toque nunca
  // avança): primeiro rolam o texto do cartão, só trocam de cartão
  // quando o texto chega ao fim ou ao topo.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const area = scrollAreaRef.current;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (area && area.scrollTop + area.clientHeight < area.scrollHeight - 4) {
          area.scrollBy({ top: area.clientHeight * 0.8, behavior: 'smooth' });
        } else {
          goNext();
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (area && area.scrollTop > 4) {
          area.scrollBy({ top: -area.clientHeight * 0.8, behavior: 'smooth' });
        } else {
          goPrev();
        }
      } else if (e.key === 'Escape') onExit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, total]);

  const progress = total === 0 ? 1 : Math.min((index + 1) / (total + 1), 1);

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#FAF6EE] dark:bg-[#090E16] text-stone-900 dark:text-stone-100 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`Modo Scroll — ${title}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Barra lateral discreta de progresso, como no BibleScroll */}
      <div
        className="absolute left-2.5 top-24 bottom-24 w-[3px] rounded-full bg-stone-300/50 dark:bg-slate-700/60 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="w-full rounded-full bg-amber-700 dark:bg-amber-500 transition-[height] duration-300"
          style={{ height: `${Math.round(progress * 100)}%` }}
        />
      </div>

      {/* Cabeçalho */}
      <div className="pt-safe px-5 sm:px-8 pb-2 flex items-start justify-between gap-3">
        <div className="min-w-0 pt-3">
          <div className="text-[11px] uppercase tracking-[0.14em] font-bold text-stone-500 dark:text-stone-400">
            Modo Scroll
          </div>
          <h2 className="text-lg sm:text-xl font-bold leading-snug truncate">{title}</h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 truncate">
              {subtitle}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onExit}
          aria-label="Sair do modo Scroll"
          className="mt-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Cartão atual / conclusão */}
      <div className="flex-1 min-h-0 px-8 sm:px-14 flex flex-col">
        <AnimatePresence mode="wait" custom={direction}>
          {isCompletion ? (
            <motion.div
              key="conclusao"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex-1 flex flex-col items-center justify-center text-center gap-5 py-8"
            >
              <div className="odr-chama-brilho relative flex items-center justify-center">
                <Flame className="odr-chama-acesa w-20 h-20 text-amber-600 dark:text-amber-400" />
              </div>
              <p className="text-4xl sm:text-5xl font-bold tracking-tight">Amém</p>
              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-sm leading-relaxed">
                Você concluiu esta leitura. Que a Palavra de Deus habite ricamente em você.
              </p>
              {completionNote && (
                <p className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  {completionNote}
                </p>
              )}
              <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onGoHome}
                  className="min-h-[48px] px-5 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  <span>Voltar ao início</span>
                </button>
                {secondaryAction && (
                  <button
                    type="button"
                    onClick={secondaryAction.onClick}
                    className="min-h-[48px] px-5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{secondaryAction.label}</span>
                  </button>
                )}
              </div>
              <p className="text-xs text-stone-400 dark:text-stone-500 pt-1">
                Deslize para baixo para reler o último trecho.
              </p>
            </motion.div>
          ) : (
            card && (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: direction * 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction * -24 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="flex-1 min-h-0 flex flex-col py-4"
              >
                <div className="text-center space-y-1 pb-3">
                  <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-stone-700 dark:text-stone-300">
                    {card.title}
                  </h3>
                </div>

                {/* Correção Fase 20: nada de justify-center aqui.
                    Com justify-center + overflow, o começo de um
                    texto mais alto que a tela ficava cortado e
                    inalcançável. O my-auto no bloco interno
                    centraliza quando o texto cabe e permite rolar
                    até o fim quando não cabe. */}
                <div
                  ref={scrollAreaRef}
                  onScroll={updateHasMoreBelow}
                  className="flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col"
                >
                  <div className="max-w-xl w-full mx-auto my-auto py-2">
                    {card.verses ? (
                      <div
                        className={`${proseClass} font-sans text-stone-800 dark:text-stone-200 ${
                          fontWeight === 'reforcada' ? 'odr-fonte-reforcada' : ''
                        }`}
                      >
                        <p className="leading-[1.9]">
                          {card.verses.map((v, idx) => (
                            <React.Fragment key={`${v.bookName}-${v.chapter}-${v.verse}`}>
                              {idx > 0 && ' '}
                              <sup className="font-bold tabular-nums text-[0.68em] text-stone-500 dark:text-stone-400 mr-1 select-none">
                                {v.verse}
                              </sup>
                              <span>{v.text}</span>
                            </React.Fragment>
                          ))}
                        </p>
                      </div>
                    ) : card.suplicaItem ? (
                      <div
                        className={`${proseClass} font-sans text-stone-800 dark:text-stone-200 ${
                          fontWeight === 'reforcada' ? 'odr-fonte-reforcada' : ''
                        } space-y-4`}
                      >
                        <p className="leading-relaxed">
                          <span className="font-bold tabular-nums text-stone-500 dark:text-stone-400 mr-2">
                            {card.suplicaItem.number}|
                          </span>
                          <strong className="font-bold text-stone-950 dark:text-stone-50">
                            {card.suplicaItem.commandment}
                          </strong>
                        </p>
                        <p className="leading-relaxed">{card.suplicaItem.prayer}</p>
                      </div>
                    ) : card.content ? (
                      <LiturgicalText content={card.content} fontSize={fontSize} readingMode />
                    ) : null}

                    {card.referenceText && (
                      <div className="pt-5">
                        <SungPsalmButton referenceText={card.referenceText} />
                      </div>
                    )}
                  </div>
                </div>

                {card.footer && (
                  <p className="text-center text-xs sm:text-sm font-bold text-stone-500 dark:text-stone-400 pt-3">
                    {card.footer}
                  </p>
                )}
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>

      {/* Rodapé: dica de deslize */}
      {!isCompletion && (
        <div className="pb-safe px-5 pb-4 pt-1 flex flex-col items-center gap-0.5 text-stone-400 dark:text-stone-500">
          <ChevronUp className="w-5 h-5 odr-deslize-dica" aria-hidden="true" />
          <span className="text-xs font-bold">
            {hasMoreBelow ? 'Deslize para ler o resto deste trecho' : 'Deslize para continuar'}
          </span>
        </div>
      )}
    </div>
  );
};
