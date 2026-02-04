import { cn } from "@/lib/utils";


interface SpotlightCardProps {
  children?: React.ReactNode;
  className?: string;
  title?: string;
  illustrationIcon?: React.ReactNode;
  data?: any; // To accept the same data structure as other cards if needed
  onStart?: () => void;
}

export const SpotlightCard = ({
  children,
  className = "",
  title,
  illustrationIcon,
  onStart,
}: SpotlightCardProps) => {
  return (
    <div
      className={cn(
        "relative flex h-full w-full max-w-[420px] items-center justify-center overflow-hidden rounded-[40px] border border-white/10 bg-neutral-900 bg-[rgb(18,18,18)] p-8 shadow-2xl",
        className
      )}
    >
      {/* Static Spotlight Effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-100 transition duration-300"
        style={{
          background: `radial-gradient(600px circle at 50% -20%, rgba(52, 211, 153, 0.4), transparent 40%)`,
        }}
      />
      
      {/* Content Container */}
      <div className="relative z-10 w-full">
        {illustrationIcon && (
          <div className="absolute -right-8 -top-8 h-32 w-32 pb-6 opacity-80">
            {illustrationIcon}
          </div>
        )}
        
        {title && (
            <h3 className="mb-8 text-3xl font-bold tracking-tight text-white">
                {title}
            </h3>
        )}

        {children}

        {onStart && (
           <div className="mt-8 flex justify-center">
             <button
               onClick={onStart}
               className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-700 py-3 text-lg font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] hover:shadow-emerald-500/40 active:scale-[0.98]"
             >
               Start
             </button>
           </div>
        )}
      </div>
    </div>
  );
};
