export type SeasonId = 'advento' | 'natal' | 'epifania' | 'quaresma' | 'pascoa' | 'comum';

export type LiturgicalColorId = 'navy' | 'gold' | 'purple' | 'green' | 'crimson';

export interface Prayer {
  id: string;
  number: number;
  title: string;
  categoryId: string;
  category: string;
  content: string;
}

export interface OfficeSection {
  title: string;
  content: string;
}

export interface Office {
  id: string;
  group: 'diario' | 'semana' | 'estacao' | 'familia';
  season?: SeasonId;
  weekday?: string;
  timeOfDay?: 'manha' | 'meio-dia' | 'noite';
  subtitle?: string;
  liturgicalColor?: string;
  title: string;
  pageStart: number;
  /** Músicas sugeridas para o ofício (links verificados; nunca
   * substituem hinos já mapeados). Fase 5b: catecismo cantado no
   * culto familiar. */
  musicLinks?: { title: string; url: string }[];
  sections: OfficeSection[];
}

export interface PsalmCollect {
  psalm: number;
  title: string;
  collect: string;
}

export interface PsalmReadingDay {
  month: 1 | 2;
  day: number;
  morning: string;
  evening: string;
}

export interface PsalmTheme {
  theme: string;
  psalms: string;
}

export interface PsalmHymn {
  hymn: string;
  psalm: string;
}

export interface Creed {
  id: string;
  title: string;
  category: 'ecumenico' | 'reformado' | 'sazonal' | 'fundamental';
  content: string;
}

export interface LectionaryWeekday {
  day: string;
  ano1: string;
  ano2: string;
  raw?: string;
}

export interface LectionaryEntry {
  id: string;
  season: SeasonId;
  color: string;
  weekTitle: string;
  dateWindow?: string;
  collect?: string;
  anoA?: string;
  anoB?: string;
  anoC?: string;
  catechism?: string;
  confession?: string;
  responsiveReading?: string;
  weekdays: LectionaryWeekday[];
  extraContent?: string;
}

export interface LiturgyModel {
  id: string;
  title: string;
  subtitle?: string;
  category: 'culto' | 'sacramentos' | 'ordenacao' | 'pastoral' | 'ocasioes' | 'orientacoes';
  content: string;
}

export interface DevotionalGuideItem {
  id: string;
  title: string;
  category: 'sobre' | 'culto_familiar' | 'pratica' | 'leituras_tematicas';
  content: string;
  /** Músicas sugeridas para o momento (links verificados; não substitui o hino mapeado). */
  musicLinks?: { title: string; url: string }[];
}

export interface VerseRangeSpec {
  chapter: number;
  startVerse?: number;
  endVerse?: number;
}

export interface BiblicalReference {
  raw: string;
  bookCode: string;
  bookName: string;
  startChapter: number;
  endChapter?: number;
  ranges: VerseRangeSpec[];
}

export interface ResolvedBibleVerse {
  bookCode: string;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
}

export type BiblicalReadingKind = 'lecionario' | 'salmo' | 'inline';

export interface BiblicalReading {
  id: string;
  kind: BiblicalReadingKind;
  label: string;
  referenceText: string;
  bookCode: string;
  references: BiblicalReference[];
  verses: ResolvedBibleVerse[];
  available: boolean;
  errorMessage?: string;
  psalmNumbers?: number[];
  psalmCollects?: { psalm: number; title: string; collect: string }[];
}

export interface LocalBibleBook {
  name: string;
  chapters: Record<string, Record<string, string>>;
}

export type LocalBibleDataset = Record<string, LocalBibleBook>;

