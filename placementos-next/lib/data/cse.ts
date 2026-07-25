import type { CseSubject, CseQuestion } from "./types";

export const CSE_CORE_SUBJECTS: CseSubject[] = [
  {
    id: "os",
    name: "Operating Systems",
    short: "OS",
    angle: "Processes, scheduling, memory, synchronization",
    checklist: ["Processes vs threads", "Deadlock conditions", "CPU scheduling", "Virtual memory and paging", "Context switching cost"],
  },
  {
    id: "dbms",
    name: "DBMS",
    short: "DBMS",
    angle: "Storage, indexing, ACID, normalization",
    checklist: ["ACID", "Normalization", "Indexing", "Transactions and isolation", "Joins and query optimization"],
  },
  {
    id: "cn",
    name: "Computer Networks",
    short: "CN",
    angle: "Protocols, latency, DNS, web request flow",
    checklist: ["TCP vs UDP", "HTTP vs HTTPS", "DNS resolution", "REST vs WebSockets", "Client-server flow"],
  },
  {
    id: "sql",
    name: "SQL Mastery",
    short: "SQL",
    angle: "Interview SQL patterns",
    checklist: ["Joins", "Window functions", "CTEs and subqueries", "Top-N per group", "Deduplication and running totals"],
  },
];

export const CSE_QUESTIONS: CseQuestion[] = [
  {
    id: "cse1", subject: "OS", subjectId: "os", question: "How does context switching work and why is it expensive?",
    answer: "Context switching is the process of storing the state of an active process/thread so that it can be resumed later, and loading the state of another. It is expensive because it involves saving/loading CPU registers, program counters, updating PCB (Process Control Block), and most importantly, it flushes the CPU cache and TLB (Translation Lookaside Buffer), which drastically reduces cache hits for the new process.",
    youtube: "https://www.youtube.com/watch?v=1KpgOaYyM9U",
  },
  {
    id: "cse2", subject: "OS", subjectId: "os", question: "Process vs thread with backend examples.",
    answer: "A process is an isolated execution environment with its own memory space (e.g., a completely separate Node.js instance). A thread is a lightweight execution unit within a process, sharing the same memory space but having its own stack and registers (e.g., Java worker threads handling concurrent requests). Processes are heavier, fault-tolerant (one crash doesn't crash others). Threads are lightweight, less fault-tolerant. Example: Nginx uses worker processes; Tomcat uses a thread pool.",
    youtube: "https://www.youtube.com/watch?v=4rLW7zg21gI",
  },
  {
    id: "cse3", subject: "DBMS", subjectId: "dbms", question: "Explain ACID properties and where each can fail.",
    answer: "Atomicity: All-or-nothing (fails if power cuts mid-transaction). Consistency: Database stays in a valid state (fails if constraints are violated). Isolation: Concurrent transactions don't interfere (fails in race conditions causing dirty reads/phantom reads). Durability: Committed data is permanent (fails if disk corrupts before WAL is written).",
    youtube: "https://www.youtube.com/watch?v=wymJEE-MKeA",
  },
  {
    id: "cse4", subject: "DBMS", subjectId: "dbms", question: "When should you add a composite index?",
    answer: 'Add a composite (multi-column) index when a query filters on multiple columns simultaneously (e.g., WHERE category_id = 1 AND status = "active"). The order matters (Leftmost Prefix Rule) — the index is only fully utilized if queries use the prefix columns of the index.',
    youtube: "https://www.youtube.com/watch?v=p3wG0l7D-vI",
  },
  {
    id: "cse5", subject: "CN", subjectId: "cn", question: "Trace what happens when you open a website in a browser.",
    answer: "1. DNS Resolution (Browser cache -> OS cache -> Router -> ISP DNS -> Root/TLD servers). 2. TCP 3-way Handshake. 3. TLS Negotiation for HTTPS. 4. HTTP GET request sent. 5. Server processes and responds with HTML. 6. Browser parses HTML, fetches assets (CSS, JS, images), builds DOM tree, and renders.",
    youtube: "https://www.youtube.com/watch?v=sFytEGEIaNg",
  },
  {
    id: "cse6", subject: "CN", subjectId: "cn", question: "HTTP, HTTPS and WebSockets differences.",
    answer: "HTTP is stateless and unencrypted. HTTPS adds a TLS/SSL encryption layer. Both are half-duplex, client-initiated request-response protocols. WebSockets provide a full-duplex, persistent, bidirectional connection over a single TCP connection, ideal for real-time apps like chat or live trading.",
    youtube: "https://www.youtube.com/watch?v=1BvgM9gAepg",
  },
  {
    id: "cse7", subject: "SQL", subjectId: "sql", question: "How are window functions different from GROUP BY?",
    answer: 'GROUP BY aggregates data into a single row per group, reducing the number of rows. Window functions perform aggregations over a "window" of rows related to the current row, but retain ALL original rows without collapsing them. Example: Getting a running total or ranking within a partition.',
    youtube: "https://www.youtube.com/watch?v=Ww71knvhQ-s",
  },
  {
    id: "cse8", subject: "SQL", subjectId: "sql", question: "How would you solve Top-N per group in SQL?",
    answer: "Use the ROW_NUMBER(), DENSE_RANK() or RANK() window functions with PARTITION BY the group column and ORDER BY the ranking criteria, then wrap it in a CTE (Common Table Expression) or Subquery and filter WHERE rank <= N.",
    youtube: "https://www.youtube.com/watch?v=wH6ZgKIpgYQ",
  },
];
