import { useId } from "react";

interface Platform3DProps {
  selected?: boolean;
  locked?: boolean;
  completed?: boolean;
  selectionColor?: string;
  size?: number;
  rotationSpeed?: number;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export function Platform3D({
  selected = false,
  locked = false,
  completed = false,
  selectionColor = "#6633ff",
  size = 120,
  rotationSpeed = 3,
  onClick,
  icon,
}: Platform3DProps) {
  const uniqueId = useId().replace(/:/g, "");
  const viewBoxSize = 300;
  const center = viewBoxSize / 2;

  // Colors based on state - adapted for dark theme
  const getColors = () => {
    if (locked) {
      return {
        top: "#2a2a35",
        topLight: "#35353f",
        side: "#1f1f28",
        ring: "#252530",
        center: "#2d2d38",
      };
    }
    if (completed) {
      return {
        top: "#3a3a4a",
        topLight: "#454555",
        side: "#2a2a38",
        ring: "#303040",
        center: "#404050",
      };
    }
    return {
      top: "#4a4a5a",
      topLight: "#5a5a6a",
      side: "#3a3a48",
      ring: "#404050",
      center: "#505060",
    };
  };

  const colors = getColors();

  return (
    <div
      style={{
        width: size,
        height: size * 0.7,
        position: "relative",
        cursor: locked ? "default" : "pointer",
        transition: "transform 0.3s ease",
      }}
      onClick={locked ? undefined : onClick}
      onMouseEnter={(e) => {
        if (!locked) {
          e.currentTarget.style.transform = "scale(1.05)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <svg
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize * 0.7}`}
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        <defs>
          {/* Rotating shiny gradient for selection ring */}
          <linearGradient
            id={`rotatingShine-${uniqueId}`}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={selectionColor} stopOpacity="0.4" />
            <stop offset="20%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="40%" stopColor={selectionColor} stopOpacity="0.9" />
            <stop offset="60%" stopColor={selectionColor} stopOpacity="0.5" />
            <stop offset="100%" stopColor={selectionColor} stopOpacity="0.4" />
            <animateTransform
              attributeName="gradientTransform"
              type="rotate"
              from={`0 ${center} ${center * 0.55}`}
              to={`360 ${center} ${center * 0.55}`}
              dur={`${rotationSpeed}s`}
              repeatCount="indefinite"
            />
          </linearGradient>

          {/* Top gradient */}
          <linearGradient
            id={`topGrad-${uniqueId}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={colors.topLight} />
            <stop offset="100%" stopColor={colors.top} />
          </linearGradient>

          {/* Side gradient */}
          <linearGradient
            id={`sideGrad-${uniqueId}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={colors.side} />
            <stop offset="100%" stopColor={locked ? "#181820" : "#1a1a22"} />
          </linearGradient>

          {/* Glow filter */}
          <filter
            id={`glow-${uniqueId}`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feFlood floodColor={selectionColor} floodOpacity="0.6" />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Drop shadow */}
          <filter
            id={`shadow-${uniqueId}`}
            x="-20%"
            y="-20%"
            width="140%"
            height="160%"
          >
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="8"
              floodColor="#000"
              floodOpacity="0.4"
            />
          </filter>
        </defs>

        {/* Selection ring with rotating shine */}
        {selected && (
          <g>
            {/* Outer glow */}
            <ellipse
              cx={center}
              cy={center * 0.55}
              rx={140}
              ry={48}
              fill="none"
              stroke={selectionColor}
              strokeWidth="12"
              opacity="0.3"
              filter={`url(#glow-${uniqueId})`}
            />
            {/* Main rotating ring */}
            <ellipse
              cx={center}
              cy={center * 0.55}
              rx={138}
              ry={47}
              fill="none"
              stroke={`url(#rotatingShine-${uniqueId})`}
              strokeWidth="8"
            />
            {/* Inner line */}
            <ellipse
              cx={center}
              cy={center * 0.55}
              rx={132}
              ry={45}
              fill="none"
              stroke={selectionColor}
              strokeWidth="1"
              opacity="0.4"
            />
          </g>
        )}

        {/* Platform */}
        <g filter={`url(#shadow-${uniqueId})`}>
          {/* Side/depth */}
          <ellipse
            cx={center}
            cy={center * 0.68}
            rx={100}
            ry={34}
            fill={`url(#sideGrad-${uniqueId})`}
          />
          {/* Top surface */}
          <ellipse
            cx={center}
            cy={center * 0.52}
            rx={100}
            ry={34}
            fill={`url(#topGrad-${uniqueId})`}
          />
          {/* Inner ring */}
          <ellipse
            cx={center}
            cy={center * 0.52}
            rx={70}
            ry={24}
            fill="none"
            stroke={colors.ring}
            strokeWidth="10"
          />
          {/* Center */}
          <ellipse
            cx={center}
            cy={center * 0.52}
            rx={38}
            ry={13}
            fill={colors.center}
          />
        </g>
      </svg>

      {/* Icon on top */}
      {icon && (
        <div
          style={{
            position: "absolute",
            top: "-35%",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
          }}
        >
          {icon}
        </div>
      )}
    </div>
  );
}

// Gem Icon Component - used for selected state
interface GemIconProps {
  color?: string;
  size?: number;
}

export function GemIcon({ color = "#10b981", size = 40 }: GemIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id="gemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <filter id="gemShadow">
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="2"
            floodColor="#000"
            floodOpacity="0.3"
          />
        </filter>
      </defs>
      <g filter="url(#gemShadow)">
        {/* Gem shape */}
        <path d="M20 5 L32 15 L20 35 L8 15 Z" fill="url(#gemGrad)" />
        {/* Top facet */}
        <path d="M20 5 L32 15 L20 18 L8 15 Z" fill="#34d399" />
        {/* Highlight */}
        <path d="M12 14 L20 8 L20 16 Z" fill="#6ee7b7" opacity="0.8" />
        {/* Dark facet */}
        <path d="M20 18 L32 15 L20 35 Z" fill="#059669" />
      </g>
    </svg>
  );
}
