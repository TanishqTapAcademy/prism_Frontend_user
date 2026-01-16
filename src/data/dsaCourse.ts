export type DsaTopic = {
  id: string;
  title: string;
};

export type DsaPhase = {
  id: string;
  phaseNumber: number;
  title: string;
  topics: DsaTopic[];
};

export type DsaCourse = {
  id: string;
  title: string;
  phases: DsaPhase[];
};

export const dsaCourse: DsaCourse = {
  id: "dsa-course",
  title: "Finalized DSA Course",
  phases: [
    {
      id: "phase-0",
      phaseNumber: 0,
      title: "Foundations",
      topics: [
        { id: "p0-1", title: "Problem-solving mindset for DSA" },
        { id: "p0-2", title: "Time & Space Complexity (Big-O)" },
        { id: "p0-3", title: "Constraints-based decision making" },
        { id: "p0-4", title: "Recursion fundamentals" },
        { id: "p0-5", title: "Call stack & recursion tree" },
        { id: "p0-6", title: "Basic math for DSA" },
      ],
    },
    {
      id: "phase-1",
      phaseNumber: 1,
      title: "Arrays & Strings",
      topics: [
        { id: "p1-1", title: "Arrays (1D, 2D)" },
        { id: "p1-2", title: "Strings & character arrays" },
        { id: "p1-3", title: "Array traversal techniques" },
        { id: "p1-4", title: "Frequency counting" },
        { id: "p1-5", title: "Prefix sum" },
        { id: "p1-6", title: "Difference array (intro)" },
        { id: "p1-7", title: "Built-in sorting usage" },
      ],
    },
    {
      id: "phase-2",
      phaseNumber: 2,
      title: "Two Pointers & Sliding Window",
      topics: [
        { id: "p2-1", title: "Two pointer technique" },
        { id: "p2-2", title: "Fixed size sliding window" },
        { id: "p2-3", title: "Variable size sliding window" },
        { id: "p2-4", title: "Subarray & substring problems" },
        { id: "p2-5", title: "Window + hashing patterns" },
      ],
    },
    {
      id: "phase-3",
      phaseNumber: 3,
      title: "Hashing",
      topics: [
        { id: "p3-1", title: "HashMap fundamentals" },
        { id: "p3-2", title: "HashSet fundamentals" },
        { id: "p3-3", title: "Counting & grouping" },
        { id: "p3-4", title: "Prefix sum + hashing" },
        { id: "p3-5", title: "Duplicate & cycle detection" },
        { id: "p3-6", title: "Top-K frequency problems" },
      ],
    },
    {
      id: "phase-4",
      phaseNumber: 4,
      title: "Linked Lists",
      topics: [
        { id: "p4-1", title: "Singly linked list" },
        { id: "p4-2", title: "Doubly linked list (concept)" },
        { id: "p4-3", title: "Fast & slow pointer technique" },
        { id: "p4-4", title: "Reverse linked list" },
        { id: "p4-5", title: "Cycle detection" },
        { id: "p4-6", title: "Merge & intersection problems" },
      ],
    },
    {
      id: "phase-5",
      phaseNumber: 5,
      title: "Stack & Queue",
      topics: [
        { id: "p5-1", title: "Stack fundamentals" },
        { id: "p5-2", title: "Queue & Deque" },
        { id: "p5-3", title: "Valid parentheses" },
        { id: "p5-4", title: "Min stack" },
        { id: "p5-5", title: "Monotonic stack" },
        { id: "p5-6", title: "Monotonic queue" },
      ],
    },
    {
      id: "phase-6",
      phaseNumber: 6,
      title: "Recursion & Backtracking",
      topics: [
        { id: "p6-1", title: "Recursion patterns" },
        { id: "p6-2", title: "Subsets" },
        { id: "p6-3", title: "Combinations" },
        { id: "p6-4", title: "Permutations" },
        { id: "p6-5", title: "Backtracking framework" },
        { id: "p6-6", title: "Constraint-based recursion" },
      ],
    },
    {
      id: "phase-7",
      phaseNumber: 7,
      title: "Trees",
      topics: [
        { id: "p7-1", title: "Binary tree basics" },
        { id: "p7-2", title: "Tree traversals (DFS)" },
        { id: "p7-3", title: "Level order traversal (BFS)" },
        { id: "p7-4", title: "Height, depth & diameter" },
        { id: "p7-5", title: "Path-based problems" },
        { id: "p7-6", title: "Lowest common ancestor" },
        { id: "p7-7", title: "Binary Search Tree (BST)" },
      ],
    },
  ],
};

