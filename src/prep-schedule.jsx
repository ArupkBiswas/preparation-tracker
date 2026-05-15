import { useState } from "react";

const TOTAL_WEEKS = 8;

const weeks = [
  {
    week: 1,
    theme: "DSA Warm-Up",
    subtitle: "Arrays · Hashing · Two Pointers",
    color: "#38BDF8",
    type: "dsa",
    goal: "Rebuild problem-solving muscle. Focus on pattern recognition, not speed.",
    days: [
      { day: "Mon", label: "Arrays & Hashing", time: "2.5h", tasks: ["Two Sum, Contains Duplicate, Valid Anagram (warm-up)", "Top K Frequent Elements, Group Anagrams", "Understand HashMap O(1) lookup deeply"], tag: "DSA" },
      { day: "Tue", label: "Arrays & Hashing II", time: "2.5h", tasks: ["Product of Array Except Self ★", "Subarray Sum Equals K (prefix sum pattern)", "Longest Consecutive Sequence ★ — HashSet O(n)"], tag: "DSA" },
      { day: "Wed", label: "Two Pointers", time: "2.5h", tasks: ["Valid Palindrome, Remove Duplicates (warm-up)", "3Sum ★ — sort + two pointer template", "Container With Most Water ★"], tag: "DSA" },
      { day: "Thu", label: "Two Pointers II", time: "2.5h", tasks: ["Trapping Rain Water ★ (hard — take your time)", "Minimum Size Subarray Sum", "Review & re-attempt any problem you struggled with"], tag: "DSA" },
      { day: "Fri", label: "Sliding Window", time: "2.5h", tasks: ["Longest Substring Without Repeating Chars ★", "Longest Repeating Character Replacement ★", "Permutation in String ★"], tag: "DSA" },
      { day: "Sat", label: "Sliding Window + Review", time: "2.5h", tasks: ["Minimum Window Substring ★ (hard — most asked)", "Sliding Window Maximum ★ (monotonic deque)", "Week 1 revision: re-solve 2–3 problems you fumbled"], tag: "DSA" },
      { day: "Sun", label: "REST DAY", time: "—", tasks: ["Complete rest — no coding", "Light walk, clear your head", "Mental reset is part of the process"], tag: "OFF" },
    ]
  },
  {
    week: 2,
    theme: "Search & Structure",
    subtitle: "Binary Search · Stack · Queue",
    color: "#A78BFA",
    type: "dsa",
    goal: "Binary search is not just for arrays — learn to BS on the answer space.",
    days: [
      { day: "Mon", label: "Binary Search", time: "2.5h", tasks: ["Binary Search template (memorize left/right/mid)", "Search in Rotated Sorted Array ★", "Find Minimum in Rotated Sorted Array ★"], tag: "DSA" },
      { day: "Tue", label: "Binary Search on Answer", time: "2.5h", tasks: ["Koko Eating Bananas ★ — BS on answer space", "Capacity to Ship Packages ★ — feasibility check", "Time Based Key-Value Store ★"], tag: "DSA" },
      { day: "Wed", label: "Stack Basics", time: "2.5h", tasks: ["Valid Parentheses, Min Stack ★", "Daily Temperatures ★ — monotonic decreasing stack", "Evaluate Reverse Polish Notation"], tag: "DSA" },
      { day: "Thu", label: "Stack Advanced + LRU", time: "2.5h", tasks: ["Largest Rectangle in Histogram ★ (hard — key problem)", "LRU Cache ★ ★ — HashMap + Doubly LinkedList", "Car Fleet (stack simulation)"], tag: "DSA" },
      { day: "Fri", label: "Median of Two Sorted Arrays", time: "2h", tasks: ["Median of Two Sorted Arrays ★ (hard — partition BS)", "This one problem alone covers a full interview concept", "Spend full session on this — understand every edge case"], tag: "DSA" },
      { day: "Sat", label: "Week 2 Mock + Review", time: "2.5h", tasks: ["Pick 2 unsolved problems from week 1 & 2", "Set a 35-min timer per problem — simulate interview", "Write out time/space complexity for every solution"], tag: "MOCK" },
      { day: "Sun", label: "REST DAY", time: "—", tasks: ["Rest", "Optionally: watch a system design intro video (passive)", "No active coding"], tag: "OFF" },
    ]
  },
  {
    week: 3,
    theme: "Pointers & Traversal",
    subtitle: "Linked Lists · Trees · BST",
    color: "#34D399",
    type: "dsa",
    goal: "Master pointer manipulation and recursive tree thinking — core of 30% of interviews.",
    days: [
      { day: "Mon", label: "Linked List Basics", time: "2.5h", tasks: ["Reverse Linked List ★ — iterative & recursive", "Merge Two Sorted Lists ★", "Remove Nth Node From End ★"], tag: "DSA" },
      { day: "Tue", label: "Linked List Advanced", time: "2.5h", tasks: ["Linked List Cycle II ★ — Floyd's algorithm", "Reorder List ★ — find mid + reverse + merge", "Copy List with Random Pointer ★ (HashMap trick)"], tag: "DSA" },
      { day: "Wed", label: "Merge K + Tree Intro", time: "2.5h", tasks: ["Merge K Sorted Lists ★ (min heap approach)", "Invert Binary Tree, Max Depth (warm-up)", "Diameter of Binary Tree ★ — post-order pattern"], tag: "DSA" },
      { day: "Thu", label: "Trees Core", time: "2.5h", tasks: ["Binary Tree Level Order Traversal ★ (BFS)", "Validate Binary Search Tree ★", "Lowest Common Ancestor of BST ★"], tag: "DSA" },
      { day: "Fri", label: "Trees Hard", time: "2.5h", tasks: ["Construct Binary Tree from Preorder+Inorder ★", "Binary Tree Maximum Path Sum ★ (hard)", "Kth Smallest Element in BST ★"], tag: "DSA" },
      { day: "Sat", label: "Serialize + Review", time: "2.5h", tasks: ["Serialize and Deserialize Binary Tree ★ (hard)", "Week review: re-solve 2 problems without hints", "Write patterns in your own words — rubber duck it"], tag: "DSA" },
      { day: "Sun", label: "REST DAY", time: "—", tasks: ["Rest", "Review flashcards (optional)", ""], tag: "OFF" },
    ]
  },
  {
    week: 4,
    theme: "Graphs + SD Kickoff",
    subtitle: "Graphs · BFS/DFS · System Design Foundations",
    color: "#FB923C",
    type: "mixed",
    goal: "Split week: finish graphs (your last heavy DSA pattern) and begin System Design.",
    days: [
      { day: "Mon", label: "Graph Traversal", time: "2.5h", tasks: ["Number of Islands ★ — DFS/BFS flood fill", "Clone Graph ★", "Rotting Oranges ★ — multi-source BFS"], tag: "DSA" },
      { day: "Tue", label: "Graph Topology", time: "2.5h", tasks: ["Course Schedule ★ — cycle detection (DFS)", "Course Schedule II ★ — Kahn's topological sort", "Pacific Atlantic Water Flow ★ — multi-source DFS"], tag: "DSA" },
      { day: "Wed", label: "Graph Advanced", time: "2.5h", tasks: ["Word Ladder ★ (hard — BFS on word graph)", "Number of Connected Components ★ — Union Find", "Alien Dictionary ★ (hard — topo sort from constraints)"], tag: "DSA" },
      { day: "Thu", label: "SD: Foundations", time: "2.5h", tasks: ["Study: Scalability basics — vertical vs horizontal scaling", "Study: CAP Theorem — what it actually means in practice", "Study: Load Balancing — L4 vs L7, consistent hashing"], tag: "SD" },
      { day: "Fri", label: "SD: Storage Layer", time: "2.5h", tasks: ["SQL vs NoSQL — when to use which, with real examples", "Database indexing, replication, sharding strategies", "Caching — Redis, CDN, cache invalidation strategies"], tag: "SD" },
      { day: "Sat", label: "Mock + SD Notes", time: "2.5h", tasks: ["DSA: 2 mock problems (set timer, no hints)", "Consolidate SD notes into a one-page cheat sheet", "Graph tree: DFS = stack (recursive), BFS = queue (iterative)"], tag: "MOCK" },
      { day: "Sun", label: "REST DAY", time: "—", tasks: ["Rest", "", ""], tag: "OFF" },
    ]
  },
  {
    week: 5,
    theme: "The Hard Week",
    subtitle: "Dynamic Programming · Backtracking",
    color: "#F43F5E",
    type: "dsa",
    goal: "DP is the #1 differentiator. Give it more time than feels comfortable.",
    days: [
      { day: "Mon", label: "DP 1D Patterns", time: "3h", tasks: ["House Robber ★, House Robber II ★ — skip/take", "Climbing Stairs (Fibonacci DP — warm-up)", "Coin Change ★ — unbounded knapsack template"], tag: "DSA" },
      { day: "Tue", label: "DP 2D Patterns", time: "3h", tasks: ["Unique Paths (2D grid DP — warm-up)", "Longest Common Subsequence ★ — 2D alignment", "Edit Distance ★ (hard) — understand the recurrence fully"], tag: "DSA" },
      { day: "Wed", label: "DP Knapsack + String", time: "3h", tasks: ["Partition Equal Subset Sum ★ — 0/1 knapsack", "Word Break ★ — DP + HashSet", "Longest Palindromic Substring ★ — expand around center"], tag: "DSA" },
      { day: "Thu", label: "DP Revision + Hard", time: "3h", tasks: ["Regular Expression Matching ★ (hard — wildcards)", "Burst Balloons ★ (hard — interval DP)", "Re-solve Coin Change and LCS from scratch — no hints"], tag: "DSA" },
      { day: "Fri", label: "Backtracking", time: "3h", tasks: ["Subsets ★, Subsets II ★ — decision tree", "Permutations ★ — swap-backtrack approach", "Combination Sum ★ — unlimited pick with start index"], tag: "DSA" },
      { day: "Sat", label: "Backtracking Hard", time: "3h", tasks: ["N-Queens ★ (hard) — column + diagonal pruning", "Word Search ★ — DFS backtrack on grid", "Palindrome Partitioning ★, Sudoku Solver ★"], tag: "DSA" },
      { day: "Sun", label: "REST DAY", time: "—", tasks: ["Mandatory rest — this is the hardest week", "Reflect: which DP patterns still feel shaky?", "Light reading only if you feel like it"], tag: "OFF" },
    ]
  },
  {
    week: 6,
    theme: "Finish DSA + SD Deep Dive",
    subtitle: "Heap · Intervals · System Design Designs",
    color: "#FBBF24",
    type: "mixed",
    goal: "Close out DSA, start practicing full System Design answers out loud.",
    days: [
      { day: "Mon", label: "Heap & Priority Queue", time: "2.5h", tasks: ["Kth Largest Element ★ — quickselect vs min heap", "K Closest Points to Origin ★", "Find Median from Data Stream ★ (hard) — two heaps"], tag: "DSA" },
      { day: "Tue", label: "Heap + Intervals", time: "2.5h", tasks: ["Task Scheduler ★, Reorganize String ★", "Merge Intervals ★, Insert Interval ★", "Meeting Rooms II ★ — min heap of end times"], tag: "DSA" },
      { day: "Wed", label: "Intervals + Greedy", time: "2.5h", tasks: ["Non-Overlapping Intervals ★ — keep earliest end", "Jump Game ★, Jump Game II ★ — greedy BFS", "DSA COMPLETE — full pattern list done ✓"], tag: "DSA" },
      { day: "Thu", label: "SD: Design Twitter/X", time: "2.5h", tasks: ["Design Twitter: tweet, follow, home timeline", "Key decisions: fanout on write vs read, Redis timeline cache", "Draw the architecture — components, data flow, bottlenecks"], tag: "SD" },
      { day: "Fri", label: "SD: Design WhatsApp", time: "2.5h", tasks: ["Design WhatsApp: 1:1 messaging, group chat, online status", "WebSockets vs long-polling, message ordering", "Storage: Cassandra for messages, why?"], tag: "SD" },
      { day: "Sat", label: "Mock Interview Day", time: "3h", tasks: ["Full mock: 1 DSA problem (45 min, timed, explain aloud)", "Full mock: 1 SD problem (45 min, draw on paper)", "Self-debrief: what did you skip? where did you stall?"], tag: "MOCK" },
      { day: "Sun", label: "REST DAY", time: "—", tasks: ["Rest", "", ""], tag: "OFF" },
    ]
  },
  {
    week: 7,
    theme: "System Design Mastery",
    subtitle: "Deep design practice + DSA revision",
    color: "#818CF8",
    type: "sd",
    goal: "At 7 YOE, SD is weighted equally or higher than DSA. Own it.",
    days: [
      { day: "Mon", label: "SD: Design Netflix", time: "2.5h", tasks: ["Video streaming, CDN strategy, adaptive bitrate", "Metadata service, recommendation engine overview", "Key numbers: storage estimation, bandwidth"], tag: "SD" },
      { day: "Tue", label: "SD: Design Uber", time: "2.5h", tasks: ["Location tracking, matching algorithm, surge pricing", "Real-time updates: WebSockets + geohashing", "Eventual consistency trade-offs in ride matching"], tag: "SD" },
      { day: "Wed", label: "SD: URL Shortener + Rate Limiter", time: "2.5h", tasks: ["URL Shortener: base62 encoding, DB schema, redirect", "Rate Limiter: token bucket vs leaky bucket vs sliding window", "Both are extremely common for 7 YOE rounds"], tag: "SD" },
      { day: "Thu", label: "SD: Design Google Drive", time: "2.5h", tasks: ["File chunking, deduplication, sync protocol", "Conflict resolution, version control", "Object storage (S3), metadata DB, notification service"], tag: "SD" },
      { day: "Fri", label: "DSA Revision Sprint", time: "2.5h", tasks: ["Re-solve 5 must-do problems from patterns you found hardest", "Focus on explaining time + space complexity out loud", "Do NOT look at solutions — try independently first"], tag: "DSA" },
      { day: "Sat", label: "Full Mock Interview", time: "3h", tasks: ["Peer mock or self-mock: full 60-min DSA round", "Full 60-min SD round: design any system from week 7", "Record yourself if no peer — watch it back ruthlessly"], tag: "MOCK" },
      { day: "Sun", label: "REST DAY", time: "—", tasks: ["Rest", "", ""], tag: "OFF" },
    ]
  },
  {
    week: 8,
    theme: "Interview Ready",
    subtitle: "Mock interviews · Polish · Mindset",
    color: "#4ADE80",
    type: "mock",
    goal: "Stop learning new things. Sharpen what you know. Simulate real interview conditions.",
    days: [
      { day: "Mon", label: "Weak Pattern Blitz", time: "2h", tasks: ["Identify your 2 weakest DSA patterns from tracker", "Solve 3–4 problems in those patterns only", "Write the pattern template in your own words"], tag: "DSA" },
      { day: "Tue", label: "SD Behavioral Prep", time: "2h", tasks: ["Prepare SD answers for: 'Tell me about a system you designed'", "STAR format stories: scale challenge, tradeoff decision, failure", "At 7 YOE they WILL ask about real system experience"], tag: "SD" },
      { day: "Wed", label: "Mock Round 1", time: "2.5h", tasks: ["Mock DSA: 2 medium problems (35 min each, timed)", "Pick problems you haven't touched in 2+ weeks", "Measure: did you arrive at approach in < 5 min?"], tag: "MOCK" },
      { day: "Thu", label: "Mock Round 2", time: "2.5h", tasks: ["Mock SD: Design a search autocomplete system", "Mock SD: Design a notification service", "Focus on depth at each layer — interviewer will drill"], tag: "MOCK" },
      { day: "Fri", label: "Final Revision", time: "2h", tasks: ["Review your pattern cheat sheet — no new problems", "Re-read your SD architecture diagrams", "Write down 3 trade-offs for each system you've designed"], tag: "DSA" },
      { day: "Sat", label: "Light Day + Mindset", time: "1h", tasks: ["Solve just 1 easy problem to stay warm", "Read about the companies you're interviewing at", "You are ready — trust the 8 weeks of work"], tag: "MOCK" },
      { day: "Sun", label: "REST DAY", time: "—", tasks: ["Full rest — mandatory", "Sleep early, eat well", "You've done the work. Trust it."], tag: "OFF" },
    ]
  }
];

const tagStyles = {
  DSA: { bg: "#0F1E2E", color: "#38BDF8", border: "#1E3A5F" },
  SD: { bg: "#1A0F2E", color: "#A78BFA", border: "#3B1F6E" },
  MOCK: { bg: "#0F2E1A", color: "#4ADE80", border: "#1F6E3B" },
  OFF: { bg: "#1A1A1A", color: "#6B7280", border: "#2D2D2D" },
};

const sdTopics = [
  { name: "Scalability & Load Balancing", week: 4 },
  { name: "Caching (Redis, CDN)", week: 4 },
  { name: "Database Design & Sharding", week: 4 },
  { name: "CAP Theorem", week: 4 },
  { name: "Design Twitter/X", week: 6 },
  { name: "Design WhatsApp", week: 6 },
  { name: "Design Netflix", week: 7 },
  { name: "Design Uber", week: 7 },
  { name: "URL Shortener", week: 7 },
  { name: "Rate Limiter", week: 7 },
  { name: "Design Google Drive", week: 7 },
  { name: "Search Autocomplete", week: 8 },
  { name: "Notification Service", week: 8 },
];

export default function PrepSchedule() {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [selectedDay, setSelectedDay] = useState(null);
  const [view, setView] = useState("schedule"); // schedule | overview | sd

  const weekData = weeks[selectedWeek - 1];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080810",
      fontFamily: "'IBM Plex Mono', 'Fira Code', monospace",
      color: "#CBD5E1",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #2D2D4A; }
        .wk-btn { cursor: pointer; border: none; outline: none; transition: all 0.18s; font-family: inherit; }
        .wk-btn:hover { filter: brightness(1.2); }
        .day-card { transition: all 0.18s; cursor: pointer; }
        .day-card:hover { transform: translateY(-1px); }
        .tab-btn { cursor: pointer; border: none; outline: none; font-family: inherit; transition: all 0.18s; }
        .nav-btn { cursor: pointer; border: none; outline: none; background: none; font-family: inherit; transition: all 0.15s; }
        .nav-btn:hover { color: #E2E8F0; }
        .task-item::before { content: "→"; margin-right: 8px; opacity: 0.4; }
        .pulse { animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
      `}</style>

      {/* Header */}
      <div style={{ padding: "22px 24px 0", borderBottom: "1px solid #12121E" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "18px" }}>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 800, letterSpacing: "-0.5px", lineHeight: 1.2 }}>
              8-Week Interview<br />
              <span style={{ color: weekData.color }}>Prep Roadmap</span>
            </div>
            <div style={{ fontSize: "11px", color: "#4A5568", marginTop: "6px", letterSpacing: "1.5px" }}>7 YOE · DSA + SYSTEM DESIGN · SUNDAYS FREE</div>
          </div>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            {["schedule", "overview", "sd"].map(v => (
              <button key={v} className="tab-btn"
                onClick={() => setView(v)}
                style={{
                  padding: "7px 14px", borderRadius: "5px", fontSize: "11px", fontWeight: 600, letterSpacing: "1px",
                  background: view === v ? weekData.color : "#111120",
                  color: view === v ? "#000" : "#4A5568",
                  border: `1px solid ${view === v ? weekData.color : "#1E1E32"}`,
                }}>
                {v === "schedule" ? "SCHEDULE" : v === "overview" ? "OVERVIEW" : "SYSTEM DESIGN"}
              </button>
            ))}
          </div>
        </div>

        {/* Week selector */}
        <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "16px" }}>
          {weeks.map(w => (
            <button key={w.week} className="wk-btn"
              onClick={() => { setSelectedWeek(w.week); setSelectedDay(null); }}
              style={{
                minWidth: "80px", padding: "8px 10px", borderRadius: "6px", fontSize: "11px",
                background: selectedWeek === w.week ? w.color : "#0F0F1A",
                color: selectedWeek === w.week ? "#000" : "#4A5568",
                border: `1px solid ${selectedWeek === w.week ? w.color : "#1E1E32"}`,
                fontWeight: selectedWeek === w.week ? 700 : 400,
              }}>
              <div style={{ fontWeight: 700 }}>W{w.week}</div>
              <div style={{ fontSize: "9px", marginTop: "2px", opacity: 0.8 }}>{w.type.toUpperCase()}</div>
            </button>
          ))}
        </div>
      </div>

      {view === "schedule" && (
        <div style={{ padding: "20px 24px" }}>
          {/* Week header */}
          <div style={{ marginBottom: "20px", padding: "16px 18px", background: "#0D0D1A", borderLeft: `3px solid ${weekData.color}`, borderRadius: "0 8px 8px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
              <div>
                <div style={{ fontSize: "11px", color: weekData.color, letterSpacing: "2px", fontWeight: 600 }}>WEEK {weekData.week}</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 800, marginTop: "2px" }}>{weekData.theme}</div>
                <div style={{ fontSize: "12px", color: "#64748B", marginTop: "2px" }}>{weekData.subtitle}</div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button className="nav-btn" style={{ color: "#4A5568", fontSize: "13px" }}
                  onClick={() => setSelectedWeek(Math.max(1, selectedWeek - 1))}>← Prev</button>
                <button className="nav-btn" style={{ color: "#4A5568", fontSize: "13px" }}
                  onClick={() => setSelectedWeek(Math.min(TOTAL_WEEKS, selectedWeek + 1))}>Next →</button>
              </div>
            </div>
            <div style={{ marginTop: "10px", fontSize: "12px", color: "#94A3B8", lineHeight: 1.6 }}>
              <span style={{ color: weekData.color }}>⚑ </span>{weekData.goal}
            </div>
          </div>

          {/* Days */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {weekData.days.map((d, i) => {
              const ts = tagStyles[d.tag];
              const isOff = d.tag === "OFF";
              const isOpen = selectedDay === i;
              return (
                <div key={i} className="day-card"
                  onClick={() => !isOff && setSelectedDay(isOpen ? null : i)}
                  style={{
                    background: isOff ? "#0A0A10" : "#0F0F1A",
                    border: `1px solid ${isOff ? "#111118" : isOpen ? weekData.color + "44" : "#1A1A2E"}`,
                    borderRadius: "8px",
                    overflow: "hidden",
                    opacity: isOff ? 0.5 : 1,
                  }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px" }}>
                    <div style={{ minWidth: "36px", fontSize: "11px", fontWeight: 700, color: isOff ? "#4A5568" : weekData.color }}>{d.day}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: 500, color: isOff ? "#4A5568" : "#C8D6E5" }}>{d.label}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      {!isOff && (
                        <span style={{ fontSize: "11px", color: "#4A5568" }}>{d.time}</span>
                      )}
                      <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "3px", fontWeight: 600, background: ts.bg, color: ts.color, border: `1px solid ${ts.border}` }}>
                        {d.tag}
                      </span>
                      {!isOff && (
                        <span style={{ fontSize: "12px", color: "#4A5568" }}>{isOpen ? "▲" : "▼"}</span>
                      )}
                    </div>
                  </div>

                  {isOpen && !isOff && (
                    <div style={{ padding: "0 16px 14px 64px", borderTop: "1px solid #1A1A2E" }}>
                      <div style={{ paddingTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                        {d.tasks.filter(Boolean).map((t, ti) => (
                          <div key={ti} className="task-item" style={{ fontSize: "12px", color: "#94A3B8", lineHeight: 1.6, display: "flex" }}>
                            <span style={{ color: weekData.color, marginRight: "8px", flexShrink: 0 }}>→</span>
                            <span>{t}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {view === "overview" && (
        <div style={{ padding: "20px 24px" }}>
          <div style={{ fontSize: "11px", color: "#4A5568", letterSpacing: "2px", marginBottom: "20px" }}>8-WEEK BIRD'S EYE VIEW</div>

          {/* Timeline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
            {weeks.map(w => {
              const dsaDays = w.days.filter(d => d.tag === "DSA").length;
              const sdDays = w.days.filter(d => d.tag === "SD").length;
              const mockDays = w.days.filter(d => d.tag === "MOCK").length;
              return (
                <div key={w.week}
                  onClick={() => { setSelectedWeek(w.week); setView("schedule"); }}
                  style={{ cursor: "pointer", background: "#0F0F1A", border: `1px solid #1A1A2E`, borderLeft: `3px solid ${w.color}`, borderRadius: "0 8px 8px 0", padding: "14px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "6px" }}>
                    <div>
                      <span style={{ fontSize: "11px", color: w.color, fontWeight: 700, letterSpacing: "1px" }}>W{w.week} · </span>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "#C8D6E5" }}>{w.theme}</span>
                      <div style={{ fontSize: "11px", color: "#4A5568", marginTop: "3px" }}>{w.subtitle}</div>
                    </div>
                    <div style={{ display: "flex", gap: "6px" }}>
                      {dsaDays > 0 && <span style={{ fontSize: "10px", padding: "2px 7px", borderRadius: "3px", background: "#0F1E2E", color: "#38BDF8", border: "1px solid #1E3A5F" }}>{dsaDays}d DSA</span>}
                      {sdDays > 0 && <span style={{ fontSize: "10px", padding: "2px 7px", borderRadius: "3px", background: "#1A0F2E", color: "#A78BFA", border: "1px solid #3B1F6E" }}>{sdDays}d SD</span>}
                      {mockDays > 0 && <span style={{ fontSize: "10px", padding: "2px 7px", borderRadius: "3px", background: "#0F2E1A", color: "#4ADE80", border: "1px solid #1F6E3B" }}>{mockDays}d MOCK</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Key rules */}
          <div style={{ background: "#0D0D1A", border: "1px solid #1A1A2E", borderRadius: "8px", padding: "18px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#4A5568", marginBottom: "14px" }}>RULES FOR YOUR PREP</div>
            {[
              ["⏱", "2–2.5h/day Mon–Sat", "Consistent beats intense. Don't cram 6 hours once a week."],
              ["🚫", "No solution peeking before 30 min", "The struggle is where the learning happens."],
              ["🗣", "Explain every solution out loud", "Silent coding = not interview prep. Verbalize everything."],
              ["📝", "Write complexity after every problem", "Time + Space. Interviewers always ask. Always."],
              ["🔁", "Re-solve failures after 3 days", "Spaced repetition beats re-reading solutions."],
              ["🎯", "Week 5 = don't skip", "DP week is the hardest. It's also worth 30% of interviews."],
              ["🧱", "SD: draw before you talk", "Architecture diagram first, explain components second."],
              ["💤", "Sunday is non-negotiable rest", "Cognitive recovery is part of the training."],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: "12px", marginBottom: "10px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "16px", flexShrink: 0 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 600, color: "#C8D6E5" }}>{title}</div>
                  <div style={{ fontSize: "11px", color: "#64748B", marginTop: "2px" }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* If 1 month only */}
          <div style={{ marginTop: "16px", background: "#1A0A0A", border: "1px solid #7F1D1D", borderRadius: "8px", padding: "16px" }}>
            <div style={{ fontSize: "11px", color: "#FCA5A5", letterSpacing: "1px", marginBottom: "8px" }}>⚠ IF YOU ONLY HAVE 1 MONTH</div>
            <div style={{ fontSize: "12px", color: "#94A3B8", lineHeight: 1.8 }}>
              Compress to 4 weeks: skip W7 SD designs and W8 polish. Priority order:<br />
              <span style={{ color: "#F87171" }}>① Arrays/HashMap/Sliding Window → ② Trees+Graphs → ③ DP (1D only) → ④ SD fundamentals + 2 design problems</span><br />
              Skip: Backtracking hard, Interval DP, advanced BS. Focus only on ★ must-do problems.
            </div>
          </div>
        </div>
      )}

      {view === "sd" && (
        <div style={{ padding: "20px 24px" }}>
          <div style={{ fontSize: "11px", color: "#4A5568", letterSpacing: "2px", marginBottom: "20px" }}>SYSTEM DESIGN — 7 YOE TRACK</div>

          <div style={{ background: "#0D0D1A", border: "1px solid #1A1A2E", borderRadius: "8px", padding: "16px", marginBottom: "16px" }}>
            <div style={{ fontSize: "12px", color: "#A78BFA", fontWeight: 600, marginBottom: "8px" }}>What interviewers test at 7 YOE</div>
            <div style={{ fontSize: "12px", color: "#94A3B8", lineHeight: 1.9 }}>
              They don't want textbook answers. They want <span style={{ color: "#C8D6E5" }}>trade-off thinking</span>. Why Cassandra over PostgreSQL <em>here</em>? Why WebSockets instead of polling <em>for this use case</em>? What breaks first at 10x load? These are the real questions.
            </div>
          </div>

          {/* SD Concepts */}
          <div style={{ marginBottom: "20px" }}>
            <div style={{ fontSize: "11px", color: "#4A5568", letterSpacing: "2px", marginBottom: "12px" }}>FOUNDATIONS (Week 4)</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "8px" }}>
              {[
                { topic: "Horizontal vs Vertical Scaling", note: "Cost tradeoffs, limits" },
                { topic: "CAP Theorem", note: "CP vs AP systems, real examples" },
                { topic: "Load Balancing", note: "L4/L7, consistent hashing" },
                { topic: "Caching Layers", note: "Redis, CDN, write-through vs lazy" },
                { topic: "DB Sharding", note: "Hash vs range, hotspot problem" },
                { topic: "Message Queues", note: "Kafka, async decoupling, backpressure" },
                { topic: "API Design", note: "REST vs gRPC, pagination, rate limiting" },
                { topic: "Consistent Hashing", note: "Virtual nodes, even distribution" },
              ].map(({ topic, note }) => (
                <div key={topic} style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "6px", padding: "12px" }}>
                  <div style={{ fontSize: "12px", color: "#C8D6E5", fontWeight: 500 }}>{topic}</div>
                  <div style={{ fontSize: "10px", color: "#4A5568", marginTop: "4px" }}>{note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* SD Design Problems */}
          <div style={{ fontSize: "11px", color: "#4A5568", letterSpacing: "2px", marginBottom: "12px" }}>DESIGN PROBLEMS (Weeks 6–8)</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              { name: "URL Shortener", week: 7, difficulty: "Entry", components: ["Base62 encode", "KV store", "Redirect 301 vs 302"], color: "#4ADE80" },
              { name: "Rate Limiter", week: 7, difficulty: "Entry", components: ["Token bucket", "Sliding window log", "Redis atomic ops"], color: "#4ADE80" },
              { name: "Design Twitter/X", week: 6, difficulty: "Core", components: ["Fanout write vs read", "Redis timeline", "CDN for media"], color: "#FBBF24" },
              { name: "Design WhatsApp", week: 6, difficulty: "Core", components: ["WebSockets", "Cassandra msgs", "Online presence"], color: "#FBBF24" },
              { name: "Design Netflix", week: 7, difficulty: "Core", components: ["Adaptive bitrate", "CDN edge nodes", "Metadata service"], color: "#FBBF24" },
              { name: "Design Uber", week: 7, difficulty: "Advanced", components: ["Geohashing", "Real-time matching", "Surge pricing"], color: "#F87171" },
              { name: "Design Google Drive", week: 7, difficulty: "Advanced", components: ["Chunking + dedup", "Sync protocol", "Conflict resolution"], color: "#F87171" },
              { name: "Search Autocomplete", week: 8, difficulty: "Advanced", components: ["Trie structure", "Trending cache", "Typeahead ranking"], color: "#F87171" },
            ].map(({ name, week, difficulty, components, color }) => (
              <div key={name} style={{ background: "#0F0F1A", border: "1px solid #1A1A2E", borderRadius: "8px", padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <div>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#C8D6E5" }}>{name}</span>
                    <span style={{ marginLeft: "10px", fontSize: "10px", padding: "2px 7px", borderRadius: "3px", background: "#1A0F2E", color: "#A78BFA", border: "1px solid #3B1F6E" }}>Week {week}</span>
                  </div>
                  <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "3px", fontWeight: 600, color, background: color + "15", border: `1px solid ${color}33` }}>{difficulty}</span>
                </div>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "10px" }}>
                  {components.map(c => (
                    <span key={c} style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "3px", background: "#161624", color: "#64748B", border: "1px solid #1E1E32" }}>{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* SD framework */}
          <div style={{ marginTop: "20px", background: "#0F1A0F", border: "1px solid #1F6E3B", borderRadius: "8px", padding: "16px" }}>
            <div style={{ fontSize: "11px", color: "#4ADE80", letterSpacing: "1px", marginBottom: "10px" }}>ANSWER FRAMEWORK — USE EVERY TIME</div>
            {[
              ["1. Clarify", "Ask: scale (users, QPS), read/write ratio, latency SLA, geography"],
              ["2. Estimate", "Back-of-napkin: storage, bandwidth, QPS → drives all decisions"],
              ["3. API Design", "Define endpoints / schemas before architecture"],
              ["4. High-Level Design", "Draw: clients → LB → services → DB → cache → queue"],
              ["5. Deep Dive", "Pick 2–3 components. Explain trade-offs, not just choices."],
              ["6. Bottlenecks", "'At 10x traffic, X breaks first because... I'd solve it by...'"],
            ].map(([step, desc]) => (
              <div key={step} style={{ display: "flex", gap: "12px", marginBottom: "8px" }}>
                <span style={{ fontSize: "11px", color: "#4ADE80", fontWeight: 700, minWidth: "70px", flexShrink: 0 }}>{step}</span>
                <span style={{ fontSize: "11px", color: "#94A3B8", lineHeight: 1.6 }}>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
