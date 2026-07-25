"use client";

import { Code2, GitBranch } from "lucide-react";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { computeCurrentStreak } from "@/lib/progress/streaks";
import { getTodayISO } from "@/lib/date-utils";
import { cn } from "@/lib/utils";

export function DailyCheckInHero() {
  const { progress, toggleCheckIn } = useProgress();
  const todayISO = getTodayISO();
  const todayCheckIn = progress.checkIns[todayISO] ?? {};
  const leetcodeStreak = computeCurrentStreak(progress.checkIns, "leetcode", todayISO);
  const githubStreak = computeCurrentStreak(progress.checkIns, "github", todayISO);

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Daily Check-in</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <CheckInButton
          icon={<Code2 className="h-5 w-5" />}
          label="LeetCode done today"
          streak={leetcodeStreak}
          done={Boolean(todayCheckIn.leetcode)}
          onClick={() => toggleCheckIn("leetcode")}
        />
        <CheckInButton
          icon={<GitBranch className="h-5 w-5" />}
          label="Committed to GitHub"
          streak={githubStreak}
          done={Boolean(todayCheckIn.github)}
          onClick={() => toggleCheckIn("github")}
        />
      </div>
    </section>
  );
}

function CheckInButton({
  icon,
  label,
  streak,
  done,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  streak: number;
  done: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition-colors",
        done ? "border-primary/40 bg-primary/5" : "hover:border-primary/30"
      )}
    >
      <span className="flex items-center gap-3">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full",
            done ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
          )}
        >
          {icon}
        </span>
        <span>
          <span className="block text-sm font-medium">{label}</span>
          <span className="text-xs text-muted-foreground">{done ? "Marked done" : "Tap to mark done"}</span>
        </span>
      </span>
      <span className="text-right">
        <span className="block text-xl font-semibold leading-none">{streak}</span>
        <span className="text-[11px] text-muted-foreground">day streak</span>
      </span>
    </button>
  );
}
