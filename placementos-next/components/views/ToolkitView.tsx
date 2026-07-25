import { IRON_RULES, TIMETABLE, TOOLKIT } from "@/lib/data";
import { minutesToClock } from "@/lib/date-utils";
import { PanelHeader } from "@/components/shared/PanelHeader";

export function ToolkitView() {
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Non-Negotiable Daily Schedule" subtitle="Your day is fixed so decision fatigue disappears." />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TIMETABLE.map((block) => (
            <div key={block.title} className="rounded-lg border p-3">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {minutesToClock(block.start)} - {minutesToClock(block.end)}
              </p>
              <h4 className="mt-1 text-sm font-semibold">{block.title}</h4>
              <ul className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                {block.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Saturday</p>
            <h4 className="mt-1 text-sm font-semibold">Full Week Review</h4>
            <p className="mt-1 text-xs text-muted-foreground">Re-solve all week problems without hints. No new content.</p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Your Complete Toolkit" subtitle="Everything grouped so you never waste time hunting resources." />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLKIT.map((group) => (
            <div key={group.title} className="rounded-lg border p-3">
              <h4 className="text-sm font-semibold">{group.title}</h4>
              <ul className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Iron Rules" subtitle="Break these and the plan stops compounding." />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {IRON_RULES.map((rule) => (
            <div key={rule.id} className="rounded-lg border p-3">
              <span className="font-mono text-xs font-semibold text-primary">{rule.icon}</span>
              <h4 className="mt-1 text-sm font-semibold">{rule.title}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{rule.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
