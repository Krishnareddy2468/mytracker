"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { DAY_COUNT, getPhaseMeta } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { formatDateLong, getDateForPlanDay } from "@/lib/date-utils";
import { useLiveClock } from "@/hooks/use-live-clock";
import { ALL_NAV_ITEMS } from "@/lib/nav-config";

export function Topbar() {
  const pathname = usePathname();
  const { progress } = useProgress();
  const now = useLiveClock();

  const day = progress.selectedDay;
  const phase = getPhaseMeta(day);
  const currentLabel = ALL_NAV_ITEMS.find((item) => item.href === pathname)?.label ?? "Daily Plan";

  const planStartDate = useMemo(() => new Date(`${progress.startDate}T00:00:00`), [progress.startDate]);
  const selectedDayDate = useMemo(() => getDateForPlanDay(progress.startDate, day), [progress.startDate, day]);
  const planEndDate = useMemo(() => getDateForPlanDay(progress.startDate, DAY_COUNT), [progress.startDate]);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b bg-background/80 px-6 py-4 backdrop-blur">
      <div>
        <h2 className="text-lg font-semibold">{currentLabel}</h2>
        <p className="text-sm text-muted-foreground">
          Day {day} · {phase.name} · {formatDateLong(selectedDayDate)}
        </p>
      </div>
      <div className="flex flex-col items-end gap-0.5">
        <span className="text-xs text-muted-foreground">
          Start: {formatDateLong(planStartDate)} · End: {formatDateLong(planEndDate)}
        </span>
        <strong className="font-mono text-sm tabular-nums">
          {now ? now.toLocaleTimeString("en-IN") : "--:--:--"}
        </strong>
      </div>
    </header>
  );
}
