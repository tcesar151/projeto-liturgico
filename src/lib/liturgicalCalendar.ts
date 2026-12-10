import { MOVABLE_DATES_TABLE } from '../data/lectionary';
import { PSALM_READING_PLAN } from '../data/psalms';
import { LiturgicalColorId, PsalmReadingDay, SeasonId } from '../data/types';

export interface LiturgicalDayInfo {
  date: Date;
  isoDate: string;
  formattedDate: string;
  weekdayName: string;
  weekdayId: 'domingo' | 'segunda' | 'terca' | 'quarta' | 'quinta' | 'sexta' | 'sabado';
  season: SeasonId;
  seasonName: string;
  colorId: LiturgicalColorId;
  colorName: string;
  liturgicalYear: 'A' | 'B' | 'C';
  dailyCycleYear: 1 | 2;
  weekTitle: string;
  isBibleSunday: boolean;
  seasonalOfficeId: string;
  lectionaryId: string;
  psalmPlanDay: PsalmReadingDay;
  psalmPlanMonth: 1 | 2;
}

export interface SeasonThemeTokens {
  id: SeasonId;
  colorId: LiturgicalColorId;
  name: string;
  colorLabel: string;
  primaryHex: string;
  darkPrimaryHex: string;
  softBgClass: string;
  textAccentClass: string;
  borderAccentClass: string;
  badgeDotClass: string;
}

export const SEASON_THEMES: Record<LiturgicalColorId, SeasonThemeTokens> = {
  navy: {
    id: 'advento',
    colorId: 'navy',
    name: 'Tempo do Advento',
    colorLabel: 'Azul-marinho',
    primaryHex: '#1E3A5F',
    darkPrimaryHex: '#93C5FD',
    softBgClass: 'bg-[#1E3A5F]/8 dark:bg-sky-950/60',
    textAccentClass: 'text-[#1E3A5F] dark:text-sky-300',
    borderAccentClass: 'border-[#1E3A5F]/20 dark:border-sky-800/50',
    badgeDotClass: 'bg-[#1E3A5F] dark:bg-sky-400',
  },
  gold: {
    id: 'natal',
    colorId: 'gold',
    name: 'Branco e Dourado',
    colorLabel: 'Branco e Dourado',
    primaryHex: '#9A7214',
    darkPrimaryHex: '#FBBF24',
    softBgClass: 'bg-amber-500/10 dark:bg-amber-950/40',
    textAccentClass: 'text-[#8F680E] dark:text-amber-300',
    borderAccentClass: 'border-amber-600/25 dark:border-amber-700/40',
    badgeDotClass: 'bg-[#B48418] dark:bg-amber-400',
  },
  purple: {
    id: 'quaresma',
    colorId: 'purple',
    name: 'Tempo da Quaresma',
    colorLabel: 'Roxo',
    primaryHex: '#5B21B6',
    darkPrimaryHex: '#C4B5FD',
    softBgClass: 'bg-purple-800/8 dark:bg-purple-950/50',
    textAccentClass: 'text-[#5B21B6] dark:text-purple-300',
    borderAccentClass: 'border-purple-700/20 dark:border-purple-700/40',
    badgeDotClass: 'bg-[#5B21B6] dark:bg-purple-400',
  },
  green: {
    id: 'comum',
    colorId: 'green',
    name: 'Tempo Comum',
    colorLabel: 'Verde',
    primaryHex: '#166534',
    darkPrimaryHex: '#6EE7B7',
    softBgClass: 'bg-emerald-800/8 dark:bg-emerald-950/45',
    textAccentClass: 'text-[#166534] dark:text-emerald-300',
    borderAccentClass: 'border-emerald-800/20 dark:border-emerald-700/40',
    badgeDotClass: 'bg-[#166534] dark:bg-emerald-400',
  },
  crimson: {
    id: 'pascoa',
    colorId: 'crimson',
    name: 'Festa Litúrgica',
    colorLabel: 'Vermelho',
    primaryHex: '#991B1B',
    darkPrimaryHex: '#FCA5A5',
    softBgClass: 'bg-red-800/8 dark:bg-red-950/45',
    textAccentClass: 'text-[#991B1B] dark:text-red-300',
    borderAccentClass: 'border-red-800/20 dark:border-red-700/40',
    badgeDotClass: 'bg-[#991B1B] dark:bg-red-400',
  },
};

function normalizeDate(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0, 0);
}

function addDays(d: Date, days: number): Date {
  const res = new Date(d);
  res.setDate(res.getDate() + days);
  return normalizeDate(res);
}

function diffDays(a: Date, b: Date): number {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcA - utcB) / 86400000);
}

export function computeEaster(year: number): Date {
  const entry = MOVABLE_DATES_TABLE.find((m) => m.year === year);
  if (entry) {
    const [dd, mm] = entry.pascoa.split('/').map(Number);
    return new Date(year, mm - 1, dd, 12, 0, 0, 0);
  }
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

export function computeAdvent1(year: number): Date {
  const entry = MOVABLE_DATES_TABLE.find((m) => m.year === year);
  if (entry) {
    const [dd, mm] = entry.advento1.split('/').map(Number);
    return new Date(year, mm - 1, dd, 12, 0, 0, 0);
  }
  // Nearest Sunday to Nov 30 (between Nov 27 and Dec 3)
  const nov30 = new Date(year, 10, 30, 12, 0, 0, 0);
  const dow = nov30.getDay(); // 0 = Sun
  const offset = dow <= 3 ? -dow : 7 - dow;
  return addDays(nov30, offset);
}

/**
 * Dia da Bíblia is always observed on the 2nd Sunday of December (between Dec 8 and Dec 14).
 */
export function computeBibleSunday(year: number): Date {
  const dec1 = new Date(year, 11, 1, 12, 0, 0, 0);
  const dow = dec1.getDay(); // 0 = Sun
  const firstSundayOffset = dow === 0 ? 0 : 7 - dow;
  return addDays(dec1, firstSundayOffset + 7);
}

export function getLiturgicalYearLetter(date: Date): 'A' | 'B' | 'C' {
  const d = normalizeDate(date);
  const year = d.getFullYear();
  const advent1 = computeAdvent1(year);
  // Liturgical year starts on 1st Sunday of Advent (belongs to the following civil year's letter)
  const targetYear = d >= advent1 ? year + 1 : year;
  const mod = targetYear % 3;
  // Verify against 2026 table: 2026 civil year up to Nov 28 is Year A (2026 % 3 = 1 -> A), Wait:
  // In book's table: 2026 -> A, 2027 -> B, 2028 -> C!
  // On 2026-11-29 (1st Sunday of Advent 2026), it becomes liturgical year 2027 (B) — OR let's check both:
  // In the table: "2026 | A | 18/02 | 05/04 ... | 29/11" — 2026 row gives Advent 1 = 29/11 for the year starting Nov 2025 or Nov 2026?
  // Wait: 2026 % 3 === 1 ('A'), 2027 % 3 === 2 ('B'), 2028 % 3 === 0 ('C').
  // In standard RCL: Year A starts Advent 2025 (covers Easter 2026). Advent 2026 starts Year B!
  if (mod === 1) return 'A';
  if (mod === 2) return 'B';
  return 'C';
}

const WEEKDAY_NAMES = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
] as const;

const WEEKDAY_IDS = [
  'domingo',
  'segunda',
  'terca',
  'quarta',
  'quinta',
  'sexta',
  'sabado',
] as const;

const MONTH_NAMES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getSuggestedTimeOfDay(date: Date = new Date()): 'manha' | 'meio-dia' | 'noite' {
  const hour = date.getHours();
  if (hour < 12) return 'manha';
  if (hour < 17) return 'meio-dia';
  return 'noite';
}

export function getPsalmPlanForDate(date: Date): { month: 1 | 2; day: number; entry: PsalmReadingDay } {
  // 2-month cycle: odd months (Jan, Mar, May, Jul, Sep, Nov) -> Mês 1, even months -> Mês 2; day clamped to 1..30
  const m = date.getMonth() + 1;
  const planMonth: 1 | 2 = m % 2 === 1 ? 1 : 2;
  const planDay = Math.min(30, Math.max(1, date.getDate()));
  const entry =
    PSALM_READING_PLAN.find((p) => p.month === planMonth && p.day === planDay) ||
    PSALM_READING_PLAN[0];
  return { month: planMonth, day: planDay, entry };
}

export function getLiturgicalInfo(inputDate: Date = new Date()): LiturgicalDayInfo {
  const d = normalizeDate(inputDate);
  const year = d.getFullYear();
  const month = d.getMonth() + 1; // 1..12
  const day = d.getDate();
  const dow = d.getDay();

  const easter = computeEaster(year);
  const ashWed = addDays(easter, -46);
  const palmSun = addDays(easter, -7);
  const ascension = addDays(easter, 39);
  const pentecost = addDays(easter, 49);
  const trinity = addDays(easter, 56);
  const advent1 = computeAdvent1(year);
  const christmas = new Date(year, 11, 25, 12, 0, 0, 0);
  const jan6 = new Date(year, 0, 6, 12, 0, 0, 0);

  let season: SeasonId = 'comum';
  let seasonName = 'Tempo Comum';
  let colorId: LiturgicalColorId = 'green';
  let colorName = 'Verde';
  let weekTitle = 'Tempo Comum';
  let seasonalOfficeId = 'comum-proprio-1';
  let lectionaryId = 'comum-proprio-1';

  // 1. Advento (Advent 1 to Dec 23)
  if (d >= advent1 && d < new Date(year, 11, 24, 12, 0, 0, 0)) {
    season = 'advento';
    seasonName = 'Tempo do Advento';
    colorId = 'navy';
    colorName = 'Azul-marinho';
    const week = Math.min(4, Math.floor(diffDays(d, advent1) / 7) + 1);
    weekTitle = `${week}ª Semana do Advento`;
    seasonalOfficeId = `advento-${week}`;
    lectionaryId = `advento-${week}`;
  }
  // 2. Natal (Dec 24 - Jan 5)
  else if (
    (month === 12 && day >= 24) ||
    (month === 1 && day <= 5)
  ) {
    season = 'natal';
    seasonName = 'Tempo do Natal';
    colorId = 'gold';
    colorName = 'Branco e Dourado';
    if (month === 12 && day === 24) {
      weekTitle = 'Véspera de Natal';
      seasonalOfficeId = 'natal-vespera';
      lectionaryId = 'natal-dia';
    } else if (month === 12 && day === 25) {
      weekTitle = 'Natal de Nosso Senhor Jesus Cristo';
      seasonalOfficeId = 'natal-dia';
      lectionaryId = 'natal-dia';
    } else if (month === 1 && day === 1) {
      weekTitle = 'Circuncisão do Senhor (Ano Novo)';
      seasonalOfficeId = 'natal-circuncisao';
      lectionaryId = 'natal-semana-1';
    } else if (month === 12 && day >= 26) {
      weekTitle = 'Semana Depois do Natal';
      seasonalOfficeId = 'natal-semana-1';
      lectionaryId = 'natal-semana-1';
    } else {
      weekTitle = 'Segunda Semana Depois do Natal';
      seasonalOfficeId = 'natal-semana-2';
      lectionaryId = 'natal-semana-2';
    }
  }
  // 3. Epifania (Jan 6 to day before Ash Wednesday)
  else if (d >= jan6 && d < ashWed) {
    season = 'epifania';
    seasonName = 'Tempo da Epifania';
    colorId = 'gold';
    colorName = 'Amarelo / Dourado';

    const daysToAsh = diffDays(ashWed, d);
    if (month === 1 && day === 6) {
      weekTitle = 'Epifania do Senhor';
      seasonalOfficeId = 'epifania-dia';
      lectionaryId = 'epifania-dia';
    } else if (month === 2 && day === 2) {
      weekTitle = 'Apresentação do Senhor (2 de Fevereiro)';
      seasonalOfficeId = 'epifania-apresentacao';
      lectionaryId = 'epifania-apresentacao';
    } else if (daysToAsh <= 3 && daysToAsh >= 1) {
      // Sun..Tue before Ash Wed = Transfiguration week
      weekTitle = 'Última Semana Antes da Quaresma — Transfiguração';
      seasonalOfficeId = 'epifania-transfiguracao';
      lectionaryId = 'epifania-transfiguracao';
    } else {
      // Weeks after Epiphany (Jan 7 = week 1 starts on first Sunday after Jan 6)
      const jan6Dow = jan6.getDay();
      const firstSunAfterEpiph = addDays(jan6, jan6Dow === 0 ? 7 : 7 - jan6Dow);
      if (d < firstSunAfterEpiph) {
        weekTitle = 'Epifania do Senhor';
        seasonalOfficeId = 'epifania-dia';
        lectionaryId = 'epifania-dia';
      } else {
        const week = Math.min(8, Math.floor(diffDays(d, firstSunAfterEpiph) / 7) + 1);
        weekTitle = week === 1 ? '1ª Semana Depois da Epifania — Batismo do Senhor' : `${week}ª Semana Depois da Epifania`;
        seasonalOfficeId = `epifania-${week}`;
        lectionaryId = `epifania-${week}`;
      }
    }
  }
  // 4. Quaresma (Ash Wednesday to day before Palm Sunday)
  else if (d >= ashWed && d < palmSun) {
    season = 'quaresma';
    seasonName = 'Tempo da Quaresma';
    colorId = 'purple';
    colorName = 'Roxo';
    if (month === 3 && day === 25) {
      weekTitle = 'Solenidade da Anunciação do Senhor';
      seasonalOfficeId = 'quaresma-anunciacao';
      lectionaryId = 'quaresma-anunciacao';
    } else if (diffDays(d, ashWed) < 4) {
      weekTitle = 'Quarta-Feira de Cinzas';
      seasonalOfficeId = 'quaresma-cinzas';
      lectionaryId = 'quaresma-cinzas';
    } else {
      const lentSun1 = addDays(ashWed, 4);
      const week = Math.min(5, Math.floor(diffDays(d, lentSun1) / 7) + 1);
      weekTitle = `${week}ª Semana da Quaresma`;
      seasonalOfficeId = `quaresma-${week}`;
      lectionaryId = `quaresma-${week}`;
    }
  }
  // 5. Tempo Pascoal & Semana Santa (Palm Sunday through Trinity Sunday)
  else if (d >= palmSun && d <= addDays(trinity, 6)) {
    season = 'pascoa';
    const dEaster = diffDays(d, easter);
    if (dEaster < 0) {
      seasonName = 'Semana Santa';
      const holyDays: Record<number, { title: string; off: string; lect: string; col: LiturgicalColorId; colName: string }> = {
        [-7]: { title: 'Domingo de Ramos e Paixão', off: 'pascoa-ramos', lect: 'pascoa-ramos', col: 'crimson', colName: 'Vermelho / Branco' },
        [-6]: { title: 'Segunda-Feira Santa', off: 'pascoa-segunda-santa', lect: 'pascoa-ramos', col: 'purple', colName: 'Roxo' },
        [-5]: { title: 'Terça-Feira Santa', off: 'pascoa-terca-santa', lect: 'pascoa-ramos', col: 'purple', colName: 'Roxo' },
        [-4]: { title: 'Quarta-Feira Santa', off: 'pascoa-quarta-santa', lect: 'pascoa-ramos', col: 'purple', colName: 'Roxo' },
        [-3]: { title: 'Quinta-Feira Santa', off: 'pascoa-quinta-santa', lect: 'pascoa-ramos', col: 'gold', colName: 'Branco' },
        [-2]: { title: 'Sexta-Feira Santa — Paixão do Senhor', off: 'pascoa-sexta-santa', lect: 'pascoa-sexta-santa', col: 'crimson', colName: 'Vermelho / Preto' },
        [-1]: { title: 'Sábado Santo', off: 'pascoa-sexta-santa', lect: 'pascoa-sexta-santa', col: 'purple', colName: 'Roxo / Vigília' },
      };
      const info = holyDays[dEaster] || holyDays[-7];
      weekTitle = info.title;
      seasonalOfficeId = info.off;
      lectionaryId = info.lect;
      colorId = info.col;
      colorName = info.colName;
    } else if (d >= trinity) {
      seasonName = 'Santíssima Trindade';
      colorId = 'gold';
      colorName = 'Branco e Dourado';
      weekTitle = 'Semana da Santíssima Trindade';
      seasonalOfficeId = 'pascoa-trindade';
      lectionaryId = 'pascoa-trindade';
    } else if (d >= pentecost) {
      seasonName = 'Tempo Pascoal — Pentecostes';
      colorId = 'crimson';
      colorName = 'Vermelho';
      weekTitle = 'Semana de Pentecostes';
      seasonalOfficeId = 'pascoa-pentecostes';
      lectionaryId = 'pascoa-pentecostes';
    } else if (diffDays(d, ascension) === 0) {
      seasonName = 'Tempo Pascoal';
      colorId = 'gold';
      colorName = 'Branco e Dourado';
      weekTitle = 'Ascensão de Cristo';
      seasonalOfficeId = 'pascoa-ascensao';
      lectionaryId = 'pascoa-ascensao';
    } else {
      seasonName = 'Tempo Pascoal';
      colorId = 'gold';
      colorName = 'Branco e Dourado';
      const pWeek = Math.floor(dEaster / 7) + 1;
      if (pWeek === 1) {
        weekTitle = 'Semana da Páscoa — Ressurreição do Senhor';
        seasonalOfficeId = 'pascoa-ressurreicao';
        lectionaryId = 'pascoa-ressurreicao';
      } else {
        const capped = Math.min(7, pWeek);
        weekTitle = `${capped}ª Semana da Páscoa`;
        seasonalOfficeId = `pascoa-${capped}`;
        lectionaryId = `pascoa-${capped}`;
      }
    }
  }
  // 6. Tempo Comum (Próprios 1..29 mapped cleanly by calendar windows, matching the book's exact windows!)
  else {
    season = 'comum';
    seasonName = 'Tempo Comum';
    colorId = 'green';
    colorName = 'Verde';

    // Special fixed feasts in Tempo Comum
    if (month === 5 && day === 31) {
      weekTitle = 'Visitação de Maria a Isabel (31 de Maio)';
      seasonalOfficeId = 'comum-visitacao';
      lectionaryId = 'comum-visitacao';
    } else if (month === 8 && day === 6) {
      weekTitle = 'Transfiguração do Senhor (6 de Agosto)';
      colorId = 'gold';
      colorName = 'Branco e Dourado';
      seasonalOfficeId = 'comum-transfiguracao';
      lectionaryId = 'comum-transfiguracao';
    } else if (month === 9 && day === 14) {
      weekTitle = 'Dia da Redenção / Santa Cruz (14 de Setembro)';
      colorId = 'crimson';
      colorName = 'Vermelho / Verde';
      seasonalOfficeId = 'comum-redencao';
      lectionaryId = 'comum-redencao';
    } else if (month === 11 && day === 1) {
      weekTitle = 'Dia dos Heróis da Fé (Dia de todos os santos)';
      colorId = 'gold';
      colorName = 'Branco / Verde';
      seasonalOfficeId = 'comum-herois-fe';
      lectionaryId = 'comum-herois-fe';
    } else {
      // Determine Próprio number (1..29) by date distance backward from Advent 1 (Próprio 29 is always the week ending before Advent 1!)
      const daysUntilAdvent = diffDays(advent1, d);
      const pNum = Math.min(29, Math.max(1, 29 - Math.floor((daysUntilAdvent - 1) / 7)));
      if (pNum === 29) {
        colorId = 'gold';
        colorName = 'Branco e Dourado';
        weekTitle = 'Próprio 29 — Cristo, Rei do Universo';
      } else {
        weekTitle = `Tempo Comum — Próprio ${pNum}`;
      }
      seasonalOfficeId = `comum-proprio-${pNum}`;
      lectionaryId = `comum-proprio-${pNum}`;
    }
  }

  const bibleSunday = computeBibleSunday(year);
  const isBibleSunday = month === 12 && dow === 0 && diffDays(d, bibleSunday) === 0;
  const psalmInfo = getPsalmPlanForDate(d);
  const formattedDate = `${WEEKDAY_NAMES[dow]}, ${day} de ${MONTH_NAMES[month - 1]} de ${year}`;

  return {
    date: d,
    isoDate: formatIsoDate(d),
    formattedDate,
    weekdayName: WEEKDAY_NAMES[dow],
    weekdayId: WEEKDAY_IDS[dow],
    season,
    seasonName,
    colorId,
    colorName,
    liturgicalYear: getLiturgicalYearLetter(d),
    dailyCycleYear: year % 2 === 1 ? 1 : 2,
    weekTitle,
    isBibleSunday,
    seasonalOfficeId,
    lectionaryId,
    psalmPlanDay: psalmInfo.entry,
    psalmPlanMonth: psalmInfo.month,
  };
}
