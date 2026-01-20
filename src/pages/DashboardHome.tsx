import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { StreakCard } from '../components/dashboard/StreakCard';
import { LeagueCard } from '../components/dashboard/LeagueCard';
import { LevelCard } from '../components/dashboard/LevelCard';
import { ChatInput } from '../components/dashboard/ChatInput';
import { ChatResponse } from '../components/dashboard/ChatResponse';

export function DashboardHome() {
  const [isChatMode, setIsChatMode] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-[#e5e5e5] font-sans selection:bg-white/20 selection:text-white pb-12">
      <Navbar />
      
      <main className="mx-auto max-w-[1400px] p-6 pt-8">
        {/* LayoutGroup ensures shared layout animations work across the component tree */}
        <LayoutGroup>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Column (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              <StreakCard />
              <LeagueCard />
              
              {/* Target slot for the LevelCard in Chat Mode (Sidebar) */}
              {isChatMode && (
                <div className="relative z-10">
                  <LevelCard variant="compact" />
                  {/* Click overlay to exit focus mode */}
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 cursor-pointer z-20 rounded-2xl ring-2 ring-transparent hover:ring-indigo-500/50 transition-all"
                    onClick={() => setIsChatMode(false)}
                    title="Click to restore view"
                  />
                </div>
              )}
            </div>

            {/* Right Content Area (9 cols) */}
            <div className="lg:col-span-9 relative flex flex-col gap-6 h-full min-h-[600px]">
              
              {/* Header / Chat Input Area */}
              <div className="flex items-start justify-end gap-4 z-50">
                 {/* Close Button (only visible in chat mode) */}
                 <AnimatePresence>
                   {isChatMode && (
                     <motion.button
                       initial={{ opacity: 0, scale: 0.8 }}
                       animate={{ opacity: 1, scale: 1 }}
                       exit={{ opacity: 0, scale: 0.8 }}
                       onClick={() => setIsChatMode(false)}
                       className="p-2.5 rounded-xl bg-[#0A0A0A] border border-white/10 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                     >
                       <X className="w-5 h-5" />
                     </motion.button>
                   )}
                 </AnimatePresence>
                 
                 <div className="flex-1 w-full flex justify-end">
                    <ChatInput 
                        isActive={isChatMode} 
                        onFocus={() => setIsChatMode(true)} 
                    />
                 </div>
              </div>

              {/* Main Stage */}
              <div className="relative flex-1">
                {/* 
                  We don't wrap LevelCard in AnimatePresence here because we want it to layout-animate 
                  to the sidebar position, not "exit" (fade out).
                  When !isChatMode is false, this component unmounts, and the sidebar one mounts.
                  Shared layoutId handles the visual transition.
                */}
                {!isChatMode && (
                  <LevelCard variant="full" />
                )}

                {/* Chat Response Area */}
                <AnimatePresence>
                  {isChatMode && (
                    <div className="absolute inset-0">
                      <ChatResponse />
                    </div>
                  )}
                </AnimatePresence>
              </div>

            </div>
            
          </div>
        </LayoutGroup>
      </main>
    </div>
  );
}
