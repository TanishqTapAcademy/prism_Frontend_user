import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Search, Target, Code2, BarChart2, Award, 
  BookOpen, Layout, ArrowRight, Hexagon, Sparkles
} from 'lucide-react';
import { dsaCourse } from '../data/dsaCourse';
import { UISwitcher } from '../components/UISwitcher';

const icons = [Users, Search, Target, Code2, BarChart2, Award, BookOpen, Layout];

// Vibrant colors for each phase
const phaseColors = [
  { 
    main: '#F97316', // Orange
    glow: 'rgba(249, 115, 22, 0.6)', 
    bg: 'from-orange-500/10 to-transparent',
    border: 'border-orange-500/50',
    text: 'text-orange-400'
  },
  { 
    main: '#3B82F6', // Blue
    glow: 'rgba(59, 130, 246, 0.6)', 
    bg: 'from-blue-500/10 to-transparent',
    border: 'border-blue-500/50',
    text: 'text-blue-400'
  },
  { 
    main: '#14B8A6', // Teal
    glow: 'rgba(20, 184, 166, 0.6)', 
    bg: 'from-teal-500/10 to-transparent',
    border: 'border-teal-500/50',
    text: 'text-teal-400'
  },
  { 
    main: '#A855F7', // Purple
    glow: 'rgba(168, 85, 247, 0.6)', 
    bg: 'from-purple-500/10 to-transparent',
    border: 'border-purple-500/50',
    text: 'text-purple-400'
  },
  { 
    main: '#F43F5E', // Rose
    glow: 'rgba(244, 63, 94, 0.6)', 
    bg: 'from-rose-500/10 to-transparent',
    border: 'border-rose-500/50',
    text: 'text-rose-400'
  },
  { 
    main: '#EAB308', // Yellow
    glow: 'rgba(234, 179, 8, 0.6)', 
    bg: 'from-yellow-500/10 to-transparent',
    border: 'border-yellow-500/50',
    text: 'text-yellow-400'
  },
];

export function ModulesPageV3() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        container.scrollLeft += e.deltaY;
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div className="h-screen bg-[#050505] text-white font-sans overflow-hidden flex flex-col relative">
      <UISwitcher />
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '5s' }} />
        <div className="absolute top-[30%] left-[40%] w-[500px] h-[500px] bg-emerald-600/5 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 w-full p-8 z-30 pointer-events-none">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6 text-purple-400 animate-pulse" />
            <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              Interactive Roadmap
            </h1>
          </div>
          <p className="text-slate-300 max-w-lg text-lg drop-shadow-md">
            Scroll horizontally to navigate through your learning journey.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-x-auto overflow-y-hidden relative flex items-center custom-scrollbar"
        // Removed scrollBehavior: 'smooth' as it conflicts with the wheel event listener causing stuttering
      >
        <div className="flex items-center px-32 min-w-max relative py-20">
          
          {/* Connecting Path */}
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ minWidth: '100%' }}>
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                {dsaCourse.phases.map((_, i) => {
                   const color = phaseColors[i % phaseColors.length].main;
                   const offset = (i / (dsaCourse.phases.length - 1)) * 100;
                   return <stop key={i} offset={`${offset}%`} stopColor={color} />;
                })}
              </linearGradient>
              <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d={`M 0,${window.innerHeight / 2} ${dsaCourse.phases.map((_, i) => {
                const x = 120 + i * 420;
                const y = window.innerHeight / 2 + (i % 2 === 0 ? -130 : 130);
                const prevX = i === 0 ? 0 : 120 + (i - 1) * 420;
                const prevY = i === 0 ? window.innerHeight / 2 : window.innerHeight / 2 + ((i - 1) % 2 === 0 ? -130 : 130);
                const midX = (prevX + x) / 2;
                return `C ${midX},${prevY} ${midX},${y} ${x},${y}`;
              }).join(' ')}`}
              fill="none"
              stroke="url(#pathGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#neonGlow)"
              className="opacity-60"
            />
          </svg>

          {/* Cards */}
          {dsaCourse.phases.map((phase, index) => {
            const Icon = icons[index % icons.length];
            const isEven = index % 2 === 0;
            const phaseNum = String(phase.phaseNumber).padStart(2, '0');
            const color = phaseColors[index % phaseColors.length];

            return (
              <div 
                key={phase.id} 
                className={`relative w-[340px] mx-10 flex flex-col items-center group z-10 ${isEven ? 'mb-56' : 'mt-56'}`}
              >
                {/* Connection Dot */}
                <div 
                    className={`
                      absolute left-1/2 -translate-x-1/2 
                      ${isEven ? 'bottom-[-65px]' : 'top-[-65px]'}
                      w-5 h-5 rounded-full bg-[#0a0a0a] border-[3px] z-20 shadow-[0_0_15px_currentColor]
                    `}
                    style={{ borderColor: color.main, color: color.main }}
                >
                    <div className="absolute inset-0 bg-current opacity-50 rounded-full animate-ping" />
                </div>

                {/* Vertical Line */}
                <div 
                    className={`
                      absolute left-1/2 -translate-x-1/2 w-[2px]
                      ${isEven ? 'bottom-[-55px] h-14' : 'top-[-55px] h-14'}
                    `}
                    style={{ 
                        background: `linear-gradient(to ${isEven ? 'top' : 'bottom'}, ${color.main}, transparent)` 
                    }} 
                />

                <Link to="/learning-path" className="block w-full perspective-1000">
                  <div 
                    className={`
                        relative bg-[#121212] border p-6 rounded-[2rem]
                        transition-all duration-300 hover:scale-105 hover:-translate-y-2
                        shadow-2xl overflow-visible h-[420px] flex flex-col
                        group-hover:shadow-[0_0_30px_-5px_currentColor]
                    `}
                    style={{ 
                        borderColor: color.main + '40', // 25% opacity
                        color: color.main 
                    }}
                  >
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${color.bg} opacity-20 group-hover:opacity-30 transition-opacity rounded-[2rem]`} />
                    
                    {/* Header Icon */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                      <div className="relative flex items-center justify-center w-24 h-24 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                         <Hexagon 
                            className="absolute inset-0 w-full h-full fill-[#1a1a1a] stroke-[2px] transition-all duration-300" 
                            style={{ stroke: color.main }}
                         />
                         <Icon className="w-10 h-10 text-white relative z-10" />
                      </div>
                    </div>

                    <div className="pt-12 text-center relative z-10 flex flex-col h-full px-2">
                      {/* Phase Label */}
                      <div className="flex justify-center mb-4">
                        <span 
                            className={`px-4 py-1.5 rounded-full text-xs font-extrabold tracking-widest uppercase border ${color.border} bg-[#000]/60 backdrop-blur-md shadow-lg`}
                            style={{ color: color.main }}
                        >
                            Phase {phaseNum}
                        </span>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-3xl font-bold text-white mb-4 leading-tight drop-shadow-md">
                        {phase.title}
                      </h3>
                      
                      {/* Topics */}
                      <p className="text-base text-slate-300 mb-6 leading-relaxed font-medium line-clamp-4">
                        {phase.topics.map(t => t.title).join(' • ')}
                      </p>

                      {/* Explore Button */}
                      <div className="mt-auto pb-2">
                         <button 
                            className={`
                                group/btn relative overflow-hidden rounded-xl px-8 py-3 text-sm font-bold uppercase tracking-wider text-white w-full
                                transition-all duration-300 hover:shadow-[0_0_20px_-5px_currentColor]
                            `}
                            style={{ backgroundColor: color.main, color: color.main }}
                         >
                            <span className="absolute inset-0 bg-current opacity-100" />
                            <div className="relative z-10 flex items-center justify-center gap-2 text-[#000]">
                                Explore
                                <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                            </div>
                         </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
          
          <div className="w-60" />
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
}
