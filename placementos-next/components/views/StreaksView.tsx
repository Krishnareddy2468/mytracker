"use client";

import { useProgress } from "@/lib/progress/ProgressProvider";
import { computeCurrentStreak, computeLongestStreak } from "@/lib/progress/streaks";
import { getTodayISO } from "@/lib/date-utils";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { StatTile } from "@/components/shared/StatTile";
import { DailyCheckInHero } from "@/components/streaks/DailyCheckInHero";
import { ContributionHeatmap } from "@/components/streaks/ContributionHeatmap";

export function StreaksView() {
  const { progress } = useProgress();
  const todayISO = getTodayISO();

  const leetcodeCurrent = computeCurrentStreak(progress.checkIns, "leetcode", todayISO);
  const leetcodeLongest = computeLongestStreak(progress.checkIns, "leetcode");
  const githubCurrent = computeCurrentStreak(progress.checkIns, "github", todayISO);
  const githubLongest = computeLongestStreak(progress.checkIns, "github");

  return (
    <div className="flex flex-col gap-6">
      <DailyCheckInHero />

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Streak Stats" subtitle="Current and longest streaks for each platform." />
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatTile value={leetcodeCurrent} label="LeetCode · Current Streak" />
          <StatTile value={leetcodeLongest} label="LeetCode · Longest Streak" />
          <StatTile value={githubCurrent} label="GitHub · Current Streak" />
          <StatTile value={githubLongest} label="GitHub · Longest Streak" />
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Activity" subtitle="Last 13 weeks of daily check-ins." />
        <div className="mt-3">
          <ContributionHeatmap checkIns={progress.checkIns} />
        </div>
      </section>
    </div>
  );
}
