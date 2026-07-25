"use client";

import { PROJECTS } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { cn } from "@/lib/utils";

export function ProjectsView() {
  const { progress, toggleProblem } = useProgress();
  const projectDone = PROJECTS.filter((p) => progress.solvedProblems[p.id]).length;
  const buildCount = PROJECTS.filter((p) => p.tier === "Build").length;

  return (
    <section className="rounded-xl border bg-card p-4 shadow-sm">
      <PanelHeader
        title="AI Engineering Projects"
        subtitle={`${projectDone}/${PROJECTS.length} done · curated from the BASWE 15-project guide`}
      />
      <div className="mt-3 rounded-lg border bg-primary/5 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Strategy</span>
          <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
            Build {buildCount}, not 15
          </span>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          The guide&apos;s own rule: two deep, polished projects beat five shallow ones. Build the {buildCount} marked{" "}
          <strong>Build</strong> first (each ~2 weeks); add a <strong>Stretch</strong> pick only if time allows. One
          week per project only covers the MVP (phases 1-3) — the polish phases are what make it portfolio-grade.
        </p>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {PROJECTS.map((project) => {
          const done = Boolean(progress.solvedProblems[project.id]);
          return (
            <div key={project.id} className={cn("flex flex-col gap-2 rounded-lg border p-4", done && "border-primary/30 bg-primary/5")}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  BASWE #{project.num} · {project.effort}
                </span>
                <button
                  type="button"
                  onClick={() => toggleProblem(project.id)}
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors",
                    done ? "border-primary bg-primary text-primary-foreground" : "border-input text-transparent hover:border-primary/50"
                  )}
                  aria-pressed={done}
                >
                  ✓
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold">{project.title}</h4>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium",
                    project.tier === "Build" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
                  )}
                >
                  {project.tier}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{project.stack}</p>
              <p className="text-sm">{project.build}</p>
              <div className="rounded-lg bg-muted p-2.5 text-xs text-muted-foreground">
                <strong className="text-foreground">Why it lands: </strong>
                {project.whyItLands}
              </div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Build plan</p>
              <ul className="flex flex-col gap-0.5 text-xs text-muted-foreground">
                {project.phases.map((phase) => (
                  <li key={phase}>{phase}</li>
                ))}
              </ul>
              <p className="text-xs">
                <strong>Headline metric:</strong> {project.proof}
              </p>
              <div className="rounded-lg bg-muted p-2.5 text-xs text-muted-foreground">
                <strong className="text-foreground">Interview: </strong>
                {project.talkingPoint}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
