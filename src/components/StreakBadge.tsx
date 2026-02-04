import { useState, useEffect } from 'react';

interface StreakBadgeProps {
  streak?: number;
  className?: string;
}

export const StreakBadge = ({ streak = 6, className = '' }: StreakBadgeProps) => {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const completed = days.map((_, i) => i < streak);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className={`
        relative flex items-center gap-4 w-[320px] h-[90px] px-5 py-4 rounded-xl
        bg-linear-to-br from-blue-500/14 to-white/6 backdrop-blur-2xl
        transition-all duration-300 hover:scale-[1.02]
        ${className}
      `}
      style={{
        boxShadow: '0 10px 36px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255,255,255,0.12)',
        border: '1px solid rgba(59, 130, 246, 0.22)',
      }}
    >
      <div className="flex items-center gap-2">
        {/* Streak Number Badge */}
        <div
          className={`
            w-9 h-9 rounded-lg bg-linear-to-br from-blue-400 to-blue-600
            flex items-center justify-center shadow-lg shadow-blue-500/30
            ${mounted ? 'animate-pulse' : ''}
          `}
          style={{ animationDuration: '2s' }}
        >
          <span className="text-white text-lg font-bold">{streak}</span>
        </div>

        <div>
          <div className="text-white font-semibold text-xs">Day Streak</div>
          <div className="text-blue-300/80 text-[10px]">
            {streak === 7 ? 'Week complete!' : `${7 - streak} more to go!`}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div
        className="w-px h-8 mx-1"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(59, 130, 246, 0.4), transparent)' }}
      />

      {/* Day Circles */}
      <div className="flex gap-1">
        {days.map((day, i) => (
          <div
            key={i}
            className={`
              w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-medium
              transition-all duration-300
              ${completed[i]
                ? 'bg-linear-to-br from-blue-400 to-blue-600 text-white shadow-md shadow-blue-500/30'
                : 'bg-white/10 text-white/50 border border-blue-400/30'
              }
            `}
          >
            {completed[i] ? (
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              day
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StreakBadge;
