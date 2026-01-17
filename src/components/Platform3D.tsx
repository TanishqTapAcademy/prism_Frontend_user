import { useId, useState } from "react";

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
  selectionColor = "#FF8800", // Default to Major Orange for high visibility
  size = 120,
  rotationSpeed = 2.5,
  onClick,
  icon,
}: Platform3DProps) {
  const uniqueId = useId().replace(/:/g, "");
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const viewBoxSize = 300;
  const center = viewBoxSize / 2;

  // Colors based on state - adapted for dark theme with better state differentiation
  // Using user's palette for accents while keeping base dark
  const getColors = () => {
    if (locked) {
      return {
        top: "#1a1a20",
        topLight: "#252530",
        topHighlight: "#2a2a35",
        side: "#101015",
        sideDeep: "#0a0a0e",
        ring: "#1a1a20",
        center: "#1f1f25",
        glow: "transparent",
      };
    }
    if (selected) {
      // Use selectionColor for the platform itself when selected
      return {
        top: "#2a2a35", // Keep platform darkish to let ring pop
        topLight: "#353545",
        topHighlight: "#454555",
        side: "#1a1a25",
        sideDeep: "#101015",
        ring: selectionColor,
        center: selectionColor, // Center dot matches selection
        glow: selectionColor, // Glow matches selection
      };
    }
    if (completed) {
      return {
        top: "#252530",
        topLight: "#303040",
        topHighlight: "#3a3a4a",
        side: "#1a1a25",
        sideDeep: "#101015",
        ring: "#19FF94", // Minor Green for completed
        center: "#19FF94",
        glow: "rgba(25, 255, 148, 0.2)",
      };
    }
    // Default/hover states
    if (isHovered) {
      return {
        top: "#353545",
        topLight: "#454555",
        topHighlight: "#505060",
        side: "#252530",
        sideDeep: "#1a1a20",
        ring: "#6633FF", // Minor Purple for hover
        center: "#505060",
        glow: "rgba(102, 51, 255, 0.25)",
      };
    }
    return {
      top: "#2a2a35",
      topLight: "#353545",
      topHighlight: "#404050",
      side: "#1f1f28",
      sideDeep: "#15151c",
      ring: "#353545",
      center: "#353545",
      glow: "transparent",
    };
  };

  const colors = getColors();

  // Calculate transform based on state
  const getTransform = () => {
    if (isPressed) return "scale(0.96) translateY(2px)";
    if (isHovered) return "scale(1.06) translateY(-3px)";
    if (selected) return "scale(1.02)";
    return "scale(1)";
  };

  return (
    <div
      style={{
        width: size,
        height: size * 0.8,
        position: "relative",
        cursor: locked ? "default" : "pointer",
        transition: "transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), filter 0.3s ease",
        transform: getTransform(),
        filter: selected ? `drop-shadow(0 0 30px ${colors.glow})` : // Stronger glow for visibility
                isHovered ? `drop-shadow(0 6px 20px ${colors.glow})` : "none",
        isolation: "isolate",
      }}
      onClick={locked ? undefined : onClick}
      onMouseEnter={() => {
        if (!locked) setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => {
        if (!locked) setIsPressed(true);
      }}
      onMouseUp={() => setIsPressed(false)}
    >
      <svg
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize * 0.8}`}
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        <defs>
          {/* Rotating shiny gradient for selection ring - smoother gradient */}
          <linearGradient
            id={`rotatingShine-${uniqueId}`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="300"
            y2="0"
          >
            <stop offset="0%" stopColor={selectionColor} stopOpacity="0.1" />
            <stop offset="20%" stopColor={selectionColor} stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="80%" stopColor={selectionColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={selectionColor} stopOpacity="0.1" />
            <animateTransform
              attributeName="gradientTransform"
              type="rotate"
              from={`0 ${center} ${center * 0.5}`}
              to={`360 ${center} ${center * 0.5}`}
              dur={`${rotationSpeed}s`}
              repeatCount="indefinite"
            />
          </linearGradient>

          {/* Counter-rotating gradient for inner ring */}
          <linearGradient
            id={`rotatingShineInner-${uniqueId}`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="300"
            y2="0"
          >
            <stop offset="0%" stopColor={selectionColor} stopOpacity="0.1" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor={selectionColor} stopOpacity="0.1" />
            <animateTransform
              attributeName="gradientTransform"
              type="rotate"
              from={`360 ${center} ${center * 0.5}`}
              to={`0 ${center} ${center * 0.5}`}
              dur={`${rotationSpeed * 1.5}s`}
              repeatCount="indefinite"
            />
          </linearGradient>

          {/* Top gradient - multi-layered for stage look */}
          <linearGradient
            id={`topGrad-${uniqueId}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={colors.topHighlight} />
            <stop offset="40%" stopColor={colors.topLight} />
            <stop offset="100%" stopColor={colors.top} />
          </linearGradient>

          {/* Side gradient - deeper for 3D effect */}
          <linearGradient
            id={`sideGrad-${uniqueId}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={colors.side} />
            <stop offset="60%" stopColor={colors.sideDeep} />
            <stop offset="100%" stopColor={locked ? "#050508" : "#08080c"} />
          </linearGradient>

          {/* Rim highlight gradient */}
          <linearGradient
            id={`rimGrad-${uniqueId}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
          </linearGradient>

          {/* Glow filter - enhanced */}
          <filter
            id={`glow-${uniqueId}`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="8" result="blur" />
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
            height="180%"
          >
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="12"
              floodColor="#000"
              floodOpacity="0.6"
            />
          </filter>

          {/* Inner shadow for depth */}
          <filter id={`innerShadow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
            <feComponentTransfer in="SourceAlpha">
              <feFuncA type="table" tableValues="1 0" />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="4" />
            <feOffset dx="0" dy="2" result="offsetblur" />
            <feFlood floodColor="#000" floodOpacity="0.5" result="color" />
            <feComposite in2="offsetblur" operator="in" />
            <feComposite in2="SourceAlpha" operator="in" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode />
            </feMerge>
          </filter>
        </defs>

        {/* Platform/Stage - 3 tiers for depth */}
        <g filter={`url(#shadow-${uniqueId})`}>
          {/* Bottom tier - largest, deepest */}
          <ellipse
            cx={center}
            cy={center * 0.72}
            rx={105}
            ry={36}
            fill={colors.sideDeep}
          />
          <ellipse
            cx={center}
            cy={center * 0.62}
            rx={105}
            ry={36}
            fill={`url(#sideGrad-${uniqueId})`}
          />

          {/* Middle tier */}
          <ellipse
            cx={center}
            cy={center * 0.58}
            rx={90}
            ry={31}
            fill={colors.side}
          />
          <ellipse
            cx={center}
            cy={center * 0.50}
            rx={90}
            ry={31}
            fill={`url(#topGrad-${uniqueId})`}
          />

          {/* Top tier - smallest, brightest */}
          <ellipse
            cx={center}
            cy={center * 0.48}
            rx={70}
            ry={24}
            fill={colors.top}
          />
          <ellipse
            cx={center}
            cy={center * 0.42}
            rx={70}
            ry={24}
            fill={`url(#topGrad-${uniqueId})`}
            filter={`url(#innerShadow-${uniqueId})`}
          />

          {/* Rim highlight on top */}
          <ellipse
            cx={center}
            cy={center * 0.42}
            rx={70}
            ry={24}
            fill="none"
            stroke={`url(#rimGrad-${uniqueId})`}
            strokeWidth="1.5"
          />

          {/* Inner decorative ring */}
          <ellipse
            cx={center}
            cy={center * 0.42}
            rx={50}
            ry={17}
            fill="none"
            stroke={colors.ring}
            strokeWidth={selected ? "3" : "2"}
            opacity="0.8"
          />

          {/* Center platform */}
          <ellipse
            cx={center}
            cy={center * 0.42}
            rx={30}
            ry={10}
            fill={colors.center}
            opacity={selected ? 0.8 : 0.3}
          />
        </g>

        {/* Selection ring with rotating shine - rendered ABOVE platform */}
        {selected && (
          <g style={{ willChange: "transform" }}>
            {/* Outer soft glow */}
            <ellipse
              cx={center}
              cy={center * 0.50}
              rx={130}
              ry={45}
              fill="none"
              stroke={selectionColor}
              strokeWidth="20"
              opacity="0.15"
              filter={`url(#glow-${uniqueId})`}
            />
            {/* Main rotating ring */}
            <ellipse
              cx={center}
              cy={center * 0.50}
              rx={125}
              ry={43}
              fill="none"
              stroke={`url(#rotatingShine-${uniqueId})`}
              strokeWidth="4"
            />
            {/* Inner counter-rotating ring */}
            <ellipse
              cx={center}
              cy={center * 0.50}
              rx={118}
              ry={41}
              fill="none"
              stroke={`url(#rotatingShineInner-${uniqueId})`}
              strokeWidth="1"
              opacity="0.9"
            />
          </g>
        )}
      </svg>

      {/* Icon on top - positioned above everything */}
      {icon && (
        <div
          style={{
            position: "absolute",
            top: "-25%", // Lift icon slightly higher
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 20,
            animation: selected ? "float-gentle 3s ease-in-out infinite" : "none",
            filter: selected ? `drop-shadow(0 0 15px ${selectionColor})` : "none", // Add glow to icon when selected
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

export function GemIcon({ color = "#FF8800", size = 40 }: GemIconProps) {
    const uniqueId = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id={`gemGrad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor={color} />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
        <filter id={`gemShadow-${uniqueId}`}>
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="3"
            floodColor={color}
            floodOpacity="0.5"
          />
        </filter>
      </defs>
      <g filter={`url(#gemShadow-${uniqueId})`}>
        {/* Gem shape */}
        <path d="M20 5 L32 15 L20 35 L8 15 Z" fill={`url(#gemGrad-${uniqueId})`} />
        {/* Top facet */}
        <path d="M20 5 L32 15 L20 18 L8 15 Z" fill="rgba(255,255,255,0.4)" />
        {/* Highlight */}
        <path d="M12 14 L20 8 L20 16 Z" fill="#FFFFFF" opacity="0.9" />
        {/* Dark facet */}
        <path d="M20 18 L32 15 L20 35 Z" fill="rgba(0,0,0,0.2)" />
      </g>
    </svg>
  );
}
