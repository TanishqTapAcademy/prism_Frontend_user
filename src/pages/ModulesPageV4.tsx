import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Search, Target, Code2, BarChart2, Award, 
  BookOpen, Layout
} from 'lucide-react';
import { dsaCourse } from '../data/dsaCourse';
import { UISwitcher } from '../components/UISwitcher';

const icons = [Users, Search, Target, Code2, BarChart2, Award, BookOpen, Layout];

// Updated colors to match the user's "clean" dark mode design
const phaseConfig = [
  { 
    // Step 01: Orange -> Rose
    bg: 'bg-gradient-to-br from-orange-500 via-orange-600 to-rose-600', 
    shadow: 'shadow-[0_20px_50px_-12px_rgba(234,88,12,0.3)] group-hover:shadow-[0_25px_60px_-12px_rgba(234,88,12,0.4)]',
    text: 'text-orange-100/90',
    iconColor: 'text-orange-500',
    arrowBorder: 'border-l-orange-500'
  },
  { 
    // Step 02: Violet -> Indigo
    bg: 'bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700', 
    shadow: 'shadow-[0_20px_50px_-12px_rgba(124,58,237,0.3)] group-hover:shadow-[0_25px_60px_-12px_rgba(124,58,237,0.4)]',
    text: 'text-purple-100/90',
    iconColor: 'text-purple-500',
    arrowBorder: 'border-l-purple-500'
  },
  { 
    // Step 03: Pink -> Fuchsia
    bg: 'bg-gradient-to-br from-pink-500 via-rose-500 to-fuchsia-600', 
    shadow: 'shadow-[0_20px_50px_-12px_rgba(219,39,119,0.3)] group-hover:shadow-[0_25px_60px_-12px_rgba(219,39,119,0.4)]',
    text: 'text-pink-100/90',
    iconColor: 'text-pink-500',
    arrowBorder: 'border-l-pink-500'
  },
  { 
    // Step 04: Blue -> Indigo
    bg: 'bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600', 
    shadow: 'shadow-[0_20px_50px_-12px_rgba(37,99,235,0.3)] group-hover:shadow-[0_25px_60px_-12px_rgba(37,99,235,0.4)]',
    text: 'text-blue-100/90',
    iconColor: 'text-blue-500',
    arrowBorder: 'border-l-blue-500' // Not used on last item usually, but good to have
  },
];

export function ModulesPageV4() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPhases = dsaCourse.phases.filter(phase => 
    phase.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    phase.topics.some(topic => topic.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-neutral-800 overflow-x-hidden flex flex-col">
      <UISwitcher />
      
      {/* Header Area */}
      <div className="pt-16 pb-12 text-center px-4 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Learning Process
        </h1>
        <p className="text-neutral-400 max-w-2xl mx-auto mb-8 text-lg">
          A structured path to mastery. Follow the steps below.
        </p>

        {/* Search */}
        <div className="max-w-md mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-neutral-500" />
          </div>
          <input
            type="text"
            placeholder="Search modules..."
            className="block w-full pl-10 pr-3 py-3 border border-neutral-800 rounded-full leading-5 bg-neutral-900/80 text-neutral-200 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-700 focus:border-neutral-700 shadow-lg transition-all backdrop-blur-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-[1600px] mx-auto px-6 pb-32 flex-1 flex items-center justify-center">
        
        {/* Steps Wrapper - Responsive: Stack on mobile, Row on Large screens with overlap */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-y-16 lg:gap-y-0 lg:-space-x-12 xl:-space-x-16 w-full flex-wrap lg:flex-nowrap">

          {filteredPhases.map((phase, index) => {
            const config = phaseConfig[index % phaseConfig.length];
            const Icon = icons[index % icons.length];
            const phaseNum = String(phase.phaseNumber).padStart(2, '0');
            const isLast = index === filteredPhases.length - 1;

            // Z-index handling for overlap: First item highest z-index, last lowest? 
            // Or reverse? The image suggests left items might be on top or specific layering.
            // Let's use simple ascending z-index or descending based on design preference.
            // The provided code used z-10, z-20, z-30... ascending.
            const zIndex = 10 + (index * 10);

            return (
              <div 
                key={phase.id} 
                className={`relative w-full max-w-[320px] h-80 flex-shrink-0 group z-${zIndex}`}
                style={{ zIndex }}
              >
                <Link to="/learning-path" className="block w-full h-full relative">
                    {/* Colored Background Shape */}
                    <div 
                        className={`
                            absolute inset-0 transform -skew-x-12 rounded-tl-[3rem] rounded-br-[3rem]
                            transition-all duration-300 group-hover:scale-[1.02] border border-white/5
                            ${config.bg} ${config.shadow}
                        `}
                    />
                    
                    {/* Number & Title */}
                    <div className="absolute top-6 left-10 pointer-events-none">
                        <h2 className="text-6xl font-bold text-white tracking-tighter drop-shadow-md">
                            {phaseNum}
                        </h2>
                        <p className={`text-xs font-semibold tracking-[0.2em] uppercase mt-1 ${config.text}`}>
                            {phase.title.split(' ')[0]} {/* Show partial title for style if long */}
                        </p>
                    </div>

                    {/* Floating Card (Inset) */}
                    <div 
                        className="
                            absolute bottom-6 right-2 w-52 h-44 
                            bg-neutral-900/95 backdrop-blur-sm rounded-2xl 
                            border border-white/10 shadow-2xl 
                            flex flex-col items-center justify-center text-center p-5 
                            transition-transform duration-300 group-hover:-translate-y-2
                        "
                    >
                        <div className={`mb-3 ${config.iconColor}`}>
                            <Icon className="w-8 h-8 stroke-[1.5]" />
                        </div>
                        
                        <p className="text-sm font-medium text-neutral-400 line-clamp-2 mb-2">
                            {phase.title}
                        </p>
                         <p className="text-xs text-neutral-600 line-clamp-1 px-2">
                            {phase.topics.length} Topics
                        </p>
                        
                        {/* Arrow Connector Box (The rotated square) */}
                        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-neutral-900 border-t border-r border-white/10 transform rotate-45 rounded-sm shadow-lg z-[-1]" />
                        
                        {/* Accent Triangle on Arrow Tip (Only if not last) */}
                        {!isLast && (
                            <div className={`
                                absolute -right-[18px] top-1/2 -translate-y-1/2 w-0 h-0 
                                border-t-[6px] border-t-transparent 
                                border-l-[8px] ${config.arrowBorder} 
                                border-b-[6px] border-b-transparent 
                                hidden lg:block
                            `} />
                        )}
                    </div>
                </Link>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}
