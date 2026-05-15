import { useState, useEffect } from "react";

const patterns = [
  {
    id: "arrays-hashing",
    name: "Arrays & Hashing",
    icon: "⬛",
    color: "#FF6B35",
    accent: "#FF8C5A",
    count: 10,
    description: "Foundation of all DSA — master O(1) lookups, frequency maps, prefix sums.",
    questions: [
      { id: 1, title: "Two Sum", lc: 1, difficulty: "Easy", companies: ["Google", "Amazon", "Meta"], pattern: "HashMap lookup", mustDo: true },
      { id: 2, title: "Contains Duplicate", lc: 217, difficulty: "Easy", companies: ["Apple", "Netflix"], pattern: "HashSet", mustDo: false },
      { id: 3, title: "Top K Frequent Elements", lc: 347, difficulty: "Medium", companies: ["Amazon", "Google"], pattern: "Bucket Sort / Heap", mustDo: true },
      { id: 4, title: "Product of Array Except Self", lc: 238, difficulty: "Medium", companies: ["Amazon", "Microsoft", "Google"], pattern: "Prefix & Suffix product", mustDo: true },
      { id: 5, title: "Group Anagrams", lc: 49, difficulty: "Medium", companies: ["Amazon", "Uber"], pattern: "Sorted Key HashMap", mustDo: true },
      { id: 6, title: "Longest Consecutive Sequence", lc: 128, difficulty: "Medium", companies: ["Google", "Meta"], pattern: "HashSet O(n)", mustDo: true },
      { id: 7, title: "Subarray Sum Equals K", lc: 560, difficulty: "Medium", companies: ["Facebook", "Amazon"], pattern: "Prefix Sum + HashMap", mustDo: true },
      { id: 8, title: "Valid Anagram", lc: 242, difficulty: "Easy", companies: ["Apple", "Microsoft"], pattern: "Frequency Count", mustDo: false },
      { id: 9, title: "Sort Colors", lc: 75, difficulty: "Medium", companies: ["Microsoft", "Amazon"], pattern: "Dutch National Flag", mustDo: true },
      { id: 10, title: "Majority Element", lc: 169, difficulty: "Easy", companies: ["Amazon", "Google"], pattern: "Boyer-Moore Voting", mustDo: false },
    ]
  },
  {
    id: "two-pointers",
    name: "Two Pointers",
    icon: "↔",
    color: "#4ECDC4",
    accent: "#6EE7DF",
    count: 8,
    description: "Reduce O(n²) brute force to O(n). Key for sorted arrays & string problems.",
    questions: [
      { id: 11, title: "3Sum", lc: 15, difficulty: "Medium", companies: ["Amazon", "Google", "Apple"], pattern: "Sort + Two Pointer", mustDo: true },
      { id: 12, title: "Container With Most Water", lc: 11, difficulty: "Medium", companies: ["Amazon", "Google"], pattern: "Max area shrinking window", mustDo: true },
      { id: 13, title: "Trapping Rain Water", lc: 42, difficulty: "Hard", companies: ["Google", "Amazon", "Microsoft"], pattern: "Left/Right max arrays", mustDo: true },
      { id: 14, title: "Valid Palindrome", lc: 125, difficulty: "Easy", companies: ["Meta", "Apple"], pattern: "Inward pointers", mustDo: false },
      { id: 15, title: "Two Sum II - Sorted Array", lc: 167, difficulty: "Medium", companies: ["Amazon"], pattern: "Converging pointers", mustDo: false },
      { id: 16, title: "Remove Duplicates from Sorted Array", lc: 26, difficulty: "Easy", companies: ["Google", "Microsoft"], pattern: "Slow-fast pointer", mustDo: false },
      { id: 17, title: "4Sum", lc: 18, difficulty: "Medium", companies: ["Amazon", "Apple"], pattern: "Sort + nested two pointer", mustDo: true },
      { id: 18, title: "Minimum Size Subarray Sum", lc: 209, difficulty: "Medium", companies: ["Microsoft", "Amazon"], pattern: "Sliding two pointers", mustDo: true },
    ]
  },
  {
    id: "sliding-window",
    name: "Sliding Window",
    icon: "▭",
    color: "#A855F7",
    accent: "#C084FC",
    count: 8,
    description: "Contiguous subarray/substring problems. Fixed or variable window with a running constraint.",
    questions: [
      { id: 19, title: "Longest Substring Without Repeating Characters", lc: 3, difficulty: "Medium", companies: ["Amazon", "Microsoft", "Adobe"], pattern: "Variable window + HashSet", mustDo: true },
      { id: 20, title: "Longest Repeating Character Replacement", lc: 424, difficulty: "Medium", companies: ["Google", "Microsoft"], pattern: "Window + max freq char", mustDo: true },
      { id: 21, title: "Minimum Window Substring", lc: 76, difficulty: "Hard", companies: ["Facebook", "Amazon", "Uber"], pattern: "Variable window + frequency map", mustDo: true },
      { id: 22, title: "Sliding Window Maximum", lc: 239, difficulty: "Hard", companies: ["Amazon", "Google"], pattern: "Monotonic Deque", mustDo: true },
      { id: 23, title: "Permutation in String", lc: 567, difficulty: "Medium", companies: ["Microsoft", "Amazon"], pattern: "Fixed window frequency match", mustDo: true },
      { id: 24, title: "Find All Anagrams in String", lc: 438, difficulty: "Medium", companies: ["Amazon", "Facebook"], pattern: "Fixed window + map compare", mustDo: false },
      { id: 25, title: "Fruit Into Baskets", lc: 904, difficulty: "Medium", companies: ["Google"], pattern: "At most K distinct", mustDo: false },
      { id: 26, title: "Longest Subarray of 1s After Deleting One Element", lc: 1493, difficulty: "Medium", companies: ["Google"], pattern: "At most 1 zero window", mustDo: false },
    ]
  },
  {
    id: "binary-search",
    name: "Binary Search",
    icon: "⟨⟩",
    color: "#F59E0B",
    accent: "#FCD34D",
    count: 8,
    description: "Search on sorted data or monotonic answer space. Always ask: can I binary search on the answer?",
    questions: [
      { id: 27, title: "Binary Search", lc: 704, difficulty: "Easy", companies: ["Amazon", "Google"], pattern: "Classic template", mustDo: false },
      { id: 28, title: "Search in Rotated Sorted Array", lc: 33, difficulty: "Medium", companies: ["Amazon", "Microsoft", "Google"], pattern: "Modified BS with pivot", mustDo: true },
      { id: 29, title: "Find Minimum in Rotated Sorted Array", lc: 153, difficulty: "Medium", companies: ["Amazon", "Microsoft"], pattern: "BS on rotation point", mustDo: true },
      { id: 30, title: "Koko Eating Bananas", lc: 875, difficulty: "Medium", companies: ["Google", "Amazon"], pattern: "BS on answer space", mustDo: true },
      { id: 31, title: "Median of Two Sorted Arrays", lc: 4, difficulty: "Hard", companies: ["Google", "Amazon", "Adobe"], pattern: "Partition-based BS", mustDo: true },
      { id: 32, title: "Time Based Key-Value Store", lc: 981, difficulty: "Medium", companies: ["Google", "Amazon"], pattern: "BS on timestamps", mustDo: true },
      { id: 33, title: "Capacity To Ship Packages Within D Days", lc: 1011, difficulty: "Medium", companies: ["Amazon"], pattern: "BS on feasibility", mustDo: true },
      { id: 34, title: "Find Peak Element", lc: 162, difficulty: "Medium", companies: ["Google", "Microsoft"], pattern: "BS on local property", mustDo: false },
    ]
  },
  {
    id: "stack-queue",
    name: "Stack & Queue",
    icon: "≡",
    color: "#EC4899",
    accent: "#F472B6",
    count: 8,
    description: "LIFO/FIFO structures powering monotonic stacks, expression evaluation, and BFS foundations.",
    questions: [
      { id: 35, title: "Valid Parentheses", lc: 20, difficulty: "Easy", companies: ["Google", "Amazon", "Microsoft"], pattern: "Stack matching", mustDo: true },
      { id: 36, title: "Min Stack", lc: 155, difficulty: "Medium", companies: ["Amazon", "Adobe"], pattern: "Auxiliary min stack", mustDo: true },
      { id: 37, title: "Daily Temperatures", lc: 739, difficulty: "Medium", companies: ["Amazon", "Google"], pattern: "Monotonic decreasing stack", mustDo: true },
      { id: 38, title: "Largest Rectangle in Histogram", lc: 84, difficulty: "Hard", companies: ["Amazon", "Google", "Microsoft"], pattern: "Monotonic stack boundaries", mustDo: true },
      { id: 39, title: "Car Fleet", lc: 853, difficulty: "Medium", companies: ["Google"], pattern: "Stack simulation", mustDo: false },
      { id: 40, title: "Evaluate Reverse Polish Notation", lc: 150, difficulty: "Medium", companies: ["Amazon", "LinkedIn"], pattern: "Operand stack", mustDo: false },
      { id: 41, title: "Next Greater Element I", lc: 496, difficulty: "Easy", companies: ["Amazon"], pattern: "Monotonic stack + map", mustDo: false },
      { id: 42, title: "LRU Cache", lc: 146, difficulty: "Medium", companies: ["Amazon", "Google", "Microsoft", "Meta"], pattern: "HashMap + Doubly LinkedList", mustDo: true },
    ]
  },
  {
    id: "linked-list",
    name: "Linked Lists",
    icon: "○→○",
    color: "#10B981",
    accent: "#34D399",
    count: 8,
    description: "Pointer manipulation mastery. Fast/slow pointers, reversal, and merge patterns.",
    questions: [
      { id: 43, title: "Reverse Linked List", lc: 206, difficulty: "Easy", companies: ["Amazon", "Microsoft", "Apple"], pattern: "Iterative 3-pointer reversal", mustDo: true },
      { id: 44, title: "Merge Two Sorted Lists", lc: 21, difficulty: "Easy", companies: ["Amazon", "Google"], pattern: "Merge with dummy head", mustDo: true },
      { id: 45, title: "Linked List Cycle II", lc: 142, difficulty: "Medium", companies: ["Amazon", "Microsoft"], pattern: "Floyd's cycle detection", mustDo: true },
      { id: 46, title: "Merge K Sorted Lists", lc: 23, difficulty: "Hard", companies: ["Amazon", "Google", "Microsoft"], pattern: "Min Heap / Divide & Conquer", mustDo: true },
      { id: 47, title: "Remove Nth Node From End", lc: 19, difficulty: "Medium", companies: ["Amazon", "Microsoft"], pattern: "Two-pass or fast-slow", mustDo: true },
      { id: 48, title: "Reorder List", lc: 143, difficulty: "Medium", companies: ["Amazon"], pattern: "Find mid + reverse + merge", mustDo: true },
      { id: 49, title: "Copy List with Random Pointer", lc: 138, difficulty: "Medium", companies: ["Amazon", "Microsoft", "Adobe"], pattern: "HashMap or interleave trick", mustDo: true },
      { id: 50, title: "Add Two Numbers", lc: 2, difficulty: "Medium", companies: ["Amazon", "Microsoft"], pattern: "Carry propagation", mustDo: false },
    ]
  },
  {
    id: "trees",
    name: "Trees & BST",
    icon: "⑂",
    color: "#6366F1",
    accent: "#818CF8",
    count: 10,
    description: "DFS/BFS on trees. Understand inorder/preorder/postorder and their BST implications.",
    questions: [
      { id: 51, title: "Invert Binary Tree", lc: 226, difficulty: "Easy", companies: ["Google", "Apple"], pattern: "DFS swap", mustDo: false },
      { id: 52, title: "Maximum Depth of Binary Tree", lc: 104, difficulty: "Easy", companies: ["Amazon", "LinkedIn"], pattern: "Recursive height", mustDo: false },
      { id: 53, title: "Lowest Common Ancestor of BST", lc: 235, difficulty: "Medium", companies: ["Amazon", "Facebook"], pattern: "BST property navigation", mustDo: true },
      { id: 54, title: "Binary Tree Level Order Traversal", lc: 102, difficulty: "Medium", companies: ["Amazon", "Microsoft", "Google"], pattern: "BFS with queue", mustDo: true },
      { id: 55, title: "Validate Binary Search Tree", lc: 98, difficulty: "Medium", companies: ["Amazon", "Google", "Microsoft"], pattern: "Inorder or range check", mustDo: true },
      { id: 56, title: "Construct Binary Tree from Preorder and Inorder", lc: 105, difficulty: "Medium", companies: ["Amazon", "Google", "Microsoft"], pattern: "Recursive split", mustDo: true },
      { id: 57, title: "Binary Tree Maximum Path Sum", lc: 124, difficulty: "Hard", companies: ["Google", "Amazon", "Microsoft"], pattern: "Post-order DFS with global max", mustDo: true },
      { id: 58, title: "Serialize and Deserialize Binary Tree", lc: 297, difficulty: "Hard", companies: ["Google", "Amazon", "LinkedIn"], pattern: "BFS/preorder encoding", mustDo: true },
      { id: 59, title: "Kth Smallest Element in BST", lc: 230, difficulty: "Medium", companies: ["Google", "Amazon"], pattern: "Inorder traversal", mustDo: true },
      { id: 60, title: "Diameter of Binary Tree", lc: 543, difficulty: "Easy", companies: ["Facebook", "Amazon"], pattern: "Post-order left+right depth", mustDo: true },
    ]
  },
  {
    id: "graphs",
    name: "Graphs & BFS/DFS",
    icon: "◎",
    color: "#F97316",
    accent: "#FB923C",
    count: 10,
    description: "Graph traversal, connected components, topological sort, and shortest paths.",
    questions: [
      { id: 61, title: "Number of Islands", lc: 200, difficulty: "Medium", companies: ["Amazon", "Google", "Microsoft"], pattern: "DFS/BFS flood fill", mustDo: true },
      { id: 62, title: "Clone Graph", lc: 133, difficulty: "Medium", companies: ["Amazon", "Microsoft"], pattern: "BFS + visited HashMap", mustDo: true },
      { id: 63, title: "Course Schedule", lc: 207, difficulty: "Medium", companies: ["Amazon", "Google", "Microsoft"], pattern: "Topological sort / cycle detect", mustDo: true },
      { id: 64, title: "Course Schedule II", lc: 210, difficulty: "Medium", companies: ["Amazon", "Google"], pattern: "Kahn's algorithm / DFS topo", mustDo: true },
      { id: 65, title: "Word Ladder", lc: 127, difficulty: "Hard", companies: ["Amazon", "Google", "LinkedIn"], pattern: "BFS on word graph", mustDo: true },
      { id: 66, title: "Pacific Atlantic Water Flow", lc: 417, difficulty: "Medium", companies: ["Google", "Amazon"], pattern: "Multi-source BFS/DFS", mustDo: true },
      { id: 67, title: "Rotting Oranges", lc: 994, difficulty: "Medium", companies: ["Amazon", "Uber"], pattern: "Multi-source BFS", mustDo: true },
      { id: 68, title: "Number of Connected Components in Undirected Graph", lc: 323, difficulty: "Medium", companies: ["LinkedIn", "Google"], pattern: "Union Find / DFS", mustDo: true },
      { id: 69, title: "Graph Valid Tree", lc: 261, difficulty: "Medium", companies: ["Google", "LinkedIn"], pattern: "Union Find cycle detection", mustDo: true },
      { id: 70, title: "Alien Dictionary", lc: 269, difficulty: "Hard", companies: ["Google", "Airbnb", "Amazon"], pattern: "Topological sort from constraints", mustDo: true },
    ]
  },
  {
    id: "dynamic-programming",
    name: "Dynamic Programming",
    icon: "⊞",
    color: "#EF4444",
    accent: "#F87171",
    count: 12,
    description: "Optimal substructure + overlapping subproblems. Master 1D → 2D → interval → knapsack patterns.",
    questions: [
      { id: 71, title: "Climbing Stairs", lc: 70, difficulty: "Easy", companies: ["Amazon", "Google"], pattern: "Fibonacci DP", mustDo: false },
      { id: 72, title: "House Robber", lc: 198, difficulty: "Medium", companies: ["Amazon", "Airbnb"], pattern: "1D DP skip/take", mustDo: true },
      { id: 73, title: "House Robber II", lc: 213, difficulty: "Medium", companies: ["Amazon"], pattern: "Linear DP on circular", mustDo: true },
      { id: 74, title: "Longest Palindromic Substring", lc: 5, difficulty: "Medium", companies: ["Amazon", "Microsoft", "Google"], pattern: "Expand around center / 2D DP", mustDo: true },
      { id: 75, title: "Coin Change", lc: 322, difficulty: "Medium", companies: ["Google", "Amazon", "Apple"], pattern: "Unbounded knapsack", mustDo: true },
      { id: 76, title: "Longest Common Subsequence", lc: 1143, difficulty: "Medium", companies: ["Amazon", "Google", "Microsoft"], pattern: "2D DP grid", mustDo: true },
      { id: 77, title: "Word Break", lc: 139, difficulty: "Medium", companies: ["Google", "Amazon", "Bloomberg"], pattern: "DP + HashSet", mustDo: true },
      { id: 78, title: "Partition Equal Subset Sum", lc: 416, difficulty: "Medium", companies: ["Amazon", "Airbnb"], pattern: "0/1 Knapsack", mustDo: true },
      { id: 79, title: "Edit Distance", lc: 72, difficulty: "Hard", companies: ["Google", "Amazon", "Microsoft"], pattern: "2D DP alignment", mustDo: true },
      { id: 80, title: "Burst Balloons", lc: 312, difficulty: "Hard", companies: ["Google"], pattern: "Interval DP", mustDo: true },
      { id: 81, title: "Regular Expression Matching", lc: 10, difficulty: "Hard", companies: ["Google", "Facebook"], pattern: "2D DP with wildcards", mustDo: true },
      { id: 82, title: "Unique Paths", lc: 62, difficulty: "Medium", companies: ["Amazon", "Google", "Microsoft"], pattern: "2D grid DP", mustDo: false },
    ]
  },
  {
    id: "backtracking",
    name: "Backtracking",
    icon: "↩",
    color: "#14B8A6",
    accent: "#2DD4BF",
    count: 8,
    description: "Explore all valid paths with pruning. Understand the choose → explore → unchoose template.",
    questions: [
      { id: 83, title: "Subsets", lc: 78, difficulty: "Medium", companies: ["Amazon", "Facebook"], pattern: "Include/exclude decision tree", mustDo: true },
      { id: 84, title: "Subsets II (with duplicates)", lc: 90, difficulty: "Medium", companies: ["Amazon"], pattern: "Sort + skip duplicate branch", mustDo: true },
      { id: 85, title: "Permutations", lc: 46, difficulty: "Medium", companies: ["Microsoft", "Amazon", "LinkedIn"], pattern: "Swap-backtrack / visited array", mustDo: true },
      { id: 86, title: "Combination Sum", lc: 39, difficulty: "Medium", companies: ["Amazon", "Snapchat"], pattern: "Unlimited pick with start index", mustDo: true },
      { id: 87, title: "N-Queens", lc: 51, difficulty: "Hard", companies: ["Google", "Microsoft"], pattern: "Column + diagonal pruning", mustDo: true },
      { id: 88, title: "Sudoku Solver", lc: 37, difficulty: "Hard", companies: ["Amazon", "Uber"], pattern: "Constraint propagation backtrack", mustDo: true },
      { id: 89, title: "Palindrome Partitioning", lc: 131, difficulty: "Medium", companies: ["Amazon", "Apple"], pattern: "Backtrack + palindrome check", mustDo: true },
      { id: 90, title: "Word Search", lc: 79, difficulty: "Medium", companies: ["Amazon", "Microsoft", "Google"], pattern: "DFS backtrack on grid", mustDo: true },
    ]
  },
  {
    id: "heap-priority",
    name: "Heap & Priority Queue",
    icon: "△",
    color: "#8B5CF6",
    accent: "#A78BFA",
    count: 6,
    description: "Top-K problems, scheduling, and streaming data. Know when to use min vs max heap.",
    questions: [
      { id: 91, title: "Find Median from Data Stream", lc: 295, difficulty: "Hard", companies: ["Amazon", "Google", "Microsoft"], pattern: "Two heaps (max + min)", mustDo: true },
      { id: 92, title: "Task Scheduler", lc: 621, difficulty: "Medium", companies: ["Amazon", "Facebook"], pattern: "Max heap greedy scheduling", mustDo: true },
      { id: 93, title: "K Closest Points to Origin", lc: 973, difficulty: "Medium", companies: ["Amazon", "Facebook", "Uber"], pattern: "Min heap of size K", mustDo: true },
      { id: 94, title: "Kth Largest Element in Array", lc: 215, difficulty: "Medium", companies: ["Amazon", "Facebook", "Microsoft"], pattern: "Min heap of size K / Quickselect", mustDo: true },
      { id: 95, title: "Reorganize String", lc: 767, difficulty: "Medium", companies: ["Google", "Amazon"], pattern: "Max heap greedy", mustDo: true },
      { id: 96, title: "Design Twitter", lc: 355, difficulty: "Medium", companies: ["Amazon", "Twitter"], pattern: "Heap merge of feeds", mustDo: false },
    ]
  },
  {
    id: "intervals",
    name: "Intervals & Greedy",
    icon: "◫",
    color: "#0EA5E9",
    accent: "#38BDF8",
    count: 6,
    description: "Sort + sweep. Merge, insert, schedule — interval problems have a standard attack pattern.",
    questions: [
      { id: 97, title: "Merge Intervals", lc: 56, difficulty: "Medium", companies: ["Google", "Amazon", "Microsoft"], pattern: "Sort by start, merge overlaps", mustDo: true },
      { id: 98, title: "Insert Interval", lc: 57, difficulty: "Medium", companies: ["Google", "LinkedIn"], pattern: "Linear scan with merge", mustDo: true },
      { id: 99, title: "Non-Overlapping Intervals", lc: 435, difficulty: "Medium", companies: ["Google"], pattern: "Greedy: keep earliest end", mustDo: true },
      { id: 100, title: "Meeting Rooms II", lc: 253, difficulty: "Medium", companies: ["Google", "Amazon", "Facebook"], pattern: "Min heap of end times", mustDo: true },
      { id: 101, title: "Jump Game", lc: 55, difficulty: "Medium", companies: ["Amazon", "Google"], pattern: "Greedy max reach", mustDo: true },
      { id: 102, title: "Jump Game II", lc: 45, difficulty: "Medium", companies: ["Amazon", "Google"], pattern: "Greedy BFS level jump", mustDo: true },
    ]
  },
];

const difficultyColors = {
  Easy: { bg: "#064E3B", text: "#6EE7B7", border: "#065F46" },
  Medium: { bg: "#451A03", text: "#FCD34D", border: "#92400E" },
  Hard: { bg: "#450A0A", text: "#FCA5A5", border: "#991B1B" },
};

const totalQuestions = patterns.reduce((s, p) => s + p.questions.length, 0);
const mustDoCount = patterns.reduce((s, p) => s + p.questions.filter(q => q.mustDo).length, 0);

export default function DSATracker() {
  const [activePattern, setActivePattern] = useState(null);
  const [solved, setSolved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dsa_solved") || "{}");
    } catch { return {}; }
  });
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [expandedQ, setExpandedQ] = useState(null);

  const toggleSolved = (id) => {
    setSolved(prev => {
      const next = { ...prev, [id]: !prev[id] };
      try { localStorage.setItem("dsa_solved", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const solvedCount = Object.values(solved).filter(Boolean).length;
  const progress = Math.round((solvedCount / totalQuestions) * 100);

  const activePatternData = patterns.find(p => p.id === activePattern);

  const filteredQuestions = activePatternData ? activePatternData.questions.filter(q => {
    const matchSearch = q.title.toLowerCase().includes(search.toLowerCase()) ||
      q.pattern.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || (filter === "mustdo" && q.mustDo) ||
      (filter === "unsolved" && !solved[q.id]) || (filter === "solved" && solved[q.id]) ||
      filter === q.difficulty.toLowerCase();
    return matchSearch && matchFilter;
  }) : [];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      color: "#E2E8F0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0A0A0F; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .pattern-card { transition: all 0.2s ease; cursor: pointer; }
        .pattern-card:hover { transform: translateY(-2px); }
        .q-row { transition: background 0.15s ease; }
        .q-row:hover { background: #1A1A2E !important; }
        .badge { display: inline-block; padding: 2px 8px; border-radius: 3px; font-size: 11px; font-weight: 600; }
        .check-btn { transition: all 0.15s; cursor: pointer; border: none; outline: none; }
        .check-btn:hover { transform: scale(1.1); }
        .filter-btn { transition: all 0.15s; cursor: pointer; border: none; outline: none; padding: 6px 14px; border-radius: 4px; font-size: 12px; font-family: inherit; font-weight: 500; }
        .lc-link { text-decoration: none; }
        .lc-link:hover { text-decoration: underline; }
        .back-btn { cursor: pointer; border: none; outline: none; background: none; color: #94A3B8; font-family: inherit; font-size: 13px; }
        .back-btn:hover { color: #E2E8F0; }
        .search-input { background: #161624; border: 1px solid #2D2D4A; border-radius: 6px; padding: 8px 14px; color: #E2E8F0; font-family: inherit; font-size: 13px; outline: none; width: 100%; transition: border-color 0.2s; }
        .search-input:focus { border-color: #4A4A7A; }
        .progress-bar { height: 6px; background: #1A1A2E; border-radius: 3px; overflow: hidden; }
        .progress-fill { height: 100%; border-radius: 3px; transition: width 0.5s ease; background: linear-gradient(90deg, #6366F1, #8B5CF6, #EC4899); }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1E1E32", padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <div style={{ fontSize: "11px", color: "#6366F1", letterSpacing: "3px", fontWeight: 600, marginBottom: "4px" }}>PRODUCT COMPANY</div>
          <h1 style={{ margin: 0, fontSize: "22px", fontWeight: 700, letterSpacing: "-0.5px" }}>DSA Pattern Mastery</h1>
          <div style={{ fontSize: "12px", color: "#64748B", marginTop: "3px" }}>{totalQuestions} curated questions · {mustDoCount} must-do · {patterns.length} patterns</div>
        </div>
        <div style={{ textAlign: "right", minWidth: "160px" }}>
          <div style={{ fontSize: "26px", fontWeight: 700, color: "#8B5CF6" }}>{solvedCount}<span style={{ fontSize: "16px", color: "#64748B" }}>/{totalQuestions}</span></div>
          <div className="progress-bar" style={{ marginTop: "6px" }}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div style={{ fontSize: "11px", color: "#64748B", marginTop: "4px" }}>{progress}% complete</div>
        </div>
      </div>

      {!activePattern ? (
        /* Pattern Grid */
        <div style={{ padding: "24px 28px" }}>
          <div style={{ fontSize: "12px", color: "#64748B", marginBottom: "20px", letterSpacing: "1px" }}>
            SELECT A PATTERN TO START — Tap any card to view questions
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", gap: "12px", marginBottom: "28px", flexWrap: "wrap" }}>
            {[
              { label: "Total", val: totalQuestions, color: "#6366F1" },
              { label: "Must Do", val: mustDoCount, color: "#EC4899" },
              { label: "Solved", val: solvedCount, color: "#10B981" },
              { label: "Remaining", val: totalQuestions - solvedCount, color: "#F59E0B" },
            ].map(s => (
              <div key={s.label} style={{ flex: "1 1 100px", background: "#111118", border: "1px solid #1E1E32", borderRadius: "8px", padding: "14px 16px" }}>
                <div style={{ fontSize: "22px", fontWeight: 700, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: "11px", color: "#64748B", marginTop: "2px" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}>
            {patterns.map(p => {
              const patternSolved = p.questions.filter(q => solved[q.id]).length;
              const patternProgress = Math.round((patternSolved / p.questions.length) * 100);
              return (
                <div key={p.id} className="pattern-card"
                  onClick={() => setActivePattern(p.id)}
                  style={{
                    background: "#111118",
                    border: `1px solid #1E1E32`,
                    borderLeft: `3px solid ${p.color}`,
                    borderRadius: "8px",
                    padding: "18px",
                    position: "relative",
                    overflow: "hidden",
                  }}>
                  <div style={{ position: "absolute", top: "14px", right: "16px", fontSize: "28px", opacity: 0.08, fontWeight: 900 }}>{p.icon}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <span style={{ fontSize: "18px" }}>{p.icon}</span>
                    <span style={{ fontWeight: 600, fontSize: "14px" }}>{p.name}</span>
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748B", marginBottom: "12px", lineHeight: 1.5 }}>{p.description}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                    <span style={{ fontSize: "11px", color: "#94A3B8" }}>{patternSolved}/{p.questions.length} solved</span>
                    <span style={{ fontSize: "11px", color: p.color }}>{patternProgress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div style={{ height: "100%", borderRadius: "3px", width: `${patternProgress}%`, background: p.color, transition: "width 0.5s ease" }} />
                  </div>
                  <div style={{ display: "flex", gap: "6px", marginTop: "12px" }}>
                    {p.questions.filter(q => q.mustDo).length > 0 && (
                      <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "3px", background: "#1A0A2E", color: "#A78BFA", border: "1px solid #3B1F6E" }}>
                        {p.questions.filter(q => q.mustDo).length} must-do
                      </span>
                    )}
                    <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "3px", background: "#0F1A0F", color: "#6EE7B7", border: "1px solid #064E3B" }}>
                      {p.questions.filter(q => q.difficulty === "Easy").length}E ·{" "}
                      {p.questions.filter(q => q.difficulty === "Medium").length}M ·{" "}
                      {p.questions.filter(q => q.difficulty === "Hard").length}H
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pattern legend */}
          <div style={{ marginTop: "32px", background: "#111118", border: "1px solid #1E1E32", borderRadius: "8px", padding: "20px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#64748B", marginBottom: "16px" }}>HOW TO USE THIS LIST</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px", fontSize: "12px", color: "#94A3B8", lineHeight: 1.7 }}>
              <div>🔴 <strong style={{ color: "#FCA5A5" }}>Hard</strong> — Interview differentiators. Attempt after mastering Medium.</div>
              <div>🟡 <strong style={{ color: "#FCD34D" }}>Medium</strong> — 80% of product company interviews live here.</div>
              <div>🟢 <strong style={{ color: "#6EE7B7" }}>Easy</strong> — Warm up + verify your understanding of the pattern.</div>
              <div>⭐ <strong style={{ color: "#A78BFA" }}>Must Do</strong> — Highest frequency across Google, Amazon, Meta, Microsoft.</div>
            </div>
          </div>
        </div>
      ) : (
        /* Question List */
        <div style={{ padding: "20px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <button className="back-btn" onClick={() => { setActivePattern(null); setSearch(""); setFilter("all"); }}>
              ← All Patterns
            </button>
            <span style={{ color: "#2D2D4A" }}>|</span>
            <span style={{ color: activePatternData?.color, fontWeight: 600, fontSize: "15px" }}>
              {activePatternData?.icon} {activePatternData?.name}
            </span>
          </div>

          {/* Controls */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap", alignItems: "center" }}>
            <input
              className="search-input"
              placeholder="Search questions or patterns..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ maxWidth: "260px" }}
            />
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {["all", "mustdo", "easy", "medium", "hard", "solved", "unsolved"].map(f => (
                <button key={f} className="filter-btn"
                  onClick={() => setFilter(f)}
                  style={{
                    background: filter === f ? activePatternData?.color : "#161624",
                    color: filter === f ? "#000" : "#64748B",
                    border: `1px solid ${filter === f ? activePatternData?.color : "#2D2D4A"}`,
                  }}>
                  {f === "mustdo" ? "⭐ Must Do" : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Questions */}
          <div style={{ background: "#111118", border: "1px solid #1E1E32", borderRadius: "8px", overflow: "hidden" }}>
            {/* Table header */}
            <div style={{ display: "grid", gridTemplateColumns: "40px 1fr 90px 80px 40px", gap: "0", padding: "10px 16px", background: "#0D0D1A", fontSize: "10px", color: "#4A5568", letterSpacing: "1.5px", fontWeight: 600 }}>
              <div>✓</div>
              <div>PROBLEM</div>
              <div>PATTERN</div>
              <div>COMPANIES</div>
              <div>LC</div>
            </div>

            {filteredQuestions.length === 0 ? (
              <div style={{ padding: "40px", textAlign: "center", color: "#4A5568" }}>No questions match your filters.</div>
            ) : (
              filteredQuestions.map((q, idx) => {
                const dc = difficultyColors[q.difficulty];
                const isSolved = solved[q.id];
                const isExpanded = expandedQ === q.id;
                return (
                  <div key={q.id}>
                    <div className="q-row"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "40px 1fr 90px 80px 40px",
                        gap: "0",
                        padding: "12px 16px",
                        borderTop: idx > 0 ? "1px solid #1A1A2E" : "none",
                        background: isSolved ? "#0A1A0A" : "transparent",
                        cursor: "pointer",
                        alignItems: "center",
                      }}
                      onClick={() => setExpandedQ(isExpanded ? null : q.id)}>

                      <div onClick={e => { e.stopPropagation(); toggleSolved(q.id); }}>
                        <button className="check-btn" style={{
                          width: "22px", height: "22px", borderRadius: "4px",
                          background: isSolved ? "#10B981" : "#1E1E32",
                          color: isSolved ? "#000" : "#4A5568",
                          fontSize: "12px", display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          {isSolved ? "✓" : ""}
                        </button>
                      </div>

                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                          <span style={{ fontSize: "13px", fontWeight: 500, color: isSolved ? "#6EE7B7" : "#C8D6E5", textDecoration: isSolved ? "line-through" : "none" }}>
                            {q.title}
                          </span>
                          {q.mustDo && <span style={{ fontSize: "9px", padding: "1px 5px", borderRadius: "2px", background: "#1A0A2E", color: "#A78BFA", border: "1px solid #3B1F6E", flexShrink: 0 }}>★ MUST</span>}
                          <span className="badge" style={{ background: dc.bg, color: dc.text, border: `1px solid ${dc.border}`, fontSize: "9px" }}>{q.difficulty}</span>
                        </div>
                      </div>

                      <div style={{ fontSize: "10px", color: "#64748B", paddingRight: "8px" }}>{q.pattern}</div>

                      <div style={{ fontSize: "10px", color: "#475569" }}>{q.companies.slice(0, 2).join(", ")}{q.companies.length > 2 ? " +" + (q.companies.length - 2) : ""}</div>

                      <div>
                        <a className="lc-link" href={`https://leetcode.com/problems/${q.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}/`}
                          target="_blank" rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          style={{ fontSize: "10px", color: "#F59E0B" }}>
                          #{q.lc}
                        </a>
                      </div>
                    </div>

                    {isExpanded && (
                      <div style={{ padding: "12px 16px 16px 56px", background: "#0D0D1A", borderTop: "1px solid #1A1A2E" }}>
                        <div style={{ fontSize: "11px", color: "#64748B", marginBottom: "8px" }}>
                          <strong style={{ color: "#94A3B8" }}>Asked by:</strong> {q.companies.join(" · ")}
                        </div>
                        <div style={{ fontSize: "11px", color: "#64748B", marginBottom: "10px" }}>
                          <strong style={{ color: "#94A3B8" }}>Core Pattern:</strong> {q.pattern}
                        </div>
                        <a href={`https://leetcode.com/problems/${q.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}/`}
                          target="_blank" rel="noopener noreferrer"
                          style={{ display: "inline-block", padding: "6px 14px", background: "#1A1205", color: "#F59E0B", border: "1px solid #92400E", borderRadius: "4px", fontSize: "11px", textDecoration: "none", fontWeight: 600 }}>
                          Open on LeetCode →
                        </a>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Pattern tip */}
          <div style={{ marginTop: "16px", padding: "16px", background: "#0D0D1A", border: `1px solid ${activePatternData?.color}22`, borderLeft: `3px solid ${activePatternData?.color}`, borderRadius: "6px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "1px", color: "#4A5568", marginBottom: "6px" }}>PATTERN TIP</div>
            <div style={{ fontSize: "12px", color: "#94A3B8", lineHeight: 1.7 }}>{activePatternData?.description}</div>
          </div>
        </div>
      )}
    </div>
  );
}
