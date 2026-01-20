import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';

export function ChatResponse() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
      className="flex-1 rounded-xl bg-white/5 border border-white/10 p-6 backdrop-blur-md"
    >
      <div className="flex gap-4">
        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0 border border-indigo-500/30">
          <Bot className="w-4 h-4 text-indigo-400" />
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-indigo-300 mb-1">AI Assistant</p>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-2xl">
              I see you're working on <span className="text-white font-medium">Logic Gates</span>. Moving this card to the side lets us focus. What specifically about "Order Logic" are you finding challenging?
            </p>
          </div>
          
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 font-mono text-xs text-emerald-400 overflow-x-auto">
            <pre>{`// Example: Simple AND Gate Logic
function checkOrder(inputA, inputB) {
  if (inputA && inputB) {
    return "Valid Order";
  }
  return "Invalid";
}`}</pre>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
