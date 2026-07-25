"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { PLAN_META, DAY_COUNT, PROBLEMS, CSE_QUESTIONS, SYSTEM_DESIGN_CASES } from "@/lib/data";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { computeCurrentStreak, computeDayStreak } from "@/lib/progress/streaks";
import { getTodayISO } from "@/lib/date-utils";
import { NAV_SECTIONS } from "@/lib/nav-config";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

function Brand() {
  return (
    <div>
      <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
        {PLAN_META.title}
      </span>
      <h1 className="mt-3 text-lg font-semibold text-sidebar-foreground">{PLAN_META.subtitle}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{PLAN_META.summary}</p>
    </div>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { progress, syncMode, startFromTomorrow, resetAll } = useProgress();

  const day = progress.selectedDay;
  const todayISO = getTodayISO();
  const dayStreak = computeDayStreak(progress.completedDays, day);
  const leetcodeStreak = computeCurrentStreak(progress.checkIns, "leetcode", todayISO);
  const githubStreak = computeCurrentStreak(progress.checkIns, "github", todayISO);
  const solvedProblemCount = Object.values(PROBLEMS).filter((p) => progress.solvedProblems[p.id]).length;
  const revisedTheoryCount = CSE_QUESTIONS.filter((q) => progress.solvedProblems[q.id]).length;
  const designDoneCount = SYSTEM_DESIGN_CASES.filter((c) => progress.solvedProblems[`system:${c.id}`]).length;
  const doneDays = Object.values(progress.completedDays).filter(Boolean).length;

  const metrics = [
    { label: "Current Day", value: day },
    { label: "Day Streak", value: dayStreak },
    { label: "LeetCode Streak", value: leetcodeStreak },
    { label: "GitHub Streak", value: githubStreak },
    { label: "Problems Solved", value: solvedProblemCount },
    { label: "Completed Days", value: `${doneDays}/${DAY_COUNT}` },
    { label: "Theory Revised", value: revisedTheoryCount },
    { label: "Design Cases", value: designDoneCount },
  ];

  return (
    <>
      <div className="rounded-xl border border-sidebar-border bg-card p-4 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Single User Mode</p>
        <p className="mt-1 text-sm">
          Sync: <strong className="font-medium">{syncMode}</strong>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Progress saves automatically so you can restart fast every day.</p>
        <div className="mt-3 flex flex-col gap-2">
          <Button size="sm" variant="outline" onClick={() => startFromTomorrow()}>
            Start Plan From Today
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => {
              if (window.confirm(`Reset all ${DAY_COUNT}-day progress?`)) resetAll();
            }}
          >
            Reset All Progress
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-xl border border-sidebar-border bg-card p-3 shadow-sm">
            <p className="text-lg font-semibold leading-none">{metric.value}</p>
            <p className="mt-1 text-[11px] leading-tight text-muted-foreground">{metric.label}</p>
          </div>
        ))}
      </div>

      <nav className="flex flex-1 flex-col gap-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
              {section.label}
            </p>
            <div className="mt-1.5 flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                      active
                        ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                        : "font-medium text-sidebar-foreground hover:bg-sidebar-accent/50"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        active ? "text-sidebar-primary" : "text-muted-foreground group-hover:text-sidebar-foreground"
                      )}
                      strokeWidth={2}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </>
  );
}

function SidebarShell({ children }: { children: ReactNode }) {
  return <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5">{children}</div>;
}

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop: always-visible sidebar */}
      <aside className="hidden md:flex md:h-screen md:w-72 md:shrink-0 md:flex-col md:border-r md:border-sidebar-border md:bg-sidebar">
        <SidebarShell>
          <div className="flex items-start justify-between gap-3">
            <Brand />
            <ThemeToggle />
          </div>
          <SidebarBody />
        </SidebarShell>
      </aside>

      {/* Mobile: compact bar + slide-over drawer */}
      <div className="flex items-center justify-between border-b border-sidebar-border bg-sidebar p-3 md:hidden">
        <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
          {PLAN_META.title}
        </span>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger render={<Button type="button" variant="outline" size="icon" className="h-8 w-8" />}>
              <Menu className="h-4 w-4" />
            </SheetTrigger>
            <SheetContent side="left" className="w-80 max-w-[85vw] p-0">
              <SheetHeader className="border-b">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <SidebarShell>
                <SidebarBody onNavigate={() => setMobileOpen(false)} />
              </SidebarShell>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </>
  );
}
