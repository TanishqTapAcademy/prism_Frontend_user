import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Calculator, Code2, Database, GitBranch, Layers, Network, Terminal, Cpu, Globe, Binary, Key, Braces, Box, Check, Palette, Shuffle, Sparkles, Cloud, Server, Layout, Shield, Search, Command, Monitor } from "lucide-react";
import dsaImage from "../assets/dsa.png";
import webDevImage from "../assets/webDevlopment.png";
import { cn } from "../lib/utils";
import { Platform3D } from "../components/Platform3D";
import { HolographicPlatform } from "../components/HolographicPlatform";
import { ImmersivePlatform3D } from "../components/ImmersivePlatform3D";

// Define local types since we removed the import
type DsaTopic = {
  id: string;
  title: string;
  description: string;
  link?: string;
  image?: string;
};

type DsaPhase = {
  id: string;
  phaseNumber: number;
  title: string;
  topics: DsaTopic[];
};

type DsaCourse = {
  id: string;
  title: string;
  phases: DsaPhase[];
};

type HologramBase = "platform" | "holographic" | "immersive";

// Local Full Stack Course Data
const fullStackCourse: DsaCourse = {
  id: "fs-course",
  title: "",
  phases: [
    {
      id: "phase-1",
      phaseNumber: 1,
      title: "Full Stack Development",
      topics: [
        { 
          id: "fs-1", 
          title: "Data Structures & Algorithms", 
          description: "Master the fundamentals of DSA to crack coding interviews and build efficient software.",
          link: "/learning-path",
          image: dsaImage
        },
        { 
          id: "fs-2", 
          title: "Web Development", 
          description: "Learn modern web technologies including React, Next.js, and responsive design principles.",
          image: webDevImage
        }
      ],
    },
  ],
};

// Map phases to specific icons or styles if desired, otherwise randomized/hashed
// Added Cloud, Server, Layout, Shield for better matching
const ICONS = [Code2, Globe, Network, Database, Terminal, Cloud, Server, Layout, Shield, Calculator, Layers, GitBranch, Cpu, Binary, Key, Braces, Box, BookOpen];

const COLORS = [
  { id: 'blue', name: 'Blue', hex: '#60a5fa', text: 'text-blue-400', textLight: 'text-blue-200', hover: 'group-hover:text-blue-300', bg: 'bg-blue-400', bgSoft: 'bg-blue-400/10', border: 'border-blue-400/30', borderSoft: 'border-blue-400/20' },
  { id: 'purple', name: 'Purple', hex: '#c084fc', text: 'text-purple-400', textLight: 'text-purple-200', hover: 'group-hover:text-purple-300', bg: 'bg-purple-400', bgSoft: 'bg-purple-400/10', border: 'border-purple-400/30', borderSoft: 'border-purple-400/20' },
  { id: 'green', name: 'Green', hex: '#4ade80', text: 'text-green-400', textLight: 'text-green-200', hover: 'group-hover:text-green-300', bg: 'bg-green-400', bgSoft: 'bg-green-400/10', border: 'border-green-400/30', borderSoft: 'border-green-400/20' },
  { id: 'orange', name: 'Orange', hex: '#fb923c', text: 'text-orange-400', textLight: 'text-orange-200', hover: 'group-hover:text-orange-300', bg: 'bg-orange-400', bgSoft: 'bg-orange-400/10', border: 'border-orange-400/30', borderSoft: 'border-orange-400/20' },
  { id: 'red', name: 'Red', hex: '#f87171', text: 'text-red-400', textLight: 'text-red-200', hover: 'group-hover:text-red-300', bg: 'bg-red-400', bgSoft: 'bg-red-400/10', border: 'border-red-400/30', borderSoft: 'border-red-400/20' },
  { id: 'cyan', name: 'Cyan', hex: '#22d3ee', text: 'text-cyan-400', textLight: 'text-cyan-200', hover: 'group-hover:text-cyan-300', bg: 'bg-cyan-400', bgSoft: 'bg-cyan-400/10', border: 'border-cyan-400/30', borderSoft: 'border-cyan-400/20' },
  { id: 'pink', name: 'Pink', hex: '#f472b6', text: 'text-pink-400', textLight: 'text-pink-200', hover: 'group-hover:text-pink-300', bg: 'bg-pink-400', bgSoft: 'bg-pink-400/10', border: 'border-pink-400/30', borderSoft: 'border-pink-400/20' },
  { id: 'yellow', name: 'Yellow', hex: '#facc15', text: 'text-yellow-400', textLight: 'text-yellow-200', hover: 'group-hover:text-yellow-300', bg: 'bg-yellow-400', bgSoft: 'bg-yellow-400/10', border: 'border-yellow-400/30', borderSoft: 'border-yellow-400/20' },
];

const getRandomIcon = (id: string) => {
  const index = id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return ICONS[index % ICONS.length];
};

const getColorForTopic = (mode: 'single' | 'multi', selectedId: string, topicId: string) => {
  if (mode === 'single') {
    return COLORS.find(c => c.id === selectedId) || COLORS[0];
  }
  const index = topicId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return COLORS[index % COLORS.length];
};

const CourseCard = ({ topic, index, color, glassMode }: { topic: DsaTopic; index: number; color: typeof COLORS[0]; glassMode: boolean }) => {
  const Icon = getRandomIcon(topic.id);
  const isNew = index % 5 === 2; // Mock "New" badge for visual parity
  const progress = index % 3 === 0 ? 30 : 0; // Mock progress
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();

  const handleStartLearning = () => {
    if (topic.link) {
      navigate(topic.link);
    }
  };

  return (
    <div 
      className={cn(
        "group perspective-[1000px] relative",
        topic.link && "cursor-pointer"
      )}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={handleStartLearning}
    >
      <motion.div
        initial={false}
        whileHover={{ y: -5 }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full"
      >
        {/* FRONT FACE - EXACT ORIGINAL DESIGN */}
        <div 
          className="flex flex-col gap-3"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className={cn(
            "relative aspect-square w-full overflow-hidden rounded-2xl border shadow-lg transition-all duration-300",
            // Background logic:
            glassMode 
              ? cn(color.bgSoft, "backdrop-blur-xl border-white/10") 
              : "bg-white/5 border-white/10 backdrop-blur-sm",
            
            "group-hover:shadow-lg",
            // Fallback for dynamic shadows
            `group-hover:shadow-${color.id}-500/10`,
            glassMode && "group-hover:bg-opacity-20"
          )}>
            <div className="absolute inset-0 flex items-center justify-center">
              {topic.image ? (
                <img 
                  src={topic.image} 
                  alt={topic.title} 
                  className="h-52 object-contain transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <Icon 
                  className={cn(
                    "h-16 w-16 transition-transform duration-500 group-hover:scale-110",
                    color.text,
                    color.hover
                  )} 
                  strokeWidth={1.5} 
                />
              )}
            </div>
            
            {/* Mock Progress Bar */}
            {progress > 0 && (
               <div className="absolute bottom-4 left-4 right-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
                 <div className={cn("h-full rounded-full", color.bg)} style={{ width: `${progress}%` }} />
               </div>
            )}

            {isNew && (
              <div className={cn(
                "absolute top-3 right-3 rounded-full px-2 py-0.5 text-xs font-medium backdrop-blur-sm border",
                color.bgSoft.replace('/10', '/20'), // Slightly darker bg for badge
                color.textLight,
                color.border
              )}>
                NEW
              </div>
            )}
          </div>
          
          <div className="flex flex-col px-1">
            <h3 className="text-lg font-medium text-white/90 group-hover:text-white transition-colors line-clamp-2">
              {topic.title}
            </h3>
            <p className="text-sm text-white/40 mt-1">
              {Math.floor(Math.random() * 10) + 3} lessons
            </p>
          </div>
        </div>

        {/* BACK FACE */}
        <div 
          className={cn(
            "absolute inset-0 rounded-2xl border shadow-xl overflow-hidden p-5 flex flex-col",
            glassMode 
              ? cn(color.bgSoft, "backdrop-blur-xl border-white/10") 
              : "bg-black/90 border-white/20 backdrop-blur-md", 
          )}
          style={{ 
            backfaceVisibility: "hidden", 
            transform: "rotateY(180deg)" 
          }}
        >
          <div className="flex items-center gap-3 mb-3 shrink-0">
            <div className={cn("p-2 rounded-lg bg-white/5 shrink-0", color.text)}>
              {topic.image ? (
                <img src={topic.image} alt="" className="w-5 h-5 object-contain" />
              ) : (
                <Icon className="w-5 h-5" />
              )}
            </div>
            <h3 className="text-base font-semibold text-white leading-tight line-clamp-2">
              {topic.title}
            </h3>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
            <p className="text-xs text-white/70 leading-relaxed">
              {topic.description}
            </p>
          </div>

          <div className="pt-3 border-t border-white/10 mt-auto shrink-0">
            <button 
              className={cn(
              "w-full py-2 rounded-lg font-medium text-xs transition-all transform active:scale-95 hover:shadow-lg flex items-center justify-center gap-2",
              color.bg,
              "text-white shadow-md hover:brightness-110"
            )}>
              Start Learning
              <Command className="w-3 h-3 opacity-70" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const NewCourseCard = ({ topic, index, color, glassMode, hologramBase }: { topic: DsaTopic; index: number; color: typeof COLORS[0]; glassMode: boolean; hologramBase: HologramBase }) => {
  const Icon = getRandomIcon(topic.id);
  const isNew = index % 5 === 2;
  const progress = index % 3 === 0 ? 30 : 0;
  const [isFlipped, setIsFlipped] = useState(false);
  const lessonsCount = (topic.id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % 10) + 3;
  const navigate = useNavigate();

  const handleStartLearning = () => {
    if (topic.link) {
      navigate(topic.link);
    }
  };

  return (
    <div
      className={cn("group perspective-[1000px] relative", topic.link && "cursor-pointer")}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={handleStartLearning}
    >
      <motion.div
        initial={false}
        whileHover={{ y: -4 }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full"
      >
        {/* FRONT FACE */}
        <div style={{ backfaceVisibility: "hidden" }}>
          <div
            className={cn(
              "relative aspect-square w-full border border-white/10 rounded-2xl p-5 overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(6,182,212,0.15)] flex flex-col",
              glassMode ? cn(color.bgSoft, "backdrop-blur-xl") : "bg-black/40 backdrop-blur-xl",
            )}
            style={{
              borderColor: glassMode ? undefined : "rgba(255, 255, 255, 0.1)",
            }}
          >
            {/* Hover Glow Bottom */}
            <div
              className={cn(
                "absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-1 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                color.bg,
              )}
            />

            <div className="relative flex-1 min-h-0 flex flex-col items-center justify-center mb-3 perspective-[800px]">
              {/* Holographic Platform Base */}
              <div className="scale-100 transform translate-y-6">
                {hologramBase === "platform" && (
                  <Platform3D
                    size={160}
                    icon={
                      topic.image ? (
                        <img 
                          src={topic.image} 
                          alt={topic.title} 
                          className="w-14 h-14 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                        />
                      ) : (
                        <Icon
                          className={cn("w-14 h-14 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]", color.text)}
                          strokeWidth={1.5}
                        />
                      )
                    }
                    selectionColor={color.hex}
                    selected={true}
                    locked={false}
                  />
                )}

                {hologramBase === "holographic" && (
                  <HolographicPlatform
                    size={200}
                    icon={
                      topic.image ? (
                        <img 
                          src={topic.image} 
                          alt={topic.title} 
                          className="w-14 h-14 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                        />
                      ) : (
                        <Icon
                          className={cn("w-14 h-14 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]", color.text)}
                          strokeWidth={1.5}
                        />
                      )
                    }
                    selectionColor={color.hex}
                    selected={true}
                    label=""
                    locked={false}
                  />
                )}

                {hologramBase === "immersive" && (
                  <ImmersivePlatform3D
                    size={220}
                    icon={
                      topic.image ? (
                        <img 
                          src={topic.image} 
                          alt={topic.title} 
                          className="w-14 h-14 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                        />
                      ) : (
                        <Icon
                          className={cn("w-14 h-14 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]", color.text)}
                          strokeWidth={1.5}
                        />
                      )
                    }
                    selectionColor={color.hex}
                    selected={true}
                    label=""
                    locked={false}
                  />
                )}
              </div>
            </div>

            <div className="space-y-4 relative z-10 mt-auto">
              {/* Progress Bar */}
              {progress > 0 && (
                <div className="w-full bg-slate-800/50 h-1.5 rounded-full overflow-hidden backdrop-blur-sm">
                  <div
                    className={cn("h-full rounded-full relative shadow-[0_0_10px_rgba(255,255,255,0.3)]", color.bg)}
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-3 bg-white/50 blur-[2px] rounded-full" />
                  </div>
                </div>
              )}

              {isNew && (
                <div
                  className={cn(
                    "absolute top-4 right-4 px-2 py-0.5 rounded border border-slate-700 bg-slate-800/50 text-[10px] tracking-widest font-semibold shadow-sm z-20",
                    color.text,
                  )}
                >
                  NEW
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BACK FACE (Details) */}
        <div
          className={cn(
            "absolute inset-0 rounded-2xl border border-white/10 overflow-hidden p-5 flex flex-col",
            glassMode ? cn(color.bgSoft, "backdrop-blur-xl") : "bg-black/60 backdrop-blur-xl",
          )}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="flex items-center gap-3 mb-3 shrink-0">
            <div className={cn("p-2 rounded-lg bg-white/5 shrink-0", color.text)}>
              {topic.image ? (
                <img src={topic.image} alt="" className="w-5 h-5 object-contain" />
              ) : (
                <Icon className="w-5 h-5" />
              )}
            </div>
            <h3 className="text-base font-semibold text-white leading-tight line-clamp-2">{topic.title}</h3>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
            <p className="text-xs text-white/80 leading-relaxed">{topic.description}</p>
          </div>

          <div className="pt-3 border-t border-white/10 mt-auto shrink-0">
            <button
              className={cn(
                "w-full py-2 rounded-lg font-medium text-xs transition-all transform active:scale-95 hover:shadow-lg flex items-center justify-center gap-2",
                color.bg,
                "text-white shadow-md hover:brightness-110",
              )}
            >
              Start Learning
              <Command className="w-3 h-3 opacity-70" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Title OUTSIDE the flipping box (always visible) */}
      <div className="mt-3 px-1">
        <h3 className="text-lg font-medium text-white/90 group-hover:text-white transition-colors line-clamp-2 text-center">
          {topic.title}
        </h3>
        <p className="text-sm text-white/40 mt-1 text-center">{lessonsCount} lessons</p>
      </div>
    </div>
  );
};

const StepCourses = () => {
  const [colorMode, setColorMode] = useState<'single' | 'multi'>('single');
  const [glassMode, setGlassMode] = useState<boolean>(false);
  const [designMode, setDesignMode] = useState<'classic' | 'holographic'>('classic');
  const [hologramBase, setHologramBase] = useState<HologramBase>("platform");
  const [selectedColorId, setSelectedColorId] = useState<string>('blue');
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Filter logic
  const filteredPhases = fullStackCourse.phases.map(phase => ({
    ...phase,
    topics: phase.topics.filter(topic => 
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      phase.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(phase => phase.topics.length > 0);

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-transparent p-6 pt-24 pb-20">
      <div className="mx-auto max-w-7xl space-y-16">
        
        {/* Header Section with Search */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="w-full max-w-2xl relative z-20">
             <motion.div 
               initial={{ opacity: 0, y: -10 }}
               animate={{ opacity: 1, y: 0 }}
               className="relative group"
             >
               <div className={cn(
                 "absolute -inset-0.5 rounded-2xl bg-linear-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-500",
                 isSearchFocused && "opacity-100 blur-lg duration-200"
               )} />
               
               <div className={cn(
                 "relative flex items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2 transition-all duration-300",
                 isSearchFocused ? "bg-white/10 border-white/20 shadow-2xl scale-[1.01]" : "hover:bg-white/10"
               )}>
                 <Search className={cn(
                   "w-6 h-6 ml-3 mr-3 transition-colors duration-300",
                   isSearchFocused ? "text-blue-400" : "text-white/40 group-hover:text-white/60"
                 )} />
                 
                 <input
                   type="text"
                   placeholder="Search courses, topics, or stacks..."
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   onFocus={() => setIsSearchFocused(true)}
                   onBlur={() => setIsSearchFocused(false)}
                   className="w-full bg-transparent border-none outline-none text-lg text-white placeholder-white/30 font-light h-12"
                 />
                 
                
               </div>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="mt-4 flex flex-wrap gap-2 px-1"
             >
               {["Full Stack", "React", "Node.js", "AWS", "System Design"].map((tag) => (
                 <button
                   key={tag}
                   onClick={() => setSearchQuery(tag)}
                   className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-white/40 hover:text-white transition-all duration-200"
                 >
                   {tag}
                 </button>
               ))}
             </motion.div>
          </div>

          {/* Color Customization Controls */}
          <div className="flex flex-col gap-3 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
            <div className="flex gap-1 bg-black/20 p-1 rounded-xl">
              <button
                onClick={() => setColorMode('single')}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  colorMode === 'single' ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                )}
              >
                <Palette className="w-4 h-4" />
                Single
              </button>
              <button
                onClick={() => setColorMode('multi')}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  colorMode === 'multi' ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                )}
              >
                <Shuffle className="w-4 h-4" />
                Multi
              </button>
              <div className="w-px bg-white/10 mx-1" />
              <button
                onClick={() => setGlassMode(!glassMode)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  glassMode ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                )}
              >
                <Sparkles className="w-4 h-4" />
                Tint
              </button>
              <div className="w-px bg-white/10 mx-1" />
              <button
                onClick={() => setDesignMode(designMode === 'classic' ? 'holographic' : 'classic')}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  designMode === 'holographic' ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                )}
              >
                <Monitor className="w-4 h-4" />
                {designMode === 'classic' ? 'Classic' : 'Holo'}
              </button>
            </div>

            {/* Hologram Base Tabs (only relevant for Holo design) */}
            <div
              className={cn(
                "flex gap-1 bg-black/20 p-1 rounded-xl",
                designMode === "classic" && "opacity-40 pointer-events-none"
              )}
            >
              <button
                onClick={() => setHologramBase("platform")}
                className={cn(
                  "px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all",
                  hologramBase === "platform" ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                )}
              >
                Platform
              </button>
              <button
                onClick={() => setHologramBase("holographic")}
                className={cn(
                  "px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all",
                  hologramBase === "holographic" ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                )}
              >
                Holographic
              </button>
              <button
                onClick={() => setHologramBase("immersive")}
                className={cn(
                  "px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all",
                  hologramBase === "immersive" ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/60"
                )}
              >
                Immersive
              </button>
            </div>

            {colorMode === 'single' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-4 gap-2 px-1 pb-1"
              >
                {COLORS.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColorId(color.id)}
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110",
                      color.bg,
                      selectedColorId === color.id ? "ring-2 ring-white ring-offset-2 ring-offset-black/50 scale-110" : "opacity-70 hover:opacity-100"
                    )}
                    title={color.name}
                  >
                    {selectedColorId === color.id && <Check className="w-4 h-4 text-white drop-shadow-md" strokeWidth={3} />}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* Phases */}
        <div className="space-y-16">
          <AnimatePresence mode="popLayout">
            {filteredPhases.length > 0 ? (
              filteredPhases.map((phase, phaseIndex) => {
                 return (
                  <motion.section
                    key={phase.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, delay: phaseIndex * 0.1 }}
                  >
                    <div className="mb-8 flex items-baseline gap-4 border-b border-white/5 pb-4">
                       <h2 className="text-2xl font-semibold text-white tracking-tight">
                         {phase.title}
                       </h2>
                       {/* <span className={cn(
                         "text-sm font-medium px-2 py-0.5 rounded-md border",
                         colorMode === 'single' 
                          ? cn(badgeColor.text, badgeColor.bgSoft, badgeColor.borderSoft)
                          : "text-blue-400 bg-blue-400/10 border-blue-400/20"
                       )}>
                         Phase {phase.phaseNumber}
                       </span> */}
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
                      {phase.topics.map((topic, i) => (
                        designMode === 'classic' ? (
                          <CourseCard 
                            key={topic.id} 
                            topic={topic} 
                            index={i} 
                            color={getColorForTopic(colorMode, selectedColorId, topic.id)}
                            glassMode={glassMode}
                          />
                        ) : (
                          <NewCourseCard
                            key={topic.id} 
                            topic={topic} 
                            index={i} 
                            color={getColorForTopic(colorMode, selectedColorId, topic.id)}
                            glassMode={glassMode}
                            hologramBase={hologramBase}
                          />
                        )
                      ))}
                    </div>
                  </motion.section>
                );
              })
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
                  <Search className="w-8 h-8 text-white/20" />
                </div>
                <h3 className="text-xl font-medium text-white mb-2">No courses found</h3>
                <p className="text-white/40">Try searching for "React", "AWS", or "System Design"</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  )
}

export default StepCourses
