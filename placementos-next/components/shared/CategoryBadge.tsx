import { cn } from "@/lib/utils";

// One categorical ramp (6 hues) sourced from the --chart-* tokens defined
// once in globals.css, so every "segregate by category" surface uses the
// same maintainable palette and adapts to light/dark automatically.
// Class strings are written out in full (not built by template) so Tailwind
// detects and generates them.
export const CATEGORY_HUES = 6;

const DOT = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
  "bg-chart-6",
];

const PILL = [
  "bg-chart-1/10 border-chart-1/30",
  "bg-chart-2/10 border-chart-2/30",
  "bg-chart-3/10 border-chart-3/30",
  "bg-chart-4/10 border-chart-4/30",
  "bg-chart-5/10 border-chart-5/30",
  "bg-chart-6/10 border-chart-6/30",
];

const LEFT_ACCENT = [
  "border-l-chart-1",
  "border-l-chart-2",
  "border-l-chart-3",
  "border-l-chart-4",
  "border-l-chart-5",
  "border-l-chart-6",
];

function wrap(index: number): number {
  return ((index % CATEGORY_HUES) + CATEGORY_HUES) % CATEGORY_HUES;
}

export function categoryDotClass(index: number): string {
  return DOT[wrap(index)];
}

export function categoryLeftAccentClass(index: number): string {
  return LEFT_ACCENT[wrap(index)];
}

// A colored dot + neutral (foreground) label. The dot carries the category
// color for fast scanning; the text stays high-contrast so it's always
// readable — unlike colored-text-on-tint, which can fall below contrast.
export function CategoryBadge({
  label,
  index,
  className,
}: {
  label: string;
  index: number;
  className?: string;
}) {
  const i = wrap(index);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium text-foreground",
        PILL[i],
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", DOT[i])} aria-hidden />
      {label}
    </span>
  );
}
