import { useState, useEffect, useMemo } from "react";

interface DayData {
  day: string;
  completed: boolean;
  today?: boolean;
}

interface CosmicStreakCardProps {
  currentStreak?: number;
  nextMilestone?: number;
  days?: DayData[];
  userName?: string;
}

export default function CosmicStreakCard({
  currentStreak = 7,
  nextMilestone = 10,
  days = [
    { day: "M", completed: true },
    { day: "T", completed: true },
    { day: "W", completed: true },
    { day: "T", completed: true },
    { day: "F", completed: true },
    { day: "S", completed: true },
    { day: "S", completed: false, today: true },
  ],
  userName = "Explorer",
}: CosmicStreakCardProps) {
  const [stars, setStars] = useState<
    { id: number; left: number; top: number; size: number; delay: number }[]
  >([]);

  useEffect(() => {
    const newStars = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      delay: Math.random() * 3,
    }));
    setStars(newStars);
  }, []);

  const progressPercent = useMemo(
    () => Math.min((currentStreak / nextMilestone) * 100, 100),
    [currentStreak, nextMilestone]
  );

  return (
    <div className="relative w-full max-w-md">
      {/* Keyframes */}
      <style>{`
        @keyframes cosmic-twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.3); }
        }
        @keyframes cosmic-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(2deg); }
        }
        @keyframes cosmic-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        @keyframes check-draw {
          0% { stroke-dashoffset: 20; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes orbit-ring {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>

      <div
        className="relative overflow-hidden rounded-2xl border border-white/10 p-6"
        style={{
          background:
            "linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(2, 6, 23, 0.95) 100%)", // Deep Navy
          backdropFilter: "blur(16px)",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* Stars background */}
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              background: "#fff",
              animation: `cosmic-twinkle 2.5s ease-in-out infinite`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}

        {/* Nebula glow effects - Blue/Cyan */}
        <div
          className="absolute -top-16 -right-16 w-40 h-40 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)",
            animation: "cosmic-pulse 4s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%)",
          }}
        />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between mb-6">
          {/* Streak counter with orbital planet */}
          <div className="flex items-center gap-4">
            {/* Planet with orbit ring */}
            <div
              className="relative w-12 h-12"
              style={{ animation: "cosmic-float 4s ease-in-out infinite" }}
            >
              {/* Orbit ring - Orange Accent */}
              <div
                className="absolute top-1/2 left-1/2 w-14 h-14 rounded-full border border-[#F97316]/30 pointer-events-none"
                style={{
                  animation: "orbit-ring 12s linear infinite",
                }}
              />
              {/* Planet core - Blue dominant with Orange hint */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(135deg, #3B82F6 0%, #2563EB 50%, #1D4ED8 100%)",
                  boxShadow:
                    "0 0 24px rgba(59, 130, 246, 0.4), inset -4px -4px 12px rgba(0,0,0,0.3)",
                }}
              />
              {/* Planet shine */}
              <div
                className="absolute top-1 left-2 w-3 h-2 rounded-full opacity-50"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.6) 0%, transparent 100%)",
                }}
              />
            </div>

            <div>
              <div
                className="text-3xl font-bold tracking-tight"
                style={{
                  background:
                    "linear-gradient(90deg, #fff 0%, #3B82F6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: "'Inter', system-ui, sans-serif",
                }}
              >
                {currentStreak}
              </div>
              <div className="text-xs text-white/50 font-medium tracking-wide uppercase">
                Day Streak
              </div>
            </div>
          </div>

          {/* Milestone badge - Blue/Navy style */}
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
            style={{
              background: "rgba(59, 130, 246, 0.1)",
              borderColor: "rgba(59, 130, 246, 0.25)",
            }}
          >
            <svg
              className="w-4 h-4 text-[#F97316]" // Orange accent icon
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span
              className="text-xs font-medium"
              style={{ color: "rgba(255, 255, 255, 0.9)" }}
            >
              {nextMilestone} next
            </span>
          </div>
        </div>

        {/* Days grid */}
        <div className="relative z-10 flex justify-between gap-2 mb-5">
          {days.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              {/* Day circle */}
              <div
                className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{
                  background: item.completed
                    ? "linear-gradient(135deg, rgba(59, 130, 246, 0.25) 0%, rgba(59, 130, 246, 0.1) 100%)" // Blue
                    : "rgba(255, 255, 255, 0.03)",
                  border: item.completed
                    ? "1px solid rgba(59, 130, 246, 0.4)"
                    : item.today
                    ? "1px dashed rgba(59, 130, 246, 0.35)"
                    : "1px solid rgba(255, 255, 255, 0.06)",
                  boxShadow: item.completed
                    ? "0 0 16px rgba(59, 130, 246, 0.15), inset 0 1px 0 rgba(255,255,255,0.08)"
                    : "none",
                }}
              >
                {item.completed ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    style={{
                      animationDelay: `${index * 0.08}s`,
                    }}
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="#3B82F6" // Blue check
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        strokeDasharray: 20,
                        animation: `check-draw 0.4s ease-out forwards`,
                        animationDelay: `${index * 0.08}s`,
                      }}
                    />
                  </svg>
                ) : item.today ? (
                  <div
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ background: "#F97316" }} // Orange for today indicator
                  />
                ) : (
                  <div
                    className="w-1 h-1 rounded-full"
                    style={{ background: "rgba(255, 255, 255, 0.15)" }}
                  />
                )}
              </div>
              {/* Day label */}
              <span
                className="text-[10px] font-medium tracking-wider"
                style={{
                  color: item.completed
                    ? "rgba(59, 130, 246, 0.8)"
                    : item.today
                    ? "rgba(249, 115, 22, 0.8)"
                    : "rgba(255, 255, 255, 0.25)",
                }}
              >
                {item.day}
              </span>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="relative z-10 mb-4">
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(255, 255, 255, 0.06)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: `${progressPercent}%`,
                background:
                  "linear-gradient(90deg, #F97316 0%, #FB923C 100%)", // Orange progress (allowed by prompt)
                boxShadow: "0 0 12px rgba(249, 115, 22, 0.4)",
              }}
            />
          </div>
        </div>

        {/* Footer message */}
        <div
          className="relative z-10 text-center text-xs"
          style={{ color: "rgba(255, 255, 255, 0.45)" }}
        >
          <span className="opacity-60">✦</span>
          <span className="mx-2">
            {currentStreak >= nextMilestone
              ? `Amazing, ${userName}! You reached your goal!`
              : `${nextMilestone - currentStreak} more ${
                  nextMilestone - currentStreak === 1 ? "day" : "days"
                } to your next milestone`}
          </span>
          <span className="opacity-60">✦</span>
        </div>
      </div>
    </div>
  );
}
