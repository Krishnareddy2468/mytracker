"use client";

import { useRouter } from "next/navigation";
import { DAY_COUNT, getPhaseMeta } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { cn } from "@/lib/utils";

export function DayGridView() {
  const { progress, selectDay } = useProgress();
  const router = useRouter();

  return (
    <section className="rounded-xl border bg-card p-4 shadow-sm">
      <PanelHeader title={`${DAY_COUNT}-Day Grid`} subtitle="Jump to any day and instantly see the right tasks." />
      <div
        className="mt-3 grid gap-2"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(3rem, 1fr))" }}
      >
        {Array.from({ length: DAY_COUNT }, (_, i) => i + 1).map((gridDay) => {
          const phaseMeta = getPhaseMeta(gridDay);
          const selected = gridDay === progress.selectedDay;
          const done = Boolean(progress.completedDays[gridDay]);
          return (
            <button
              key={gridDay}
              type="button"
              title={`Day ${gridDay} · ${phaseMeta.name}`}
              onClick={() => {
                selectDay(gridDay);
                router.push("/");
              }}
              className={cn(
                "aspect-square rounded-lg border font-mono text-sm font-semibold transition-transform hover:-translate-y-0.5",
                selected && "ring-2 ring-offset-1",
                done ? "text-primary-foreground" : "bg-card text-muted-foreground"
              )}
              style={{
                borderColor: phaseMeta.color,
                backgroundColor: done ? phaseMeta.color : undefined,
              }}
            >
              {gridDay}
            </button>
          );
        })}
      </div>
    </section>
  );
}
