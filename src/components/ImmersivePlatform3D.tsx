import React, { useState, useId } from "react";

// Add support for the custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        icon: string;
        width?: string | number;
        "stroke-width"?: string | number;
      };
    }
  }
}

interface ImmersivePlatform3DProps {
  selected?: boolean;
  locked?: boolean;
  completed?: boolean;
  selectionColor?: string;
  size?: number;
  rotationSpeed?: number;
  onClick?: () => void;
  iconName?: string;
  label?: string;
  icon?: React.ReactNode;
}

export function ImmersivePlatform3D({
  selected = false,
  locked = false,
  completed = false,
  selectionColor = "#00D9FF",
  size = 280,
  rotationSpeed = 2.5,
  onClick,
  iconName = "solar:box-minimalistic-linear",
  label = "Module",
  icon
}: ImmersivePlatform3DProps) {
  const reactId = useId();
  const uniqueId = reactId ? reactId.replace(/:/g, "") : Math.random().toString(36).substr(2, 9);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const viewBoxSize = 500;
  const center = viewBoxSize / 2;

  // Dynamic Palette - Blending both component styles
  const getPalette = () => {
    if (locked) {
      return {
        primary: "#52525b",
        secondary: "#27272a",
        glow: "transparent",
        beam: "transparent",
        base: "#18181b",
        top: "#1a1a20",
        topLight: "#252530",
        side: "#101015",
        ring: "#1a1a20",
        center: "#1f1f25",
        accent: "#3f3f46"
      };
    }

    const activeColor = selected ? selectionColor : (isHovered ? selectionColor : "#0e7490");
    const completedColor = "#19FF94";

    if (completed) {
      return {
        primary: completedColor,
        secondary: "#1e3a2a",
        glow: completedColor,
        beam: completedColor,
        base: "#0d2818",
        top: "#1a2d22",
        topLight: "#253d2e",
        side: "#0f1f16",
        ring: completedColor,
        center: completedColor,
        accent: completedColor
      };
    }

    if (selected) {
      return {
        primary: selectionColor,
        secondary: "#1e293b",
        glow: selectionColor,
        beam: selectionColor,
        base: "#0c1a24",
        top: "#1a2835",
        topLight: "#253545",
        side: "#0f1820",
        ring: selectionColor,
        center: selectionColor,
        accent: selectionColor
      };
    }

    if (isHovered) {
      return {
        primary: activeColor,
        secondary: "#1e293b",
        glow: activeColor,
        beam: activeColor,
        base: "#0e1a20",
        top: "#252535",
        topLight: "#353545",
        side: "#1a1a25",
        ring: "#6633FF",
        center: "#404050",
        accent: activeColor
      };
    }

    return {
      primary: "#0e7490",
      secondary: "#1e293b",
      glow: "#155e75",
      beam: "transparent",
      base: "#0e7490",
      top: "#2a2a35",
      topLight: "#353545",
      side: "#1f1f28",
      ring: "#353545",
      center: "#353545",
      accent: "#0e7490"
    };
  };

  const palette = getPalette();
  const isActive = selected || isHovered;

  // Calculate transform based on state
  const getTransform = () => {
    if (isPressed) return "scale(0.97) translateY(2px)";
    if (selected) return "scale(1.05) translateY(-15px)";
    if (isHovered) return "scale(1.03) translateY(-8px)";
    return "scale(1)";
  };

  return (
    <div
      className="group flex flex-col items-center relative select-none"
      style={{
        width: size,
        height: size,
        cursor: locked ? "not-allowed" : "pointer",
        transition: "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease, filter 0.3s ease",
        opacity: locked ? 0.5 : 1,
        transform: getTransform(),
        filter: selected ? `drop-shadow(0 0 40px ${palette.glow}40)` : 
                isHovered ? `drop-shadow(0 0 25px ${palette.glow}30)` : "none",
        isolation: "isolate"
      }}
      onClick={!locked ? onClick : undefined}
      onMouseEnter={() => !locked && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => !locked && setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
    >
      {/* 1. HTML Overlay Icon (Always faces camera) */}
      <div
        className="absolute left-1/2 top-1/2 pointer-events-none z-20"
        style={{
          transform: "translate(-50%, -50%)",
          top: "40%",
          animation: !locked ? "float-immersive 4s ease-in-out infinite" : "none",
          color: locked ? "#71717a" : (selected ? "#ffffff" : palette.primary),
          filter: selected ? `drop-shadow(0 0 25px ${palette.glow})` : 
                  isHovered ? `drop-shadow(0 0 15px ${palette.glow})` : "none",
          transition: "all 0.4s ease"
        }}
      >
        {icon ? icon : (
          <iconify-icon
            icon={iconName}
            width={size * 0.18}
            stroke-width="1.5"
          ></iconify-icon>
        )}
      </div>

      {/* 2. Label (Below Base) */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 translate-y-full flex flex-col items-center gap-2 z-10">
        <span
          className="text-[10px] tracking-[0.25em] font-semibold uppercase transition-colors duration-300"
          style={{
            color: selected ? palette.primary : (isHovered ? palette.primary : "#52525b"),
            textShadow: selected || isHovered ? `0 0 15px ${palette.glow}60` : "none"
          }}
        >
          {label}
        </span>
        {(selected || isHovered) && (
          <div 
            className="h-px opacity-60 transition-all duration-300" 
            style={{ 
              width: selected ? 48 : 32,
              backgroundColor: palette.primary, 
              boxShadow: `0 0 12px ${palette.primary}` 
            }} 
          />
        )}
      </div>

      {/* 3. SVG Scene - The Magic Happens Here */}
      <div className="absolute inset-0 z-0">
        <svg
          viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
          className="w-full h-full overflow-visible"
          style={{ transition: "filter 0.5s ease" }}
        >
          <defs>
            {/* ===== FILTERS ===== */}
            {/* Standard Glow Filter */}
            <filter id={`glow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Strong Glow Filter */}
            <filter id={`strong-glow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Intense Core Glow */}
            <filter id={`intense-glow-${uniqueId}`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="16" result="blur1" />
              <feGaussianBlur stdDeviation="8" result="blur2" />
              <feMerge>
                <feMergeNode in="blur1" />
                <feMergeNode in="blur2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Drop Shadow for 3D Effect */}
            <filter id={`shadow-${uniqueId}`} x="-20%" y="-20%" width="140%" height="180%">
              <feDropShadow dx="0" dy="12" stdDeviation="18" floodColor="#000" floodOpacity="0.7" />
            </filter>

            {/* ===== GRADIENTS ===== */}
            {/* Holographic Beam Gradient */}
            <linearGradient id={`beam-grad-${uniqueId}`} x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={palette.beam} stopOpacity={selected ? "0.7" : (isHovered ? "0.4" : "0.1")} />
              <stop offset="30%" stopColor={palette.beam} stopOpacity={selected ? "0.2" : "0.05"} />
              <stop offset="60%" stopColor={palette.beam} stopOpacity="0.02" />
              <stop offset="100%" stopColor={palette.beam} stopOpacity="0" />
            </linearGradient>

            {/* Base Radial Glow */}
            <radialGradient id={`base-glow-${uniqueId}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={palette.glow} stopOpacity="0.5" />
              <stop offset="50%" stopColor={palette.glow} stopOpacity="0.2" />
              <stop offset="100%" stopColor={palette.glow} stopOpacity="0" />
            </radialGradient>

            {/* 3D Platform Top Gradient */}
            <linearGradient id={`topGrad-${uniqueId}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={palette.topLight} />
              <stop offset="50%" stopColor={palette.top} />
              <stop offset="100%" stopColor={palette.side} />
            </linearGradient>

            {/* Side Gradient for 3D Depth */}
            <linearGradient id={`sideGrad-${uniqueId}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={palette.side} />
              <stop offset="100%" stopColor="#08080c" />
            </linearGradient>

            {/* Rotating Shine Gradient (for selection ring) */}
            <linearGradient
              id={`rotatingShine-${uniqueId}`}
              gradientUnits="userSpaceOnUse"
              x1="0" y1="0" x2={viewBoxSize} y2="0"
            >
              <stop offset="0%" stopColor={palette.primary} stopOpacity="0.1" />
              <stop offset="20%" stopColor={palette.primary} stopOpacity="0.9" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="80%" stopColor={palette.primary} stopOpacity="0.9" />
              <stop offset="100%" stopColor={palette.primary} stopOpacity="0.1" />
              <animateTransform
                attributeName="gradientTransform"
                type="rotate"
                from={`0 ${center} ${center * 0.65}`}
                to={`360 ${center} ${center * 0.65}`}
                dur={`${rotationSpeed}s`}
                repeatCount="indefinite"
              />
            </linearGradient>

            {/* Counter-Rotating Inner Gradient */}
            <linearGradient
              id={`rotatingInner-${uniqueId}`}
              gradientUnits="userSpaceOnUse"
              x1="0" y1="0" x2={viewBoxSize} y2="0"
            >
              <stop offset="0%" stopColor={palette.primary} stopOpacity="0.1" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.7" />
              <stop offset="100%" stopColor={palette.primary} stopOpacity="0.1" />
              <animateTransform
                attributeName="gradientTransform"
                type="rotate"
                from={`360 ${center} ${center * 0.65}`}
                to={`0 ${center} ${center * 0.65}`}
                dur={`${rotationSpeed * 1.5}s`}
                repeatCount="indefinite"
              />
            </linearGradient>

            {/* Rim Highlight */}
            <linearGradient id={`rimGrad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
            </linearGradient>

            {/* Holographic Shimmer */}
            <linearGradient id={`holoShimmer-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF00FF" stopOpacity="0.1">
                <animate attributeName="stop-color" values="#FF00FF;#00FFFF;#FF00FF" dur="4s" repeatCount="indefinite" />
              </stop>
              <stop offset="50%" stopColor="#00FFFF" stopOpacity="0.2">
                <animate attributeName="stop-color" values="#00FFFF;#FF00FF;#00FFFF" dur="4s" repeatCount="indefinite" />
              </stop>
              <stop offset="100%" stopColor="#FF00FF" stopOpacity="0.1">
                <animate attributeName="stop-color" values="#FF00FF;#00FFFF;#FF00FF" dur="4s" repeatCount="indefinite" />
              </stop>
            </linearGradient>
          </defs>

          {/* ===== HOLOGRAPHIC BEAM (Behind everything) ===== */}
          {!locked && isActive && (
            <g>
              {/* Main Projection Beam */}
              <path
                d={`M ${center - 60} ${center * 1.1} L ${center - 120} ${center * 0.05} L ${center + 120} ${center * 0.05} L ${center + 60} ${center * 1.1} Z`}
                fill={`url(#beam-grad-${uniqueId})`}
                className="transition-all duration-700 ease-out"
                style={{
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                  opacity: selected ? 1 : 0.6
                }}
              />
              {/* Holographic Shimmer Overlay */}
              <path
                d={`M ${center - 50} ${center * 1.1} L ${center - 100} ${center * 0.15} L ${center + 100} ${center * 0.15} L ${center + 50} ${center * 1.1} Z`}
                fill={`url(#holoShimmer-${uniqueId})`}
                className="transition-all duration-500"
                style={{
                  mixBlendMode: 'overlay',
                  pointerEvents: 'none',
                  opacity: selected ? 0.5 : 0.3
                }}
              />
            </g>
          )}

          {/* ===== 3D PLATFORM STRUCTURE ===== */}
          <g filter={`url(#shadow-${uniqueId})`}>
            {/* Isometric Transformation Group */}
            <g transform={`translate(${center}, ${center * 1.15}) scale(1, 0.5)`}>

              {/* Ambient Floor Glow */}
              <ellipse
                cx="0" cy="200" rx="200" ry="200"
                fill={`url(#base-glow-${uniqueId})`}
                opacity={selected ? 0.4 : (isHovered ? 0.3 : 0.15)}
                style={{ transition: "all 0.5s ease" }}
                filter={`url(#glow-${uniqueId})`}
              />

              {/* ===== TIER 1: OUTER RING (Bottom) ===== */}
              {/* 3D Side Wall */}
              <path
                d="M -220 35 A 220 220 0 0 0 220 35 L 220 55 A 220 220 0 0 1 -220 55 Z"
                fill={`url(#sideGrad-${uniqueId})`}
                opacity="0.9"
              />
              {/* Top Surface */}
              <ellipse
                cx="0" cy="35"
                rx="220" ry="220"
                fill={palette.secondary}
                opacity="0.3"
              />
              {/* Edge Glow */}
              <ellipse
                cx="0" cy="35"
                rx="220" ry="220"
                fill="none"
                stroke={palette.primary}
                strokeWidth="1"
                opacity={selected ? 0.4 : (isHovered ? 0.3 : 0.1)}
                strokeDasharray="8 12"
              />

              {/* ===== TIER 2: MIDDLE RING ===== */}
              <path
                d="M -170 20 A 170 170 0 0 0 170 20 L 170 35 A 170 170 0 0 1 -170 35 Z"
                fill={palette.secondary}
                opacity="0.5"
              />
              <ellipse
                cx="0" cy="20"
                rx="170" ry="170"
                fill={`url(#topGrad-${uniqueId})`}
                opacity="0.8"
              />

              {/* ===== TIER 3: INNER RING (Top) ===== */}
              <path
                d="M -120 5 A 120 120 0 0 0 120 5 L 120 20 A 120 120 0 0 1 -120 20 Z"
                fill={palette.side}
                opacity="0.8"
              />
              <ellipse
                cx="0" cy="5"
                rx="120" ry="120"
                fill={`url(#topGrad-${uniqueId})`}
              />
              {/* Rim Highlight */}
              <ellipse
                cx="0" cy="5"
                rx="120" ry="120"
                fill="none"
                stroke={`url(#rimGrad-${uniqueId})`}
                strokeWidth="2"
              />

              {/* ===== ROTATING TECH RINGS ===== */}
              {/* Outer Tech Ring (Segmented) */}
              <g transform="translate(0, 35)">
                <g style={{ transformOrigin: "0px 0px", animation: !locked ? "spin-slow 20s linear infinite" : "none" }}>
                  <circle
                    cx="0" cy="0" r="210"
                    fill="none"
                    stroke={palette.primary}
                    strokeWidth="18"
                    strokeDasharray="45 80 25 80"
                    strokeOpacity={selected ? 0.5 : (isHovered ? 0.35 : 0.15)}
                    style={{ transition: "stroke 0.5s ease" }}
                  />
                  <circle
                    cx="0" cy="0" r="210"
                    fill="none"
                    stroke={palette.primary}
                    strokeWidth="1"
                    strokeDasharray="45 80 25 80"
                    opacity={selected ? 0.9 : (isHovered ? 0.7 : 0.3)}
                  />
                </g>
              </g>

              {/* Middle Tech Ring (Fine Details) */}
              <g transform="translate(0, 20)">
                <g style={{ transformOrigin: "0px 0px", animation: !locked ? "spin-slow-reverse 12s linear infinite" : "none" }}>
                  <circle
                    cx="0" cy="0" r="160"
                    fill="none"
                    stroke={palette.primary}
                    strokeWidth="2"
                    strokeDasharray="6 10"
                    opacity={selected ? 0.7 : (isHovered ? 0.5 : 0.2)}
                  />
                  {/* Arrow Markers */}
                  <path d="M 0 -175 L 6 -188 L -6 -188 Z" fill={palette.primary} opacity={selected ? 0.9 : 0.4} />
                  <path d="M 0 175 L -6 188 L 6 188 Z" fill={palette.primary} opacity={selected ? 0.9 : 0.4} />
                  <path d="M 175 0 L 188 -6 L 188 6 Z" fill={palette.primary} opacity={selected ? 0.9 : 0.4} />
                  <path d="M -175 0 L -188 6 L -188 -6 Z" fill={palette.primary} opacity={selected ? 0.9 : 0.4} />
                </g>
              </g>

              {/* Inner Segmented Ring */}
              <g style={{ transformOrigin: "0px 0px", animation: !locked ? "spin-slow 7s linear infinite" : "none" }}>
                <circle
                  cx="0" cy="0" r="110"
                  fill="none"
                  stroke={palette.primary}
                  strokeWidth="14"
                  strokeDasharray="70 140"
                  strokeOpacity={selected ? 0.4 : (isHovered ? 0.25 : 0.1)}
                />
                <circle
                  cx="0" cy="0" r="103"
                  fill="none"
                  stroke={palette.primary}
                  strokeWidth="1"
                  strokeDasharray="70 140"
                  opacity={selected ? 1 : (isHovered ? 0.8 : 0.4)}
                />
                <circle
                  cx="0" cy="0" r="117"
                  fill="none"
                  stroke={palette.primary}
                  strokeWidth="1"
                  strokeDasharray="70 140"
                  opacity={selected ? 1 : (isHovered ? 0.8 : 0.4)}
                />
              </g>

              {/* ===== CENTRAL PROJECTOR CORE ===== */}
              {/* Projector Base */}
              <path
                d="M -55 0 A 55 55 0 0 0 55 0 L 55 18 A 55 55 0 0 1 -55 18 Z"
                fill={palette.secondary}
                opacity="0.9"
              />
              {/* Core Platform */}
              <circle
                cx="0" cy="0" r="55"
                fill="#0a0a0f"
                stroke={palette.primary}
                strokeWidth="3"
                opacity="0.95"
              />
              {/* Inner Detail Ring */}
              <circle
                cx="0" cy="0" r="40"
                fill="none"
                stroke={palette.primary}
                strokeWidth="1"
                opacity="0.5"
                strokeDasharray="4 6"
              />
              {/* Core Light Source */}
              <circle
                cx="0" cy="0"
                r={selected ? 28 : (isHovered ? 22 : 18)}
                fill={palette.primary}
                filter={`url(#intense-glow-${uniqueId})`}
                opacity={selected ? 1 : (isHovered ? 0.8 : 0.6)}
                style={{ transition: "all 0.5s ease" }}
              />
              {/* Inner Core Highlight */}
              <circle
                cx="0" cy="0" r="10"
                fill="#ffffff"
                opacity="0.95"
              />
              {/* Core Sparkle */}
              <circle
                cx="0" cy="0" r="4"
                fill="#ffffff"
                opacity="1"
              >
                <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.7;1" dur="2s" repeatCount="indefinite" />
              </circle>
            </g>
          </g>

          {/* ===== SELECTION RING WITH ROTATING SHINE ===== */}
          {selected && (
            <g 
              transform={`translate(${center}, ${center * 1.15}) scale(1, 0.5)`}
              style={{ willChange: "transform" }}
            >
              {/* Outer Soft Glow Ring */}
              <ellipse
                cx="0" cy="20"
                rx="250" ry="250"
                fill="none"
                stroke={palette.primary}
                strokeWidth="25"
                opacity="0.15"
                filter={`url(#strong-glow-${uniqueId})`}
              />
              {/* Main Rotating Selection Ring */}
              <ellipse
                cx="0" cy="20"
                rx="240" ry="240"
                fill="none"
                stroke={`url(#rotatingShine-${uniqueId})`}
                strokeWidth="5"
              />
              {/* Inner Counter-Rotating Ring */}
              <ellipse
                cx="0" cy="20"
                rx="232" ry="232"
                fill="none"
                stroke={`url(#rotatingInner-${uniqueId})`}
                strokeWidth="1.5"
                opacity="0.9"
              />
            </g>
          )}

          {/* ===== FLOATING PARTICLES (Selected State) ===== */}
          {selected && !locked && (
            <g>
              {[...Array(8)].map((_, i) => {
                const angle = (i * 45) * (Math.PI / 180);
                const radius = 180 + Math.random() * 40;
                const x = center + Math.cos(angle) * radius * 0.4;
                const y = center * 0.9 + Math.sin(angle) * radius * 0.2;
                const delay = i * 0.3;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={2 + Math.random() * 2}
                    fill={palette.primary}
                    opacity="0.8"
                  >
                    <animate
                      attributeName="cy"
                      values={`${y};${y - 60};${y}`}
                      dur="3s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.8;0.2;0.8"
                      dur="3s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                );
              })}
            </g>
          )}
        </svg>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float-immersive {
          0%, 100% { transform: translate(-50%, -50%); }
          50% { transform: translate(-50%, -60%); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default ImmersivePlatform3D;
