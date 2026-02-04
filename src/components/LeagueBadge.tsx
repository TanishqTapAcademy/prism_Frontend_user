interface LeagueBadgeProps {
  level?: number;
  xp?: number;
  maxXp?: number;
  className?: string;
  onClick?: () => void;
}

export const LeagueBadge = ({ level = 3, xp = 480, maxXp = 500, className = '', onClick }: LeagueBadgeProps) => {
  const progress = (xp / maxXp) * 100;
  const accent = '#eab308';

  const size = 42; // Reduced size
  const strokeWidth = 3;
  const radius = (size / 2) - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <>
      {/* SVG Gradient Definition */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="goldGradientBadge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>
        </defs>
      </svg>

      <div
        onClick={onClick}
        className={`
          relative flex items-center gap-4 w-[320px] h-[90px] px-5 py-4 rounded-xl
          bg-linear-to-br from-yellow-500/14 to-white/6 backdrop-blur-2xl
          transition-all duration-300 hover:scale-[1.02] cursor-pointer
          ${className}
        `}
        style={{
          border: `1px solid ${accent}35`,
          boxShadow: '0 10px 36px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        {/* Progress Ring */}
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg className="-rotate-90" style={{ width: size, height: size }} viewBox={`0 0 ${size} ${size}`}>
            <circle
              cx={size/2}
              cy={size/2}
              r={radius}
              fill="none"
              stroke={`${accent}30`}
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size/2}
              cy={size/2}
              r={radius}
              fill="none"
              stroke="url(#goldGradientBadge)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{
                filter: `drop-shadow(0 0 8px ${accent})`,
                transition: 'stroke-dashoffset 0.5s ease'
              }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg">🥇</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-yellow-500 font-bold text-lg">Gold</span>
            <span className="text-white/60 text-sm">League</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/50 text-xs">Level {level}</span>
            
          </div>
        </div>

        {/* XP Badge */}
        <div
          className="shrink-0 px-2.5 py-1 rounded-lg"
          style={{ background: `${accent}20` }}
        >
          <div className="text-[10px] font-semibold text-yellow-400">
            {xp} XP
          </div>
        </div>
      </div>
    </>
  );
};

export default LeagueBadge;
