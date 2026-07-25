import type { TimetableBlock } from "./data/types";

export function minutesToClock(minutes: number): string {
  const hour24 = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const suffix = hour24 >= 12 ? "PM" : "AM";
  const hour12 = ((hour24 + 11) % 12) + 1;
  return `${String(hour12).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${suffix}`;
}

export interface WindowStatus {
  currentTitle: string;
  message: string;
  nextTitle: string;
  nextTime: string;
}

export function getWindowStatus(now: Date, timetable: TimetableBlock[]): WindowStatus {
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const first = timetable[0];
  const active = timetable.find((block) => currentMinutes >= block.start && currentMinutes < block.end);
  const next = timetable.find((block) => currentMinutes < block.start);

  if (currentMinutes < first.start) {
    return {
      currentTitle: "Pre-start preparation",
      message: `Starts at ${minutesToClock(first.start)}. Review yesterday notebook before you begin.`,
      nextTitle: first.title,
      nextTime: `${minutesToClock(first.start)} - ${minutesToClock(first.end)}`,
    };
  }

  if (active) {
    return {
      currentTitle: active.title,
      message: `${active.end - currentMinutes} minutes left. Stay locked in.`,
      nextTitle: next ? next.title : "End of day",
      nextTime: next ? `${minutesToClock(next.start)} - ${minutesToClock(next.end)}` : "Done",
    };
  }

  return {
    currentTitle: "Transition window",
    message: "Use the gap for water and a quick reset.",
    nextTitle: next ? next.title : "Day complete",
    nextTime: next ? `${minutesToClock(next.start)} - ${minutesToClock(next.end)}` : "Done",
  };
}

export function getDateForPlanDay(startDateISO: string, day: number): Date {
  const base = new Date(`${startDateISO}T00:00:00`);
  base.setDate(base.getDate() + (Math.max(1, day) - 1));
  return base;
}

const WEEKDAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Hand-formatted instead of toLocaleDateString: Node's ICU and the browser's
// ICU can format the same locale+options differently (e.g. comma
// placement), which causes a Next.js hydration mismatch. This is
// deterministic across every environment.
export function formatDateLong(date: Date): string {
  const weekday = WEEKDAY_NAMES[date.getDay()];
  const month = MONTH_NAMES[date.getMonth()];
  return `${weekday}, ${date.getDate()} ${month} ${date.getFullYear()}`;
}

export function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function formatLocalISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseLocalISODate(value: string): Date {
  const [year, month, day] = String(value || "").split("-").map(Number);
  if (!year || !month || !day) return startOfLocalDay(new Date());
  return new Date(year, month - 1, day);
}

export function getTodayISO(): string {
  return formatLocalISODate(new Date());
}
