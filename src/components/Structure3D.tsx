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
  onDoubleClick?: () => void;
}

export function Structure3D({
  label,
  isActive: _isActive = false,
  isCompleted = false,
  selected = false,
  size = 80,
  onClick,
  onDoubleClick,
}: Structure3DProps) {
  // isActive reserved for future use
  void _isActive;

  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const uniqueId = useId().replace(/:/g, "");

  // Updated Gradients - "Linear/Vercel" Style
  // Dark metallic slate for default, Vibrant gradients for Active/Completed
  const getFill = (face: "Top" | "Front" | "Side") => {
    if (selected) return `url(#gradSelected${face}-${uniqueId})`;
    if (isCompleted) return `url(#gradCompleted${face}-${uniqueId})`;
    return `url(#gradDefault${face}-${uniqueId})`;
  };

  const height = Math.round(size * 1.1);
  const labelMaxWidth = Math.round(size * 1.5);

  return (
    <div
      className="flex flex-col items-center gap-4 cursor-pointer select-none group"
      style={{
        transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: isPressed
          ? "scale(0.95) translateY(2px)"
          : isHovered
          ? "scale(1.05) translateY(-4px)"
          : selected
          ? "scale(1.02)"
          : "scale(1)",
      }}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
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
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* --- DEFAULT STATE (Deep Zinc Metal) --- */}
          <linearGradient
            id={`gradDefaultTop-${uniqueId}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#3f3f46" />
            <stop offset="100%" stopColor="#27272a" />
          </linearGradient>
          <linearGradient
            id={`gradDefaultFront-${uniqueId}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#27272a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
          <linearGradient
            id={`gradDefaultSide-${uniqueId}`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>

          {/* --- SELECTED STATE (Golden Amber) --- */}
          <linearGradient
            id={`gradSelectedTop-${uniqueId}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient
            id={`gradSelectedFront-${uniqueId}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient
            id={`gradSelectedSide-${uniqueId}`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>

          {/* --- COMPLETED STATE (Success Cyan/Emerald) --- */}
          <linearGradient
            id={`gradCompletedTop-${uniqueId}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient
            id={`gradCompletedFront-${uniqueId}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient
            id={`gradCompletedSide-${uniqueId}`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#047857" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>

          <filter
            id={`glow-${uniqueId}`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feFlood
              floodColor={
                selected ? "#F59E0B" : isCompleted ? "#10B981" : "#27272a"
              }
              floodOpacity={selected ? "0.6" : "0.3"}
            />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* SELECTION INDICATOR */}
        {(selected || isHovered) && (
          <g filter={`url(#glow-${uniqueId})`}>
            <path
              d="M50 62 L92 80 L50 98 L8 80 Z"
              fill="none"
              stroke={selected ? "#F59E0B" : "rgba(255,255,255,0.2)"}
              strokeWidth="2"
              strokeOpacity={selected ? 1 : 0.5}
            />
          </g>
        )}

        {/* TIER 1 (Bottom) */}
        <path
          d="M15 68 L50 82 L85 68 L50 54 Z"
          fill={getFill("Top")}
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
        />
        <path
          d="M15 68 L50 82 L50 90 L15 76 Z"
          fill={getFill("Front")}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.5"
        />
        <path
          d="M85 68 L50 82 L50 90 L85 76 Z"
          fill={getFill("Side")}
          stroke="rgba(0,0,0,0.3)"
          strokeWidth="0.5"
        />

        {/* TIER 2 (Middle) */}
        <path
          d="M22 56 L50 68 L78 56 L50 44 Z"
          fill={getFill("Top")}
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
        />
        <path
          d="M22 56 L50 68 L50 74 L22 62 Z"
          fill={getFill("Front")}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.5"
        />
        <path
          d="M78 56 L50 68 L50 74 L78 62 Z"
          fill={getFill("Side")}
          stroke="rgba(0,0,0,0.3)"
          strokeWidth="0.5"
        />

        {/* TIER 3 (Top) */}
        <path
          d="M30 45 L50 55 L70 45 L50 35 Z"
          fill={getFill("Top")}
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.5"
        />
        <path
          d="M30 45 L50 55 L50 60 L30 50 Z"
          fill={getFill("Front")}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.5"
        />
        <path
          d="M70 45 L50 55 L50 60 L70 50 Z"
          fill={getFill("Side")}
          stroke="rgba(0,0,0,0.3)"
          strokeWidth="0.5"
        />

        {/* Highlights */}
        <path
          d="M30 45 L50 35 L70 45"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
        />
      </svg>

      <div className="flex flex-col items-center">
        <span
          className={`text-xs font-semibold tracking-wide text-center uppercase mb-1 ${
            selected
              ? "text-primary"
              : isCompleted
              ? "text-success"
              : "text-zinc-500"
          }`}
        >
          {isCompleted ? "Completed" : selected ? "In Progress" : "Pending"}
        </span>
        <span
          className="text-sm font-medium text-center leading-tight transition-all duration-300"
          style={{
            color: selected ? "#ffffff" : isCompleted ? "#e4e4e7" : "#71717a",
            maxWidth: labelMaxWidth,
            textShadow: selected ? "0 0 20px rgba(245, 166, 35, 0.4)" : "none",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
