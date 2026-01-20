import { Link, useLocation } from 'react-router-dom';
import { Layout, Grid, Waypoints, Layers } from 'lucide-react';

export function UISwitcher() {
  const location = useLocation();
  
  const options = [
    { path: '/modules', label: 'Modern Cards', icon: Layout },
    { path: '/modules/v2', label: 'Creative Grid', icon: Grid },
    { path: '/modules/v3', label: 'Path Flow', icon: Waypoints },
    { path: '/modules/v4', label: 'Process Steps', icon: Layers },
  ];

  return (
    <div className="fixed top-6 right-6 z-50 flex gap-2 p-1.5 bg-slate-900/90 backdrop-blur-md rounded-full border border-white/10 shadow-2xl">
      {options.map((option) => {
        const isActive = location.pathname === option.path;
        const Icon = option.icon;
        
        return (
          <Link
            key={option.path}
            to={option.path}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${isActive 
                ? 'bg-white text-black shadow-lg transform scale-105' 
                : 'text-slate-400 hover:text-white hover:bg-white/10'
              }
            `}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{option.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
