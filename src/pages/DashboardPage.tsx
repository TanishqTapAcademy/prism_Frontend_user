import { Structure3D } from "../components/Structure3D";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { dsaCourse } from "../data/dsaCourse";

type DashboardNode = { id: string; label: string; completed: boolean };

const initialMainNodes: DashboardNode[] = dsaCourse.phases.map((phase) => ({
  id: phase.id,
  label: `Phase ${phase.phaseNumber}: ${phase.title}`,
  completed: false,
}));

// Zigzag pattern: 25% → 45% → 70% → 50% (repeats every 4)
// startOffset controls which position to begin from (0-3)
const START_OFFSET = 3; // Start from position 4 (50%)

const getPosition = (index: number): string => {
  const pattern = ["25%", "45%", "70%", "50%"];
  return pattern[(index + START_OFFSET) % 4];
};

type Point = { x: number; y: number };

/**
 * Path tuning
 * - All values are in pixels unless noted otherwise.
 * - `...Dy` values are multipliers of `dy = next.y - current.y` (so they scale with vertical spacing).
 */
const DEBUG_PATH = false;

const TYPE1_TUNING = {
  p1: { xOffsetFromCurrentPx: -75, yOffsetFromCurrentDy: -0.25 },
  p2: { xOffsetFromP1Px: -155, yOffsetFromCurrentDy: 0.25 },
  // 0.5 = move p3 right by ~50% of the horizontal distance between current and next (always screen-right)
  p3: { xOffsetFromNextDx: 0.5, xOffsetFromNextPx: 0, yOffsetFromCurrentPx: 130 },
} as const;

const TYPE2_TUNING = {
  p1: { xOffsetFromCurrentPx: -175, yOffsetFromCurrentDy: 0.54 },
  p2: { xOffsetFromNextPx: -70, yOffsetFromCurrentDy: 1.28 },
} as const;

const TYPE3_TUNING = {
  p1: { xOffsetFromCurrentPx: 55, yOffsetFromCurrentDy: -0.16 },
  p2: { xOffsetFromNextPx: 125, yOffsetFromCurrentDy: 0.57 },
} as const;

const TYPE4_TUNING = {
  // 0.5 = halfway between current.y and next.y
  mid: { yOffsetFromCurrentDy: 0.5 },
  // Optional horizontal nudges
  p1: { xOffsetFromCurrentPx: 0.7 },
  p2: { xOffsetFromNextPx: 0.7 },
} as const;

const buildStraightPath = (points: Point[], segmentCount: number): string => {
  if (points.length < 2 || segmentCount < 1) return "";

  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < segmentCount; i++) {
    const current = points[i];
    const next = points[i + 1];
    const stepIndex = i % 4;

    if (stepIndex === 0) {
      // TYPE 1: Isometric Zigzag (4 Turns)
      const dy = next.y - current.y;
      const dx = next.x - current.x;
      const absDx = Math.abs(dx);

      const p1: Point = {
        x: current.x + TYPE1_TUNING.p1.xOffsetFromCurrentPx,
        y: current.y + dy * TYPE1_TUNING.p1.yOffsetFromCurrentDy,
      };
      const p2: Point = {
        x: p1.x + TYPE1_TUNING.p2.xOffsetFromP1Px,
        y: current.y + dy * TYPE1_TUNING.p2.yOffsetFromCurrentDy,
      };
      const p3: Point = {
        x:
          next.x +
          absDx * (TYPE1_TUNING.p3.xOffsetFromNextDx ?? 0) +
          (TYPE1_TUNING.p3.xOffsetFromNextPx ?? 0),
        y: current.y + TYPE1_TUNING.p3.yOffsetFromCurrentPx,
      };

      if (DEBUG_PATH) {
        console.log({ stepIndex, current, next, dy, p1, p2, p3, TYPE1_TUNING });
      }

      d += ` L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} L ${next.x} ${next.y}`;
    } else if (stepIndex === 1) {
      // TYPE 2: Two-Turn Zigzag
      const dy = next.y - current.y;

      const p1: Point = {
        x: current.x + TYPE2_TUNING.p1.xOffsetFromCurrentPx,
        y: current.y + dy * TYPE2_TUNING.p1.yOffsetFromCurrentDy,
      };
      const p2: Point = {
        x: next.x + TYPE2_TUNING.p2.xOffsetFromNextPx,
        y: current.y + dy * TYPE2_TUNING.p2.yOffsetFromCurrentDy,
      };

      if (DEBUG_PATH) {
        console.log({ stepIndex, current, next, dy, p1, p2, TYPE2_TUNING });
      }

      d += ` L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${next.x} ${next.y}`;
    } else if (stepIndex === 2) {
      // TYPE 3: Two-Turn Zigzag (mirrored)
      const dy = next.y - current.y;

      const p1: Point = {
        x: current.x + TYPE3_TUNING.p1.xOffsetFromCurrentPx,
        y: current.y + dy * TYPE3_TUNING.p1.yOffsetFromCurrentDy,
      };
      const p2: Point = {
        x: next.x + TYPE3_TUNING.p2.xOffsetFromNextPx,
        y: current.y + dy * TYPE3_TUNING.p2.yOffsetFromCurrentDy,
      };

      if (DEBUG_PATH) {
        console.log({ stepIndex, current, next, dy, p1, p2, TYPE3_TUNING });
      }

      d += ` L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${next.x} ${next.y}`;
    } else {
      // TYPE 4: Two-turn connector
      const dy = next.y - current.y;
      const midY = current.y + dy * TYPE4_TUNING.mid.yOffsetFromCurrentDy;

      const p1: Point = {
        x: current.x + TYPE4_TUNING.p1.xOffsetFromCurrentPx,
        y: midY,
      };
      const p2: Point = {
        x: next.x + TYPE4_TUNING.p2.xOffsetFromNextPx,
        y: midY,
      };

      if (DEBUG_PATH) {
        console.log({ stepIndex, current, next, dy, midY, p1, p2, TYPE4_TUNING });
      }

      d += ` L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${next.x} ${next.y}`;
    }
  }

  return d;
};

const buildCurvedPath = (points: Point[], segmentCount: number): string => {
  if (points.length < 2 || segmentCount < 1) return "";

  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < segmentCount; i++) {
    const current = points[i];
    const next = points[i + 1];

    const cp1x = current.x;
    const cp1y = current.y + (next.y - current.y) * 0.5;
    const cp2x = next.x;
    const cp2y = current.y + (next.y - current.y) * 0.5;

    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
  }

  return d;
};

const buildDetailNodes = (phaseId: string): DashboardNode[] => {
  const phase = dsaCourse.phases.find((p) => p.id === phaseId);
  if (!phase) return [];
  return phase.topics.map((topic) => ({
    id: topic.id,
    label: topic.title,
    completed: false,
  }));
};

export function DashboardPage() {
  const ANIM = {
    nodeRevealStartMs: 260,
    nodeRevealStaggerMs: 140,
    nodeFadeMs: 560,
    transitionOutMs: 150,
    transitionSwitchMs: 520,
    transitionInStartMs: 680,
    transitionEndMs: 1150,
    pathArriveDurationS: "2.2s",
    completedTraceDurationS: "3.4s",
  } as const;

  const containerRef = useRef<HTMLDivElement>(null);
  const fullPathRef = useRef<SVGPathElement | null>(null);
  const completedPathRef = useRef<SVGPathElement | null>(null);

  const [mainNodes] = useState<DashboardNode[]>(initialMainNodes);

  type ModeState = {
    view: "main" | "detail";
    detailNodes: DashboardNode[] | null;
    selectedNodeId: string | null;
    activeMainNodeId: string | null;
    visibleNodes: string[];
    isTransitioning: boolean;
  };

  // Default to first node selected
  const firstNodeId = initialMainNodes[0]?.id ?? null;

  const [curvedState, setCurvedState] = useState<ModeState>({
    view: "main",
    detailNodes: null,
    selectedNodeId: firstNodeId,
    activeMainNodeId: null,
    visibleNodes: [],
    isTransitioning: false,
  });

  const [straightState, setStraightState] = useState<ModeState>({
    view: "main",
    detailNodes: null,
    selectedNodeId: firstNodeId,
    activeMainNodeId: null,
    visibleNodes: [],
    isTransitioning: false,
  });

  const [pathD, setPathD] = useState("");
  const [completedPathD, setCompletedPathD] = useState("");
  const [fullPathLength, setFullPathLength] = useState(0);
  const [completedPathLength, setCompletedPathLength] = useState(0);
  const [traceSeed, setTraceSeed] = useState(0);
  const [fullTraceSeed, setFullTraceSeed] = useState(0);

  const [pathMode, setPathMode] = useState<"curved" | "straight">("straight");

  const state = pathMode === "curved" ? curvedState : straightState;
  const setState = pathMode === "curved" ? setCurvedState : setStraightState;

  const currentNodes: DashboardNode[] =
    state.view === "main" ? mainNodes : state.detailNodes ?? [];

  const activeNodeIndex = (() => {
    const idx = currentNodes.findIndex((n) => !n.completed);
    return idx === -1 ? Math.max(0, currentNodes.length - 1) : idx;
  })();

  const lastCompletedNodeIndex = currentNodes.reduce((acc, node, idx) => {
    return node.completed ? idx : acc;
  }, -1);

  // Re-trigger the trace animation when switching modes (and once on initial mount)
  useEffect(() => {
    setTraceSeed((s) => s + 1);
  }, [pathMode]);

  // Initial reveal per mode (keeps options isolated but both functional)
  useEffect(() => {
    if (pathMode === "curved") {
      setCurvedState((s) => ({
        ...s,
        visibleNodes:
          s.visibleNodes.length > 0 ? s.visibleNodes : initialMainNodes.map((n) => n.id),
      }));
      return;
    }

    setStraightState((s) => ({
      ...s,
      visibleNodes:
        s.visibleNodes.length > 0 ? s.visibleNodes : initialMainNodes.map((n) => n.id),
    }));
  }, [pathMode]);

  // Staggered reveal (both options) so transitions feel consistent.
  useEffect(() => {
    setState((prev) => ({ ...prev, visibleNodes: [] }));
    const timers: ReturnType<typeof setTimeout>[] = [];

    currentNodes.forEach((node, index) => {
      const t = setTimeout(() => {
        setState((prev) => ({ ...prev, visibleNodes: [...prev.visibleNodes, node.id] }));
      }, ANIM.nodeRevealStartMs + index * ANIM.nodeRevealStaggerMs);
      timers.push(t);
    });

    return () => {
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathMode, state.view, mainNodes, state.detailNodes]);

  useLayoutEffect(() => {
    if (!completedPathD || !completedPathRef.current) {
      setCompletedPathLength(0);
      return;
    }

    const len = completedPathRef.current.getTotalLength();
    const safeLen = Number.isFinite(len) ? len : 0;
    setCompletedPathLength(safeLen);

    // Restart animation once we know the real length (prevents "no animation" on first load)
    if (safeLen > 0) setTraceSeed((s) => s + 1);
  }, [completedPathD]);

  useLayoutEffect(() => {
    if (!pathD || !fullPathRef.current) {
      setFullPathLength(0);
      return;
    }

    const len = fullPathRef.current.getTotalLength();
    const safeLen = Number.isFinite(len) ? len : 0;
    setFullPathLength(safeLen);

    // Restart the "path arriving" animation when path changes
    if (safeLen > 0) setFullTraceSeed((s) => s + 1);
  }, [pathD]);

  useEffect(() => {
    const updatePath = () => {
      if (!containerRef.current) return;
      
      const container = containerRef.current;
      const nodeElements = container.querySelectorAll('[data-node-target="true"]');

      // Gather points for all modes
      const points: Point[] = [];

      nodeElements.forEach((el) => {
        // IMPORTANT:
        // The label text sits below the icon, so measuring the whole container makes the
        // path go through/behind the text (because the "center" shifts downward).
        // We instead measure the SVG icon itself to keep the path aligned to the icon.
        const svg = (el as HTMLElement).querySelector("svg");
        const rect = svg ? svg.getBoundingClientRect() : el.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        
        // Calculate center relative to the container
        const x = rect.left - containerRect.left + rect.width / 2;
        // Move the connection point slightly upward so the path avoids the label below.
        // NOTE: Option 2 (straight/custom) looks too “lifted” with a large offset,
        // so we keep a smaller offset there and a slightly larger one for Option 1.
        const yOffset = pathMode === "straight" ? -12 : -36;
        const y = rect.top - containerRect.top + rect.height / 2 + yOffset;
        
        points.push({ x, y });
      });

      if (points.length < 2) return;

      const totalSegments = points.length - 1;
      const completedSegments = Math.min(lastCompletedNodeIndex, totalSegments);

      if (pathMode === "straight") {
        const fullD = buildStraightPath(points, totalSegments);
        setPathD(fullD);

        const completedD =
          completedSegments >= 1 ? buildStraightPath(points, completedSegments) : "";
        setCompletedPathD(completedD);
        return;
      }

      const fullD = buildCurvedPath(points, totalSegments);
      setPathD(fullD);

      const completedD =
        completedSegments >= 1 ? buildCurvedPath(points, completedSegments) : "";
      setCompletedPathD(completedD);
    };

    updatePath();
    window.addEventListener("resize", updatePath);
    const timer = setTimeout(updatePath, 100);

    return () => {
      window.removeEventListener("resize", updatePath);
      clearTimeout(timer);
    };
  }, [pathMode, state.view, mainNodes, state.detailNodes, state.visibleNodes]); // Re-run when mode/view/data changes

  // Restart trace any time we switch between main/detail in Option 1
  useEffect(() => {
    setTraceSeed((s) => s + 1);
    setFullTraceSeed((s) => s + 1);
  }, [pathMode, state.view]);

  const handleOpenDetailDirect = (nodeId: string) => {
    if (state.isTransitioning) return;

    const mainNode = mainNodes.find((n) => n.id === nodeId);
    if (!mainNode) return;

    const nextDetail = buildDetailNodes(mainNode.id);

    setState((prev) => ({ ...prev, isTransitioning: true }));

    // Animate out current nodes
    setTimeout(() => {
      setState((prev) => ({ ...prev, visibleNodes: [] }));
    }, ANIM.transitionOutMs);

    // Switch data/view
    setTimeout(() => {
      setState((prev) => ({
        ...prev,
        activeMainNodeId: mainNode.id,
        detailNodes: nextDetail,
        view: "detail",
        selectedNodeId: nextDetail[0]?.id ?? null,
      }));
    }, ANIM.transitionSwitchMs);

    // Animate in new nodes
    setTimeout(() => {
      nextDetail.forEach((n, idx) => {
        setTimeout(() => {
          setState((prev) => ({ ...prev, visibleNodes: [...prev.visibleNodes, n.id] }));
        }, idx * ANIM.nodeRevealStaggerMs);
      });
    }, ANIM.transitionInStartMs);

    setTimeout(() => {
      setState((prev) => ({ ...prev, isTransitioning: false }));
    }, ANIM.transitionEndMs);
  };

  const handleBackToMain = () => {
    if (state.isTransitioning) return;
    if (state.view !== "detail") return;

    setState((prev) => ({ ...prev, isTransitioning: true }));
    setTimeout(
      () => setState((prev) => ({ ...prev, visibleNodes: [] })),
      ANIM.transitionOutMs
    );

    setTimeout(() => {
      setState((prev) => ({
        ...prev,
        view: "main",
        detailNodes: null,
        selectedNodeId: prev.activeMainNodeId,
      }));
    }, ANIM.transitionSwitchMs);

    setTimeout(() => {
      mainNodes.forEach((n, idx) => {
        setTimeout(() => {
          setState((prev) => ({ ...prev, visibleNodes: [...prev.visibleNodes, n.id] }));
        }, idx * ANIM.nodeRevealStaggerMs);
      });
    }, ANIM.transitionInStartMs);

    setTimeout(
      () => setState((prev) => ({ ...prev, isTransitioning: false })),
      ANIM.transitionEndMs
    );
  };

  const handleContinueDetail = (nodeId: string) => {
    if (state.view !== "detail") return;
    if (state.isTransitioning) return;

    setState((prev) => {
      if (!prev.detailNodes) return prev;
      const updated = prev.detailNodes.map((n) =>
        n.id === nodeId ? { ...n, completed: true } : n
      );
      const next = updated.find((n) => !n.completed) ?? updated[updated.length - 1];
      return {
        ...prev,
        detailNodes: updated,
        selectedNodeId: next?.id ?? null,
      };
    });
  };

  const activeMainNode = state.activeMainNodeId
    ? mainNodes.find((n) => n.id === state.activeMainNodeId) ?? null
    : null;
  const selectedDetailNode =
    state.view === "detail" && state.detailNodes && state.selectedNodeId
      ? state.detailNodes.find((n) => n.id === state.selectedNodeId) ?? null
      : null;

  const currentProgressNodes = currentNodes; // Using current nodes for progress calculation
  const progressCompleted = currentProgressNodes.filter((n) => n.completed).length;
  const progressTotal = currentProgressNodes.length;
  const progressPct =
    progressTotal > 0 ? Math.round((progressCompleted / progressTotal) * 100) : 0;

  const getInfoArriveStyle = (delayMs: number) => {
    if (state.isTransitioning) return undefined;
    return {
      opacity: 0,
      animationName: "fade-in-up",
      animationDuration: "0.85s",
      animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      animationFillMode: "forwards" as const,
      animationDelay: `${delayMs}ms`,
    };
  };

  return (
    <div className="min-h-screen w-full bg-bg-base text-zinc-300 font-sans flex overflow-hidden relative selection:bg-primary selection:text-black">
      
      {/* Ambient Background Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Right Controls */}
      <div className="fixed top-6 right-8 z-50 flex items-center gap-4">
         {/* Mode Switcher */}
        <div className="glass-panel p-1 rounded-lg flex gap-1">
          {(['curved', 'straight'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setPathMode(mode)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-300 ${
                pathMode === mode 
                  ? "bg-zinc-800 text-white shadow-lg border border-zinc-700" 
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
              }`}
            >
              {mode === 'curved' ? 'Organic' : 'Technical'}
            </button>
          ))}
        </div>
      </div>

      {state.view === "detail" && (
        <button
          onClick={handleBackToMain}
          disabled={state.isTransitioning}
          className="fixed top-8 left-8 z-50 group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors duration-200"
          style={{ opacity: state.isTransitioning ? 0 : 1 }}
        >
          <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-zinc-600 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
          </div>
          <span className="text-sm font-medium tracking-wide">Back to Roadmap</span>
        </button>
      )}

      {/* LEFT PANEL */}
      <div className="w-[38%] h-screen fixed left-0 top-0 p-8 flex items-center justify-center z-40">
        <div
          className="w-full max-w-[440px] glass-panel rounded-3xl p-10 shadow-2xl relative overflow-hidden"
          style={{
            opacity: state.isTransitioning ? 0 : 1,
            transform: state.isTransitioning ? "scale(0.95) translateY(10px)" : "scale(1) translateY(0)",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: state.isTransitioning ? "0ms" : "100ms",
          }}
        >
           {/* Decorative top sheen */}
           <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

          <div key={`${pathMode}-${state.view}-${state.activeMainNodeId}`}>
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700/50 flex items-center justify-center text-2xl mb-8 shadow-inner" style={getInfoArriveStyle(0)}>
              {state.view === "main" ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              )}
            </div>

            {/* Header */}
            <div className="flex flex-col gap-2 mb-6" style={getInfoArriveStyle(100)}>
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase bg-primary/10 text-primary border border-primary/20">
                  {state.view === "main" ? "Module View" : "Deep Dive"}
                </span>
              </div>
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400 tracking-tight">
                {state.view === "main" ? dsaCourse.title : activeMainNode?.label.split(":")[1] || "Phase"}
              </h2>
            </div>

            {/* Description */}
            <p className="text-base text-zinc-400 leading-relaxed mb-10 font-light" style={getInfoArriveStyle(200)}>
              {state.view === "main"
                ? "Master the fundamental building blocks of software engineering. Navigate through the phases on the right to begin your journey."
                : selectedDetailNode
                ? `Focusing on ${selectedDetailNode.label}. Complete this step to unlock the next concept in the sequence.`
                : "Select a topic to begin."}
            </p>

            {/* Progress Bar */}
            <div className="space-y-4 mb-10" style={getInfoArriveStyle(300)}>
              <div className="flex justify-between items-end text-sm">
                <span className="text-zinc-500 font-medium">Progress</span>
                <span className="text-zinc-200 font-mono">{progressPct}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-orange-500 shadow-[0_0_10px_rgba(245,166,35,0.5)] transition-all duration-700 ease-out" 
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Action Button */}
            <button
              className="group relative w-full py-4 bg-zinc-100 hover:bg-white text-black font-semibold text-sm tracking-wide rounded-xl transition-all overflow-hidden"
              onClick={state.view === "detail" ? handleBackToMain : undefined}
              style={getInfoArriveStyle(400)}
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="relative z-10 flex items-center justify-center gap-2">
                {state.view === "detail" ? "Return to Overview" : "Start Learning"}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - GRAPH */}
      <div className="w-[62%] ml-[38%] min-h-screen py-20 px-12 relative">
         {/* Grid Pattern Background for Right Panel */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] pointer-events-none"></div>

        <div className="flex flex-col gap-16 relative" ref={containerRef}>
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
               <filter id="pathGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                  </feMerge>
              </filter>
            </defs>

            {/* Base Track (Dark Grey) */}
            <path
              d={pathD}
              fill="none"
              stroke="#27272a"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-700 ease-out"
            />
            
            {/* Dashed Guide (Subtle White) */}
            <path
              ref={fullPathRef}
              d={pathD}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Path arriving (subtle draw-in) */}
            {pathD && fullPathLength > 0 && (
              <path
                key={fullTraceSeed}
                d={pathD}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="path-arrive"
                style={{
                  strokeDasharray: Math.max(1, fullPathLength),
                  strokeDashoffset: Math.max(1, fullPathLength),
                  animationDuration: ANIM.pathArriveDurationS,
                }}
              />
            )}

            {/* Completed / Active Trace (Glowing) */}
            {completedPathD && (
              <path
                key={traceSeed}
                ref={completedPathRef}
                d={completedPathD}
                fill="none"
                stroke="url(#pathGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#pathGlow)"
                className="path-trace"
                style={{
                  strokeDasharray: Math.max(1, completedPathLength),
                  strokeDashoffset: Math.max(1, completedPathLength),
                  animationDuration: ANIM.completedTraceDurationS,
                }}
              />
            )}
          </svg>

          {/* NODES */}
          {currentNodes.map((node, index) => {
            const isVisible = state.visibleNodes.includes(node.id);
            const isSelected = state.selectedNodeId === node.id;
            const isActive = index === activeNodeIndex;
            return (
              <div
                key={node.id}
                className="flex relative z-10"
                style={{ paddingLeft: getPosition(index) }}
              >
                <div data-node-target="true" className="relative group">
                  <div
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? `translateY(0) scale(${isSelected ? 1 : 1})` : "translateY(20px) scale(0.9)",
                      transition: `opacity ${ANIM.nodeFadeMs}ms ease, transform ${ANIM.nodeFadeMs}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                    }}
                  >
                    <Structure3D
                      label={node.label}
                      isCompleted={node.completed}
                      isActive={isActive}
                      selected={isSelected}
                      size={100} // Slightly smaller, crisper
                      onClick={() => {
                        setState((prev) => ({ ...prev, selectedNodeId: node.id }));
                      }}
                      onDoubleClick={() => {
                        setState((prev) => ({ ...prev, selectedNodeId: node.id }));
                        if (state.view === "main") handleOpenDetailDirect(node.id);
                        else handleContinueDetail(node.id);
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
