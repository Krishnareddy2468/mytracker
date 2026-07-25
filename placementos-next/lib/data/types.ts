export type Level = "easy" | "medium" | "hard";

export interface Problem {
  id: string;
  name: string;
  tag: string;
  level: Level;
  lcNumber: number | null;
  sourceLabel: string;
}

export interface PlanStat {
  value: string;
  label: string;
}

export interface PlanMeta {
  title: string;
  subtitle: string;
  summary: string;
  stats: PlanStat[];
}

export interface TargetRole {
  title: string;
  role: string;
  package: string;
}

export interface Phase {
  id: number;
  start: number;
  end: number;
  name: string;
  focus: string;
  color: string;
}

export interface RoadmapWeek {
  id: string;
  label: string;
  start: number;
  end: number;
  phaseId: number;
  title: string;
  bullets: string[];
}

export interface TimetableBlock {
  title: string;
  start: number;
  end: number;
  tasks: string[];
}

export interface CseSubject {
  id: string;
  name: string;
  short: string;
  angle: string;
  checklist: string[];
}

export interface CseQuestion {
  id: string;
  subject: string;
  subjectId: string;
  question: string;
  answer: string;
  youtube: string;
}

export interface AiSkill {
  id: string;
  title: string;
  description: string;
  youtube: string;
}

export interface InterviewRound {
  title: string;
  focus: string;
  checklist: string[];
}

export interface CompanyPlaybookTrack {
  title: string;
  focus: string;
  proof: string;
  checklist: string[];
}

export interface SystemDesignCase {
  id: string;
  title: string;
  prompt: string;
  checklist: string[];
}

export interface ToolkitGroup {
  title: string;
  items: string[];
}

export interface IronRule {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface PythonCurriculumChapter {
  id: string;
  chapter: number;
  title: string;
  days: string;
  points: string[];
}

export type QaTopic = "Core" | "OOP" | "Advanced" | "Data";

export interface PythonQaItem {
  id: string;
  topic: QaTopic;
  level: Level;
  question: string;
  answer: string;
}

export type ProjectTier = "Build" | "Stretch";

export interface Project {
  id: string;
  num: number;
  title: string;
  tier: ProjectTier;
  effort: string;
  stack: string;
  build: string;
  whyItLands: string;
  phases: string[];
  talkingPoint: string;
  proof: string;
}

export interface DayPlanEntry {
  day: number;
  weekId: string;
  weekLabel: string;
  weekTitle: string;
  dayType: "standard" | "review" | "mock";
  dsa: string[];
  revision: string[];
  python: string[];
  coreSubjectId: string;
  coreQuestionId: string;
  systemCaseId: string;
  mission: string;
  special: string;
}

export type TechQaDomain =
  | "SQL"
  | "ML"
  | "DL"
  | "NLP"
  | "GenAI"
  | "Agents"
  | "Meta";

export interface TechQaItem {
  id: string;
  domain: TechQaDomain;
  question: string;
  answer: string;
}

export interface LinuxSnippet {
  id: string;
  title: string;
  snippet: string;
  note: string;
}

export type ApiQaSection =
  | "Basics"
  | "Auth & Security"
  | "Scale & Ops"
  | "Advanced";

export interface ApiQaItem {
  id: string;
  section: ApiQaSection;
  question: string;
  answer: string;
}
