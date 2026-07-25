import type { AiSkill, InterviewRound, CompanyPlaybookTrack } from "./types";

export const AI_ENGINEER_SKILLS: AiSkill[] = [
  {
    id: "ai_python",
    title: "1. Python, Git & Backend Basics",
    description: "Python OOP, typing, virtual environments, Git/GitHub, REST APIs, FastAPI, auth basics, environment variables, logging, and clean project structure.",
    youtube: "https://www.youtube.com/watch?v=r-uOLxNrNk8",
  },
  {
    id: "ai_math",
    title: "2. Math & Stats Prerequisites",
    description: "Linear Algebra (Matrices, Dot Products, Eigenvectors), Calculus (Derivatives, Gradients, Partial derivatives), and Probability (Distributions, Bayes Theorem).",
    youtube: "https://www.youtube.com/watch?v=khKU-p_gCqg",
  },
  {
    id: "ai_data",
    title: "3. Data Stack: NumPy, Pandas, SQL & EDA",
    description: "Vectorized NumPy, Pandas joins/grouping, missing values, encoding, scaling, Matplotlib/Seaborn, SQL joins, windows, CTEs, and clean data storytelling.",
    youtube: "https://www.youtube.com/watch?v=a9UrKTVEeZA",
  },
  {
    id: "ai_ml_1",
    title: "4. Supervised Machine Learning",
    description: "Understand Linear Regression (predicting values) and Logistic Regression/SVMs (classification). Learn how cost functions and Gradient Descent optimize weights.",
    youtube: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
  },
  {
    id: "ai_ml_2",
    title: "5. Trees, Ensembles, Unsupervised ML & Feature Work",
    description: "Decision Trees, Random Forests, XGBoost/LightGBM, K-Means, PCA, feature engineering, leakage prevention, validation strategy, and model interpretation.",
    youtube: "https://www.youtube.com/watch?v=O2L2Uv9pdDA",
  },
  {
    id: "ai_dl_1",
    title: "6. PyTorch & Deep Learning Foundations",
    description: "Tensors, autograd, datasets, dataloaders, training loops, MLPs, backpropagation, ReLU/Softmax, loss functions, Adam, regularization, and GPU basics.",
    youtube: "https://www.youtube.com/watch?v=aircAruvnKk",
  },
  {
    id: "ai_cv",
    title: "7. Computer Vision: CNNs",
    description: "Convolutional layers, pooling, stride, padding, and advanced architectures like ResNet (residual connections) for image classification and object detection.",
    youtube: "https://www.youtube.com/watch?v=YRhxdVk_sIs",
  },
  {
    id: "ai_nlp_1",
    title: "8. Sequence Models: RNNs & LSTMs",
    description: "Handling sequential data (text, time-series) using Recurrent Neural Networks, LSTMs, GRUs, and understanding the vanishing gradient problem in pure RNNs.",
    youtube: "https://www.youtube.com/watch?v=YCzL96nL7j0",
  },
  {
    id: "ai_transformer",
    title: "9. Transformers & Self-Attention",
    description: 'The core architecture behind all modern LLMs. Understand the "Attention Is All You Need" paper, Query-Key-Value matrices, Positional Encodings, and Encoder-Decoder architectures (BERT vs GPT).',
    youtube: "https://www.youtube.com/watch?v=SZorAJ4I-sA",
  },
  {
    id: "ai_prompt",
    title: "10. Prompting, Tool Calling & Structured Outputs",
    description: "System prompts, few-shot examples, JSON/Pydantic outputs, function calling, guardrails, prompt evaluation, latency/cost tradeoffs, and failure-case testing.",
    youtube: "https://www.youtube.com/watch?v=dOxUroR57xs",
  },
  {
    id: "ai_rag",
    title: "11. RAG (Retrieval-Augmented Generation)",
    description: "Build RAG pipelines with chunking, embeddings, vector databases, metadata filters, reranking, prompt assembly, citations, cache, evaluation, and monitoring.",
    youtube: "https://www.youtube.com/watch?v=T-D1OfcDW1M",
  },
  {
    id: "ai_langchain",
    title: "12. LangChain, LlamaIndex & AI Agents",
    description: "Orchestrate workflows with LangChain/LlamaIndex, build agent tools, memory, retrieval, ReAct-style loops, safety limits, and deterministic fallback paths.",
    youtube: "https://www.youtube.com/watch?v=aywZrzNaKjs",
  },
  {
    id: "ai_lora",
    title: "13. Fine-tuning & LoRA",
    description: "Training foundational models on custom tasks (Instruct-tuning) without massive compute. Understand Parameter-Efficient Fine-Tuning (PEFT) techniques like LoRA and Quantization (QLoRA).",
    youtube: "https://www.youtube.com/watch?v=eC6Hd1hFvos",
  },
  {
    id: "ai_mlops",
    title: "14. MLOps & LLM Deployment",
    description: "FastAPI serving, Docker, CI basics, model registry ideas, batch/online inference, Hugging Face Spaces, vLLM/Ollama, monitoring, rollback, and GPU memory basics.",
    youtube: "https://www.youtube.com/watch?v=_S0N4wAd580",
  },
];

export const INTERVIEW_ROUNDS: InterviewRound[] = [
  {
    title: "1. Resume Shortlist",
    focus: "ATS clarity, GitHub proof, project metrics",
    checklist: ["1-page resume", "AI keywords matched to JD", "Pinned GitHub repos", "Demo links and README screenshots"],
  },
  {
    title: "2. Online Assessment",
    focus: "DSA, Python, SQL, aptitude",
    checklist: ["Arrays/strings/hashmaps", "Binary search and stacks", "SQL joins/windows", "Timed 60-90 minute sets"],
  },
  {
    title: "3. Python / Data Coding",
    focus: "Clean code under time pressure",
    checklist: ["Pandas transformation task", "API or file parsing task", "Edge cases and tests", "Explain complexity"],
  },
  {
    title: "4. ML Theory",
    focus: "Classical ML, metrics, validation",
    checklist: ["Bias-variance", "Overfitting control", "Metric choice", "Leakage and cross-validation"],
  },
  {
    title: "5. Deep Learning / LLM Theory",
    focus: "PyTorch, transformers, GenAI basics",
    checklist: ["Backprop and optimizers", "CNN/RNN/Transformer basics", "Attention and embeddings", "Fine-tuning vs RAG"],
  },
  {
    title: "6. Project Deep Dive",
    focus: "Architecture, decisions, tradeoffs",
    checklist: ["Problem statement", "Data/model choices", "Failure cases", "Latency, cost, evals, deployment"],
  },
  {
    title: "7. AI System Design",
    focus: "RAG apps and scalable APIs",
    checklist: ["Chunking/retrieval/reranking", "Caching and rate limits", "Observability", "Privacy and safety"],
  },
  {
    title: "8. HR / Managerial",
    focus: "Communication, ownership, learning speed",
    checklist: ["Tell me about yourself", "Why AI engineering", "STAR stories", "Internship availability and follow-up"],
  },
];

export const COMPANY_PLAYBOOK: CompanyPlaybookTrack[] = [
  {
    title: "Product-Based Companies",
    focus: "Structured rounds and strong fundamentals",
    proof: "Clean LeetCode history, SQL speed, CS basics, project depth, and clear tradeoffs.",
    checklist: [
      "OA: 2 DSA + 1 SQL in 75-90 minutes",
      "Technical: Python, DSA, SQL, OS/DBMS/CN basics",
      "AI round: ML metrics, validation, transformers, RAG vs fine-tuning",
      "Design round: API, cache, database, rate limit, RAG architecture",
    ],
  },
  {
    title: "AI Startups",
    focus: "Can you build, debug, and ship fast?",
    proof: "Live deployed AI app, clean repo, eval examples, latency/cost notes, and practical API skills.",
    checklist: [
      "Take-home: build a feature or notebook in 24-72 hours",
      "Pairing: FastAPI endpoint, Pandas task, prompt/RAG debugging",
      "Project review: explain failures, data choices, evals, and deployment",
      "Founder/manager round: ownership, speed, curiosity, product sense",
    ],
  },
  {
    title: "Application Proof Pack",
    focus: "Signals that make recruiters say yes",
    proof: "Resume, GitHub, LinkedIn, demos, and interview stories must tell the same AI-engineer story.",
    checklist: [
      "2 pinned repos: RAG app + ML pipeline or agent app",
      "Each repo has README, architecture, setup, screenshots, eval table",
      "Resume bullets include model, stack, metric, latency, or user impact",
      "Prepare 6 STAR stories: debugging, learning, conflict, ownership, failure, speed",
    ],
  },
];
