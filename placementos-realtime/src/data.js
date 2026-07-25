export const DAY_COUNT = 60;

export const PLAN_META = {
  title: 'AI Internship 60-Day Sprint',
  subtitle: 'Crack AI Engineering Internship Rounds',
  summary: 'Python, DSA, SQL, ML, Deep Learning, GenAI, backend, MLOps, projects, resume, and mocks in one daily tracker.',
  stats: [
    { value: String(DAY_COUNT), label: 'Days' },
    { value: '4', label: 'Phases' },
    { value: '8', label: 'Round Types' },
    { value: '6', label: 'Projects' },
    { value: '57', label: 'Python Q&A' },
  ],
};

export const TARGET_ROLES = [
  { title: 'AI Product Teams', role: 'AI Engineer Intern', package: 'LLM apps + backend' },
  { title: 'ML Startups', role: 'ML Engineer Intern', package: 'Modeling + deployment' },
  { title: 'GenAI Teams', role: 'RAG / Agent Intern', package: 'Embeddings + evals' },
  { title: 'Platform Teams', role: 'Backend AI Intern', package: 'APIs + data + MLOps' },
];

export const PHASES = [
  { id: 1, start: 1, end: 15, name: 'Coding + Python Base', focus: 'Python, Git, DSA patterns, SQL basics, API thinking', color: '#db2777' },
  { id: 2, start: 16, end: 35, name: 'ML + Deep Learning Core', focus: 'NumPy, Pandas, scikit-learn, PyTorch, metrics, NLP/CV basics', color: '#d97706' },
  { id: 3, start: 36, end: 50, name: 'GenAI + Backend Build', focus: 'LLMs, RAG, agents, FastAPI, vector DBs, Docker, deployment', color: '#059669' },
  { id: 4, start: 51, end: 60, name: 'Rounds + Offer Finish', focus: 'OA, DSA, ML theory, project deep dives, HR, applications, mocks', color: '#2563eb' },
];

export const ROADMAP_WEEKS = [
  {
    id: 'w1',
    label: 'Week 1',
    days: 'Days 1-7',
    phaseId: 1,
    title: 'Python, Git, Arrays, Strings & Hashing',
    bullets: [
      'Python syntax, OOP, venv, pip, Git/GitHub workflow',
      'Two Sum, Contains Duplicate, Valid Anagram',
      'Best Time to Buy/Sell Stock',
      'Product of Array Except Self',
      'Longest Substring Without Repeating Characters',
      'Daily: 3 DSA problems + 1 Python drill + mistake note',
    ],
  },
  {
    id: 'w2',
    label: 'Week 2',
    days: 'Days 8-15',
    phaseId: 1,
    title: 'DSA Patterns, SQL & API Basics',
    bullets: [
      'Valid Palindrome, 3Sum, Container With Most Water',
      'Reverse Linked List, Linked List Cycle, Merge Lists',
      'Valid Parentheses, Daily Temperatures',
      'Search Rotated Array, Find Minimum in Rotated Array',
      'SQL joins, GROUP BY, subqueries, REST API basics',
      'Weekend: mini FastAPI endpoint + re-solve weak problems',
    ],
  },
  {
    id: 'w3',
    label: 'Week 3',
    days: 'Days 16-21',
    phaseId: 2,
    title: 'ML Math, EDA & Classical Models',
    bullets: [
      'NumPy arrays, Pandas cleaning, visualization',
      'Linear/logistic regression, decision trees, random forest',
      'Train/test split, cross-validation, leakage, overfitting',
      'Metrics: accuracy, precision, recall, F1, ROC-AUC, RMSE',
    ],
  },
  {
    id: 'w4',
    label: 'Week 4',
    days: 'Days 22-28',
    phaseId: 2,
    title: 'Trees, Graphs, DP & ML Interview Theory',
    bullets: [
      'Invert Tree, Validate BST, LCA, Number of Islands',
      'Clone Graph, Course Schedule, DFS/BFS explanations',
      'Climbing Stairs, House Robber, Coin Change',
      'Word Break, Jump Game, Unique Paths',
      'Bias-variance, regularization, feature engineering',
      'Practice top-down and bottom-up DP',
    ],
  },
  {
    id: 'w5',
    label: 'Week 5',
    days: 'Days 29-35',
    phaseId: 2,
    title: 'Deep Learning, NLP & Computer Vision',
    bullets: [
      'PyTorch tensors, datasets, dataloaders, training loop',
      'MLP, backprop, activation, optimizers, dropout, batch norm',
      'CNN basics for vision, RNN/LSTM basics for sequence data',
      'Transformers: attention, embeddings, encoder vs decoder',
    ],
  },
  {
    id: 'w6',
    label: 'Week 6',
    days: 'Days 36-42',
    phaseId: 3,
    title: 'LLMs, RAG, Agents & AI System Design',
    bullets: [
      'Prompting, structured outputs, tool/function calling',
      'Embeddings, chunking, retrieval, reranking, vector DBs',
      'RAG evaluation: faithfulness, recall, latency, cost',
      'Design AI chatbot, semantic search, resume screener, agent',
    ],
  },
  {
    id: 'w7',
    label: 'Week 7',
    days: 'Days 43-50',
    phaseId: 3,
    title: 'Build and Deploy Internship Projects',
    bullets: [
      'Project 1: RAG assistant with FastAPI + vector DB + evals',
      'Project 2: ML pipeline or AI agent with clean API',
      'Docker, env vars, logging, tests, README, demo video',
      'Deploy on Render/Railway/HF Spaces/Vercel as suitable',
    ],
  },
  {
    id: 'w8',
    label: 'Week 8',
    days: 'Days 51-60',
    phaseId: 4,
    title: 'All Interview Rounds + Application Push',
    bullets: [
      'OA: DSA + Python + SQL timed sets',
      'Technical: ML/DL/LLM theory and project deep dives',
      'System design: RAG, rate limiter, chat, scalable APIs',
      'Re-solve mistake notebook problems',
      'Resume, GitHub, LinkedIn, STAR stories, referrals',
    ],
  },
];

export const TIMETABLE = [
  {
    title: 'Start + Setup',
    start: 360,
    end: 380,
    tasks: [
      'Wake up, freshen up, and open the tracker',
      'Read today mission and first problem',
      'Keep phone away before deep work starts',
    ],
  },
  {
    title: 'DSA Block 1',
    start: 380,
    end: 465,
    tasks: [
      'Solve 1 new problem in Python',
      'No hints for first 25 minutes',
      'Re-code final solution from memory',
    ],
  },
  {
    title: 'Breakfast + Reset',
    start: 465,
    end: 495,
    tasks: [
      'Eat breakfast slowly',
      'Take a short walk or stretch',
      'No random scrolling',
    ],
  },
  {
    title: 'Concept Revision',
    start: 495,
    end: 555,
    tasks: [
      'Revise today topic from current phase',
      'Recall the idea without reading directly',
      'Write 3 short summary points',
    ],
  },
  {
    title: 'Python / SQL Drill',
    start: 555,
    end: 600,
    tasks: [
      'Do 1 small Python, SQL, NumPy, or Pandas drill',
      'Focus on clean syntax and interview speed',
    ],
  },
  {
    title: 'Midday Light Work',
    start: 600,
    end: 750,
    tasks: [
      'AI stack reading, notes cleanup, or applications',
      'Keep this block light: docs, resume, GitHub, referrals',
    ],
  },
  {
    title: 'Lunch + Rest',
    start: 750,
    end: 810,
    tasks: [
      'Lunch and full break',
      'Rest eyes and mind',
    ],
  },
  {
    title: 'Revision Walk',
    start: 810,
    end: 855,
    tasks: [
      'Review one old pattern or mistake note',
      'Say key ideas out loud while walking or sitting calmly',
    ],
  },
  {
    title: 'Project / Resume Admin',
    start: 855,
    end: 960,
    tasks: [
      'Work on AI project docs, README, demo notes, or applications',
      'Keep energy for evening coding and mock practice',
    ],
  },
  {
    title: 'DSA Block 2 + Re-solve',
    start: 960,
    end: 1080,
    tasks: [
      'Solve 2 new problems',
      'Re-solve 1 old problem',
      'Say brute force vs optimal out loud',
    ],
  },
  {
    title: 'Dinner + Reset',
    start: 1080,
    end: 1140,
    tasks: [
      'Eat dinner',
      'Reset before evening session',
    ],
  },
  {
    title: 'Project / System Design',
    start: 1140,
    end: 1230,
    tasks: [
      'Phase 3: build or deploy one AI project feature',
      'Other phases: ML/LLM theory, design, or revision session',
      'Write 3 interview-ready takeaways',
    ],
  },
  {
    title: 'Light Review + Tomorrow Prep',
    start: 1230,
    end: 1260,
    tasks: [
      'Review what you solved today',
      'Choose tomorrow first problem',
    ],
  },
  {
    title: 'Mistake Notebook',
    start: 1260,
    end: 1290,
    tasks: [
      'Log every wrong attempt',
      'Write the correct logic in your own words',
      'Mark weak areas to revise again',
    ],
  },
  {
    title: 'Wind Down',
    start: 1290,
    end: 1350,
    tasks: [
      'No heavy coding now',
      'Sleep prep and offline time',
      'Lights out by 10:30 PM',
    ],
  },
];

const makeProblem = (id, name, tag, level, lcNumber = null) => ({
  id,
  name,
  tag,
  level,
  lcNumber,
  sourceLabel: lcNumber ? `LC ${lcNumber}` : 'Python Drill',
});

export const PROBLEMS = {
  py1: makeProblem('py1', 'Swap two variables without temp', 'python', 'easy'),
  py2: makeProblem('py2', 'Reverse a string without slicing', 'python', 'easy'),
  py3: makeProblem('py3', 'Count vowels in a string', 'python', 'easy'),
  py4: makeProblem('py4', 'List comprehension squares of evens', 'python', 'easy'),
  py5: makeProblem('py5', 'Dictionary word frequency counter', 'python', 'easy'),
  py6: makeProblem('py6', 'Sort tuples by second element', 'python', 'easy'),
  py7: makeProblem('py7', 'Flatten a nested list', 'python', 'medium'),
  py8: makeProblem('py8', 'Fibonacci using generator', 'python', 'medium'),
  py9: makeProblem('py9', 'Class-based stack implementation', 'python', 'medium'),
  py10: makeProblem('py10', 'Decorator timer function', 'python', 'medium'),
  py11: makeProblem('py11', 'Lambda map filter pipeline', 'python', 'easy'),
  py12: makeProblem('py12', 'Context manager file handler', 'python', 'medium'),

  a1: makeProblem('a1', 'Two Sum', 'array', 'easy', 1),
  a2: makeProblem('a2', 'Contains Duplicate', 'array', 'easy', 217),
  a3: makeProblem('a3', 'Best Time to Buy and Sell Stock', 'array', 'easy', 121),
  a4: makeProblem('a4', 'Product of Array Except Self', 'array', 'medium', 238),
  a5: makeProblem('a5', 'Maximum Subarray', 'array', 'medium', 53),
  a6: makeProblem('a6', 'Find Min in Rotated Sorted Array', 'array', 'medium', 153),
  a7: makeProblem('a7', 'Search in Rotated Sorted Array', 'array', 'medium', 33),
  a8: makeProblem('a8', '3Sum', 'array', 'medium', 15),
  a9: makeProblem('a9', 'Container With Most Water', 'array', 'medium', 11),

  s1: makeProblem('s1', 'Valid Anagram', 'string', 'easy', 242),
  s2: makeProblem('s2', 'Valid Palindrome', 'string', 'easy', 125),
  s3: makeProblem('s3', 'Longest Substring Without Repeating Characters', 'string', 'medium', 3),
  s4: makeProblem('s4', 'Longest Repeating Character Replacement', 'string', 'medium', 424),
  s5: makeProblem('s5', 'Minimum Window Substring', 'string', 'hard', 76),
  s6: makeProblem('s6', 'Group Anagrams', 'string', 'medium', 49),
  s7: makeProblem('s7', 'Valid Parentheses', 'stack', 'easy', 20),

  l1: makeProblem('l1', 'Reverse Linked List', 'linked-list', 'easy', 206),
  l2: makeProblem('l2', 'Linked List Cycle', 'linked-list', 'easy', 141),
  l3: makeProblem('l3', 'Merge Two Sorted Lists', 'linked-list', 'easy', 21),
  l4: makeProblem('l4', 'Remove Nth Node From End', 'linked-list', 'medium', 19),
  l5: makeProblem('l5', 'LRU Cache', 'linked-list', 'medium', 146),

  st1: makeProblem('st1', 'Min Stack', 'stack', 'medium', 155),
  st2: makeProblem('st2', 'Daily Temperatures', 'stack', 'medium', 739),
  st3: makeProblem('st3', 'Largest Rectangle in Histogram', 'stack', 'hard', 84),
  st4: makeProblem('st4', 'Binary Search', 'binary-search', 'easy', 704),

  t1: makeProblem('t1', 'Invert Binary Tree', 'tree', 'easy', 226),
  t2: makeProblem('t2', 'Maximum Depth of Binary Tree', 'tree', 'easy', 104),
  t3: makeProblem('t3', 'Diameter of Binary Tree', 'tree', 'easy', 543),
  t4: makeProblem('t4', 'Binary Tree Level Order Traversal', 'tree', 'medium', 102),
  t5: makeProblem('t5', 'Validate Binary Search Tree', 'tree', 'medium', 98),
  t6: makeProblem('t6', 'Lowest Common Ancestor of BST', 'tree', 'medium', 235),
  t7: makeProblem('t7', 'Number of Islands', 'graph', 'medium', 200),
  t8: makeProblem('t8', 'Clone Graph', 'graph', 'medium', 133),
  t9: makeProblem('t9', 'Course Schedule', 'graph', 'medium', 207),

  dp1: makeProblem('dp1', 'Climbing Stairs', 'dp', 'easy', 70),
  dp2: makeProblem('dp2', 'House Robber', 'dp', 'medium', 198),
  dp3: makeProblem('dp3', 'Coin Change', 'dp', 'medium', 322),
  dp4: makeProblem('dp4', 'Word Break', 'dp', 'medium', 139),
  dp5: makeProblem('dp5', 'Jump Game', 'dp', 'medium', 55),
  dp6: makeProblem('dp6', 'Unique Paths', 'dp', 'medium', 62),
  dp7: makeProblem('dp7', 'Longest Common Subsequence', 'dp', 'medium', 1143),
  dp8: makeProblem('dp8', 'Edit Distance', 'dp', 'hard', 72),
  dp9: makeProblem('dp9', 'Longest Increasing Subsequence', 'dp', 'medium', 300),
  dp10: makeProblem('dp10', 'Maximum Product Subarray', 'dp', 'medium', 152),
  dp11: makeProblem('dp11', 'Decode Ways', 'dp', 'medium', 91),
  dp12: makeProblem('dp12', 'Partition Equal Subset Sum', 'dp', 'medium', 416),
  dp13: makeProblem('dp13', 'House Robber II', 'dp', 'medium', 213),

  // Two pointers + sliding window
  a10: makeProblem('a10', 'Two Sum II - Sorted Array', 'two-pointers', 'medium', 167),
  a11: makeProblem('a11', 'Trapping Rain Water', 'two-pointers', 'hard', 42),
  sw1: makeProblem('sw1', 'Permutation in String', 'sliding-window', 'medium', 567),
  sw2: makeProblem('sw2', 'Minimum Size Subarray Sum', 'sliding-window', 'medium', 209),
  sw3: makeProblem('sw3', 'Sliding Window Maximum', 'sliding-window', 'hard', 239),

  // Stack extra
  st5: makeProblem('st5', 'Evaluate Reverse Polish Notation', 'stack', 'medium', 150),
  st6: makeProblem('st6', 'Generate Parentheses', 'stack', 'medium', 22),
  st7: makeProblem('st7', 'Car Fleet', 'stack', 'medium', 853),

  // Binary search extra
  bs1: makeProblem('bs1', 'Search a 2D Matrix', 'binary-search', 'medium', 74),
  bs2: makeProblem('bs2', 'Koko Eating Bananas', 'binary-search', 'medium', 875),
  bs3: makeProblem('bs3', 'Median of Two Sorted Arrays', 'binary-search', 'hard', 4),

  // Heap / priority queue
  h1: makeProblem('h1', 'Kth Largest Element in Array', 'heap', 'medium', 215),
  h2: makeProblem('h2', 'Top K Frequent Elements', 'heap', 'medium', 347),
  h3: makeProblem('h3', 'Find Median from Data Stream', 'heap', 'hard', 295),
  h4: makeProblem('h4', 'Merge k Sorted Lists', 'heap', 'hard', 23),

  // Intervals
  iv1: makeProblem('iv1', 'Merge Intervals', 'intervals', 'medium', 56),
  iv2: makeProblem('iv2', 'Insert Interval', 'intervals', 'medium', 57),
  iv3: makeProblem('iv3', 'Non-overlapping Intervals', 'intervals', 'medium', 435),
  iv4: makeProblem('iv4', 'Meeting Rooms II', 'intervals', 'medium', 253),

  // Greedy
  g1: makeProblem('g1', 'Jump Game II', 'greedy', 'medium', 45),
  g2: makeProblem('g2', 'Gas Station', 'greedy', 'medium', 134),
  g3: makeProblem('g3', 'Hand of Straights', 'greedy', 'medium', 846),

  // Backtracking
  bt1: makeProblem('bt1', 'Subsets', 'backtracking', 'medium', 78),
  bt2: makeProblem('bt2', 'Combination Sum', 'backtracking', 'medium', 39),
  bt3: makeProblem('bt3', 'Permutations', 'backtracking', 'medium', 46),
  bt4: makeProblem('bt4', 'Word Search', 'backtracking', 'medium', 79),
  bt5: makeProblem('bt5', 'N-Queens', 'backtracking', 'hard', 51),

  // Bit manipulation
  bit1: makeProblem('bit1', 'Single Number', 'bit', 'easy', 136),
  bit2: makeProblem('bit2', 'Number of 1 Bits', 'bit', 'easy', 191),
  bit3: makeProblem('bit3', 'Counting Bits', 'bit', 'easy', 338),
  bit4: makeProblem('bit4', 'Missing Number', 'bit', 'easy', 268),

  // Matrix
  mx1: makeProblem('mx1', 'Rotate Image', 'matrix', 'medium', 48),
  mx2: makeProblem('mx2', 'Spiral Matrix', 'matrix', 'medium', 54),
  mx3: makeProblem('mx3', 'Set Matrix Zeroes', 'matrix', 'medium', 73),

  // Trie
  tr1: makeProblem('tr1', 'Implement Trie (Prefix Tree)', 'trie', 'medium', 208),
  tr2: makeProblem('tr2', 'Word Search II', 'trie', 'hard', 212),

  // Trees extra
  t10: makeProblem('t10', 'Kth Smallest Element in a BST', 'tree', 'medium', 230),
  t11: makeProblem('t11', 'Construct Tree from Preorder & Inorder', 'tree', 'medium', 105),
  t12: makeProblem('t12', 'Binary Tree Maximum Path Sum', 'tree', 'hard', 124),
  t13: makeProblem('t13', 'Serialize and Deserialize Binary Tree', 'tree', 'hard', 297),

  // Graphs extra
  gr1: makeProblem('gr1', 'Pacific Atlantic Water Flow', 'graph', 'medium', 417),
  gr2: makeProblem('gr2', 'Rotting Oranges', 'graph', 'medium', 994),
  gr3: makeProblem('gr3', 'Word Ladder', 'graph', 'hard', 127),

  // Python drills from interview docs
  py13: makeProblem('py13', 'Memoize recursion with lru_cache', 'python', 'medium'),
  py14: makeProblem('py14', 'Generator vs iterator countdown', 'python', 'medium'),
  py15: makeProblem('py15', 'Decorator that takes arguments (@repeat)', 'python', 'medium'),
  py16: makeProblem('py16', 'Logger decorator with *args/**kwargs', 'python', 'medium'),
  py17: makeProblem('py17', 'is vs == identity check', 'python', 'easy'),
  py18: makeProblem('py18', 'Remove duplicates keeping order', 'python', 'easy'),
  py19: makeProblem('py19', 'Shallow copy vs deep copy', 'python', 'medium'),
  py20: makeProblem('py20', 'Custom exception + logging', 'python', 'medium'),
  py21: makeProblem('py21', 'Find users logging in >1/day (defaultdict)', 'python', 'medium'),
  py22: makeProblem('py22', 'Clean messy user records', 'python', 'medium'),
  py23: makeProblem('py23', 'Extract ERROR lines from a log file', 'python', 'easy'),
  py24: makeProblem('py24', 'frozenset as a dictionary key', 'python', 'easy'),
  py25: makeProblem('py25', 'Zip two lists into a dict', 'python', 'easy'),
  py26: makeProblem('py26', 'enumerate index + value', 'python', 'easy'),

  // Service-round style (TCS/Infosys/Wipro/Capgemini-style coding rounds)
  svc1: makeProblem('svc1', 'Check Armstrong Number', 'service-round', 'easy'),
  svc2: makeProblem('svc2', 'Check Disarium Number', 'service-round', 'easy'),
  svc3: makeProblem('svc3', 'Check Harshad Number', 'service-round', 'easy'),
  svc4: makeProblem('svc4', 'Check Pronic Number', 'service-round', 'easy'),
  svc5: makeProblem('svc5', 'LCM of Two Numbers', 'service-round', 'easy'),
  svc6: makeProblem('svc6', 'HCF (GCD) of Two Numbers', 'service-round', 'easy'),
  svc7: makeProblem('svc7', 'Decimal to Binary/Octal/Hex', 'service-round', 'easy'),
  svc8: makeProblem('svc8', 'Matrix Transpose', 'service-round', 'medium'),
  svc9: makeProblem('svc9', 'Matrix Multiplication', 'service-round', 'medium'),
  svc10: makeProblem('svc10', 'Hamming Distance Between Strings', 'service-round', 'easy'),
  svc11: makeProblem('svc11', 'Compound Interest Calculator', 'service-round', 'easy'),
};

export const CSE_CORE_SUBJECTS = [
  {
    id: 'os',
    name: 'Operating Systems',
    short: 'OS',
    angle: 'Processes, scheduling, memory, synchronization',
    checklist: ['Processes vs threads', 'Deadlock conditions', 'CPU scheduling', 'Virtual memory and paging', 'Context switching cost'],
  },
  {
    id: 'dbms',
    name: 'DBMS',
    short: 'DBMS',
    angle: 'Storage, indexing, ACID, normalization',
    checklist: ['ACID', 'Normalization', 'Indexing', 'Transactions and isolation', 'Joins and query optimization'],
  },
  {
    id: 'cn',
    name: 'Computer Networks',
    short: 'CN',
    angle: 'Protocols, latency, DNS, web request flow',
    checklist: ['TCP vs UDP', 'HTTP vs HTTPS', 'DNS resolution', 'REST vs WebSockets', 'Client-server flow'],
  },
  {
    id: 'sql',
    name: 'SQL Mastery',
    short: 'SQL',
    angle: 'Interview SQL patterns',
    checklist: ['Joins', 'Window functions', 'CTEs and subqueries', 'Top-N per group', 'Deduplication and running totals'],
  },
];

export const CSE_QUESTIONS = [
  { 
    id: 'cse1', subject: 'OS', subjectId: 'os', question: 'How does context switching work and why is it expensive?',
    answer: 'Context switching is the process of storing the state of an active process/thread so that it can be resumed later, and loading the state of another. It is expensive because it involves saving/loading CPU registers, program counters, updating PCB (Process Control Block), and most importantly, it flushes the CPU cache and TLB (Translation Lookaside Buffer), which drastically reduces cache hits for the new process.',
    youtube: 'https://www.youtube.com/watch?v=1KpgOaYyM9U'
  },
  { 
    id: 'cse2', subject: 'OS', subjectId: 'os', question: 'Process vs thread with backend examples.',
    answer: 'A process is an isolated execution environment with its own memory space (e.g., a completely separate Node.js instance). A thread is a lightweight execution unit within a process, sharing the same memory space but having its own stack and registers (e.g., Java worker threads handling concurrent requests). Processes are heavier, fault-tolerant (one crash doesn\'t crash others). Threads are lightweight, less fault-tolerant. Example: Nginx uses worker processes; Tomcat uses a thread pool.',
    youtube: 'https://www.youtube.com/watch?v=4rLW7zg21gI'
  },
  { 
    id: 'cse3', subject: 'DBMS', subjectId: 'dbms', question: 'Explain ACID properties and where each can fail.',
    answer: 'Atomicity: All-or-nothing (fails if power cuts mid-transaction). Consistency: Database stays in a valid state (fails if constraints are violated). Isolation: Concurrent transactions don\'t interfere (fails in race conditions causing dirty reads/phantom reads). Durability: Committed data is permanent (fails if disk corrupts before WAL is written).',
    youtube: 'https://www.youtube.com/watch?v=wymJEE-MKeA'
  },
  { 
    id: 'cse4', subject: 'DBMS', subjectId: 'dbms', question: 'When should you add a composite index?',
    answer: 'Add a composite (multi-column) index when a query filters on multiple columns simultaneously (e.g., WHERE category_id = 1 AND status = "active"). The order matters (Leftmost Prefix Rule) — the index is only fully utilized if queries use the prefix columns of the index.',
    youtube: 'https://www.youtube.com/watch?v=p3wG0l7D-vI'
  },
  { 
    id: 'cse5', subject: 'CN', subjectId: 'cn', question: 'Trace what happens when you open a website in a browser.',
    answer: '1. DNS Resolution (Browser cache -> OS cache -> Router -> ISP DNS -> Root/TLD servers). 2. TCP 3-way Handshake. 3. TLS Negotiation for HTTPS. 4. HTTP GET request sent. 5. Server processes and responds with HTML. 6. Browser parses HTML, fetches assets (CSS, JS, images), builds DOM tree, and renders.',
    youtube: 'https://www.youtube.com/watch?v=sFytEGEIaNg'
  },
  { 
    id: 'cse6', subject: 'CN', subjectId: 'cn', question: 'HTTP, HTTPS and WebSockets differences.',
    answer: 'HTTP is stateless and unencrypted. HTTPS adds a TLS/SSL encryption layer. Both are half-duplex, client-initiated request-response protocols. WebSockets provide a full-duplex, persistent, bidirectional connection over a single TCP connection, ideal for real-time apps like chat or live trading.',
    youtube: 'https://www.youtube.com/watch?v=1BvgM9gAepg'
  },
  { 
    id: 'cse7', subject: 'SQL', subjectId: 'sql', question: 'How are window functions different from GROUP BY?',
    answer: 'GROUP BY aggregates data into a single row per group, reducing the number of rows. Window functions perform aggregations over a "window" of rows related to the current row, but retain ALL original rows without collapsing them. Example: Getting a running total or ranking within a partition.',
    youtube: 'https://www.youtube.com/watch?v=Ww71knvhQ-s'
  },
  { 
    id: 'cse8', subject: 'SQL', subjectId: 'sql', question: 'How would you solve Top-N per group in SQL?',
    answer: 'Use the ROW_NUMBER(), DENSE_RANK() or RANK() window functions with PARTITION BY the group column and ORDER BY the ranking criteria, then wrap it in a CTE (Common Table Expression) or Subquery and filter WHERE rank <= N.',
    youtube: 'https://www.youtube.com/watch?v=wH6ZgKIpgYQ'
  },
];

export const AI_ENGINEER_SKILLS = [
  {
    id: 'ai_python',
    title: '1. Python, Git & Backend Basics',
    description: 'Python OOP, typing, virtual environments, Git/GitHub, REST APIs, FastAPI, auth basics, environment variables, logging, and clean project structure.',
    youtube: 'https://www.youtube.com/watch?v=r-uOLxNrNk8'
  },
  {
    id: 'ai_math',
    title: '2. Math & Stats Prerequisites',
    description: 'Linear Algebra (Matrices, Dot Products, Eigenvectors), Calculus (Derivatives, Gradients, Partial derivatives), and Probability (Distributions, Bayes Theorem).',
    youtube: 'https://www.youtube.com/watch?v=khKU-p_gCqg'
  },
  {
    id: 'ai_data',
    title: '3. Data Stack: NumPy, Pandas, SQL & EDA',
    description: 'Vectorized NumPy, Pandas joins/grouping, missing values, encoding, scaling, Matplotlib/Seaborn, SQL joins, windows, CTEs, and clean data storytelling.',
    youtube: 'https://www.youtube.com/watch?v=a9UrKTVEeZA'
  },
  {
    id: 'ai_ml_1',
    title: '4. Supervised Machine Learning',
    description: 'Understand Linear Regression (predicting values) and Logistic Regression/SVMs (classification). Learn how cost functions and Gradient Descent optimize weights.',
    youtube: 'https://www.youtube.com/watch?v=Gv9_4yMHFhI'
  },
  {
    id: 'ai_ml_2',
    title: '5. Trees, Ensembles, Unsupervised ML & Feature Work',
    description: 'Decision Trees, Random Forests, XGBoost/LightGBM, K-Means, PCA, feature engineering, leakage prevention, validation strategy, and model interpretation.',
    youtube: 'https://www.youtube.com/watch?v=O2L2Uv9pdDA'
  },
  {
    id: 'ai_dl_1',
    title: '6. PyTorch & Deep Learning Foundations',
    description: 'Tensors, autograd, datasets, dataloaders, training loops, MLPs, backpropagation, ReLU/Softmax, loss functions, Adam, regularization, and GPU basics.',
    youtube: 'https://www.youtube.com/watch?v=aircAruvnKk'
  },
  {
    id: 'ai_cv',
    title: '7. Computer Vision: CNNs',
    description: 'Convolutional layers, pooling, stride, padding, and advanced architectures like ResNet (residual connections) for image classification and object detection.',
    youtube: 'https://www.youtube.com/watch?v=YRhxdVk_sIs'
  },
  {
    id: 'ai_nlp_1',
    title: '8. Sequence Models: RNNs & LSTMs',
    description: 'Handling sequential data (text, time-series) using Recurrent Neural Networks, LSTMs, GRUs, and understanding the vanishing gradient problem in pure RNNs.',
    youtube: 'https://www.youtube.com/watch?v=YCzL96nL7j0'
  },
  {
    id: 'ai_transformer',
    title: '9. Transformers & Self-Attention',
    description: 'The core architecture behind all modern LLMs. Understand the "Attention Is All You Need" paper, Query-Key-Value matrices, Positional Encodings, and Encoder-Decoder architectures (BERT vs GPT).',
    youtube: 'https://www.youtube.com/watch?v=SZorAJ4I-sA'
  },
  {
    id: 'ai_prompt',
    title: '10. Prompting, Tool Calling & Structured Outputs',
    description: 'System prompts, few-shot examples, JSON/Pydantic outputs, function calling, guardrails, prompt evaluation, latency/cost tradeoffs, and failure-case testing.',
    youtube: 'https://www.youtube.com/watch?v=dOxUroR57xs'
  },
  {
    id: 'ai_rag',
    title: '11. RAG (Retrieval-Augmented Generation)',
    description: 'Build RAG pipelines with chunking, embeddings, vector databases, metadata filters, reranking, prompt assembly, citations, cache, evaluation, and monitoring.',
    youtube: 'https://www.youtube.com/watch?v=T-D1OfcDW1M'
  },
  {
    id: 'ai_langchain',
    title: '12. LangChain, LlamaIndex & AI Agents',
    description: 'Orchestrate workflows with LangChain/LlamaIndex, build agent tools, memory, retrieval, ReAct-style loops, safety limits, and deterministic fallback paths.',
    youtube: 'https://www.youtube.com/watch?v=aywZrzNaKjs'
  },
  {
    id: 'ai_lora',
    title: '13. Fine-tuning & LoRA',
    description: 'Training foundational models on custom tasks (Instruct-tuning) without massive compute. Understand Parameter-Efficient Fine-Tuning (PEFT) techniques like LoRA and Quantization (QLoRA).',
    youtube: 'https://www.youtube.com/watch?v=eC6Hd1hFvos'
  },
  {
    id: 'ai_mlops',
    title: '14. MLOps & LLM Deployment',
    description: 'FastAPI serving, Docker, CI basics, model registry ideas, batch/online inference, Hugging Face Spaces, vLLM/Ollama, monitoring, rollback, and GPU memory basics.',
    youtube: 'https://www.youtube.com/watch?v=_S0N4wAd580'
  }
];

export const INTERVIEW_ROUNDS = [
  {
    title: '1. Resume Shortlist',
    focus: 'ATS clarity, GitHub proof, project metrics',
    checklist: ['1-page resume', 'AI keywords matched to JD', 'Pinned GitHub repos', 'Demo links and README screenshots'],
  },
  {
    title: '2. Online Assessment',
    focus: 'DSA, Python, SQL, aptitude',
    checklist: ['Arrays/strings/hashmaps', 'Binary search and stacks', 'SQL joins/windows', 'Timed 60-90 minute sets'],
  },
  {
    title: '3. Python / Data Coding',
    focus: 'Clean code under time pressure',
    checklist: ['Pandas transformation task', 'API or file parsing task', 'Edge cases and tests', 'Explain complexity'],
  },
  {
    title: '4. ML Theory',
    focus: 'Classical ML, metrics, validation',
    checklist: ['Bias-variance', 'Overfitting control', 'Metric choice', 'Leakage and cross-validation'],
  },
  {
    title: '5. Deep Learning / LLM Theory',
    focus: 'PyTorch, transformers, GenAI basics',
    checklist: ['Backprop and optimizers', 'CNN/RNN/Transformer basics', 'Attention and embeddings', 'Fine-tuning vs RAG'],
  },
  {
    title: '6. Project Deep Dive',
    focus: 'Architecture, decisions, tradeoffs',
    checklist: ['Problem statement', 'Data/model choices', 'Failure cases', 'Latency, cost, evals, deployment'],
  },
  {
    title: '7. AI System Design',
    focus: 'RAG apps and scalable APIs',
    checklist: ['Chunking/retrieval/reranking', 'Caching and rate limits', 'Observability', 'Privacy and safety'],
  },
  {
    title: '8. HR / Managerial',
    focus: 'Communication, ownership, learning speed',
    checklist: ['Tell me about yourself', 'Why AI engineering', 'STAR stories', 'Internship availability and follow-up'],
  },
];

export const COMPANY_PLAYBOOK = [
  {
    title: 'Product-Based Companies',
    focus: 'Structured rounds and strong fundamentals',
    proof: 'Clean LeetCode history, SQL speed, CS basics, project depth, and clear tradeoffs.',
    checklist: [
      'OA: 2 DSA + 1 SQL in 75-90 minutes',
      'Technical: Python, DSA, SQL, OS/DBMS/CN basics',
      'AI round: ML metrics, validation, transformers, RAG vs fine-tuning',
      'Design round: API, cache, database, rate limit, RAG architecture',
    ],
  },
  {
    title: 'AI Startups',
    focus: 'Can you build, debug, and ship fast?',
    proof: 'Live deployed AI app, clean repo, eval examples, latency/cost notes, and practical API skills.',
    checklist: [
      'Take-home: build a feature or notebook in 24-72 hours',
      'Pairing: FastAPI endpoint, Pandas task, prompt/RAG debugging',
      'Project review: explain failures, data choices, evals, and deployment',
      'Founder/manager round: ownership, speed, curiosity, product sense',
    ],
  },
  {
    title: 'Application Proof Pack',
    focus: 'Signals that make recruiters say yes',
    proof: 'Resume, GitHub, LinkedIn, demos, and interview stories must tell the same AI-engineer story.',
    checklist: [
      '2 pinned repos: RAG app + ML pipeline or agent app',
      'Each repo has README, architecture, setup, screenshots, eval table',
      'Resume bullets include model, stack, metric, latency, or user impact',
      'Prepare 6 STAR stories: debugging, learning, conflict, ownership, failure, speed',
    ],
  },
];

export const SYSTEM_DESIGN_CASES = [
  {
    id: 'sd1',
    title: 'URL Shortener',
    prompt: 'Design a URL shortener with fast redirects, analytics, and cache support.',
    checklist: ['ID generation', 'Cache + database path', 'Read-heavy scaling'],
  },
  {
    id: 'sd2',
    title: 'Rate Limiter',
    prompt: 'Design a rate limiter for per-user and per-IP throttling.',
    checklist: ['Token bucket or sliding window', 'Counter storage', 'Distributed consistency'],
  },
  {
    id: 'sd3',
    title: 'Chat System',
    prompt: 'Design a one-to-one and group chat system.',
    checklist: ['WebSockets', 'Message persistence', 'Ordering and unread state'],
  },
  {
    id: 'sd4',
    title: 'Feed System',
    prompt: 'Design a social feed that stays fast at scale.',
    checklist: ['Push vs pull', 'Ranking and caching', 'Feed storage'],
  },
  {
    id: 'sd5',
    title: 'RAG Chatbot',
    prompt: 'Design a RAG chatbot over company documents with citations and low hallucination.',
    checklist: ['Chunking and embeddings', 'Vector search + rerank', 'Prompt assembly and evals'],
  },
  {
    id: 'sd6',
    title: 'ML Inference API',
    prompt: 'Design an ML inference service that handles retries, monitoring, and version rollout.',
    checklist: ['FastAPI serving path', 'Batching and queueing', 'Metrics, logs, rollback'],
  },
];

export const TOOLKIT = [
  { title: 'Coding + OA', items: ['NeetCode 150', 'Striver SDE Sheet', 'LeetCode Python', 'LeetCode SQL 50'] },
  { title: 'Python + Backend', items: ['Python docs', 'FastAPI docs', 'Pydantic', 'pytest', 'Postman'] },
  { title: 'Data + ML', items: ['NumPy', 'Pandas', 'scikit-learn', 'Matplotlib/Seaborn', 'Kaggle notebooks'] },
  { title: 'Deep Learning', items: ['PyTorch', 'Hugging Face Transformers', 'Weights & Biases', 'CUDA basics'] },
  { title: 'GenAI Stack', items: ['OpenAI / HF APIs', 'LangChain', 'LlamaIndex', 'Chroma/Pinecone/FAISS', 'RAGAS/DeepEval'] },
  { title: 'Deployment + Mocks', items: ['Docker', 'Render/Railway/HF Spaces', 'GitHub Actions basics', 'Pramp', 'Interviewing.io'] },
];

export const IRON_RULES = [
  { id: 'r1', icon: 'PY', title: 'Python only', text: 'Do every problem in Python. Keep your edge clear.' },
  { id: 'r2', icon: '25', title: '25-minute struggle', text: 'Hints only after 25 minutes of honest effort.' },
  { id: 'r3', icon: '3X', title: 'Re-solve', text: 'Solve again until the pattern feels automatic.' },
  { id: 'r4', icon: 'JD', title: 'Match real JDs', text: 'Every project and resume bullet must map to internship job descriptions.' },
  { id: 'r5', icon: 'EV', title: 'Evaluate everything', text: 'Every AI project needs metrics, examples, failure cases, and tradeoffs.' },
  { id: 'r6', icon: 'SP', title: 'Speak it out loud', text: 'If you cannot explain it like an interview answer, revise it again.' },
];

const dsaTracks = {
  foundation: ['a1', 'a2', 'a3', 'a4', 'a5', 's1', 's2', 's3', 'a8', 'a9', 'a11', 'sw1', 'sw2'],
  stackSearch: ['s7', 'st1', 'st2', 'st5', 'st6', 'st7', 'st4', 'bs1', 'bs2', 'a6', 'a7'],
  linkedHeap: ['l1', 'l2', 'l3', 'l4', 'l5', 'h1', 'h2', 'h4', 'h3'],
  trees: ['t1', 't2', 't3', 't4', 't5', 't6', 't10', 't11', 'tr1'],
  graphs: ['t7', 't8', 't9', 'gr1', 'gr2', 'gr3', 'bt4'],
  backtracking: ['bt1', 'bt2', 'bt3', 'bt5', 'iv1', 'iv2', 'iv4'],
  dp: ['dp1', 'dp2', 'dp3', 'dp4', 'dp5', 'dp7', 'dp9', 'dp10', 'dp11', 'dp12', 'dp13', 'g1', 'bit1', 'bit3'],
  mixed: ['s5', 'a10', 'h3', 't12', 't13', 'dp8', 'bs3', 'iv3', 'mx1', 'mx2', 'tr2', 'gr3', 'bit4'],
};

const pythonRotation = [
  'py1', 'py2', 'py3', 'py4', 'py5', 'py6', 'py7', 'py8', 'py9', 'py10', 'py11', 'py12',
  'py13', 'py14', 'py15', 'py16', 'py17', 'py18', 'py19', 'py20', 'py21', 'py22', 'py23', 'py24', 'py25', 'py26',
  'svc1', 'svc2', 'svc3', 'svc4', 'svc5', 'svc6', 'svc7', 'svc8', 'svc9', 'svc10', 'svc11',
];
const coreQuestionRotation = ['cse1', 'cse2', 'cse3', 'cse4', 'cse5', 'cse6', 'cse7', 'cse8'];
const systemRotation = SYSTEM_DESIGN_CASES.map((item) => item.id);

function getWeekMeta(day) {
  return ROADMAP_WEEKS.find((week) => {
    const [start, end] = week.days.replace('Days ', '').split('-').map((part) => Number(part.trim()));
    return day >= start && day <= end;
  }) ?? ROADMAP_WEEKS[0];
}

function getTrackForDay(day) {
  if (day <= 8) return dsaTracks.foundation;
  if (day <= 15) return dsaTracks.stackSearch;
  if (day <= 22) return dsaTracks.linkedHeap;
  if (day <= 30) return dsaTracks.trees;
  if (day <= 37) return dsaTracks.graphs;
  if (day <= 43) return dsaTracks.backtracking;
  if (day <= 52) return dsaTracks.dp;
  return dsaTracks.mixed;
}

function getDailyType(day) {
  if (day % 7 === 6) return 'review';
  if (day % 7 === 0) return 'mock';
  return 'standard';
}

export const DAY_PLAN = Array.from({ length: DAY_COUNT }, (_, index) => {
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
  const coreSubjectId = CSE_QUESTIONS.find((item) => item.id === coreQuestionId)?.subjectId ?? 'os';
  const systemCaseId = systemRotation[index % systemRotation.length];

  let mission = `${phase.name}: solve 3 Python-first problems, revise 1 AI concept, and close the day with notebook review.`;
  let special = 'Stay inside the internship plan. Connect every task to a round: OA, ML theory, project, design, or HR.';

  if (dayType === 'review') {
    mission = 'Review day: re-solve weak problems, revise AI notes, and clean up mistakes.';
    special = 'No new content today. Re-solve, revise, and improve your project or resume proof.';
  }

  if (dayType === 'mock') {
    mission = 'Mock day: timed OA practice, AI theory recall, project explanation, and speaking clarity.';
    special = 'Run one mock round, review mistakes, and say each answer out loud.';
  }

  if (day >= 16 && day <= 35) {
    special = 'AI core phase. Pair coding practice with ML/DL theory and one notebook experiment.';
  }

  if (day >= 36 && day <= 42) {
    special = 'GenAI phase. Explain RAG, embeddings, evaluation, latency, cost, and safety like an interviewer is listening.';
  }

  if (day >= 43 && day <= 50) {
    special = 'Project week. Ship AI features with FastAPI, vector DB or ML pipeline, README, tests, and deployment.';
  }

  if (day >= 51) {
    special = 'Finish strong with OA mocks, ML/LLM mocks, project deep dives, HR stories, referrals, and targeted applications.';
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
}).reduce((acc, item) => {
  acc[item.day] = item;
  return acc;
}, {});

export function getPhaseMeta(day) {
  return PHASES.find((phase) => day >= phase.start && day <= phase.end) ?? PHASES[0];
}

export function minutesToClock(minutes) {
  const hour24 = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const suffix = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = ((hour24 + 11) % 12) + 1;
  return `${String(hour12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${suffix}`;
}

export function getWindowStatus(now, timetable) {
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const first = timetable[0];
  const active = timetable.find((block) => currentMinutes >= block.start && currentMinutes < block.end);
  const next = timetable.find((block) => currentMinutes < block.start);

  if (currentMinutes < first.start) {
    return {
      currentTitle: 'Pre-start preparation',
      message: `Starts at ${minutesToClock(first.start)}. Review yesterday notebook before you begin.`,
      nextTitle: first.title,
      nextTime: `${minutesToClock(first.start)} - ${minutesToClock(first.end)}`,
    };
  }

  if (active) {
    return {
      currentTitle: active.title,
      message: `${active.end - currentMinutes} minutes left. Stay locked in.`,
      nextTitle: next ? next.title : 'End of day',
      nextTime: next ? `${minutesToClock(next.start)} - ${minutesToClock(next.end)}` : 'Done',
    };
  }

  return {
    currentTitle: 'Transition window',
    message: 'Use the gap for water and a quick reset.',
    nextTitle: next ? next.title : 'Day complete',
    nextTime: next ? `${minutesToClock(next.start)} - ${minutesToClock(next.end)}` : 'Done',
  };
}

export function getDateForPlanDay(startDateISO, day) {
  const base = new Date(`${startDateISO}T00:00:00`);
  base.setDate(base.getDate() + (Math.max(1, day) - 1));
  return base;
}

export function formatDateLong(date) {
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// 25-chapter Python curriculum built from the Complete Python Notes.
// Each chapter is checkable (id) so you can track what you have finished.
export const PYTHON_CURRICULUM = [
  { id: 'pc1', chapter: 1, title: 'Introduction to Python', days: 'Day 1', points: ['High-level, interpreted, dynamically typed', 'History: Guido van Rossum, 1991', 'Features: readable, cross-platform, huge stdlib', 'Uses: web, data, AI, automation'] },
  { id: 'pc2', chapter: 2, title: 'Installation & Setup', days: 'Day 1', points: ['python.org install, add to PATH', 'Interpreter reads code line by line', 'IDEs: IDLE, VS Code, PyCharm', 'Create a venv per project'] },
  { id: 'pc3', chapter: 3, title: 'Python Basics', days: 'Day 2', points: ['Keywords vs identifiers, naming rules', 'Variables are dynamically typed', 'print() and input()', 'Indentation defines blocks (4 spaces)'] },
  { id: 'pc4', chapter: 4, title: 'Data Types', days: 'Day 2', points: ['int, float, complex, bool', 'str and NoneType', 'Type casting: int(), float(), str()', 'Mutable vs immutable'] },
  { id: 'pc5', chapter: 5, title: 'Operators', days: 'Day 3', points: ['Arithmetic, relational, logical, assignment', 'Bitwise: & | ^ ~ << >>', 'Membership (in) and identity (is)', 'Operator precedence'] },
  { id: 'pc6', chapter: 6, title: 'Control Flow', days: 'Day 3', points: ['if / elif / else, nested if', 'for and while loops', 'break, continue, pass', 'Loop over range and sequences'] },
  { id: 'pc7', chapter: 7, title: 'Strings', days: 'Day 4', points: ['Indexing and slicing (incl. negative)', 'Methods: upper, lower, strip, replace, split', 'f-strings and .format()', 'Strings are immutable'] },
  { id: 'pc8', chapter: 8, title: 'Lists', days: 'Day 5', points: ['Create, index, slice, nest', 'append, remove, index, sort', 'List comprehension with filters', 'List vs NumPy array'] },
  { id: 'pc9', chapter: 9, title: 'Tuples', days: 'Day 6', points: ['Ordered, immutable', 'count() and index()', 'Packing and unpacking', 'Tuples can be dict keys, lists cannot'] },
  { id: 'pc10', chapter: 10, title: 'Sets', days: 'Day 6', points: ['Unique, unordered elements', 'add, remove, union, intersection, difference', 'len() for size', 'frozenset is immutable + hashable'] },
  { id: 'pc11', chapter: 11, title: 'Dictionaries', days: 'Day 7', points: ['Key-value pairs, mutable', 'Access by key, avoid KeyError with in', 'keys(), values(), items()', 'Nested dicts + dict comprehension'] },
  { id: 'pc12', chapter: 12, title: 'Functions', days: 'Day 8', points: ['def, return, positional/keyword/default args', '*args and **kwargs', 'Lambda functions', 'Recursion + docstrings'] },
  { id: 'pc13', chapter: 13, title: 'Modules & Packages', days: 'Day 9', points: ['import, from-import, as', 'Built-in vs user-defined modules', 'Packages use __init__.py', 'if __name__ == "__main__"'] },
  { id: 'pc14', chapter: 14, title: 'File Handling', days: 'Day 10', points: ['open() modes: r, w, a, x, r+, b', 'read, write, readlines', 'with statement auto-closes files', 'CSV and text files'] },
  { id: 'pc15', chapter: 15, title: 'Exception Handling', days: 'Day 11', points: ['Errors vs exceptions', 'try / except / else / finally', 'raise + built-in exception types', 'Custom exception classes'] },
  { id: 'pc16', chapter: 16, title: 'Object-Oriented Programming', days: 'Days 12-13', points: ['class, object, __init__, self', 'Instance vs static vs class methods', 'Encapsulation, inheritance, abstraction', 'Method overriding + 4 pillars'] },
  { id: 'pc17', chapter: 17, title: 'Advanced Python', days: 'Days 14-15', points: ['Iterators + generators (yield)', 'Decorators and closures', 'Shallow vs deep copy', 'Memory management + garbage collection'] },
  { id: 'pc18', chapter: 18, title: 'Core Libraries', days: 'Day 16', points: ['math, random, datetime', 'os, sys, time', 're for regex', 'Standard library first'] },
  { id: 'pc19', chapter: 19, title: 'Regular Expressions', days: 'Day 17', points: ['re.search, re.match, re.findall, re.sub', 'Meta characters: . ^ $ [] | + ? {}', 'Groups and raw strings', 'Email / password validation'] },
  { id: 'pc20', chapter: 20, title: 'Python with Databases', days: 'Days 18-19', points: ['sqlite3 connect + cursor', 'CREATE TABLE, execute, commit', 'CRUD operations', 'MySQL via mysql.connector'] },
  { id: 'pc21', chapter: 21, title: 'Automation', days: 'Days 20-21', points: ['File automation with shutil/os', 'Web automation with Selenium', 'Email automation with smtplib', 'Task scheduling with schedule'] },
  { id: 'pc22', chapter: 22, title: 'Data Science Basics', days: 'Days 22-28', points: ['NumPy arrays + broadcasting', 'Pandas DataFrames, groupby, apply', 'Matplotlib plots', 'Seaborn statistical charts'] },
  { id: 'pc23', chapter: 23, title: 'Web Development', days: 'Days 43-50', points: ['Flask basics + routes', 'Django intro (ORM, admin)', 'REST APIs with requests', 'JSON handling: loads / dumps'] },
  { id: 'pc24', chapter: 24, title: 'Testing', days: 'Ongoing', points: ['unittest module + TestCase', 'assertEqual, assertTrue, assertFalse', 'assert statements for debugging', 'python -m unittest'] },
  { id: 'pc25', chapter: 25, title: 'Interview Preparation', days: 'Days 51-60', points: ['Time complexity: O(1), O(log n), O(n), O(n^2), O(2^n)', 'Space complexity', 'OOP + common Python questions', 'GIL, decorators, memory'] },
];

// Python interview Q&A distilled from the Top-50 and Advanced (0-3 yr) sets.
// topic: Core | OOP | Advanced | Data. Checkable via its id.
export const PYTHON_QA = [
  // --- Core ---
  { id: 'pyqa1', topic: 'Core', level: 'easy', question: 'What are the main benefits of Python?', answer: 'Easy to learn and read, huge standard library, dynamically typed, cross-platform, automatic memory management, and rich built-in data types (list, set, dict). It is a multi-paradigm language (OOP, procedural, functional).' },
  { id: 'pyqa2', topic: 'Core', level: 'easy', question: 'Is Python compiled or interpreted?', answer: 'Python is interpreted: source is compiled to bytecode (.pyc) which the CPython virtual machine executes line by line. There is no separate manual compile step like C or Java.' },
  { id: 'pyqa3', topic: 'Core', level: 'easy', question: 'What is PEP 8?', answer: 'PEP 8 is the official style guide for Python code — indentation, naming, max line length, import ordering, spacing. It brings consistency so code is easier for others to read.' },
  { id: 'pyqa4', topic: 'Core', level: 'easy', question: 'What are the built-in data types in Python?', answer: 'Numeric (int, float, complex, bool), sequences (str, list, tuple, bytes), sets (set, frozenset), and mappings (dict). NoneType represents the absence of a value.' },
  { id: 'pyqa5', topic: 'Core', level: 'easy', question: 'Mutable vs immutable types?', answer: 'Mutable objects can change in place: list, dict, set. Immutable objects cannot: int, float, str, tuple, frozenset, bool. Only immutable (hashable) objects can be dict keys or set elements.' },
  { id: 'pyqa6', topic: 'Core', level: 'easy', question: 'Difference between a list and a tuple?', answer: 'A list is mutable and written with []; a tuple is immutable and written with (). Tuples are slightly faster, take less memory, and can be used as dict keys. Use tuples for fixed/read-only data.' },
  { id: 'pyqa7', topic: 'Core', level: 'easy', question: 'Difference between a list and a dictionary?', answer: 'A list stores an ordered sequence accessed by index (starts at 0). A dictionary stores key-value pairs accessed by hashable keys. Dict lookups are O(1) average; list search is O(n).' },
  { id: 'pyqa8', topic: 'Core', level: 'easy', question: 'Difference between is and ==?', answer: '== compares values (equality). is compares identity (whether two names point to the same object in memory). Use is only for singletons like None: `if x is None`.' },
  { id: 'pyqa9', topic: 'Core', level: 'easy', question: 'What is None in Python?', answer: 'None is the single object that represents "no value" (like null but an actual object). There is only one None instance, so always compare with `is None`, not `== None`.' },
  { id: 'pyqa10', topic: 'Core', level: 'easy', question: 'What is slicing?', answer: 'Slicing extracts a subsequence: seq[start:stop:step]. Start defaults to 0, stop to len(seq), step to 1. Negative indices count from the end. It returns a new object.' },
  { id: 'pyqa11', topic: 'Core', level: 'easy', question: 'Difference between split() and slicing?', answer: 'split() breaks a string into a list of substrings on a delimiter ("a b".split() -> ["a","b"]). Slicing returns a substring by position ("abc"[1:3] -> "bc").' },
  { id: 'pyqa12', topic: 'Core', level: 'easy', question: 'How do you concatenate many strings efficiently?', answer: 'Use "".join(list_of_strings) — it is O(n). Using + in a loop rebuilds a new string each time (O(n^2)) because strings are immutable.' },
  { id: 'pyqa13', topic: 'Core', level: 'easy', question: 'Why are strings immutable and what does it imply?', answer: 'A string cannot be changed after creation; any "edit" (upper, replace, slice) returns a NEW string. This makes strings hashable (usable as dict keys) and thread-safe.' },
  { id: 'pyqa14', topic: 'Core', level: 'easy', question: 'What does the // operator do?', answer: '// is floor division — it returns the largest integer <= the true quotient. 10 // 4 == 2, and -10 // 4 == -3 (rounds toward negative infinity).' },
  { id: 'pyqa15', topic: 'Core', level: 'medium', question: 'Are arguments passed by value or by reference?', answer: 'Python passes object references by value ("pass by assignment"). Mutating a mutable argument (list.append) affects the caller; rebinding the name or mutating an immutable (str, int) does not.' },
  { id: 'pyqa16', topic: 'Core', level: 'medium', question: 'What is a namespace and the LEGB rule?', answer: 'A namespace maps names to objects (implemented as a dict). Name resolution follows LEGB: Local -> Enclosing -> Global -> Built-in.' },
  { id: 'pyqa17', topic: 'Core', level: 'easy', question: 'Module vs package?', answer: 'A module is a single .py file with code you can import. A package is a directory of modules containing an __init__.py file. Both help organize and reuse code.' },
  { id: 'pyqa18', topic: 'Core', level: 'easy', question: 'What is the pass statement?', answer: 'pass is a no-op placeholder used where syntax requires a statement but you have no code yet — empty functions, classes, or loop bodies (TODO stubs).' },
  { id: 'pyqa19', topic: 'Core', level: 'medium', question: 'What are *args and **kwargs?', answer: '*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dict. They let functions/decorators accept any number of arguments.' },
  { id: 'pyqa20', topic: 'Core', level: 'easy', question: 'What is a lambda expression?', answer: 'A lambda is a small anonymous function: `lambda a, b: a + b`. Useful as a short throwaway callback for map, filter, sorted(key=...).' },
  { id: 'pyqa21', topic: 'Core', level: 'medium', question: 'How do you do functional programming in Python?', answer: 'Use map(), filter(), functools.reduce(), lambdas, comprehensions, and generators. Functions are first-class objects and can be passed around and returned.' },
  { id: 'pyqa22', topic: 'Core', level: 'easy', question: 'What does enumerate() do?', answer: 'enumerate(iterable) yields (index, item) pairs, so you get the position without a manual counter: `for i, v in enumerate(items):`.' },
  { id: 'pyqa23', topic: 'Core', level: 'easy', question: 'What does zip() do?', answer: 'zip() pairs elements from multiple iterables into tuples: zip([a,b],[1,2]) -> (a,1),(b,2). dict(zip(keys, values)) builds a dict. It stops at the shortest input.' },
  { id: 'pyqa24', topic: 'Core', level: 'easy', question: 'What is a list comprehension?', answer: 'A concise way to build a list: [x**2 for x in range(5) if x % 2 == 0]. Faster and more readable than an explicit append loop.' },
  { id: 'pyqa25', topic: 'Core', level: 'easy', question: 'What is a frozenset?', answer: 'A frozenset is an immutable, hashable set. Because it cannot change, it can be used as a dictionary key or an element of another set.' },
  // --- Advanced ---
  { id: 'pyqa26', topic: 'Advanced', level: 'medium', question: 'What is the GIL?', answer: 'The Global Interpreter Lock lets only one thread execute Python bytecode at a time in CPython. It simplifies memory management but limits CPU-bound multithreading — use multiprocessing or async I/O to scale.' },
  { id: 'pyqa27', topic: 'Advanced', level: 'medium', question: 'How does memory management and garbage collection work?', answer: 'CPython stores objects in a private heap managed by the interpreter. Primary reclaim is reference counting; a cyclic garbage collector (module gc) handles reference cycles.' },
  { id: 'pyqa28', topic: 'Advanced', level: 'medium', question: 'What is pickling?', answer: 'Pickling (module pickle) serializes a Python object hierarchy into a byte stream; unpickling reverses it. Used to persist state or send objects over a network. Never unpickle untrusted data.' },
  { id: 'pyqa29', topic: 'Advanced', level: 'medium', question: 'What is a decorator and how do you preserve metadata?', answer: 'A decorator wraps a function to add behavior without changing its code, applied with @. Wrap the inner function with @functools.wraps(func) to preserve the original name and docstring.' },
  { id: 'pyqa30', topic: 'Advanced', level: 'medium', question: 'How do you write a decorator that takes arguments?', answer: 'Nest three levels: outer(args) -> decorator(func) -> wrapper(*args, **kwargs). @repeat(3) calls outer with 3, which returns the real decorator. See drill py15.' },
  { id: 'pyqa31', topic: 'Advanced', level: 'medium', question: 'Generator vs iterator, and what does yield do?', answer: 'An iterator implements __iter__ and __next__. A generator is a function that uses yield to produce values lazily, auto-creating those methods and saving state between calls — memory-efficient for large/streaming data.' },
  { id: 'pyqa32', topic: 'Advanced', level: 'medium', question: 'Iterator vs iterable?', answer: 'An iterable has __iter__ and can be looped over (list, str). An iterator is the object returned by iter() that has __next__ and raises StopIteration when exhausted.' },
  { id: 'pyqa33', topic: 'Advanced', level: 'medium', question: 'What is a closure?', answer: 'A closure is an inner function that remembers and accesses variables from its enclosing scope even after the outer function has returned. Basis for decorators and factory functions.' },
  { id: 'pyqa34', topic: 'Advanced', level: 'medium', question: 'What is memoization / lru_cache?', answer: 'Caching results of expensive calls keyed by inputs. @functools.lru_cache(maxsize=None) does it automatically — it turns exponential recursion (Fibonacci) into linear time. See drill py13.' },
  { id: 'pyqa35', topic: 'Advanced', level: 'medium', question: 'Shallow copy vs deep copy?', answer: 'copy.copy() makes a new outer object but shares nested references (changes to nested objects leak). copy.deepcopy() recursively copies everything, so the copy is fully independent.' },
  { id: 'pyqa36', topic: 'Advanced', level: 'hard', question: 'What is a metaclass?', answer: 'A metaclass is the "class of a class" — it defines how classes behave, just as a class defines how instances behave. type is the default metaclass; subclass it to customize class creation.' },
  { id: 'pyqa37', topic: 'Advanced', level: 'easy', question: 'What are dunder (__x__) methods?', answer: 'Double-underscore special methods that hook into language features: __init__ (construct), __str__/__repr__ (display), __len__, __eq__, __iter__/__next__. Python calls them implicitly.' },
  { id: 'pyqa38', topic: 'Advanced', level: 'medium', question: 'How does exception handling work?', answer: 'try runs risky code; except catches specific exceptions; else runs if no error; finally always runs (cleanup). raise throws; subclass Exception for custom, domain-specific errors and pair with logging.' },
  // --- OOP ---
  { id: 'pyqa39', topic: 'OOP', level: 'medium', question: 'What are the four pillars of OOP?', answer: 'Encapsulation (bundle data + hide internals), Inheritance (child reuses/extends parent), Polymorphism (same interface, different behavior via overriding), Abstraction (expose essentials, hide details via ABCs).' },
  { id: 'pyqa40', topic: 'OOP', level: 'easy', question: 'What are __init__ and self?', answer: '__init__ is the constructor, called automatically when an object is created, to initialize attributes. self refers to the current instance and is the first parameter of instance methods.' },
  { id: 'pyqa41', topic: 'OOP', level: 'medium', question: 'Instance vs static vs class methods?', answer: 'Instance methods take self (act on the object). @classmethod takes cls (act on the class, e.g. alternate constructors). @staticmethod takes neither — a plain utility grouped in the class namespace.' },
  // --- Data / Pandas / NumPy ---
  { id: 'pyqa42', topic: 'Data', level: 'medium', question: 'What is NumPy broadcasting?', answer: 'Broadcasting lets NumPy operate on arrays of different shapes by virtually stretching the smaller one to match (e.g. (3,1) + (4,) -> (3,4)), avoiding explicit loops and copies.' },
  { id: 'pyqa43', topic: 'Data', level: 'medium', question: 'Why is vectorization faster than Python loops?', answer: 'NumPy runs operations in optimized C over whole arrays instead of one element per interpreted loop iteration — often 5-50x faster for large numeric work. See drill/interview doc example.' },
  { id: 'pyqa44', topic: 'Data', level: 'medium', question: 'How do you do custom aggregation with groupby().agg()?', answer: 'Pass a dict mapping columns to functions: df.groupby("Dept").agg({"Salary": ["mean","max"], "Bonus": lambda x: x.sum()/len(x)}). Mix built-ins and custom lambdas per column.' },
  { id: 'pyqa45', topic: 'Data', level: 'medium', question: 'groupby().transform() vs agg()?', answer: 'agg() collapses each group to one row. transform() returns a Series aligned to the ORIGINAL rows, so you can add group-level features (z-score, % of group total) while keeping the DataFrame shape.' },
  { id: 'pyqa46', topic: 'Data', level: 'easy', question: 'What does DataFrame.query() do?', answer: 'Filters rows with a string expression like SQL WHERE: df.query("Dept == \'IT\' and Salary > 85000"). Cleaner than long boolean masks; column names with spaces need backticks.' },
  { id: 'pyqa47', topic: 'Data', level: 'easy', question: 'What does DataFrame.apply() do?', answer: 'Applies a function along an axis. df["Score"].apply(lambda x: "A" if x>=90 else "B") is column-wise; df.apply(fn, axis=1) works across each row when logic spans multiple columns.' },
  { id: 'pyqa48', topic: 'Data', level: 'medium', question: 'What is .pipe() used for?', answer: 'Chains custom functions so each receives the DataFrame: df.pipe(boost, inc=5).pipe(add_status). Keeps ETL/preprocessing modular and readable versus deeply nested calls.' },
  { id: 'pyqa49', topic: 'Data', level: 'medium', question: 'What is a MultiIndex, and stack()/unstack()?', answer: 'A MultiIndex gives hierarchical row labels (set_index(["Dept","Year"])). unstack() pivots an index level into columns; stack() does the reverse — reshaping without manual pivots or joins.' },
  { id: 'pyqa50', topic: 'Data', level: 'easy', question: 'Seaborn vs Matplotlib?', answer: 'Matplotlib is the low-level base giving full control. Seaborn is built on top with high-level, good-looking statistical plots and less code. They are often used together.' },
  { id: 'pyqa51', topic: 'Data', level: 'easy', question: 'Popular Python data-analysis libraries?', answer: 'NumPy (arrays/math), Pandas (DataFrames), Matplotlib & Seaborn (visualization), SciPy (scientific computing), scikit-learn (machine learning).' },
  { id: 'pyqa52', topic: 'Data', level: 'medium', question: 'StandardScaler vs MinMaxScaler vs RobustScaler — when do you use each?', answer: 'StandardScaler centers to mean=0, std=1 (good default for most models). MinMaxScaler squashes to a fixed [0,1] range (good when you need a bounded interval, e.g. neural net inputs). RobustScaler uses median/IQR instead of mean/std, so it resists outliers better than the other two. Skipping scaling before distance-based models (KNN, SVM) lets large-scale features dominate the distance calculation.' },
  { id: 'pyqa53', topic: 'Data', level: 'medium', question: 'Label Encoding vs One-Hot Encoding, and what is the "dummy variable trap"?', answer: 'LabelEncoder maps categories to integers (0,1,2...) — fine for ordinal data, but wrongly implies order for nominal data. One-Hot (pd.get_dummies) creates a binary column per category, avoiding false order but growing width. The dummy variable trap is including all N one-hot columns in a linear model — they are perfectly collinear (they always sum to 1), so drop one column (drop_first=True).' },
  { id: 'pyqa54', topic: 'Data', level: 'easy', question: 'merge() vs concat() in pandas?', answer: 'merge() joins two DataFrames on a common key/column, like a SQL join. concat() simply stacks DataFrames along an axis (rows or columns) without needing a matching key. Use merge for relational joins, concat for appending/combining aligned data.' },
  { id: 'pyqa55', topic: 'Data', level: 'easy', question: 'What does df.pivot_table() do, and how is it different from groupby()?', answer: 'pivot_table() reshapes data into a spreadsheet-style summary — rows/columns from two categorical fields, cell values aggregated (default mean) from a numeric field. groupby() is more general-purpose; pivot_table is really groupby + unstack + a default aggregation, convenient for cross-tab style summaries.' },
  { id: 'pyqa56', topic: 'Advanced', level: 'medium', question: 'What is the mutable default argument trap in Python?', answer: 'def f(x=[]): the default list is created ONCE when the function is defined, not on each call — so mutations (x.append) persist across calls and silently accumulate. f() then f() again returns [1] then [1, 1]. Fix: use x=None as the default and create the list inside the function body.' },
  { id: 'pyqa57', topic: 'Core', level: 'easy', question: 'Why do sets and dicts give faster membership checks than lists?', answer: 'Lists use linear search — "x in list" is O(n). Sets and dicts are hash tables, so "x in set" / "x in dict" is O(1) average case. For counting frequencies, use collections.Counter instead of manual dict bookkeeping — it is the idiomatic, faster choice.' },
];

// Curated from the BASWE "15 AI Engineering Projects" guide.
// Guide's own rule: BUILD 2-3 deeply, don't do all of them. Each is scoped for
// ~12-14 days; 1 week = MVP (phases 1-3), the polish phases make it portfolio-grade.
// tier: 'Build' (do these first) | 'Stretch' (pick one more if time).
export const PROJECTS = [
  {
    id: 'proj_rag',
    num: 6,
    title: 'RAG Pipeline with Hybrid Search',
    tier: 'Build',
    effort: '~2 wks (12-14 days) · 1 wk = MVP phases 1-3',
    stack: 'Python, OpenAI embeddings, ChromaDB/Qdrant, BM25, FastAPI, Docker',
    build: 'Ingest internal docs, index with dense vectors + BM25 keyword search, fuse with Reciprocal Rank Fusion, rerank, and generate grounded answers with verified inline citations.',
    whyItLands: 'RAG is the single most requested skill in AI job descriptions. Hybrid retrieval + citation verification separates you from a LangChain quickstart.',
    phases: [
      '1. Ingestion + 3 chunking strategies + dedup (D1-3)',
      '2. Hybrid retrieval: dense + BM25 + RRF + reranker (D3-6)',
      '3. Grounded generation + citation verification (D6-9)',
      '4. Eval framework: 50+ golden Q&A, faithfulness (D9-11)',
      '5. FastAPI + dashboard (hybrid vs dense toggle) (D11-13)',
      '6. Polish: demo + case study (D13-14)',
    ],
    talkingPoint: 'Explain why hybrid beats dense-only for technical docs, and show your chunking-strategy comparison numbers.',
    proof: 'X% faithfulness & Y% citation accuracy on a 50-question eval suite',
  },
  {
    id: 'proj_eval',
    num: 1,
    title: 'Model Regression Detection System',
    tier: 'Build',
    effort: '~12 days · 1 wk = MVP phases 1-3',
    stack: 'Python, OpenAI, RAGAS/DeepEval, SQLite, Slack webhooks, GitHub Actions, Docker',
    build: 'A CI pipeline that re-tests an LLM feature (email classifier) against a hand-labeled golden dataset on every prompt change, detects regressions with statistical thresholds, and alerts Slack before bad outputs ship.',
    whyItLands: 'Every AI team ships prompt changes blind. Proving you think about what happens AFTER deployment is the mindset hiring managers want and almost no candidate shows.',
    phases: [
      '1. LLM feature + versioned prompts (Pydantic) (D1-2)',
      '2. Hand-build golden dataset: 50-100 + edge cases (D2-4)',
      '3. Eval engine: multi-dim scoring + diffing + significance (D4-7)',
      '4. Slack alerts + HTML diff report + drift detection (D7-9)',
      '5. Wire into CI: GitHub Action blocks merge on regression (D9-11)',
      '6. Polish: Loom + write-up (D11-12)',
    ],
    talkingPoint: 'Lead with how you built the golden dataset by hand and grew it from failures — evaluation quality is bounded by data quality.',
    proof: 'Catches prompt regressions in CI before they reach users',
  },
  {
    id: 'proj_sql',
    num: 8,
    title: 'Text-to-SQL with Guardrails',
    tier: 'Build',
    effort: '~2 wks (12-14 days) · 1 wk = MVP phases 1-3',
    stack: 'Python, GPT-4o/Claude, PostgreSQL/DuckDB, SQLAlchemy, instructor, FastAPI, Docker',
    build: 'Translate plain-English questions to SQL against a real DB, block destructive ops with guardrails + a read-only sandbox, detect hallucinated queries via back-translation and multi-query agreement, and return results with a confidence score.',
    whyItLands: 'Text-to-SQL is one of the highest-value enterprise LLM apps and notoriously hard. Guardrails + hallucination detection proves you can ship AI a compliance team would approve.',
    phases: [
      '1. Schema-aware prompt engine + ambiguity handling (D1-3)',
      '2. SQL generation + guardrail middleware + read-only sandbox (D3-6)',
      '3. Hallucination detection: back-translate, sanity, multi-query (D6-9)',
      '4. Query interface + feedback loop (D9-11)',
      '5. Eval suite: 50+ NL->SQL cases (D11-13)',
      '6. Polish: demo, lead with safety (D13-14)',
    ],
    talkingPoint: 'Lead with safety — companies care more about not breaking things than raw accuracy percentages.',
    proof: 'X% execution accuracy, 100% of destructive ops blocked',
  },
  {
    id: 'proj_cache',
    num: 7,
    title: 'Semantic Caching Layer for LLM APIs',
    tier: 'Stretch',
    effort: '~2 wks (12-14 days)',
    stack: 'Python, OpenAI embeddings, Redis + RedisVL/Qdrant, FastAPI, Prometheus, Grafana, Docker',
    build: 'A drop-in proxy that embeds each prompt, serves cached responses for semantically similar requests above a similarity threshold, with TTL/eviction, adaptive thresholds, and a live cost-savings dashboard.',
    whyItLands: 'Redundant LLM calls burn money and latency at every company at scale. A semantic cache shows you think about infrastructure efficiency — ROI managers grasp instantly.',
    phases: [
      '1. Cache index + similarity engine (D1-3)',
      '2. Drop-in OpenAI-compatible proxy + streaming (D3-5)',
      '3. Cache policies, TTL, eviction, threshold tuner (D5-8)',
      '4. Monitoring + Grafana + near-miss analyzer (D8-10)',
      '5. Containerize + 2,000-request load test (D10-12)',
      '6. Polish: lead with the number (D12-14)',
    ],
    talkingPoint: 'Show the similarity-threshold tradeoff curve: hit rate vs. accuracy.',
    proof: 'Reduced LLM cost by X% and P95 latency by Y% on a 2,000-request load test',
  },
  {
    id: 'proj_cost',
    num: 2,
    title: 'LLM Cost Autopilot',
    tier: 'Stretch',
    effort: '~2 wks (13-14 days)',
    stack: 'Python, OpenAI + Anthropic + Ollama, FastAPI, scikit-learn, SQLite, Streamlit/Grafana, Docker',
    build: "A routing layer that scores each request's complexity and sends it to the cheapest capable model, with an async quality verifier that auto-escalates and feeds failures back to retrain the classifier.",
    whyItLands: 'Companies bleed money on over-provisioned model calls. A cost optimizer signals you understand AI as a business problem — the junior-to-senior gap.',
    phases: [
      '1. Unified model interface + registry (D1-3)',
      '2. Complexity classifier: 3 tiers, 200+ labels (D3-6)',
      '3. Async quality verification + auto-escalation flywheel (D6-9)',
      '4. Logging + cost dashboard with savings % (D9-11)',
      '5. Expose as API + config endpoints (D11-13)',
      '6. Polish: load test + case study (D13-14)',
    ],
    talkingPoint: "Lead with the cost reduction %: 'reduced API costs by X% at Y% quality parity.'",
    proof: 'Routed to cheaper models, saving ~X% vs all-GPT-4o',
  },
  {
    id: 'proj_agent',
    num: 15,
    title: 'Agent Orchestration System',
    tier: 'Stretch',
    effort: '~2 wks (13-14 days) · hardest — capstone',
    stack: 'Python, LangGraph, OpenAI + Anthropic, PostgreSQL + ChromaDB, Redis + Celery, Docker',
    build: 'A supervisor agent that decomposes tasks, delegates to specialist tool-using agents, keeps short-term + semantic long-term memory, and escalates to a human on low confidence — with full execution tracing.',
    whyItLands: 'Agents are the frontier and most candidate projects are single-agent toys. Multi-agent + memory + human-in-the-loop proves you can architect autonomous systems companies are hiring for now.',
    phases: [
      '1. Agent hierarchy + task decomposition + tool registry (D1-4)',
      '2. Memory: Redis working + ChromaDB semantic (D4-7)',
      '3. Human-in-the-loop escalation + approval levels (D7-10)',
      '4. Observability: trace explorer + replay (D10-12)',
      '5. End-to-end demo scenario + tests (D12-13)',
      '6. Polish: architecture diagram + narrative (D13-14)',
    ],
    talkingPoint: 'Frame it as production infrastructure for autonomous workflows, not a demo — lead with the agent-hierarchy diagram.',
    proof: 'Multi-agent system with tool use, persistent memory, and HITL escalation',
  },
];
