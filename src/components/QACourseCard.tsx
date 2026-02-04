import React from 'react';
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface QACourseCardProps {
  id?: string;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  tasksCount?: number;
  projectsCount?: number;
  progress?: number;
  color?: string;
  className?: string;
  locked?: boolean;
  isSolid?: boolean;
}

export function QACourseCard({
  id,
  title = "QA engineer",
  description = "Learn the fundamentals of quality assurance and software testing.",
  icon,
  progress = 0,
  color = "#0f3d3e", // Default fallback
  className,
  locked = false,
  isSolid = false
}: QACourseCardProps) {
  return (
    <div className={cn("flex items-center justify-center w-full h-full font-sans", className)}>
      {/* Card Container - Increased width to max-w-4xl */}
      <div className="relative w-full group">
        
        {/* Main Card Surface - Dynamic background gradient */}
        <motion.div 
          className={cn(
            "relative overflow-hidden rounded-[2.5rem] p-1 shadow-2xl transition-transform duration-500 hover:scale-[1.01]",
             isSolid ? "shadow-xl" : "ring-1 ring-white/10"
          )}
          animate={{
            background: isSolid 
              ? `linear-gradient(135deg, ${color} 0%, ${color}DD 100%)` 
              : `linear-gradient(135deg, ${color}40 0%, ${color}20 40%, #000000 100%)`,
            boxShadow: isSolid 
              ? `0 20px 40px -10px ${color}66, 0 0 20px -5px ${color}40 inset` // Deep colored shadow + inner glow
              : "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
          }}
          transition={{ duration: 0.5 }}
          style={{
            backgroundColor: isSolid ? color : '#000000'
          }}
        >
          
          <AnimatePresence mode="wait">
            <motion.div
              key={id || title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col h-full"
            >
              {/* Inner Content Area */}
              <div className="relative z-10 flex flex-col p-5 md:p-6 gap-6 h-full">
                

                {/* Split Content Section */}
                <div className="flex flex-col md:flex-row items-center w-full gap-4">
                  
                  {/* Description - 65% width */}
                  <div className="w-full md:w-[65%] flex flex-col items-start">
                    {/* Title - Centered & Larger */}
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white text-left w-full drop-shadow-sm">
                      {title}
                    </h2>
                     <p 
                       className={cn(
                         "text-base pt-3 leading-relaxed font-medium text-left",
                         isSolid ? "text-white/90" : ""
                       )}
                       style={{ color: isSolid ? undefined : color }}
                     >
                      {description}
                    </p>
                  </div>

                  {/* Right Illustration - 35% width */}
                  <div className="hidden md:flex md:w-[35%] justify-center items-center pointer-events-none">
                    <div className="w-40 h-40 lg:w-48 lg:h-48 flex items-center justify-center drop-shadow-2xl">
                      {icon || (
                        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="45" y="30" width="110" height="140" rx="8" fill="#065f46" stroke="#10b981" strokeWidth="2"/>
                        </svg>
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* Progress Section - Bottom */}
              <div className="relative z-10 px-5 md:px-6 pb-6 ">
                <div 
                  className={cn(
                    "flex items-center justify-between text-base font-bold mb-3",
                    isSolid ? "text-white" : ""
                  )}
                  style={{ color: isSolid ? undefined : color }}
                >
                  <span className="opacity-90">Progress</span>
                  <span className="text-white">{progress}%</span>
                </div>
                
                {/* Progress Bar */}
                <div className={cn(
                  "relative h-3 w-full rounded-full backdrop-blur-sm",
                  isSolid ? "bg-black/20" : "bg-white/10"
                )}>
                  <motion.div 
                    className={cn(
                      "absolute left-0 top-0 h-full rounded-full shadow-lg",
                      isSolid ? "bg-white" : ""
                    )}
                    initial={{ width: 0 }}
                    animate={{ 
                      width: `${progress}%`, 
                      backgroundColor: isSolid ? "#ffffff" : color 
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  
                  {/* Thumb */}
                  <motion.div 
                    className={cn(
                      "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-6 w-6 rounded-full border-[3px] shadow-lg",
                      isSolid ? "border-white bg-black/20 backdrop-blur-md" : "border-[#021820]"
                    )}
                    animate={{ 
                      left: `${progress}%`, 
                      backgroundColor: isSolid ? "rgba(0,0,0,0.2)" : color 
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>

                {/* Action Button */}
                <div className="mt-8 flex justify-center w-full">
                  <button
                    disabled={locked}
                    className={cn(
                      "group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden rounded-full font-bold text-lg transition-all duration-300 w-[70%] shadow-lg",
                      locked 
                        ? "opacity-50 cursor-not-allowed grayscale" 
                        : "hover:scale-105 active:scale-95 hover:shadow-xl"
                    )}
                    style={{
                      backgroundColor: isSolid ? "rgba(255,255,255,0.15)" : `${color}20`,
                      border: isSolid ? "1px solid rgba(255,255,255,0.3)" : `1px solid ${color}40`,
                      color: isSolid ? "#ffffff" : color
                    }}
                  >
                    <span className={cn(
                      "absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-transform duration-700",
                      !locked && "group-hover:translate-x-full"
                    )} />
                    <span className="relative flex items-center gap-2 drop-shadow-md">
                      {locked ? (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                          </svg>
                          Locked
                        </>
                      ) : progress === 0 ? (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                          </svg>
                          Start Journey
                        </>
                      ) : progress === 100 ? (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                            <path d="M3 3v5h5"></path>
                            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
                            <path d="M16 16h5v5"></path>
                          </svg>
                          Revisit
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                          </svg>
                          Continue
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
