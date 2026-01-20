import { Flame, Check } from 'lucide-react';

export function StreakCard() {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] p-6 transition-all hover:border-white/20">
      {/* Glow effect */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/10 blur-3xl transition-all group-hover:bg-orange-500/20"></div>

      <div className="flex items-start justify-between mb-2 relative z-10">
        <div className="flex items-end gap-2">
          <span className="text-5xl font-semibold tracking-tight text-white">12</span>
          <span className="mb-1.5 text-sm font-medium text-orange-400">Day Streak</span>
        </div>
        <div className="rounded-full bg-orange-500/10 p-2 text-orange-500">
          <Flame className="w-6 h-6 fill-current" />
        </div>
      </div>
      
      <p className="mb-6 text-sm text-neutral-400">
        Keep it up! <span className="text-white font-medium">2 problems</span> left for today.
      </p>

      <div className="flex justify-between items-center">
        {/* M */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.4)]">
            <Check className="w-4 h-4" strokeWidth={3} />
          </div>
          <span className="text-[10px] font-medium text-white/40">M</span>
        </div>
        {/* T */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.4)]">
             <Check className="w-4 h-4" strokeWidth={3} />
          </div>
          <span className="text-[10px] font-medium text-white/40">T</span>
        </div>
        {/* W (Today) */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-orange-500/50 bg-orange-500/10 text-orange-400">
            <Flame className="w-4 h-4 fill-current" />
          </div>
          <span className="text-[10px] font-medium text-orange-400">W</span>
        </div>
         {/* Th */}
         <div className="flex flex-col items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/5 bg-white/5 text-white/20">
            <span className="block h-1 w-1 rounded-full bg-white/20"></span>
          </div>
          <span className="text-[10px] font-medium text-white/20">T</span>
        </div>
         {/* F */}
         <div className="flex flex-col items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/5 bg-white/5 text-white/20">
            <span className="block h-1 w-1 rounded-full bg-white/20"></span>
          </div>
          <span className="text-[10px] font-medium text-white/20">F</span>
        </div>
      </div>
    </div>
  );
}
