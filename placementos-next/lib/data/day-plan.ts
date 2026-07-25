import type { DayPlanEntry, Phase, RoadmapWeek } from "./types";
import { DAY_COUNT, PHASES, ROADMAP_WEEKS } from "./config";
import { dsaTracks, pythonRotation } from "./problems";
import { CSE_QUESTIONS } from "./cse";
import { SYSTEM_DESIGN_CASES } from "./system-design";

export function getPhaseMeta(day: number): Phase {
  return PHASES.find((phase) => day >= phase.start && day <= phase.end) ?? PHASES[0];
}

function getWeekMeta(day: number): RoadmapWeek {
  return ROADMAP_WEEKS.find((week) => day >= week.start && day <= week.end) ?? ROADMAP_WEEKS[0];
}

// Bumping DAY_COUNT only requires: (1) PHASES' last `end` (already reads
// DAY_COUNT directly), (2) a new ROADMAP_WEEKS entry for the added days.
// This function's trailing `mixed` fallback has no upper bound, so it
// already covers any day count beyond 52 with zero changes.
function getTrackForDay(day: number): readonly string[] {
  if (day <= 8) return dsaTracks.foundation;
  if (day <= 15) return dsaTracks.stackSearch;
  if (day <= 22) return dsaTracks.linkedHeap;
  if (day <= 30) return dsaTracks.trees;
  if (day <= 37) return dsaTracks.graphs;
  if (day <= 43) return dsaTracks.backtracking;
  if (day <= 52) return dsaTracks.dp;
  return dsaTracks.mixed;
}

function getDailyType(day: number): DayPlanEntry["dayType"] {
  if (day % 7 === 6) return "review";
  if (day % 7 === 0) return "mock";
  return "standard";
}

const coreQuestionRotation: string[] = CSE_QUESTIONS.map((item) => item.id);
const systemRotation: string[] = SYSTEM_DESIGN_CASES.map((item) => item.id);

export const DAY_PLAN: Record<number, DayPlanEntry> = Array.from({ length: DAY_COUNT }, (_, index) => {
  const day = index + 1;
  const phase = getPhaseMeta(day);
  const week = getWeekMeta(day);
  const dayType = getDailyType(day);
  const track = getTrackForDay(day);
  const rotationIndex = index % track.length;
  const dsa = [
    track[rotationIndex],
    track[(rotationIndex + 1) % track.length],
    track[(rotationIndex + 2) % track.length],
  ];
  const revision = [
    track[(rotationIndex + track.length - 1) % track.length],
    track[(rotationIndex + track.length - 2) % track.length],
  ];
  const python = [
    pythonRotation[index % pythonRotation.length],
    pythonRotation[(index + 4) % pythonRotation.length],
  ];
  const coreQuestionId = coreQuestionRotation[index % coreQuestionRotation.length];
  const coreSubjectId = CSE_QUESTIONS.find((item) => item.id === coreQuestionId)?.subjectId ?? "os";
  const systemCaseId = systemRotation[index % systemRotation.length];

  let mission = `${phase.name}: solve 3 Python-first problems, revise 1 AI concept, and close the day with notebook review.`;
  let special = "Stay inside the internship plan. Connect every task to a round: OA, ML theory, project, design, or HR.";

  if (dayType === "review") {
    mission = "Review day: re-solve weak problems, revise AI notes, and clean up mistakes.";
    special = "No new content today. Re-solve, revise, and improve your project or resume proof.";
  }

  if (dayType === "mock") {
    mission = "Mock day: timed OA practice, AI theory recall, project explanation, and speaking clarity.";
    special = "Run one mock round, review mistakes, and say each answer out loud.";
  }

  if (day <= 15) {
    special = "Priority 1: get Python, FastAPI, SQL, DSA, and API design live-coding-ready. This is the foundation everything else builds on.";
  }

  if (day >= 16 && day <= 35) {
    special = "AI core phase. Pair coding practice with ML/DL theory and one notebook experiment.";
  }

  if (day >= 36 && day <= 42) {
    special = "Priority 2: AI Engineer topics + projects. Explain RAG, embeddings, evaluation, latency, cost, and safety like an interviewer is listening.";
  }

  if (day >= 43 && day <= 50) {
    special = "Priority 2 continued: project week. Ship AI features with FastAPI, vector DB or ML pipeline, README, tests, and deployment. System design is lowest priority — only after the above is solid.";
  }

  // Open-ended (no upper bound) — already covers every day through Sept 30
  // and beyond with no change needed when DAY_COUNT is bumped again.
  if (day >= 51) {
    special = "Finish strong with OA mocks, ML/LLM mocks, project deep dives, HR stories, referrals, and targeted applications. Bring in system design (priority 3) now that the rest is solid.";
  }

  return {
    day,
    weekId: week.id,
    weekLabel: week.label,
    weekTitle: week.title,
    dayType,
    dsa,
    revision,
    python,
    coreSubjectId,
    coreQuestionId,
    systemCaseId,
    mission,
    special,
  };
}).reduce<Record<number, DayPlanEntry>>((acc, item) => {
  acc[item.day] = item;
  return acc;
}, {});
