import { useState } from 'react';
import { Trophy, TrendingUp } from 'lucide-react';

export function LeagueCard() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] transition-all duration-300 ease-in-out ${
        isExpanded ? 'h-[420px]' : 'h-[88px]'
      }`}
    >
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-5 border-b border-white/5 bg-white/2 cursor-pointer hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-b from-yellow-600 to-yellow-800 shadow-inner ring-1 ring-yellow-500/30">
              <Trophy className="text-yellow-100 w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white tracking-tight">Diamond League</h3>
              <p className="text-xs text-neutral-500">Ends in 2 days</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`flex-1 overflow-y-auto custom-scroll p-3 space-y-1 transition-opacity duration-300 ${
        isExpanded ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* Top 3 Styling */}
        <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-white/5 transition-colors group">
          <span className="flex h-6 w-6 items-center justify-center text-xs font-bold text-yellow-500">1</span>
          <div className="h-9 w-9 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs border border-blue-500/20">JD</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-neutral-200 group-hover:text-white">John Doe</p>
            <p className="text-[10px] text-neutral-500">1,240 XP</p>
          </div>
          <TrendingUp className="text-green-500 w-4 h-4" />
        </div>

        <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-white/5 transition-colors group">
          <span className="flex h-6 w-6 items-center justify-center text-xs font-bold text-gray-400">2</span>
          <div className="h-9 w-9 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-xs border border-pink-500/20">MA</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-neutral-200 group-hover:text-white">Maria A.</p>
            <p className="text-[10px] text-neutral-500">1,105 XP</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-white/5 transition-colors group">
          <span className="flex h-6 w-6 items-center justify-center text-xs font-bold text-orange-700">3</span>
          <div className="h-9 w-9 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs border border-emerald-500/20">RN</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-neutral-200 group-hover:text-white">Rishi N.</p>
            <p className="text-[10px] text-neutral-500">980 XP</p>
          </div>
        </div>

        {/* Current User */}
        <div className="sticky top-0 bottom-0 z-10 -mx-2 my-2 rounded-xl bg-white/10 border border-white/10 p-2 shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center text-xs font-bold text-white">4</span>
            <div className="h-9 w-9 rounded-full bg-indigo-500 flex items-center justify-center text-xs text-white shadow-lg shadow-indigo-500/20">YOU</div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">Alex S.</p>
              <p className="text-[10px] text-indigo-300">850 XP</p>
            </div>
          </div>
        </div>

        {/* Other Users */}
        <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-white/5 transition-colors group opacity-60">
          <span className="flex h-6 w-6 items-center justify-center text-xs font-medium text-neutral-500">5</span>
          <div className="h-9 w-9 rounded-full bg-neutral-800 text-neutral-400 flex items-center justify-center text-xs border border-white/5">BK</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-neutral-200 group-hover:text-white">Ben K.</p>
            <p className="text-[10px] text-neutral-500">720 XP</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-white/5 transition-colors group opacity-60">
          <span className="flex h-6 w-6 items-center justify-center text-xs font-medium text-neutral-500">6</span>
          <div className="h-9 w-9 rounded-full bg-neutral-800 text-neutral-400 flex items-center justify-center text-xs border border-white/5">SL</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-neutral-200 group-hover:text-white">Sarah L.</p>
            <p className="text-[10px] text-neutral-500">650 XP</p>
          </div>
        </div>
         <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-white/5 transition-colors group opacity-60">
          <span className="flex h-6 w-6 items-center justify-center text-xs font-medium text-neutral-500">7</span>
          <div className="h-9 w-9 rounded-full bg-neutral-800 text-neutral-400 flex items-center justify-center text-xs border border-white/5">TR</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-neutral-200 group-hover:text-white">Tom R.</p>
            <p className="text-[10px] text-neutral-500">610 XP</p>
          </div>
        </div>
      </div>
      
      <style>{`
        .custom-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}
