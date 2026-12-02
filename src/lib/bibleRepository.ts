import { PSALM_COLLECTS } from '../data/psalms';
import {
  BiblicalReading,
  BiblicalReadingKind,
  BiblicalReference,
  LocalBibleDataset,
  ResolvedBibleVerse,
} from '../data/types';
import { extractPsalmNumbersFromReferences, parseBibleReferences } from './bibleParser';

export const POST_READING_LITURGICAL_RESPONSE =
  'Bendito seja o Senhor por Sua eterna Palavra. Concede-nos, ó Deus, sabedoria para compreendê-la e graça para cumpri-la em amor. Amém.';

export const BIBLE_NOT_FOUND_MESSAGE =
  'Texto da leitura não encontrado na Bíblia local. Verifique o arquivo ou a referência bíblica.';

const COLLECT_NOT_REGISTERED = 'Coleta não cadastrada';

let cachedDataset: LocalBibleDataset | null = null;
let inflightLoad: Promise<LocalBibleDataset> | null = null;

export async function loadLocalBible(): Promise<LocalBibleDataset> {
  if (cachedDataset) return cachedDataset;
  if (inflightLoad) return inflightLoad;

  inflightLoad = (async () => {
    const resp = await fetch('/data/biblia-ara.json');
    if (!resp.ok) {
      throw new Error(`Falha ao carregar a Bíblia local (${resp.status})`);
    }
    const json = (await resp.json()) as LocalBibleDataset;
    cachedDataset = json;
    return json;
  })();

  try {
    return await inflightLoad;
  } finally {
    inflightLoad = null;
  }
}

export function getCachedLocalBible(): LocalBibleDataset | null {
  return cachedDataset;
}

export function resolveBiblicalReference(
  dataset: LocalBibleDataset,
  ref: BiblicalReference
): ResolvedBibleVerse[] {
  const book = dataset[ref.bookCode];
  if (!book || !book.chapters) return [];

  const verses: ResolvedBibleVerse[] = [];
  const bookName = book.name || ref.bookName;

  for (const range of ref.ranges) {
    const chKey = String(range.chapter);
    const chapterMap = book.chapters[chKey];
    if (!chapterMap) continue;

    const verseNums = Object.keys(chapterMap)
      .map(Number)
      .filter((n) => !Number.isNaN(n) && n > 0)
      .sort((a, b) => a - b);

    for (const vNum of verseNums) {
      if (range.startVerse !== undefined && vNum < range.startVerse) continue;
      if (range.endVerse !== undefined && vNum > range.endVerse) continue;
      const text = chapterMap[String(vNum)];
      if (text) {
        verses.push({
          bookCode: ref.bookCode,
          bookName,
          chapter: range.chapter,
          verse: vNum,
          text,
        });
      }
    }
  }

  return verses;
}

export function getPsalmCollectsByNumbers(
  psalmNumbers: number[],
  customCollects?: Record<number, string>
): { psalm: number; title: string; collect: string }[] {
  return psalmNumbers.map((psalm) => {
    const custom = customCollects?.[psalm]?.trim();
    if (custom) {
      return {
        psalm,
        title: `Coleta do Salmo ${psalm}`,
        collect: custom,
      };
    }
    const registered = PSALM_COLLECTS.find((c) => c.psalm === psalm);
    if (registered && registered.collect.trim().length > 0) {
      return {
        psalm,
        title: registered.title || `Coleta do Salmo ${psalm}`,
        collect: registered.collect.trim(),
      };
    }
    return {
      psalm,
      title: `Coleta do Salmo ${psalm}`,
      collect: COLLECT_NOT_REGISTERED,
    };
  });
}

export function buildBiblicalReading(params: {
  id: string;
  kind: BiblicalReadingKind;
  label: string;
  referenceText: string;
  dataset: LocalBibleDataset | null;
  references?: BiblicalReference[];
  customPsalmCollects?: Record<number, string>;
}): BiblicalReading {
  const refs = params.references ?? parseBibleReferences(params.referenceText);
  const firstCode = refs[0]?.bookCode || '';
  const verses: ResolvedBibleVerse[] = [];

  if (params.dataset && refs.length > 0) {
    for (const r of refs) {
      verses.push(...resolveBiblicalReference(params.dataset, r));
    }
  }

  const available = verses.length > 0;
  const psalmNumbers = extractPsalmNumbersFromReferences(refs);
  const psalmCollects =
    psalmNumbers.length > 0
      ? getPsalmCollectsByNumbers(psalmNumbers, params.customPsalmCollects)
      : undefined;

  return {
    id: params.id,
    kind: params.kind,
    label: params.label,
    referenceText: params.referenceText,
    bookCode: firstCode,
    references: refs,
    verses,
    available,
    errorMessage: available ? undefined : BIBLE_NOT_FOUND_MESSAGE,
    psalmNumbers: psalmNumbers.length > 0 ? psalmNumbers : undefined,
    psalmCollects,
  };
}

export function resolveReadingListFromText(
  dataset: LocalBibleDataset | null,
  text: string,
  kind: BiblicalReadingKind,
  labelPrefix: string,
  customPsalmCollects?: Record<number, string>
): BiblicalReading[] {
  if (!text.trim()) return [];

  // Split by `;` only when multiple distinct readings exist, keeping same-book continuations intact
  const refs = parseBibleReferences(text);
  if (refs.length === 0) {
    return [
      buildBiblicalReading({
        id: `${kind}-0`,
        kind,
        label: labelPrefix,
        referenceText: text.trim(),
        dataset,
        references: [],
        customPsalmCollects,
      }),
    ];
  }

  // Group contiguous references sharing the same bookCode if helpful, or emit each parsed reference cleanly
  return refs.map((ref, idx) =>
    buildBiblicalReading({
      id: `${kind}-${idx}-${ref.bookCode}-${ref.startChapter}`,
      kind,
      label: refs.length > 1 ? `${labelPrefix} ${idx + 1}` : labelPrefix,
      referenceText: ref.raw,
      dataset,
      references: [ref],
      customPsalmCollects,
    })
  );
}
