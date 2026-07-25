import { PHASES, PLAN_META, ROADMAP_WEEKS, TARGET_ROLES } from "@/lib/data";
import { PanelHeader } from "@/components/shared/PanelHeader";

export function RoadmapView() {
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title={PLAN_META.title} subtitle={PLAN_META.subtitle} />
        <p className="mt-2 text-sm text-muted-foreground">{PLAN_META.summary}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {PLAN_META.stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border p-3 text-center">
              <p className="text-lg font-semibold leading-none">{stat.value}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Your Target Roles" subtitle="Every part of the tracker is tuned to these interviews." />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TARGET_ROLES.map((role) => (
            <div key={role.title} className="rounded-lg border p-3">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{role.title}</p>
              <h4 className="mt-1 text-sm font-semibold">{role.role}</h4>
              <span className="text-xs text-muted-foreground">{role.package}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Full Roadmap" subtitle="Short, focused, and easy to follow day by day." />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((phase) => (
            <div key={phase.id} className="overflow-hidden rounded-lg border">
              <div className="h-1.5" style={{ backgroundColor: phase.color }} />
              <div className="p-3">
                <span className="font-mono text-xs text-muted-foreground">0{phase.id}</span>
                <h4 className="mt-1 text-sm font-semibold">{phase.name}</h4>
                <p className="text-xs text-muted-foreground">
                  Days {phase.start}-{phase.end}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{phase.focus}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {ROADMAP_WEEKS.map((week) => (
            <div key={week.id} className="rounded-lg border p-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{week.label}</p>
                  <h4 className="text-sm font-semibold">{week.title}</h4>
                </div>
                <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
                  Days {week.start}-{week.end}
                </span>
              </div>
              <ul className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                {week.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
