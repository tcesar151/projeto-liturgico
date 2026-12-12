import { REFLEXOES_DIARIAS, ReflexaoDiaria } from '../data/reflexoesDiarias';
import { computeAdvent1, computeEaster } from './liturgicalCalendar';

// Fase 13 — Reflexão do dia (O Ciclo Diário / The Daily Round, adaptadas).
// A reflexão de cada data é resolvida pelo dia litúrgico correspondente no
// Lecionário Reformado do aplicativo: semanas do Advento, datas fixas do
// tempo do Natal e da Epifania, domingos depois da Epifania, domingos
// preparatórios da Quaresma (Septuagésima, Sexagésima e Quinquagésima),
// Quaresma, semana da Paixão e Domingo de Ramos. Dias sem reflexão
// mapeada simplesmente não exibem a seção.

const WEEKDAY_KEYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'] as const;

function normalize(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0, 0);
}

function addDays(d: Date, days: number): Date {
  const res = new Date(d);
  res.setDate(res.getDate() + days);
  return normalize(res);
}

function diffDays(a: Date, b: Date): number {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcA - utcB) / 86400000);
}

export function getReflexaoKey(date: Date): string | null {
  const d = normalize(date);
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const wd = WEEKDAY_KEYS[d.getDay()];
  const md = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  // Festas fixas do Natal e da Epifania.
  if (md === '12-24' || md === '12-25' || md === '01-01' || md === '01-06') {
    return `fixa-${md}`;
  }

  // 2º Domingo depois do Natal (domingo entre 2 e 5 de janeiro).
  if (month === 1 && day >= 2 && day <= 5 && wd === 'dom') {
    return 'natal-2dom';
  }

  // Datas fixas do livro no tempo do Natal e nos dias após a Epifania.
  const fixedDates = [
    '12-22', '12-23', '12-29', '12-30', '12-31',
    '01-02', '01-03', '01-04', '01-07', '01-08', '01-09', '01-10', '01-11',
  ];
  if (fixedDates.includes(md)) {
    return `fixa-${md}`;
  }

  // Advento: semanas 1 a 4, do 1º Domingo do Advento até a véspera de Natal.
  const advent1 = computeAdvent1(year);
  if (d >= advent1 && !(month === 12 && day >= 24)) {
    const week = Math.floor(diffDays(d, advent1) / 7) + 1;
    if (week >= 1 && week <= 4) {
      return `advento-${week}-${wd}`;
    }
  }

  const easter = computeEaster(year);
  const diffEaster = diffDays(d, easter);

  // Domingo de Ramos e semana da Paixão (5º Domingo da Quaresma).
  if (diffEaster === -7) return 'ramos-dom';
  if (diffEaster >= -14 && diffEaster <= -8) return `paixao-${wd}`;

  // Quarta-feira de Cinzas e os dias seguintes.
  if (diffEaster === -46) return 'cinzas';
  if (diffEaster >= -45 && diffEaster <= -43) return `quaresma-0-${wd}`;

  // Domingos da Quaresma 1 a 4 e seus dias de semana.
  const lent1 = addDays(easter, -42);
  if (d >= lent1 && diffEaster < -14) {
    const week = Math.floor(diffDays(d, lent1) / 7) + 1;
    if (week >= 1 && week <= 4) {
      return `quaresma-${week}-${wd}`;
    }
  }

  // Domingos preparatórios da Quaresma: Septuagésima, Sexagésima e
  // Quinquagésima, contados a partir da Páscoa.
  if (diffEaster >= -63 && diffEaster <= -57) return `septuagésima-${wd}`;
  if (diffEaster >= -56 && diffEaster <= -50) return `sexagésima-${wd}`;
  if (diffEaster >= -49 && diffEaster <= -47) return `quinquagésima-${wd}`;

  // Domingos depois da Epifania 1 a 5 e seus dias de semana, antes do
  // início dos domingos preparatórios da Quaresma.
  const jan6 = new Date(year, 0, 6, 12, 0, 0, 0);
  const epi1Sunday = addDays(jan6, ((7 - jan6.getDay()) % 7) || 7);
  const septuagesimaSunday = addDays(easter, -63);
  if (d >= epi1Sunday && d < septuagesimaSunday) {
    const week = Math.floor(diffDays(d, epi1Sunday) / 7) + 1;
    if (week >= 1 && week <= 5) {
      return `epifania-${week}-${wd}`;
    }
  }

  return null;
}

export function getReflexaoDoDia(date: Date): ReflexaoDiaria | undefined {
  const key = getReflexaoKey(date);
  if (!key) return undefined;
  return REFLEXOES_DIARIAS[key];
}
