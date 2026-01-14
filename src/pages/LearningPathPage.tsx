import { useState, useEffect } from "react";
import { Platform3D, GemIcon } from "../components/Platform3D";

interface Lesson {
  id: string;
  title: string;
  locked: boolean;
  completed: boolean;
}

interface LevelData {
  id: string;
  levelNumber: number;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
  completedCount: number;
}

interface CourseData {
  icon: string;
  title: string;
  description: string;
  totalLessons: number;
  totalExercises: number;
  levels: LevelData[];
}

export function LearningPathPage() {
  // Navigation state
  const [currentView, setCurrentView] = useState<"course" | "level">("course");
  const [selectedLevelId, setSelectedLevelId] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  // Animation states
  const [isLoaded, setIsLoaded] = useState(false);
  const [visibleNodes, setVisibleNodes] = useState<string[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Course data with levels and their lessons
  const courseData: CourseData = {
    icon: "📐",
    title: "Coordinate Plane",
    description:
      "Understand the coordinate plane to visualize the mathematical world.",
    totalLessons: 28,
    totalExercises: 308,
    levels: [
      {
        id: "level-1",
        levelNumber: 1,
        title: "Points and Coordinates",
        description: "Learn the basics of plotting points on a coordinate plane.",
        icon: "📍",
        completedCount: 3,
        lessons: [
          { id: "l1-coordinates", title: "Coordinates", locked: false, completed: true },
          { id: "l1-coordinate-pairs", title: "Coordinate Pairs", locked: false, completed: true },
          { id: "l1-axes", title: "Axes", locked: false, completed: true },
          { id: "l1-xy-coordinates", title: "x and y Coordinates", locked: false, completed: false },
          { id: "l1-plotting-points", title: "Plotting Points", locked: true, completed: false },
        ],
      },
      {
        id: "level-2",
        levelNumber: 2,
        title: "Lines and Slopes",
        description: "Discover how lines work and calculate their slopes.",
        icon: "📈",
        completedCount: 0,
        lessons: [
          { id: "l2-intro-lines", title: "Introduction to Lines", locked: false, completed: false },
          { id: "l2-slope-concept", title: "Slope Concept", locked: true, completed: false },
          { id: "l2-rise-run", title: "Rise over Run", locked: true, completed: false },
          { id: "l2-slope-formula", title: "Slope Formula", locked: true, completed: false },
        ],
      },
      {
        id: "level-3",
        levelNumber: 3,
        title: "Linear Equations",
        description: "Master the art of writing and solving linear equations.",
        icon: "✏️",
        completedCount: 0,
        lessons: [
          { id: "l3-equation-form", title: "Equation Forms", locked: true, completed: false },
          { id: "l3-slope-intercept", title: "Slope-Intercept Form", locked: true, completed: false },
          { id: "l3-graphing", title: "Graphing Equations", locked: true, completed: false },
        ],
      },
      {
        id: "level-4",
        levelNumber: 4,
        title: "Quadrants",
        description: "Explore all four quadrants of the coordinate plane.",
        icon: "🔲",
        completedCount: 0,
        lessons: [
          { id: "l4-quadrant-intro", title: "Introduction to Quadrants", locked: true, completed: false },
          { id: "l4-signs", title: "Signs in Quadrants", locked: true, completed: false },
          { id: "l4-practice", title: "Quadrant Practice", locked: true, completed: false },
        ],
      },
      {
        id: "level-5",
        levelNumber: 5,
        title: "Distance & Midpoint",
        description: "Calculate distances and find midpoints between points.",
        icon: "📏",
        completedCount: 0,
        lessons: [
          { id: "l5-distance", title: "Distance Formula", locked: true, completed: false },
          { id: "l5-midpoint", title: "Midpoint Formula", locked: true, completed: false },
          { id: "l5-applications", title: "Real-world Applications", locked: true, completed: false },
        ],
      },
    ],
  };

  // Get current card data
  const getCurrentCardData = () => {
    if (currentView === "course") {
      return {
        icon: courseData.icon,
        title: courseData.title,
        description: courseData.description,
        totalLessons: courseData.totalLessons,
        totalExercises: courseData.totalExercises,
      };
    } else if (selectedLevelId) {
      const level = courseData.levels.find((l) => l.id === selectedLevelId);
      if (level) {
        return {
          icon: level.icon,
          title: level.title,
          description: level.description,
          totalLessons: level.lessons.length,
          totalExercises: level.lessons.length * 12, // Approx exercises per lesson
        };
      }
    }
    return {
      icon: courseData.icon,
      title: courseData.title,
      description: courseData.description,
      totalLessons: courseData.totalLessons,
      totalExercises: courseData.totalExercises,
    };
  };

  // Get current items to display (levels or lessons)
  const getCurrentItems = () => {
    if (currentView === "course") {
      return courseData.levels.map((level) => ({
        id: level.id,
        title: level.title,
        locked: level.completedCount === 0 && level.id !== "level-1",
        completed: level.completedCount > 0,
        isLevel: true,
      }));
    } else if (selectedLevelId) {
      const level = courseData.levels.find((l) => l.id === selectedLevelId);
      if (level) {
        return level.lessons.map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          locked: lesson.locked,
          completed: lesson.completed,
          isLevel: false,
        }));
      }
    }
    return [];
  };

  // Get current level header data
  const getCurrentLevelHeader = () => {
    if (currentView === "level" && selectedLevelId) {
      const level = courseData.levels.find((l) => l.id === selectedLevelId);
      if (level) {
        return {
          levelNumber: level.levelNumber,
          title: level.title,
        };
      }
    }
    return null;
  };

  // Handle level click - drill down to lessons
  const handleLevelClick = (levelId: string) => {
    const level = courseData.levels.find((l) => l.id === levelId);
    if (!level || isTransitioning) return;
    
    // Only allow clicking if level is unlocked (has progress or is first level)
    if (level.completedCount === 0 && levelId !== "level-1") return;

    setIsTransitioning(true);

    // Animate out current nodes
    setTimeout(() => {
      setVisibleNodes([]);
    }, 100);

    // Change view and data
    setTimeout(() => {
      setSelectedLevelId(levelId);
      setCurrentView("level");
      // Select first unlocked lesson
      const firstUnlocked = level.lessons.find((l) => !l.locked);
      if (firstUnlocked) {
        setSelectedLesson(firstUnlocked.id);
      }
    }, 350);

    // Animate in new nodes
    setTimeout(() => {
      const level = courseData.levels.find((l) => l.id === levelId);
      if (level) {
        level.lessons.forEach((lesson, index) => {
          setTimeout(() => {
            setVisibleNodes((prev) => [...prev, lesson.id]);
          }, index * 100);
        });
      }
    }, 450);

    // End transition
    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  // Handle back button - go back to course level view
  const handleBack = () => {
    if (currentView === "course" || isTransitioning) return;

    setIsTransitioning(true);

    // Animate out current nodes
    setTimeout(() => {
      setVisibleNodes([]);
    }, 100);

    // Change view
    setTimeout(() => {
      setSelectedLevelId(null);
      setSelectedLesson(null);
      setCurrentView("course");
    }, 350);

    // Animate in level nodes
    setTimeout(() => {
      courseData.levels.forEach((level, index) => {
        setTimeout(() => {
          setVisibleNodes((prev) => [...prev, level.id]);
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

    courseData.levels.forEach((level, index) => {
      const timer = setTimeout(() => {
        setVisibleNodes((prev) => [...prev, level.id]);
      }, 200 + index * 120);
      nodeTimers.push(timer);
    });

    return () => {
      nodeTimers.forEach(clearTimeout);
    };
  }, []);

  const currentCard = getCurrentCardData();
  const currentItems = getCurrentItems();
  const levelHeader = getCurrentLevelHeader();

  // Get selected lesson data for bottom card
  const selectedLessonData =
    currentView === "level" && selectedLevelId && selectedLesson
      ? courseData.levels
          .find((l) => l.id === selectedLevelId)
          ?.lessons.find((lesson) => lesson.id === selectedLesson)
      : null;

  return (
    <div className="relative min-h-screen w-full bg-bg-base overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full transition-opacity duration-1000"
          style={{ opacity: isLoaded ? 1 : 0 }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen">
        {/* Left Panel - Course/Level Info (Fixed) */}
        <div
          className="fixed top-0 left-0 w-[420px] h-screen p-10 z-20 overflow-y-auto transition-all duration-700"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? "translateX(0)" : "translateX(-30px)",
          }}
        >
          {/* Back Button (when in level view) */}
          {currentView === "level" && (
            <button
              onClick={handleBack}
              disabled={isTransitioning}
              className="mb-4 flex items-center gap-2 text-text-secondary hover:text-white transition-colors duration-200 group"
              style={{
                opacity: isTransitioning ? 0.5 : 1,
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform group-hover:-translate-x-1"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <span className="text-sm font-medium">Back to Course</span>
            </button>
          )}

          {/* Card with slide animation */}
          <div
            className="transition-all duration-300 ease-in-out"
            style={{
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning
                ? "translateX(-40px) scale(0.95)"
                : "translateX(0) scale(1)",
            }}
          >
            <div
              className="relative overflow-hidden rounded-2xl p-px"
              style={{
                background:
                  "linear-gradient(135deg, rgba(102,51,255,0.3) 0%, rgba(102,51,255,0.05) 50%, rgba(255,255,255,0.05) 100%)",
              }}
            >
              <div
                className="relative rounded-2xl p-7"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(20,20,20,0.98) 0%, rgba(10,10,10,0.98) 100%)",
                }}
              >
                {/* Icon */}
                <div className="relative mb-6">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(102,51,255,0.25) 0%, rgba(102,51,255,0.1) 100%)",
                      boxShadow:
                        "0 4px 20px rgba(102,51,255,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
                    }}
                  >
                    {currentCard.icon}
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-bold text-white mb-3">
                  {currentCard.title}
                </h1>

                {/* Description */}
                <p className="text-[15px] text-text-secondary leading-relaxed mb-6">
                  {currentCard.description}
                </p>

                {/* Stats */}
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-text-secondary"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-white">
                      {currentCard.totalLessons} Lessons
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-text-secondary"
                      >
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-white">
                      {currentCard.totalExercises} Exercises
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation indicator */}
          <div
            className="mt-4 flex items-center gap-2 text-xs text-text-muted transition-opacity duration-300"
            style={{ opacity: isTransitioning ? 0 : 0.7 }}
          >
            <span className={currentView === "course" ? "text-primary font-semibold" : ""}>
              Course
            </span>
            <span>→</span>
            <span className={currentView === "level" ? "text-primary font-semibold" : ""}>
              {currentView === "level" ? currentCard.title : "Level"}
            </span>
          </div>
        </div>

        {/* Right Panel - Learning Path (with left margin for fixed panel) */}
        <div className="flex-1 flex flex-col relative ml-[420px]">
          {/* Level Header (only shown when inside a level) */}
          {levelHeader && (
            <div
              className="p-10 pb-6 transition-all duration-700"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning ? "translateY(-20px)" : "translateY(0)",
              }}
            >
              <div
                className="inline-block px-12 py-4 rounded-full border-2 border-primary"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(20,20,20,0.95) 0%, rgba(10,10,10,0.95) 100%)",
                  boxShadow: "0 4px 20px rgba(102,51,255,0.15)",
                }}
              >
                <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-1 text-center">
                  Level {levelHeader.levelNumber}
                </div>
                <div className="text-lg font-semibold text-white text-center">
                  {levelHeader.title}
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
              <h2 className="text-xl font-semibold text-white">Select a Level</h2>
              <p className="text-sm text-text-secondary mt-1">
                Click on an unlocked level to view its lessons
              </p>
            </div>
          )}

          {/* Scrollable Path */}
          <div
            className="flex-1 overflow-y-auto px-10 pb-[200px] transition-opacity duration-300"
            style={{ opacity: isTransitioning ? 0.3 : 1 }}
          >
            {/* Path Container */}
            <div className="flex flex-col gap-12 pl-10 py-8">
              {currentItems.map((item, index) => {
                const isVisible = visibleNodes.includes(item.id);
                const isClickable =
                  currentView === "course"
                    ? !item.locked || item.id === "level-1"
                    : !item.locked;

                const handleItemClick = () => {
                  if (currentView === "course" && isClickable) {
                    handleLevelClick(item.id);
                  } else if (currentView === "level" && !item.locked) {
                    setSelectedLesson(item.id);
                  }
                };

                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-8 transition-all duration-500 ${
                      isClickable ? "cursor-pointer" : "cursor-default"
                    }`}
                    style={{
                      marginLeft: index % 2 === 0 ? "0px" : "80px",
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? "translateY(0) scale(1)"
                        : "translateY(30px) scale(0.8)",
                    }}
                    onClick={isClickable ? handleItemClick : undefined}
                  >
                    <Platform3D
                      selected={
                        currentView === "level"
                          ? selectedLesson === item.id
                          : false
                      }
                      locked={item.locked && item.id !== "level-1"}
                      completed={item.completed}
                      size={item.locked && item.id !== "level-1" ? 100 : 130}
                      onClick={handleItemClick}
                      icon={
                        currentView === "level" &&
                        selectedLesson === item.id &&
                        !item.locked ? (
                          <GemIcon size={44} />
                        ) : null
                      }
                    />
                    <div className="flex flex-col" onClick={isClickable ? handleItemClick : undefined}>
                      <span
                        className="text-base font-medium transition-colors duration-300"
                        style={{
                          color:
                            item.locked && item.id !== "level-1"
                              ? "#52525b"
                              : currentView === "level" && selectedLesson === item.id
                              ? "#ffffff"
                              : item.completed
                              ? "#a78bfa"
                              : "#a1a1aa",
                        }}
                      >
                        {item.title}
                      </span>
                      {currentView === "course" && item.completed && (
                        <span className="text-xs text-primary mt-0.5">
                          In Progress
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Action Card - only show when in level view with a selected lesson */}
          {selectedLessonData && !selectedLessonData.locked && (
            <div
              className="fixed bottom-8 left-1/2 transform -translate-x-1/4 z-50 transition-all duration-500"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning
                  ? "translateX(-25%) translateY(30px)"
                  : "translateX(-25%) translateY(0)",
              }}
            >
              <div
                className="relative overflow-hidden rounded-2xl p-px"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(102,51,255,0.4) 0%, rgba(102,51,255,0.1) 50%, rgba(255,255,255,0.08) 100%)",
                }}
              >
                <div
                  className="rounded-2xl px-10 py-6 min-w-[320px] text-center"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(20,20,20,0.98) 0%, rgba(10,10,10,0.98) 100%)",
                    boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
                  }}
                >
                  <h3 className="text-lg font-semibold text-white mb-4">
                    {selectedLessonData.title}
                  </h3>
                  <button
                    className="w-full py-3.5 px-8 rounded-full text-base font-semibold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      background:
                        "linear-gradient(135deg, #6633ff 0%, #5020dd 100%)",
                      boxShadow: "0 4px 20px rgba(102,51,255,0.3)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 6px 25px rgba(102,51,255,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 4px 20px rgba(102,51,255,0.3)";
                    }}
                  >
                    {selectedLessonData.completed ? "Continue" : "Start"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Scroll Up Indicator */}
          <div
            className="fixed bottom-[180px] left-[460px] w-10 h-10 rounded-full flex items-center justify-center cursor-pointer z-40 transition-all duration-200 hover:scale-110"
            style={{
              background:
                "linear-gradient(145deg, rgba(30,30,30,0.95) 0%, rgba(20,20,20,0.95) 100%)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-text-secondary"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
