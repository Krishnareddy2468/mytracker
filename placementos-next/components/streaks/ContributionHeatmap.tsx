"use client";

import { buildHeatmapWeeks } from "@/lib/progress/streaks";
import { getTodayISO } from "@/lib/date-utils";
import type { CheckInMap } from "@/lib/progress/types";
import { cn } from "@/lib/utils";

export function ContributionHeatmap({ checkIns, weeks = 13 }: { checkIns: CheckInMap; weeks?: number }) {
  const todayISO = getTodayISO();
  const heatmapWeeks = buildHeatmapWeeks(checkIns, weeks, todayISO);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-1 overflow-x-auto pb-1">
        {heatmapWeeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((cell) => {
              const both = cell.leetcode && cell.github;
              const one = cell.leetcode || cell.github;
              const isFuture = cell.dateISO > todayISO;
              return (
                <div
                  key={cell.dateISO}
                  title={`${cell.dateISO}${both ? " · LeetCode + GitHub" : cell.leetcode ? " · LeetCode" : cell.github ? " · GitHub" : ""}`}
                  className={cn(
                    "h-3 w-3 rounded-sm",
                    isFuture && "opacity-0",
                    !isFuture && !one && "bg-muted",
                    !isFuture && one && !both && "bg-primary/40",
                    !isFuture && both && "bg-primary"
                  )}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <span>Less</span>
        <span className="h-3 w-3 rounded-sm bg-muted" />
        <span className="h-3 w-3 rounded-sm bg-primary/40" />
        <span className="h-3 w-3 rounded-sm bg-primary" />
        <span>More</span>
        <span className="ml-2">— light = one platform, solid = both</span>
      </div>
    </div>
  );
}
