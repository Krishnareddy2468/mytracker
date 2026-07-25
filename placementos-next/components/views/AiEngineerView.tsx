import { AI_ENGINEER_SKILLS, COMPANY_PLAYBOOK, INTERVIEW_ROUNDS } from "@/lib/data";
import { PanelHeader } from "@/components/shared/PanelHeader";

export function AiEngineerView() {
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="AI Engineer Stack Map" subtitle="High-yield concepts to revise for AI engineering internship roles." />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AI_ENGINEER_SKILLS.map((skill) => (
            <div key={skill.id} className="rounded-lg border p-3">
              <h4 className="text-sm font-semibold">{skill.title}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{skill.description}</p>
              <a
                href={skill.youtube}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-xs font-medium text-primary hover:underline"
              >
                ► Watch Tutorial
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Internship Interview Rounds" subtitle="Prepare every round type instead of guessing what comes next." />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INTERVIEW_ROUNDS.map((round) => (
            <div key={round.title} className="rounded-lg border p-3">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{round.focus}</p>
              <h4 className="mt-1 text-sm font-semibold">{round.title}</h4>
              <ul className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                {round.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader
          title="Product + Startup Playbook"
          subtitle="Use both tracks so you are ready for structured interviews and practical build rounds."
        />
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {COMPANY_PLAYBOOK.map((track) => (
            <div key={track.title} className="rounded-lg border p-3">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{track.focus}</p>
              <h4 className="mt-1 text-sm font-semibold">{track.title}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{track.proof}</p>
              <ul className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                {track.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
