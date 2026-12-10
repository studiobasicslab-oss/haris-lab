export const PLANNER_YEAR = 2027;
export const DAYS_IN_2027 = 365; // 2027 is not a leap year (2027 % 4 !== 0)
export const LETTER_REVEAL_DATE = "2027-12-31";

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const MONTH_SHORT_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const WEEKDAY_NAMES_MON_FIRST = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export const WEEKDAY_SHORT_MON_FIRST = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
] as const;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, monthIndex: number): number {
  const days = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return days[monthIndex] ?? 30;
}

export function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function formatIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
}

export function parseIsoDate(iso: string): { year: number; monthIndex: number; day: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) {
    return { year: 2027, monthIndex: 0, day: 1 };
  }
  return {
    year: Number(match[1]),
    monthIndex: Number(match[2]) - 1,
    day: Number(match[3]),
  };
}

/** Local noon Date object so timezone / DST shifts never move the calendar day. */
export function isoToLocalNoon(iso: string): Date {
  const { year, monthIndex, day } = parseIsoDate(iso);
  return new Date(year, monthIndex, day, 12, 0, 0, 0);
}

export function dateToIso(d: Date): string {
  return formatIsoDate(d.getFullYear(), d.getMonth(), d.getDate());
}

export function getTodayLocalIso(): string {
  return dateToIso(new Date());
}

/** Returns 0 = Monday .. 6 = Sunday */
export function getMondayFirstWeekday(iso: string): number {
  const day = isoToLocalNoon(iso).getDay(); // 0=Sun..6=Sat
  return (day + 6) % 7;
}

export function getWeekdayName(iso: string): string {
  return WEEKDAY_NAMES_MON_FIRST[getMondayFirstWeekday(iso)];
}

export function isValid2027Date(iso: string): boolean {
  if (!/^2027-\d{2}-\d{2}$/.test(iso)) return false;
  const { year, monthIndex, day } = parseIsoDate(iso);
  if (year !== 2027 || monthIndex < 0 || monthIndex > 11) return false;
  return day >= 1 && day <= getDaysInMonth(2027, monthIndex);
}

export function clampTo2027(iso: string): string {
  if (iso < "2027-01-01") return "2027-01-01";
  if (iso > "2027-12-31") return "2027-12-31";
  return isValid2027Date(iso) ? iso : "2027-01-01";
}

export function addDaysIso(iso: string, delta: number): string {
  const d = isoToLocalNoon(iso);
  d.setDate(d.getDate() + delta);
  return dateToIso(d);
}

export function getDayOfYear2027(iso: string): number {
  const { monthIndex, day } = parseIsoDate(clampTo2027(iso));
  let total = day;
  for (let m = 0; m < monthIndex; m++) {
    total += getDaysInMonth(2027, m);
  }
  return total; // 1..365
}

export function formatReadableDate(iso: string): string {
  const { year, monthIndex, day } = parseIsoDate(iso);
  const weekday = getWeekdayName(iso);
  return `${weekday}, ${day} ${MONTH_NAMES[monthIndex]} ${year}`;
}

export function formatShortDate(iso: string): string {
  const { year, monthIndex, day } = parseIsoDate(iso);
  return `${day} ${MONTH_SHORT_NAMES[monthIndex]} ${year}`;
}

export interface WeekDefinition {
  weekNumber: number; // 1..53
  weekKey: string; // "2027-W01".."2027-W53"
  startIso: string; // Monday ISO
  endIso: string; // Sunday ISO
  days: {
    iso: string;
    dayNumber: number;
    monthShort: string;
    weekdayShort: string;
    weekdayFull: string;
    in2027: boolean;
  }[];
}

/**
 * Generates all 53 Monday-to-Sunday weeks that cover every single day of 2027:
 * Week 1: Mon 28 Dec 2026 – Sun 3 Jan 2027 (contains 1–3 Jan 2027)
 * ...
 * Week 53: Mon 27 Dec 2027 – Sun 2 Jan 2028 (contains 27–31 Dec 2027)
 */
export function getWeeksOf2027(): WeekDefinition[] {
  const weeks: WeekDefinition[] = [];
  let cursor = "2026-12-28"; // Monday of the week containing 2027-01-01
  let weekNum = 1;

  while (cursor <= "2027-12-31") {
    const days: WeekDefinition["days"] = [];
    for (let i = 0; i < 7; i++) {
      const iso = addDaysIso(cursor, i);
      const { year, monthIndex, day } = parseIsoDate(iso);
      days.push({
        iso,
        dayNumber: day,
        monthShort: MONTH_SHORT_NAMES[monthIndex],
        weekdayShort: WEEKDAY_SHORT_MON_FIRST[i],
        weekdayFull: WEEKDAY_NAMES_MON_FIRST[i],
        in2027: year === 2027,
      });
    }
    const endIso = days[6].iso;
    weeks.push({
      weekNumber: weekNum,
      weekKey: `2027-W${pad2(weekNum)}`,
      startIso: cursor,
      endIso,
      days,
    });
    cursor = addDaysIso(cursor, 7);
    weekNum += 1;
  }

  return weeks;
}

export const WEEKS_2027: WeekDefinition[] = getWeeksOf2027();

export function getWeekForDate2027(iso: string): WeekDefinition {
  const target = clampTo2027(iso);
  return (
    WEEKS_2027.find((w) => target >= w.startIso && target <= w.endIso) || WEEKS_2027[0]
  );
}

export interface MonthCalendarCell {
  iso: string;
  day: number;
  inMonth: boolean;
}

/**
 * Returns a Monday-first calendar grid (35 or 42 cells) for a given 2027 month.
 */
export function getMonthCalendarGrid2027(monthIndex: number): MonthCalendarCell[] {
  const firstIso = formatIsoDate(2027, monthIndex, 1);
  const leadingBlanks = getMondayFirstWeekday(firstIso); // 0..6
  const totalDays = getDaysInMonth(2027, monthIndex);
  const totalCells = Math.ceil((leadingBlanks + totalDays) / 7) * 7;

  const cells: MonthCalendarCell[] = [];
  const startGridIso = addDaysIso(firstIso, -leadingBlanks);

  for (let i = 0; i < totalCells; i++) {
    const iso = addDaysIso(startGridIso, i);
    const parsed = parseIsoDate(iso);
    cells.push({
      iso,
      day: parsed.day,
      inMonth: parsed.year === 2027 && parsed.monthIndex === monthIndex,
    });
  }

  return cells;
}

export function getYearProgressStats(referenceIso: string): {
  todayIso: string;
  daysCompleted: number;
  daysRemaining: number;
  percentComplete: number;
  daysUntil2027: number;
  phase: "pre-2027" | "in-2027" | "post-2027";
  activeMonthIndex: number;
} {
  if (referenceIso < "2027-01-01") {
    const diffMs = isoToLocalNoon("2027-01-01").getTime() - isoToLocalNoon(referenceIso).getTime();
    const daysUntil = Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)));
    return {
      todayIso: referenceIso,
      daysCompleted: 0,
      daysRemaining: DAYS_IN_2027,
      percentComplete: 0,
      daysUntil2027: daysUntil,
      phase: "pre-2027",
      activeMonthIndex: 0,
    };
  }
  if (referenceIso > "2027-12-31") {
    return {
      todayIso: referenceIso,
      daysCompleted: DAYS_IN_2027,
      daysRemaining: 0,
      percentComplete: 100,
      daysUntil2027: 0,
      phase: "post-2027",
      activeMonthIndex: 11,
    };
  }
  const completed = getDayOfYear2027(referenceIso);
  const { monthIndex } = parseIsoDate(referenceIso);
  return {
    todayIso: referenceIso,
    daysCompleted: completed,
    daysRemaining: DAYS_IN_2027 - completed,
    percentComplete: Math.round((completed / DAYS_IN_2027) * 100),
    daysUntil2027: 0,
    phase: "in-2027",
    activeMonthIndex: monthIndex,
  };
}

export function isDecemberLetterUnlocked(referenceIso: string): boolean {
  return referenceIso >= LETTER_REVEAL_DATE;
}

export function getDaysUntilLetterReveal(referenceIso: string): number {
  if (referenceIso >= LETTER_REVEAL_DATE) return 0;
  const diffMs =
    isoToLocalNoon(LETTER_REVEAL_DATE).getTime() - isoToLocalNoon(referenceIso).getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}
