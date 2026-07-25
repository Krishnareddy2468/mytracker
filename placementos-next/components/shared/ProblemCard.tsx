"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { LevelBadge } from "./LevelBadge";
import type { Problem } from "@/lib/data/types";

export function ProblemCard({
  problem,
  label,
  done,
  onToggle,
}: {
  problem: Problem;
  label?: string;
  done: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "flex flex-col gap-2 rounded-xl border p-3 text-left shadow-sm transition-all hover:border-primary/40 hover:shadow-md",
        done ? "border-primary/30 bg-primary/5" : "bg-card"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {label ? (
          <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
            {label}
          </span>
        ) : (
          <span />
        )}
        <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
          {done ? <Check className="h-3 w-3 text-primary" strokeWidth={3} /> : null}
          {problem.sourceLabel}
        </span>
      </div>
      <h4 className={cn("text-sm font-medium leading-snug", done && "text-muted-foreground line-through")}>
        {problem.name}
      </h4>
      <div className="mt-auto flex items-center gap-1.5 pt-0.5">
        <span className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
          {problem.tag}
        </span>
        <LevelBadge level={problem.level} />
      </div>
    </button>
  );
}
