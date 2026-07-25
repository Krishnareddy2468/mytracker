"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DAY_COUNT } from "@/lib/data";
import { isRealtimeEnabled, saveProgress, subscribeProgress } from "@/lib/firebase";
import {
  formatLocalISODate,
  getTodayISO,
  parseLocalISODate,
  startOfLocalDay,
} from "@/lib/date-utils";
import type { ProgressState, StreakKind, SyncMode } from "./types";

const LOCAL_KEY = "placementos_react_progress_v1";
const SINGLE_TRACKER_ID = "single-user-progress";

function defaultState(): ProgressState {
  return {
    startDate: getTodayISO(),
    selectedDay: 1,
    tasksDone: {},
    solvedProblems: {},
    completedDays: {},
    dayNotes: {},
    checkIns: {},
    updatedAt: Date.now(),
  };
}

function dayFromStart(startDate: string): number {
  const start = parseLocalISODate(startDate);
  const today = startOfLocalDay(new Date());
  const diff = Math.floor((today.getTime() - start.getTime()) / 86400000) + 1;
  return Math.max(1, Math.min(DAY_COUNT, diff));
}

function normalizeStartDate(startDate: string): string {
  const todayISO = getTodayISO();
  return startDate && startDate <= todayISO ? startDate : todayISO;
}

export function useProgressStore() {
  // Deterministic placeholder on first render (server + client match) —
  // real saved state is loaded from localStorage post-mount, in an effect.
  const [progress, setProgress] = useState<ProgressState>(() => defaultState());
  const [syncError, setSyncError] = useState(false);
  const ignoreRemoteRef = useRef(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Partial<ProgressState>;
        const startDate = normalizeStartDate(parsed.startDate ?? getTodayISO());
        const nowDay = dayFromStart(startDate);
        // Justified exception: syncing with localStorage, a browser-only
        // external source that can't be read during SSR/first paint.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setProgress({
          ...defaultState(),
          ...parsed,
          startDate,
          selectedDay: nowDay,
        });
      } catch {
        // ignore corrupt saved state, keep the default
      }
    }
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    const unsub = subscribeProgress(SINGLE_TRACKER_ID, (remote) => {
      ignoreRemoteRef.current = true;
      const remoteState = remote as Partial<ProgressState>;
      const startDate = normalizeStartDate(remoteState.startDate ?? getTodayISO());
      const nowDay = dayFromStart(startDate);
      setProgress((prev) => ({
        ...prev,
        ...remoteState,
        startDate,
        selectedDay: nowDay,
      }));
      setTimeout(() => {
        ignoreRemoteRef.current = false;
      }, 0);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    localStorage.setItem(LOCAL_KEY, JSON.stringify(progress));
    if (isRealtimeEnabled() && !ignoreRemoteRef.current) {
      saveProgress(SINGLE_TRACKER_ID, { ...progress, updatedAt: Date.now() })
        .then(() => setSyncError(false))
        .catch(() => setSyncError(true));
    }
  }, [progress]);

  useEffect(() => {
    const syncToCurrentDay = () => {
      const nowDay = dayFromStart(progress.startDate);
      setProgress((prev) =>
        prev.selectedDay === nowDay ? prev : { ...prev, selectedDay: nowDay }
      );
    };
    const timer = setInterval(syncToCurrentDay, 60000);
    window.addEventListener("focus", syncToCurrentDay);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", syncToCurrentDay);
    };
  }, [progress.startDate]);

  const update = (fn: (prev: ProgressState) => ProgressState) => {
    setProgress((prev) => {
      const next = fn(prev);
      const startDate = normalizeStartDate(next.startDate);
      const nowDay = dayFromStart(startDate);
      return {
        ...next,
        startDate,
        selectedDay: Math.max(1, Math.min(DAY_COUNT, next.selectedDay || nowDay)),
      };
    });
  };

  const api = useMemo(
    () => ({
      progress,
      syncMode: (!isRealtimeEnabled()
        ? "Local Storage"
        : syncError
          ? "Firebase Error, using Local Storage"
          : "Firebase Realtime") as SyncMode,
      toggleTask: (day: number, blockIndex: number, taskIndex: number) => {
        const key = `${day}_${blockIndex}_${taskIndex}`;
        update((prev) => ({
          ...prev,
          tasksDone: { ...prev.tasksDone, [key]: !prev.tasksDone[key] },
        }));
      },
      toggleProblem: (problemId: string) => {
        update((prev) => ({
          ...prev,
          solvedProblems: { ...prev.solvedProblems, [problemId]: !prev.solvedProblems[problemId] },
        }));
      },
      setNote: (day: number, text: string) => {
        update((prev) => ({ ...prev, dayNotes: { ...prev.dayNotes, [day]: text } }));
      },
      toggleCompleteDay: (day: number) => {
        update((prev) => ({
          ...prev,
          completedDays: { ...prev.completedDays, [day]: !prev.completedDays[day] },
        }));
      },
      selectDay: (day: number) => {
        update((prev) => ({ ...prev, selectedDay: day }));
      },
      toggleCheckIn: (kind: StreakKind, dateISO?: string) => {
        const date = dateISO ?? getTodayISO();
        update((prev) => {
          const existing = prev.checkIns[date] ?? {};
          return {
            ...prev,
            checkIns: {
              ...prev.checkIns,
              [date]: { ...existing, [kind]: !existing[kind] },
            },
          };
        });
      },
      startFromTomorrow: () => {
        setProgress((prev) => ({
          ...prev,
          startDate: getTodayISO(),
          selectedDay: 1,
        }));
        setSyncError(false);
      },
      resetAll: () => {
        setProgress(defaultState());
        setSyncError(false);
      },
    }),
    [progress, syncError]
  );

  return api;
}

export { formatLocalISODate };
