"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { LevelBadge } from "./LevelBadge";
import { CategoryBadge, categoryLeftAccentClass } from "./CategoryBadge";
import type { Level } from "@/lib/data/types";

export function QaItem({
  question,
  answer,
  meta,
  level,
  categoryIndex,
  done,
  onToggle,
}: {
  question: string;
  answer: string;
  meta?: string;
  level?: Level;
  categoryIndex?: number;
  done: boolean;
  onToggle: () => void;
}) {
  const hasCategory = typeof categoryIndex === "number" && meta !== undefined;

  return (
    <li className={cn("flex gap-3 rounded-xl border p-3 shadow-sm transition-colors", done && "border-primary/30 bg-primary/5")}>
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
          done ? "border-primary bg-primary text-primary-foreground" : "border-input text-transparent hover:border-primary/50"
        )}
        aria-pressed={done}
      >
        <Check className="h-4 w-4" strokeWidth={3} />
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1.5">
          <p className={cn("text-sm font-semibold leading-snug text-foreground", done && "text-muted-foreground")}>
            {question}
          </p>
          <span className="flex shrink-0 items-center gap-1.5">
            {level ? <LevelBadge level={level} /> : null}
            {meta ? (
              hasCategory ? (
                <CategoryBadge label={meta} index={categoryIndex} />
              ) : (
                <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">{meta}</span>
              )
            ) : null}
          </span>
        </div>
        <p
          className={cn(
            "mt-2 rounded-md border-l-2 bg-muted/50 py-2 pr-2.5 pl-3 text-[13px] leading-relaxed text-foreground/80",
            hasCategory ? categoryLeftAccentClass(categoryIndex) : "border-l-border"
          )}
        >
          {answer}
        </p>
      </div>
    </li>
  );
}
