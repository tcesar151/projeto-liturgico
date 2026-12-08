import React, { useState } from 'react';
import { BookOpen, Check, Copy, ExternalLink, HandHeart } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

export const BOOKS_LINK = 'https://linktr.ee/tcesar151';
export const PIX_KEY = '8d11dad6-f06e-4468-ab5b-7f9b78326abb';

/**
 * Seção discreta "Apoie o Projeto Litúrgico Reformado", exibida na página
 * Hoje, logo abaixo do banner do Instagram. Não reordena nenhum conteúdo.
 */
export const SupportProject: React.FC = () => {
  const { copyText } = useAppState();
  const [copied, setCopied] = useState(false);

  const handleCopyPix = async () => {
    await copyText(PIX_KEY, 'Chave Pix copiada');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      aria-label="Apoie o Projeto Litúrgico Reformado"
      className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/80 dark:bg-[#111A27] px-5 py-4 sm:px-6 sm:py-5 space-y-3"
    >
      <h2 className="flex items-center gap-2 text-sm sm:text-base font-bold text-stone-950 dark:text-stone-50">
        <HandHeart className="w-5 h-5 shrink-0 text-stone-600 dark:text-stone-300" />
        <span>Apoie o Projeto Litúrgico Reformado</span>
      </h2>

      <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        Este aplicativo faz parte do Projeto Litúrgico Reformado. Você pode ajudar o projeto
        adquirindo um dos livros ou fazendo uma contribuição financeira de qualquer valor. Sua
        contribuição é uma forma de apoiar o trabalho e possibilitar a sua evolução.
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={BOOKS_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[40px] px-4 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-900 text-xs font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>Adquirir os livros</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-75" />
        </a>
      </div>

      <div className="pt-1">
        <p className="text-[11px] uppercase tracking-[0.12em] font-bold text-stone-500 dark:text-stone-400">
          Contribuição via Pix
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <code className="min-h-[40px] px-3 py-2 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-xs sm:text-sm font-mono text-stone-800 dark:text-stone-200 break-all select-all">
            {PIX_KEY}
          </code>
          <button
            type="button"
            onClick={() => void handleCopyPix()}
            className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs font-bold text-stone-700 dark:text-stone-300 hover:border-stone-400 inline-flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Chave copiada' : 'Copiar chave Pix'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
