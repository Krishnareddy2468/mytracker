import { cn } from "@/lib/utils";
import type { Level } from "@/lib/data/types";

// Difficulty is SEMANTIC (not just categorical): easy = emerald, medium =
// amber, hard = rose — reusing the --chart-* tokens from globals.css so
// there are no extra colors to maintain and it adapts to light/dark.
// A solid colored dot carries the signal; the label stays foreground-colored
// so the text is always high-contrast and readable.
const LEVEL_DOT: Record<Level, string> = {
  easy: "bg-chart-3",
  medium: "bg-chart-2",
  hard: "bg-chart-1",
};

const LEVEL_PILL: Record<Level, string> = {
  easy: "bg-chart-3/10 border-chart-3/30",
  medium: "bg-chart-2/10 border-chart-2/30",
  hard: "bg-chart-1/10 border-chart-1/30",
};

export function LevelBadge({ level, className }: { level: Level; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize text-foreground",
        LEVEL_PILL[level],
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", LEVEL_DOT[level])} aria-hidden />
      {level}
    </span>
  );
}

// Small legend row so the difficulty color coding is discoverable in list/bank headers.
export function LevelLegend({ className }: { className?: string }) {
  const levels: Level[] = ["easy", "medium", "hard"];
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {levels.map((level) => (
        <LevelBadge key={level} level={level} />
      ))}
    </div>
  );
}
