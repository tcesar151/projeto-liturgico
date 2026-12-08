// Fase 4 — Documentos confessionais históricos, disponíveis OFFLINE.
// Textos extraídos dos PDFs enviados pelo Tiago (Compêndio Confessional e
// 39 Artigos da Religião). Textos antigos (séculos XVI–XVII); as traduções
// em português são as dos PDFs enviados. Não inclui a "Harmonia das
// Confissões Reformadas" (Beeke & Ferguson, © 2006 Editora Cultura Cristã,
// obra moderna protegida): dela usa-se apenas a estrutura de tópicos, com
// trechos dos textos antigos — ver src/data/harmoniaTematica.ts.
// Os dois Sufrágios do Sínodo de Dordrecht não foram importados (juízos
// históricos do Sínodo, não confissões). A Compilação Temática de
// Westminster não foi importada separadamente: o seu conteúdo já está
// aqui (Confissão de Westminster + Catecismo Maior + Breve Catecismo).
// Geração: /tmp/fase4/parse_confissoes.py (não faz parte do repo).
// NÃO editar à mão: regenerar a partir dos .txt em /tmp/fase4/.

export interface ConfessionalDocSection {
  id: string;
  title: string;
  text: string;
}

export interface ConfessionalDoc {
  id: string;
  title: string;
  subtitle: string;
  category: 'credo' | 'confissao' | 'catecismo' | 'sinodo';
  source: string;
  note?: string;
  sections: ConfessionalDocSection[];
}

import { CONFESSIONAL_DOCS_A } from './confessionalDocsA';
import { CONFESSIONAL_DOCS_B } from './confessionalDocsB';
import { CONFESSIONAL_DOCS_C } from './confessionalDocsC';

export { CONFESSIONAL_DOCS_A, CONFESSIONAL_DOCS_B, CONFESSIONAL_DOCS_C };

export const CONFESSIONAL_DOCS: ConfessionalDoc[] = [
  ...CONFESSIONAL_DOCS_A,
  ...CONFESSIONAL_DOCS_B,
  ...CONFESSIONAL_DOCS_C,
];

export function getConfessionalDoc(id: string): ConfessionalDoc | null {
  return CONFESSIONAL_DOCS.find((d) => d.id === id) || null;
}

export function getConfessionalSection(
  docId: string,
  sectionId: string
): { doc: ConfessionalDoc; section: ConfessionalDocSection } | null {
  const doc = getConfessionalDoc(docId);
  if (!doc) return null;
  const section = doc.sections.find((s) => s.id === sectionId);
  if (!section) return null;
  return { doc, section };
}
