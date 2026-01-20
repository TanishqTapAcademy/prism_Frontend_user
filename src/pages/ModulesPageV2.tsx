import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Search, Target, Code2, BarChart2, Award, 
  BookOpen, Layout, ArrowRight
} from 'lucide-react';
import { dsaCourse } from '../data/dsaCourse';
import { UISwitcher } from '../components/UISwitcher';

// Define the card colors based on the image provided
const cardStyles = [
  { bg: 'bg-[#ea580c]', text: 'text-white', shadow: 'shadow-[0_20px_50px_-12px_rgba(234,88,12,0.5)] shadow-inner' }, // Orange
  { bg: 'bg-[#334155]', text: 'text-white', shadow: 'shadow-[0_20px_50px_-12px_rgba(51,65,85,0.5)] shadow-inner' },  // Dark Slate
  { bg: 'bg-[#fbbf24]', text: 'text-amber-900', shadow: 'shadow-[0_20px_50px_-12px_rgba(251,191,36,0.5)] shadow-inner' }, // Yellow/Amber
  { bg: 'bg-[#22d3ee]', text: 'text-cyan-900', shadow: 'shadow-[0_20px_50px_-12px_rgba(34,211,238,0.5)] shadow-inner' },   // Cyan/Blue
  { bg: 'bg-[#f43f5e]', text: 'text-white', shadow: 'shadow-[0_20px_50px_-12px_rgba(244,63,94,0.5)] shadow-inner' },    // Rose
  { bg: 'bg-[#818cf8]', text: 'text-white', shadow: 'shadow-[0_20px_50px_-12px_rgba(129,140,248,0.5)] shadow-inner' },   // Indigo
];

const icons = [Users, Search, Target, Code2, BarChart2, Award, BookOpen, Layout];

export function ModulesPageV2() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredPhases = dsaCourse.phases.filter(phase => 
    phase.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    phase.topics.some(topic => topic.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#030303] text-slate-200 p-6 md:p-12 lg:p-20 font-sans">
      <UISwitcher />
      
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-slate-800/20 blur-[100px] rounded-full" />
         <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-900/20 blur-[100px] rounded-full" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto pt-4 md:pt-10">
        
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Course Overview
          </h1>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            Explore our comprehensive curriculum designed to take you from basics to advanced mastery.
          </p>
          
          {/* Simple Search */}
          <div className="mt-8 max-w-md mx-auto">
             <input
                type="text"
                placeholder="Find a module..."
                className="w-full px-6 py-3 rounded-full border border-slate-800 bg-slate-900/80 shadow-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-700 transition-all backdrop-blur-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 px-2 md:px-0">
          {filteredPhases.map((phase, index) => {
            const style = cardStyles[index % cardStyles.length];
            const Icon = icons[index % icons.length];
            const phaseNum = String(phase.phaseNumber).padStart(2, '0');

            return (
              <Link 
                to="/learning-path" 
                key={phase.id}
                className="group relative block"
              >
                 {/* Card Container */}
                 <div className={`
                    relative rounded-3xl p-6 pt-10 min-h-[260px]
                    transition-transform duration-500 ease-out group-hover:-translate-y-2
                    ${style.bg} ${style.text} ${style.shadow}
                    flex flex-col border border-white/5
                 `}>
                    {/* Circle Number Badge - Top Left Overlap */}
                    <div className="absolute -top-8 -left-4 w-20 h-20 rounded-full bg-[#0a0a0a] border-4 border-[#030303] shadow-[4px_4px_10px_rgba(0,0,0,0.5),-4px_-4px_10px_rgba(255,255,255,0.05)] flex items-center justify-center z-20 group-hover:scale-110 transition-transform duration-300">
                        <span className={`text-3xl font-bold tracking-tighter text-white drop-shadow-md`}>
                            {phaseNum}
                        </span>
                    </div>

                    {/* Content Layout */}
                    <div className="flex flex-col h-full relative z-10">
                        
                        {/* Header: Title aligned right */}
                        <div className="flex flex-col items-end text-right mb-4 pl-12">
                            <h3 className="text-xs font-bold tracking-widest uppercase opacity-70 mb-1">
                                Module
                            </h3>
                            <h2 className="text-xl md:text-2xl font-bold leading-tight">
                                {phase.title}
                            </h2>
                        </div>

                        {/* Icon: Floating somewhere in middle-right */}
                        <div className="absolute top-16 right-0 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500 pointer-events-none">
                           <Icon className="w-20 h-20" />
                        </div>

                        {/* Description / Topics */}
                        <div className="mt-auto">
                            <p className="text-sm font-medium leading-relaxed opacity-80 line-clamp-3 mb-4">
                                {phase.topics.map(t => t.title).join(' • ')}
                            </p>
                            
                            <div className="flex items-center justify-end">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-60 group-hover:opacity-100 transition-all duration-300">
                                    Start Learning <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>
                    </div>
                 </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
