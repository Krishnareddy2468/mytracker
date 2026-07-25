"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChecklistItem({
  label,
  checked,
  onToggle,
  className,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <li className={cn("flex items-start gap-2.5", className)}>
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input bg-background text-transparent hover:border-primary/50"
        )}
        aria-pressed={checked}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </button>
      <span className={cn("text-sm leading-tight", checked && "text-muted-foreground line-through")}>{label}</span>
    </li>
  );
}
