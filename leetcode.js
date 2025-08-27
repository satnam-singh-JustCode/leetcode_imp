import React, { useMemo, useState, useEffect } from "react";

// --- Data: 29 Patterns with 6 LeetCode problems each (plus Warm-up) ---
// Titles include the # for quick search; links point to leetcode.com problems.
const PATTERNS = [
  {
    name: "Warm-up (Easy Fundamentals)",
    problems: [
      // Arrays (3)
      { id: 1, title: "Two Sum" },
      { id: 121, title: "Best Time to Buy and Sell Stock" },
      { id: 53, title: "Maximum Subarray" },
      // Strings (3)
      { id: 125, title: "Valid Palindrome" },
      { id: 242, title: "Valid Anagram" },
      { id: 387, title: "First Unique Character in a String" },
      // Linked Lists (3)
      { id: 21, title: "Merge Two Sorted Lists" },
      { id: 83, title: "Remove Duplicates from Sorted List" },
      { id: 160, title: "Intersection of Two Linked Lists" },
      // Trees (3)
      { id: 104, title: "Maximum Depth of Binary Tree" },
      { id: 226, title: "Invert Binary Tree" },
      { id: 101, title: "Symmetric Tree" },
      // Hash Tables (3)
      { id: 217, title: "Contains Duplicate" },
      { id: 169, title: "Majority Element" },
      { id: 349, title: "Intersection of Two Arrays" },
      // Stacks (3)
      { id: 20, title: "Valid Parentheses" },
      { id: 155, title: "Min Stack" },
      { id: 232, title: "Implement Queue using Stacks" },
    ],
  },
  {
    name: "Two Pointers",
    problems: [
      { id: 167, title: "Two Sum II - Input Array Is Sorted" },
      { id: 15, title: "3Sum" },
      { id: 11, title: "Container With Most Water" },
      { id: 42, title: "Trapping Rain Water" },
      { id: 26, title: "Remove Duplicates from Sorted Array" },
      { id: 680, title: "Valid Palindrome II" },
    ],
  },
  {
    name: "Sliding Window",
    problems: [
      { id: 3, title: "Longest Substring Without Repeating Characters" },
      { id: 76, title: "Minimum Window Substring" },
      { id: 209, title: "Minimum Size Subarray Sum" },
      { id: 567, title: "Permutation in String" },
      { id: 424, title: "Longest Repeating Character Replacement" },
      { id: 1004, title: "Max Consecutive Ones III" },
    ],
  },
  {
    name: "Fast & Slow Pointers",
    problems: [
      { id: 141, title: "Linked List Cycle" },
      { id: 142, title: "Linked List Cycle II" },
      { id: 287, title: "Find the Duplicate Number" },
      { id: 876, title: "Middle of the Linked List" },
      { id: 234, title: "Palindrome Linked List" },
      { id: 19, title: "Remove Nth Node From End of List" },
    ],
  },
  {
    name: "In-place Linked List Reversal",
    problems: [
      { id: 206, title: "Reverse Linked List" },
      { id: 92, title: "Reverse Linked List II" },
      { id: 25, title: "Reverse Nodes in k-Group" },
      { id: 143, title: "Reorder List" },
      { id: 24, title: "Swap Nodes in Pairs" },
      { id: 61, title: "Rotate List" },
    ],
  },
  {
    name: "Monotonic Stack",
    problems: [
      { id: 739, title: "Daily Temperatures" },
      { id: 402, title: "Remove K Digits" },
      { id: 316, title: "Remove Duplicate Letters" },
      { id: 503, title: "Next Greater Element II" },
      { id: 901, title: "Online Stock Span" },
      { id: 84, title: "Largest Rectangle in Histogram" },
    ],
  },
  {
    name: "Stack (General)",
    problems: [
      { id: 20, title: "Valid Parentheses" },
      { id: 232, title: "Implement Queue using Stacks" },
      { id: 150, title: "Evaluate Reverse Polish Notation" },
      { id: 155, title: "Min Stack" },
      { id: 496, title: "Next Greater Element I" },
      { id: 394, title: "Decode String" },
    ],
  },
  {
    name: "Merge Intervals",
    problems: [
      { id: 56, title: "Merge Intervals" },
      { id: 57, title: "Insert Interval" },
      { id: 435, title: "Non-overlapping Intervals" },
      { id: 452, title: "Minimum Number of Arrows to Burst Balloons" },
      { id: 1288, title: "Remove Covered Intervals" },
      { id: 986, title: "Interval List Intersections" },
    ],
  },
  {
    name: "Cyclic Sort",
    problems: [
      { id: 268, title: "Missing Number" },
      { id: 442, title: "Find All Duplicates in an Array" },
      { id: 448, title: "Find All Numbers Disappeared in an Array" },
      { id: 41, title: "First Missing Positive" },
      { id: 645, title: "Set Mismatch" },
      { id: 287, title: "Find the Duplicate Number" },
    ],
  },
  {
    name: "Binary Search / Modified",
    problems: [
      { id: 33, title: "Search in Rotated Sorted Array" },
      { id: 153, title: "Find Minimum in Rotated Sorted Array" },
      { id: 34, title: "Find First and Last Position of Element" },
      { id: 162, title: "Find Peak Element" },
      { id: 240, title: "Search a 2D Matrix II" },
      { id: 852, title: "Peak Index in a Mountain Array" },
    ],
  },
  {
    name: "Recursion / Backtracking",
    problems: [
      { id: 17, title: "Letter Combinations of a Phone Number" },
      { id: 46, title: "Permutations" },
      { id: 47, title: "Permutations II" },
      { id: 51, title: "N-Queens" },
      { id: 78, title: "Subsets" },
      { id: 131, title: "Palindrome Partitioning" },
    ],
  },
  {
    name: "Dynamic Programming (1D)",
    problems: [
      { id: 70, title: "Climbing Stairs" },
      { id: 198, title: "House Robber" },
      { id: 300, title: "Longest Increasing Subsequence" },
      { id: 213, title: "House Robber II" },
      { id: 279, title: "Perfect Squares" },
      { id: 322, title: "Coin Change" },
    ],
  },
  {
    name: "Dynamic Programming (2D/Knapsack)",
    problems: [
      { id: 1143, title: "Longest Common Subsequence" },
      { id: 494, title: "Target Sum" },
      { id: 416, title: "Partition Equal Subset Sum" },
      { id: 518, title: "Coin Change II" },
      { id: 72, title: "Edit Distance" },
      { id: 221, title: "Maximal Square" },
    ],
  },
  {
    name: "Greedy",
    problems: [
      { id: 55, title: "Jump Game" },
      { id: 45, title: "Jump Game II" },
      { id: 435, title: "Non-overlapping Intervals" },
      { id: 452, title: "Minimum Arrows to Burst Balloons" },
      { id: 134, title: "Gas Station" },
      { id: 406, title: "Queue Reconstruction by Height" },
    ],
  },
  {
    name: "Heap / Priority Queue",
    problems: [
      { id: 23, title: "Merge k Sorted Lists" },
      { id: 347, title: "Top K Frequent Elements" },
      { id: 295, title: "Find Median from Data Stream" },
      { id: 703, title: "Kth Largest Element in a Stream" },
      { id: 378, title: "Kth Smallest Element in a Sorted Matrix" },
      { id: 973, title: "K Closest Points to Origin" },
    ],
  },
  {
    name: "Trie",
    problems: [
      { id: 208, title: "Implement Trie (Prefix Tree)" },
      { id: 211, title: "Design Add and Search Words Data Structure" },
      { id: 212, title: "Word Search II" },
      { id: 648, title: "Replace Words" },
      { id: 677, title: "Map Sum Pairs" },
      { id: 820, title: "Short Encoding of Words" },
    ],
  },
  {
    name: "Union-Find / Disjoint Set",
    problems: [
      { id: 547, title: "Number of Provinces" },
      { id: 684, title: "Redundant Connection" },
      { id: 990, title: "Satisfiability of Equality Equations" },
      { id: 200, title: "Number of Islands (UF variant)" },
      { id: 721, title: "Accounts Merge" },
      { id: 1319, title: "Number of Operations to Make Network Connected" },
    ],
  },
  {
    name: "Topological Sort",
    problems: [
      { id: 207, title: "Course Schedule" },
      { id: 210, title: "Course Schedule II" },
      { id: 269, title: "Alien Dictionary" },
      { id: 444, title: "Sequence Reconstruction" },
      { id: 1136, title: "Parallel Courses" },
      { id: 310, title: "Minimum Height Trees" },
    ],
  },
  {
    name: "Graph BFS",
    problems: [
      { id: 102, title: "Binary Tree Level Order Traversal" },
      { id: 133, title: "Clone Graph" },
      { id: 127, title: "Word Ladder" },
      { id: 542, title: "01 Matrix" },
      { id: 752, title: "Open the Lock" },
      { id: 909, title: "Snakes and Ladders" },
    ],
  },
  {
    name: "Graph DFS",
    problems: [
      { id: 200, title: "Number of Islands" },
      { id: 695, title: "Max Area of Island" },
      { id: 130, title: "Surrounded Regions" },
      { id: 733, title: "Flood Fill" },
      { id: 329, title: "Longest Increasing Path in a Matrix" },
      { id: 494, title: "Target Sum (state graph)" },
    ],
  },
  {
    name: "Graph Cycle Detection (Directed)",
    problems: [
      { id: 207, title: "Course Schedule" },
      { id: 802, title: "Find Eventual Safe States" },
      { id: 1153, title: "String Transforms Into Another String" },
      { id: 2360, title: "Longest Cycle in a Graph" },
      { id: 1203, title: "Sort Items by Groups Respecting Dependencies" },
      { id: 685, title: "Redundant Connection II" },
    ],
  },
  {
    name: "Prefix Sum",
    problems: [
      { id: 303, title: "Range Sum Query - Immutable" },
      { id: 560, title: "Subarray Sum Equals K" },
      { id: 525, title: "Contiguous Array" },
      { id: 523, title: "Continuous Subarray Sum" },
      { id: 1248, title: "Count Number of Nice Subarrays" },
      { id: 974, title: "Subarray Sums Divisible by K" },
    ],
  },
  {
    name: "Bit Manipulation",
    problems: [
      { id: 136, title: "Single Number" },
      { id: 190, title: "Reverse Bits" },
      { id: 231, title: "Power of Two" },
      { id: 371, title: "Sum of Two Integers" },
      { id: 338, title: "Counting Bits" },
      { id: 405, title: "Convert a Number to Hexadecimal" },
    ],
  },
  {
    name: "Segment Tree / Fenwick",
    problems: [
      { id: 307, title: "Range Sum Query - Mutable" },
      { id: 315, title: "Count of Smaller Numbers After Self" },
      { id: 218, title: "The Skyline Problem" },
      { id: 715, title: "Range Module" },
      { id: 1649, title: "Create Sorted Array through Instructions" },
      { id: 2407, title: "Longest Increasing Subsequence II" },
    ],
  },
  {
    name: "Matrix / Island Traversal",
    problems: [
      { id: 200, title: "Number of Islands" },
      { id: 463, title: "Island Perimeter" },
      { id: 994, title: "Rotting Oranges" },
      { id: 130, title: "Surrounded Regions" },
      { id: 286, title: "Walls and Gates" },
      { id: 733, title: "Flood Fill" },
    ],
  },
  {
    name: "Divide & Conquer",
    problems: [
      { id: 53, title: "Maximum Subarray" },
      { id: 215, title: "Kth Largest Element in an Array" },
      { id: 23, title: "Merge k Sorted Lists" },
      { id: 240, title: "Search a 2D Matrix II" },
      { id: 932, title: "Beautiful Array" },
      { id: 4, title: "Median of Two Sorted Arrays" },
    ],
  },
  {
    name: "Meet-in-the-Middle",
    problems: [
      { id: 1755, title: "Closest Subsequence Sum" },
      { id: 805, title: "Split Array With Same Average" },
      { id: 1125, title: "Smallest Sufficient Team" },
      { id: 996, title: "Number of Squareful Arrays" },
      { id: 1655, title: "Distribute Repeating Integers" },
      { id: 1828, title: "Queries on Number of Points Inside Circle (alt)" },
    ],
  },
  {
    name: "Interval Scheduling",
    problems: [
      { id: 253, title: "Meeting Rooms II" },
      { id: 435, title: "Non-overlapping Intervals" },
      { id: 630, title: "Course Schedule III" },
      { id: 1326, title: "Minimum Number of Taps to Open to Water a Garden" },
      { id: 986, title: "Interval List Intersections" },
      { id: 452, title: "Minimum Arrows to Burst Balloons" },
    ],
  },
  {
    name: "Binary Tree Patterns (Traversal & LCA)",
    problems: [
      { id: 94, title: "Binary Tree Inorder Traversal" },
      { id: 102, title: "Binary Tree Level Order Traversal" },
      { id: 105, title: "Construct Binary Tree from Preorder and Inorder" },
      { id: 104, title: "Maximum Depth of Binary Tree" },
      { id: 236, title: "Lowest Common Ancestor of a Binary Tree" },
      { id: 230, title: "Kth Smallest Element in a BST" },
    ],
  },
];

// --- Helpers ---
const lcLink = (id) => `https://leetcode.com/problems/${encodeURIComponent(slugFromId(id))}/`;

// Minimal slug map for popular problems (LeetCode uses slugs in URLs).
// For simplicity we include explicit mappings; unknown IDs will point to the problem set page with #id anchor fallback.
const SLUGS = new Map([
  [1, "two-sum"],
  [21, "merge-two-sorted-lists"],
  [53, "maximum-subarray"],
  [83, "remove-duplicates-from-sorted-list"],
  [101, "symmetric-tree"],
  [121, "best-time-to-buy-and-sell-stock"],
  [125, "valid-palindrome"],
  [160, "intersection-of-two-linked-lists"],
  [169, "majority-element"],
  [217, "contains-duplicate"],
  [226, "invert-binary-tree"],
  [242, "valid-anagram"],
  [349, "intersection-of-two-arrays"],
  [387, "first-unique-character-in-a-string"],
  [3, "longest-substring-without-repeating-characters"],
  [4, "median-of-two-sorted-arrays"],
  [11, "container-with-most-water"],
  [15, "3sum"],
  [17, "letter-combinations-of-a-phone-number"],
  [19, "remove-nth-node-from-end-of-list"],
  [20, "valid-parentheses"],
  [23, "merge-k-sorted-lists"],
  [24, "swap-nodes-in-pairs"],
  [25, "reverse-nodes-in-k-group"],
  [26, "remove-duplicates-from-sorted-array"],
  [33, "search-in-rotated-sorted-array"],
  [34, "find-first-and-last-position-of-element-in-sorted-array"],
  [41, "first-missing-positive"],
  [42, "trapping-rain-water"],
  [45, "jump-game-ii"],
  [46, "permutations"],
  [47, "permutations-ii"],
  [51, "n-queens"],
  [53, "maximum-subarray"],
  [55, "jump-game"],
  [56, "merge-intervals"],
  [57, "insert-interval"],
  [61, "rotate-list"],
  [70, "climbing-stairs"],
  [72, "edit-distance"],
  [75, "sort-colors"],
  [76, "minimum-window-substring"],
  [78, "subsets"],
  [84, "largest-rectangle-in-histogram"],
  [92, "reverse-linked-list-ii"],
  [94, "binary-tree-inorder-traversal"],
  [96, "unique-binary-search-trees"],
  [98, "validate-binary-search-tree"],
  [100, "same-tree"],
  [102, "binary-tree-level-order-transversal"],
  [104, "maximum-depth-of-binary-tree"],
  [105, "construct-binary-tree-from-preorder-and-inorder-traversal"],
  [113, "path-sum-ii"],
  [127, "word-ladder"],
  [130, "surrounded-regions"],
  [131, "palindrome-partitioning"],
  [134, "gas-station"],
  [136, "single-number"],
  [141, "linked-list-cycle"],
  [142, "linked-list-cycle-ii"],
  [150, "evaluate-reverse-polish-notation"],
  [153, "find-minimum-in-rotated-sorted-array"],
  [155, "min-stack"],
  [162, "find-peak-element"],
  [167, "two-sum-ii-input-array-is-sorted"],
  [190, "reverse-bits"],
  [198, "house-robber"],
  [206, "reverse-linked-list"],
  [207, "course-schedule"],
  [208, "implement-trie-prefix-tree"],
  [209, "minimum-size-subarray-sum"],
  [210, "course-schedule-ii"],
  [211, "design-add-and-search-words-data-structure"],
  [212, "word-search-ii"],
  [213, "house-robber-ii"],
  [215, "kth-largest-element-in-an-array"],
  [218, "the-skyline-problem"],
  [221, "maximal-square"],
  [230, "kth-smallest-element-in-a-bst"],
  [231, "power-of-two"],
  [232, "implement-queue-using-stacks"],
  [234, "palindrome-linked-list"],
  [236, "lowest-common-ancestor-of-a-binary-tree"],
  [240, "search-a-2d-matrix-ii"],
  [253, "meeting-rooms-ii"],
  [279, "perfect-squares"],
  [295, "find-median-from-data-stream"],
  [300, "longest-increasing-subsequence"],
  [303, "range-sum-query-immutable"],
  [307, "range-sum-query-mutable"],
  [310, "minimum-height-trees"],
  [315, "count-of-smaller-numbers-after-self"],
  [316, "remove-duplicate-letters"],
  [322, "coin-change"],
  [329, "longest-increasing-path-in-a-matrix"],
  [333, "largest-bst-subtree"],
  [338, "counting-bits"],
  [340, "longest-substring-with-at-most-k-distinct-characters"],
  [347, "top-k-frequent-elements"],
  [371, "sum-of-two-integers"],
  [378, "kth-smallest-element-in-a-sorted-matrix"],
  [394, "decode-string"],
  [402, "remove-k-digits"],
  [406, "queue-reconstruction-by-height"],
  [416, "partition-equal-subset-sum"],
  [424, "longest-repeating-character-replacement"],
  [435, "non-overlapping-intervals"],
  [442, "find-all-duplicates-in-an-array"],
  [448, "find-all-numbers-disappeared-in-an-array"],
  [452, "minimum-number-of-arrows-to-burst-balloons"],
  [463, "island-perimeter"],
  [494, "target-sum"],
  [496, "next-greater-element-i"],
  [503, "next-greater-element-ii"],
  [509, "fibonacci-number"],
  [518, "coin-change-ii"],
  [520, "detect-capital"],
  [525, "contiguous-array"],
  [542, "01-matrix"],
  [560, "subarray-sum-equals-k"],
  [567, "permutation-in-string"],
  [572, "subtree-of-another-tree"],
  [594, "longest-harmonious-subsequence"],
  [605, "can-place-flowers"],
  [621, "task-scheduler"],
  [633, "sum-of-square-numbers"],
  [643, "maximum-average-subarray-i"],
  [648, "replace-words"],
  [677, "map-sum-pairs"],
  [680, "valid-palindrome-ii"],
  [686, "repeated-string-match"],
  [695, "max-area-of-island"],
  [698, "partition-to-k-equal-sum-subsets"],
  [701, "insert-into-a-binary-search-tree"],
  [703, "kth-largest-element-in-a-stream"],
  [720, "longest-word-in-dictionary"],
  [733, "flood-fill"],
  [739, "daily-temperatures"],
  [752, "open-the-lock"],
  [763, "partition-labels"],
  [802, "find-eventual-safe-states"],
  [820, "short-encoding-of-words"],
  [871, "minimum-number-of-refueling-stops"],
  [873, "length-of-longest-fibonacci-subsequence"],
  [876, "middle-of-the-linked-list"],
  [880, "decoded-string-at-index"],
  [884, "uncommon-words-from-two-sentences"],
  [901, "online-stock-span"],
  [909, "snakes-and-ladders"],
  [932, "beautiful-array"],
  [973, "k-closest-points-to-origin"],
  [974, "subarray-sums-divisible-by-k"],
  [990, "satisfiability-of-equality-equations"],
  [996, "number-of-squareful-arrays"],
  [1004, "max-consecutive-ones-iii"],
  [1125, "smallest-sufficient-team"],
  [1136, "parallel-courses"],
  [1143, "longest-common-subsequence"],
  [1153, "string-transforms-into-another-string"],
  [1203, "sort-items-by-groups-respecting-dependencies"],
  [1248, "count-number-of-nice-subarrays"],
  [1288, "remove-covered-intervals"],
  [1319, "number-of-operations-to-make-network-connected"],
  [1326, "minimum-number-of-taps-to-open-to-water-a-garden"],
  [1649, "create-sorted-array-through-instructions"],
  [1655, "distribute-repeating-integers"],
  [1672, "richest-customer-wealth"],
  [1755, "closest-subsequence-sum"],
  [1828, "queries-on-number-of-points-inside-a-circle"],
  [2360, "longest-cycle-in-a-graph"],
  [2407, "longest-increasing-subsequence-ii"],
]);

function slugFromId(id) {
  return SLUGS.get(id) || `problemset/all/?search=${id}`;
}

// --- Persist progress in localStorage ---
const useProgress = () => {
  const KEY = "lc-patterns-progress-v1";
  const [done, setDone] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(done));
  }, [done]);
  return { done, setDone };
};

// --- UI ---
export default function App() {
  const { done, setDone } = useProgress();
  const [query, setQuery] = useState("");
  const [onlyPending, setOnlyPending] = useState(false);
  const [showResetToast, setShowResetToast] = useState(false); // NEW

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PATTERNS.map((p) => ({
      ...p,
      problems: p.problems.filter((pr) => {
        const k = `${p.name} #${pr.id} ${pr.title}`.toLowerCase();
        const isMatch = !q || k.includes(q);
        const isDone = !!done[`${p.name}:${pr.id}`];
        return isMatch && (!onlyPending || !isDone);
      }),
    })).filter((p) => p.problems.length > 0 || !q);
  }, [query, onlyPending, done]);

  // Separate progress for warm-up vs other patterns
  const warmupPattern = PATTERNS[0]; // First pattern is warm-up
  const otherPatterns = PATTERNS.slice(1); // Rest are other patterns
  
  const warmupTotal = warmupPattern.problems.length;
  const otherTotal = otherPatterns.reduce((a, p) => a + p.problems.length, 0);
  const total = warmupTotal + otherTotal;
  
  const warmupCompleted = useMemo(() => 
    warmupPattern.problems.filter(pr => !!done[`${warmupPattern.name}:${pr.id}`]).length, [done]);
  const otherCompleted = useMemo(() => 
    Object.keys(done).filter(key => !key.startsWith('Warm-up') && done[key]).length, [done]);
  const completed = warmupCompleted + otherCompleted;
  
  const warmupPct = Math.round((warmupCompleted / warmupTotal) * 100);
  const otherPct = Math.round((otherCompleted / otherTotal) * 100);
  const pct = Math.round((completed / total) * 100);

  // Toast auto-hide
  useEffect(() => {
    if (showResetToast) {
      const t = setTimeout(() => setShowResetToast(false), 2000);
      return () => clearTimeout(t);
    }
  }, [showResetToast]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold">LeetCode Patterns (29 × 6 + Warm-up)</h1>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-4 text-sm text-slate-600">
                <span>Warm-up: {warmupCompleted}/{warmupTotal} ({warmupPct}%)</span>
                <span>Patterns: {otherCompleted}/{otherTotal} ({otherPct}%)</span>
                <span>Total: {completed}/{total} ({pct}%)</span>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-green-500 h-full transition-all duration-300"
                    style={{ width: `${warmupPct}%` }}
                    title={`Warm-up Progress: ${warmupPct}%`}
                  />
                </div>
                <div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-red-500 h-full transition-all duration-300"
                    style={{ width: `${otherPct}%` }}
                    title={`Patterns Progress: ${otherPct}%`}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pattern or #id or title..."
              className="w-full md:w-80 rounded-2xl border border-slate-300 px-4 py-2 outline-none focus:ring-2 focus:ring-slate-400 shadow-sm"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="rounded-2xl px-3 py-2 border bg-white shadow-sm hover:bg-gray-100 text-gray-600"
                title="Clear search"
              >
                ✕
              </button>
            )}
            <button
              onClick={() => setOnlyPending((v) => !v)}
              className={`rounded-2xl px-4 py-2 border shadow-sm ${onlyPending ? "bg-slate-900 text-white" : "bg-white"}`}
              title="Toggle: show only pending problems"
            >
              {onlyPending ? "Only Pending" : "All"}
            </button>

          </div>
        </div>
        {/* Toast */}
        {showResetToast && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded-xl shadow-lg z-50 transition-all">
            Progress reset!
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 grid gap-4">
        {filtered.map((pattern, idx) => {
          // Calculate progress for this pattern
          const patternCompleted = pattern.problems.filter(pr => !!done[`${pattern.name}:${pr.id}`]).length;
          const patternTotal = pattern.problems.length;
          const patternPct = Math.round((patternCompleted / patternTotal) * 100);
          const isWarmup = pattern.name.includes("Warm-up");
          
          return (
            <section key={pattern.name} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <details className="group">
                <summary className="cursor-pointer select-none px-4 py-2 hover:bg-slate-50">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${isWarmup ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{idx + 1}</span>
                      <h2 className={`text-lg font-bold ${patternCompleted === patternTotal ? 'line-through text-slate-500' : ''}`}>{pattern.name}</h2>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-slate-600">{patternCompleted}/{patternTotal} ({patternPct}%)</span>
                    </div>
                  </div>
                  <div className="mt-2 bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${isWarmup ? 'bg-green-500' : 'bg-red-500'}`}
                      style={{ width: `${patternPct}%` }}
                      title={`${pattern.name} Progress: ${patternPct}%`}
                    />
                  </div>
                </summary>
              <ul className="divide-y divide-slate-100">
                {pattern.problems.map((pr) => {
                  const key = `${pattern.name}:${pr.id}`;
                  const isDone = !!done[key];
                  return (
                    <li key={key} className="flex items-center justify-between gap-3 px-4 py-2">
                      <div className="flex items-center gap-3">
                        <a
                          href={lcLink(pr.id)}
                          target="_blank"
                          rel="noreferrer"
                          className={`font-medium hover:underline ${isDone ? 'line-through text-slate-500' : ''}`}
                          title={`Open LeetCode #${pr.id}`}
                        >
                          #{pr.id} — {pr.title}
                        </a>
                      </div>
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={(e) => setDone((d) => ({ ...d, [key]: e.target.checked }))}
                        className={`h-8 w-8 rounded-full border-2 border-slate-300 cursor-pointer ${isWarmup ? 'accent-green-500 checked:bg-green-500 checked:border-green-500' : 'accent-red-500 checked:bg-red-500 checked:border-red-500'}`}
                        aria-label={`Mark #${pr.id} ${pr.title} as done`}
                      />
                    </li>
                  );
                })}
              </ul>
            </details>
          </section>
          );
        })}
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-10 text-center text-xs text-slate-500">
        Built for focused practice. All problem names © LeetCode.
      </footer>
    </div>
  );
}
