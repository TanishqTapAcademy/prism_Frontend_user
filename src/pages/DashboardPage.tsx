import { useState, useEffect } from "react";
import { Structure3D } from "../components/Structure3D";
import { CourseCard } from "../components/CourseCard";

interface LessonNode {
  id: string;
  label: string;
  completed: boolean;
}

interface ChapterData {
  id: string;
  icon: string;
  category: string;
  level: string;
  title: string;
  description: string;
  lessons: LessonNode[];
  completedCount: number;
  totalLessons: number;
}

interface CourseData {
  icon: string;
  category: string;
  level: string;
  title: string;
  description: string;
  chapters: ChapterData[];
  totalLessons: number;
  completedLessons: number;
}

interface PathConfig {
  nodes: { id: string; label: string; completed: boolean }[];
  positions: { x: number; y: number }[];
  paths: { d: string; completed: boolean; active: boolean }[];
  pathLengths: number[];
}

export function DashboardPage() {
  // Navigation state
  const [currentLevel, setCurrentLevel] = useState<"course" | "chapter">("course");
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  
  // Animation states
  const [isLoaded, setIsLoaded] = useState(false);
  const [visibleNodes, setVisibleNodes] = useState<string[]>([]);
  const [pathsDrawn, setPathsDrawn] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Main course data with chapters and their lessons
  const courseData: CourseData = {
    icon: "💡",
    category: "SCIENCE",
    level: "LEVEL 1",
    title: "1.1 Scientific Thinking",
    description: "Open your eyes to the world around you by solving puzzles with science.",
    totalLessons: 21,
    completedLessons: 8,
    chapters: [
      {
        id: "ch-0",
        icon: "🧩",
        category: "CHAPTER 1",
        level: "BASICS",
        title: "Nature is a Puzzle",
        description: "Discover how nature's patterns reveal the underlying rules of science.",
        totalLessons: 4,
        completedCount: 4,
        lessons: [
          { id: "ch0-l0", label: "Patterns Around Us", completed: true },
          { id: "ch0-l1", label: "Symmetry in Nature", completed: true },
          { id: "ch0-l2", label: "Natural Sequences", completed: true },
          { id: "ch0-l3", label: "Chapter Quiz", completed: true },
        ],
      },
      {
        id: "ch-1",
        icon: "📐",
        category: "CHAPTER 2",
        level: "FUNDAMENTALS",
        title: "Science Rules",
        description: "Learn the fundamental rules that govern scientific thinking.",
        totalLessons: 5,
        completedCount: 4,
        lessons: [
          { id: "ch1-l0", label: "Observation", completed: true },
          { id: "ch1-l1", label: "Hypothesis", completed: true },
          { id: "ch1-l2", label: "Experimentation", completed: true },
          { id: "ch1-l3", label: "Analysis", completed: true },
          { id: "ch1-l4", label: "Conclusion", completed: false },
        ],
      },
      {
        id: "ch-2",
        icon: "🔬",
        category: "CHAPTER 3",
        level: "PRACTICE",
        title: "Practice Science Rules",
        description: "Apply the science rules through hands-on exercises.",
        totalLessons: 4,
        completedCount: 0,
        lessons: [
          { id: "ch2-l0", label: "Warm Up", completed: false },
          { id: "ch2-l1", label: "Basic Problems", completed: false },
          { id: "ch2-l2", label: "Challenges", completed: false },
          { id: "ch2-l3", label: "Expert Level", completed: false },
        ],
      },
      {
        id: "ch-3",
        icon: "🏗️",
        category: "CHAPTER 4",
        level: "ENGINEERING",
        title: "Structures",
        description: "Explore how structures withstand forces and maintain stability.",
        totalLessons: 4,
        completedCount: 0,
        lessons: [
          { id: "ch3-l0", label: "Forces & Loads", completed: false },
          { id: "ch3-l1", label: "Materials", completed: false },
          { id: "ch3-l2", label: "Beams & Columns", completed: false },
          { id: "ch3-l3", label: "Building Bridges", completed: false },
        ],
      },
      {
        id: "ch-4",
        icon: "🔧",
        category: "CHAPTER 5",
        level: "PRACTICE",
        title: "Practice Structures",
        description: "Build and test your own structures in action.",
        totalLessons: 3,
        completedCount: 0,
        lessons: [
          { id: "ch4-l0", label: "Paper Bridges", completed: false },
          { id: "ch4-l1", label: "Card Towers", completed: false },
          { id: "ch4-l2", label: "Final Project", completed: false },
        ],
      },
      {
        id: "ch-5",
        icon: "⚙️",
        category: "CHAPTER 6",
        level: "MECHANICS",
        title: "Gears & Motion",
        description: "Understand how gears transfer motion through mechanical systems.",
        totalLessons: 4,
        completedCount: 0,
        lessons: [
          { id: "ch5-l0", label: "Simple Machines", completed: false },
          { id: "ch5-l1", label: "Gear Ratios", completed: false },
          { id: "ch5-l2", label: "Torque", completed: false },
          { id: "ch5-l3", label: "Applications", completed: false },
        ],
      },
    ],
  };

  // Generate path config for course level (showing chapters)
  const getCoursePathConfig = (): PathConfig => {
    const chapters = courseData.chapters;
    // Node positions adjusted so paths connect properly
    // Structure3D visual top is ~25px from container top, bottom ~95px
    const positions = [
      { x: 185, y: 20 },
      { x: 105, y: 160 },
      { x: 185, y: 300 },
      { x: 265, y: 440 },
      { x: 185, y: 580 },
      { x: 185, y: 720 },
    ];
    
    return {
      nodes: chapters.map((ch) => ({
        id: ch.id,
        label: ch.title,
        completed: ch.completedCount > 0,
      })),
      positions,
      paths: [
        // Path 0→1: Start from bottom of node 0, zigzag to top of node 1
        { d: `M 185 ${positions[0].y + 95} L 185 ${positions[0].y + 115} L 145 ${positions[0].y + 115} L 145 ${positions[1].y - 10} L 105 ${positions[1].y - 10} L 105 ${positions[1].y + 25}`, completed: chapters[0].completedCount > 0, active: false },
        // Path 1→2
        { d: `M 105 ${positions[1].y + 95} L 105 ${positions[1].y + 115} L 185 ${positions[1].y + 115} L 185 ${positions[2].y + 25}`, completed: chapters[1].completedCount > 0, active: chapters[1].completedCount > 0 && chapters[1].completedCount < chapters[1].totalLessons },
        // Path 2→3
        { d: `M 185 ${positions[2].y + 95} L 185 ${positions[2].y + 115} L 225 ${positions[2].y + 115} L 225 ${positions[3].y - 10} L 265 ${positions[3].y - 10} L 265 ${positions[3].y + 25}`, completed: false, active: false },
        // Path 3→4
        { d: `M 265 ${positions[3].y + 95} L 265 ${positions[3].y + 115} L 225 ${positions[3].y + 115} L 225 ${positions[4].y - 10} L 185 ${positions[4].y - 10} L 185 ${positions[4].y + 25}`, completed: false, active: false },
        // Path 4→5
        { d: `M 185 ${positions[4].y + 95} L 185 ${positions[4].y + 125} L 120 ${positions[4].y + 125} L 120 ${positions[5].y - 10} L 185 ${positions[5].y - 10} L 185 ${positions[5].y + 25}`, completed: false, active: false },
      ],
      pathLengths: [180, 160, 180, 180, 200],
    };
  };

  // Generate path config for chapter level (showing lessons)
  const getChapterPathConfig = (chapterId: string): PathConfig => {
    const chapter = courseData.chapters.find((ch) => ch.id === chapterId);
    if (!chapter) return getCoursePathConfig();

    const lessons = chapter.lessons;
    const nodeCount = lessons.length;
    
    // Dynamic positions based on lesson count
    const positions: { x: number; y: number }[] = [];
    const paths: { d: string; completed: boolean; active: boolean }[] = [];
    const pathLengths: number[] = [];

    // Generate zigzag pattern for lessons
    for (let i = 0; i < nodeCount; i++) {
      const isEven = i % 2 === 0;
      const baseX = isEven ? 180 : (i % 4 === 1 ? 100 : 260);
      positions.push({ x: baseX, y: 50 + i * 140 });
    }

    // Generate paths between nodes
    // Note: Structure3D is 75px tall, visual block starts ~25px from top
    const nodeVisualTop = 25;  // Where the 3D block visually starts
    const nodeVisualBottom = 95; // Where the 3D block + label ends
    
    for (let i = 0; i < nodeCount - 1; i++) {
      const from = positions[i];
      const to = positions[i + 1];
      const isCompleted = lessons[i].completed && lessons[i + 1].completed;
      const isActive = lessons[i].completed && !lessons[i + 1].completed;

      let pathD = "";
      const startY = from.y + nodeVisualBottom; // Start from bottom of current node
      const endY = to.y + nodeVisualTop; // End at top of next node
      
      if (from.x === to.x) {
        // Straight down
        pathD = `M ${from.x} ${startY} L ${from.x} ${endY}`;
        pathLengths.push(endY - startY);
      } else {
        // Zigzag with 90° turns
        const midY = (startY + endY) / 2;
        pathD = `M ${from.x} ${startY} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${endY}`;
        pathLengths.push(Math.abs(to.x - from.x) + (endY - startY));
      }

      paths.push({ d: pathD, completed: isCompleted, active: isActive });
    }

    return {
      nodes: lessons.map((l) => ({ id: l.id, label: l.label, completed: l.completed })),
      positions,
      paths,
      pathLengths,
    };
  };

  // Get current card data based on level
  const getCurrentCardData = () => {
    if (currentLevel === "course") {
      return {
        icon: courseData.icon,
        category: courseData.category,
        level: courseData.level,
        title: courseData.title,
        description: courseData.description,
        lessons: courseData.totalLessons,
        completedLessons: courseData.completedLessons,
      };
    } else if (selectedChapterId) {
      const chapter = courseData.chapters.find((ch) => ch.id === selectedChapterId);
      if (chapter) {
        return {
          icon: chapter.icon,
          category: chapter.category,
          level: chapter.level,
          title: chapter.title,
          description: chapter.description,
          lessons: chapter.totalLessons,
          completedLessons: chapter.completedCount,
        };
      }
    }
    return {
      icon: courseData.icon,
      category: courseData.category,
      level: courseData.level,
      title: courseData.title,
      description: courseData.description,
      lessons: courseData.totalLessons,
      completedLessons: courseData.completedLessons,
    };
  };

  // Get current path config
  const getCurrentPathConfig = (): PathConfig => {
    if (currentLevel === "course") {
      return getCoursePathConfig();
    } else if (selectedChapterId) {
      return getChapterPathConfig(selectedChapterId);
    }
    return getCoursePathConfig();
  };

  // Handle chapter click - drill down to lessons
  const handleChapterClick = (chapterId: string) => {
    const chapter = courseData.chapters.find((ch) => ch.id === chapterId);
    if (!chapter || chapter.completedCount === 0 || isTransitioning) return;

    setIsTransitioning(true);

    // Animate out
    setTimeout(() => {
      setVisibleNodes([]);
      setPathsDrawn(false);
    }, 100);

    // Change data
    setTimeout(() => {
      setSelectedChapterId(chapterId);
      setCurrentLevel("chapter");
    }, 350);

    // Animate in new nodes
    setTimeout(() => {
      const newConfig = getChapterPathConfig(chapterId);
      newConfig.nodes.forEach((node, index) => {
        setTimeout(() => {
          setVisibleNodes((prev) => [...prev, node.id]);
        }, index * 100);
      });
      setPathsDrawn(true);
    }, 450);

    // End transition
    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  // Handle back button - go back to course level
  const handleBack = () => {
    if (currentLevel === "course" || isTransitioning) return;

    setIsTransitioning(true);

    // Animate out
    setTimeout(() => {
      setVisibleNodes([]);
      setPathsDrawn(false);
    }, 100);

    // Change data
    setTimeout(() => {
      setSelectedChapterId(null);
      setCurrentLevel("course");
    }, 350);

    // Animate in course nodes
    setTimeout(() => {
      const courseConfig = getCoursePathConfig();
      courseConfig.nodes.forEach((node, index) => {
        setTimeout(() => {
          setVisibleNodes((prev) => [...prev, node.id]);
        }, index * 100);
      });
      setPathsDrawn(true);
    }, 450);

    // End transition
    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  // Initial animation on mount
  useEffect(() => {
    setIsLoaded(true);

    const courseConfig = getCoursePathConfig();
    const nodeTimers: ReturnType<typeof setTimeout>[] = [];

    courseConfig.nodes.forEach((node, index) => {
      const timer = setTimeout(() => {
        setVisibleNodes((prev) => [...prev, node.id]);
      }, 200 + index * 120);
      nodeTimers.push(timer);
    });

    const pathTimer = setTimeout(() => {
      setPathsDrawn(true);
    }, 400);

    return () => {
      nodeTimers.forEach(clearTimeout);
      clearTimeout(pathTimer);
    };
  }, []);

  const currentCard = getCurrentCardData();
  const currentPathConfig = getCurrentPathConfig();
  const maxY = Math.max(...currentPathConfig.positions.map((p) => p.y)) + 120;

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
      <div className="relative z-10 min-h-screen">
        {/* Layout: Course Card (Fixed) + Learning Path */}
        <div className="flex">
          {/* Left Side - Course Card (Fixed) */}
          <div
            className="fixed top-0 left-0 w-[420px] h-screen pt-12 px-8 z-20 overflow-y-auto transition-all duration-700 ease-out"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? "translateY(0)" : "translateY(30px)",
            }}
          >
              {/* Back Button (when in chapter view) */}
              {currentLevel === "chapter" && (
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
                <CourseCard
                  icon={currentCard.icon}
                  category={currentCard.category}
                  level={currentCard.level}
                  title={currentCard.title}
                  description={currentCard.description}
                  lessons={currentCard.lessons}
                  completedLessons={currentCard.completedLessons}
                />
              </div>

              {/* Level indicator */}
              <div
                className="mt-4 flex items-center gap-2 text-xs text-text-muted transition-opacity duration-300"
                style={{ opacity: isTransitioning ? 0 : 0.7 }}
              >
                <span className={currentLevel === "course" ? "text-primary font-semibold" : ""}>
                  Course
                </span>
                <span>→</span>
                <span className={currentLevel === "chapter" ? "text-primary font-semibold" : ""}>
                  {currentLevel === "chapter" ? currentCard.title : "Chapter"}
                </span>
              </div>
            </div>

          {/* Right Side - Learning Path (with left margin for fixed panel) */}
          <div
            className="relative w-[360px] ml-[420px] pt-12 transition-all duration-500"
            style={{ minHeight: `${maxY}px` }}
          >
              {/* SVG Paths */}
              <svg
                width="360"
                height={maxY}
                className="absolute top-0 left-0 pointer-events-none transition-opacity duration-300"
                style={{ opacity: isTransitioning ? 0.3 : 1 }}
              >
                <defs>
                  <filter id="pathGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {currentPathConfig.paths.map((path, i) => (
                  <path
                    key={`path-${currentLevel}-${i}`}
                    d={path.d}
                    fill="none"
                    stroke={
                      path.completed || path.active
                        ? "#6633ff"
                        : "rgba(255, 255, 255, 0.1)"
                    }
                    strokeWidth={path.active ? 4 : 3}
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    filter={path.completed || path.active ? "url(#pathGlow)" : "none"}
                    style={{
                      strokeDasharray: currentPathConfig.pathLengths[i] || 150,
                      strokeDashoffset: pathsDrawn ? 0 : (currentPathConfig.pathLengths[i] || 150),
                      transition: `stroke-dashoffset 0.6s ease-out ${i * 0.1}s`,
                    }}
                  />
                ))}
              </svg>

              {/* Structure3D Nodes */}
              {currentPathConfig.nodes.map((node, i) => {
                const isVisible = visibleNodes.includes(node.id);
                const isClickable = currentLevel === "course" && node.completed;

                return (
                  <div
                    key={`node-${currentLevel}-${node.id}`}
                    className={`absolute z-10 transition-all duration-500 ease-out ${
                      isClickable ? "cursor-pointer" : "cursor-default"
                    }`}
                    style={{
                      left: `${currentPathConfig.positions[i]?.x || 180}px`,
                      top: `${currentPathConfig.positions[i]?.y || 50}px`,
                      transform: `translate(-50%, 0) scale(${isVisible ? 1 : 0.5})`,
                      opacity: isVisible ? 1 : 0,
                    }}
                  >
                    <Structure3D
                      label={node.label}
                      isActive={
                        currentLevel === "chapter"
                          ? node.completed && !currentPathConfig.nodes[i + 1]?.completed
                          : node.id === selectedChapterId || (i === 0 && !selectedChapterId)
                      }
                      isCompleted={node.completed}
                      onClick={() => isClickable && handleChapterClick(node.id)}
                    />
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
