// Produtividade — Fase 5 (Planner Escritura e Vida 2027).
//
// Planejamento semanal/mensal, hábitos, pessoas e motivos de oração,
// resolução espiritual do dia e plano de evangelização pessoal.
// A ênfase é sempre oração pelos outros e resoluções espirituais —
// não é uma agenda de tarefas comum.
//
// Os dados ficam salvos neste aparelho (localStorage). Quando o login
// (Firebase/Google) estiver configurado, a tela sugere entrar para
// salvar e sincronizar — sem obrigar. Fase 5c: com login, os dados
// também sincronizam no Firestore (usuarios/{uid}/produtividade/atual),
// com merge por secção (ver src/lib/produtividadeSync.ts). Sem login
// ou sem internet, tudo continua só no aparelho, como antes.

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Heart, Plus, Trash2, X } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { FirebaseLoginButton } from './FirebaseLoginButton';
import { LoginHint } from './LoginHint';
import { PomodoroOrante } from './PomodoroOrante';
import { getFirebaseDb } from '../lib/firebase';
import {
  FIELD_SECTION,
  fetchCloudProdutividade,
  loadLocalProdutividade,
  loadLocalProdutividadeMeta,
  mergeProdutividade,
  migrateLegacyProdutividadeMeta,
  produtividadeSyncSignature,
  saveLocalProdutividade,
  saveLocalProdutividadeMeta,
  uploadCloudProdutividade,
  type ProdutividadeMeta,
  type ProdutividadeState,
  type ProdutividadeSyncStatus,
} from '../lib/produtividadeSync';

const inputClass =
  'w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-[#FBF9F5] dark:bg-slate-900 text-sm text-stone-900 dark:text-stone-100';
const cardClass =
  'rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white dark:bg-[#111A27] p-4 sm:p-5 space-y-3';

export const ProdutividadeView: React.FC = () => {
  const { account, firebaseConfigured, setActiveTab, setMaisSection } = useAppState();
  const [state, setState] = useState<ProdutividadeState>(loadLocalProdutividade);
  const [meta, setMeta] = useState<ProdutividadeMeta>(loadLocalProdutividadeMeta);
  const [syncStatus, setSyncStatus] = useState<ProdutividadeSyncStatus>('local');
  // Quantas vezes já se tentou (de novo) buscar a nuvem — usado para
  // tentar outra vez quando a internet volta.
  const [reloadTick, setReloadTick] = useState(0);
  // uid cuja nuvem já foi lida e mesclada; enquanto for diferente do
  // uid logado, nada é enviado (para não sobrescrever a nuvem antes
  // do merge).
  const cloudReadyUid = useRef<string | null>(null);
  // Assinatura do último conteúdo enviado com sucesso (evita reenvios).
  const lastUploadedSignature = useRef<string | null>(null);
  // Referências sempre atuais, para os callbacks assíncronos da nuvem
  // lerem o estado mais recente sem fechar sobre um render antigo.
  const stateRef = useRef(state);
  stateRef.current = state;
  const metaRef = useRef(meta);
  metaRef.current = meta;

  // Migração (Fase 5c, uma vez): dados locais antigos, sem carimbos,
  // recebem o carimbo da hora atual nas secções com conteúdo.
  useEffect(() => {
    const migrated = migrateLegacyProdutividadeMeta(stateRef.current, metaRef.current);
    if (migrated) {
      saveLocalProdutividadeMeta(migrated);
      setMeta(migrated);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ao entrar com Google, busca a nuvem e mescla com o local (o merge
  // nunca apaga um lado inteiro — ver produtividadeSync.ts). Ao sair,
  // volta ao modo só local; os dados locais ficam intactos.
  useEffect(() => {
    if (!account) {
      cloudReadyUid.current = null;
      setSyncStatus('local');
      return;
    }
    const uid = account.uid;
    if (cloudReadyUid.current === uid) return;
    const db = getFirebaseDb();
    if (!db) {
      cloudReadyUid.current = uid;
      setSyncStatus('local');
      return;
    }
    setSyncStatus('carregando');
    let cancelled = false;
    fetchCloudProdutividade(db, uid)
      .then((cloud) => {
        if (cancelled) return;
        if (cloud) {
          const merged = mergeProdutividade(stateRef.current, metaRef.current, cloud);
          setState(merged.state);
          setMeta(merged.meta);
        }
        cloudReadyUid.current = uid;
        setSyncStatus('sincronizado');
      })
      .catch(() => {
        if (cancelled) return;
        // Sem internet ou sem permissão: segue só com o local e tenta
        // de novo quando a internet voltar (ver o ouvinte 'online').
        setSyncStatus('offline');
      });
    return () => {
      cancelled = true;
    };
  }, [account, reloadTick]);

  // Quando a internet volta, tenta a sincronização outra vez.
  useEffect(() => {
    const onOnline = () => {
      if (account) setReloadTick((t) => t + 1);
    };
    const onOffline = () => {
      setSyncStatus((prev) => (prev === 'sincronizado' ? 'offline' : prev));
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [account]);

  // Grava no aparelho a cada mudança (offline-first, como antes) e,
  // quando logado e com a nuvem já lida, envia à nuvem com atraso,
  // para não escrever a cada toque. Falha de rede nunca bloqueia o
  // uso local.
  useEffect(() => {
    saveLocalProdutividade(state);
    saveLocalProdutividadeMeta(meta);
    if (!account || cloudReadyUid.current !== account.uid) return;
    const db = getFirebaseDb();
    if (!db) return;
    const signature = produtividadeSyncSignature(state, meta);
    if (signature === lastUploadedSignature.current) return;
    setSyncStatus('sincronizando');
    const t = window.setTimeout(() => {
      uploadCloudProdutividade(db, account.uid, state, meta)
        .then(() => {
          lastUploadedSignature.current = produtividadeSyncSignature(state, meta);
          setMeta((prev) => {
            const next = { ...prev, lastSyncedAt: Date.now() };
            saveLocalProdutividadeMeta(next);
            return next;
          });
          setSyncStatus('sincronizado');
        })
        .catch(() => {
          setSyncStatus('offline');
        });
    }, 2000);
    return () => window.clearTimeout(t);
  }, [account, state, meta]);
  const [novoHabito, setNovoHabito] = useState('');
  const [novaPessoaNome, setNovaPessoaNome] = useState('');
  const [novaPessoaMotivo, setNovaPessoaMotivo] = useState('');
  const [novoEvangelizacao, setNovoEvangelizacao] = useState({
    quem: '',
    situacao: '',
    literaturas: '',
    motivosOracao: '',
    acoes: '',
  });

  // Cada edição carimba a secção alterada (para o merge com a nuvem).
  const update = <K extends keyof ProdutividadeState>(key: K, value: ProdutividadeState[K]) => {
    const section = FIELD_SECTION[key];
    setState((prev) => ({ ...prev, [key]: value }));
    setMeta((prev) => ({
      ...prev,
      sectionUpdatedAt: { ...prev.sectionUpdatedAt, [section]: Date.now() },
    }));
  };

  const oradosHoje = useMemo(
    () => state.pessoasOracao.filter((p) => p.oradoHoje).length,
    [state.pessoasOracao]
  );

  const salvarResolucao = () => {
    const texto = state.resolucaoHoje.trim();
    if (!texto) return;
    update('resolucoesAnteriores', [texto, ...state.resolucoesAnteriores].slice(0, 30));
    update('resolucaoHoje', '');
  };

  return (
    <div className="space-y-6 pb-8 max-w-2xl">
      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
        Organização da semana a serviço da oração: ore pelos outros, defina uma
        resolução espiritual concreta para hoje e acompanhe as pessoas que você
        deseja evangelizar. “Ide, portanto, fazei discípulos de todas as nações”
        (Mateus 28.19).
      </p>

      {/* Fase 5c: indicador discreto de sincronização — só quando logado.
          Deslogado, o aviso continua sendo o LoginHint de cada secção. */}
      {account && (
        <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
          {syncStatus === 'sincronizado' && 'Sincronizado na sua conta Google.'}
          {syncStatus === 'sincronizando' && 'Sincronizando…'}
          {syncStatus === 'carregando' && 'A buscar o seu planejamento guardado…'}
          {syncStatus === 'offline' &&
            'Sem ligação à nuvem — salvo só neste aparelho. Sincroniza quando a internet voltar.'}
          {syncStatus === 'erro' &&
            'Não foi possível sincronizar — salvo só neste aparelho.'}
          {syncStatus === 'local' && 'Salvo só neste aparelho.'}
        </p>
      )}

      {!account && (
        <section className={cardClass}>
          <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
            Salve seu planejamento
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Por enquanto, tudo fica salvo só neste aparelho. Faça login para não
            perder seu planejamento ao trocar de celular.
          </p>
          <FirebaseLoginButton />
          {firebaseConfigured && (
            <button
              type="button"
              onClick={() => {
                // Fase 5b: esta tela também vive na aba principal, por isso
                // navega primeiro para Mais e só então abre Configurações.
                setActiveTab('mais');
                setMaisSection('configuracoes');
              }}
              className="text-xs font-bold underline decoration-stone-400/75 underline-offset-2"
            >
              Ver opções de conta em Configurações
            </button>
          )}
        </section>
      )}

      {/* Fase 17 — Pomodoro orante: foco e descanso em ciclos calmos.
          Fica antes do planejamento, sem alterar hábitos, gastos nem
          a sincronização. */}
      <PomodoroOrante />

      {/* Planejamento semanal */}
      <section className={cardClass}>
        <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
          Planejamento da semana
        </h2>
        <label className="block space-y-1">
          <span className="text-xs font-bold text-stone-600 dark:text-stone-400">Prioridades</span>
          <textarea
            value={state.prioridadesSemana}
            onChange={(e) => update('prioridadesSemana', e.target.value)}
            rows={3}
            className={inputClass}
            placeholder="O que é mais importante nesta semana?"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-xs font-bold text-stone-600 dark:text-stone-400">Leituras da semana</span>
          <textarea
            value={state.leiturasSemana}
            onChange={(e) => update('leiturasSemana', e.target.value)}
            rows={2}
            className={inputClass}
            placeholder="Leituras bíblicas e livros para esta semana"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-xs font-bold text-stone-600 dark:text-stone-400">
            Gastos essenciais dessa semana
          </span>
          <textarea
            value={state.gastosEssenciaisSemana}
            onChange={(e) => update('gastosEssenciaisSemana', e.target.value)}
            rows={2}
            className={inputClass}
            placeholder="Contas, mercado, transporte e outros gastos essenciais desta semana"
          />
        </label>
        <LoginHint />
      </section>

      {/* Hábitos */}
      <section className={cardClass}>
        <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
          Hábitos mais importantes
        </h2>
        <div className="space-y-2">
          {state.habitos.map((h) => (
            <div key={h.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  update(
                    'habitos',
                    state.habitos.map((x) => (x.id === h.id ? { ...x, feito: !x.feito } : x))
                  )
                }
                className="flex-1 min-w-0 min-h-[44px] px-3 rounded-xl border border-stone-200 dark:border-slate-700 flex items-center gap-3 text-left text-sm font-medium"
              >
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                    h.feito ? 'bg-emerald-700 border-emerald-700 text-white' : 'border-stone-300 dark:border-slate-600'
                  }`}
                >
                  {h.feito && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className={h.feito ? 'line-through text-stone-400' : ''}>{h.label}</span>
              </button>
              {h.id.startsWith('custom-') && (
                <button
                  type="button"
                  aria-label={`Remover hábito ${h.label}`}
                  title="Remover hábito"
                  onClick={() =>
                    update(
                      'habitos',
                      state.habitos.filter((x) => x.id !== h.id)
                    )
                  }
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-stone-200 dark:border-slate-700 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <input
            value={novoHabito}
            onChange={(e) => setNovoHabito(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && novoHabito.trim()) {
                update('habitos', [
                  ...state.habitos,
                  { id: `custom-${Date.now()}`, label: novoHabito.trim(), feito: false },
                ]);
                setNovoHabito('');
              }
            }}
            placeholder="Novo hábito (ex.: ler um salmo à noite)"
            className={inputClass}
          />
          <button
            type="button"
            disabled={!novoHabito.trim()}
            onClick={() => {
              update('habitos', [
                ...state.habitos,
                { id: `custom-${Date.now()}`, label: novoHabito.trim(), feito: false },
              ]);
              setNovoHabito('');
            }}
            className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-40"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar hábito</span>
          </button>
        </div>
        <LoginHint />
      </section>

      {/* Pessoas e motivos de oração */}
      <section className={cardClass}>
        <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
          Pessoas e motivos de oração
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Ore pelos outros todos os dias. Hoje você já orou por {oradosHoje} de{' '}
          {state.pessoasOracao.length} {state.pessoasOracao.length === 1 ? 'pessoa' : 'pessoas'}.
        </p>
        <LoginHint />
        <div className="space-y-2">
          {state.pessoasOracao.map((p) => (
            <div
              key={p.id}
              className="flex items-start gap-3 rounded-xl border border-stone-200 dark:border-slate-700 px-3 py-2.5"
            >
              <button
                type="button"
                aria-label={p.oradoHoje ? 'Marcar como não orado' : 'Marcar como orado hoje'}
                onClick={() =>
                  update(
                    'pessoasOracao',
                    state.pessoasOracao.map((x) => (x.id === p.id ? { ...x, oradoHoje: !x.oradoHoje } : x))
                  )
                }
                className={`mt-0.5 shrink-0 ${p.oradoHoje ? 'text-rose-600' : 'text-stone-400'}`}
              >
                <Heart className={`w-5 h-5 ${p.oradoHoje ? 'fill-current' : ''}`} />
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-stone-900 dark:text-stone-100">{p.nome}</p>
                {p.motivo && (
                  <p className="text-xs text-stone-500 dark:text-stone-400">{p.motivo}</p>
                )}
              </div>
              <button
                type="button"
                aria-label={`Remover ${p.nome}`}
                onClick={() =>
                  update(
                    'pessoasOracao',
                    state.pessoasOracao.filter((x) => x.id !== p.id)
                  )
                }
                className="text-stone-400 hover:text-stone-700 shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          {state.pessoasOracao.length === 0 && (
            <p className="text-sm text-stone-500">Nenhuma pessoa adicionada ainda.</p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <input
            value={novaPessoaNome}
            onChange={(e) => setNovaPessoaNome(e.target.value)}
            placeholder="Nome da pessoa"
            className={inputClass}
          />
          <input
            value={novaPessoaMotivo}
            onChange={(e) => setNovaPessoaMotivo(e.target.value)}
            placeholder="Motivo de oração"
            className={inputClass}
          />
          <button
            type="button"
            disabled={!novaPessoaNome.trim()}
            onClick={() => {
              update('pessoasOracao', [
                ...state.pessoasOracao,
                {
                  id: `${Date.now()}`,
                  nome: novaPessoaNome.trim(),
                  motivo: novaPessoaMotivo.trim(),
                  oradoHoje: false,
                },
              ]);
              setNovaPessoaNome('');
              setNovaPessoaMotivo('');
            }}
            className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-40"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar</span>
          </button>
        </div>
      </section>

      {/* Resolução espiritual do dia */}
      <section className={cardClass}>
        <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
          Resolução espiritual de hoje
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Uma prática concreta para hoje: labor, família, missão e santificação
          pelos meios de graça.
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={state.resolucaoHoje}
            onChange={(e) => update('resolucaoHoje', e.target.value)}
            placeholder="Ex.: orar pela minha família antes do trabalho"
            className={inputClass}
          />
          <button
            type="button"
            onClick={salvarResolucao}
            disabled={!state.resolucaoHoje.trim()}
            className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold disabled:opacity-40"
          >
            Guardar
          </button>
        </div>
        {state.resolucoesAnteriores.length > 0 && (
          <ul className="space-y-1.5 pt-1">
            {state.resolucoesAnteriores.map((r, i) => (
              <li key={i} className="text-sm text-stone-700 dark:text-stone-300">
                • {r}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Plano de evangelização pessoal */}
      <section className={cardClass}>
        <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
          Meu plano de evangelização
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 italic">
          Lembre-se: a conversão é obra soberana do Espírito Santo. Ore sem cessar,
          confie na eficácia da Palavra e caminhe em obediência amorosa.
        </p>
        <LoginHint />
        <div className="space-y-2">
          {state.evangelizacao.map((e) => (
            <div key={e.id} className="rounded-xl border border-stone-200 dark:border-slate-700 p-3 space-y-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-stone-900 dark:text-stone-100">{e.quem}</p>
                <button
                  type="button"
                  aria-label={`Remover ${e.quem}`}
                  onClick={() =>
                    update(
                      'evangelizacao',
                      state.evangelizacao.filter((x) => x.id !== e.id)
                    )
                  }
                  className="text-stone-400 hover:text-stone-700 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {e.situacao && <p className="text-xs text-stone-600 dark:text-stone-400">Situação: {e.situacao}</p>}
              {e.literaturas && <p className="text-xs text-stone-600 dark:text-stone-400">Literaturas: {e.literaturas}</p>}
              {e.motivosOracao && <p className="text-xs text-stone-600 dark:text-stone-400">Oração: {e.motivosOracao}</p>}
              {e.acoes && <p className="text-xs text-stone-600 dark:text-stone-400">Ações: {e.acoes}</p>}
            </div>
          ))}
          {state.evangelizacao.length === 0 && (
            <p className="text-sm text-stone-500">Nenhuma pessoa no plano ainda.</p>
          )}
        </div>
        <div className="grid grid-cols-1 gap-2 pt-1">
          <input
            value={novoEvangelizacao.quem}
            onChange={(e) => setNovoEvangelizacao({ ...novoEvangelizacao, quem: e.target.value })}
            placeholder="1. Quem desejo evangelizar"
            className={inputClass}
          />
          <input
            value={novoEvangelizacao.situacao}
            onChange={(e) => setNovoEvangelizacao({ ...novoEvangelizacao, situacao: e.target.value })}
            placeholder="2. Situação atual da pessoa"
            className={inputClass}
          />
          <input
            value={novoEvangelizacao.literaturas}
            onChange={(e) => setNovoEvangelizacao({ ...novoEvangelizacao, literaturas: e.target.value })}
            placeholder="3. Literaturas cristãs que darei"
            className={inputClass}
          />
          <input
            value={novoEvangelizacao.motivosOracao}
            onChange={(e) => setNovoEvangelizacao({ ...novoEvangelizacao, motivosOracao: e.target.value })}
            placeholder="4. Motivos de oração"
            className={inputClass}
          />
          <input
            value={novoEvangelizacao.acoes}
            onChange={(e) => setNovoEvangelizacao({ ...novoEvangelizacao, acoes: e.target.value })}
            placeholder="5. Ações realizadas"
            className={inputClass}
          />
          <button
            type="button"
            disabled={!novoEvangelizacao.quem.trim()}
            onClick={() => {
              update('evangelizacao', [...state.evangelizacao, { id: `${Date.now()}`, ...novoEvangelizacao }]);
              setNovoEvangelizacao({ quem: '', situacao: '', literaturas: '', motivosOracao: '', acoes: '' });
            }}
            className="min-h-[44px] px-4 rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-40"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar ao plano</span>
          </button>
        </div>
      </section>
    </div>
  );
};
