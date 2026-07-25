import type { SystemDesignCase } from "./types";

export const SYSTEM_DESIGN_CASES: SystemDesignCase[] = [
  {
    id: "sd1",
    title: "URL Shortener",
    prompt: "Design a URL shortener with fast redirects, analytics, and cache support.",
    checklist: ["ID generation", "Cache + database path", "Read-heavy scaling"],
  },
  {
    id: "sd2",
    title: "Rate Limiter",
    prompt: "Design a rate limiter for per-user and per-IP throttling.",
    checklist: ["Token bucket or sliding window", "Counter storage", "Distributed consistency"],
  },
  {
    id: "sd3",
    title: "Chat System",
    prompt: "Design a one-to-one and group chat system.",
    checklist: ["WebSockets", "Message persistence", "Ordering and unread state"],
  },
  {
    id: "sd4",
    title: "Feed System",
    prompt: "Design a social feed that stays fast at scale.",
    checklist: ["Push vs pull", "Ranking and caching", "Feed storage"],
  },
  {
    id: "sd5",
    title: "RAG Chatbot",
    prompt: "Design a RAG chatbot over company documents with citations and low hallucination.",
    checklist: ["Chunking and embeddings", "Vector search + rerank", "Prompt assembly and evals"],
  },
  {
    id: "sd6",
    title: "ML Inference API",
    prompt: "Design an ML inference service that handles retries, monitoring, and version rollout.",
    checklist: ["FastAPI serving path", "Batching and queueing", "Metrics, logs, rollback"],
  },
];
