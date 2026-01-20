import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Search, 
  Target, 
  Code2, 
  BarChart2, 
  Award, 
  BookOpen, 
  Layout, 
  Filter, 
  ArrowRight
} from 'lucide-react';
import { dsaCourse } from '../data/dsaCourse';
import { UISwitcher } from '../components/UISwitcher';

// Map icons and colors to phases for visual variety
const phaseConfig = [
  { icon: Users, color: 'bg-orange-500', lightColor: 'text-orange-50', border: 'border-orange-500' },
  { icon: Search, color: 'bg-blue-500', lightColor: 'text-blue-50', border: 'border-blue-500' },
  { icon: Target, color: 'bg-slate-700', lightColor: 'text-slate-300', border: 'border-slate-700' },
  { icon: Code2, color: 'bg-teal-600', lightColor: 'text-teal-50', border: 'border-teal-600' },
  { icon: BarChart2, color: 'bg-rose-500', lightColor: 'text-rose-50', border: 'border-rose-500' },
  { icon: Award, color: 'bg-indigo-600', lightColor: 'text-indigo-100', border: 'border-indigo-600' },
  { icon: BookOpen, color: 'bg-purple-600', lightColor: 'text-purple-50', border: 'border-purple-600' },
  { icon: Layout, color: 'bg-emerald-600', lightColor: 'text-emerald-50', border: 'border-emerald-600' },
];

export function ModulesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter phases based on search query
  const filteredPhases = dsaCourse.phases.filter(phase => 
    phase.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    phase.topics.some(topic => topic.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#030303] text-slate-200 p-6 md:p-12 lg:p-20 font-sans selection:bg-purple-500/30">
      
      <UISwitcher />

      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/10 blur-[100px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-900/10 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4 drop-shadow-sm">
              Course Material
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl font-light">
              Select a chapter below to begin your session. Explore the modules designed to enhance your understanding.
            </p>
          </div>

          {/* Tools / Search Bar */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-500 group-focus-within:text-purple-400 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search chapters..."
                className="block w-full md:w-80 pl-10 pr-3 py-3 border border-slate-800 rounded-2xl leading-5 bg-slate-900/50 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 sm:text-sm backdrop-blur-sm transition-all shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {/* Filter Button (Visual only for now) */}
            <button className="flex items-center justify-center px-4 py-3 border border-slate-800 rounded-2xl bg-slate-900/50 text-slate-300 hover:bg-slate-800 hover:text-white transition-all backdrop-blur-sm">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-10 lg:gap-14">
          {filteredPhases.length > 0 ? (
            filteredPhases.map((phase, index) => {
              // Cycle through configs if we have more phases than configs
              const config = phaseConfig[index % phaseConfig.length];
              const Icon = config.icon;

              return (
                <Link 
                  to="/learning-path" 
                  key={phase.id}
                  className="group relative block w-full rounded-[2.5rem] bg-slate-900/40 ring-1 ring-white/10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_60px_-12px_rgba(100,50,255,0.15)] overflow-visible z-0 hover:z-10"
                >
                  {/* Floating Badge */}
                  <div className="absolute left-8 top-1/2 -translate-y-1/2 z-20">
                    <div className={`flex flex-col items-center justify-center w-[4.5rem] h-28 rounded-full border-[6px] border-[#0a0a0a] ${config.color} transition-transform duration-300 group-hover:scale-110 shadow-[0_15px_35px_-8px_rgba(0,0,0,0.4)]`}>
                      <span className="text-[0.65rem] font-bold tracking-widest uppercase text-white/90 mb-0.5 shadow-sm">
                        Chap
                      </span>
                      <span className="text-3xl font-bold text-white tracking-tighter drop-shadow-md">
                        {String(phase.phaseNumber).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-[2.5rem] h-full flex flex-col">
                    {/* Top Section */}
                    <div className="h-40 bg-slate-900/80 flex items-center justify-end pr-10 md:pr-12 relative z-0 border-b border-white/5">
                      <Icon className="w-12 h-12 text-slate-400 stroke-[1.5] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 drop-shadow-lg group-hover:text-white" />
                    </div>

                    {/* Bottom Section */}
                    <div className={`flex-1 min-h-[11rem] ${config.color} flex flex-col justify-center pl-32 pr-8 text-white relative z-0 shadow-[inset_0_4px_20px_rgba(0,0,0,0.2)]`}>
                      <h3 className="text-xl font-bold uppercase tracking-tight mb-2 drop-shadow-sm line-clamp-2">
                        {phase.title}
                      </h3>
                      <p className={`text-sm ${config.lightColor} leading-relaxed font-medium drop-shadow-sm line-clamp-3 opacity-90`}>
                         {phase.topics.slice(0, 3).map(t => t.title).join(', ')}
                         {phase.topics.length > 3 && '...'}
                      </p>
                      
                      {/* Arrow indication on hover */}
                      <div className="mt-4 flex items-center text-xs font-bold uppercase tracking-wider opacity-0 transform translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                        Start Module <ArrowRight className="ml-1 w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
              <Search className="w-16 h-16 mb-4 opacity-20" />
              <p className="text-xl font-light">No modules found matching "{searchQuery}"</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-4 px-6 py-2 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors text-sm"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
