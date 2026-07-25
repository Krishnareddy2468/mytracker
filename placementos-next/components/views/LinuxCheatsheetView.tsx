"use client";

import { LINUX_CHEATSHEET } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { cn } from "@/lib/utils";

export function LinuxCheatsheetView() {
  const { progress, toggleProblem } = useProgress();
  const done = LINUX_CHEATSHEET.filter((item) => progress.solvedProblems[item.id]).length;

  return (
    <section className="rounded-xl border bg-card p-4 shadow-sm">
      <PanelHeader
        title="Linux Shell Scripting Cheat Sheet"
        subtitle={`${done}/${LINUX_CHEATSHEET.length} patterns practiced · for sysadmin-style rounds`}
      />
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        {LINUX_CHEATSHEET.map((item) => {
          const isDone = Boolean(progress.solvedProblems[item.id]);
          return (
            <div key={item.id} className={cn("rounded-lg border p-3", isDone && "border-primary/30 bg-primary/5")}>
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold">{item.title}</h4>
                <button
                  type="button"
                  onClick={() => toggleProblem(item.id)}
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors",
                    isDone ? "border-primary bg-primary text-primary-foreground" : "border-input text-transparent hover:border-primary/50"
                  )}
                  aria-pressed={isDone}
                >
                  ✓
                </button>
              </div>
              <pre className="mt-2 overflow-x-auto rounded-md bg-muted p-2.5 font-mono text-xs leading-relaxed text-foreground">
                {item.snippet}
              </pre>
              <p className="mt-2 text-xs text-muted-foreground">{item.note}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
