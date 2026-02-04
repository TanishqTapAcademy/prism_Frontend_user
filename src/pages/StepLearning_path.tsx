import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { 
  Layers, 
  Star,
  Zap,
  Box,
  Search,
  Network
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ImmersivePlatform3D } from "@/components/ImmersivePlatform3D";
import { QACourseCard } from "@/components/QACourseCard";
import {
  Icon0,
  Icon1,
  Icon2,
  Icon3,
  Icon7,
  Icon10,
  Icon11,
  Icon12,
  Icon13,
  Icon4R,
  Icon5P,
  Icon6B,
  Icon9B
} from '../assets/svg';

// --- Types ---

const stripTailwindSizeClasses = (className?: string) => {
  if (!className) return undefined;
  return className
    .replace(/\bw-[^\s]+/g, "")
    .replace(/\bh-[^\s]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
};

// Export this type so other files can use it if needed
export type NodeStatus = "locked" | "unlocked" | "completed" | "current";

export interface LearningNode {
  id: string;
  title: string;
  description: string;
  duration: string;
  xp: number;
  status: NodeStatus;
  icon: React.ReactNode;
  color: string;
}

// --- Mock Data ---

const LEARNING_NODES: LearningNode[] = [
  {
    id: "node-1",
    title: "Problem Solving Foundations",
    description:
      "Learn how to think algorithmically. Understand problem breakdown, patterns, and basic mathematical reasoning for DSA.",
    duration: "1h 00m",
    xp: 100,
    status: "completed",
    icon: <img src={Icon0} className="w-64 h-64 object-contain" />,
    color: "#3B82F6", // Blue
  },
  {
    id: "node-2",
    title: "Time & Space Complexity",
    description:
      "Understand Big-O notation, time complexity, space complexity, and how to analyze algorithm efficiency.",
    duration: "1h 30m",
    xp: 150,
    status: "completed",
    icon: <img src={Icon1} className="w-64 h-64 object-contain" />,
    color: "#8B5CF6", // Violet
  },
  {
    id: "node-3",
    title: "Arrays",
    description:
      "Learn array fundamentals, traversal techniques, prefix sums, frequency counting, and common interview patterns.",
    duration: "2h 00m",
    xp: 200,
    status: "completed",
    icon: <img src={Icon2} className="w-64 h-64 object-contain" />,
    color: "#F59E0B", // Amber
  },
  {
    id: "node-4",
    title: "Strings",
    description:
      "Master string manipulation, character arrays, hashing basics, and substring problem patterns.",
    duration: "1h 45m",
    xp: 250,
    status: "completed",
    icon: <img src={Icon10} className="w-64 h-64 object-contain" />,
    color: "#10B981", // Emerald
  },
  {
    id: "node-5",
    title: "Two Pointers Technique",
    description:
      "Solve problems efficiently using left-right pointers. Learn classic array and string pointer patterns.",
    duration: "1h 30m",
    xp: 300,
    status: "completed",
    icon: <img src={Icon13} className="w-64 h-64 object-contain" />,
    color: "#EC4899", // Pink
  },
  {
    id: "node-6",
    title: "Sliding Window",
    description:
      "Handle subarray and substring problems using fixed and variable sliding window techniques.",
    duration: "1h 45m",
    xp: 350,
    status: "current",
    icon: <img src={Icon9B} className="w-64 h-64 object-contain" />,
    color: "#06B6D4", // Cyan
  },
  {
    id: "node-7",
    title: "Hashing",
    description:
      "Learn HashMaps and HashSets for fast lookup, frequency counting, duplicates, and prefix sum optimizations.",
    duration: "2h 00m",
    xp: 400,
    status: "unlocked",
    icon: <img src={Icon5P} className="w-64 h-64 object-contain" />,
    color: "#6366F1", // Indigo
  },
  {
    id: "node-8",
    title: "Linked Lists",
    description:
      "Understand singly and doubly linked lists, reversal, cycle detection, and fast–slow pointer techniques.",
    duration: "2h 15m",
    xp: 450,
    status: "unlocked",
    icon: <img src={Icon4R} className="w-64 h-64 object-contain" />,
    color: "#F43F5E", // Rose
  },
  {
    id: "node-9",
    title: "Stacks",
    description:
      "Understand stack fundamentals, LIFO behavior, and solve classic problems like valid parentheses and min stack.",
    duration: "1h 45m",
    xp: 500,
    status: "unlocked",
    icon: <img src={Icon11} className="w-64 h-64 object-contain" />,
    color: "#22C55E", // Green
  },
  {
    id: "node-10",
    title: "Queues & Deques",
    description:
      "Learn queue operations, deque usage, and solve sliding window maximum and scheduling problems.",
    duration: "1h 30m",
    xp: 550,
    status: "unlocked",
    icon: <img src={Icon6B} className="w-64 h-64 object-contain" />,
    color: "#0EA5E9", // Sky Blue
  },
  {
    id: "node-11",
    title: "Recursion Fundamentals",
    description:
      "Learn recursion basics, call stack behavior, base cases, and how problems break into subproblems.",
    duration: "2h 00m",
    xp: 600,
    status: "locked",
    icon: <img src={Icon7} className="w-64 h-64 object-contain" />,
    color: "#A855F7", // Purple
  },
  {
    id: "node-12",
    title: "Backtracking",
    description:
      "Explore decision trees using backtracking. Solve subsets, permutations, combinations, and constraint problems.",
    duration: "2h 15m",
    xp: 650,
    status: "locked",
    icon: <img src={Icon3} className="w-64 h-64 object-contain" />,
    color: "#F97316", // Orange
  },
  {
    id: "node-13",
    title: "Trees",
    description:
      "Learn tree structures, DFS traversals, height, depth, diameter, and path-based problems.",
    duration: "2h 30m",
    xp: 700,
    status: "locked",
    icon: <img src={Icon12} className="w-64 h-64 object-contain" />,
    color: "#14B8A6", // Teal
  },
  {
    id: "node-14",
    title: "Binary Search Trees",
    description:
      "Understand BST properties, insertion, deletion, LCA, and search operations.",
    duration: "1h 45m",
    xp: 750,
    status: "locked",
    icon: <Network className="text-white w-6 h-6" />,
    color: "#4338CA", // Indigo 700
  },
  {
    id: "node-15",
    title: "Heaps & Priority Queues",
    description:
      "Learn min-heap, max-heap, heapify, top-K problems, and median in data stream.",
    duration: "2h 00m",
    xp: 800,
    status: "locked",
    icon: <Star className="text-white w-6 h-6" />,
    color: "#B45309", // Amber 700
  },
  {
    id: "node-16",
    title: "Sorting Algorithms",
    description:
      "Understand sorting fundamentals including selection, insertion, merge sort, and quick sort concepts.",
    duration: "2h 15m",
    xp: 850,
    status: "locked",
    icon: <Box className="text-white w-6 h-6" />,
    color: "#EF4444", // Red
  },
  {
    id: "node-17",
    title: "Binary Search Techniques",
    description:
      "Master classic binary search, lower & upper bounds, and binary search on answer problems.",
    duration: "1h 45m",
    xp: 900,
    status: "locked",
    icon: <Search className="text-white w-6 h-6" />,
    color: "#1D4ED8", // Blue 700
  },
  {
    id: "node-18",
    title: "Greedy Algorithms",
    description:
      "Learn how to make optimal local choices. Solve interval scheduling, resource allocation, and coin problems.",
    duration: "2h 00m",
    xp: 950,
    status: "locked",
    icon: <Zap className="text-white w-6 h-6" />,
    color: "#65A30D", // Lime 600
  },
  {
    id: "node-19",
    title: "Dynamic Programming",
    description:
      "Learn how to solve complex problems by reusing results of overlapping subproblems. Covers memoization, tabulation, 1D & 2D DP, and classic interview patterns.",
    duration: "3h 00m",
    xp: 1000,
    status: "locked",
    icon: <Layers className="text-white w-6 h-6" />,
    color: "#0F766E", // Deep Teal
  }
];

// --- Components ---



const StepLearning_path = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    LEARNING_NODES.find(n => n.status === "current")?.id || LEARNING_NODES[0].id
  );
  const [isSolid, setIsSolid] = useState(false);
  
  const selectedNode = LEARNING_NODES.find(n => n.id === selectedNodeId) || LEARNING_NODES[0];
  const rightPanelRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Lock page scroll so only the right panel scrolls.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevOverscrollBehavior = document.body.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.overscrollBehavior = prevOverscrollBehavior;
    };
  }, []);

  // Auto-focus the selected node in the right scroll panel (center it even if already visible).
  useEffect(() => {
    const el = nodeRefs.current[selectedNodeId];
    if (!el) return;

    const raf = requestAnimationFrame(() => {
      const containerNow = rightPanelRef.current;
      if (!containerNow) {
        el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
        return;
      }

      const cRect = containerNow.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      const containerCenterY = cRect.top + cRect.height / 2;
      const elementCenterY = eRect.top + eRect.height / 2;
      const deltaY = elementCenterY - containerCenterY;

      // Scroll the container so the element's center aligns with container center.
      // (Using scrollTo ensures re-centering even when already visible.)
      if (Math.abs(deltaY) > 2) {
        containerNow.scrollTo({ top: containerNow.scrollTop + deltaY, behavior: "smooth" });
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [selectedNodeId]);

  return (
    <div className="min-h-screen w-full bg-transparent text-white overflow-hidden relative font-sans selection:bg-blue-500/30">
      
      <div className="max-w-7xl mx-auto h-screen pt-6 lg:pt-8 pb-0 flex flex-col lg:flex-row relative z-10">
        
        {/* LEFT PANEL - Fixed Info Card */}
        <div className="lg:w-[50%] h-full p-4 lg:p-4 flex flex-col relative order-2 lg:order-1 pointer-events-none lg:pointer-events-auto">
          <QACourseCard 
            id={selectedNode.id}
            className="justify-start pl-4 lg:pl-0"
            title={selectedNode.title}
            description={selectedNode.description}
            icon={selectedNode.icon}
            // Mock data for tasks/projects since they aren't in LearningNode yet
            tasksCount={Math.floor(selectedNode.xp * 1.5)} 
            projectsCount={Math.max(1, Math.floor(selectedNode.xp / 100))}
            progress={selectedNode.status === 'completed' ? 100 : selectedNode.status === 'current' ? 35 : 0}
            color={selectedNode.status === 'completed' ? '#10B981' : selectedNode.color}
            locked={selectedNode.status === 'locked'}
            isSolid={isSolid}
          />
        </div>

        {/* RIGHT PANEL - Scrollable Path */}
        <div
          ref={rightPanelRef}
          className="lg:w-[55%] pt-6 h-full overflow-y-auto overflow-x-hidden no-scrollbar order-1 lg:order-2 relative"
        >

          {/* Toggle Control - Top Right */}
          <div className="sticky top-0 z-50 flex justify-end px-4 md:px-20 py-2 pointer-events-auto">
             <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10">
              <span className="text-[10px] uppercase font-bold tracking-wider text-white/50 pl-2">Style</span>
              <button
                onClick={() => setIsSolid(!isSolid)}
                className="relative flex items-center bg-white/10 rounded-full p-1 cursor-pointer hover:bg-white/20 transition-colors"
              >
                <div className="flex items-center gap-2 px-1">
                  <span className={cn("text-xs transition-colors", !isSolid ? "text-white" : "text-white/40")}>Gradient</span>
                  <div className={cn(
                    "w-8 h-4 bg-white/20 rounded-full relative transition-colors",
                    isSolid && "bg-blue-500/50"
                  )}>
                    <motion.div 
                      className="absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full shadow-sm"
                      animate={{ x: isSolid ? 16 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </div>
                  <span className={cn("text-xs transition-colors", isSolid ? "text-white" : "text-white/40")}>Solid</span>
                </div>
              </button>
            </div>
          </div>

          {/* The Path Container */}
          <div className="relative pt-0 pb-16 px-4 md:px-20 min-h-full flex flex-col items-center">
            
            <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 w-full max-w-lg relative">
              {LEARNING_NODES.map((node, index) => {
                const isEven = index % 2 === 0;
                const isSelected = selectedNodeId === node.id;
                
                return (
                  <div 
                    key={node.id} 
                    ref={(el) => {
                      nodeRefs.current[node.id] = el;
                    }}
                    className={cn(
                      "relative flex items-center w-full transition-all duration-500 ease-in-out",
                      isEven ? "justify-start" : "justify-end"
                    )}
                  >
                    {/* Node Container */}
                    <motion.div
                      className="relative z-10 flex flex-col items-center gap-4 group cursor-pointer"
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      // NOTE: Avoid negative rootMargin here; it can keep the last item
                      // "out of view" on initial paint (especially after refresh at bottom),
                      // so it stays invisible until a tiny scroll happens.
                      viewport={{ once: true, margin: "0px 0px 160px 0px" }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      {/* Platform */}
                      <div className={cn(
                        "relative transition-transform duration-500",
                        isSelected ? "scale-110" : "group-hover:scale-105"
                      )}>
                        <ImmersivePlatform3D
                          selected={isSelected}
                          completed={node.status === 'completed'}
                          locked={node.status === 'locked'}
                          selectionColor={node.color}
                          size={165}
                          icon={
                            React.isValidElement(node.icon) ? (
                              <div
                                className={cn(
                                  "transition-all duration-300",
                                  // Use arbitrary values so Tailwind config can't block it.
                                  isSelected ? "w-[115px] h-[115px]" : "w-[86px] h-[86px]"
                                )}
                              >
                                {React.cloneElement(
                                  node.icon as React.ReactElement<{ className?: string }>,
                                  {
                                    className: cn(
                                      "w-full h-full object-contain",
                                      isSelected ? "text-white" : "text-white/70",
                                      stripTailwindSizeClasses(
                                        (node.icon as React.ReactElement<{ className?: string }>)
                                          .props.className
                                      )
                                    ),
                                  }
                                )}
                              </div>
                            ) : (
                              node.icon
                            )
                          }
                          onClick={() => setSelectedNodeId(node.id)}
                        />
                      </div>

                      {/* Label - Positioned opposite to the zigzag direction or below on mobile */}
                      <motion.div 
                        className={cn(
                          "absolute top-1/2 -translate-y-1/2 w-48 transition-all duration-300 pointer-events-none",
                          // Logic: 
                          // Left Nodes (isEven): Always Text Right (Inner style) -> "left-[110%] text-left"
                          // Right Nodes (!isEven): Controlled by toggle
                          //    If inner: Text Left -> "right-[110%] text-right"
                          //    If outer: Text Right -> "left-[110%] text-left"
                          isEven 
                            ? "left-[110%] text-left" 
                            : "right-[110%] text-right",
                          "hidden md:block" // Hide on mobile, show on md+
                        )}
                        animate={{
                          opacity: isSelected ? 1 : 0.5,
                          x: isSelected 
                            ? (isEven 
                                ? 10 
                                : -10)
                            : 0,
                          scale: isSelected ? 1.05 : 1
                        }}
                      >
                        <h3 className={cn(
                          "text-lg font-bold leading-tight mb-1",
                          isSelected ? "text-white" : "text-white/50"
                        )}>
                          {node.title}
                        </h3>
                        <p className="text-xs text-white/30 font-mono">
                          Chapter {index + 1}
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepLearning_path;
