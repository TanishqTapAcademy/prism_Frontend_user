import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatInputProps {
  onFocus: () => void;
  isActive: boolean;
}

export function ChatInput({ onFocus, isActive }: ChatInputProps) {
  return (
    <div className="relative z-50 w-full group">
      {/* Vibrant Gradient Glow / Border Effect */}
      <div 
        className={`absolute -inset-[2px] rounded-xl bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500
          ${isActive 
            ? 'opacity-100 blur-sm' 
            : 'opacity-40 blur-md animate-pulse group-hover:opacity-70 group-hover:animate-none'
          }`} 
      />
      
      {/* Main Container */}
      <motion.div 
        layoutId="chat-input-container"
        className={`relative flex items-center gap-3 rounded-xl p-1 pl-4 pr-2 backdrop-blur-xl transition-all duration-500
          ${isActive 
            ? 'bg-[#0A0A0A] shadow-[0_0_40px_rgba(139,92,246,0.3)] border border-white/10' 
            : 'bg-neutral-900/80 border border-white/10 group-hover:bg-neutral-900'
          }`}
      >
        <Sparkles 
          className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-indigo-400 animate-pulse' : 'text-neutral-500 group-hover:text-indigo-400'}`} 
        />
        
        <input 
          type="text" 
          placeholder="Ask AI about React hooks or your progress..." 
          className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-neutral-500 h-10 tracking-wide font-light"
          onFocus={onFocus}
        />
        
        <button 
          className={`rounded-lg p-2 transition-all duration-300 border
            ${isActive
              ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)]'
              : 'bg-neutral-800 text-neutral-400 border-white/5 group-hover:text-white group-hover:bg-neutral-700'
            }`}
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
