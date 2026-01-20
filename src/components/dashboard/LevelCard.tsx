import { Play, GitBranch, ListOrdered, CheckCircle2, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LevelCardProps {
  variant?: 'full' | 'compact';
}

export function LevelCard({ variant = 'full' }: LevelCardProps) {
  const isCompact = variant === 'compact';

  return (
    <motion.div
      layoutId="level-card"
      className={`group relative w-full overflow-hidden border border-white/10 bg-[#0A0A0A] shadow-2xl transition-colors duration-500
        ${isCompact ? 'rounded-2xl p-4' : 'rounded-4xl p-6 hover:border-white/20 hover:shadow-blue-500/20'}`}
    >
      
      {/* Decorative Background Elements */}
      <AnimatePresence>
        {!isCompact && (
          <>
            <motion.div 
              layoutId="bg-blur-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl transition-transform duration-700 group-hover:scale-150" 
            />
            <motion.div 
              layoutId="bg-blur-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl transition-transform duration-700 group-hover:scale-150" 
            />
          </>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center">
        {/* Header */}
        <motion.div layout="position" className="flex flex-col items-center">
            <motion.h3 layoutId="card-title" className={`${isCompact ? 'text-xl' : 'text-3xl'} font-black tracking-tight text-white`}>Logic</motion.h3>
            <motion.span layoutId="card-subtitle" className="mt-1 text-xs font-bold tracking-[0.2em] text-blue-400 uppercase">Level 1</motion.span>
        </motion.div>

        {/* Central 3D Icon Representation */}
        <AnimatePresence>
            {!isCompact && (
            <motion.div 
                layoutId="card-icon-container"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                className="relative my-8 h-32 w-32 perspective-[1000px]"
            >
                <div className="relative flex h-full w-full items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                
                {/* Background Shape (Folder/Data) */}
                <div className="absolute right-2 top-4 h-20 w-20 rotate-12 rounded-2xl bg-yellow-500/20 border border-yellow-500/30 shadow-[0_0_30px_rgba(234,179,8,0.2)] backdrop-blur-sm transition-transform duration-300 group-hover:rotate-20 group-hover:translate-x-2">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-bold text-yellow-500/50">{'{}'}</span>
                    </div>
                </div>

                {/* Foreground Shape (Magnifying Glass/Search) */}
                <div className="absolute z-10 flex h-20 w-20 -rotate-12 items-center justify-center rounded-full bg-blue-600 shadow-[0_0_30px_rgba(37,99,235,0.4)] ring-4 ring-[#0A0A0A] transition-transform duration-300 group-hover:-rotate-20 group-hover:-translate-x-2">
                    <CheckCircle2 className="h-10 w-10 text-white" strokeWidth={3} />
                </div>
                {/* Glass Handle */}
                <div className="absolute bottom-2 left-4 h-12 w-4 -rotate-45 rounded-full bg-white/20 shadow-lg ring-2 ring-[#0A0A0A] backdrop-blur-md z-0 origin-top-right" />
                
                </div>
            </motion.div>
            )}
        </AnimatePresence>

        {/* List Items */}
        <motion.div layoutId="card-list" className={`w-full space-y-3 ${isCompact ? 'mt-4' : ''}`}>
          {/* Active Item */}
          <div className="group/item flex items-center justify-between rounded-2xl bg-white/5 border border-white/5 p-3 transition-all hover:bg-white/10 hover:border-blue-500/30 hover:scale-[1.02] cursor-pointer">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/30 group-hover/item:bg-blue-500 group-hover/item:text-white transition-all">
                 <ListOrdered className="h-5 w-5" />
               </div>
               <span className="font-bold text-gray-200 group-hover/item:text-white">Order Logic</span>
             </div>
             <div className="h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
          </div>

          {/* Locked Item */}
          <div className="group/item flex items-center justify-between rounded-2xl bg-transparent p-3 opacity-40 transition-all hover:bg-white/5 hover:opacity-100 cursor-pointer">
             <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
                 <GitBranch className="h-5 w-5 text-white/40" />
               </div>
               <span className="font-bold text-white/40">Neighbors</span>
             </div>
             <Lock className="h-4 w-4 text-white/20" />
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.button 
          layoutId="card-btn"
          className={`group/btn mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] hover:shadow-blue-500/40 active:scale-[0.98] ${isCompact ? 'py-3 text-sm' : 'py-4'}`}
        >
          <span>Start</span>
          <Play className="h-4 w-4 fill-current transition-transform group-hover/btn:translate-x-1" />
        </motion.button>
      </div>
    </motion.div>
  );
}
