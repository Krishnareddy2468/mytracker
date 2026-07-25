"use client";

import { CSE_CORE_SUBJECTS, CSE_QUESTIONS, DAY_PLAN, SYSTEM_DESIGN_CASES } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { QaItem } from "@/components/shared/QaItem";
import { cn } from "@/lib/utils";

export function CoreSqlView() {
  const { progress, toggleProblem } = useProgress();
  const day = progress.selectedDay;
  const dayPlan = DAY_PLAN[day] ?? DAY_PLAN[1];
  const todayCoreSubject = CSE_CORE_SUBJECTS.find((s) => s.id === dayPlan.coreSubjectId) ?? CSE_CORE_SUBJECTS[0];
  const todayCoreQuestion = CSE_QUESTIONS.find((q) => q.id === dayPlan.coreQuestionId) ?? CSE_QUESTIONS[0];
  const todaySystemCase = SYSTEM_DESIGN_CASES.find((c) => c.id === dayPlan.systemCaseId) ?? SYSTEM_DESIGN_CASES[0];
  const revisedCount = CSE_QUESTIONS.filter((q) => progress.solvedProblems[q.id]).length;
  const designDone = Boolean(progress.solvedProblems[`system:${todaySystemCase.id}`]);

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader
          title="Core + SQL Revision"
          subtitle={`${revisedCount}/${CSE_QUESTIONS.length} interview answers revised`}
        />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CSE_CORE_SUBJECTS.map((subject) => (
            <div
              key={subject.id}
              className={cn("rounded-lg border p-3", subject.id === todayCoreSubject.id && "border-primary/40 bg-primary/5")}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] text-muted-foreground">{subject.short}</span>
                  <h4 className="text-sm font-semibold">{subject.name}</h4>
                </div>
                {subject.id === todayCoreSubject.id ? (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
                    Today
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{subject.angle}</p>
              <ul className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                {subject.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Today's Interview Focus" subtitle="Explain one theory answer and one design case out loud today." />
        <ul className="mt-3 flex flex-col gap-2">
          <QaItem
            question={`${todayCoreQuestion.subject} Theory: ${todayCoreQuestion.question}`}
            answer={todayCoreQuestion.answer}
            meta="Today's Focus"
            done={Boolean(progress.solvedProblems[todayCoreQuestion.id])}
            onToggle={() => toggleProblem(todayCoreQuestion.id)}
          />
        </ul>
        <div className={cn("mt-3 rounded-lg border p-3", designDone && "border-primary/30 bg-primary/5")}>
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => toggleProblem(`system:${todaySystemCase.id}`)}
              className={cn(
                "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors",
                designDone ? "border-primary bg-primary text-primary-foreground" : "border-input text-transparent hover:border-primary/50"
              )}
              aria-pressed={designDone}
            >
              ✓
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold">System Design: {todaySystemCase.title}</h4>
                <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
                  Today&apos;s Case
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{todaySystemCase.prompt}</p>
              <ul className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                {todaySystemCase.checklist.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
