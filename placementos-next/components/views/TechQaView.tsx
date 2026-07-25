"use client";

import { useMemo, useState } from "react";
import { TECH_QA } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { QaItem } from "@/components/shared/QaItem";
import { SearchFilterBar } from "@/components/shared/SearchFilterBar";

const DOMAINS = ["all", "SQL", "ML", "DL", "NLP", "GenAI", "Agents", "Meta"];
// Stable color index per domain (order in the list, minus the "all" entry).
const DOMAIN_ORDER = DOMAINS.slice(1);

export function TechQaView() {
  const { progress, toggleProblem } = useProgress();
  const [domain, setDomain] = useState("all");
  const [search, setSearch] = useState("");

  const done = TECH_QA.filter((item) => progress.solvedProblems[item.id]).length;
  const visible = useMemo(
    () =>
      TECH_QA.filter((item) => {
        const matchesDomain = domain === "all" ? true : item.domain === domain;
        const matchesSearch = item.question.toLowerCase().includes(search.toLowerCase());
        return matchesDomain && matchesSearch;
      }),
    [domain, search]
  );

  return (
    <section className="rounded-xl border bg-card p-4 shadow-sm">
      <PanelHeader
        title="SQL, ML, DL, NLP, GenAI & Agents Q&A"
        subtitle={`${done}/${TECH_QA.length} revised · ${visible.length} shown`}
      />
      <div className="mt-3">
        <SearchFilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search questions..."
          filterValue={domain}
          onFilterChange={setDomain}
          filterOptions={DOMAINS.map((d) => ({ value: d, label: d === "all" ? "All Domains" : d }))}
        />
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {visible.map((item) => (
          <QaItem
            key={item.id}
            question={item.question}
            answer={item.answer}
            meta={item.domain}
            categoryIndex={DOMAIN_ORDER.indexOf(item.domain)}
            done={Boolean(progress.solvedProblems[item.id])}
            onToggle={() => toggleProblem(item.id)}
          />
        ))}
      </ul>
    </section>
  );
}
