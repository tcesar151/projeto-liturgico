import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Music } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { HarmoniaAtalho } from './HarmoniaHinos';
import { CREEDS } from '../data/creeds';
import { getConfessionalDoc } from '../data/confessionalDocs';
import { LITURGY_MODELS } from '../data/liturgies';
import { getDailyLectionaryBundle } from '../lib/lectionaryDetails';
import {
  getEnsinoBiblicoDoMes,
  getOracaoIluminacao,
  getTemaCentralDoMes,
  proximoDomingo,
  resolverLinksHino,
  resolverLiturgiaComum,
} from '../lib/liturgiaComum';
import { getLiturgicalInfo } from '../lib/liturgicalCalendar';
import { parseLiturgySections } from '../lib/liturgyFormatter';
import { buildLiturgiaComumPlainText } from '../lib/plainText';
import { buildExportFilename } from '../lib/exportText';
import { OFERTORIO_HINOS_HNC, OFERTORIO_REFERENCIAS } from '../data/liturgiaComum';
import {
  ADAPTACAO_LITURGIA_LOCAL,
  BENCAOS_ROTACAO,
  CHAMADAS_ADORACAO_ROTACAO,
  escolherRotacao,
  ORACOES_INVOCACAO_ROTACAO,
  VOTOS_SAUDACAO_ROTACAO,
  FORMA_BREVE_CEIA,
  LEI_GUIA_NOVA_VIDA,
  NOTA_BENCAO_PRESBITERO,
  ORIENTACOES_DIRIGENTE,
  RUBRICAS_FASE17,
  SENTIDO_COR_LITURGICA,
} from '../data/fase17';
import { BibleRefText, ColorSwatchDot, LiturgicalText } from './LiturgicalMark';
import { DailyLectionaryPanel } from './DailyLectionaryPanel';
import { ExportTextActions } from './ExportTextActions';
import { LoginHint } from './LoginHint';

const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

function addDays(d: Date, days: number): Date {
  const res = new Date(d);
  res.setDate(res.getDate() + days);
  return res;
}

const Rubrica: React.FC<{ children: string }> = ({ children }) => (
  <LiturgicalText content={`[*${children}*]`} fontSize="md" />
);

/** Fase 17 — rótulo discreto de movimento do culto (convite e
 * preparação, confissão, edificação, dedicação e bênção). */
const Movimento: React.FC<{ nome: string }> = ({ nome }) => (
  <div className="flex items-center gap-3 pt-2" aria-label={`Movimento do culto: ${nome}`}>
    <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-stone-500 dark:text-stone-400">
      {nome}
    </span>
    <span className="flex-1 border-t border-stone-200/80 dark:border-slate-800" aria-hidden="true" />
  </div>
);

const Secao: React.FC<{
  numero: string;
  titulo: string;
  children: React.ReactNode;
}> = ({ numero, titulo, children }) => (
  <section className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 sm:p-6 space-y-3.5">
    <header className="flex items-baseline gap-2.5 pb-3 border-b border-stone-200/65 dark:border-slate-800/75">
      <span className="text-xs font-mono tabular-nums font-bold text-stone-400 dark:text-stone-500 shrink-0">
        {numero}
      </span>
      <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50 tracking-tight">
        {titulo}
      </h2>
    </header>
    {children}
  </section>
);

const SugestaoHino: React.FC<{
  texto: string;
  rotulo: string;
  domingoOrdem: number;
}> = ({ texto, rotulo, domingoOrdem }) => {
  // Fase 23 — links por correspondência explícita (CSC) ou link NC já
  // existente; sugestões com dois cânticos mostram os dois links.
  const links = resolverLinksHino(domingoOrdem, texto);
  return (
    <div className="space-y-1.5">
      <div className="text-sm text-stone-800 dark:text-stone-200">
        <span className="font-bold">{rotulo}: </span>
        {texto}
      </div>
      {links.length > 0 ? (
        <div className="flex flex-col items-start gap-1.5">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 dark:text-stone-300 hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
            >
              <Music className="w-3.5 h-3.5 shrink-0 text-stone-500 dark:text-stone-400" />
              <span className="underline decoration-stone-400/75 underline-offset-2">
                Ouvir {link.rotulo}
              </span>
              {link.fonte === 'NC' && (
                <span className="font-normal text-stone-500 dark:text-stone-400">
                  (um dos hinos sugeridos)
                </span>
              )}
              <ExternalLink className="w-3 h-3 shrink-0 opacity-75" />
            </a>
          ))}
        </div>
      ) : (
        <div className="text-xs text-stone-500 dark:text-stone-400">
          sem link verificado
        </div>
      )}
    </div>
  );
};

/**
 * Fase 18 — o momento de Edificação é um só, depois da Gratidão:
 * leituras, lecionário, catecismo, hinos, cântico de edificação,
 * iluminação, crianças e ensino bíblico.
 *
 * Liturgia Comum Presbiteriana do domingo — ordem exata da Fase 2 v4,
 * a partir do Guia Litúrgico Reformado. Nunca página vazia: sempre mostra
 * a liturgia do domingo (atual ou o domingo navegado).
 *
 * Fase 4: aceita `initialDate` — quando o calendário chama a vista para um
 * domingo clicado, a liturgia mostrada é a desse domingo (a navegação
 * anterior/atual/próximo continua a partir dele). Sem `initialDate`,
 * comporta-se como antes (domingo atual).
 */
export const LiturgiaComumView: React.FC<{ initialDate?: Date }> = ({
  initialDate,
}) => {
  const { fontSize, setActiveTab, setMaisSection, setConfessionalDocTarget } =
    useAppState();
  const [offsetSemanas, setOffsetSemanas] = useState(0);
  // Fase 17 — forma da Ceia escolhida no expansível (44 é a principal).
  const [formaCeia, setFormaCeia] = useState<'44' | 'breve'>('44');
  // Fase 17 — orientações de quem dirige: recolhidas por padrão, com
  // opção de deixar sempre aberto (preferência salva no aparelho).
  const [dirigenteAberto, setDirigenteAberto] = useState<boolean>(() => {
    try {
      return localStorage.getItem('odr_dirigente_aberto') === '1';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('odr_dirigente_aberto', dirigenteAberto ? '1' : '0');
    } catch {
      // sem armazenamento: a preferência vale só nesta visita
    }
  }, [dirigenteAberto]);

  // Domingo de base: o domingo clicado no calendário, ou o domingo atual.
  const baseDomingo = useMemo(
    () => proximoDomingo(initialDate ?? new Date()),
    [initialDate]
  );
  const dataDomingo = useMemo(
    () => addDays(baseDomingo, offsetSemanas * 7),
    [baseDomingo, offsetSemanas]
  );
  const res = useMemo(() => resolverLiturgiaComum(dataDomingo), [dataDomingo]);
  const { domingo } = res;

  const dayInfo = useMemo(
    () => getLiturgicalInfo(res.data),
    [res.data]
  );
  const bundleLecionario = useMemo(
    () => getDailyLectionaryBundle(dayInfo),
    [dayInfo]
  );
  // Oração por iluminação: uma das 15 coletas do Guia (pp. 885–888), em
  // rotação por semanas desde o Advento — nunca a coleta do lecionário.
  const oracaoIluminacao = useMemo(
    () => getOracaoIluminacao(res.semanasDesdeAdvento),
    [res.semanasDesdeAdvento]
  );
  const ensinoMes = useMemo(
    () => getEnsinoBiblicoDoMes(res.ensinoMes),
    [res.ensinoMes]
  );
  // Fase 7 (ajuste) — tema central do mês (título mensal do Guia),
  // usado como fallback único de "O que celebramos" quando o domingo
  // não tem explicação própria no Guia.
  const temaCentralMes = useMemo(
    () => getTemaCentralDoMes(res.ensinoMes),
    [res.ensinoMes]
  );

  // Fase 17 — bênção bíblica em rotação semanal para a seção final.
  const bencao = useMemo(
    () =>
      BENCAOS_ROTACAO[
        ((res.semanasDesdeAdvento % BENCAOS_ROTACAO.length) +
          BENCAOS_ROTACAO.length) %
          BENCAOS_ROTACAO.length
      ],
    [res.semanasDesdeAdvento]
  );

  // Abertura em rotação semanal: chamada, voto e invocação variam a
  // cada domingo, de forma determinística, como a bênção.
  const chamadaAdoracao = useMemo(
    () => escolherRotacao(CHAMADAS_ADORACAO_ROTACAO, res.semanasDesdeAdvento, 0),
    [res.semanasDesdeAdvento]
  );
  const votoSaudacao = useMemo(
    () => escolherRotacao(VOTOS_SAUDACAO_ROTACAO, res.semanasDesdeAdvento, 3),
    [res.semanasDesdeAdvento]
  );
  const oracaoInvocacao = useMemo(
    () => escolherRotacao(ORACOES_INVOCACAO_ROTACAO, res.semanasDesdeAdvento, 1),
    [res.semanasDesdeAdvento]
  );

  const ceia44 = useMemo(
    () => LITURGY_MODELS.find((l) => l.id === 'ceia-44') || null,
    []
  );
  const secoesCeia44 = useMemo(
    () => (ceia44 ? parseLiturgySections(ceia44.content, ceia44.title) : []),
    [ceia44]
  );
  const paiNosso = useMemo(
    () => CREEDS.find((c) => c.id === 'pai-nosso') || null,
    []
  );
  const dezMandamentos = useMemo(
    () => CREEDS.find((c) => c.id === 'dez-mandamentos') || null,
    []
  );
  const credoApostolico = useMemo(
    () => CREEDS.find((c) => c.id === 'apostolico') || null,
    []
  );

  // A afirmação de fé traz Heidelberg e Breve Catecismo de Westminster
  // colados num só texto; separa os dois blocos para formatar cada um.
  const MARCADOR_BREVE =
    'AFIRMAÇÃO DE FÉ- BREVE CATECISMO DE WESTMINSTER:';
  const [afirmacaoHeidelberg, afirmacaoBreve] = useMemo(() => {
    const idx = domingo.afirmacaoTexto.indexOf(MARCADOR_BREVE);
    if (idx < 0) return [domingo.afirmacaoTexto, null] as const;
    return [
      domingo.afirmacaoTexto.slice(0, idx).trim(),
      domingo.afirmacaoTexto.slice(idx + MARCADOR_BREVE.length).trim(),
    ] as const;
  }, [domingo.afirmacaoTexto]);

  const leiturasManha = domingo.leituras.manha[res.ano];
  const leiturasNoite = domingo.leituras.noite[res.ano];
  const hinos = domingo.hinos.filter((h) => !h.startsWith('Cântico:'));
  const canticos = domingo.hinos.filter((h) => h.startsWith('Cântico:'));

  const dataFormatada = res.data.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Fase 4 — abrir um documento confessional offline (Mais › Credos) num
  // documento/secção específicos, a partir da afirmação de fé.
  const abrirDocumentoConfessional = (docId: string, sectionId: string) => {
    setConfessionalDocTarget({ docId, sectionId });
    setActiveTab('mais');
    setMaisSection('credos');
  };

  // Primeira pergunta do Domingo de Heidelberg deste domingo (o texto
  // integral offline está em Mais › Credos › Catecismo de Heidelberg).
  const heidelbergPrimeiraPergunta = useMemo(() => {
    if (domingo.heidelbergDomingo == null) return null;
    const doc = getConfessionalDoc('heidelberg');
    return (
      doc?.sections.find((s) =>
        s.title.includes(`Domingo ${domingo.heidelbergDomingo}`)
      ) || null
    );
  }, [domingo.heidelbergDomingo]);

  const brevePrimeiraPergunta =
    domingo.brevePerguntas.length > 0 ? domingo.brevePerguntas[0] : null;

  // Fase 4c — texto simples da liturgia completa, na ordem exata da tela,
  // para o botão "Copiar liturgia" (ver `src/lib/plainText.ts`).
  const liturgiaPlainText = useMemo(
    () =>
      buildLiturgiaComumPlainText({
        resolucao: res,
        dataFormatada,
        bundleLecionario,
        oracaoIluminacao,
        ensinoMes,
        mesEnsinoNome: MESES[res.ensinoMes - 1],
        secoesCeia44,
        paiNossoContent: paiNosso ? paiNosso.content : null,
        dezMandamentosContent: dezMandamentos ? dezMandamentos.content : null,
        credoApostolicoContent: credoApostolico ? credoApostolico.content : null,
        afirmacaoHeidelberg,
        afirmacaoBreve,
      }),
    [
      res,
      dataFormatada,
      bundleLecionario,
      oracaoIluminacao,
      ensinoMes,
      secoesCeia44,
      paiNosso,
      dezMandamentos,
      credoApostolico,
      afirmacaoHeidelberg,
      afirmacaoBreve,
    ]
  );

  return (
    <div className="space-y-6 pb-10 max-w-2xl">
      <header className="space-y-2">
        <div className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 font-bold">
          Liturgia Comum Presbiteriana
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-50 tracking-tight">
          {domingo.titulo}
        </h1>
        {domingo.subtitulo && (
          <p className="text-sm font-bold text-stone-600 dark:text-stone-400">
            {domingo.subtitulo}
          </p>
        )}
        <p className="text-sm text-stone-600 dark:text-stone-400 capitalize">
          {dataFormatada} · {res.tempoNome} · {res.tituloSemana} · Ano{' '}
          {res.ano}
        </p>
        <div className="pt-1 flex flex-wrap gap-2">
          <button
            onClick={() => setOffsetSemanas((o) => o - 1)}
            className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs font-bold text-stone-700 dark:text-stone-200 flex items-center gap-1.5 hover:border-stone-400"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Domingo anterior</span>
          </button>
          <button
            onClick={() => setOffsetSemanas(0)}
            disabled={offsetSemanas === 0}
            className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs font-bold text-stone-700 dark:text-stone-200 flex items-center gap-1.5 hover:border-stone-400 disabled:opacity-50"
          >
            <span>Domingo atual</span>
          </button>
          <button
            onClick={() => setOffsetSemanas((o) => o + 1)}
            className="min-h-[42px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-xs font-bold text-stone-700 dark:text-stone-200 flex items-center gap-1.5 hover:border-stone-400"
          >
            <span>Próximo domingo</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        {/* Fase 4d: "Copiar liturgia" mantém-se (Fase 4c); uma liturgia
            completa também é longa e a cópia única pode ser cortada no
            Android — "Baixar (.txt)", "Compartilhar" (com ficheiro) e
            "Copiar em partes" dão saídas sem depender só da área de
            transferência. */}
        <div className="pt-1">
          <ExportTextActions
            text={liturgiaPlainText}
            filename={buildExportFilename('liturgia-comum', res.data)}
            title={`${domingo.titulo} — ${dataFormatada}`}
            copyLabel="Copiar liturgia"
          />
        </div>
        {/* Fase 5b: aviso discreto de login — só aparece deslogado. */}
        <div className="pt-1">
          <LoginHint />
        </div>
      </header>

      {res.fallback && res.fallbackNota && (
        <div className="rounded-2xl border border-amber-600/30 dark:border-amber-700/40 bg-amber-500/10 dark:bg-amber-950/40 p-4 text-sm text-stone-700 dark:text-stone-300">
          {res.fallbackNota}
        </div>
      )}

      {/* Rubrica inicial de adaptação, expansível, com explicação
          didática de cada tipo de ajuste. */}
      <details className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-[#F7F4EC]/80 dark:bg-slate-900/55 p-5 sm:p-6">
        <summary className="text-sm font-bold italic text-stone-700 dark:text-stone-300 cursor-pointer">
          [Essa liturgia pode ser adaptada à realidade da igreja local.
          Toque para ver como adaptar, sem perder o caminho do culto.]
        </summary>
        <div className="pt-4 space-y-4">
          {ADAPTACAO_LITURGIA_LOCAL.map((a) => (
            <div key={a.titulo} className="space-y-1">
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                {a.titulo}
              </h3>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {a.texto}
              </p>
            </div>
          ))}
        </div>
      </details>

      {/* Fase 17 — orientações para quem dirige o culto. Recolhidas
          por padrão; quem dirige pode deixar sempre aberto. */}
      <details
        open={dirigenteAberto}
        className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 sm:p-6"
      >
        <summary className="text-sm font-bold text-stone-700 dark:text-stone-300 cursor-pointer">
          Orientações para quem dirige o culto
        </summary>
        <div className="pt-4 space-y-4">
          <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            Ajuda prática para conduzir cada momento com ordem e calma. Quem
            só acompanha o culto pode deixar este bloco fechado.
          </p>
          {ORIENTACOES_DIRIGENTE.map((o) => (
            <div key={o.titulo} className="space-y-1">
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                {o.titulo}
              </h3>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {o.texto}
              </p>
            </div>
          ))}
          <label className="flex items-center gap-2.5 pt-1 text-sm text-stone-700 dark:text-stone-300 cursor-pointer">
            <input
              type="checkbox"
              checked={dirigenteAberto}
              onChange={(e) => setDirigenteAberto(e.target.checked)}
              className="w-4 h-4 accent-stone-800 dark:accent-stone-200"
            />
            <span>Deixar estas orientações sempre abertas neste aparelho</span>
          </label>
        </div>
      </details>

      <Movimento nome="Convite e preparação" />

      <Rubrica>{RUBRICAS_FASE17.preludio}</Rubrica>

      <Secao numero="01" titulo="Chamada à adoração e acolhida">
        <Rubrica>
          A congregação fica de pé. O dirigente lê a chamada à adoração,
          que varia a cada domingo em rotação. Toque na referência para
          ler o texto completo na Bíblia local.
        </Rubrica>
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
            Chamada à adoração — {chamadaAdoracao.rotulo}
          </h3>
          <LiturgicalText content={chamadaAdoracao.texto} fontSize={fontSize} />
          <p className="text-xs text-stone-500 dark:text-stone-400">
            <BibleRefText text={chamadaAdoracao.referencia} />
          </p>
        </div>
        {domingo.acolhida ? (
          <LiturgicalText content={domingo.acolhida} fontSize={fontSize} />
        ) : (
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Sem acolhida registrada no Guia para este domingo.
          </p>
        )}
      </Secao>

      <Rubrica>{RUBRICAS_FASE17.adoracao}</Rubrica>

      <Secao numero="01b" titulo="Voto, saudação e oração de invocação">
        <Rubrica>
          Depois do cântico, um breve silêncio de oração, ainda de pé. Em
          seguida, o dirigente pronuncia o voto e a saudação, a
          congregação responde, e todos oram a invocação, pedindo a
          presença e a direção do Espírito Santo sobre o culto. Os textos
          variam a cada domingo, em rotação.
        </Rubrica>
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
            Voto e saudação — {votoSaudacao.rotulo}
          </h3>
          <LiturgicalText content={votoSaudacao.texto} fontSize={fontSize} />
          <p className="text-xs text-stone-500 dark:text-stone-400">
            <BibleRefText text={votoSaudacao.referencia} />
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
            Oração de invocação — {oracaoInvocacao.rotulo}
          </h3>
          <LiturgicalText content={oracaoInvocacao.texto} fontSize={fontSize} />
          <p className="text-xs text-stone-500 dark:text-stone-400">
            <BibleRefText text={oracaoInvocacao.referencia} />
          </p>
        </div>
      </Secao>

      <Secao numero="02" titulo="O que celebramos">
        {domingo.explicacao ? (
          <LiturgicalText content={domingo.explicacao} fontSize={fontSize} />
        ) : temaCentralMes ? (
          <div className="space-y-2">
            <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
              O Guia não traz uma explicação própria para este domingo. O tema
              central deste mês ({MESES[res.ensinoMes - 1]}) é:{' '}
              <strong>{temaCentralMes}</strong>.
            </p>
          </div>
        ) : (
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Sem explicação registrada no Guia para este domingo.
          </p>
        )}
      </Secao>

      <Movimento nome="Confissão" />

      <Secao numero="03" titulo="Confissão de pecados">
        <div className="text-sm text-stone-800 dark:text-stone-200">
          <BibleRefText
            text={`${res.confissaoPerdao.confissao.fragmento} (${res.confissaoPerdao.confissao.referencia})`}
          />
        </div>
        {/* Fase 17 — cântico de confissão entre a leitura do fragmento
            e a oração, mantendo a referência ao Novo Cântico 66 a 75. */}
        <Rubrica>{RUBRICAS_FASE17.confissao}</Rubrica>
        <LiturgicalText
          content={res.confissaoPerdao.confissao.texto}
          fontSize={fontSize}
        />
        {dezMandamentos && (
          <details className="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/50 p-4">
            <summary className="text-sm font-bold text-stone-700 dark:text-stone-300 cursor-pointer">
              Ler os 10 Mandamentos (Êxodo 20.3–17)
            </summary>
            <div className="pt-3">
              <LiturgicalText
                content={dezMandamentos.content}
                fontSize={fontSize}
              />
            </div>
          </details>
        )}
        <p className="text-xs text-stone-500 dark:text-stone-400">
          cf. {res.confissaoPerdao.confissao.referencia} — Guia, Contricção e
          Arrependimento.
        </p>
      </Secao>

      <Secao numero="04" titulo="Declaração de perdão">
        <div className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
          <BibleRefText
            text={`${res.confissaoPerdao.perdao.texto} (${res.confissaoPerdao.perdao.referencia})`}
          />
        </div>
        <Rubrica>{RUBRICAS_FASE17.certezaPerdao}</Rubrica>
      </Secao>

      {/* Fase 17 — a Lei como guia da nova vida: só um atalho
          expansível depois do perdão, sem entrar na ordem. */}
      <details className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 sm:p-6">
        <summary className="text-sm font-bold text-stone-700 dark:text-stone-300 cursor-pointer">
          {LEI_GUIA_NOVA_VIDA.titulo} (opcional)
        </summary>
        <div className="pt-4">
          <LiturgicalText content={LEI_GUIA_NOVA_VIDA.texto} fontSize={fontSize} />
        </div>
      </details>

      <Secao numero="05" titulo="Gratidão">
        <div className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
          <BibleRefText
            text={`${res.versiculoGratidao.texto} (${res.versiculoGratidao.referencia})`}
          />
        </div>
      </Secao>

      <Movimento nome="Edificação" />

      <Secao numero="06" titulo={`Leituras bíblicas — Ano ${res.ano}`}>
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 mb-1.5">
              Manhã
            </h3>
            {leiturasManha.length > 0 ? (
              <ul className="space-y-1.5">
                {leiturasManha.map((ref) => (
                  <li
                    key={`m-${ref}`}
                    className="text-sm text-stone-800 dark:text-stone-200"
                  >
                    <BibleRefText text={ref} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-stone-500 dark:text-stone-400">
                Sem leitura da manhã indicada no Guia para o Ano {res.ano}.
              </p>
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 mb-1.5">
              Noite
            </h3>
            {leiturasNoite.length > 0 ? (
              <ul className="space-y-1.5">
                {leiturasNoite.map((ref) => (
                  <li
                    key={`n-${ref}`}
                    className="text-sm text-stone-800 dark:text-stone-200"
                  >
                    <BibleRefText text={ref} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-stone-500 dark:text-stone-400">
                Sem leitura da noite indicada no Guia para o Ano {res.ano}.
              </p>
            )}
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Toque na referência para ler o texto integral na Bíblia local.
          </p>
        </div>
      </Secao>

      {bundleLecionario && (
        <details className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 sm:p-6">
          <summary className="text-sm font-bold text-stone-700 dark:text-stone-300 cursor-pointer">
            Ver leituras do Lecionário para este domingo (2ª opção)
          </summary>
          <div className="pt-4 space-y-4">
            {/* Fase 17 — cor litúrgica do tempo, ao expandir as
                leituras do lecionário. */}
            <div className="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/50 px-4 py-3 flex items-start gap-3">
              <span className="pt-1">
                <ColorSwatchDot colorId={dayInfo.colorId} size="md" />
              </span>
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  {dayInfo.seasonName} · cor dos paramentos: {dayInfo.colorName}
                </p>
                {SENTIDO_COR_LITURGICA[dayInfo.colorId] && (
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {SENTIDO_COR_LITURGICA[dayInfo.colorId]}
                  </p>
                )}
              </div>
            </div>
            <DailyLectionaryPanel
              dayInfo={dayInfo}
              bundle={bundleLecionario}
              fontSize={fontSize}
              variant="embedded"
            />
          </div>
        </details>
      )}

      <Secao numero="07" titulo="Catecismo litúrgico">
        <p className="text-sm text-stone-800 dark:text-stone-200">
          <span className="font-bold">
            Pergunta {domingo.catecismo.numero}:{' '}
          </span>
          {domingo.catecismo.pergunta}
        </p>
        <LiturgicalText
          content={`Resposta: ${domingo.catecismo.resposta}`}
          fontSize={fontSize}
        />
        {/* Fase 18 — rubrica didática sobre os dois cultos do domingo. */}
        <Rubrica>{RUBRICAS_FASE17.catecismoLeitura}</Rubrica>
      </Secao>

      <Secao numero="08" titulo="Hinos e cânticos sugeridos">
        {domingo.hinos.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Sem indicação de hino ou cântico no Guia para este domingo.
          </p>
        ) : (
          <div className="space-y-4">
            {hinos.map((h) => (
              <SugestaoHino
                key={h}
                texto={h}
                rotulo="Hino sugerido"
                domingoOrdem={domingo.ordem}
              />
            ))}
            {canticos.map((c) => (
              <SugestaoHino
                key={c}
                texto={c}
                rotulo="Cântico"
                domingoOrdem={domingo.ordem}
              />
            ))}
          </div>
        )}
      </Secao>

      {ensinoMes && (
        <details className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 sm:p-6">
          <summary className="text-sm font-bold text-stone-700 dark:text-stone-300 cursor-pointer">
            Ensino bíblico — sugestões para {MESES[res.ensinoMes - 1]}
          </summary>
          <div className="pt-4">
            <LiturgicalText content={ensinoMes} fontSize={fontSize} />
          </div>
        </details>
      )}

      <HarmoniaAtalho
        texto="Ensine as confissões reformadas por temas na Harmonia Temática"
        onClick={() => {
          setActiveTab('mais');
          setMaisSection('harmonia-confissoes');
        }}
      />

      <Rubrica>{RUBRICAS_FASE17.edificacao}</Rubrica>

      <Secao numero="09" titulo="Oração por iluminação">
        <LiturgicalText content={oracaoIluminacao.texto} fontSize={fontSize} />
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Coleta por iluminação do Guia (pp. 885–888), em rotação — varia a
          cada domingo.
          {oracaoIluminacao.referencia && (
            <>
              {' '}Ref.: <BibleRefText text={oracaoIluminacao.referencia} />
            </>
          )}
        </p>
      </Secao>

      {/* Fase 18 — oração pelas crianças com hino infantil. */}
      <Rubrica>{RUBRICAS_FASE17.criancas}</Rubrica>

      <Rubrica>
        Momento de ensino bíblico: divisão de classes na escola dominical ou
        sermão no culto solene
      </Rubrica>

      <Movimento nome="Dedicação" />

      <Secao numero="10" titulo="Ofertório">
        <Rubrica>
          Momento de ofertório, com cântico relacionado ao sermão
        </Rubrica>
        <div className="text-sm text-stone-800 dark:text-stone-200">
          <BibleRefText
            text={`${res.versiculoOfertorio.texto} (${res.versiculoOfertorio.referencia})`}
          />
        </div>
        <div className="text-sm text-stone-800 dark:text-stone-200">
          <span className="font-bold">Hinos do HNC relacionados: </span>
          {OFERTORIO_HINOS_HNC.join(', ')}
          <span className="text-xs text-stone-500 dark:text-stone-400">
            {' '}
            — sem link verificado
          </span>
        </div>
        <div className="text-sm text-stone-800 dark:text-stone-200">
          <span className="font-bold">Referências para o ofertório: </span>
          <BibleRefText text={OFERTORIO_REFERENCIAS.join('; ')} />
        </div>
      </Secao>

      <Secao numero="11" titulo="Afirmação de fé">
        <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
          {domingo.afirmacaoTitulo}
        </h3>
        {afirmacaoHeidelberg && (
          <LiturgicalText content={afirmacaoHeidelberg} fontSize={fontSize} />
        )}
        {heidelbergPrimeiraPergunta && domingo.heidelbergDomingo != null && (
          <button
            onClick={() =>
              abrirDocumentoConfessional(
                'heidelberg',
                heidelbergPrimeiraPergunta.id
              )
            }
            className="text-xs font-bold text-stone-700 dark:text-stone-300 underline decoration-stone-400/75 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 text-left"
          >
            Ler o Domingo {domingo.heidelbergDomingo} de Heidelberg — texto
            integral (offline)
          </button>
        )}
        {afirmacaoBreve && (
          <>
            <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-stone-700 dark:text-stone-300 pt-2">
              Breve Catecismo de Westminster
            </h4>
            <LiturgicalText content={afirmacaoBreve} fontSize={fontSize} />
          </>
        )}
        {brevePrimeiraPergunta != null && (
          <button
            onClick={() =>
              abrirDocumentoConfessional(
                'breve-catecismo',
                `breve-catecismo-s${brevePrimeiraPergunta}`
              )
            }
            className="text-xs font-bold text-stone-700 dark:text-stone-300 underline decoration-stone-400/75 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 text-left"
          >
            Ler as perguntas {domingo.brevePerguntas.join(', ')} do Breve
            Catecismo — texto integral (offline)
          </button>
        )}
        <button
          onClick={() => {
            setActiveTab('mais');
            setMaisSection('credos');
          }}
          className="text-xs font-bold text-stone-700 dark:text-stone-300 underline decoration-stone-400/75 underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 text-left"
        >
          Ver todos os documentos confessionais (offline)
        </button>
        {credoApostolico && (
          <details className="rounded-xl border border-stone-200/80 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/50 p-4">
            <summary className="text-sm font-bold text-stone-700 dark:text-stone-300 cursor-pointer">
              Recitar o Credo Apostólico
            </summary>
            <div className="pt-3">
              <LiturgicalText
                content={credoApostolico.content}
                fontSize={fontSize}
              />
            </div>
          </details>
        )}
      </Secao>

      <Rubrica>
        Oração pastoral: intercessão pelas necessidades da igreja, pelos
        enfermos, pela cidade, pelo país, pelos ministros e pela Igreja
        perseguida
      </Rubrica>

      <Secao numero="12" titulo="Pai Nosso">
        {paiNosso ? (
          <LiturgicalText content={paiNosso.content} fontSize={fontSize} />
        ) : (
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Pai Nosso que estás nos céus, santificado seja o teu nome. Venha o
            teu reino, seja feita a tua vontade, assim na terra como no céu.
          </p>
        )}
      </Secao>

      {ceia44 && (
        <details className="rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-5 sm:p-6">
          <summary className="text-sm font-bold text-stone-700 dark:text-stone-300 cursor-pointer">
            Santa Ceia do Senhor — Leitura Litúrgica 44 e forma breve
          </summary>
          <div className="pt-4 space-y-4">
            {/* Fase 17 — escolha entre as formas da Ceia. A Leitura
                44 continua sendo a forma principal, sem alteração. */}
            <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Forma da Santa Ceia">
              <button
                type="button"
                role="tab"
                aria-selected={formaCeia === '44'}
                onClick={() => setFormaCeia('44')}
                className={`min-h-[44px] px-3 rounded-xl text-sm font-bold border transition-colors ${
                  formaCeia === '44'
                    ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100'
                    : 'border-stone-200 dark:border-slate-700 text-stone-700 dark:text-stone-300'
                }`}
              >
                Leitura Litúrgica 44
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={formaCeia === 'breve'}
                onClick={() => setFormaCeia('breve')}
                className={`min-h-[44px] px-3 rounded-xl text-sm font-bold border transition-colors ${
                  formaCeia === 'breve'
                    ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100'
                    : 'border-stone-200 dark:border-slate-700 text-stone-700 dark:text-stone-300'
                }`}
              >
                Forma breve da Ceia
              </button>
            </div>
            {formaCeia === '44' ? (
              <>
                {secoesCeia44.map((sec) =>
                  sec.isGroupHeader ? (
                    <h3
                      key={sec.id}
                      className="text-sm uppercase tracking-[0.12em] font-bold text-stone-700 dark:text-stone-300 pt-2"
                    >
                      {sec.title}
                    </h3>
                  ) : (
                    <div key={sec.id} className="space-y-2">
                      <h3 className="text-base font-bold text-stone-950 dark:text-stone-50">
                        {sec.title}
                      </h3>
                      {sec.content && (
                        <LiturgicalText content={sec.content} fontSize={fontSize} />
                      )}
                    </div>
                  )
                )}
                <Rubrica>{RUBRICAS_FASE17.ceia}</Rubrica>
              </>
            ) : (
              <>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Forma breve para igrejas que celebram a Ceia com frequência,
                  com redação do aplicativo. A Leitura Litúrgica 44 continua
                  sendo a forma principal.
                </p>
                {FORMA_BREVE_CEIA.map((parte) => (
                  <div key={parte.titulo} className="space-y-2">
                    <h3 className="text-base font-bold text-stone-950 dark:text-stone-50">
                      {parte.titulo}
                    </h3>
                    <LiturgicalText content={parte.texto} fontSize={fontSize} />
                  </div>
                ))}
              </>
            )}
          </div>
        </details>
      )}

      {/* Fase 17 — sequência depois da Leitura 44. */}
      <Rubrica>{RUBRICAS_FASE17.consagracaoElementos}</Rubrica>
      <Rubrica>{RUBRICAS_FASE17.ceiaDistribuicao}</Rubrica>
      <Rubrica>{RUBRICAS_FASE17.acaoDeGracasCeia}</Rubrica>
      <Rubrica>{RUBRICAS_FASE17.avisos}</Rubrica>

      <Movimento nome="Bênção" />

      <Secao numero="13" titulo="Bênção e envio">
        {/* Fase 17 — bênção bíblica em rotação, antes do envio do
            Guia, que permanece sem alteração. */}
        <Rubrica>
          A congregação fica de pé. A bênção é pronunciada olhando para a
          igreja, devagar, frase por frase. Ela varia a cada domingo, em
          rotação. Depois da bênção, vem a palavra de envio.
        </Rubrica>
        <div className="rounded-xl border border-amber-700/25 dark:border-amber-500/25 bg-[#F7F4EC] dark:bg-[#142030] px-5 py-5 space-y-3">
          <h3 className="text-xs uppercase tracking-[0.14em] font-bold text-stone-600 dark:text-stone-300">
            Bênção — {bencao.rotulo}
          </h3>
          <div className="font-serif text-lg sm:text-xl leading-relaxed text-stone-950 dark:text-stone-50 whitespace-pre-line">
            {bencao.texto}
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            <BibleRefText text={bencao.referencia} />
            <span> — toque para ler na Bíblia local.</span>
          </p>
        </div>
        <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
          {NOTA_BENCAO_PRESBITERO}
        </p>
        <div className="space-y-2">
          <h3 className="text-xs uppercase tracking-[0.14em] font-bold text-stone-600 dark:text-stone-300">
            Envio
          </h3>
          <LiturgicalText content={domingo.envio} fontSize={fontSize} />
        </div>
        <Rubrica>{RUBRICAS_FASE17.amemCantado}</Rubrica>
      </Secao>

      <Rubrica>{RUBRICAS_FASE17.posludio}</Rubrica>

      <p className="text-xs text-stone-500 dark:text-stone-400">
        Fonte: Guia Litúrgico Reformado — Liturgia Comum Presbiteriana (Guia
        p. {domingo.paginaPdf}). Leituras, catecismo, hinos, confissão,
        perdão e ofertório seguem o Guia; a oração por iluminação é uma das
        15 coletas do Guia (pp. 885–888), em rotação.
      </p>
    </div>
  );
};
