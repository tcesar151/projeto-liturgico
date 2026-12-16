// Fase 17 — Pomodoro orante ("Foco e descanso") na Produtividade.
//
// Trabalho e descanso santificados: ciclos de atividade (25 ou 50
// minutos) e pausas (5 ou 10 minutos) com alarme suave sintetizado,
// contagem discreta dos ciclos do dia, sem cobrança nem sequências
// punitivas. Durante a atividade aparece "Evite distrações"; durante
// a pausa, sugestões de descanso em frases sucessivas, misturando
// repouso e conteúdo do app (hino, reflexão do dia).
//
// Segundo plano realista num PWA: o timer guarda o horário de
// término e recalcula ao voltar à aba (mesmo espírito do tratamento
// de visibilitychange da narração). Com permissão, mostra uma
// notificação local pelo service worker ao fim do ciclo. Wake Lock
// opcional mantém a tela acesa durante a atividade.
//
// Fase 19 — alarme com o som enviado por Tiago (61 segundos,
// embutido em src/data/alarmeAudio.ts e importado sob demanda):
// tocam os primeiros
// 10 segundos com fade-out suave, agendados pela Web Audio API no
// horário de término, com o sino sintetizado como reserva se o
// arquivo falhar. Durante o ciclo, um som silencioso em volume
// praticamente zero (opção ligada por padrão) ajuda o navegador a
// não congelar o relógio com a tela apagada, junto com os metadados
// de mídia do sistema. Limites honestos: no Android com o app
// instalado pelo navegador, esse conjunto costuma tocar com a tela
// apagada; no iOS e em alguns navegadores o sistema pode suspender
// a página, e então o alarme toca ao voltar, com o aviso calmo do
// que aconteceu. Nenhum PWA garante alarme exato com o aparelho
// dormindo, porque quem decide é o sistema do aparelho.

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Bell, BellOff, ChevronDown, Coffee, Music, Pause, Play, Square } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

type Fase = 'ocioso' | 'atividade' | 'pausa' | 'pausado';

interface PomodoroPersistido {
  atividadeMin: 25 | 50;
  pausaMin: 5 | 10;
  manterTela: boolean;
  somLigado: boolean;
  /** Som silencioso durante o ciclo para o navegador não congelar o relógio. */
  manterVivo: boolean;
  notifPerguntado: boolean;
  ciclos: { data: string; total: number };
  fase: Fase;
  /** Horário de término (epoch ms) da fase atual. */
  terminaEm: number | null;
  /** Fase pausada e tempo restante quando pausou. */
  fasePausada: 'atividade' | 'pausa' | null;
  restantePausadoMs: number;
}

const CHAVE = 'odr_pomodoro_v1';
// O som fica em src/data/alarmeAudio.ts (base64), importado sob
// demanda na primeira preparação do alarme.
/** Segundos do alarme que tocam, com fade-out no fim. Para tocar o
 * som inteiro (61s), basta trocar este número. */
const DURACAO_ALARME_S = 61.5; // som inteiro enviado por Tiago (61s), com fade-out suave no fim

function hojeIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const PADRAO: PomodoroPersistido = {
  atividadeMin: 25,
  pausaMin: 5,
  manterTela: false,
  somLigado: true,
  manterVivo: true,
  notifPerguntado: false,
  ciclos: { data: hojeIso(), total: 0 },
  fase: 'ocioso',
  terminaEm: null,
  fasePausada: null,
  restantePausadoMs: 0,
};

function carregar(): PomodoroPersistido {
  try {
    const raw = localStorage.getItem(CHAVE);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PomodoroPersistido>;
      const merged = { ...PADRAO, ...parsed };
      if (merged.ciclos.data !== hojeIso()) {
        merged.ciclos = { data: hojeIso(), total: 0 };
      }
      return merged;
    }
  } catch {
    // segue com o padrão
  }
  return PADRAO;
}

function formatarRestante(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Sino suave sintetizado (Web Audio, sem arquivo externo). */
function tocarSinoSuave(): void {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const notas = [659.25, 880];
    notas.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const ganho = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const inicio = ctx.currentTime + i * 0.35;
      ganho.gain.setValueAtTime(0.0001, inicio);
      ganho.gain.exponentialRampToValueAtTime(0.12, inicio + 0.04);
      ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + 1.6);
      osc.connect(ganho).connect(ctx.destination);
      osc.start(inicio);
      osc.stop(inicio + 1.7);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 2600);
  } catch {
    // sem áudio disponível: a notificação e a tela avisam
  }
}

async function notificar(titulo: string, corpo: string): Promise<void> {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.showNotification(titulo, {
          body: corpo,
          icon: '/icon-192.png',
          tag: 'odr-pomodoro',
        });
        return;
      }
    }
    new Notification(titulo, { body: corpo });
  } catch {
    // notificação é um extra; o ciclo continua sem ela
  }
}

interface FrasePausa {
  texto: string;
  acao?: 'hino' | 'reflexao';
}

const FRASES_PAUSA: FrasePausa[] = [
  { texto: 'Respire com calma e faça uma breve meditação.' },
  { texto: 'Ouça um hino ou um salmo cantado.', acao: 'hino' },
  { texto: 'Leia a reflexão de hoje, sem pressa.', acao: 'reflexao' },
  { texto: 'Fique em silêncio por alguns instantes.' },
  { texto: 'Tome um banho e descanse o corpo.' },
  { texto: 'Leia um trecho de um bom livro.' },
  { texto: 'Tome água, um café ou um chá.' },
  { texto: 'Evite prender a atenção no celular.' },
  { texto: 'Levante-se, alongue-se e olhe pela janela.' },
  { texto: 'Ore por alguém, com gratidão.' },
];

const cardClass =
  'rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 sm:p-5 space-y-3';
const botaoEscolha = (ativo: boolean) =>
  `min-h-[44px] px-3 rounded-xl text-sm font-bold border transition-colors ${
    ativo
      ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100'
      : 'border-stone-200 dark:border-slate-700 text-stone-700 dark:text-stone-300'
  }`;

export const PomodoroOrante: React.FC = () => {
  const { setActiveTab } = useAppState();
  const [aberto, setAberto] = useState(false);
  const [estado, setEstado] = useState<PomodoroPersistido>(carregar);
  const [agora, setAgora] = useState(() => Date.now());
  const [avisoCalmo, setAvisoCalmo] = useState<string | null>(null);
  const [pedirNotif, setPedirNotif] = useState(false);
  const estadoRef = useRef(estado);
  estadoRef.current = estado;
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const fraseInicioRef = useRef<number>(Date.now());
  const audioCtxRef = useRef<AudioContext | null>(null);
  const alarmeBufferRef = useRef<AudioBuffer | null>(null);
  const alarmeFalhouRef = useRef(false);
  const fonteAlarmeRef = useRef<AudioBufferSourceNode | null>(null);
  const inicioAlarmeCtxRef = useRef<number | null>(null);
  const agendadoParaRef = useRef<number | null>(null);
  const silenciosoRef = useRef<{ osc: OscillatorNode; gain: GainNode } | null>(null);

  const obterCtx = useCallback((): AudioContext | null => {
    try {
      if (!audioCtxRef.current) {
        const Ctx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctx) return null;
        audioCtxRef.current = new Ctx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  /** Carrega e decodifica o alarme. Chamado no toque de começar,
   * para o navegador liberar o áudio e não haver atraso no fim. */
  const prepararAlarme = useCallback(async (): Promise<void> => {
    const ctx = obterCtx();
    if (!ctx || alarmeBufferRef.current || alarmeFalhouRef.current) return;
    try {
      const { ALARME_BASE64 } = await import('../data/alarmeAudio');
      const binario = atob(ALARME_BASE64);
      const dados = new Uint8Array(binario.length);
      for (let i = 0; i < binario.length; i += 1) dados[i] = binario.charCodeAt(i);
      alarmeBufferRef.current = await ctx.decodeAudioData(dados.buffer);
    } catch {
      alarmeFalhouRef.current = true;
    }
  }, [obterCtx]);

  const pararFonteAlarme = useCallback(() => {
    try {
      fonteAlarmeRef.current?.stop();
    } catch {
      // já parou
    }
    fonteAlarmeRef.current = null;
    inicioAlarmeCtxRef.current = null;
    agendadoParaRef.current = null;
  }, []);

  /** Toca o alarme a partir de um instante do relógio de áudio,
   * com fade-out nos últimos segundos. */
  const tocarBufferAlarme = useCallback((quandoCtx: number) => {
    const ctx = audioCtxRef.current;
    const buffer = alarmeBufferRef.current;
    if (!ctx || !buffer) return;
    pararFonteAlarme();
    const fonte = ctx.createBufferSource();
    fonte.buffer = buffer;
    const ganho = ctx.createGain();
    const volume = 0.5;
    ganho.gain.setValueAtTime(volume, quandoCtx);
    ganho.gain.setValueAtTime(volume, quandoCtx + Math.max(0, DURACAO_ALARME_S - 2.5));
    ganho.gain.linearRampToValueAtTime(0.0001, quandoCtx + DURACAO_ALARME_S);
    fonte.connect(ganho).connect(ctx.destination);
    fonte.start(quandoCtx, 0, DURACAO_ALARME_S + 0.1);
    fonte.stop(quandoCtx + DURACAO_ALARME_S + 0.1);
    fonte.onended = () => {
      if (fonteAlarmeRef.current === fonte) {
        fonteAlarmeRef.current = null;
        inicioAlarmeCtxRef.current = null;
        agendadoParaRef.current = null;
      }
    };
    fonteAlarmeRef.current = fonte;
    inicioAlarmeCtxRef.current = quandoCtx;
  }, [pararFonteAlarme]);

  const tocarAlarmeAgora = useCallback(() => {
    if (alarmeBufferRef.current && audioCtxRef.current) {
      tocarBufferAlarme(audioCtxRef.current.currentTime);
    } else {
      // Reserva: o sino sintetizado da Fase 17.
      tocarSinoSuave();
    }
  }, [tocarBufferAlarme]);

  /** Agenda o alarme no horário de término pela Web Audio API,
   * para tocar na hora certa mesmo se o relógio da tela atrasar. */
  const agendarAlarme = useCallback(
    async (terminaEm: number) => {
      await prepararAlarme();
      const ctx = audioCtxRef.current;
      if (!ctx || !alarmeBufferRef.current) return;
      if (estadoRef.current.terminaEm !== terminaEm) return;
      const esperaS = (terminaEm - Date.now()) / 1000;
      if (esperaS < 0) return;
      tocarBufferAlarme(ctx.currentTime + esperaS);
      agendadoParaRef.current = terminaEm;
    },
    [prepararAlarme, tocarBufferAlarme]
  );

  /** Som silencioso em volume praticamente zero durante o ciclo:
   * ajuda o navegador a manter a página viva com a tela apagada.
   * Não interfere na narração, que usa outro caminho de áudio; o
   * alarme toca por cima em volume moderado. */
  const iniciarSilencioso = useCallback(
    (faseAtual: 'atividade' | 'pausa') => {
      const ctx = obterCtx();
      if (!ctx || silenciosoRef.current) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 40;
        gain.gain.value = 0.0001;
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        silenciosoRef.current = { osc, gain };
      } catch {
        // sem áudio: o ciclo continua pelo relógio
      }
      try {
        if ('mediaSession' in navigator) {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: 'Foco e descanso',
            artist: 'Ofício Diário Reformado',
            album: faseAtual === 'pausa' ? 'Tempo de pausa' : 'Tempo de atividade',
          });
          navigator.mediaSession.playbackState = 'playing';
        }
      } catch {
        // metadados são um extra
      }
    },
    [obterCtx]
  );

  const pararSilencioso = useCallback(() => {
    try {
      silenciosoRef.current?.osc.stop();
    } catch {
      // já parou
    }
    silenciosoRef.current = null;
    try {
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none';
    } catch {
      // segue sem metadados
    }
  }, []);

  const salvar = useCallback((proximo: PomodoroPersistido) => {
    setEstado(proximo);
    try {
      localStorage.setItem(CHAVE, JSON.stringify(proximo));
    } catch {
      // sem armazenamento: vale só nesta visita
    }
  }, []);

  /** O alarme agendado já começou a soar para este término? Se o
   * relógio de áudio passou do início, ele soou ou está soando e
   * não deve tocar de novo. Se o sistema suspendeu a página antes,
   * o relógio de áudio não avançou e o alarme toca ao voltar. */
  const alarmeJaSoou = useCallback((terminaEm: number): boolean => {
    if (agendadoParaRef.current !== terminaEm) return false;
    const ctx = audioCtxRef.current;
    const inicio = inicioAlarmeCtxRef.current;
    if (!ctx || inicio == null) return false;
    return ctx.currentTime >= inicio - 0.05;
  }, []);

  /** Processa transições vencidas (inclusive as que venceram com o
   * app em segundo plano ou fechado) e devolve o estado corrigido. */
  const processarVencimentos = useCallback(
    (atual: PomodoroPersistido, comAviso: boolean): PomodoroPersistido => {
      let e = atual;
      let guard = 0;
      while ((e.fase === 'atividade' || e.fase === 'pausa') && e.terminaEm != null && Date.now() >= e.terminaEm && guard < 4) {
        guard += 1;
        const fim = e.terminaEm;
        const minutosAtras = Math.floor((Date.now() - fim) / 60000);
        if (e.fase === 'atividade') {
          const ciclos =
            e.ciclos.data === hojeIso()
              ? { data: e.ciclos.data, total: e.ciclos.total + 1 }
              : { data: hojeIso(), total: 1 };
          e = { ...e, ciclos, fase: 'pausa', terminaEm: fim + e.pausaMin * 60000 };
          fraseInicioRef.current = fim;
          if (comAviso) {
            if (e.somLigado && !alarmeJaSoou(fim)) tocarAlarmeAgora();
            void notificar('Foco e descanso', 'Tempo de pausa. Descanse com calma.');
            if (minutosAtras >= 1) {
              setAvisoCalmo(
                `O tempo de atividade terminou há ${minutosAtras} ${minutosAtras === 1 ? 'minuto' : 'minutos'}. Você já está na pausa.`
              );
            }
          }
        } else {
          e = { ...e, fase: 'ocioso', terminaEm: null, fasePausada: null, restantePausadoMs: 0 };
          if (comAviso) {
            if (e.somLigado && !alarmeJaSoou(fim)) tocarAlarmeAgora();
            void notificar('Foco e descanso', 'A pausa terminou. Comece outro ciclo quando quiser.');
            setAvisoCalmo(
              minutosAtras >= 1
                ? `A pausa terminou há ${minutosAtras} ${minutosAtras === 1 ? 'minuto' : 'minutos'}. Comece outro ciclo quando quiser.`
                : 'A pausa terminou. Comece outro ciclo quando quiser.'
            );
          }
        }
      }
      return e;
    },
    [alarmeJaSoou, tocarAlarmeAgora]
  );

  // Ao montar e ao voltar à aba, corrige o estado pelo relógio.
  useEffect(() => {
    const corrigido = processarVencimentos(estadoRef.current, true);
    if (corrigido !== estadoRef.current) salvar(corrigido);
    const aoVoltar = () => {
      if (document.visibilityState === 'visible') {
        setAgora(Date.now());
        const c = processarVencimentos(estadoRef.current, true);
        if (c !== estadoRef.current) salvar(c);
      }
    };
    document.addEventListener('visibilitychange', aoVoltar);
    return () => document.removeEventListener('visibilitychange', aoVoltar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Relógio da tela: recalcula a partir do horário de término.
  useEffect(() => {
    if (estado.fase !== 'atividade' && estado.fase !== 'pausa') return;
    const t = window.setInterval(() => {
      setAgora(Date.now());
      const c = processarVencimentos(estadoRef.current, true);
      if (c !== estadoRef.current) salvar(c);
    }, 500);
    return () => window.clearInterval(t);
  }, [estado.fase, processarVencimentos, salvar]);

  // Agenda o alarme no horário de término e mantém a página viva
  // durante o ciclo (som silencioso), quando a opção está ligada.
  useEffect(() => {
    if (
      (estado.fase === 'atividade' || estado.fase === 'pausa') &&
      estado.terminaEm != null
    ) {
      if (estado.somLigado) void agendarAlarme(estado.terminaEm);
      else pararFonteAlarme();
      if (estado.manterVivo) iniciarSilencioso(estado.fase);
      else pararSilencioso();
    } else {
      pararFonteAlarme();
      pararSilencioso();
    }
  }, [
    estado.fase,
    estado.terminaEm,
    estado.somLigado,
    estado.manterVivo,
    agendarAlarme,
    iniciarSilencioso,
    pararFonteAlarme,
    pararSilencioso,
  ]);

  // Ao sair da tela, para o som silencioso e o alarme agendado.
  useEffect(
    () => () => {
      pararFonteAlarme();
      pararSilencioso();
    },
    [pararFonteAlarme, pararSilencioso]
  );

  // Wake Lock opcional durante a atividade.
  useEffect(() => {
    let cancelado = false;
    const liberar = () => {
      wakeLockRef.current?.release().catch(() => {});
      wakeLockRef.current = null;
    };
    const pedir = async () => {
      try {
        const nav = navigator as Navigator & {
          wakeLock?: { request: (tipo: 'screen') => Promise<{ release: () => Promise<void> }> };
        };
        if (!nav.wakeLock) return;
        const lock = await nav.wakeLock.request('screen');
        if (cancelado) {
          await lock.release().catch(() => {});
          return;
        }
        wakeLockRef.current = lock;
      } catch {
        // sem Wake Lock neste aparelho: o ciclo continua igual
      }
    };
    if (estado.manterTela && estado.fase === 'atividade') {
      void pedir();
      const aoVoltar = () => {
        if (document.visibilityState === 'visible') void pedir();
      };
      document.addEventListener('visibilitychange', aoVoltar);
      return () => {
        cancelado = true;
        document.removeEventListener('visibilitychange', aoVoltar);
        liberar();
      };
    }
    liberar();
    return () => {
      cancelado = true;
    };
  }, [estado.manterTela, estado.fase]);

  const iniciarAtividade = useCallback(() => {
    void prepararAlarme();
    const e = estadoRef.current;
    setAvisoCalmo(null);
    fraseInicioRef.current = Date.now();
    salvar({
      ...e,
      fase: 'atividade',
      terminaEm: Date.now() + e.atividadeMin * 60000,
      fasePausada: null,
      restantePausadoMs: 0,
    });
  }, [salvar, prepararAlarme]);

  const aoIniciar = () => {
    const e = estadoRef.current;
    // 9a: a permissão de notificação é pedida ao iniciar o Pomodoro
    // pela primeira vez, com uma frase curta explicando para que serve.
    if (
      !e.notifPerguntado &&
      'Notification' in window &&
      Notification.permission === 'default'
    ) {
      setPedirNotif(true);
      return;
    }
    iniciarAtividade();
  };

  const responderNotif = async (ativar: boolean) => {
    setPedirNotif(false);
    salvar({ ...estadoRef.current, notifPerguntado: true });
    if (ativar && 'Notification' in window) {
      try {
        await Notification.requestPermission();
      } catch {
        // segue sem notificação
      }
    }
    iniciarAtividade();
  };

  const pausar = () => {
    pararFonteAlarme();
    const e = estadoRef.current;
    if ((e.fase !== 'atividade' && e.fase !== 'pausa') || e.terminaEm == null) return;
    salvar({
      ...e,
      fase: 'pausado',
      fasePausada: e.fase,
      restantePausadoMs: Math.max(0, e.terminaEm - Date.now()),
      terminaEm: null,
    });
  };

  const retomar = () => {
    void prepararAlarme();
    const e = estadoRef.current;
    if (e.fase !== 'pausado' || !e.fasePausada) return;
    fraseInicioRef.current = Date.now();
    salvar({
      ...e,
      fase: e.fasePausada,
      terminaEm: Date.now() + e.restantePausadoMs,
      fasePausada: null,
      restantePausadoMs: 0,
    });
  };

  const encerrar = () => {
    pararFonteAlarme();
    setAvisoCalmo(null);
    salvar({
      ...estadoRef.current,
      fase: 'ocioso',
      terminaEm: null,
      fasePausada: null,
      restantePausadoMs: 0,
    });
  };

  const restanteMs =
    estado.fase === 'pausado'
      ? estado.restantePausadoMs
      : estado.terminaEm != null
        ? Math.max(0, estado.terminaEm - agora)
        : estado.atividadeMin * 60000;

  const duracaoFaseMs =
    (estado.fase === 'pausa' || estado.fasePausada === 'pausa'
      ? estado.pausaMin
      : estado.atividadeMin) * 60000;
  const progresso =
    estado.fase === 'ocioso' ? 0 : Math.min(1, Math.max(0, 1 - restanteMs / duracaoFaseMs));

  const indiceFrase =
    estado.fase === 'pausa'
      ? Math.floor((agora - fraseInicioRef.current) / 25000) % FRASES_PAUSA.length
      : 0;
  const fraseAtual = FRASES_PAUSA[indiceFrase];

  const ciclosHoje = estado.ciclos.data === hojeIso() ? estado.ciclos.total : 0;

  return (
    <section className={cardClass}>
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        className="w-full flex items-center justify-between gap-3 text-left"
      >
        <span>
          <span className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100 block">
            Foco e descanso
          </span>
          <span className="text-sm text-stone-600 dark:text-stone-400 block">
            Trabalhe com atenção e descanse com oração, em ciclos calmos.
          </span>
        </span>
        <ChevronDown
          className={`w-5 h-5 shrink-0 text-stone-500 transition-transform ${aberto ? 'rotate-180' : ''}`}
        />
      </button>

      {aberto && (
        <div className="space-y-4 pt-1">
          {pedirNotif ? (
            <div className="rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900/50 p-4 space-y-3">
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                Posso avisar com uma notificação discreta quando o tempo
                terminar, mesmo com o aplicativo em segundo plano? Sem a
                permissão, o alarme toca com o aplicativo aberto ou ao
                voltar a ele.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void responderNotif(true)}
                  className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2"
                >
                  <Bell className="w-4 h-4" /> Ativar avisos
                </button>
                <button
                  type="button"
                  onClick={() => void responderNotif(false)}
                  className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 text-sm font-bold inline-flex items-center gap-2"
                >
                  <BellOff className="w-4 h-4" /> Agora não
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center space-y-2">
                <p className="text-xs uppercase tracking-[0.14em] font-bold text-stone-500 dark:text-stone-400">
                  {estado.fase === 'atividade' && 'Tempo de atividade'}
                  {estado.fase === 'pausa' && 'Tempo de pausa'}
                  {estado.fase === 'pausado' && 'Pausado'}
                  {estado.fase === 'ocioso' && 'Pronto para começar'}
                </p>
                <p className="text-5xl font-bold tabular-nums text-stone-950 dark:text-stone-50">
                  {formatarRestante(restanteMs)}
                </p>
                <div
                  className="h-2 rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progresso * 100)}
                >
                  <div
                    className="h-full bg-emerald-700 dark:bg-emerald-500 transition-[width] duration-500"
                    style={{ width: `${Math.round(progresso * 100)}%` }}
                  />
                </div>
                {estado.fase === 'atividade' && (
                  <p className="odr-foco-respira text-sm italic text-stone-600 dark:text-stone-300 pt-1">
                    Evite distrações
                  </p>
                )}
                {estado.fase === 'pausa' && (
                  <div key={indiceFrase} className="odr-frase-suave pt-1 space-y-2">
                    <p className="text-sm italic text-stone-600 dark:text-stone-300">
                      {fraseAtual.texto}
                    </p>
                    {fraseAtual.acao === 'hino' && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('salmos')}
                        className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Music className="w-3.5 h-3.5" /> Ouvir um salmo cantado
                      </button>
                    )}
                    {fraseAtual.acao === 'reflexao' && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('hoje')}
                        className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Coffee className="w-3.5 h-3.5" /> Ler a reflexão de hoje
                      </button>
                    )}
                  </div>
                )}
                {avisoCalmo && estado.fase !== 'atividade' && (
                  <p className="text-sm text-stone-600 dark:text-stone-400 pt-1">{avisoCalmo}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-stone-600 dark:text-stone-400 block">
                    Atividade
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {([25, 50] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        disabled={estado.fase !== 'ocioso'}
                        onClick={() => salvar({ ...estado, atividadeMin: m })}
                        className={`${botaoEscolha(estado.atividadeMin === m)} disabled:opacity-50`}
                      >
                        {m} min
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-stone-600 dark:text-stone-400 block">
                    Pausa
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {([5, 10] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        disabled={estado.fase !== 'ocioso'}
                        onClick={() => salvar({ ...estado, pausaMin: m })}
                        className={`${botaoEscolha(estado.pausaMin === m)} disabled:opacity-50`}
                      >
                        {m} min
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {estado.fase === 'ocioso' && (
                  <button
                    type="button"
                    onClick={aoIniciar}
                    className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <Play className="w-4 h-4" /> Começar
                  </button>
                )}
                {(estado.fase === 'atividade' || estado.fase === 'pausa') && (
                  <button
                    type="button"
                    onClick={pausar}
                    className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <Pause className="w-4 h-4" /> Pausar
                  </button>
                )}
                {estado.fase === 'pausado' && (
                  <button
                    type="button"
                    onClick={retomar}
                    className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <Play className="w-4 h-4" /> Continuar
                  </button>
                )}
                {estado.fase !== 'ocioso' && (
                  <button
                    type="button"
                    onClick={encerrar}
                    className="min-h-[44px] px-4 rounded-xl border border-stone-200 dark:border-slate-700 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <Square className="w-4 h-4" /> Encerrar
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <label className="flex items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={estado.manterTela}
                    onChange={(e) => salvar({ ...estado, manterTela: e.target.checked })}
                    className="w-4 h-4 accent-stone-800 dark:accent-stone-200"
                  />
                  <span>Manter a tela acesa durante a atividade</span>
                </label>
                <label className="flex items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={estado.somLigado}
                    onChange={(e) => salvar({ ...estado, somLigado: e.target.checked })}
                    className="w-4 h-4 accent-stone-800 dark:accent-stone-200"
                  />
                  <span>
                    Som do alarme ao fim de cada tempo ({estado.somLigado ? 'ligado' : 'desligado'})
                  </span>
                </label>
                <label className="flex items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={estado.manterVivo}
                    onChange={(e) => salvar({ ...estado, manterVivo: e.target.checked })}
                    className="w-4 h-4 accent-stone-800 dark:accent-stone-200"
                  />
                  <span>Manter o alarme ativo com a tela apagada</span>
                </label>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  Com esta opção, um som silencioso durante o ciclo ajuda o
                  navegador a não pausar o relógio com a tela apagada. Pode
                  gastar um pouco mais de bateria. Em alguns aparelhos o
                  sistema ainda pode suspender o aplicativo, e então o
                  alarme toca ao voltar.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      void (async () => {
                        await prepararAlarme();
                        pararFonteAlarme();
                        tocarAlarmeAgora();
                      })()
                    }
                    className="min-h-[40px] px-3.5 rounded-xl border border-stone-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Bell className="w-3.5 h-3.5" /> Testar o alarme
                  </button>
                </div>
              </div>

              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                {ciclosHoje > 0
                  ? `Hoje você concluiu ${ciclosHoje} ${ciclosHoje === 1 ? 'ciclo' : 'ciclos'} de atividade. Descanse sem culpa: o descanso também é dom de Deus.`
                  : 'Nenhum ciclo concluído hoje ainda. Comece quando estiver pronto, sem pressa.'}
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
};
