"use client";

import { useMemo, useState } from "react";
import { PYTHON_CURRICULUM, PYTHON_QA } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { Check } from "lucide-react";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { QaItem } from "@/components/shared/QaItem";
import { SearchFilterBar } from "@/components/shared/SearchFilterBar";
import { cn } from "@/lib/utils";

const TOPICS = ["all", "Core", "OOP", "Advanced", "Data"];
const TOPIC_ORDER = TOPICS.slice(1);

export function PythonMasteryView() {
  const { progress, toggleProblem } = useProgress();
  const [topic, setTopic] = useState("all");
  const [search, setSearch] = useState("");

  const chapterDone = PYTHON_CURRICULUM.filter((c) => progress.solvedProblems[c.id]).length;
  const qaDone = PYTHON_QA.filter((q) => progress.solvedProblems[q.id]).length;

  const visibleQa = useMemo(
    () =>
      PYTHON_QA.filter((item) => {
        const matchesTopic = topic === "all" ? true : item.topic === topic;
        const matchesSearch = item.question.toLowerCase().includes(search.toLowerCase());
        return matchesTopic && matchesSearch;
      }),
    [topic, search]
  );

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader
          title="Python Curriculum"
          subtitle={`${chapterDone}/${PYTHON_CURRICULUM.length} chapters done · full Complete Python Notes path`}
        />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {PYTHON_CURRICULUM.map((chapter) => {
            const done = Boolean(progress.solvedProblems[chapter.id]);
            return (
              <div key={chapter.id} className={cn("rounded-lg border p-3", done && "border-primary/30 bg-primary/5")}>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Chapter {chapter.chapter} · {chapter.days}
                    </p>
                    <h4 className="text-sm font-semibold">{chapter.title}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleProblem(chapter.id)}
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                      done ? "border-primary bg-primary text-primary-foreground" : "border-input text-transparent hover:border-primary/50"
                    )}
                    aria-pressed={done}
                  >
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </button>
                </div>
                <ul className="mt-2 flex flex-col gap-1 pl-4 text-[13px] leading-relaxed text-muted-foreground marker:text-primary/50 [&>li]:list-disc">
                  {chapter.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <PanelHeader
          title="Python Interview Q&A"
          subtitle={`${qaDone}/${PYTHON_QA.length} answers revised · ${visibleQa.length} shown`}
        />
        <div className="mt-3">
          <SearchFilterBar
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search Python questions..."
            filterValue={topic}
            onFilterChange={setTopic}
            filterOptions={TOPICS.map((t) => ({ value: t, label: t === "all" ? "All Topics" : t }))}
          />
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {visibleQa.map((item) => (
            <QaItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              meta={item.topic}
              level={item.level}
              categoryIndex={TOPIC_ORDER.indexOf(item.topic)}
              done={Boolean(progress.solvedProblems[item.id])}
              onToggle={() => toggleProblem(item.id)}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}
