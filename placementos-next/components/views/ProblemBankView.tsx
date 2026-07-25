"use client";

import { useMemo, useState } from "react";
import { PROBLEMS } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { SearchFilterBar } from "@/components/shared/SearchFilterBar";
import { ProblemCard } from "@/components/shared/ProblemCard";
import { LevelLegend } from "@/components/shared/LevelBadge";

const FILTERS = [
  { value: "all", label: "All Topics" },
  { value: "python", label: "Python" },
  { value: "fastapi", label: "FastAPI" },
  { value: "array", label: "Array" },
  { value: "two-pointers", label: "Two Pointers" },
  { value: "sliding-window", label: "Sliding Window" },
  { value: "string", label: "String" },
  { value: "linked-list", label: "Linked List" },
  { value: "stack", label: "Stack" },
  { value: "binary-search", label: "Binary Search" },
  { value: "heap", label: "Heap" },
  { value: "tree", label: "Tree" },
  { value: "graph", label: "Graph" },
  { value: "backtracking", label: "Backtracking" },
  { value: "dp", label: "DP" },
  { value: "greedy", label: "Greedy" },
  { value: "intervals", label: "Intervals" },
  { value: "matrix", label: "Matrix" },
  { value: "trie", label: "Trie" },
  { value: "bit", label: "Bit Manipulation" },
  { value: "service-round", label: "Service Round" },
];

export function ProblemBankView() {
  const { progress, toggleProblem } = useProgress();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const allProblems = useMemo(() => Object.values(PROBLEMS), []);
  const visible = useMemo(
    () =>
      allProblems.filter((problem) => {
        const matchesFilter = filter === "all" ? true : problem.tag === filter;
        const matchesSearch = problem.name.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
      }),
    [allProblems, filter, search]
  );

  return (
    <section className="rounded-xl border bg-card p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <PanelHeader title="Problem Bank" subtitle={`${visible.length}/${allProblems.length} visible`} />
        <LevelLegend />
      </div>
      <div className="mt-3">
        <SearchFilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search problem name..."
          filterValue={filter}
          onFilterChange={setFilter}
          filterOptions={FILTERS}
        />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((problem) => (
          <ProblemCard
            key={problem.id}
            problem={problem}
            done={Boolean(progress.solvedProblems[problem.id])}
            onToggle={() => toggleProblem(problem.id)}
          />
        ))}
      </div>
    </section>
  );
}
