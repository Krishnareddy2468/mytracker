export type StreakKind = "leetcode" | "github";

export type CheckInMap = Record<string, Partial<Record<StreakKind, boolean>>>;

export interface ProgressState {
  startDate: string; // ISO yyyy-mm-dd, local
  selectedDay: number;
  tasksDone: Record<string, boolean>;
  solvedProblems: Record<string, boolean>;
  completedDays: Record<number, boolean>;
  dayNotes: Record<number, string>;
  checkIns: CheckInMap;
  updatedAt: number;
}

export type SyncMode = "Local Storage" | "Firebase Realtime" | "Firebase Error, using Local Storage";
