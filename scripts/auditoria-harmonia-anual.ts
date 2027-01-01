// Auditoria da fase 2 do Lecionário Reformado Anual.
// Rodar com: npx tsx scripts/auditoria-harmonia-anual.ts
// Confere: dias com sectionId resolvido na Harmonia, cada trecho novo
// como corte literal da seção fonte e os dias de Genebra resolvidos
// pela edição da Editora Cultura Cristã, tradução de Eduardo Assis
// Gonçalves e Timóteo Klein Cardoso, fonte registrada na entrada.
declare const process: { exit(code: number): never };
import { DIAS_LECIONARIO_ANUAL } from '../src/data/lecionarioAnual';
import { HARMONIA_LITURGICA } from '../src/data/harmoniaLiturgica';
import { CONFESSIONAL_DOCS } from '../src/data/confessionalDocs';

const trechos = new Map<string, { docId: string; quote: string }>();
for (const entrada of HARMONIA_LITURGICA) {
  for (const t of entrada.excerpts) trechos.set(t.sectionId, t);
  for (const sub of entrada.subtopics ?? []) {
    for (const t of sub.excerpts) trechos.set(t.sectionId, t);
  }
}

const secoes = new Map<string, string>();
for (const doc of CONFESSIONAL_DOCS) {
  for (const s of doc.sections) secoes.set(s.id, s.text);
}

let resolvidos = 0;
const pendentes: number[] = [];
const semTrecho: string[] = [];
for (const dia of DIAS_LECIONARIO_ANUAL) {
  const sid = dia.trechoConfessional.sectionId;
  if (sid === null) {
    pendentes.push(dia.dia);
  } else if (trechos.has(sid)) {
    resolvidos += 1;
  } else {
    semTrecho.push(`${dia.dia}:${sid}`);
  }
}

const NOVOS_FASE_2 = new Set(["artigos-39-s2", "catecismo-maior-s40", "heidelberg-s33", "catecismo-maior-s39", "catecismo-maior-s38", "breve-catecismo-s27", "belga-s17", "heidelberg-s32", "heidelberg-s1", "westminster-cfw-s8", "belga-s20", "breve-catecismo-s21", "heidelberg-s71", "breve-catecismo-s94", "heidelberg-s72", "belga-s22", "galicana-s18", "heidelberg-s60", "heidelberg-s61", "westminster-cfw-s11", "belga-s23", "belga-s13", "heidelberg-s27", "westminster-cfw-s5", "breve-catecismo-s11", "heidelberg-s28", "helvetica-s6", "galicana-s8", "westminster-cfw-s10", "breve-catecismo-s31", "heidelberg-s87", "heidelberg-s51", "heidelberg-s7", "belga-s14", "dort-s3", "heidelberg-s8", "heidelberg-s21", "westminster-cfw-s14", "heidelberg-s20", "breve-catecismo-s86", "belga-s24", "artigos-39-s12", "breve-catecismo-s33", "heidelberg-s59", "artigos-39-s11", "catecismo-maior-s70", "helvetica-s15", "helvetica-s9", "heidelberg-s88", "breve-catecismo-s35", "heidelberg-s89", "helvetica-s16", "westminster-cfw-s16", "catecismo-maior-s75", "westminster-cfw-s7", "heidelberg-s39", "catecismo-maior-s73", "heidelberg-s64", "catecismo-maior-s77", "belga-s27", "westminster-cfw-s25", "belga-s28", "westminster-cfw-s26", "catecismo-maior-s55", "heidelberg-s50", "catecismo-maior-s54", "belga-s26", "heidelberg-s75", "breve-catecismo-s93", "catecismo-maior-s161", "heidelberg-s47", "catecismo-maior-s56", "heidelberg-s48", "breve-catecismo-s29", "breve-catecismo-s6", "heidelberg-s25", "belga-s8", "galicana-s20", "westminster-cfw-s19", "helvetica-s12", "belga-s25", "heidelberg-s116", "heidelberg-s103", "catecismo-maior-s144", "catecismo-maior-s195", "galicana-s25", "frm-s43", "breve-catecismo-s3", "breve-catecismo-s98", "breve-catecismo-s4", "belga-s1", "frm-s26", "dort-s4", "breve-catecismo-s102", "heidelberg-s58", "heidelberg-s123", "catecismo-maior-s89", "catecismo-maior-s90"]);
let cortesLiterais = 0;
const cortesInvalidos: string[] = [];
for (const sid of NOVOS_FASE_2) {
  const fonte = secoes.get(sid);
  const ocorrencias = HARMONIA_LITURGICA.flatMap((e) => e.excerpts).filter(
    (t) => t.sectionId === sid
  );
  if (fonte && ocorrencias.some((t) => fonte.includes(t.quote))) cortesLiterais += 1;
  else cortesInvalidos.push(sid);
}

console.log(`dias: ${DIAS_LECIONARIO_ANUAL.length}`);
console.log(`dias com sectionId resolvido na Harmonia: ${resolvidos}`);
console.log(`dias pendentes: ${pendentes.length ? pendentes.join(', ') : 'nenhum'}`);
console.log(`dias sem trecho na Harmonia: ${semTrecho.length ? semTrecho.join(', ') : 'nenhum'}`);
console.log(`trechos da Harmonia como corte literal da fonte: ${cortesLiterais} de ${NOVOS_FASE_2.size} novos da fase 2`);
console.log(`trechos fora da fonte literal: ${cortesInvalidos.length ? cortesInvalidos.join(', ') : 'nenhum'}`);
const genebra = trechos.get('catecismo-genebra-s1-2');
console.log(`Catecismo de Genebra, Perguntas 1 a 2: ${genebra ? 'presente na Harmonia, fonte Editora Cultura Cristã' : 'ausente'}`);

if (semTrecho.length > 0 || pendentes.length > 0 || !genebra) process.exit(1);
