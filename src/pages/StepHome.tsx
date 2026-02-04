import ClaudeChatInput, {
  type PastedSnippet,
  type UploadedFile,
} from "@/components/ui/claude-style-chat-input";
import { useState, useRef, useEffect } from "react";
import logoLight from "@/assets/person1.png";
import { StreakBadge } from "@/components/StreakBadge";
import { LeagueBadge } from "@/components/LeagueBadge";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import CosmicLeaderboard from "@/components/ui/cosmic-leaderboard";
import CardStack from "@/components/ui/card-stack";
import { MatrixText } from "@/components/ui/matrix-text";

const StepHome = () => {
  const navigate = useNavigate();
  const [isAvatarHovered, setIsAvatarHovered] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaderboardRef = useRef<HTMLDivElement>(null);


  // Handle click outside to close leaderboard
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showLeaderboard &&
        leaderboardRef.current &&
        !leaderboardRef.current.contains(event.target as Node)
      ) {
        setShowLeaderboard(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showLeaderboard]);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsAvatarHovered(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsAvatarHovered(false);
    }, 1000); // 1s delay before hiding
  };

  const handleSendMessage = (data: {
    message: string;
    files: UploadedFile[];
    pastedContent: PastedSnippet[];
    model: string;
    isThinkingEnabled: boolean;
  }) => {
    console.log("Sending message:", data.message);
    console.log("Files:", data.files);
    console.log("Pasted:", data.pastedContent);
    console.log("Model:", data.model, "Thinking:", data.isThinkingEnabled);
  };

  const currentHour = new Date().getHours();
  let greeting = "Good morning";
  if (currentHour >= 12 && currentHour < 18) {
    greeting = "Good afternoon";
  } else if (currentHour >= 18) {
    greeting = "Good evening";
  }

  const userName = "Saify";
  
  return (
    <>
      {/* Main Two-Column Layout */}
      <div className="min-h-[calc(100vh-80px)] w-full bg-transparent flex items-start justify-center p-4 pt-32">
        <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-6 lg:gap-8">
          
          {/* Left Column - Streak & Leaderboard */}
          {/* <div className="w-full lg:w-[380px] shrink-0 flex flex-col gap-4 order-2 lg:order-1 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CosmicStreakCard 
              currentStreak={7}
              nextMilestone={10}
              userName={userName}
            />
            <CosmicLeaderboard />
          </div> */}

          {/* Right Column - Chat & Greeting */}
          <div className="flex-1 flex -mt-12 flex-col items-center justify-start order-1 lg:order-2">
            {/* Greeting Section */}
            <div className="w-full max-w-2xl mb-6 sm:mb-8 text-center animate-fade-in">
              {/* Avatar with Badges on Hover */}
              <div
                className="relative inline-block"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <AnimatePresence>
                  {(isAvatarHovered || showLeaderboard) && (
                    <>
                      {/* Streak Badge - absolute positioned to the left */}
                      <motion.div
                        initial={{ opacity: 0, x: 20, pointerEvents: "none" }}
                        animate={{ opacity: 1, x: 0, pointerEvents: "auto" }}
                        exit={{ opacity: 0, x: 20, pointerEvents: "none" }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="absolute right-full top-1/2 -translate-y-1/2 mr-3"
                      >
                        <StreakBadge streak={6} />
                      </motion.div>

                      {/* League Badge - absolute positioned to the right */}
                      <motion.div
                        initial={{ opacity: 0, x: -20, pointerEvents: "none" }}
                        animate={{ opacity: 1, x: 0, pointerEvents: "auto" }}
                        exit={{ opacity: 0, x: -20, pointerEvents: "none" }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="absolute left-full top-1/2 -translate-y-1/2 ml-3 flex items-center"
                        ref={leaderboardRef}
                      >
                        <div className="relative">
                          <LeagueBadge 
                            level={3} 
                            xp={480} 
                            maxXp={500} 
                            onClick={() => setShowLeaderboard(!showLeaderboard)}
                          />
                          
                          {/* Cosmic Leaderboard Popup */}
                          <AnimatePresence>
                            {showLeaderboard && (
                              <motion.div
                                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="absolute left-full top-0 ml-4 z-50 w-[300px]"
                              >
                                <CosmicLeaderboard title="Gold League" />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>

                {/* Avatar Container - stays fixed in center */}
                <div className="w-30 h-30 flex items-center justify-center cursor-pointer relative z-10">
                  <img
                    src={logoLight}
                    alt="Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light text-white mb-2 tracking-tight flex flex-wrap items-baseline gap-x-2 justify-center">
                <MatrixText text={greeting + ","} className="font-serif font-light whitespace-nowrap" initialDelay={100} />
                <span className="relative inline-block pb-2 whitespace-nowrap ml-2">
                  <MatrixText text={userName} className="font-serif font-light" initialDelay={700} />
                  <svg
                    className="absolute w-[140%] h-[20px] -bottom-1 -left-[5%] text-[#3B82F6]"
                    viewBox="0 0 140 24"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 16 Q 70 24, 134 14"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            <div className="w-full max-w-2xl">
              <ClaudeChatInput onSendMessage={handleSendMessage} />
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-2xl px-4">
              <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                Write
              </button>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2.5 6 2.5 6 2.5s6 0 6-2.5v-5" />
                </svg>
                Learn
              </button>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                </svg>
                Code
              </button>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                Life stuff
              </button>
            </div>
            <div className="w-full max-w-3xl -mt-4 flex justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <CardStack 
                onStart={() => navigate('/courses')}
                className="w-full" 
              />
            </div>
          </div>


        </div>
      </div>
      
      {/* Particle effect at the bottom - Blue/Navy */}
      {/* <div className="fixed -bottom-37 left-0 w-full right-0 h-80 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 mask-[radial-gradient(50%_50%,white,transparent)] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#3B82F6,transparent_90%)] before:opacity-40 after:absolute after:-left-1/2 after:top-1/2 after:aspect-[1/0.7] after:w-[200%] after:rounded-[10%] after:border-t after:border-[#3B82F6]/30 after:bg-transparent">
          <Sparkles
            density={1300}
            speed={1.2}
            size={1.2}
            direction="top"
            opacitySpeed={2}
            color="#60A5FA"
            className="absolute inset-x-0 bottom-0 h-full w-full"
          />
        </div>
      </div> */}
    </>
  );
};

export default StepHome;