export interface ParsedLiturgySection {
  id: string;
  title: string;
  content: string;
  isGroupHeader?: boolean;
}

const KNOWN_EXACT_SECTION_HEADINGS = new Set([
  'CHAMADA À ADORAÇÃO',
  'CONTRIÇÃO',
  'CONTRIÇÃO E INTERCESSÃO',
  'CONTRIÇÃO [E INTERCESSÃO]',
  'ABSOLVIÇÃO',
  'OFERTÓRIO',
  'SERMÃO',
  'EDIFICAÇÃO',
  'GRATIDÃO',
  'DIVISÃO DE CLASSES E ESTUDO BÍBLICO',
  'CELEBRAÇÃO DA SANTA CEIA',
  'ORAÇÃO FINAL',
  'ORAÇÃO FINAL, AFIRMAÇÃO DE FÉ E ENVIO',
  'BÊNÇÃO APOSTÓLICA',
  'BENÇÃO APOSTÓLICA',
  'AMÉM TRÍPLICE',
  'AVISOS',
  'ENVIO',
  'ORAÇÃO SILENCIOSA',
  'ABERTURA',
  'INTRODUÇÃO',
  'INTRODUÇÃO À CELEBRAÇÃO',
  'AS PROMESSAS DA ALIANÇA',
  'AS OBRIGAÇÕES DA ALIANÇA',
  'POR QUE BATIZAR AS CRIANÇAS?',
  'MAIS SOBRE O BATISMO',
  'ORAÇÃO INICIAL',
  'ADMINISTRAÇÃO DO BATISMO',
  'ORAÇÃO DE AGRADECIMENTO',
  'PROFISSÃO PÚBLICA DE FÉ',
  'BATISMO',
  'O SACRAMENTO DO BATISMO',
  'RECEPÇÃO PELA CONGREGAÇÃO',
  'BÊNÇÃO FINAL',
  'SAUDAÇÃO E INVOCAÇÃO',
  'INTIMAÇÃO À CONGREGAÇÃO',
  'LEITURA DAS ESCRITURAS E REFLEXÃO',
  'MEDITAÇÃO',
  'PERGUNTAS AOS NOIVOS (CONSENTIMENTO)',
  'TROCA DAS ALIANÇAS E VOTOS',
  'ORAÇÃO E BÊNÇÃO NUPCIAL',
  'DECLARAÇÃO DO CASAMENTO',
  'PERGUNTAS CATEQUÉTICAS E EXORTAÇÃO',
  'ANTES DO FUNERAL (VELÓRIO OU NA CASA)',
  'NA IGREJA (OU LOCAL DO FUNERAL)',
  'NO CEMITÉRIO',
  'ANTIGO TESTAMENTO',
  'SALMOS',
  'NOVO TESTAMENTO',
  'FORMA BREVE',
  'NOTA TEOLÓGICA SOBRE UNÇÃO COM ÓLEO',
  'Dicas Gerais de Postura e Organização',
  'Notas Rápidas',
  'Hino Final',
  'HINO FINAL',
  'COMO USAR ESTE MATERIAL?',
  '7. Edificação',
]);

function isSectionHeadingLine(line: string, prevLineBlank: boolean): boolean {
  const t = line.trim();
  if (!t || t.length > 96) return false;

  // Exclude speaker labels, rubrics, bullets, quotes, Scripture verses
  if (
    t.startsWith('[') ||
    t.startsWith('(') ||
    t.startsWith('•') ||
    t.startsWith('-') ||
    t.startsWith('♪') ||
    t.startsWith('»') ||
    t.startsWith('«') ||
    t.startsWith('“') ||
    t.startsWith('"') ||
    t.startsWith('>')
  ) {
    return false;
  }

  // Never split numbered candidate questions (`1. Você confessa...?`) or Scripture verse lists (`1. Salmo 23 — "..."`)
  if (t.endsWith('?') && /^\d+\./.test(t)) return false;
  if (/^\d+\.\s+[^\n]*—/.test(t)) return false;

  // Speaker lines are content, not top-level section breaks
  if (
    /^(?:Ministro|Congregação|Todos|Oficiante|Dirigente|Pastor|Presbítero|Leitor|Povo|Noivo|Noiva|Pais|Candidato|Resposta|Oração final|Afirmação de fé|Envio|Oração de louvor|Oração de dedicação|Declaração|Bênção)\s*(?:\([^)]+\))?:/i.test(
      t
    )
  ) {
    return false;
  }

  const cleanNoColon = t.replace(/:$/, '').trim();
  const cleanNoPunct = cleanNoColon.replace(/\.$/, '').trim();
  if (KNOWN_EXACT_SECTION_HEADINGS.has(cleanNoColon) || KNOWN_EXACT_SECTION_HEADINGS.has(cleanNoPunct)) {
    return true;
  }

  // `❖ ABERTURA`
  if (/^❖\s+/.test(t)) return true;

  // `PARTE 1 – A PALAVRA`, `FORMA COM IMPOSIÇÃO DE MÃOS (...)`
  if (/^(?:PARTE\s+\d+|FORMA\s+[A-ZÀ-Ú]+)/i.test(t)) return true;

  // Roman numerals: `I. ABERTURA`, `II. Doutrina do Sacramento`, `III. AUTOEXAME`
  if (/^(?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)\.\s+[A-ZÀ-Ú]/.test(t)) return true;

  // `01 - Liturgia da Palavra:`
  if (/^\d{2}\s*[-–]\s*[A-ZÀ-Ú]/.test(t)) return true;

  // Numbered major section titles: `1. PRELÚDIO E CHAMADA À ADORAÇÃO` or `1. Pré-lúdio e Preparação` (short, no trailing period)
  if (/^\d{1,2}\.\s+[A-ZÀ-Ú]{3,}/.test(t) && !/[.!?]$/.test(t)) return true;
  if (
    prevLineBlank &&
    /^\d{1,2}\.\s+[A-ZÀ-Ú][^\n]{2,64}$/.test(t) &&
    !/[.!?]$/.test(t) &&
    !/\([^)]*Salmo|Hino|Espiritual/i.test(t)
  ) {
    return true;
  }

  // Short standalone ALL-CAPS headings (e.g. `AFIRMAÇÃO DE FÉ PARA A DEDICAÇÃO DO TEMPLO`)
  if (
    cleanNoColon.length >= 4 &&
    cleanNoColon.length <= 78 &&
    cleanNoColon === cleanNoColon.toUpperCase() &&
    /[A-ZÀ-Ú]{3,}/.test(cleanNoColon) &&
    !/[.!?]$/.test(cleanNoColon)
  ) {
    return true;
  }

  return false;
}

function formatHeadingTitle(raw: string): string {
  return raw
    .replace(/^❖\s*/, '')
    .replace(/:$/, '')
    .trim();
}

export function parseLiturgySections(content: string, fallbackTitle = 'Ordem Litúrgica'): ParsedLiturgySection[] {
  const lines = content.split('\n');
  const sections: ParsedLiturgySection[] = [];
  let currentTitle: string | null = null;
  let currentLines: string[] = [];

  const flush = () => {
    const joined = currentLines.join('\n').trim();
    if (!currentTitle && !joined) return;
    const title = currentTitle || fallbackTitle;
    sections.push({
      id: `sec-${sections.length + 1}`,
      title,
      content: joined,
      isGroupHeader: joined.length === 0 && !/^\d{1,2}\.\s+/.test(title),
    });
    currentLines = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    const prevBlank = i === 0 || lines[i - 1].trim() === '';

    if (isSectionHeadingLine(trimmed, prevBlank)) {
      if (currentTitle !== null || currentLines.some((l) => l.trim().length > 0)) {
        flush();
      }
      currentTitle = formatHeadingTitle(trimmed);
    } else {
      currentLines.push(line);
    }
  }

  flush();

  if (sections.length === 0) {
    return [{ id: 'sec-1', title: fallbackTitle, content: content.trim() }];
  }

  return sections;
}
