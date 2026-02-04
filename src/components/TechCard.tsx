import React from "react";
import { cn } from "@/lib/utils";
import styles from "./TechCard.module.css";
import { ArrowRight, MoreHorizontal } from "lucide-react";

interface CourseItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  className?: string;
}

interface TechCardProps {
  title: string;
  items: CourseItem[];
  onStart?: (e?: React.MouseEvent) => void;
  className?: string;
  illustrationIcon?: React.ReactNode;
}

export function TechCard({ title, items, onStart, className = "" }: TechCardProps) {
  return (
    <div className={cn("relative w-full max-w-[420px] group select-none", className)}>
      {/* Card Glow */}
      <div className="absolute -inset-1 bg-gradient-to-b from-purple-500/20 to-indigo-500/10 rounded-[34px] blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-700"></div>
      
      <div className="relative w-full bg-[#0a0a0a] rounded-[32px] p-1 overflow-hidden border border-white/10 ring-1 ring-white/5">
        
        {/* Inner Container with Background Image/Color */}
        <div className="relative bg-[#1a1a1a] rounded-[28px] p-8 overflow-hidden h-full min-h-[400px] flex flex-col">
          
          {/* Background Grid & Effects inside Card */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-[#1a1a1a] to-[#0a0a0a] z-0"></div>
          <div className={cn("absolute inset-0 z-0 pointer-events-none", styles.bgGridTech)}></div>
          <div className={styles.scanLine}></div>
          
          {/* Top Labels */}
          <div className="relative z-10 flex justify-between items-start mb-6">
            <span className="text-[10px] font-mono text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded bg-purple-500/10">MOD-01</span>
            <MoreHorizontal className="text-white/40 w-5 h-5" />
          </div>

          {/* Card Content */}
          <div className="relative z-10 flex flex-col items-center flex-grow">
            <h2 className={cn("text-2xl font-semibold tracking-tight text-white mb-8 text-center", styles.glowText)}>
              {title}
            </h2>

            {/* Holographic Projections (Items) */}
            <div className="w-full space-y-6 mb-10 pl-2 flex-grow">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-5 group/item cursor-pointer">
                  <div className="relative flex-shrink-0 flex justify-center w-10">
                    {/* Device Base - using style from CSS */}
                    <div className={cn("w-10 h-3 rounded-[50%] relative z-10 border border-white/10", styles.hologramBase)}></div>
                    
                    {/* Hologram Beam */}
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-12 bg-gradient-to-t from-purple-500/20 to-transparent blur-sm transform origin-bottom scale-y-0 group-hover/item:scale-y-100 transition-transform duration-500"></div>
                    
                    {/* Icon - positioned above base */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 transition-transform duration-500 group-hover/item:-translate-y-2 origin-bottom scale-75">
                        {/* We render the icon passed. If it's Platform3D, it might need scaling or adjustments */}
                        {item.icon}
                    </div>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-200 group-hover/item:text-white transition-colors">
                      {item.label}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      STATUS: {item.active ? 'ACTIVE' : 'STANDBY'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech Button */}
            <button 
              onClick={onStart}
              className="w-full group/btn relative overflow-hidden rounded-xl bg-white text-black font-semibold text-sm py-3.5 transition-all hover:bg-slate-200 mt-auto"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                INITIATE_SEQUENCE
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
