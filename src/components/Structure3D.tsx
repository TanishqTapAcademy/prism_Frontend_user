import { useId, useState } from "react";

interface Structure3DProps {
  label: string;
  isActive?: boolean;
  isCompleted?: boolean;
  /** Show the selection highlight ring */
  selected?: boolean;
  /** Visual size in px for the SVG. Default: 80 */
  size?: number;
  onClick?: () => void;
}

export function Structure3D({
  label,
  isActive: _isActive = false,
  isCompleted = false,
  selected = false,
  size = 80,
  onClick,
}: Structure3DProps) {
  // isActive reserved for future use
  void _isActive;

  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const uniqueId = useId().replace(/:/g, "");

  // Color scheme - matching reference image (darker, cleaner)
  const getColors = () => {
    if (selected) {
      return {
        // Selected state - slightly brighter
        tier1Top: "#4a4a52",
        tier1Front: "#3a3a42",
        tier1Side: "#2a2a32",
        tier2Top: "#5a5a62",
        tier2Front: "#4a4a52",
        tier2Side: "#3a3a42",
        tier3Top: "#6a6a72",
        tier3Front: "#5a5a62",
        tier3Side: "#4a4a52",
        accent: "#f5a623",
        glow: "rgba(245, 166, 35, 0.5)",
      };
    }
    if (isCompleted) {
      return {
        tier1Top: "#454550",
        tier1Front: "#353540",
        tier1Side: "#252530",
        tier2Top: "#505058",
        tier2Front: "#404048",
        tier2Side: "#303038",
        tier3Top: "#5a5a62",
        tier3Front: "#4a4a52",
        tier3Side: "#3a3a42",
        accent: "#6633ff",
        glow: "transparent",
      };
    }
    // Default: Muted gray like reference
    return {
      tier1Top: "#3a3a42",
      tier1Front: "#2a2a32",
      tier1Side: "#1a1a22",
      tier2Top: "#4a4a52",
      tier2Front: "#3a3a42",
      tier2Side: "#2a2a32",
      tier3Top: "#5a5a62",
      tier3Front: "#4a4a52",
      tier3Side: "#3a3a42",
      accent: "#f5a623",
      glow: "transparent",
    };
  };

  const colors = getColors();
  const height = Math.round(size * 1.1);
  const labelMaxWidth = Math.round(size * 1.5);

  return (
    <div
      className="flex flex-col items-center gap-3 cursor-pointer select-none"
      style={{
        transition: "transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), filter 0.25s ease",
        transform: isPressed
          ? "scale(0.94) translateY(2px)"
          : isHovered
          ? "scale(1.06) translateY(-4px)"
          : selected
          ? "scale(1.02)"
          : "scale(1)",
        filter: selected
          ? `drop-shadow(0 8px 24px ${colors.glow})`
          : isHovered
          ? "drop-shadow(0 8px 20px rgba(0,0,0,0.4))"
          : "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
    >
      <svg
        width={size}
        height={height}
        viewBox="0 0 100 110"
        fill="none"
        style={{
          transition: "transform 0.2s ease",
          transform: isHovered ? "translateY(-2px)" : "translateY(0)",
          overflow: "visible",
        }}
      >
        <defs>
          {/* Golden gradient for rhombus ring */}
          <linearGradient
            id={`ringGradient-${uniqueId}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#d4920f" />
            <stop offset="25%" stopColor="#f5b833" />
            <stop offset="50%" stopColor="#ffd466" />
            <stop offset="75%" stopColor="#f5b833" />
            <stop offset="100%" stopColor="#d4920f" />
          </linearGradient>

          {/* Inner highlight gradient */}
          <linearGradient
            id={`innerHighlight-${uniqueId}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#ffe088" />
            <stop offset="50%" stopColor="#fff4cc" />
            <stop offset="100%" stopColor="#ffe088" />
          </linearGradient>

          {/* Glow filter */}
          <filter id={`glow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feFlood floodColor="#f5a623" floodOpacity="0.6" />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ============================================
            SELECTION RING - RHOMBUS AT BASE (BEHIND STRUCTURE)
            ============================================ */}
        {selected && (
          <g filter={`url(#glow-${uniqueId})`}>
            {/* Outer glow rhombus */}
            <path
              d="M50 60 L95 80 L50 100 L5 80 Z"
              fill="none"
              stroke="#f5a623"
              strokeWidth="8"
              strokeLinejoin="round"
              opacity="0.3"
            />
            {/* Main golden rhombus ring */}
            <path
              d="M50 62 L92 80 L50 98 L8 80 Z"
              fill="none"
              stroke={`url(#ringGradient-${uniqueId})`}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Inner highlight */}
            <path
              d="M50 65 L88 80 L50 95 L12 80 Z"
              fill="none"
              stroke={`url(#innerHighlight-${uniqueId})`}
              strokeWidth="1.5"
              strokeLinejoin="round"
              opacity="0.7"
            />
          </g>
        )}

        {/* ============================================
            3D STRUCTURE - SITS ON TOP OF RING
            ============================================ */}

        {/* TIER 1 - Bottom (largest) - More rectangular/cubic */}
        {/* Top face */}
        <path
          d="M15 68 L50 82 L85 68 L50 54 Z"
          fill={colors.tier1Top}
        />
        {/* Front face */}
        <path
          d="M15 68 L50 82 L50 90 L15 76 Z"
          fill={colors.tier1Front}
        />
        {/* Side face */}
        <path
          d="M85 68 L50 82 L50 90 L85 76 Z"
          fill={colors.tier1Side}
        />

        {/* TIER 2 - Middle */}
        {/* Top face */}
        <path
          d="M22 56 L50 68 L78 56 L50 44 Z"
          fill={colors.tier2Top}
        />
        {/* Front face */}
        <path
          d="M22 56 L50 68 L50 74 L22 62 Z"
          fill={colors.tier2Front}
        />
        {/* Side face */}
        <path
          d="M78 56 L50 68 L50 74 L78 62 Z"
          fill={colors.tier2Side}
        />

        {/* TIER 3 - Top (smallest) */}
        {/* Top face */}
        <path
          d="M30 45 L50 55 L70 45 L50 35 Z"
          fill={colors.tier3Top}
        />
        {/* Front face */}
        <path
          d="M30 45 L50 55 L50 60 L30 50 Z"
          fill={colors.tier3Front}
        />
        {/* Side face */}
        <path
          d="M70 45 L50 55 L50 60 L70 50 Z"
          fill={colors.tier3Side}
        />

        {/* Subtle top highlight */}
        <path
          d="M33 45 L50 53 L67 45 L50 37 Z"
          fill="rgba(255,255,255,0.05)"
        />
      </svg>

      {/* Label */}
      <span
        className="text-sm font-medium text-center leading-tight"
        style={{
          color: selected ? "#ffffff" : isCompleted ? "#d0d0d8" : "#9ca3af",
          maxWidth: labelMaxWidth,
          textShadow: selected ? `0 0 12px ${colors.glow}` : "none",
          transition: "color 0.2s ease, text-shadow 0.2s ease",
        }}
      >
        {label}
      </span>
    </div>
  );
}
