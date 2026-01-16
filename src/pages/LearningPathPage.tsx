import { useState, useEffect } from "react";
import { Platform3D, GemIcon } from "../components/Platform3D";
import { dsaCourse } from "../data/dsaCourse";

type PathItem = {
  id: string;
  title: string;
  locked: boolean;
  completed: boolean;
  isPhase: boolean;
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
                <h1 className="text-3xl font-bold text-white mb-4 tracking-tight">
                  {currentCard.title}
                </h1>

                {/* Description */}
                <p className="text-base text-text-secondary leading-relaxed mb-6">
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
            <span className={currentView === "phase" ? "text-primary font-semibold" : ""}>
              {currentView === "phase" ? currentCard.title : "Phase"}
            </span>
          </div>
        </div>

        {/* Right Panel - Learning Path (with left margin for fixed panel) */}
        <div className="flex-1 flex flex-col relative ml-[420px]">
          {/* Phase Header (only shown when inside a phase) */}
          {phaseHeader && (
            <div
              className="p-10 pb-6 transition-all duration-700"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning ? "translateY(-20px)" : "translateY(0)",
              }}
            >
              <div
                className="inline-block px-14 py-5 rounded-full border-2 border-primary"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(20,20,20,0.95) 0%, rgba(10,10,10,0.95) 100%)",
                  boxShadow: "0 4px 24px rgba(102,51,255,0.2)",
                }}
              >
                <div className="text-sm font-semibold text-primary uppercase tracking-widest mb-1 text-center">
                  Phase {phaseHeader.phaseNumber}
                </div>
                <div className="text-xl font-bold text-white text-center tracking-tight">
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
              <h2 className="text-2xl font-semibold text-white tracking-tight">Select a Phase</h2>
              <p className="text-base text-text-secondary mt-2">
                Click a phase to view its topics
              </p>
            </div>
          )}

          {/* Scrollable Path */}
          <div
            className="flex-1 overflow-y-auto px-10 pb-[200px] transition-opacity duration-300"
            style={{ opacity: isTransitioning ? 0.3 : 1 }}
          >
            {/* Path Container */}
            <div className="flex flex-col gap-14 pl-10 py-8">
              {currentItems.map((item, index) => {
                const isVisible = visibleNodes.includes(item.id);
                const isClickable = !item.locked;
                const isSelected =
                  (currentView === "course" && selectedPhaseId === item.id) ||
                  (currentView === "phase" && selectedTopicId === item.id);

                const handleItemClick = () => {
                  if (currentView === "course" && isClickable) {
                    handlePhaseClick(item.id);
                  } else if (currentView === "phase" && !item.locked) {
                    setSelectedTopicId(item.id);
                  }
                };

                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-10 transition-all duration-600 ${
                      isClickable ? "cursor-pointer" : "cursor-default"
                    }`}
                    style={{
                      marginLeft: index % 2 === 0 ? "0px" : "80px",
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? `translateY(0) scale(${isSelected ? 1.02 : 1})`
                        : "translateY(25px) scale(0.85)",
                      transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}
                    onClick={isClickable ? handleItemClick : undefined}
                  >
                    <Platform3D
                      selected={
                        currentView === "course"
                          ? selectedPhaseId === item.id
                          : selectedTopicId === item.id
                      }
                      locked={item.locked}
                      completed={item.completed}
                      size={item.locked ? 100 : 130}
                      onClick={handleItemClick}
                      icon={
                        (currentView === "course"
                          ? selectedPhaseId === item.id && !item.locked
                          : selectedTopicId === item.id && !item.locked) ? (
                          <GemIcon size={44} />
                        ) : null
                      }
                    />
                    <div className="flex flex-col" onClick={isClickable ? handleItemClick : undefined}>
                      <span
                        className="text-lg font-semibold transition-all duration-300"
                        style={{
                          color:
                            item.locked
                              ? "#52525b"
                              : (currentView === "course" && selectedPhaseId === item.id) ||
                                (currentView === "phase" && selectedTopicId === item.id)
                              ? "#ffffff"
                              : item.completed
                              ? "#a78bfa"
                              : "#9ca3af",
                          textShadow:
                            (currentView === "course" && selectedPhaseId === item.id) ||
                            (currentView === "phase" && selectedTopicId === item.id)
                              ? "0 0 20px rgba(102, 51, 255, 0.3)"
                              : "none",
                        }}
                      >
                        {item.title}
                      </span>
                      {currentView === "course" && selectedPhaseId === item.id && (
                        <span className="text-sm text-primary mt-1.5 font-medium flex items-center gap-1">
                          {index === 0 && <span className="text-xs bg-primary/20 px-2 py-0.5 rounded-full mr-1">Start Here</span>}
                          Click to explore →
                        </span>
                      )}
                      {currentView === "phase" && selectedTopicId === item.id && (
                        <span className="text-sm text-primary mt-1.5 font-medium flex items-center gap-1">
                          {index === 0 && <span className="text-xs bg-primary/20 px-2 py-0.5 rounded-full mr-1">First Topic</span>}
                          Selected
                        </span>
                      )}
                      {currentView === "course" && item.completed && selectedPhaseId !== item.id && (
                        <span className="text-sm text-primary mt-1">
                          In Progress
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
              className="fixed bottom-8 left-1/2 transform -translate-x-1/4 z-50 transition-all duration-500"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning
                  ? "translateX(-25%) translateY(30px) scale(0.95)"
                  : "translateX(-25%) translateY(0) scale(1)",
              }}
            >
              <div
                className="relative overflow-hidden rounded-2xl p-px"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(102,51,255,0.5) 0%, rgba(102,51,255,0.15) 50%, rgba(255,255,255,0.1) 100%)",
                }}
              >
                <div
                  className="rounded-2xl px-12 py-7 min-w-[360px] text-center backdrop-blur-sm"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(20,20,20,0.98) 0%, rgba(10,10,10,0.98) 100%)",
                    boxShadow: "0 12px 48px rgba(0,0,0,0.5)",
                  }}
                >
                  <h3 className="text-xl font-bold text-white mb-5 tracking-tight">
                    {selectedTopicData.title}
                  </h3>
                  <button
                    className="w-full py-4 px-8 rounded-full text-lg font-semibold text-white transition-all duration-250 hover:scale-[1.03] active:scale-[0.97]"
                    style={{
                      background:
                        "linear-gradient(135deg, #6633ff 0%, #5020dd 100%)",
                      boxShadow: "0 4px 24px rgba(102,51,255,0.35)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 8px 32px rgba(102,51,255,0.5)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 4px 24px rgba(102,51,255,0.35)";
                    }}
                  >
                    Start Learning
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
