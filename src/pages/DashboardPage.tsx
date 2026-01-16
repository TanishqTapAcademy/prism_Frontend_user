import { Structure3D } from "../components/Structure3D";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { dsaCourse } from "../data/dsaCourse";
// Remove Switch from antd import if not used, or keep if needed elsewhere
// import { Switch } from "antd"; 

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

/**
 * TYPE 1: "Isometric" 4-turn zigzag.
 * Think of it as 3 intermediate corner points before reaching `next`.
 *
 * Adjust these knobs to change the shape:
 * - `p1.xOffsetFromCurrentPx`: first corner left/right from the current point (negative = left)
 * - `p1.yOffsetFromCurrentDy`: first corner up/down as a fraction of dy (negative = up)
 * - `p2.xOffsetFromP1Px`: second corner relative to p1 (negative = further left)
 * - `p2.yOffsetFromCurrentDy`: second corner up/down as a fraction of dy (positive = down)
 * - `p3.xOffsetFromNextDx`: third corner relative to the next point, as a fraction of `absDx = abs(next.x - current.x)` (0.5 = 50% to the screen-right)
 * - `p3.xOffsetFromNextPx`: third corner relative to the next point, in px (fine-tune after Dx)
 * - `p3.yOffsetFromCurrentPx`: third corner absolute vertical offset from current (positive = down)
 */
const TYPE1_TUNING = {
  p1: { xOffsetFromCurrentPx: -75, yOffsetFromCurrentDy: -0.25 },
  p2: { xOffsetFromP1Px: -155, yOffsetFromCurrentDy: 0.25 },
  // 0.5 = move p3 right by ~50% of the horizontal distance between current and next (always screen-right)
  p3: { xOffsetFromNextDx: 0.5, xOffsetFromNextPx: 0, yOffsetFromCurrentPx: 130 },
} as const;

/**
 * TYPE 2: Two-turn zigzag (2 intermediate corner points before reaching `next`).
 *
 * Knobs:
 * - `p1.xOffsetFromCurrentPx`: first corner left/right from current (negative = left)
 * - `p1.yOffsetFromCurrentDy`: first corner down/up as a fraction of dy (positive = down)
 * - `p2.xOffsetFromNextPx`: second corner left/right from next (negative = left)
 * - `p2.yOffsetFromCurrentDy`: second corner down/up as a fraction of dy, anchored from current.y
 */
const TYPE2_TUNING = {
  p1: { xOffsetFromCurrentPx: -175, yOffsetFromCurrentDy: 0.54 },
  p2: { xOffsetFromNextPx: -70, yOffsetFromCurrentDy: 1.28 },
} as const;

/**
 * TYPE 3: Two-turn zigzag (mirrored).
 *
 * Knobs:
 * - `p1.xOffsetFromCurrentPx`: first corner left/right from current (positive = right)
 * - `p1.yOffsetFromCurrentDy`: first corner up/down as a fraction of dy (negative = up)
 * - `p2.xOffsetFromNextPx`: second corner left/right from next (positive = right)
 * - `p2.yOffsetFromCurrentDy`: second corner up/down as a fraction of dy, anchored from current.y
 */
const TYPE3_TUNING = {
  p1: { xOffsetFromCurrentPx: 55, yOffsetFromCurrentDy: -0.16 },
  p2: { xOffsetFromNextPx: 125, yOffsetFromCurrentDy: 0.57 },
} as const;

/**
 * TYPE 4: Two-turn connector (replaces the old straight segment).
 *
 * Shape: current → p1 → p2 → next (2 corners).
 * By default this makes a clean “┐└” style via a shared mid-Y.
 */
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
  }, [pathMode, state.view, mainNodes, state.detailNodes]); // Re-run when mode/view/data changes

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

  const progressCompleted = currentNodes.filter((n) => n.completed).length;
  const progressTotal = currentNodes.length;
  const progressPct =
    progressTotal > 0 ? Math.round((progressCompleted / progressTotal) * 100) : 0;

  const infoCardKey = `${pathMode}-${state.view}-${state.activeMainNodeId ?? "none"}`;

  const getInfoArriveStyle = (delayMs: number) => {
    if (state.isTransitioning) return undefined;
    return {
      opacity: 0,
      animationName: "fade-in-up",
      animationDuration: "0.85s",
      animationTimingFunction: "ease-out",
      animationFillMode: "forwards" as const,
      animationDelay: `${delayMs}ms`,
    };
  };

  return (
    <div className="min-h-screen w-full bg-bg-base flex">
      {/* Path Toggle Control */}
      <div className="fixed top-4 right-4 z-50 bg-[#1a1a2e] p-4 rounded-xl border border-white/10 shadow-xl flex items-center gap-3">
        <span className="text-white text-sm font-medium">Path Style:</span>
        <div className="flex bg-white/10 p-1 rounded-lg">
          <button 
            onClick={() => setPathMode("curved")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
              pathMode === "curved" ? "bg-primary text-white" : "text-text-muted hover:text-white"
            }`}
          >
            Option 1 (Curved)
          </button>
          <button 
            onClick={() => setPathMode("straight")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
              pathMode === "straight" ? "bg-primary text-white" : "text-text-muted hover:text-white"
            }`}
          >
            Option 2 (Custom)
          </button>
        </div>
      </div>

      {/* Back button for current option detail view */}
      {state.view === "detail" && (
        <button
          onClick={handleBackToMain}
          disabled={state.isTransitioning}
          className="fixed top-6 left-6 z-50 flex items-center gap-2 text-text-secondary hover:text-white transition-colors duration-200"
          style={{ opacity: state.isTransitioning ? 0.6 : 1 }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </button>
      )}

      {/* LEFT PANEL - Fixed Card (40% width) */}
      <div className="w-[40%] h-screen fixed left-0 top-0 p-8 pt-16 flex items-start justify-center">
         {/* ... (rest of left panel content same as before) ... */}
         {/* Card Container - Bigger */}
        <div
          className="w-full max-w-[420px] bg-[#1a1a2e] rounded-3xl p-8 border border-white/10 shadow-2xl"
          style={{
            opacity: state.isTransitioning ? 0 : 1,
            transform: state.isTransitioning
              ? "translateX(-18px) translateY(6px) scale(0.98)"
              : "translateX(0) translateY(0) scale(1)",
            transitionProperty: "opacity, transform",
            transitionDuration: "700ms",
            transitionTimingFunction: "ease",
            // Slight delay so it “arrives” alongside the path/nodes rather than before them
            transitionDelay: state.isTransitioning ? "0ms" : "140ms",
          }}
        >
          <div key={infoCardKey}>
            {/* Icon */}
            <div
              className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center text-4xl mb-5"
              style={getInfoArriveStyle(0)}
            >
              💡
            </div>

            {/* Category & Level */}
            <div className="flex items-center gap-3 mb-4" style={getInfoArriveStyle(80)}>
              <span className="text-sm font-semibold text-primary tracking-wider">
                {pathMode === "curved" ? "OPTION 1" : "OPTION 2"}
              </span>
              <span className="text-sm text-text-muted">•</span>
              <span className="text-sm text-text-muted tracking-wider">
                {state.view === "main"
                  ? "PHASES"
                  : "TOPICS"}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-white mb-3" style={getInfoArriveStyle(140)}>
              {state.view === "main"
                ? dsaCourse.title
                : activeMainNode?.label ?? "Phase"}
            </h2>

            {/* Description */}
            <p
              className="text-base text-text-secondary leading-relaxed mb-8"
              style={getInfoArriveStyle(220)}
            >
              {state.view === "main"
                ? "Click any phase on the right to open its topics with animation."
                : selectedDetailNode
                ? `Current step: ${selectedDetailNode.label}`
                : "Loading path..."}
            </p>

            {/* Progress */}
            <div className="space-y-3" style={getInfoArriveStyle(300)}>
              <div className="flex justify-between text-base">
                <span className="text-text-muted">Progress</span>
                <span className="text-white font-medium">
                  {progressCompleted} / {progressTotal} topics
                </span>
              </div>
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Continue Button */}
            <button
              className="w-full mt-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold text-lg rounded-xl transition-colors"
              onClick={state.view === "detail" ? handleBackToMain : undefined}
              style={getInfoArriveStyle(380)}
            >
              {state.view === "detail" ? "Back to Subjects" : "Continue Learning"}
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - Learning Path (60% width, offset by 40%) */}
      <div className="w-[60%] ml-[40%] min-h-screen py-1 px-9">
        {/* Diagonal Zigzag Pattern - Continues */}
        <div className="flex flex-col gap-2 relative" ref={containerRef}>
          {/* Connecting Path */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            style={{ overflow: "visible" }}
          >
            <defs>
              {/* Golden gradient for active path */}
              <linearGradient id="goldenPathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f5a623" />
                <stop offset="50%" stopColor="#f7b84c" />
                <stop offset="100%" stopColor="#e09410" />
              </linearGradient>
              {/* Glow filter for golden path */}
              <filter id="goldenGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feFlood floodColor="#f5a623" floodOpacity="0.5" />
                <feComposite in2="blur" operator="in" />
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Background path (darker/wider) */}
            <path
              key={`full-bg-${fullTraceSeed}`}
              d={pathD}
              fill="none"
              stroke="#2a2a35"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="path-arrive"
              style={{
                strokeDasharray: `${Math.max(1, fullPathLength)}`,
                strokeDashoffset: `${Math.max(1, fullPathLength)}`,
                animationDuration: ANIM.pathArriveDurationS,
              }}
            />
            {/* Foreground path (lighter/thinner) */}
            <path
              ref={fullPathRef}
              key={`full-fg-${fullTraceSeed}`}
              d={pathD}
              fill="none"
              stroke="#4a4a5a"
              strokeWidth="2"
              strokeDasharray={pathMode === "straight" ? "0" : "8 8"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-50 path-arrive"
              style={{
                strokeDasharray: `${Math.max(1, fullPathLength)}`,
                strokeDashoffset: `${Math.max(1, fullPathLength)}`,
                animationDuration: ANIM.pathArriveDurationS,
              }}
            />

            {/* Completed trace (purple) */}
            {completedPathD ? (
              <path
                key={traceSeed}
                ref={completedPathRef}
                d={completedPathD}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="path-trace opacity-95"
                style={{
                  strokeDasharray: `${Math.max(1, completedPathLength)}`,
                  strokeDashoffset: `${Math.max(1, completedPathLength)}`,
                  animationDuration: ANIM.completedTraceDurationS,
                }}
              />
            ) : null}
          </svg>
          
          {currentNodes.map((node, index) => {
            const isVisible = state.visibleNodes.includes(node.id);
            const isSelected = state.selectedNodeId === node.id;
            const isActive = index === activeNodeIndex;

            // Handle node click - select first, then drill in on double click or after delay
            const handleNodeClick = () => {
              // Always update selection first
              setState(prev => ({ ...prev, selectedNodeId: node.id }));

              // If already selected, drill down immediately
              if (isSelected) {
                if (state.view === "main") handleOpenDetailDirect(node.id);
                else handleContinueDetail(node.id);
              }
            };

            return (
            <div
              key={node.id}
              className="flex relative z-10"
              style={{
                paddingLeft: getPosition(index),
                cursor: "pointer",
              }}
              onClick={handleNodeClick}
              onDoubleClick={() => {
                if (state.view === "main") handleOpenDetailDirect(node.id);
                else handleContinueDetail(node.id);
              }}
            >
              {/* IMPORTANT:
                 We measure the path using this wrapper element. It must NOT be transformed,
                 otherwise getBoundingClientRect will "move" during animations and the SVG path
                 will appear to jump up/down. */}
              <div data-node-target="true">
                <div
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible
                      ? `translateY(0) scale(${isSelected ? 1.03 : 1})`
                      : "translateY(18px) scale(0.92)",
                    transition: `opacity ${ANIM.nodeFadeMs}ms ease, transform ${ANIM.nodeFadeMs}ms cubic-bezier(0.34, 1.56, 0.64, 1)`,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                >
                  <Structure3D
                    label={node.label}
                    isCompleted={node.completed}
                    isActive={isActive}
                    selected={isSelected}
                    size={120}
                    onClick={handleNodeClick}
                  />
                </div>
              </div>
            </div>
          )})}
        </div>
      </div>
    </div>
  );
}
