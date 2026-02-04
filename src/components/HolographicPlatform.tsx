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

interface Platform3DProps {
  selected?: boolean;
  locked?: boolean;
  completed?: boolean;
  selectionColor?: string;
  size?: number;
  onClick?: () => void;
  iconName?: string;
  label?: string;
  icon?: React.ReactNode;
}

export function HolographicPlatform({
  selected = false,
  locked = false,
  selectionColor = "#06b6d4",
  size = 320,
  onClick,
  iconName = "solar:box-minimalistic-linear",
  label = "Module",
  icon
}: Platform3DProps) {
  // Fix for hydration issues with random IDs - use useId if available, fallback handled by React
  const reactId = useId();
  const uniqueId = reactId ? reactId.replace(/:/g, "") : Math.random().toString(36).substr(2, 9);
  const [isHovered, setIsHovered] = useState(false);

  const viewBoxSize = 500;
  const center = viewBoxSize / 2;

  // Dynamic Palette
  const getPalette = () => {
    if (locked) return {
        primary: "#52525b", // Zinc-600
        secondary: "#27272a",
        glow: "transparent",
        beam: "transparent",
        base: "#18181b"
    };

    const activeColor = selected ? selectionColor : (isHovered ? selectionColor : "#0e7490"); // Default Cyan-700

    return {
        primary: activeColor,
        secondary: selected ? activeColor : "#1e293b",
        glow: selected ? activeColor : (isHovered ? activeColor : "#155e75"),
        beam: selected ? activeColor : "transparent",
        base: isHovered ? activeColor : "#0e7490"
    };
  };

  const palette = getPalette();
  const isActive = selected || isHovered;

  return (
    <div
        className="group flex flex-col items-center relative select-none"
        style={{
            width: size,
            height: size,
            cursor: locked ? "not-allowed" : "pointer",
            transition: "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease",
            opacity: locked ? 0.5 : 1,
            transform: selected ? "scale(1.05) translateY(-20px)" : (isHovered ? "scale(1.02) translateY(-10px)" : "scale(1) translateY(0px)")
        }}
        onClick={!locked ? onClick : undefined}
        onMouseEnter={() => !locked && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
    >
        {/* 1. HTML Overlay Icon (Always faces camera) */}
        <div
            className="absolute left-1/2 top-1/2 pointer-events-none z-20"
            style={{
                transform: "translate(-50%, -50%)",
                top: "45%",
                animation: !locked ? "float-y 4s ease-in-out infinite" : "none",
                color: locked ? "#71717a" : (selected ? "#ffffff" : palette.primary),
                filter: selected ? `drop-shadow(0 0 20px ${palette.glow})` : "none",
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
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-full flex flex-col items-center gap-2 z-10">
            <span
                className="text-[10px] tracking-[0.25em] font-semibold uppercase transition-colors duration-300"
                style={{
                    color: selected ? palette.primary : "#52525b",
                    textShadow: selected ? `0 0 10px ${palette.glow}60` : "none"
                }}
            >
                {label}
            </span>
            {selected && (
                <div className="h-px w-12 opacity-50" style={{ backgroundColor: palette.primary, boxShadow: `0 0 10px ${palette.primary}` }} />
            )}
        </div>

        {/* 3. SVG Scene */}
        <div className="absolute inset-0 z-0">
            <svg
                viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
                className="w-full h-full overflow-visible"
                style={{ transition: "filter 0.5s ease" }}
            >
                <defs>
                    {/* Glow Filter */}
                    <filter id={`glow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <filter id={`strong-glow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
                         <feGaussianBlur stdDeviation="10" result="blur" />
                         <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>

                    {/* Beam Gradient */}
                    <linearGradient id={`beam-grad-${uniqueId}`} x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor={palette.beam} stopOpacity={selected ? "0.6" : "0.2"} />
                        <stop offset="40%" stopColor={palette.beam} stopOpacity={selected ? "0.1" : "0.05"} />
                        <stop offset="100%" stopColor={palette.beam} stopOpacity="0" />
                    </linearGradient>

                    {/* Base Radial Gradient */}
                    <radialGradient id={`base-grad-${uniqueId}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor={palette.glow} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={palette.glow} stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* --- BEAM (Behind rings, projecting up) --- */}
                {!locked && isActive && (
                    <path
                        d={`M ${center - 50} ${center * 1.15} L ${center - 100} ${center * 0.1} L ${center + 100} ${center * 0.1} L ${center + 50} ${center * 1.15} Z`}
                        fill={`url(#beam-grad-${uniqueId})`}
                        className="transition-all duration-700 ease-out"
                        style={{
                            mixBlendMode: 'screen',
                            pointerEvents: 'none',
                            transformOrigin: 'bottom center',
                            opacity: isHovered && !selected ? 0.5 : 1
                        }}
                    />
                )}

                {/* --- ISOMETRIC BASE GROUP --- */}
                <g transform={`translate(${center}, ${center * 1.2}) scale(1, 0.55)`}>

                    {/* 1. Ambient Floor Glow */}
                    <ellipse
                        cx="0" cy="180" rx="180" ry="180"
                        fill={`url(#base-grad-${uniqueId})`}
                        opacity={selected ? 0.3 : (isHovered ? 0.25 : 0.1)}
                        style={{ transition: "all 0.5s ease" }}
                        filter={`url(#glow-${uniqueId})`}
                    />

                    {/* 2. Elevation Steps */}

                    {/* Step 1: Bottom/Outer (r=210, y=30 to 45) */}
                    <path
                        d="M -210 30 A 210 210 0 0 0 210 30 L 210 45 A 210 210 0 0 1 -210 45 Z"
                        fill={palette.secondary}
                        fillOpacity="0.4"
                    />
                    {/* Bottom Edge Highlight (Outer) */}
                    <path
                        d="M -210 45 A 210 210 0 0 0 210 45"
                        fill="none"
                        stroke={palette.primary}
                        strokeWidth="1"
                        strokeOpacity="0.2"
                        strokeDasharray="4 4"
                    />

                    {/* Step 2: Middle (r=160, y=15 to 30) */}
                    <path
                        d="M -160 15 A 160 160 0 0 0 160 15 L 160 30 A 160 160 0 0 1 -160 30 Z"
                        fill={palette.secondary}
                        fillOpacity="0.5"
                    />
                    <path
                        d="M -160 30 A 160 160 0 0 0 160 30"
                        fill="none"
                        stroke={palette.primary}
                        strokeWidth="1"
                        strokeOpacity="0.1"
                    />

                    {/* Step 3: Top/Inner (r=120, y=0 to 15) */}
                    <path
                        d="M -120 0 A 120 120 0 0 0 120 0 L 120 15 A 120 120 0 0 1 -120 15 Z"
                        fill={palette.secondary}
                        fillOpacity="0.6"
                    />

                    {/* 3. Outer Static Ring (Moved to y=30) */}
                    <g transform="translate(0, 30)">
                        <circle
                            cx="0" cy="0" r="230"
                            fill="none"
                            stroke={palette.primary}
                            strokeWidth="1"
                            opacity={isHovered ? 0.3 : 0.1}
                        />
                    </g>

                    {/* 4. Large Segmented Tech Ring (Moved to y=30) */}
                    <g transform="translate(0, 30)">
                        <g style={{ transformOrigin: "0px 0px", animation: !locked ? "spin-slow 20s linear infinite" : "none" }}>
                            <circle
                                cx="0" cy="0" r="210"
                                fill="none"
                                stroke={palette.primary}
                                strokeWidth="20"
                                strokeDasharray="40 100 20 100"
                                strokeOpacity={selected ? 0.4 : (isHovered ? 0.3 : 0.15)}
                                style={{ transition: "stroke 0.5s ease" }}
                            />
                            <circle
                                cx="0" cy="0" r="210"
                                fill="none"
                                stroke={palette.primary}
                                strokeWidth="1"
                                strokeDasharray="40 100 20 100"
                                opacity={selected ? 0.8 : (isHovered ? 0.6 : 0.3)}
                            />
                        </g>
                    </g>

                    {/* 5. Middle Detailed Ring (Moved to y=15) */}
                    <g transform="translate(0, 15)">
                        <g style={{ transformOrigin: "0px 0px", animation: !locked ? "spin-slow-reverse 15s linear infinite" : "none" }}>
                            <circle
                                cx="0" cy="0" r="160"
                                fill="none"
                                stroke={palette.primary}
                                strokeWidth="2"
                                strokeDasharray="4 8"
                                opacity={selected ? 0.6 : (isHovered ? 0.5 : 0.2)}
                            />
                            <path
                                d="M 0 -175 L 5 -185 L -5 -185 Z"
                                fill={palette.primary}
                                opacity={selected ? 0.8 : (isHovered ? 0.6 : 0.3)}
                            />
                            <path
                                d="M 0 175 L -5 185 L 5 185 Z"
                                fill={palette.primary}
                                opacity={selected ? 0.8 : (isHovered ? 0.6 : 0.3)}
                            />
                        </g>
                    </g>

                    {/* 6. Inner Segmented Ring (Stays at y=0) */}
                    <g style={{ transformOrigin: "0px 0px", animation: !locked ? "spin-slow 8s linear infinite" : "none" }}>
                         <circle
                            cx="0" cy="0" r="120"
                            fill="none"
                            stroke={palette.primary}
                            strokeWidth="12"
                            strokeDasharray="80 160"
                            strokeOpacity={selected ? 0.3 : (isHovered ? 0.25 : 0.1)}
                        />
                        <circle
                            cx="0" cy="0" r="114"
                            fill="none"
                            stroke={palette.primary}
                            strokeWidth="1"
                            strokeDasharray="80 160"
                            opacity={selected ? 1 : (isHovered ? 0.8 : 0.4)}
                        />
                        <circle
                            cx="0" cy="0" r="126"
                            fill="none"
                            stroke={palette.primary}
                            strokeWidth="1"
                            strokeDasharray="80 160"
                            opacity={selected ? 1 : (isHovered ? 0.8 : 0.4)}
                        />
                    </g>

                    {/* 7. Central Projector Base (On Top Step) */}
                    <path
                        d="M -50 0 A 50 50 0 0 0 50 0 L 50 15 A 50 50 0 0 1 -50 15 Z"
                        fill={palette.secondary}
                        opacity="0.8"
                    />
                    <circle
                        cx="0" cy="0" r="50"
                        fill="#000"
                        stroke={palette.primary}
                        strokeWidth="2"
                        fillOpacity="0.8"
                    />

                    {/* 8. The Core Light Source */}
                    <circle
                        cx="0" cy="0" r={selected ? 25 : 15}
                        fill={palette.primary}
                        filter={`url(#strong-glow-${uniqueId})`}
                        opacity={selected ? 1 : 0.6}
                        style={{ transition: "all 0.5s ease" }}
                    />
                     <circle
                        cx="0" cy="0" r="8"
                        fill="#fff"
                        opacity="0.9"
                    />

                </g>
            </svg>
        </div>
        
        {/* CSS for animations that are better handled in CSS than inline styles for performance/cleanliness */}
        <style>{`
          @keyframes float-y {
              0%, 100% { transform: translate(-50%, -50%); opacity: 0.9; }
              50% { transform: translate(-50%, -60%); opacity: 1; }
          }
          @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
          }
          @keyframes spin-slow-reverse {
              from { transform: rotate(360deg); }
              to { transform: rotate(0deg); }
          }
        `}</style>
    </div>
  );
}
