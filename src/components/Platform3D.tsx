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
  selectionColor = "#6633ff",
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
  const getColors = () => {
    if (locked) {
      return {
        top: "#2a2a35",
        topLight: "#35353f",
        topHighlight: "#3a3a45",
        side: "#1f1f28",
        sideDeep: "#15151c",
        ring: "#252530",
        center: "#2d2d38",
        glow: "transparent",
      };
    }
    if (selected) {
      return {
        top: "#4a3a6a",
        topLight: "#5a4a7a",
        topHighlight: "#6a5a8a",
        side: "#3a2a58",
        sideDeep: "#2a1a48",
        ring: "#5040a0",
        center: "#6050b0",
        glow: "rgba(102, 51, 255, 0.4)",
      };
    }
    if (completed) {
      return {
        top: "#3a3a4a",
        topLight: "#454555",
        topHighlight: "#505060",
        side: "#2a2a38",
        sideDeep: "#1a1a28",
        ring: "#303040",
        center: "#404050",
        glow: "transparent",
      };
    }
    // Default/hover states
    if (isHovered) {
      return {
        top: "#555565",
        topLight: "#656575",
        topHighlight: "#707080",
        side: "#454555",
        sideDeep: "#353545",
        ring: "#505060",
        center: "#606070",
        glow: "rgba(102, 51, 255, 0.15)",
      };
    }
    return {
      top: "#4a4a5a",
      topLight: "#5a5a6a",
      topHighlight: "#656575",
      side: "#3a3a48",
      sideDeep: "#2a2a38",
      ring: "#404050",
      center: "#505060",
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
        filter: selected ? `drop-shadow(0 4px 20px ${colors.glow})` :
                isHovered ? `drop-shadow(0 6px 16px rgba(0,0,0,0.4))` : "none",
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
            <stop offset="0%" stopColor={selectionColor} stopOpacity="0.3" />
            <stop offset="15%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="30%" stopColor={selectionColor} stopOpacity="0.95" />
            <stop offset="50%" stopColor={selectionColor} stopOpacity="0.4" />
            <stop offset="70%" stopColor={selectionColor} stopOpacity="0.3" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor={selectionColor} stopOpacity="0.3" />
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
            <stop offset="0%" stopColor={selectionColor} stopOpacity="0.2" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.5" />
            <stop offset="100%" stopColor={selectionColor} stopOpacity="0.2" />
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
            <stop offset="100%" stopColor={locked ? "#101018" : "#121218"} />
          </linearGradient>

          {/* Rim highlight gradient */}
          <linearGradient
            id={`rimGrad-${uniqueId}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>

          {/* Glow filter - enhanced */}
          <filter
            id={`glow-${uniqueId}`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feFlood floodColor={selectionColor} floodOpacity="0.7" />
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
              stdDeviation="10"
              floodColor="#000"
              floodOpacity="0.5"
            />
          </filter>

          {/* Inner shadow for depth */}
          <filter id={`innerShadow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
            <feComponentTransfer in="SourceAlpha">
              <feFuncA type="table" tableValues="1 0" />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="3" />
            <feOffset dx="0" dy="2" result="offsetblur" />
            <feFlood floodColor="#000" floodOpacity="0.4" result="color" />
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
            strokeWidth="2"
          />

          {/* Inner decorative ring */}
          <ellipse
            cx={center}
            cy={center * 0.42}
            rx={50}
            ry={17}
            fill="none"
            stroke={colors.ring}
            strokeWidth="8"
            opacity="0.6"
          />

          {/* Center platform */}
          <ellipse
            cx={center}
            cy={center * 0.42}
            rx={30}
            ry={10}
            fill={colors.center}
          />

          {/* Center highlight */}
          {selected && (
            <ellipse
              cx={center}
              cy={center * 0.40}
              rx={20}
              ry={7}
              fill={selectionColor}
              opacity="0.3"
            >
              <animate
                attributeName="opacity"
                values="0.2;0.4;0.2"
                dur="2s"
                repeatCount="indefinite"
              />
            </ellipse>
          )}
        </g>

        {/* Selection ring with rotating shine - rendered ABOVE platform */}
        {selected && (
          <g style={{ willChange: "transform" }}>
            {/* Outer soft glow */}
            <ellipse
              cx={center}
              cy={center * 0.50}
              rx={125}
              ry={43}
              fill="none"
              stroke={selectionColor}
              strokeWidth="16"
              opacity="0.2"
              filter={`url(#glow-${uniqueId})`}
            />
            {/* Main rotating ring */}
            <ellipse
              cx={center}
              cy={center * 0.50}
              rx={122}
              ry={42}
              fill="none"
              stroke={`url(#rotatingShine-${uniqueId})`}
              strokeWidth="6"
            />
            {/* Inner counter-rotating ring */}
            <ellipse
              cx={center}
              cy={center * 0.50}
              rx={115}
              ry={40}
              fill="none"
              stroke={`url(#rotatingShineInner-${uniqueId})`}
              strokeWidth="2"
              opacity="0.7"
            />
            {/* Innermost thin accent */}
            <ellipse
              cx={center}
              cy={center * 0.50}
              rx={110}
              ry={38}
              fill="none"
              stroke={selectionColor}
              strokeWidth="1"
              opacity="0.5"
            />
          </g>
        )}
      </svg>

      {/* Icon on top - positioned above everything */}
      {icon && (
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 20,
            animation: selected ? "float-gentle 3s ease-in-out infinite" : "none",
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
