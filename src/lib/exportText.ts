// Exportar o ofício / a liturgia SEM depender só da área de transferência.
//
// Fase 4d: a PR #6 deixou o texto copiado a espelhar a tela, mas no Android
// a cópia única de um texto longo continua cortada. O problema já não é o
// texto montado pelo app — é o canal "copiar → área de transferência →
// colar": o gestor de área de transferência do Gboard tem um limite de
// stock de ~20.000 caracteres por item (e o histórico de alguns teclados /
// fabricantes é bem mais curto), e o destino onde se cola pode impor o seu
// próprio limite. Um ofício completo ronda os 39.000 caracteres — mais do
// dobro desse limite. Por isso o app passa a oferecer três saídas que não
// dependem só da área de transferência: baixar como ficheiro .txt,
// partilhar com ficheiro (Web Share API) e copiar em partes pequenas.
//
// Funções puras (sem React/DOM, salvo indicação) para poderem ser testadas
// em Node com os dados reais do app. Reutiliza o texto completo montado
// por `src/lib/plainText.ts` (Fase 4c) — nunca remonta o ofício aqui.

import { formatIsoDate } from './liturgicalCalendar';

/**
 * Tamanho máximo de cada parte de "Copiar em partes". Fica abaixo do
 * limite de ~20.000 caracteres do gestor de área de transferência do
 * Gboard, com margem para o destino onde se cola.
 */
export const MAX_CLIPBOARD_CHUNK_CHARS = 15000;

/** "39.214 caracteres" — formato pt-BR, para mostrar junto aos botões. */
export function formatCharCount(charCount: number): string {
  return `${charCount.toLocaleString('pt-BR')} caracteres`;
}

/**
 * Divide o texto em partes de, no máximo, `maxChars` caracteres, cortando
 * de preferência numa quebra de parágrafo (`\n\n`), depois numa quebra de
 * linha (`\n`) e, por fim, num espaço — nunca a meio de uma palavra quando
 * houver um corte limpo no intervalo. O corte é uma partição pura do
 * texto: `parts.join('') === text`, sem perder nem duplicar caracteres
 * (o separador fica no fim da parte anterior). Só quando um único
 * parágrafo / palavra excede `maxChars` é que o corte é forçado a meio.
 *
 * Texto vazio devolve `[]`; texto até `maxChars` devolve `[text]`.
 */
export function splitTextIntoParts(
  text: string,
  maxChars: number = MAX_CLIPBOARD_CHUNK_CHARS
): string[] {
  if (text.length === 0) return [];
  if (text.length <= maxChars) return [text];

  const parts: string[] = [];
  let start = 0;
  while (start < text.length) {
    const remaining = text.length - start;
    if (remaining <= maxChars) {
      parts.push(text.slice(start));
      break;
    }
    const windowEnd = start + maxChars;
    // Última quebra de parágrafo dentro da janela (o separador fica
    // no fim da parte anterior, para a junção ser exata).
    const paraBreak = text.lastIndexOf('\n\n', windowEnd);
    if (paraBreak > start) {
      parts.push(text.slice(start, paraBreak + 2));
      start = paraBreak + 2;
      continue;
    }
    const lineBreak = text.lastIndexOf('\n', windowEnd);
    if (lineBreak > start) {
      parts.push(text.slice(start, lineBreak + 1));
      start = lineBreak + 1;
      continue;
    }
    const spaceBreak = text.lastIndexOf(' ', windowEnd);
    if (spaceBreak > start) {
      parts.push(text.slice(start, spaceBreak + 1));
      start = spaceBreak + 1;
      continue;
    }
    // Sem corte limpo no intervalo: corte forçado a meio (parágrafo ou
    // palavra única maior que `maxChars`).
    parts.push(text.slice(start, windowEnd));
    start = windowEnd;
  }
  return parts;
}

/**
 * Nome de ficheiro para o .pdf exportado, ex.:
 * `oficio-2026-12-09-manha.pdf`, `liturgia-comum-2026-12-14.pdf`.
 */
export function buildPdfFilename(
  prefix: string,
  date: Date,
  suffix?: string
): string {
  return `${prefix}-${formatIsoDate(date)}${suffix ? `-${suffix}` : ''}.pdf`;
}

/**
 * "Salvar como PDF" (Fase 5), sem servidor e sem dependência nova:
 * abre uma janela só com o texto completo já montado por
 * `src/lib/plainText.ts` e chama `window.print()` — no diálogo de
 * impressão o utilizador escolhe "Salvar como PDF". Devolve `false`
 * se o navegador bloquear a janela (popup bloqueado): nesse caso o
 * chamador mostra o aviso e sugere "Baixar (.txt)".
 */
export function openPrintWindow(title: string, text: string): boolean {
  try {
    const win = window.open('', '_blank');
    if (!win) return false;
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const titleEscaped = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    win.document.write(
      `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${titleEscaped}</title>` +
        '<style>body{font-family:Georgia,serif;font-size:12pt;line-height:1.6;color:#111;margin:2cm;white-space:pre-wrap}h1{font-size:16pt;margin-bottom:0.5em}</style>' +
        `</head><body><h1>${titleEscaped}</h1>${escaped}</body></html>`
    );
    win.document.close();
    win.focus();
    win.print();
    return true;
  } catch {
    return false;
  }
}

/**
 * Nome de ficheiro para o .txt exportado, ex.:
 * `oficio-2026-12-09-manha.txt`, `liturgia-comum-2026-12-14.txt`.
 */
export function buildExportFilename(
  prefix: string,
  date: Date,
  suffix?: string
): string {
  return `${prefix}-${formatIsoDate(date)}${suffix ? `-${suffix}` : ''}.txt`;
}

export type ShareWithFileResult =
  | 'shared-file' // partilhado com o ficheiro .txt (Web Share API)
  | 'shared-text' // sem suporte a ficheiros: partilhado só o texto
  | 'downloaded' // sem Web Share: caiu para o download do .txt
  | 'cancelled' // o utilizador cancelou o diálogo de partilha
  | 'unsupported'; // nem partilha nem download foi possível

/**
 * Baixa o texto completo como ficheiro .txt (Blob + URL.createObjectURL +
 * link de download). Funciona no Chrome/PWA no Android — é a saída
 * recomendada quando a cópia única é cortada. Devolve `false` se o
 * navegador não permitir criar o download.
 */
export function downloadTextFile(filename: string, text: string): boolean {
  try {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Dar tempo ao navegador para iniciar o download antes de libertar.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}

/**
 * Partilha o texto completo com ficheiro (Web Share API, nível 2):
 * tenta `navigator.share({ files: [File] })` quando `navigator.canShare`
 * o aceita; sem suporte a ficheiros, partilha só o texto; sem Web Share,
 * cai para o download do .txt. O cancelamento pelo utilizador não é erro
 * (devolve `'cancelled'` sem toast de falha).
 */
export async function shareTextWithFile(args: {
  title: string;
  text: string;
  filename: string;
}): Promise<ShareWithFileResult> {
  const { title, text, filename } = args;
  if (typeof navigator === 'undefined') return 'unsupported';
  const nav = navigator as Navigator & {
    canShare?: (data: ShareData) => boolean;
    share?: (data: ShareData) => Promise<void>;
  };
  if (typeof nav.share === 'function') {
    const file = new File([text], filename, { type: 'text/plain' });
    try {
      if (typeof nav.canShare === 'function' && nav.canShare({ files: [file] })) {
        await nav.share({ title, files: [file] });
        return 'shared-file';
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // cai para partilhar só o texto
    }
    try {
      await nav.share({ title, text });
      return 'shared-text';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // cai para o download
    }
  }
  return downloadTextFile(filename, text) ? 'downloaded' : 'unsupported';
}
