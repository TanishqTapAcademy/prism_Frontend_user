interface CourseCardProps {
  icon: string;
  category: string;
  level: string;
  title: string;
  description: string;
  lessons: number;
  completedLessons?: number;
}

export function CourseCard({
  icon,
  category,
  level,
  title,
  description,
  lessons,
  completedLessons = 0,
}: CourseCardProps) {
  const progress = completedLessons > 0 ? (completedLessons / lessons) * 100 : 0;

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-px max-w-[380px] group"
      style={{
        background: "linear-gradient(135deg, rgba(102,51,255,0.3) 0%, rgba(102,51,255,0.05) 50%, rgba(255,255,255,0.05) 100%)",
      }}
    >
      {/* Inner card */}
      <div
        className="relative rounded-2xl p-8"
        style={{
          background: "linear-gradient(145deg, rgba(20,20,20,0.98) 0%, rgba(10,10,10,0.98) 100%)",
        }}
      >
        {/* Subtle glow effect */}
        <div
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-30 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(102,51,255,0.4) 0%, transparent 70%)" }}
        />

        {/* Icon with glow */}
        <div className="relative mb-6">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl relative z-10"
            style={{
              background: "linear-gradient(135deg, rgba(102,51,255,0.25) 0%, rgba(102,51,255,0.1) 100%)",
              boxShadow: "0 4px 20px rgba(102,51,255,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            {icon}
          </div>
          {/* Icon glow */}
          <div
            className="absolute inset-0 w-16 h-16 rounded-2xl blur-xl opacity-40"
            style={{ background: "rgba(102,51,255,0.3)" }}
          />
        </div>

        {/* Category & Level badge */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md"
            style={{
              color: "#a78bfa",
              background: "rgba(102,51,255,0.15)",
              letterSpacing: "0.1em",
            }}
          >
            {category}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider">
              {level}
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-text-muted"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2
          className="text-[26px] font-bold text-white mb-3 leading-tight"
          style={{ letterSpacing: "-0.02em" }}
        >
          {title}
        </h2>

        {/* Description */}
        <p className="text-[15px] text-text-secondary leading-relaxed mb-6">
          {description}
        </p>

        {/* Divider */}
        <div
          className="h-px w-full mb-5"
          style={{
            background: "linear-gradient(90deg, rgba(102,51,255,0.3) 0%, rgba(255,255,255,0.06) 50%, transparent 100%)",
          }}
        />

        {/* Bottom section */}
        <div className="flex items-center justify-between">
          {/* Lessons count */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-text-secondary"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-white">{lessons} Lessons</span>
              {completedLessons > 0 && (
                <span className="text-[11px] text-text-muted">{completedLessons} completed</span>
              )}
            </div>
          </div>

          {/* Progress indicator */}
          {progress > 0 && (
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: `conic-gradient(#6633ff ${progress * 3.6}deg, rgba(255,255,255,0.08) 0deg)`,
              }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                style={{ background: "#141414" }}
              >
                {Math.round(progress)}%
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
