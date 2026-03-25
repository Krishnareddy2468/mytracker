import { useEffect, useMemo, useRef, useState } from 'react';
import { DAY_COUNT } from './data';
import { isRealtimeEnabled, saveProgress, subscribeProgress } from './firebase';

const LOCAL_KEY = 'placementos_react_progress_v1';
const SINGLE_TRACKER_ID = 'single-user-progress';

function startOfLocalDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatLocalISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseLocalISODate(value) {
  const [year, month, day] = String(value || '').split('-').map(Number);

  if (!year || !month || !day) {
    return startOfLocalDay(new Date());
  }

  return new Date(year, month - 1, day);
}

function getTodayISO() {
  return formatLocalISODate(new Date());
}

function getTomorrowISO() {
  const tomorrow = startOfLocalDay(new Date());
  tomorrow.setDate(tomorrow.getDate() + 1);
  return formatLocalISODate(tomorrow);
}

function defaultState() {
  return {
    startDate: getTodayISO(),
    selectedDay: 1,
    tasksDone: {},
    solvedProblems: {},
    completedDays: {},
    dayNotes: {},
    streak: 0,
    updatedAt: Date.now(),
  };
}

function dayFromStart(startDate) {
  const start = parseLocalISODate(startDate);
  const today = startOfLocalDay(new Date());
  const diff = Math.floor((today - start) / 86400000) + 1;
  return Math.max(1, Math.min(DAY_COUNT, diff));
}

function normalizeStartDate(startDate) {
  const todayISO = getTodayISO();
  return startDate && startDate <= todayISO ? startDate : todayISO;
}

function calcStreak(completedDays, currentDay) {
  let streak = 0;
  for (let d = currentDay; d >= 1; d -= 1) {
    if (completedDays[d]) streak += 1;
    else break;
  }
  return streak;
}

export function useProgressStore() {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (!saved) return defaultState();
    try {
      const parsed = JSON.parse(saved);
      const startDate = normalizeStartDate(parsed.startDate);
      const nowDay = dayFromStart(startDate);
      return {
        ...defaultState(),
        ...parsed,
        startDate,
        selectedDay: nowDay,
        streak: calcStreak(parsed.completedDays || {}, nowDay),
      };
    } catch {
      return defaultState();
    }
  });

  const [syncError, setSyncError] = useState(false);
  const ignoreRemoteRef = useRef(false);

  useEffect(() => {
    const unsub = subscribeProgress(SINGLE_TRACKER_ID, (remote) => {
      ignoreRemoteRef.current = true;
      const startDate = normalizeStartDate(remote.startDate);
      const nowDay = dayFromStart(startDate);
      setProgress((prev) => ({
        ...prev,
        ...remote,
        startDate,
        selectedDay: nowDay,
        streak: calcStreak(remote.completedDays || {}, nowDay),
      }));
      setTimeout(() => {
        ignoreRemoteRef.current = false;
      }, 0);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(progress));

    if (isRealtimeEnabled() && !ignoreRemoteRef.current) {
      saveProgress(SINGLE_TRACKER_ID, { ...progress, updatedAt: Date.now() })
        .then(() => setSyncError(false))
        .catch(() => {
          setSyncError(true);
        });
    }
  }, [progress]);

  useEffect(() => {
    const syncToCurrentDay = () => {
      const nowDay = dayFromStart(progress.startDate);
      setProgress((prev) => (prev.selectedDay === nowDay ? prev : {
        ...prev,
        selectedDay: nowDay,
        streak: calcStreak(prev.completedDays, nowDay),
      }));
    };

    const timer = setInterval(syncToCurrentDay, 60000);
    window.addEventListener('focus', syncToCurrentDay);

    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', syncToCurrentDay);
    };
  }, [progress.startDate]);

  const update = (fn) => {
    setProgress((prev) => {
      const next = fn(prev);
      const startDate = normalizeStartDate(next.startDate);
      const nowDay = dayFromStart(startDate);
      return {
        ...next,
        startDate,
        selectedDay: Math.max(1, Math.min(DAY_COUNT, next.selectedDay || nowDay)),
        streak: calcStreak(next.completedDays, nowDay),
      };
    });
  };

  const api = useMemo(() => ({
    progress,
    syncMode: !isRealtimeEnabled() ? 'Local Storage' : (syncError ? 'Firebase Error, using Local Storage' : 'Firebase Realtime'),
    toggleTask: (day, blockIndex, taskIndex) => {
      const key = `${day}_${blockIndex}_${taskIndex}`;
      update((prev) => {
        const next = { ...prev.tasksDone };
        if (next[key]) delete next[key];
        else next[key] = true;
        return { ...prev, tasksDone: next };
      });
    },
    toggleProblem: (problemId) => {
      update((prev) => {
        const next = { ...prev.solvedProblems };
        if (next[problemId]) delete next[problemId];
        else next[problemId] = true;
        return { ...prev, solvedProblems: next };
      });
    },
    setNote: (day, text) => update((prev) => ({ ...prev, dayNotes: { ...prev.dayNotes, [day]: text } })),
    toggleCompleteDay: (day) => {
      update((prev) => {
        const next = { ...prev.completedDays };
        if (next[day]) delete next[day];
        else next[day] = true;
        return { ...prev, completedDays: next };
      });
    },
    selectDay: (day) => update((prev) => ({ ...prev, selectedDay: day })),
    startFromTomorrow: () => {
      setProgress((prev) => ({
        ...prev,
        startDate: getTodayISO(),
        selectedDay: 1,
        streak: 0,
      }));
      setSyncError(false);
    },
    resetAll: () => {
      setProgress(defaultState());
      setSyncError(false);
    },
  }), [progress, syncError]);

  return api;
}
