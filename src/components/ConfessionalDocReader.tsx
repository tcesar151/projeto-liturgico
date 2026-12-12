import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Copy, Share2 } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { getConfessionalDoc } from '../data/confessionalDocs';
import { LiturgicalText } from './LiturgicalMark';

const CATEGORY_LABELS: Record<string, string> = {
  credo: 'Credo',
  confissao: 'Confissão',
  catecismo: 'Catecismo',
  sinodo: 'Sínodo',
  declaracao: 'Declaração',
};

/**
 * Leitor de um documento confessional histórico (Fase 4) — texto integral
 * offline, dividido por capítulo/artigo/pergunta, com navegação.
 * Usado em Mais › Afirmações de Fé & Credos; a Liturgia Comum e a
 * Harmonia Temática abrem-no num documento/secção específicos através do
 * confessionalDocTarget do contexto.
 */
export const ConfessionalDocReader: React.FC<{
  docId: string;
  initialSectionId?: string | null;
  onBack: () => void;
}> = ({ docId, initialSectionId, onBack }) => {
  const { fontSize, copyText, shareText } = useAppState();
  const doc = useMemo(() => getConfessionalDoc(docId), [docId]);
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(
    initialSectionId || null
  );

  if (!doc) {
    return (
      <div className="space-y-4 pb-8 max-w-2xl">
        <button
          onClick={onBack}
          className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-slate-800/60"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar</span>
        </button>
        <p className="text-sm text-stone-500 dark:text-stone-400">
          Documento confessional não encontrado.
        </p>
      </div>
    );
  }

  const section =
    doc.sections.find((s) => s.id === selectedSectionId) || doc.sections[0];
  const sectionIndex = doc.sections.indexOf(section);
  const prevSection = sectionIndex > 0 ? doc.sections[sectionIndex - 1] : null;
  const nextSection =
    sectionIndex < doc.sections.length - 1
      ? doc.sections[sectionIndex + 1]
      : null;

  const fullText = `${doc.title}\n${doc.subtitle}\n\n${section.title}\n\n${section.text}`;

  return (
    <div className="space-y-6 pb-8 max-w-2xl">
      <button
        onClick={onBack}
        className="min-h-[44px] px-3 -ml-3 rounded-xl flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-slate-800/60"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar aos documentos</span>
      </button>

      <header className="pb-4 border-b border-stone-200/80 dark:border-slate-800/80 space-y-1">
        <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
          {CATEGORY_LABELS[doc.category] || 'Documento'} · Texto integral offline
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-50">
          {doc.title}
        </h1>
        <p className="text-sm font-bold text-stone-600 dark:text-stone-400">
          {doc.subtitle}
        </p>
        {doc.note && (
          <p className="text-xs text-stone-500 dark:text-stone-400 pt-1">
            Nota: {doc.note}
          </p>
        )}
        <div className="pt-3 flex flex-wrap gap-2">
          <button
            onClick={() => copyText(fullText, 'Texto copiado')}
            className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium flex items-center gap-1.5"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copiar secção</span>
          </button>
          <button
            onClick={() => shareText(`${doc.title} — ${section.title}`, fullText)}
            className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-medium flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Compartilhar</span>
          </button>
        </div>
      </header>

      {doc.sections.length > 1 && (
        <div className="space-y-2">
          <label
            htmlFor="confessional-section-select"
            className="block text-xs font-bold uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400"
          >
            {doc.sections.length} secções — ir para:
          </label>
          <select
            id="confessional-section-select"
            value={section.id}
            onChange={(e) => setSelectedSectionId(e.target.value)}
            className="w-full min-h-[46px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-stone-800 dark:text-stone-200"
          >
            {doc.sections.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => prevSection && setSelectedSectionId(prevSection.id)}
              disabled={!prevSection}
              className="min-h-[42px] flex-1 px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-bold text-stone-700 dark:text-stone-200 flex items-center justify-center gap-1.5 disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{prevSection ? prevSection.title : 'Anterior'}</span>
            </button>
            <button
              onClick={() => nextSection && setSelectedSectionId(nextSection.id)}
              disabled={!nextSection}
              className="min-h-[42px] flex-1 px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-bold text-stone-700 dark:text-stone-200 flex items-center justify-center gap-1.5 disabled:opacity-40"
            >
              <span>{nextSection ? nextSection.title : 'Seguinte'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 sm:p-6 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50">
          {section.title}
        </h2>
        <LiturgicalText content={section.text} fontSize={fontSize} serifProse />
      </div>

      <p className="text-xs text-stone-500 dark:text-stone-400">
        Fonte: {doc.source}. Texto disponível offline no app.
      </p>
    </div>
  );
};
