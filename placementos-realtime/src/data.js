export const DAY_COUNT = 60;

export const PLAN_META = {
  title: '20 LPA Battle Plan',
  subtitle: 'Your Placement Domination Roadmap',
  summary: 'Python + AI/Backend focus. Daily tasks, revision, and interview prep made simple so you always know what to do next.',
  stats: [
    { value: String(DAY_COUNT), label: 'Days' },
    { value: '4', label: 'Phases' },
    { value: '20+', label: 'LPA Target' },
    { value: '1', label: 'Language' },
  ],
};

export const TARGET_ROLES = [
  { title: 'Product Companies', role: 'SDE-1 / Python Dev', package: '20-35 LPA' },
  { title: 'AI/ML Startups', role: 'AI Engineer', package: '18-30 LPA' },
  { title: 'Backend + Data', role: 'Backend / Data Engineer', package: '18-28 LPA' },
  { title: 'Big Tech Push', role: 'Software Engineer', package: '25-40 LPA' },
];

export const PHASES = [
  { id: 1, start: 1, end: 15, name: 'Foundation Lock-In', focus: 'Arrays, strings, linked list, stack, binary search', color: '#db2777' },
  { id: 2, start: 16, end: 35, name: 'Advanced DSA & ML Basics', focus: 'Trees, DP, SQL, Pandas, Core ML Metrics', color: '#d97706' },
  { id: 3, start: 36, end: 50, name: 'System Design & AI Project', focus: 'RAG, LangChain, and one strong AI/LLM deployment', color: '#059669' },
  { id: 4, start: 51, end: 60, name: 'Mock + Interview Finish', focus: 'Mocks, revision, ML resumes, Deep Learning prep', color: '#2563eb' },
];

export const ROADMAP_WEEKS = [
  {
    id: 'w1',
    label: 'Week 1',
    days: 'Days 1-7',
    phaseId: 1,
    title: 'Arrays, Strings & Hashing',
    bullets: [
      'Two Sum, Contains Duplicate, Valid Anagram',
      'Best Time to Buy/Sell Stock',
      'Product of Array Except Self',
      'Longest Substring Without Repeating Characters',
      'Daily: 3 problems + 1 re-solve',
    ],
  },
  {
    id: 'w2',
    label: 'Week 2',
    days: 'Days 8-15',
    phaseId: 1,
    title: 'Two Pointers, Linked List, Stack, Binary Search',
    bullets: [
      'Valid Palindrome, 3Sum, Container With Most Water',
      'Reverse Linked List, Linked List Cycle, Merge Lists',
      'Valid Parentheses, Daily Temperatures',
      'Search Rotated Array, Find Minimum in Rotated Array',
      'Weekend: re-solve all weak problems',
    ],
  },
  {
    id: 'w3',
    label: 'Week 3',
    days: 'Days 16-21',
    phaseId: 2,
    title: 'Trees + Graph Basics',
    bullets: [
      'Invert Tree, Max Depth, Diameter',
      'Level Order Traversal, Validate BST, LCA',
      'Number of Islands, Clone Graph, Course Schedule',
      'Explain DFS vs BFS out loud',
    ],
  },
  {
    id: 'w4',
    label: 'Week 4',
    days: 'Days 22-28',
    phaseId: 2,
    title: 'Dynamic Programming',
    bullets: [
      'Climbing Stairs, House Robber, Coin Change',
      'Word Break, Jump Game, Unique Paths',
      'Longest Common Subsequence, Edit Distance',
      'Practice top-down and bottom-up',
    ],
  },
  {
    id: 'w5',
    label: 'Week 5',
    days: 'Days 29-35',
    phaseId: 2,
    title: 'SQL, CS & Data Analysis',
    bullets: [
      'SQL Joins, group by, window functions',
      'OS/DBMS theory (ACID, Normalization)',
      'Pandas/NumPy data cleaning & EDA',
      'Intro to ML metrics (Precision, Recall, F1)',
    ],
  },
  {
    id: 'w6',
    label: 'Week 6',
    days: 'Days 36-42',
    phaseId: 3,
    title: 'Design & ML Architecture',
    bullets: [
      'URL Shortener, Chat System, Rate Limiter',
      'RAG pipeline principles (Embeddings, Pinecone)',
      'Prompt Engineering constraints & CoT',
      'One design/ML explanation every day',
    ],
  },
  {
    id: 'w7',
    label: 'Week 7',
    days: 'Days 43-50',
    phaseId: 3,
    title: 'Build the AI/Backend Project',
    bullets: [
      'One strong AI or Backend project',
      'FastAPI + LangChain + Vector DB target',
      'Model integration (HuggingFace / OpenAI)',
      'Deploy and prepare demo video',
    ],
  },
  {
    id: 'w8',
    label: 'Week 8',
    days: 'Days 51-60',
    phaseId: 4,
    title: 'Mock Interviews + ML Resume Finish',
    bullets: [
      'Timed mock interviews',
      'Re-solve mistake notebook problems',
      'Revise Deep Learning (CNNs, RNNs, Backprop)',
      'Resume updates, STAR stories, specific AI metrics',
      'LinkedIn and application push',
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
      'Do 1 small Python or SQL drill',
      'Focus on syntax and speed',
    ],
  },
  {
    title: 'Midday Light Work',
    start: 600,
    end: 750,
    tasks: [
      'Project reading, notes cleanup, or applications',
      'Keep this block light, not heavy problem solving',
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
      'Work on project docs, resume bullets, or applications',
      'Keep energy for the evening DSA block',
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
      'Phase 3: build project feature',
      'Other phases: design or revision session',
      'Write 3 useful takeaways',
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
    title: '1. Python for AI & Data Science ',
    description: 'Master Numpy for fast vector/matrix operations and Pandas for DataFrames. Learn to write clean, vectorized code instead of pure Python loops.',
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
    title: '3. Exploratory Data Analysis (EDA)',
    description: 'Data cleaning, handling missing values, encoding categoricals, standard/min-max scaling, and visualization using Matplotlib/Seaborn. Learn to extract meaning from datasets.',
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
    title: '5. Trees, Ensembles & Unsupervised ML',
    description: 'Decision Trees, Random Forests, and powerful Gradient Boosting algorithms like XGBoost/LightGBM. For unsupervised: K-Means clustering and PCA (Dimensionality Reduction).',
    youtube: 'https://www.youtube.com/watch?v=O2L2Uv9pdDA'
  },
  {
    id: 'ai_dl_1',
    title: '6. Deep Learning Foundations',
    description: 'Multilayer Perceptrons (MLPs), Forward vs Backpropagation, Activation Functions (ReLU, Softmax), and advanced optimization methods like Adam & RMSprop.',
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
    title: '10. Advanced Prompt Engineering',
    description: 'Master Few-Shot Prompting, Chain-of-Thought (CoT) reasoning, System Prompts, and structural output constraints (JSON/Pydantic) to force reliable LLM behaviors.',
    youtube: 'https://www.youtube.com/watch?v=dOxUroR57xs'
  },
  {
    id: 'ai_rag',
    title: '11. RAG (Retrieval-Augmented Generation)',
    description: 'Solve LLM hallucinations by building RAG pipelines: Generating dense text Embeddings, vector databases (Pinecone/Milvus), cosine similarity search, and dynamic context injection.',
    youtube: 'https://www.youtube.com/watch?v=T-D1OfcDW1M'
  },
  {
    id: 'ai_langchain',
    title: '12. LangChain & AI Agents',
    description: 'Orchestrating complex workflows using LangChain/LlamaIndex. Building dynamic AI Agents that use function calling (tools) like web search and calculators to solve multi-step problems via ReAct.',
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
    description: 'Serving large open-source models (Llama 3/Mistral) locally using vLLM/Ollama. Grasp PagedAttention, continuous batching, HuggingFace Inference Endpoints, and basic GPU memory calculation.',
    youtube: 'https://www.youtube.com/watch?v=_S0N4wAd580'
  }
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
];

export const TOOLKIT = [
  { title: 'DSA', items: ['NeetCode 150', 'Striver SDE Sheet', 'LeetCode (Python)', 'HackerRank'] },
  { title: 'SQL', items: ['LeetCode SQL 50', 'Mode Analytics', 'SQLZoo', 'StrataScratch'] },
  { title: 'System Design', items: ['ByteByteGo', 'Gaurav Sen', 'System Design Primer'] },
  { title: 'Mocks', items: ['Pramp', 'Interviewing.io', 'Friends', 'Record yourself'] },
  { title: 'Python Depth', items: ['Real Python', 'Fluent Python', 'FastAPI docs', 'Python docs'] },
  { title: 'CS Fundamentals', items: ['InterviewBit', 'GeeksForGeeks', 'GATE Overflow', 'Neso Academy'] },
];

export const IRON_RULES = [
  { id: 'r1', icon: 'PY', title: 'Python only', text: 'Do every problem in Python. Keep your edge clear.' },
  { id: 'r2', icon: '25', title: '25-minute struggle', text: 'Hints only after 25 minutes of honest effort.' },
  { id: 'r3', icon: '3X', title: 'Re-solve', text: 'Solve again until the pattern feels automatic.' },
  { id: 'r4', icon: 'NO', title: 'No tutorial hopping', text: 'Follow the current phase instead of random content.' },
  { id: 'r5', icon: 'NB', title: 'Notebook matters', text: 'Every mistake gets logged and reviewed.' },
  { id: 'r6', icon: 'SP', title: 'Speak it out loud', text: 'If you cannot explain it, revise it again.' },
];

const dsaTracks = {
  foundation: ['a1', 'a2', 's1', 'a3', 'a4', 's3', 's2', 'a8', 'a9', 'l1', 'l2', 'l3', 's7', 'st2', 'st4', 'a6', 'a7'],
  trees: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9'],
  dp: ['dp1', 'dp2', 'dp3', 'dp4', 'dp5', 'dp6', 'dp7', 'dp8'],
  mixed: ['a4', 's3', 'l5', 't4', 'dp3', 't9', 'a8', 'st2'],
};

const pythonRotation = ['py1', 'py2', 'py3', 'py4', 'py5', 'py6', 'py7', 'py8', 'py9', 'py10', 'py11', 'py12'];
const coreQuestionRotation = ['cse1', 'cse2', 'cse3', 'cse4', 'cse5', 'cse6', 'cse7', 'cse8'];
const systemRotation = SYSTEM_DESIGN_CASES.map((item) => item.id);

function getWeekMeta(day) {
  return ROADMAP_WEEKS.find((week) => {
    const [start, end] = week.days.replace('Days ', '').split('-').map((part) => Number(part.trim()));
    return day >= start && day <= end;
  }) ?? ROADMAP_WEEKS[0];
}

function getTrackForDay(day) {
  if (day <= 15) return dsaTracks.foundation;
  if (day <= 23) return dsaTracks.trees;
  if (day <= 28) return dsaTracks.dp;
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

  let mission = `${phase.name}: solve 3 Python-first problems, revise 1 concept, and close the day with notebook review.`;
  let special = 'Stay inside the plan. No random topic switching.';

  if (dayType === 'review') {
    mission = 'Review day: re-solve weak problems and clean up mistakes.';
    special = 'No new content today. Re-solve and revise only.';
  }

  if (dayType === 'mock') {
    mission = 'Mock day: timed practice, speaking clarity, and fast revision.';
    special = 'Run a mock, review mistakes, and say each answer out loud.';
  }

  if (day >= 43 && day <= 50) {
    special = 'Project week. Ship one backend project with clean README and deployment.';
  }

  if (day >= 51) {
    special = 'Finish strong with mocks, resume polish, HR stories, and targeted applications.';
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
