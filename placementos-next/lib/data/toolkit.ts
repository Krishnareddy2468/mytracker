import type { ToolkitGroup, IronRule } from "./types";

export const TOOLKIT: ToolkitGroup[] = [
  { title: "Coding + OA", items: ["NeetCode 150", "Striver SDE Sheet", "LeetCode Python", "LeetCode SQL 50"] },
  { title: "Python + Backend", items: ["Python docs", "FastAPI docs", "Pydantic", "pytest", "Postman"] },
  { title: "Data + ML", items: ["NumPy", "Pandas", "scikit-learn", "Matplotlib/Seaborn", "Kaggle notebooks"] },
  { title: "Deep Learning", items: ["PyTorch", "Hugging Face Transformers", "Weights & Biases", "CUDA basics"] },
  { title: "GenAI Stack", items: ["OpenAI / HF APIs", "LangChain", "LlamaIndex", "Chroma/Pinecone/FAISS", "RAGAS/DeepEval"] },
  { title: "Deployment + Mocks", items: ["Docker", "Render/Railway/HF Spaces", "GitHub Actions basics", "Pramp", "Interviewing.io"] },
];

export const IRON_RULES: IronRule[] = [
  { id: "r1", icon: "PY", title: "Python only", text: "Do every problem in Python. Keep your edge clear." },
  { id: "r2", icon: "25", title: "25-minute struggle", text: "Hints only after 25 minutes of honest effort." },
  { id: "r3", icon: "3X", title: "Re-solve", text: "Solve again until the pattern feels automatic." },
  { id: "r4", icon: "JD", title: "Match real JDs", text: "Every project and resume bullet must map to internship job descriptions." },
  { id: "r5", icon: "EV", title: "Evaluate everything", text: "Every AI project needs metrics, examples, failure cases, and tradeoffs." },
  { id: "r6", icon: "SP", title: "Speak it out loud", text: "If you cannot explain it like an interview answer, revise it again." },
];
