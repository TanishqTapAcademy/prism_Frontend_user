import { useState } from "react";

interface Structure3DProps {
  label: string;
  isActive?: boolean;
  isCompleted?: boolean;
  onClick?: () => void;
}

export function Structure3D({
  label,
  isActive = false,
  isCompleted = false,
  onClick,
}: Structure3DProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Colors adapted for dark theme
  const colors = isCompleted
    ? {
        // Completed: Bright purple/violet tones
        baseDark: "#4a3a8a",
        baseMid: "#5a4a9a",
        baseLight: "#6a5aaa",
        topDark: "#7055cc",
        topMid: "#8066dd",
        topLight: "#9077ee",
      }
    : {
        // Not completed: Muted gray tones
        baseDark: "#3a3a4a",
        baseMid: "#4a4a5a",
        baseLight: "#5a5a6a",
        topDark: "#5a5a6a",
        topMid: "#6a6a7a",
        topLight: "#7a7a8a",
      };

  // Active state gets a glow effect
  const glowColor = isActive ? "rgba(102, 51, 255, 0.4)" : "transparent";

  return (
    <div
      className="flex flex-col items-center gap-2 cursor-pointer select-none"
      style={{
        transition: "transform 0.2s ease",
        transform: isPressed
          ? "scale(0.95)"
          : isHovered
          ? "scale(1.08)"
          : "scale(1)",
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
        width={80}
        height={75}
        viewBox="0 0 100 95"
        fill="none"
        style={{
          transition: "transform 0.15s ease, filter 0.2s ease",
          transform: isHovered ? "translateY(-3px)" : "translateY(0)",
          filter: isActive ? `drop-shadow(0 0 12px ${glowColor})` : "none",
        }}
      >
        {/* Shadow ellipse */}
        <ellipse
          cx="50"
          cy="85"
          rx="30"
          ry="7"
          fill="rgba(0,0,0,0.3)"
        />
        
        {/* Bottom layer (largest) */}
        <path d="M12 60 L50 80 L88 60 L50 40 Z" fill={colors.baseLight} />
        <path d="M12 60 L50 80 L50 72 L12 52 Z" fill={colors.baseDark} />
        <path d="M88 60 L50 80 L50 72 L88 52 Z" fill={colors.baseMid} />
        
        {/* Middle layer */}
        <path d="M18 50 L50 68 L82 50 L50 32 Z" fill={colors.baseLight} />
        <path d="M18 50 L50 68 L50 60 L18 42 Z" fill={colors.baseDark} />
        <path d="M82 50 L50 68 L50 60 L82 42 Z" fill={colors.baseMid} />
        
        {/* Top layer (smallest) */}
        <path d="M26 40 L50 55 L74 40 L50 25 Z" fill={colors.topLight} />
        <path d="M26 40 L50 55 L50 48 L26 33 Z" fill={colors.topDark} />
        <path d="M74 40 L50 55 L50 48 L74 33 Z" fill={colors.topMid} />
      </svg>
      
      <span
        className="text-sm font-medium text-center max-w-[100px] leading-tight"
        style={{
          color: isCompleted ? "#e0e0e0" : "#a1a1aa",
        }}
      >
        {label}
      </span>
    </div>
  );
}
