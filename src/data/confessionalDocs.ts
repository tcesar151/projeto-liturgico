// Fase 4 — Documentos confessionais históricos, disponíveis OFFLINE.
// Textos antigos (séculos XVI–XVII), em português, do Compêndio
// Confessional e dos 39 Artigos da Religião.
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
  category: 'credo' | 'confissao' | 'catecismo' | 'sinodo' | 'declaracao';
  source: string;
  note?: string;
  sections: ConfessionalDocSection[];
}

import { CONFESSIONAL_DOCS_A } from './confessionalDocsA';
import { CONFESSIONAL_DOCS_B } from './confessionalDocsB';
import { CONFESSIONAL_DOCS_C } from './confessionalDocsC';
import { CONFESSIONAL_DOCS_D } from './confessionalDocsD';
import {
  CATECISMO_ANGLICANO_1662,
  CATECISMO_ANGLICANO_1662_SECTIONS,
} from './catecismoAnglicano1662';

export { CONFESSIONAL_DOCS_A, CONFESSIONAL_DOCS_B, CONFESSIONAL_DOCS_C, CONFESSIONAL_DOCS_D };

// Fase 6 — Catecismo Anglicano (1662) como documento confessional offline,
// para que os excertos da Harmonia Temática abram o texto integral.
const CATECISMO_ANGLICANO_DOC: ConfessionalDoc = {
  id: CATECISMO_ANGLICANO_1662.id,
  title: CATECISMO_ANGLICANO_1662.title,
  subtitle: 'Livro de Oração Comum (1662)',
  category: 'catecismo',
  source: CATECISMO_ANGLICANO_1662.source,
  sections: CATECISMO_ANGLICANO_1662_SECTIONS,
};

export const CONFESSIONAL_DOCS: ConfessionalDoc[] = [
  ...CONFESSIONAL_DOCS_A,
  ...CONFESSIONAL_DOCS_B,
  ...CONFESSIONAL_DOCS_C,
  ...CONFESSIONAL_DOCS_D,
  CATECISMO_ANGLICANO_DOC,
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
