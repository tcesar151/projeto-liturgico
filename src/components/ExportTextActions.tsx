import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileText,
  Share2,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import {
  downloadTextFile,
  formatCharCount,
  MAX_CLIPBOARD_CHUNK_CHARS,
  openPrintWindow,
  shareTextWithFile,
  splitTextIntoParts,
} from '../lib/exportText';

// Ações de exportação do texto completo (ofício ou Liturgia Comum) —
// Fase 4d. O botão "Copiar" mantém-se como estava (Fase 4c); ao lado
// ficam as saídas que não dependem só da área de transferência, porque
// no Android a cópia única de um texto longo é cortada (o gestor de área
// de transferência do Gboard tem um limite de stock de ~20.000 caracteres
// por item). O texto usado é sempre o texto completo já montado por
// `src/lib/plainText.ts` — este componente nunca remonta o ofício.
//
// - "Baixar (.txt)": baixa o texto completo como ficheiro .txt.
// - "Compartilhar": Web Share API com ficheiro quando suportado, senão
//   só o texto; sem Web Share, cai para o download.
// - "Copiar em partes" (só Liturgia Comum): divide o texto em partes de
//   ~15.000 caracteres (cortando em quebras de parágrafo) e copia uma
//   parte de cada vez.
// - "Copiar partes principais" (Fase 6, só ofícios): quando o chamador
//   passa `mainPartsText`, substitui o "Copiar em partes" — copia só o
//   essencial do ofício (ver `buildOfficeMainPartsPlainText`); se o
//   texto das partes principais for longo, divide-se em partes da mesma
//   forma. O tamanho do texto é mostrado junto aos botões, para se
//   perceber porque a cópia única pode falhar no Android.

const BTN_CLASS =
  'min-h-[44px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs sm:text-sm font-bold text-stone-700 dark:text-stone-300 hover:border-stone-400 disabled:opacity-50 flex items-center gap-2 whitespace-nowrap';

export const ExportTextActions: React.FC<{
  /** Texto completo a exportar (montado por `src/lib/plainText.ts`). */
  text: string;
  /** Nome do ficheiro .txt, ex.: `oficio-2026-12-09-manha.txt`. */
  filename: string;
  /** Título usado na partilha. */
  title: string;
  /** Desativa os botões enquanto o texto ainda está incompleto. */
  disabled?: boolean;
  /** Rótulo do botão de cópia única ("Copiar" ou "Copiar liturgia"). */
  copyLabel?: string;
  /** Texto das partes principais do ofício (Fase 6 — só ofícios,
   * montado por `buildOfficeMainPartsPlainText`): quando presente,
   * substitui o "Copiar em partes" por "Copiar partes principais".
   * Sem ele (Liturgia Comum), mantém-se o "Copiar em partes". */
  mainPartsText?: string | null;
}> = ({ text, filename, title, disabled = false, copyLabel = 'Copiar', mainPartsText = null }) => {
  const { copyText, showToast } = useAppState();
  const [showParts, setShowParts] = useState(false);
  const [copiedPart, setCopiedPart] = useState<number | null>(null);
  const [showMainParts, setShowMainParts] = useState(false);
  const [copiedMainPart, setCopiedMainPart] = useState<number | null>(null);

  const parts = useMemo(() => splitTextIntoParts(text), [text]);
  const mainParts = useMemo(
    () => (mainPartsText ? splitTextIntoParts(mainPartsText) : []),
    [mainPartsText]
  );

  // Novo texto (outro ofício/domingo): fechar os painéis de partes e
  // limpar o feedback de "Copiado" da parte anterior.
  useEffect(() => {
    setShowParts(false);
    setCopiedPart(null);
    setShowMainParts(false);
    setCopiedMainPart(null);
  }, [text, mainPartsText]);

  const handleDownload = () => {
    if (downloadTextFile(filename, text)) {
      showToast(`Arquivo ${filename} baixado`);
    } else {
      showToast('Não foi possível baixar o arquivo');
    }
  };

  // Fase 5 — "Salvar como PDF": abre o texto completo numa janela de
  // impressão (sem servidor); no diálogo, escolher "Salvar como PDF".
  const handleSavePdf = () => {
    if (openPrintWindow(title, text)) {
      showToast('Na janela de impressão, escolha "Salvar como PDF"');
    } else {
      showToast('O navegador bloqueou a janela — use "Baixar (.txt)"');
    }
  };

  const handleShare = async () => {
    const result = await shareTextWithFile({ title, text, filename });
    if (result === 'shared-file') showToast('Compartilhado com o arquivo .txt');
    else if (result === 'shared-text') showToast('Compartilhado como texto');
    else if (result === 'downloaded') {
      showToast('Compartilhamento indisponível — arquivo baixado');
    } else if (result === 'unsupported') {
      showToast('Não foi possível compartilhar nem baixar');
    }
    // 'cancelled': o utilizador fechou o diálogo — sem mensagem.
  };

  const handleCopyPart = async (index: number) => {
    await copyText(parts[index], `Parte ${index + 1} de ${parts.length} copiada`);
    setCopiedPart(index);
  };

  const handleCopyMainPart = async (index: number) => {
    await copyText(
      mainParts[index],
      `Parte principal ${index + 1} de ${mainParts.length} copiada`
    );
    setCopiedMainPart(index);
  };

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => copyText(text, `${copyLabel} — texto completo`)}
          disabled={disabled}
          className={BTN_CLASS}
        >
          <Copy className="w-4 h-4" />
          <span>{disabled ? 'Carregando Bíblia…' : copyLabel}</span>
        </button>

        <button
          onClick={handleDownload}
          disabled={disabled}
          className={BTN_CLASS}
          aria-label={`Baixar ${copyLabel.toLowerCase()} como ficheiro de texto`}
        >
          <Download className="w-4 h-4" />
          <span>Baixar (.txt)</span>
        </button>

        <button
          onClick={handleShare}
          disabled={disabled}
          className={BTN_CLASS}
        >
          <Share2 className="w-4 h-4" />
          <span>Compartilhar</span>
        </button>

        <button
          onClick={handleSavePdf}
          disabled={disabled}
          className={BTN_CLASS}
          aria-label={`Salvar ${copyLabel.toLowerCase()} como PDF`}
        >
          <FileText className="w-4 h-4" />
          <span>Salvar como PDF</span>
        </button>

        {/* Fase 6 — ofícios: "Copiar partes principais" substitui o
            "Copiar em partes" (o texto das partes principais já é o
            essencial do ofício). Quando cabe numa só parte, copia
            direto; quando é longo, divide-se em partes como antes.
            Liturgia Comum (sem `mainPartsText`): mantém-se o
            "Copiar em partes" do texto completo. */}
        {mainPartsText ? (
          mainParts.length > 1 ? (
            <button
              onClick={() => setShowMainParts((v) => !v)}
              disabled={disabled}
              aria-expanded={showMainParts}
              className={BTN_CLASS}
            >
              {showMainParts ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
              <span>
                Copiar partes principais ({mainParts.length} partes de até{' '}
                {MAX_CLIPBOARD_CHUNK_CHARS.toLocaleString('pt-BR')} caracteres)
              </span>
            </button>
          ) : (
            <button
              onClick={() => copyText(mainPartsText, 'Partes principais copiadas')}
              disabled={disabled}
              className={BTN_CLASS}
            >
              <Copy className="w-4 h-4" />
              <span>Copiar partes principais</span>
            </button>
          )
        ) : (
          parts.length > 1 && (
            <button
              onClick={() => setShowParts((v) => !v)}
              disabled={disabled}
              aria-expanded={showParts}
              className={BTN_CLASS}
            >
              {showParts ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
              <span>
                Copiar em partes ({parts.length} partes de até{' '}
                {MAX_CLIPBOARD_CHUNK_CHARS.toLocaleString('pt-BR')} caracteres)
              </span>
            </button>
          )
        )}
      </div>

      <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
        {formatCharCount(text.length)}
        {mainPartsText && ` — partes principais: ${formatCharCount(mainPartsText.length)}`}
        {parts.length > 1 &&
          (mainPartsText
            ? ' — texto longo: a cópia única pode ser cortada no Android; prefira Baixar (.txt) ou Copiar partes principais.'
            : ' — texto longo: a cópia única pode ser cortada no Android; prefira Baixar (.txt) ou Copiar em partes.')}
      </p>

      {mainPartsText && showMainParts && mainParts.length > 1 && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {mainParts.map((part, i) => (
            <button
              key={i}
              onClick={() => handleCopyMainPart(i)}
              disabled={disabled}
              className={BTN_CLASS}
            >
              {copiedMainPart === i ? (
                <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>
                {copiedMainPart === i
                  ? `Parte principal ${i + 1} de ${mainParts.length} — Copiado`
                  : `Copiar parte principal ${i + 1} de ${mainParts.length} (${formatCharCount(part.length)})`}
              </span>
            </button>
          ))}
        </div>
      )}

      {showParts && parts.length > 1 && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {parts.map((part, i) => (
            <button
              key={i}
              onClick={() => handleCopyPart(i)}
              disabled={disabled}
              className={BTN_CLASS}
            >
              {copiedPart === i ? (
                <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>
                {copiedPart === i
                  ? `Parte ${i + 1} de ${parts.length} — Copiado`
                  : `Copiar parte ${i + 1} de ${parts.length} (${formatCharCount(part.length)})`}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
