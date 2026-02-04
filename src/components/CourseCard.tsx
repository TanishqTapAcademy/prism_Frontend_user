import { Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

interface CourseItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  className?: string;
}

interface CourseCardProps {
  title: string;
  items: CourseItem[];
  onStart?: () => void;
  className?: string;
  illustrationIcon?: React.ReactNode;
}

export function CourseCard({ title, items, onStart, className = "", illustrationIcon }: CourseCardProps) {
  return (
    <div
      className={cn(
        "relative bg-[#767676c8] backdrop-blur-3xl transition-colors rounded-[40px] p-6 w-full max-w-[420px] overflow-hidden ring-1 ring-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.55)]",
        className
      )}
    >
      {/* Title */}
      <h2 className="relative z-10 text-[32px] font-bold text-white mb-6 tracking-tight leading-none text-center">
        {title}
      </h2>

      {/* Content Container */}
      <div className="relative z-10 pr-24 mb-8"> {/* Padding right to avoid overlap with illustration */}
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className={`flex items-center gap-4 group cursor-pointer ${item.className || ''}`}>
              <div className="shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                {item.icon}
              </div>
              <span 
                className={`
                  text-lg font-semibold tracking-tight
                  ${item.active ? 'text-white drop-shadow-md' : 'text-white/60'}
                `}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex justify-center">
        <button
          onClick={onStart}
          className="w-full max-w-[320px] bg-primary hover:bg-primary-dark text-white text-lg font-bold py-3 rounded-2xl transition-all hover:shadow-lg hover:shadow-blue-500/30 active:scale-[0.98]"
        >
          Start
        </button>
      </div>

      {/* Illustration Area - Right Side */}
      <div className="absolute top-[15%] -right-8 w-48 h-48 pointer-events-none select-none">
        <div className="relative w-full h-full transform scale-95 hover:scale-105 transition-transform duration-500 flex items-center justify-center">
          {illustrationIcon || <Rocket className="w-full h-full text-blue-400/80 drop-shadow-2xl opacity-90" strokeWidth={1} />}
        </div>
      </div>
    </div>
  );
}
