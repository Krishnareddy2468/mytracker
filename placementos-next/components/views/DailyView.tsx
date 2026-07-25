"use client";

import { useMemo } from "react";
import {
  CSE_CORE_SUBJECTS,
  CSE_QUESTIONS,
  DAY_PLAN,
  PLAN_META,
  PROBLEMS,
  ROADMAP_WEEKS,
  SYSTEM_DESIGN_CASES,
  TIMETABLE,
  getPhaseMeta,
} from "@/lib/data";
import { minutesToClock } from "@/lib/date-utils";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { useLiveClock } from "@/hooks/use-live-clock";
import { DailyCheckInHero } from "@/components/streaks/DailyCheckInHero";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { ChecklistItem } from "@/components/shared/ChecklistItem";
import { ProblemCard } from "@/components/shared/ProblemCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const DAILY_LABELS = ["Pick 1", "Pick 2", "Pick 3"];

export function DailyView() {
  const { progress, toggleTask, toggleProblem, toggleCompleteDay, setNote } = useProgress();
  const now = useLiveClock();

  const day = progress.selectedDay;
  const phase = getPhaseMeta(day);
  const dayPlan = DAY_PLAN[day] ?? DAY_PLAN[1];
  const week = ROADMAP_WEEKS.find((item) => item.id === dayPlan.weekId) ?? ROADMAP_WEEKS[0];

  const nowMinutes = now ? now.getHours() * 60 + now.getMinutes() : -1;
  const currentBlock = TIMETABLE.find((b) => nowMinutes >= b.start && nowMinutes < b.end) ?? null;
  const nextBlock = TIMETABLE.find((b) => nowMinutes < b.start) ?? null;

  const timerLabel = useMemo(() => {
    if (!now) return "Loading schedule...";
    const nowSec = now.getSeconds();
    if (currentBlock) {
      const left = Math.max(0, currentBlock.end * 60 - (nowMinutes * 60 + nowSec));
      const minutes = Math.floor((left % 3600) / 60);
      const seconds = left % 60;
      return `${currentBlock.title} ends in ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
    if (nextBlock) {
      const left = Math.max(0, nextBlock.start * 60 - (nowMinutes * 60 + nowSec));
      const hours = Math.floor(left / 3600);
      const minutes = Math.floor((left % 3600) / 60);
      return `${nextBlock.title} starts in ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
    }
    return "Day closed. Reset early and protect sleep.";
  }, [now, currentBlock, nextBlock, nowMinutes]);

  const dsaItems = dayPlan.dsa.map((id) => PROBLEMS[id]).filter(Boolean);
  const pythonItems = dayPlan.python.map((id) => PROBLEMS[id]).filter(Boolean);
  const revisionItems = dayPlan.revision.map((id) => PROBLEMS[id]).filter(Boolean);
  const todayCoreQuestion = CSE_QUESTIONS.find((q) => q.id === dayPlan.coreQuestionId) ?? CSE_QUESTIONS[0];
  const todayCoreSubject = CSE_CORE_SUBJECTS.find((s) => s.id === dayPlan.coreSubjectId) ?? CSE_CORE_SUBJECTS[0];
  const todaySystemCase = SYSTEM_DESIGN_CASES.find((c) => c.id === dayPlan.systemCaseId) ?? SYSTEM_DESIGN_CASES[0];

  const { taskTotal, taskDone } = useMemo(() => {
    const total = TIMETABLE.reduce((acc, block) => acc + block.tasks.length, 0);
    let done = 0;
    TIMETABLE.forEach((block, blockIndex) => {
      block.tasks.forEach((_, taskIndex) => {
        if (progress.tasksDone[`${day}_${blockIndex}_${taskIndex}`]) done += 1;
      });
    });
    return { taskTotal: total, taskDone: done };
  }, [day, progress.tasksDone]);

  const autoPlanPriorities = useMemo(() => {
    const missed: string[] = [];
    for (let d = 1; d < day; d += 1) {
      const pastPlan = DAY_PLAN[d];
      if (!pastPlan) continue;
      [...pastPlan.dsa, ...pastPlan.python].forEach((id) => {
        if (!progress.solvedProblems[id] && !missed.includes(id)) missed.push(id);
      });
    }
    return missed.slice(0, 3).map((id) => PROBLEMS[id]).filter(Boolean);
  }, [day, progress.solvedProblems]);

  const completion = taskTotal ? Math.round((taskDone / taskTotal) * 100) : 0;
  const dayTypeLabel = dayPlan.dayType === "review" ? "Review Day" : dayPlan.dayType === "mock" ? "Mock Day" : "Build Day";

  return (
    <div className="flex flex-col gap-6">
      <DailyCheckInHero />

      <section className="rounded-2xl border bg-gradient-to-br from-primary/10 via-card to-card p-5 shadow-sm">
        <span className="inline-flex rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
          {PLAN_META.title}
        </span>
        <h2 className="mt-2 text-xl font-semibold">{PLAN_META.subtitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{PLAN_META.summary}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {PLAN_META.stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border bg-card/60 p-3 text-center">
              <p className="text-lg font-semibold leading-none">{stat.value}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-xl border bg-card p-4 shadow-sm xl:col-span-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Today&apos;s Mission</p>
          <h3 className="mt-1 font-semibold">
            Day {day} · {dayTypeLabel}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{dayPlan.mission}</p>
          <p className="mt-2 text-sm font-medium text-primary">{timerLabel}</p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Current Phase</p>
          <h3 className="mt-1 font-semibold">{phase.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{phase.focus}</p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Current Sprint</p>
          <h3 className="mt-1 font-semibold">{week.label}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{week.title}</p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Progress Today</p>
          <h3 className="mt-1 text-xl font-semibold">{completion}%</h3>
          <Progress value={completion} className="mt-2 h-2" />
          <p className="mt-2 text-xs text-muted-foreground">{taskDone}/{taskTotal} schedule tasks done</p>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <Button
          className="w-full sm:w-auto"
          variant={progress.completedDays[day] ? "secondary" : "default"}
          onClick={() => toggleCompleteDay(day)}
        >
          {progress.completedDays[day] ? "Day Completed ✓" : "Mark Day Complete"}
        </Button>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader title="Mission Control" subtitle={dayPlan.special} />
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Do Now</p>
            <h4 className="mt-1 text-sm font-semibold">{currentBlock ? currentBlock.title : "Recovery / Deep Rest"}</h4>
            <span className="text-xs text-muted-foreground">
              {currentBlock ? `${minutesToClock(currentBlock.start)} - ${minutesToClock(currentBlock.end)}` : "Outside active schedule"}
            </span>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Do Next</p>
            <h4 className="mt-1 text-sm font-semibold">{nextBlock ? nextBlock.title : "Shut down properly"}</h4>
            <span className="text-xs text-muted-foreground">
              {nextBlock ? `${minutesToClock(nextBlock.start)} - ${minutesToClock(nextBlock.end)}` : "No more work tonight"}
            </span>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Revision Focus</p>
            <h4 className="mt-1 text-sm font-semibold">
              {todayCoreSubject.short} + {todaySystemCase.title}
            </h4>
            <span className="text-xs text-muted-foreground">One theory answer, one design explanation, one notebook review.</span>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <PanelHeader title="Daily Checklist" subtitle="Simple checklist so you can finish today fast." />
            <div className="mt-3 flex flex-col gap-3">
              {TIMETABLE.map((block, blockIndex) => {
                const active = currentBlock === block;
                const passed = nowMinutes >= block.end;
                return (
                  <div
                    key={block.title}
                    className={cn(
                      "rounded-lg border p-3",
                      active && "border-primary/50 bg-primary/5",
                      passed && !active && "opacity-60"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-semibold">{block.title}</h4>
                        <span className="text-xs text-muted-foreground">
                          {minutesToClock(block.start)} - {minutesToClock(block.end)}
                        </span>
                      </div>
                      {active ? (
                        <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
                          Live
                        </span>
                      ) : null}
                    </div>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {block.tasks.map((task, taskIndex) => {
                        const key = `${day}_${blockIndex}_${taskIndex}`;
                        return (
                          <ChecklistItem
                            key={task}
                            label={task}
                            checked={Boolean(progress.tasksDone[key])}
                            onToggle={() => toggleTask(day, blockIndex, taskIndex)}
                          />
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <PanelHeader title="Quick Revision" subtitle="Two extra revision cards so theory and design stay fresh." />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <FocusCard
                label="Core Question"
                title={todayCoreSubject.name}
                body={todayCoreQuestion.question}
                done={Boolean(progress.solvedProblems[todayCoreQuestion.id])}
                onToggle={() => toggleProblem(todayCoreQuestion.id)}
              />
              <FocusCard
                label="System Design"
                title={todaySystemCase.title}
                body={todaySystemCase.prompt}
                done={Boolean(progress.solvedProblems[`system:${todaySystemCase.id}`])}
                onToggle={() => toggleProblem(`system:${todaySystemCase.id}`)}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {autoPlanPriorities.length > 0 ? (
            <div className="rounded-xl border border-[var(--color-chart-2)]/40 bg-[var(--color-chart-2)]/10 p-4 shadow-sm">
              <PanelHeader title="Auto-Pilot Recovery" subtitle="Dynamically planned from missed past tasks." />
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {autoPlanPriorities.map((problem) => (
                  <ProblemCard
                    key={problem.id}
                    problem={problem}
                    label="Catch up"
                    done={Boolean(progress.solvedProblems[problem.id])}
                    onToggle={() => toggleProblem(problem.id)}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <PanelHeader title="Today's DSA Picks" subtitle="Open these first. No deciding, just solve." />
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {dsaItems.map((problem, index) => (
                <ProblemCard
                  key={problem.id}
                  problem={problem}
                  label={DAILY_LABELS[index] ?? "Pick"}
                  done={Boolean(progress.solvedProblems[problem.id])}
                  onToggle={() => toggleProblem(problem.id)}
                />
              ))}
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold">Revision Queue</p>
              <p className="text-xs text-muted-foreground">Re-solve these today before you close.</p>
            </div>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {revisionItems.map((problem, index) => (
                <ProblemCard
                  key={problem.id}
                  problem={problem}
                  label={`Re-solve ${index + 1}`}
                  done={Boolean(progress.solvedProblems[problem.id])}
                  onToggle={() => toggleProblem(problem.id)}
                />
              ))}
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold">Python + FastAPI Depth</p>
              <p className="text-xs text-muted-foreground">Short Python and FastAPI drills to keep your backend edge strong.</p>
            </div>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {pythonItems.map((problem) => (
                <ProblemCard
                  key={problem.id}
                  problem={problem}
                  done={Boolean(progress.solvedProblems[problem.id])}
                  onToggle={() => toggleProblem(problem.id)}
                />
              ))}
            </div>
          </div>

          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <PanelHeader title="Notes + Tomorrow Queue" subtitle="Write mistakes once so revision becomes easy later." />
            <Textarea
              rows={6}
              className="mt-3"
              value={progress.dayNotes[day] ?? ""}
              onChange={(e) => setNote(day, e.target.value)}
              placeholder="Write mistakes, pattern names, the correct logic, and tomorrow's first problem."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FocusCard({
  label,
  title,
  body,
  done,
  onToggle,
}: {
  label: string;
  title: string;
  body: string;
  done: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={cn("rounded-lg border p-3", done && "border-primary/30 bg-primary/5")}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
        <Button size="sm" variant={done ? "secondary" : "outline"} className="h-6 px-2 text-[11px]" onClick={onToggle}>
          {done ? "Done" : "Mark"}
        </Button>
      </div>
      <h4 className="mt-1.5 text-sm font-semibold">{title}</h4>
      <p className="mt-1 text-xs text-muted-foreground">{body}</p>
    </div>
  );
}
