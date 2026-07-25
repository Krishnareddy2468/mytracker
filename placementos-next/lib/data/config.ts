import type {
  PlanMeta,
  TargetRole,
  Phase,
  RoadmapWeek,
  TimetableBlock,
} from "./types";

// Plan runs from today through Sept 30, 2026 (67 days).
export const DAY_COUNT = 67;

export const PLAN_META: PlanMeta = {
  title: "AI Internship Sprint",
  subtitle: "Crack AI Engineering Internship Rounds",
  summary:
    "Priority order: 1) Python, FastAPI, SQL, DSA & API design for live coding, 2) AI Engineer topics + projects, 3) System design last.",
  stats: [
    { value: String(DAY_COUNT), label: "Days" },
    { value: "4", label: "Phases" },
    { value: "8", label: "Round Types" },
    { value: "6", label: "Projects" },
    { value: "57", label: "Python Q&A" },
  ],
};

export const TARGET_ROLES: TargetRole[] = [
  { title: "AI Product Teams", role: "AI Engineer Intern", package: "LLM apps + backend" },
  { title: "ML Startups", role: "ML Engineer Intern", package: "Modeling + deployment" },
  { title: "GenAI Teams", role: "RAG / Agent Intern", package: "Embeddings + evals" },
  { title: "Platform Teams", role: "Backend AI Intern", package: "APIs + data + MLOps" },
];

// Phases 1-3 are a fixed curriculum length; only the last phase stretches
// with DAY_COUNT, since it's the open-ended "keep interviewing" tail.
// Colors reference the categorical CSS variables defined once in
// globals.css (--chart-1..4) so the palette has one source of truth and
// adapts automatically to light/dark mode — no hex codes here to maintain.
export const PHASES: Phase[] = [
  { id: 1, start: 1, end: 15, name: "Coding + Python Base", focus: "Python, Git, DSA patterns, SQL basics, API thinking", color: "var(--color-chart-1)" },
  { id: 2, start: 16, end: 35, name: "ML + Deep Learning Core", focus: "NumPy, Pandas, scikit-learn, PyTorch, metrics, NLP/CV basics", color: "var(--color-chart-2)" },
  { id: 3, start: 36, end: 50, name: "GenAI + Backend Build", focus: "LLMs, RAG, agents, FastAPI, vector DBs, Docker, deployment", color: "var(--color-chart-3)" },
  { id: 4, start: 51, end: DAY_COUNT, name: "Rounds + Offer Finish", focus: "OA, DSA, ML theory, project deep dives, HR, applications, mocks", color: "var(--color-chart-4)" },
];

export const ROADMAP_WEEKS: RoadmapWeek[] = [
  {
    id: "w1", label: "Week 1", start: 1, end: 7, phaseId: 1,
    title: "Python, Git, Arrays, Strings & Hashing",
    bullets: [
      "Python syntax, OOP, venv, pip, Git/GitHub workflow",
      "Two Sum, Contains Duplicate, Valid Anagram",
      "Best Time to Buy/Sell Stock",
      "Product of Array Except Self",
      "Longest Substring Without Repeating Characters",
      "Daily: 3 DSA problems + 1 Python drill + mistake note",
    ],
  },
  {
    id: "w2", label: "Week 2", start: 8, end: 15, phaseId: 1,
    title: "DSA Patterns, SQL & API Basics",
    bullets: [
      "Valid Palindrome, 3Sum, Container With Most Water",
      "Reverse Linked List, Linked List Cycle, Merge Lists",
      "Valid Parentheses, Daily Temperatures",
      "Search Rotated Array, Find Minimum in Rotated Array",
      "SQL joins, GROUP BY, subqueries, REST API basics",
      "Weekend: mini FastAPI endpoint + re-solve weak problems",
    ],
  },
  {
    id: "w3", label: "Week 3", start: 16, end: 21, phaseId: 2,
    title: "ML Math, EDA & Classical Models",
    bullets: [
      "NumPy arrays, Pandas cleaning, visualization",
      "Linear/logistic regression, decision trees, random forest",
      "Train/test split, cross-validation, leakage, overfitting",
      "Metrics: accuracy, precision, recall, F1, ROC-AUC, RMSE",
    ],
  },
  {
    id: "w4", label: "Week 4", start: 22, end: 28, phaseId: 2,
    title: "Trees, Graphs, DP & ML Interview Theory",
    bullets: [
      "Invert Tree, Validate BST, LCA, Number of Islands",
      "Clone Graph, Course Schedule, DFS/BFS explanations",
      "Climbing Stairs, House Robber, Coin Change",
      "Word Break, Jump Game, Unique Paths",
      "Bias-variance, regularization, feature engineering",
      "Practice top-down and bottom-up DP",
    ],
  },
  {
    id: "w5", label: "Week 5", start: 29, end: 35, phaseId: 2,
    title: "Deep Learning, NLP & Computer Vision",
    bullets: [
      "PyTorch tensors, datasets, dataloaders, training loop",
      "MLP, backprop, activation, optimizers, dropout, batch norm",
      "CNN basics for vision, RNN/LSTM basics for sequence data",
      "Transformers: attention, embeddings, encoder vs decoder",
    ],
  },
  {
    id: "w6", label: "Week 6", start: 36, end: 42, phaseId: 3,
    title: "LLMs, RAG, Agents & AI System Design",
    bullets: [
      "Prompting, structured outputs, tool/function calling",
      "Embeddings, chunking, retrieval, reranking, vector DBs",
      "RAG evaluation: faithfulness, recall, latency, cost",
      "Design AI chatbot, semantic search, resume screener, agent",
    ],
  },
  {
    id: "w7", label: "Week 7", start: 43, end: 50, phaseId: 3,
    title: "Build and Deploy Internship Projects",
    bullets: [
      "Project 1: RAG assistant with FastAPI + vector DB + evals",
      "Project 2: ML pipeline or AI agent with clean API",
      "Docker, env vars, logging, tests, README, demo video",
      "Deploy on Render/Railway/HF Spaces/Vercel as suitable",
    ],
  },
  {
    id: "w8", label: "Week 8", start: 51, end: 60, phaseId: 4,
    title: "All Interview Rounds + Application Push",
    bullets: [
      "OA: DSA + Python + SQL timed sets",
      "Technical: ML/DL/LLM theory and project deep dives",
      "System design: RAG, rate limiter, chat, scalable APIs",
      "Re-solve mistake notebook problems",
      "Resume, GitHub, LinkedIn, STAR stories, referrals",
    ],
  },
  {
    id: "w9", label: "Week 9", start: 61, end: DAY_COUNT, phaseId: 4,
    title: "Final Push: Applications, Offers & Closing",
    bullets: [
      "Daily OA/mock rotation: 1 timed set + 1 mistake-notebook re-solve",
      "Follow up on every pending application and referral",
      "Negotiate offers: research bands, practice the conversation out loud",
      "Keep both pinned projects updated with any new metrics or fixes",
      "Weekly resume/LinkedIn refresh based on interviewer feedback",
    ],
  },
];

export const TIMETABLE: TimetableBlock[] = [
  { title: "Start + Setup", start: 360, end: 420, tasks: [
    "Wake up, freshen up, and open the tracker",
    "Read today mission and first problem",
    "Keep phone away before deep work starts",
  ] },
  { title: "DSA Block 1", start: 420, end: 505, tasks: [
    "Solve 1 new problem in Python",
    "No hints for first 25 minutes",
    "Re-code final solution from memory",
  ] },
  { title: "Breakfast + Reset", start: 505, end: 535, tasks: [
    "Eat breakfast slowly",
    "Take a short walk or stretch",
    "No random scrolling",
  ] },
  { title: "Concept Revision", start: 535, end: 595, tasks: [
    "Revise today topic from current phase",
    "Recall the idea without reading directly",
    "Write 3 short summary points",
  ] },
  { title: "Python / SQL / FastAPI Drill", start: 595, end: 640, tasks: [
    "Do 1 small Python, SQL, or FastAPI/API-design drill",
    "Focus on clean syntax and live-coding speed",
  ] },
  { title: "Midday Light Work", start: 640, end: 760, tasks: [
    "AI stack reading, notes cleanup, or applications",
    "Keep this block light: docs, resume, GitHub, referrals",
  ] },
  { title: "Lunch + Rest", start: 760, end: 820, tasks: [
    "Lunch and full break",
    "Rest eyes and mind",
  ] },
  { title: "Revision Walk", start: 820, end: 865, tasks: [
    "Review one old pattern or mistake note",
    "Say key ideas out loud while walking or sitting calmly",
  ] },
  { title: "Project / Resume Admin", start: 865, end: 970, tasks: [
    "Work on AI project docs, README, demo notes, or applications",
    "Keep energy for evening coding and mock practice",
  ] },
  { title: "DSA Block 2 + Re-solve", start: 970, end: 1090, tasks: [
    "Solve 2 new problems",
    "Re-solve 1 old problem",
    "Say brute force vs optimal out loud",
  ] },
  { title: "Dinner + Reset", start: 1090, end: 1150, tasks: [
    "Eat dinner",
    "Reset before evening session",
  ] },
  { title: "Project / AI Engineering", start: 1150, end: 1210, tasks: [
    "Priority 1: Python/FastAPI/SQL/API work on your project",
    "Priority 2: AI Engineer theory or project build session",
    "System design only if time remains — it's the lowest priority for now",
  ] },
  { title: "Light Review + Tomorrow Prep", start: 1210, end: 1230, tasks: [
    "Review what you solved today",
    "Choose tomorrow first problem",
  ] },
  { title: "Mistake Notebook", start: 1230, end: 1260, tasks: [
    "Log every wrong attempt",
    "Write the correct logic in your own words",
    "Mark weak areas to revise again",
  ] },
  { title: "Wind Down", start: 1260, end: 1320, tasks: [
    "No heavy coding now",
    "Sleep prep and offline time",
    "Lights out by 10:00 PM",
  ] },
];
