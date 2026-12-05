import { CREEDS } from '../data/creeds';
import { DEVOTIONAL_GUIDES } from '../data/devotionalGuides';
import { LECTIONARY_ENTRIES } from '../data/lectionary';
import { LITURGY_MODELS } from '../data/liturgies';
import { DAILY_AND_WEEKLY_OFFICES } from '../data/officesDailyAndWeekly';
import { SEASONAL_OFFICES } from '../data/officesSeasonal';
import { PRAYERS, SICK_PRAYERS } from '../data/prayers';
import { PSALM_COLLECTS, PSALM_THEMES } from '../data/psalms';
import { CONFESSIONAL_DOCUMENT_GROUPS } from './confessionalLinks';

export type SearchResultType =
  | 'oracao'
  | 'oficio'
  | 'salmo'
  | 'credo'
  | 'liturgia'
  | 'lecionario'
  | 'guia';

export interface SearchResult {
  id: string;
  type: SearchResultType;
  typeLabel: string;
  title: string;
  subtitle: string;
  snippet: string;
  targetId: string;
}

function normalizeStr(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function makeSnippet(text: string, normQuery: string): string {
  const norm = normalizeStr(text);
  const idx = norm.indexOf(normQuery);
  if (idx === -1) return text.slice(0, 140).trim() + (text.length > 140 ? '…' : '');
  const start = Math.max(0, idx - 45);
  const end = Math.min(text.length, idx + normQuery.length + 95);
  return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
}

export function globalSearch(rawQuery: string, limit = 40): SearchResult[] {
  const q = rawQuery.trim();
  if (!q) return [];

  const results: SearchResult[] = [];
  const normQ = normalizeStr(q);

  // Check if user searched by prayer number (e.g. "23" or "#23")
  const numMatch = q.match(/^#?(\d{1,3})$/);
  const exactNum = numMatch ? Number(numMatch[1]) : null;

  // 1. Prayers (#1-82)
  for (const p of PRAYERS) {
    if (
      (exactNum !== null && p.number === exactNum) ||
      normalizeStr(p.title).includes(normQ) ||
      normalizeStr(p.category).includes(normQ) ||
      normalizeStr(p.content).includes(normQ)
    ) {
      results.push({
        id: `res-oracao-${p.id}`,
        type: 'oracao',
        typeLabel: `Oração #${p.number}`,
        title: p.title,
        subtitle: p.category,
        snippet: makeSnippet(p.content, normQ),
        targetId: p.id,
      });
    }
  }

  // 1b. Sick Prayers
  for (const sp of SICK_PRAYERS) {
    if (
      normalizeStr(sp.title).includes(normQ) ||
      normalizeStr(sp.content).includes(normQ)
    ) {
      results.push({
        id: `res-sick-${sp.id}`,
        type: 'oracao',
        typeLabel: 'Ministério aos Doentes',
        title: sp.title,
        subtitle: sp.category,
        snippet: makeSnippet(sp.content, normQ),
        targetId: sp.id,
      });
    }
  }

  // 2. Psalm Collects (1-150) & Thematic index
  if (exactNum !== null && exactNum >= 1 && exactNum <= 150) {
    const col = PSALM_COLLECTS.find((c) => c.psalm === exactNum);
    if (col) {
      results.push({
        id: `res-salmo-${col.psalm}`,
        type: 'salmo',
        typeLabel: `Salmo ${col.psalm}`,
        title: col.title,
        subtitle: 'Coleta baseada no Salmo',
        snippet: col.collect.slice(0, 140) + (col.collect.length > 140 ? '…' : ''),
        targetId: String(col.psalm),
      });
    }
  } else {
    for (const col of PSALM_COLLECTS) {
      const label = `salmo ${col.psalm}`;
      if (
        label.includes(normQ) ||
        normalizeStr(col.collect).includes(normQ)
      ) {
        results.push({
          id: `res-salmo-${col.psalm}`,
          type: 'salmo',
          typeLabel: `Salmo ${col.psalm}`,
          title: col.title,
          subtitle: 'Coleta dos Salmos',
          snippet: makeSnippet(col.collect, normQ),
          targetId: String(col.psalm),
        });
      }
    }
    for (const th of PSALM_THEMES) {
      if (normalizeStr(th.theme).includes(normQ)) {
        results.push({
          id: `res-theme-${th.theme}`,
          type: 'salmo',
          typeLabel: 'Tema nos Salmos',
          title: th.theme,
          subtitle: `Salmos: ${th.psalms}`,
          snippet: `Índice temático dos Salmos para ${th.theme}: ${th.psalms}.`,
          targetId: th.psalms.match(/\d+/)?.[0] || '1',
        });
      }
    }
  }

  // 3. Offices (Daily, Weekly, Family, Seasonal)
  for (const off of [...DAILY_AND_WEEKLY_OFFICES, ...SEASONAL_OFFICES]) {
    const joinedSections = off.sections.map((s) => `${s.title}\n${s.content}`).join('\n');
    if (
      normalizeStr(off.title).includes(normQ) ||
      (off.subtitle && normalizeStr(off.subtitle).includes(normQ)) ||
      normalizeStr(joinedSections).includes(normQ)
    ) {
      results.push({
        id: `res-oficio-${off.id}`,
        type: 'oficio',
        typeLabel: off.group === 'estacao' ? 'Ofício Sazonal' : off.group === 'semana' ? 'Ofício Semanal' : 'Ofício Diário',
        title: off.title,
        subtitle: off.liturgicalColor || off.subtitle || 'Ofício Litúrgico',
        snippet: makeSnippet(joinedSections, normQ),
        targetId: off.id,
      });
    }
  }

  // 4. Creeds
  for (const cr of CREEDS) {
    if (normalizeStr(cr.title).includes(normQ) || normalizeStr(cr.content).includes(normQ)) {
      results.push({
        id: `res-credo-${cr.id}`,
        type: 'credo',
        typeLabel: 'Afirmação de Fé',
        title: cr.title,
        subtitle: 'Credos e Confissões',
        snippet: makeSnippet(cr.content, normQ),
        targetId: cr.id,
      });
    }
  }

  // 5. Liturgies
  for (const lit of LITURGY_MODELS) {
    if (normalizeStr(lit.title).includes(normQ) || normalizeStr(lit.content).includes(normQ)) {
      results.push({
        id: `res-liturgia-${lit.id}`,
        type: 'liturgia',
        typeLabel: 'Modelo de Liturgia',
        title: lit.title,
        subtitle: 'Liturgias Reformadas',
        snippet: makeSnippet(lit.content, normQ),
        targetId: lit.id,
      });
    }
  }

  // 6. Lectionary
  for (const lec of LECTIONARY_ENTRIES) {
    const body = lec.extraContent || '';
    if (normalizeStr(lec.weekTitle).includes(normQ) || normalizeStr(body).includes(normQ)) {
      results.push({
        id: `res-lecionario-${lec.id}`,
        type: 'lecionario',
        typeLabel: 'Lecionário',
        title: lec.weekTitle,
        subtitle: `${lec.color} ${lec.dateWindow || ''}`.trim(),
        snippet: makeSnippet(body || lec.weekTitle, normQ),
        targetId: lec.id,
      });
    }
  }

  // 7. Devotional Guides + Entendendo o Calendário + Documentos Confessionais
  const calendarGuideText =
    'Entendendo o Calendário Litúrgico Ciclo da Fé Advento Natal Epifania Quaresma Semana Santa Páscoa Pentecostes Tempo Comum Significado das Cores Litúrgicas Azul-marinho Branco Dourado Roxo Vermelho Verde Santificar o tempo história da redenção';
  if (normalizeStr(calendarGuideText).includes(normQ)) {
    results.push({
      id: 'res-guia-entendendo-calendario',
      type: 'guia',
      typeLabel: 'Guia Litúrgico',
      title: 'Entendendo o Calendário Litúrgico',
      subtitle: 'O Ciclo da Fé e Cores Litúrgicas',
      snippet: 'Guia pedagógico sobre o Ciclo da Fé, as cores litúrgicas e a santificação do tempo na história da redenção.',
      targetId: 'entendendo-calendario',
    });
  }

  for (const grp of CONFESSIONAL_DOCUMENT_GROUPS) {
    const joined = `${grp.title} ${grp.description} ${grp.links.map((l) => l.title).join(' ')}`;
    if (normalizeStr(joined).includes(normQ)) {
      results.push({
        id: `res-conf-${grp.id}`,
        type: 'credo',
        typeLabel: 'Documento Confessional',
        title: grp.title,
        subtitle: 'Biblioteca Confessional (Texto Completo)',
        snippet: grp.description,
        targetId: grp.id,
      });
    }
  }

  for (const g of DEVOTIONAL_GUIDES) {
    if (normalizeStr(g.title).includes(normQ) || normalizeStr(g.content).includes(normQ)) {
      results.push({
        id: `res-guia-${g.id}`,
        type: 'guia',
        typeLabel: 'Guia Devocional',
        title: g.title,
        subtitle: 'Instruções e Leituras',
        snippet: makeSnippet(g.content, normQ),
        targetId: g.id,
      });
    }
  }

  const seenIds = new Set<string>();
  const uniqueResults: SearchResult[] = [];
  for (const item of results) {
    if (seenIds.has(item.id)) continue;
    seenIds.add(item.id);
    uniqueResults.push(item);
    if (uniqueResults.length >= limit) break;
  }
  return uniqueResults;
}
