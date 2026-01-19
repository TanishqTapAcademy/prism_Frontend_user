import { useState, useEffect } from "react";
import { Platform3D, GemIcon } from "../components/Platform3D";
import { dsaCourse } from "../data/dsaCourse";

type PathItem = {
  id: string;
  title: string;
  locked: boolean;
  completed: boolean;
  isPhase: boolean;
  color: string; // Add color to path item
};

// Major & Minor Colors from user request
const COLORS = {
  majorRed: "#FF1919",
  majorOrange: "#FF8800",
  majorYellow: "#FFEA00",
  minorGreen: "#19FF94",
  minorCyan: "#00D5FF",
  minorPurple: "#6633FF",
};

const getPhaseColor = (phaseNumber: number) => {
  const palette = [
    COLORS.majorRed,
    COLORS.majorOrange,
    COLORS.majorYellow,
    COLORS.minorGreen,
    COLORS.minorCyan,
    COLORS.minorPurple,
  ];
  return palette[phaseNumber % palette.length];
};

const getPhaseIcon = (phaseNumber: number) => {
  switch (phaseNumber) {
    case 0:
      return "🧱";
    case 1:
      return "🧩";
    case 2:
      return "🪟";
    case 3:
      return "🔑";
    case 4:
      return "🔗";
    case 5:
      return "📚";
    case 6:
      return "🌀";
    case 7:
      return "🌳";
    default:
      return "📘";
  }
};

export function LearningPathPage() {
  // Navigation state
  const [currentView, setCurrentView] = useState<"course" | "phase">("course");
  // Used for both:
  // - course view: which phase is visually "highlighted" (selection ring)
  // - phase view: which phase we're currently inside
  const [selectedPhaseId, setSelectedPhaseId] = useState<string | null>(
    dsaCourse.phases[0]?.id ?? null
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  // Animation states
  const [isLoaded, setIsLoaded] = useState(false);
  const [visibleNodes, setVisibleNodes] = useState<string[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const courseDescription =
    "This is the finalized, locked syllabus order for the Data Structures & Algorithms course.";
  const totalTopics = dsaCourse.phases.reduce((acc, p) => acc + p.topics.length, 0);

  // Get current color based on selection
  const getCurrentColor = () => {
    if (selectedPhaseId) {
      const phase = dsaCourse.phases.find((p) => p.id === selectedPhaseId);
      if (phase) return getPhaseColor(phase.phaseNumber);
    }
    return COLORS.majorOrange; // Default
  };

  const currentColor = getCurrentColor();

  // Get current card data
  const getCurrentCardData = () => {
    if (currentView === "course") {
      return {
        icon: "🧠",
        title: dsaCourse.title,
        description: courseDescription,
        totalLessons: totalTopics,
        totalExercises: totalTopics * 12,
      };
    } else if (selectedPhaseId) {
      const phase = dsaCourse.phases.find((p) => p.id === selectedPhaseId);
      if (phase)
        return {
          icon: getPhaseIcon(phase.phaseNumber),
          title: `Phase ${phase.phaseNumber}: ${phase.title}`,
          description: "Select a topic to begin learning.",
          totalLessons: phase.topics.length,
          totalExercises: phase.topics.length * 12,
        };
    }
    return {
      icon: "🧠",
      title: dsaCourse.title,
      description: courseDescription,
      totalLessons: totalTopics,
      totalExercises: totalTopics * 12,
    };
  };

  // Get current items to display (phases or topics)
  const getCurrentItems = () => {
    if (currentView === "course") {
      return dsaCourse.phases.map(
        (phase): PathItem => ({
          id: phase.id,
          title: `Phase ${phase.phaseNumber}: ${phase.title}`,
          locked: false,
          completed: false,
          isPhase: true,
          color: getPhaseColor(phase.phaseNumber),
        })
      );
    } else if (selectedPhaseId) {
      const phase = dsaCourse.phases.find((p) => p.id === selectedPhaseId);
      if (phase)
        return phase.topics.map(
          (topic): PathItem => ({
            id: topic.id,
            title: topic.title,
            locked: false,
            completed: false,
            isPhase: false,
            color: getPhaseColor(phase.phaseNumber), // Topics inherit phase color
          })
        );
    }
    return [];
  };

  // Get current phase header data
  const getCurrentPhaseHeader = () => {
    if (currentView === "phase" && selectedPhaseId) {
      const phase = dsaCourse.phases.find((p) => p.id === selectedPhaseId);
      if (phase) {
        return {
          phaseNumber: phase.phaseNumber,
          title: phase.title,
        };
      }
    }
    return null;
  };

  // Ensure first element is always selected on mount
  useEffect(() => {
    if (currentView === "course" && !selectedPhaseId && dsaCourse.phases.length > 0) {
      setSelectedPhaseId(dsaCourse.phases[0].id);
    }
  }, [currentView, selectedPhaseId]);

  // Handle phase click - drill down to topics
  const handlePhaseClick = (phaseId: string) => {
    const phase = dsaCourse.phases.find((p) => p.id === phaseId);
    if (!phase || isTransitioning) return;

    setIsTransitioning(true);
    // Immediately reflect selection ring feedback in course view
    setSelectedPhaseId(phaseId);

    // Animate out current nodes
    setTimeout(() => {
      setVisibleNodes([]);
    }, 100);

    // Change view and data
    setTimeout(() => {
      setSelectedPhaseId(phaseId);
      setCurrentView("phase");
      // Select first topic by default - always ensure first is selected
      setSelectedTopicId(phase.topics[0]?.id ?? null);
    }, 350);

    // Animate in new nodes
    setTimeout(() => {
      phase.topics.forEach((topic, index) => {
        setTimeout(() => {
          setVisibleNodes((prev) => [...prev, topic.id]);
        }, index * 100);
      });
    }, 450);

    // End transition
    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  // Handle back button - go back to course phase view
  const handleBack = () => {
    if (currentView === "course" || isTransitioning) return;

    setIsTransitioning(true);

    // Animate out current nodes
    setTimeout(() => {
      setVisibleNodes([]);
    }, 100);

    // Change view
    setTimeout(() => {
      setSelectedTopicId(null);
      setCurrentView("course");
    }, 350);

    // Animate in phase nodes
    setTimeout(() => {
      dsaCourse.phases.forEach((phase, index) => {
        setTimeout(() => {
          setVisibleNodes((prev) => [...prev, phase.id]);
        }, index * 100);
      });
    }, 450);

    // End transition
    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  // Initial animation on mount
  useEffect(() => {
    setIsLoaded(true);

    const nodeTimers: ReturnType<typeof setTimeout>[] = [];

    dsaCourse.phases.forEach((phase, index) => {
      const timer = setTimeout(() => {
        setVisibleNodes((prev) => [...prev, phase.id]);
      }, 200 + index * 120);
      nodeTimers.push(timer);
    });

    return () => {
      nodeTimers.forEach(clearTimeout);
    };
  }, []);

  const currentCard = getCurrentCardData();
  const currentItems = getCurrentItems();
  const phaseHeader = getCurrentPhaseHeader();

  // Get selected lesson data for bottom card
  const selectedTopicData =
    currentView === "phase" && selectedPhaseId && selectedTopicId
      ? dsaCourse.phases
          .find((p) => p.id === selectedPhaseId)
          ?.topics.find((topic) => topic.id === selectedTopicId)
      : null;

  return (
    <div className="relative min-h-screen w-full bg-bg-base overflow-hidden font-sans">
      {/* Background Gradient - "Rainbow Dome" */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120vw] h-[80vh] rounded-full rainbow-dome transition-all duration-1000 opacity-60"
          style={{ opacity: isLoaded ? 0.6 : 0 }}
        />
        {/* Dynamic Highlight Blob based on selection color */}
        <div 
           className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[100px] transition-all duration-1000"
           style={{
             background: currentColor,
             opacity: 0.15,
             transform: `translate(${currentView === 'phase' ? '20%' : '-20%'}, ${currentView === 'phase' ? '10%' : '-10%'})`
           }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen">
        {/* Left Panel - Course/Phase Info (Fixed) */}
        <div
          className="fixed top-0 left-0 w-[420px] h-screen p-10 z-20 overflow-y-auto transition-all duration-700"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? "translateX(0)" : "translateX(-30px)",
          }}
        >
          {/* Back Button (when in phase view) */}
          {currentView === "phase" && (
            <button
              onClick={handleBack}
              disabled={isTransitioning}
              className="mb-6 flex items-center gap-2 text-text-secondary hover:text-white transition-colors duration-200 group"
              style={{
                opacity: isTransitioning ? 0.5 : 1,
              }}
            >
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors"
                style={{ border: `1px solid ${COLORS.minorPurple}` }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={COLORS.minorPurple}
                  strokeWidth="2"
                  className="transition-transform group-hover:-translate-x-0.5"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </div>
              <span className="text-sm font-medium tracking-wide">BACK TO COURSE</span>
            </button>
          )}

          {/* Card with slide animation */}
          <div
            className="transition-all duration-500"
            style={{
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning
                ? "translateX(-30px) scale(0.96) rotate(-1deg)"
                : "translateX(0) scale(1) rotate(0deg)",
              transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div
              className="relative overflow-hidden rounded-3xl p-px"
              style={{
                background: `linear-gradient(135deg, ${currentColor}80 0%, ${currentColor}20 50%, rgba(255,255,255,0.1) 100%)`,
                boxShadow: `0 20px 50px -20px ${currentColor}40`
              }}
            >
              <div
                className="relative rounded-3xl p-8 h-full backdrop-blur-xl"
                style={{
                  background: "linear-gradient(160deg, rgba(20,20,25,0.95) 0%, rgba(10,10,12,0.98) 100%)",
                }}
              >
                {/* Icon */}
                <div className="relative mb-8">
                  <div
                    className="w-24 h-24 rounded-2xl flex items-center justify-center text-5xl relative overflow-hidden group"
                    style={{
                      background: `linear-gradient(135deg, ${currentColor}25 0%, ${currentColor}05 100%)`,
                      boxShadow: `inset 0 0 0 1px ${currentColor}30, 0 8px 30px ${currentColor}20`,
                    }}
                  >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {currentCard.icon}
                  </div>
                </div>

                {/* Title */}
                <h1 
                  className="text-4xl font-bold text-white mb-4 tracking-tight leading-tight"
                  style={{ 
                    textShadow: `0 0 40px ${currentColor}40`
                  }}
                >
                  {currentCard.title}
                </h1>

                {/* Description */}
                <p className="text-lg text-text-secondary leading-relaxed mb-8 font-light">
                  {currentCard.description}
                </p>

                {/* Stats */}
                <div className="flex gap-4">
                  <div className="flex-1 bg-white/5 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="text-xs text-text-muted uppercase tracking-wider mb-1 font-medium">Lessons</div>
                    <div className="text-2xl font-bold text-white flex items-baseline gap-1">
                      {currentCard.totalLessons}
                      <span className="text-sm font-normal text-text-muted">total</span>
                    </div>
                  </div>
                  <div className="flex-1 bg-white/5 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="text-xs text-text-muted uppercase tracking-wider mb-1 font-medium">Exercises</div>
                    <div className="text-2xl font-bold text-white flex items-baseline gap-1">
                      {currentCard.totalExercises}
                      <span className="text-sm font-normal text-text-muted">total</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation indicator */}
          <div
            className="mt-8 flex items-center gap-3 text-xs font-medium tracking-widest uppercase transition-opacity duration-300"
            style={{ opacity: isTransitioning ? 0 : 0.6 }}
          >
            <span 
              className={currentView === "course" ? "text-white" : "text-text-muted"}
              style={{ color: currentView === "course" ? currentColor : undefined }}
            >
              Course
            </span>
            <span className="text-text-muted">/</span>
            <span 
              className={currentView === "phase" ? "text-white" : "text-text-muted"}
              style={{ color: currentView === "phase" ? currentColor : undefined }}
            >
              {currentView === "phase" ? currentCard.title.split(":")[0] : "Phase"}
            </span>
          </div>
        </div>

        {/* Right Panel - Learning Path (with left margin for fixed panel) */}
        <div className="flex-1 flex flex-col relative ml-[420px]">
          {/* Phase Header (only shown when inside a phase) */}
          {phaseHeader && (
            <div
              className="p-10 pb-6 transition-all duration-700 sticky top-0 z-30 pointer-events-none"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning ? "translateY(-20px)" : "translateY(0)",
              }}
            >
              <div
                className="inline-block px-10 py-4 rounded-full backdrop-blur-md"
                style={{
                  background: `linear-gradient(90deg, ${currentColor}15 0%, rgba(0,0,0,0) 100%)`,
                  borderLeft: `4px solid ${currentColor}`,
                }}
              >
                <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: currentColor }}>
                  Phase {phaseHeader.phaseNumber}
                </div>
                <div className="text-2xl font-bold text-white tracking-tight">
                  {phaseHeader.title}
                </div>
              </div>
            </div>
          )}

          {/* Course view header */}
          {currentView === "course" && (
            <div
              className="p-10 pb-6 transition-all duration-700"
              style={{
                opacity: isTransitioning ? 0 : 1,
              }}
            >
              <h2 className="text-3xl font-bold text-white tracking-tight">Your Learning Path</h2>
              <p className="text-lg text-text-secondary mt-2">
                Select a phase to continue your journey
              </p>
            </div>
          )}

          {/* Scrollable Path */}
          <div
            className="flex-1 overflow-y-auto px-10 pb-[200px] transition-opacity duration-300 scroll-smooth"
            style={{ opacity: isTransitioning ? 0.3 : 1 }}
          >
            {/* Path Container */}
            <div className="flex flex-col gap-20 pl-16 py-12 pt-24 pb-8 relative">
                {/* Connecting Line */}
                <div className="absolute left-[124px] top-20 bottom-20 w-[2px] bg-white/5 -z-10" />

              {currentItems.map((item, index) => {
                const isVisible = visibleNodes.includes(item.id);
                const isClickable = !item.locked;
                const isSelected =
                  (currentView === "course" && selectedPhaseId === item.id) ||
                  (currentView === "phase" && selectedTopicId === item.id);

                const handleItemSingleClick = () => {
                  if (!isClickable) return;
                  if (isTransitioning) return;

                  if (currentView === "course") {
                    // Single click: only select/highlight the phase (no drill-down)
                    setSelectedPhaseId(item.id);
                    return;
                  }

                  // Phase view: single click selects topic
                  if (currentView === "phase") setSelectedTopicId(item.id);
                };

                const handleItemDoubleClick = () => {
                  if (!isClickable) return;
                  if (isTransitioning) return;

                  // Double click: drill down into phase topics
                  if (currentView === "course") handlePhaseClick(item.id);
                };

                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-12 transition-all duration-600 group ${
                      isClickable ? "cursor-pointer" : "cursor-default"
                    }`}
                    style={{
                      marginLeft: index % 2 === 0 ? "0px" : "80px",
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? `translateY(0) scale(${isSelected ? 1.05 : 1})`
                        : "translateY(40px) scale(0.9)",
                      transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}
                    onClick={handleItemSingleClick}
                    onDoubleClick={handleItemDoubleClick}
                  >
                    <div className="relative">
                        {/* Connecting Line Dot */}
                        <div className="absolute top-1/2 left-[-60px] w-3 h-3 rounded-full bg-white/10 -translate-y-1/2" />
                        
                        <Platform3D
                        selected={isSelected}
                        locked={item.locked}
                        completed={item.completed}
                        selectionColor={item.color}
                        size={item.locked ? 110 : 140}
                        icon={
                            (isSelected && !item.locked) ? (
                            <GemIcon color={item.color} size={48} />
                            ) : null
                        }
                        />
                    </div>
                    
                    <div className="flex flex-col relative">
                      <span
                        className="text-xl font-bold transition-all duration-300 tracking-tight"
                        style={{
                          color:
                            item.locked
                              ? "#52525b"
                              : isSelected
                              ? "#ffffff"
                              : item.completed
                              ? "#a78bfa" // Completed color
                              : "#d4d4d8", // Default text color
                          textShadow: isSelected
                              ? `0 0 30px ${item.color}80`
                              : "none",
                        }}
                      >
                        {item.title}
                      </span>
                      
                      {isSelected && (
                        <span 
                            className="text-sm font-bold mt-2 flex items-center gap-2 animate-fade-in"
                            style={{ color: item.color }}
                        >
                          {index === 0 && <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded uppercase tracking-wider text-white">Start</span>}
                        </span>
                      )}
                      
                      {currentView === "course" && item.completed && selectedPhaseId !== item.id && (
                        <span className="text-sm text-green-400 mt-1 font-medium flex items-center gap-1">
                          ✓ Completed
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Action Card - only show when in phase view with a selected topic */}
          {selectedTopicData && (
            <div
              className="fixed bottom-10 left-1/2 transform -translate-x-1/4 z-50 transition-all duration-500"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning
                  ? "translateX(-25%) translateY(40px) scale(0.9)"
                  : "translateX(-25%) translateY(0) scale(1)",
              }}
            >
              <div
                className="relative overflow-hidden rounded-full p-px"
                style={{
                  background: `linear-gradient(90deg, ${currentColor}, ${COLORS.majorYellow}, ${currentColor})`,
                  // Keep this border static (no shimmer/movement)
                  backgroundSize: "100% 100%",
                }}
              >
                <div
                  className="rounded-full px-10 py-4 min-w-[400px] flex items-center justify-between gap-8 backdrop-blur-xl"
                  style={{
                    background: "#0a0a0a",
                    boxShadow: `0 10px 40px -10px ${currentColor}40`
                  }}
                >
                  <div className="flex flex-col">
                     <span className="text-xs text-text-muted uppercase tracking-wider font-semibold">Ready to start?</span>
                     <h3 className="text-lg font-bold text-white tracking-tight truncate max-w-[250px]">
                        {selectedTopicData.title}
                    </h3>
                  </div>
                  
                  <button
                    className="py-3 px-8 rounded-full text-sm font-bold text-black transition-all duration-250 hover:scale-[1.05] active:scale-[0.95] whitespace-nowrap"
                    style={{
                      background: currentColor,
                      boxShadow: `0 0 20px ${currentColor}60`,
                    }}
                  >
                    BEGIN LESSON
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Scroll Up Indicator */}
          <div
            className="fixed bottom-10 right-10 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer z-40 transition-all duration-200 hover:scale-110 hover:-translate-y-1"
            style={{
              background: "rgba(20,20,20,0.8)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
