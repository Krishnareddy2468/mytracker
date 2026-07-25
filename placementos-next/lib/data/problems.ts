import type { Level, Problem } from "./types";

const makeProblem = (
  id: string,
  name: string,
  tag: string,
  level: Level,
  lcNumber: number | null = null
): Problem => ({
  id,
  name,
  tag,
  level,
  lcNumber,
  sourceLabel: lcNumber ? `LC ${lcNumber}` : "Python Drill",
});

export const PROBLEMS: Record<string, Problem> = {
  py1: makeProblem("py1", "Swap two variables without temp", "python", "easy"),
  py2: makeProblem("py2", "Reverse a string without slicing", "python", "easy"),
  py3: makeProblem("py3", "Count vowels in a string", "python", "easy"),
  py4: makeProblem("py4", "List comprehension squares of evens", "python", "easy"),
  py5: makeProblem("py5", "Dictionary word frequency counter", "python", "easy"),
  py6: makeProblem("py6", "Sort tuples by second element", "python", "easy"),
  py7: makeProblem("py7", "Flatten a nested list", "python", "medium"),
  py8: makeProblem("py8", "Fibonacci using generator", "python", "medium"),
  py9: makeProblem("py9", "Class-based stack implementation", "python", "medium"),
  py10: makeProblem("py10", "Decorator timer function", "python", "medium"),
  py11: makeProblem("py11", "Lambda map filter pipeline", "python", "easy"),
  py12: makeProblem("py12", "Context manager file handler", "python", "medium"),

  a1: makeProblem("a1", "Two Sum", "array", "easy", 1),
  a2: makeProblem("a2", "Contains Duplicate", "array", "easy", 217),
  a3: makeProblem("a3", "Best Time to Buy and Sell Stock", "array", "easy", 121),
  a4: makeProblem("a4", "Product of Array Except Self", "array", "medium", 238),
  a5: makeProblem("a5", "Maximum Subarray", "array", "medium", 53),
  a6: makeProblem("a6", "Find Min in Rotated Sorted Array", "array", "medium", 153),
  a7: makeProblem("a7", "Search in Rotated Sorted Array", "array", "medium", 33),
  a8: makeProblem("a8", "3Sum", "array", "medium", 15),
  a9: makeProblem("a9", "Container With Most Water", "array", "medium", 11),

  s1: makeProblem("s1", "Valid Anagram", "string", "easy", 242),
  s2: makeProblem("s2", "Valid Palindrome", "string", "easy", 125),
  s3: makeProblem("s3", "Longest Substring Without Repeating Characters", "string", "medium", 3),
  s4: makeProblem("s4", "Longest Repeating Character Replacement", "string", "medium", 424),
  s5: makeProblem("s5", "Minimum Window Substring", "string", "hard", 76),
  s6: makeProblem("s6", "Group Anagrams", "string", "medium", 49),
  s7: makeProblem("s7", "Valid Parentheses", "stack", "easy", 20),

  l1: makeProblem("l1", "Reverse Linked List", "linked-list", "easy", 206),
  l2: makeProblem("l2", "Linked List Cycle", "linked-list", "easy", 141),
  l3: makeProblem("l3", "Merge Two Sorted Lists", "linked-list", "easy", 21),
  l4: makeProblem("l4", "Remove Nth Node From End", "linked-list", "medium", 19),
  l5: makeProblem("l5", "LRU Cache", "linked-list", "medium", 146),

  st1: makeProblem("st1", "Min Stack", "stack", "medium", 155),
  st2: makeProblem("st2", "Daily Temperatures", "stack", "medium", 739),
  st3: makeProblem("st3", "Largest Rectangle in Histogram", "stack", "hard", 84),
  st4: makeProblem("st4", "Binary Search", "binary-search", "easy", 704),

  t1: makeProblem("t1", "Invert Binary Tree", "tree", "easy", 226),
  t2: makeProblem("t2", "Maximum Depth of Binary Tree", "tree", "easy", 104),
  t3: makeProblem("t3", "Diameter of Binary Tree", "tree", "easy", 543),
  t4: makeProblem("t4", "Binary Tree Level Order Traversal", "tree", "medium", 102),
  t5: makeProblem("t5", "Validate Binary Search Tree", "tree", "medium", 98),
  t6: makeProblem("t6", "Lowest Common Ancestor of BST", "tree", "medium", 235),
  t7: makeProblem("t7", "Number of Islands", "graph", "medium", 200),
  t8: makeProblem("t8", "Clone Graph", "graph", "medium", 133),
  t9: makeProblem("t9", "Course Schedule", "graph", "medium", 207),

  dp1: makeProblem("dp1", "Climbing Stairs", "dp", "easy", 70),
  dp2: makeProblem("dp2", "House Robber", "dp", "medium", 198),
  dp3: makeProblem("dp3", "Coin Change", "dp", "medium", 322),
  dp4: makeProblem("dp4", "Word Break", "dp", "medium", 139),
  dp5: makeProblem("dp5", "Jump Game", "dp", "medium", 55),
  dp6: makeProblem("dp6", "Unique Paths", "dp", "medium", 62),
  dp7: makeProblem("dp7", "Longest Common Subsequence", "dp", "medium", 1143),
  dp8: makeProblem("dp8", "Edit Distance", "dp", "hard", 72),
  dp9: makeProblem("dp9", "Longest Increasing Subsequence", "dp", "medium", 300),
  dp10: makeProblem("dp10", "Maximum Product Subarray", "dp", "medium", 152),
  dp11: makeProblem("dp11", "Decode Ways", "dp", "medium", 91),
  dp12: makeProblem("dp12", "Partition Equal Subset Sum", "dp", "medium", 416),
  dp13: makeProblem("dp13", "House Robber II", "dp", "medium", 213),

  // Two pointers + sliding window
  a10: makeProblem("a10", "Two Sum II - Sorted Array", "two-pointers", "medium", 167),
  a11: makeProblem("a11", "Trapping Rain Water", "two-pointers", "hard", 42),
  sw1: makeProblem("sw1", "Permutation in String", "sliding-window", "medium", 567),
  sw2: makeProblem("sw2", "Minimum Size Subarray Sum", "sliding-window", "medium", 209),
  sw3: makeProblem("sw3", "Sliding Window Maximum", "sliding-window", "hard", 239),

  // Stack extra
  st5: makeProblem("st5", "Evaluate Reverse Polish Notation", "stack", "medium", 150),
  st6: makeProblem("st6", "Generate Parentheses", "stack", "medium", 22),
  st7: makeProblem("st7", "Car Fleet", "stack", "medium", 853),

  // Binary search extra
  bs1: makeProblem("bs1", "Search a 2D Matrix", "binary-search", "medium", 74),
  bs2: makeProblem("bs2", "Koko Eating Bananas", "binary-search", "medium", 875),
  bs3: makeProblem("bs3", "Median of Two Sorted Arrays", "binary-search", "hard", 4),

  // Heap / priority queue
  h1: makeProblem("h1", "Kth Largest Element in Array", "heap", "medium", 215),
  h2: makeProblem("h2", "Top K Frequent Elements", "heap", "medium", 347),
  h3: makeProblem("h3", "Find Median from Data Stream", "heap", "hard", 295),
  h4: makeProblem("h4", "Merge k Sorted Lists", "heap", "hard", 23),

  // Intervals
  iv1: makeProblem("iv1", "Merge Intervals", "intervals", "medium", 56),
  iv2: makeProblem("iv2", "Insert Interval", "intervals", "medium", 57),
  iv3: makeProblem("iv3", "Non-overlapping Intervals", "intervals", "medium", 435),
  iv4: makeProblem("iv4", "Meeting Rooms II", "intervals", "medium", 253),

  // Greedy
  g1: makeProblem("g1", "Jump Game II", "greedy", "medium", 45),
  g2: makeProblem("g2", "Gas Station", "greedy", "medium", 134),
  g3: makeProblem("g3", "Hand of Straights", "greedy", "medium", 846),

  // Backtracking
  bt1: makeProblem("bt1", "Subsets", "backtracking", "medium", 78),
  bt2: makeProblem("bt2", "Combination Sum", "backtracking", "medium", 39),
  bt3: makeProblem("bt3", "Permutations", "backtracking", "medium", 46),
  bt4: makeProblem("bt4", "Word Search", "backtracking", "medium", 79),
  bt5: makeProblem("bt5", "N-Queens", "backtracking", "hard", 51),

  // Bit manipulation
  bit1: makeProblem("bit1", "Single Number", "bit", "easy", 136),
  bit2: makeProblem("bit2", "Number of 1 Bits", "bit", "easy", 191),
  bit3: makeProblem("bit3", "Counting Bits", "bit", "easy", 338),
  bit4: makeProblem("bit4", "Missing Number", "bit", "easy", 268),

  // Matrix
  mx1: makeProblem("mx1", "Rotate Image", "matrix", "medium", 48),
  mx2: makeProblem("mx2", "Spiral Matrix", "matrix", "medium", 54),
  mx3: makeProblem("mx3", "Set Matrix Zeroes", "matrix", "medium", 73),

  // Trie
  tr1: makeProblem("tr1", "Implement Trie (Prefix Tree)", "trie", "medium", 208),
  tr2: makeProblem("tr2", "Word Search II", "trie", "hard", 212),

  // Trees extra
  t10: makeProblem("t10", "Kth Smallest Element in a BST", "tree", "medium", 230),
  t11: makeProblem("t11", "Construct Tree from Preorder & Inorder", "tree", "medium", 105),
  t12: makeProblem("t12", "Binary Tree Maximum Path Sum", "tree", "hard", 124),
  t13: makeProblem("t13", "Serialize and Deserialize Binary Tree", "tree", "hard", 297),

  // Graphs extra
  gr1: makeProblem("gr1", "Pacific Atlantic Water Flow", "graph", "medium", 417),
  gr2: makeProblem("gr2", "Rotting Oranges", "graph", "medium", 994),
  gr3: makeProblem("gr3", "Word Ladder", "graph", "hard", 127),

  // Python drills from interview docs
  py13: makeProblem("py13", "Memoize recursion with lru_cache", "python", "medium"),
  py14: makeProblem("py14", "Generator vs iterator countdown", "python", "medium"),
  py15: makeProblem("py15", "Decorator that takes arguments (@repeat)", "python", "medium"),
  py16: makeProblem("py16", "Logger decorator with *args/**kwargs", "python", "medium"),
  py17: makeProblem("py17", "is vs == identity check", "python", "easy"),
  py18: makeProblem("py18", "Remove duplicates keeping order", "python", "easy"),
  py19: makeProblem("py19", "Shallow copy vs deep copy", "python", "medium"),
  py20: makeProblem("py20", "Custom exception + logging", "python", "medium"),
  py21: makeProblem("py21", "Find users logging in >1/day (defaultdict)", "python", "medium"),
  py22: makeProblem("py22", "Clean messy user records", "python", "medium"),
  py23: makeProblem("py23", "Extract ERROR lines from a log file", "python", "easy"),
  py24: makeProblem("py24", "frozenset as a dictionary key", "python", "easy"),
  py25: makeProblem("py25", "Zip two lists into a dict", "python", "easy"),
  py26: makeProblem("py26", "enumerate index + value", "python", "easy"),

  // Service-round style (TCS/Infosys/Wipro/Capgemini-style coding rounds)
  svc1: makeProblem("svc1", "Check Armstrong Number", "service-round", "easy"),
  svc2: makeProblem("svc2", "Check Disarium Number", "service-round", "easy"),
  svc3: makeProblem("svc3", "Check Harshad Number", "service-round", "easy"),
  svc4: makeProblem("svc4", "Check Pronic Number", "service-round", "easy"),
  svc5: makeProblem("svc5", "LCM of Two Numbers", "service-round", "easy"),
  svc6: makeProblem("svc6", "HCF (GCD) of Two Numbers", "service-round", "easy"),
  svc7: makeProblem("svc7", "Decimal to Binary/Octal/Hex", "service-round", "easy"),
  svc8: makeProblem("svc8", "Matrix Transpose", "service-round", "medium"),
  svc9: makeProblem("svc9", "Matrix Multiplication", "service-round", "medium"),
  svc10: makeProblem("svc10", "Hamming Distance Between Strings", "service-round", "easy"),
  svc11: makeProblem("svc11", "Compound Interest Calculator", "service-round", "easy"),

  // FastAPI live-coding practice (priority-1 topic alongside Python/SQL/DSA/APIs)
  fa1: makeProblem("fa1", "Build a CRUD API for a resource (in-memory)", "fastapi", "easy"),
  fa2: makeProblem("fa2", "Pydantic models for request/response validation", "fastapi", "easy"),
  fa3: makeProblem("fa3", "Path + query parameters with type validation", "fastapi", "easy"),
  fa4: makeProblem("fa4", "Dependency injection for a shared DB session", "fastapi", "medium"),
  fa5: makeProblem("fa5", "JWT-based authentication middleware", "fastapi", "medium"),
  fa6: makeProblem("fa6", "Role-based route protection via dependency", "fastapi", "medium"),
  fa7: makeProblem("fa7", "Pagination + filtering on a list endpoint", "fastapi", "medium"),
  fa8: makeProblem("fa8", "Async database calls with SQLAlchemy async session", "fastapi", "medium"),
  fa9: makeProblem("fa9", "File upload endpoint with UploadFile", "fastapi", "medium"),
  fa10: makeProblem("fa10", "Background task after request (e.g. send email)", "fastapi", "medium"),
  fa11: makeProblem("fa11", "Custom exception handlers + consistent error schema", "fastapi", "medium"),
  fa12: makeProblem("fa12", "Rate limiting middleware for an endpoint", "fastapi", "hard"),
  fa13: makeProblem("fa13", "pytest + TestClient tests for an endpoint", "fastapi", "medium"),
  fa14: makeProblem("fa14", "CORS configuration for a frontend origin", "fastapi", "easy"),
  fa15: makeProblem("fa15", "Dockerize a FastAPI app with Uvicorn", "fastapi", "medium"),
};

export const dsaTracks = {
  foundation: ["a1", "a2", "a3", "a4", "a5", "s1", "s2", "s3", "a8", "a9", "a11", "sw1", "sw2"],
  stackSearch: ["s7", "st1", "st2", "st5", "st6", "st7", "st4", "bs1", "bs2", "a6", "a7"],
  linkedHeap: ["l1", "l2", "l3", "l4", "l5", "h1", "h2", "h4", "h3"],
  trees: ["t1", "t2", "t3", "t4", "t5", "t6", "t10", "t11", "tr1"],
  graphs: ["t7", "t8", "t9", "gr1", "gr2", "gr3", "bt4"],
  backtracking: ["bt1", "bt2", "bt3", "bt5", "iv1", "iv2", "iv4"],
  dp: ["dp1", "dp2", "dp3", "dp4", "dp5", "dp7", "dp9", "dp10", "dp11", "dp12", "dp13", "g1", "bit1", "bit3"],
  mixed: ["s5", "a10", "h3", "t12", "t13", "dp8", "bs3", "iv3", "mx1", "mx2", "tr2", "gr3", "bit4"],
} as const;

const pythonDrillIds = [
  "py1", "py2", "py3", "py4", "py5", "py6", "py7", "py8", "py9", "py10", "py11", "py12",
  "py13", "py14", "py15", "py16", "py17", "py18", "py19", "py20", "py21", "py22", "py23", "py24", "py25", "py26",
];
const serviceRoundIds = ["svc1", "svc2", "svc3", "svc4", "svc5", "svc6", "svc7", "svc8", "svc9", "svc10", "svc11"];
const fastapiDrillIds = ["fa1", "fa2", "fa3", "fa4", "fa5", "fa6", "fa7", "fa8", "fa9", "fa10", "fa11", "fa12", "fa13", "fa14", "fa15"];

// Round-robin interleave so FastAPI (priority-1, same tier as Python/SQL/DSA)
// starts appearing from day 1 instead of only after the other lists run out.
function roundRobin(...lists: string[][]): string[] {
  const maxLen = Math.max(...lists.map((list) => list.length));
  const result: string[] = [];
  for (let i = 0; i < maxLen; i += 1) {
    for (const list of lists) {
      if (list[i]) result.push(list[i]);
    }
  }
  return result;
}

export const pythonRotation: string[] = roundRobin(pythonDrillIds, fastapiDrillIds, serviceRoundIds);
