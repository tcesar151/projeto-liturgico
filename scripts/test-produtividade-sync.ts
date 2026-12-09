// Teste local (não vai para o PR como ficheiro do app) da regra de
// merge da Fase 5c: simula dados locais, dados na nuvem e conflitos.
// Corre com: node_modules/.bin/tsx scripts/test-produtividade-sync.ts
import {
  DEFAULT_PRODUTIVIDADE_STATE,
  EMPTY_PRODUTIVIDADE_META,
  mergeProdutividade,
  type ProdutividadeCloudDoc,
  type ProdutividadeMeta,
  type ProdutividadeState,
} from '../src/lib/produtividadeSync';

let failures = 0;
function check(name: string, cond: boolean, detail?: unknown) {
  if (cond) {
    console.log(`ok - ${name}`);
  } else {
    failures += 1;
    console.log(`FALHOU - ${name}`, detail ?? '');
  }
}

function cloudDoc(
  patch: Partial<ProdutividadeState>,
  sectionUpdatedAt: Record<string, number> = {}
): ProdutividadeCloudDoc {
  return {
    ...DEFAULT_PRODUTIVIDADE_STATE,
    ...patch,
    sectionUpdatedAt,
    updatedAt: new Date().toISOString(),
  };
}

function metaWith(ts: Record<string, number>): ProdutividadeMeta {
  return { sectionUpdatedAt: ts, lastSyncedAt: null };
}

const NOW = Date.now();

// 1. Só local (nuvem vazia/sem doc): nada se perde.
{
  const local: ProdutividadeState = {
    ...DEFAULT_PRODUTIVIDADE_STATE,
    prioridadesSemana: 'Preparar o culto de domingo',
    gastosEssenciaisSemana: 'Mercado R$ 200',
    pessoasOracao: [{ id: '1', nome: 'Maria', motivo: 'saúde', oradoHoje: true }],
  };
  const merged = mergeProdutividade(local, EMPTY_PRODUTIVIDADE_META, cloudDoc({}));
  check('1. local preservado sem nuvem', merged.state.prioridadesSemana === 'Preparar o culto de domingo');
  check('1. gastos preservados', merged.state.gastosEssenciaisSemana === 'Mercado R$ 200');
  check('1. pessoa de oração preservada', merged.state.pessoasOracao.length === 1);
}

// 2. Só nuvem (aparelho novo): vem tudo da nuvem.
{
  const cloud = cloudDoc(
    {
      prioridadesSemana: 'Estudar o catecismo',
      habitos: [
        ...DEFAULT_PRODUTIVIDADE_STATE.habitos,
        { id: 'custom-1', label: 'Ler um salmo à noite', feito: true },
      ],
      evangelizacao: [
        { id: 'e1', quem: 'João', situacao: 'vizinho', literaturas: '', motivosOracao: '', acoes: '' },
      ],
    },
    { planejamento: NOW, habitos: NOW, evangelizacao: NOW }
  );
  const merged = mergeProdutividade(DEFAULT_PRODUTIVIDADE_STATE, EMPTY_PRODUTIVIDADE_META, cloud);
  check('2. planejamento vem da nuvem', merged.state.prioridadesSemana === 'Estudar o catecismo');
  check('2. hábito criado na nuvem vem', merged.state.habitos.some((h) => h.id === 'custom-1'));
  check('2. evangelização vem da nuvem', merged.state.evangelizacao.length === 1);
}

// 3. Conflito direto por secção: vence o carimbo mais recente, por secção.
{
  const local: ProdutividadeState = {
    ...DEFAULT_PRODUTIVIDADE_STATE,
    prioridadesSemana: 'Local mais recente',
    pessoasOracao: [{ id: '1', nome: 'Local', motivo: '', oradoHoje: false }],
  };
  const cloud = cloudDoc(
    {
      prioridadesSemana: 'Nuvem mais antiga',
      pessoasOracao: [{ id: '2', nome: 'Nuvem', motivo: '', oradoHoje: false }],
    },
    { planejamento: NOW - 10000, oracao: NOW + 10000 }
  );
  const merged = mergeProdutividade(local, metaWith({ planejamento: NOW, oracao: NOW - 10000 }), cloud);
  check('3. planejamento: local mais recente vence', merged.state.prioridadesSemana === 'Local mais recente');
  check('3. oração: nuvem mais recente vence', merged.state.pessoasOracao[0]?.nome === 'Nuvem');
}

// 4. Sem carimbos nos dois lados: união das listas, nada se perde.
{
  const local: ProdutividadeState = {
    ...DEFAULT_PRODUTIVIDADE_STATE,
    prioridadesSemana: 'Só no local',
    pessoasOracao: [{ id: '1', nome: 'Ana', motivo: '', oradoHoje: false }],
    resolucoesAnteriores: ['Orar pela família'],
  };
  const cloud = cloudDoc({
    leiturasSemana: 'Só na nuvem',
    pessoasOracao: [{ id: '2', nome: 'Pedro', motivo: '', oradoHoje: false }],
    resolucoesAnteriores: ['Ler o Salmo 1'],
  });
  const merged = mergeProdutividade(local, EMPTY_PRODUTIVIDADE_META, cloud);
  check('4. texto local não vazio preservado', merged.state.prioridadesSemana === 'Só no local');
  check('4. texto da nuvem preenche campo vazio', merged.state.leiturasSemana === 'Só na nuvem');
  check(
    '4. pessoas: união dos dois lados',
    merged.state.pessoasOracao.length === 2 &&
      merged.state.pessoasOracao.some((p) => p.nome === 'Ana') &&
      merged.state.pessoasOracao.some((p) => p.nome === 'Pedro')
  );
  check(
    '4. resoluções anteriores: união',
    merged.state.resolucoesAnteriores.length === 2
  );
}

// 5. Mesmo hábito nos dois lados, marcado só num: conta como feito.
{
  const local: ProdutividadeState = {
    ...DEFAULT_PRODUTIVIDADE_STATE,
    habitos: [{ id: 'oficio', label: 'Ofício Diário (manhã)', feito: true }],
  };
  const cloud = cloudDoc({
    habitos: [
      { id: 'oficio', label: 'Ofício Diário (manhã)', feito: false },
      { id: 'custom-9', label: 'Caminhar', feito: false },
    ],
  });
  const merged = mergeProdutividade(local, EMPTY_PRODUTIVIDADE_META, cloud);
  const oficio = merged.state.habitos.find((h) => h.id === 'oficio');
  check('5. hábito marcado num lado conta como feito', oficio?.feito === true);
  check('5. hábito só da nuvem entra', merged.state.habitos.some((h) => h.id === 'custom-9'));
}

// 6. Nuvem mais recente numa secção apaga o que o local tinha nessa
// secção (propagação de remoção) sem tocar nas outras secções.
{
  const local: ProdutividadeState = {
    ...DEFAULT_PRODUTIVIDADE_STATE,
    pessoasOracao: [{ id: '1', nome: 'Removida na nuvem', motivo: '', oradoHoje: false }],
    prioridadesSemana: 'Local',
  };
  const cloud = cloudDoc({ pessoasOracao: [] }, { oracao: NOW, planejamento: NOW - 5000 });
  const merged = mergeProdutividade(local, metaWith({ oracao: NOW - 5000, planejamento: NOW }), cloud);
  check('6. remoção na nuvem propaga (secção mais recente)', merged.state.pessoasOracao.length === 0);
  check('6. outra secção local intacta', merged.state.prioridadesSemana === 'Local');
}

// 7. Hábito criado pelo usuário sobrevive ao merge (id custom-).
{
  const local: ProdutividadeState = {
    ...DEFAULT_PRODUTIVIDADE_STATE,
    habitos: [...DEFAULT_PRODUTIVIDADE_STATE.habitos, { id: 'custom-123', label: 'Jejuar às sextas', feito: false }],
  };
  const cloud = cloudDoc({}, { habitos: NOW });
  const merged = mergeProdutividade(local, metaWith({ habitos: NOW - 1000 }), cloud);
  check(
    '7. nuvem mais recente sem o hábito custom: hábito some (regra por secção)',
    !merged.state.habitos.some((h) => h.id === 'custom-123')
  );
}

console.log(failures === 0 ? '\nTodos os testes passaram.' : `\n${failures} teste(s) falharam.`);
process.exit(failures === 0 ? 0 : 1);
