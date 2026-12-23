import React, { useState } from 'react';
import { BookOpen, Check, ChevronDown, Copy, ExternalLink, HandHeart, Smartphone, Users } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

export const BOOKS_LINK = 'https://linktr.ee/tcesar151';
export const PIX_KEY = '8d11dad6-f06e-4468-ab5b-7f9b78326abb';
export const TESTERS_GROUP_LINK = 'https://groups.google.com/g/testadores-ofcio-dirio';
export const PLAY_TEST_LINK = 'https://play.google.com/apps/testing/app.oficiodiario.reformado';
export const FRIEND_PROJECT_LINK = 'https://institutophilipschaff.vercel.app/#inicio';

/**
 * Seção discreta "Apoie o Projeto Litúrgico Reformado", exibida na página
 * Hoje, logo abaixo do banner do Instagram. Não reordena nenhum conteúdo.
 */
export const SupportProject: React.FC = () => {
  const { copyText } = useAppState();
  const [copied, setCopied] = useState(false);
  const [showTester, setShowTester] = useState(false);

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


      <div className="pt-1 space-y-3">
        <button
          type="button"
          onClick={() => setShowTester((v) => !v)}
          aria-expanded={showTester}
          className="w-full min-h-[52px] px-5 rounded-2xl bg-[#C0663F] hover:bg-[#A85534] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <Smartphone className="w-5 h-5 shrink-0" />
          <span>Torne-se um testador na Playstore</span>
          <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${showTester ? 'rotate-180' : ''}`} />
        </button>

        {showTester && (
          <div className="rounded-2xl border border-[#C9A227]/50 bg-white/80 dark:bg-[#0D1520]/70 px-4 py-4 space-y-3 text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
            <p>
              Para o aplicativo ser lançado na Play Store, o Google exige pelo menos{' '}
              <strong>12 testadores participando do teste fechado por 14 dias seguidos</strong>.
              Você não precisa usar o aplicativo todos os dias. Só precisa entrar no teste e
              não sair durante esse período. É uma ajuda simples e muito importante.
            </p>
            <p className="font-bold text-stone-900 dark:text-stone-50">São dois passos, nesta ordem:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Entre no grupo de testadores, usando a{' '}
                <strong>mesma conta do Google que está na sua Play Store</strong>:{' '}
                <a href={TESTERS_GROUP_LINK} target="_blank" rel="noopener noreferrer" className="font-bold underline break-all">
                  {TESTERS_GROUP_LINK}
                </a>
              </li>
              <li>
                Depois aceite participar do teste e baixe o aplicativo:{' '}
                <a href={PLAY_TEST_LINK} target="_blank" rel="noopener noreferrer" className="font-bold underline break-all">
                  {PLAY_TEST_LINK}
                </a>
              </li>
            </ol>
            <p>
              <strong>Se der erro na primeira tentativa, não se preocupe.</strong> Isso acontece
              com frequência, mesmo com tudo certo. Confira se a primeira etapa realmente deu
              certo, ou seja, se você entrou no grupo com a mesma conta da Play Store. Depois
              espere alguns minutos e tente instalar de novo. Se o segundo link disser que o
              aplicativo não está disponível, quase sempre é porque a entrada no grupo ainda não
              foi reconhecida ou foi feita com outra conta.
            </p>
            <p>
              Se o erro persistir por muito tempo, mande mensagem para o autor contando qual erro
              apareceu, de preferência com print da tela. Muito obrigado pela ajuda.
            </p>
          </div>
        )}

        <a
          href={FRIEND_PROJECT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[48px] px-5 rounded-2xl border border-stone-300 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-stone-800 dark:text-stone-100 text-sm font-bold inline-flex items-center justify-center gap-2 hover:border-[#C9A227] transition-colors"
        >
          <Users className="w-5 h-5 shrink-0" />
          <span>Conheça o projeto de um amigo</span>
          <ExternalLink className="w-4 h-4 opacity-75" />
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
