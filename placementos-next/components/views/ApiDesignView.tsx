"use client";

import { useMemo, useState } from "react";
import { API_DESIGN_QA } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { QaItem } from "@/components/shared/QaItem";
import { SearchFilterBar } from "@/components/shared/SearchFilterBar";

const SECTIONS = ["all", "Basics", "Auth & Security", "Scale & Ops", "Advanced"];
const SECTION_ORDER = SECTIONS.slice(1);

export function ApiDesignView() {
  const { progress, toggleProblem } = useProgress();
  const [section, setSection] = useState("all");
  const [search, setSearch] = useState("");

  const done = API_DESIGN_QA.filter((item) => progress.solvedProblems[item.id]).length;
  const visible = useMemo(
    () =>
      API_DESIGN_QA.filter((item) => {
        const matchesSection = section === "all" ? true : item.section === section;
        const matchesSearch = item.question.toLowerCase().includes(search.toLowerCase());
        return matchesSection && matchesSearch;
      }),
    [section, search]
  );

  return (
    <section className="rounded-xl border bg-card p-4 shadow-sm">
      <PanelHeader
        title="API Design Interview Q&A"
        subtitle={`${done}/${API_DESIGN_QA.length} revised · ${visible.length} shown · condensed from a 100-question bank`}
      />
      <div className="mt-3">
        <SearchFilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search questions..."
          filterValue={section}
          onFilterChange={setSection}
          filterOptions={SECTIONS.map((s) => ({ value: s, label: s === "all" ? "All Sections" : s }))}
        />
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {visible.map((item) => (
          <QaItem
            key={item.id}
            question={item.question}
            answer={item.answer}
            meta={item.section}
            categoryIndex={SECTION_ORDER.indexOf(item.section)}
            done={Boolean(progress.solvedProblems[item.id])}
            onToggle={() => toggleProblem(item.id)}
          />
        ))}
      </ul>
    </section>
  );
}
