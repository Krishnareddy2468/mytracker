import { formatLocalISODate, parseLocalISODate } from "@/lib/date-utils";
import type { CheckInMap, StreakKind } from "./types";

function addDaysISO(iso: string, delta: number): string {
  const date = parseLocalISODate(iso);
  date.setDate(date.getDate() + delta);
  return formatLocalISODate(date);
}

// A day's streak doesn't break until that day has fully ended without a
// check-in, so if today isn't checked in yet we still walk back from
// yesterday instead of zeroing immediately.
export function computeCurrentStreak(checkIns: CheckInMap, kind: StreakKind, todayISO: string): number {
  let cursor = checkIns[todayISO]?.[kind] ? todayISO : addDaysISO(todayISO, -1);
  let streak = 0;
  while (checkIns[cursor]?.[kind]) {
    streak += 1;
    cursor = addDaysISO(cursor, -1);
  }
  return streak;
}

export function computeLongestStreak(checkIns: CheckInMap, kind: StreakKind): number {
  const days = Object.keys(checkIns)
    .filter((iso) => checkIns[iso]?.[kind])
    .sort();
  if (days.length === 0) return 0;

  let longest = 1;
  let current = 1;
  for (let i = 1; i < days.length; i += 1) {
    const prev = parseLocalISODate(days[i - 1]);
    const curr = parseLocalISODate(days[i]);
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);
    current = diffDays === 1 ? current + 1 : 1;
    longest = Math.max(longest, current);
  }
  return longest;
}

// Plan-day-completion streak (a different concept from platform check-ins):
// consecutive completed plan days walking back from `currentDay`.
export function computeDayStreak(completedDays: Record<number, boolean>, currentDay: number): number {
  let streak = 0;
  for (let d = currentDay; d >= 1; d -= 1) {
    if (completedDays[d]) streak += 1;
    else break;
  }
  return streak;
}

export interface HeatmapCell {
  dateISO: string;
  leetcode: boolean;
  github: boolean;
}

export type HeatmapWeek = HeatmapCell[];

// Builds trailing `weeks` full weeks (Sun-Sat) ending on todayISO, for a
// GitHub-contribution-graph-style calendar. Independent of DAY_COUNT/plan
// days since check-in streaks are a permanent habit, not tied to one sprint.
export function buildHeatmapWeeks(checkIns: CheckInMap, weeks: number, todayISO: string): HeatmapWeek[] {
  const today = parseLocalISODate(todayISO);
  const endOfWeek = new Date(today);
  endOfWeek.setDate(endOfWeek.getDate() + (6 - today.getDay()));

  const totalDays = weeks * 7;
  const cells: HeatmapCell[] = [];
  for (let i = totalDays - 1; i >= 0; i -= 1) {
    const date = new Date(endOfWeek);
    date.setDate(date.getDate() - i);
    const dateISO = formatLocalISODate(date);
    cells.push({
      dateISO,
      leetcode: Boolean(checkIns[dateISO]?.leetcode),
      github: Boolean(checkIns[dateISO]?.github),
    });
  }

  const result: HeatmapWeek[] = [];
  for (let i = 0; i < cells.length; i += 7) {
    result.push(cells.slice(i, i + 7));
  }
  return result;
}
