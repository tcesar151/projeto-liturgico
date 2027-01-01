// Auditoria da fase 1 do Lecionário Reformado Anual.
// Rodar com: npx tsx scripts/auditoria-lecionario-anual.ts
// Gera anos reais de Páscoa média, tarde e muito cedo, mais um ano de
// 53 semanas, e confere cobertura, carga, eixos, trechos e âncoras.
import { DIAS_LECIONARIO_ANUAL, SEMANAS_LECIONARIO_ANUAL } from "../src/data/lecionarioAnual";
import { gerarAnoLecionarioAnual, pascoa } from "../src/lib/lecionarioAnualCalendario";

let falhas = 0;
const conferir = (ok: boolean, msg: string) => {
  console.log(`${ok ? "ok  " : "FALHA"} ${msg}`);
  if (!ok) falhas++;
};

// Ano-modelo
conferir(SEMANAS_LECIONARIO_ANUAL.length === 52, "52 semanas no ano-modelo");
conferir(DIAS_LECIONARIO_ANUAL.length === 364, "364 dias no ano-modelo");
conferir(DIAS_LECIONARIO_ANUAL.every((d) => d.eixo.length > 0), "eixo declarado nos 364 dias");
conferir(
  DIAS_LECIONARIO_ANUAL.every((d) => d.trechoConfessional.referencia.length > 0),
  "trecho confessional por referência nos 364 dias",
);
const cargasModelo = DIAS_LECIONARIO_ANUAL.map((d) => d.totalVersiculos);
conferir(
  Math.min(...cargasModelo) >= 60 && Math.max(...cargasModelo) <= 130,
  `carga do ano-modelo entre 60 e 130 (mínima ${Math.min(...cargasModelo)}, máxima ${Math.max(...cargasModelo)})`,
);
// Livros do Antigo na porção da manhã e do Novo na da noite, pela abreviatura.
const livrosAntigo = new Set(DIAS_LECIONARIO_ANUAL.map((d) => d.manha[1].referencia.split(" ")[0]));
const livrosNovo = new Set(DIAS_LECIONARIO_ANUAL.map((d) => d.noite[0].referencia.split(" ")[0]));
console.log(`     abreviaturas do Antigo na cobertura: ${livrosAntigo.size}; do Novo: ${livrosNovo.size}`);

const anos: Array<[number, string]> = [
  [2026, "Páscoa média, 28/03/2027"],
  [2029, "Páscoa tarde, 21/04/2030"],
  [2034, "Páscoa muito cedo, 25/03/2035"],
  [2027, "ano de 53 semanas, Páscoa 16/04/2028"],
];

for (const [ano, rotulo] of anos) {
  const dias = gerarAnoLecionarioAnual(ano);
  console.log(`\nAdvento de ${ano} (${rotulo}); Páscoa gerada: ${new Date(pascoa(ano + 1)).toISOString().slice(0, 10)}`);
  conferir(dias.length === 364 || dias.length === 371, `${dias.length} dias no ano real`);
  const cobertura = dias.filter((d) => !d.flutuante).flatMap((d) => d.diasModelo);
  const conjunto = new Set(cobertura);
  conferir(
    cobertura.length === 364 && conjunto.size === 364,
    "cobertura integral: cada dia-modelo uma única vez, sem cortar nem repetir capítulo do Antigo",
  );
  const cargas = dias.map((d) => d.cargaEstimada);
  const media = cargas.reduce((a, b) => a + b, 0) / cargas.length;
  conferir(
    Math.max(...cargas) <= 140,
    `carga diária estimada: média ${media.toFixed(1)}, mínima ${Math.min(...cargas)}, máxima ${Math.max(...cargas)}`,
  );
  const flutuantes = dias.filter((d) => d.flutuante).length;
  console.log(`     dias flutuantes de releitura: ${flutuantes}`);
  for (const ancora of ["Semana Mundial de Oração", "Reforma Protestante", "Dia da Igreja Perseguida"]) {
    const achados = dias.filter((d) => d.ancora === ancora);
    conferir(achados.length > 0, `âncora ${ancora}: ${achados[0]?.data ?? "ausente"}`);
  }
  const reforma = dias.find((d) => d.ancora === "Reforma Protestante");
  if (reforma) {
    const t = Date.parse(reforma.data);
    const out31 = Date.UTC(ano + 1, 9, 31);
    conferir(t <= out31 && out31 < t + 7 * 86400000, "semana da Reforma contém 31 de outubro");
  }
}

console.log(falhas === 0 ? "\nAuditoria aprovada." : `\nAuditoria com ${falhas} falha(s).`);
process.exit(falhas === 0 ? 0 : 1);
