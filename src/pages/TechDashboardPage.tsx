import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './tech-dashboard-page.css'
import avatarPerson from '@/assets/person1.png'
import { cn } from '@/lib/utils'
import { StreakBadge } from '@/components/StreakBadge'
import { LeagueBadge } from '@/components/LeagueBadge'
import CosmicLeaderboard from '@/components/ui/cosmic-leaderboard'
import { useNavigate } from 'react-router-dom'
import { MatrixText } from '@/components/ui/matrix-text'
import ClaudeChatInput, {
  type PastedSnippet,
  type UploadedFile,
} from "@/components/ui/claude-style-chat-input";

function getGreeting(now: Date) {
  const hour = now.getHours()
  if (hour >= 12 && hour < 18) return 'Good afternoon'
  if (hour >= 18) return 'Good evening'
  return 'Good morning'
}

type TechCardData = {
  id: string
  title: string
  primaryItem: {
    icon: string
    iconClassName: string
    beamClassName: string
    label: string
    status: string
  }
  secondaryItem: {
    icon: string
    iconClassName: string
    label: string
    status: string
  }
  theme: {
    outerGlowClassName: string
    innerBgGradientClassName: string
  }
}

function TechFeatureCardBody({ data }: { data: TechCardData }) {
  const navigate = useNavigate()

  return (
    <div className="relative w-full bg-[#0a0a0a] rounded-[32px] p-1 overflow-hidden border border-white/10 ring-1 ring-white/5">
      <div className="relative bg-[#1a1a1a] rounded-[28px] p-8 overflow-hidden h-full">
        <div className={cn('absolute inset-0 z-0 bg-linear-to-br', data.theme.innerBgGradientClassName)} aria-hidden="true" />
        <div
          className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] bg-size-[16px_16px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="scan-line opacity-10" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-2xl font-semibold tracking-tight text-white mb-8 text-center">{data.title}</h2>

          <div className="w-full space-y-6 mb-10 pl-2">
            <div className="flex items-center gap-5 group/item cursor-pointer">
              <div className="relative shrink-0">
                <div className="hologram-base w-10 h-3 rounded-[50%] relative z-10 border border-white/10" />
                <div
                  className={cn(
                    'absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-12 blur-sm transform origin-bottom scale-y-0 group-hover/item:scale-y-100 transition-transform duration-500',
                    data.primaryItem.beamClassName,
                  )}
                />
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 transition-transform duration-500 group-hover/item:-translate-y-1">
                  <iconify-icon icon={data.primaryItem.icon} className={data.primaryItem.iconClassName} />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-200 group-hover/item:text-white transition-colors">
                  {data.primaryItem.label}
                </span>
                {/* <span className="text-[10px] font-mono tech-dashboard-mono text-slate-500">{data.primaryItem.status}</span> */}
              </div>
            </div>

            <div className="flex items-center gap-5 group/item cursor-pointer ml-8 pt-5">
              <div className="relative shrink-0"> 
                <div className="hologram-base w-10 h-3 rounded-[50%] relative z-10 border border-white/10" />
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20 transition-transform duration-500 group-hover/item:-translate-y-1">
                  <iconify-icon icon={data.secondaryItem.icon} className={data.secondaryItem.iconClassName} />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-200 group-hover/item:text-white transition-colors">
                  {data.secondaryItem.label}
                </span>
                {/* <span className="text-[10px] font-mono tech-dashboard-mono text-slate-500">{data.secondaryItem.status}</span> */}
              </div>
            </div>
          </div>

          <button
            className="w-full group/btn relative overflow-hidden rounded-xl bg-white text-black font-semibold text-sm py-3.5 transition-all hover:bg-slate-200"
            onClick={(e) => {
              e.stopPropagation()
              navigate('/courses')
            }}
            type="button"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              INITIATE_SEQUENCE
              <iconify-icon icon="solar:arrow-right-linear" className="group-hover/btn:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

function TechCard({
  data,
  index,
  totalCards,
  isExpanded,
  onClick,
}: {
  data: TechCardData
  index: number
  totalCards: number
  isExpanded: boolean
  onClick: () => void
}) {
  const reverseIndex = totalCards - 1 - index // 0 for front, N for back

  const defaultX = 0
  const defaultY = reverseIndex * 10
  const defaultRotate = reverseIndex * -2
  const defaultScale = 1 - reverseIndex * 0.05

  const cardWidth = 420
  const cardOverlap = 300
  const totalExpandedWidth = cardWidth + (totalCards - 1) * (cardWidth - cardOverlap)
  const expandedCenterOffset = totalExpandedWidth / 2

  const spreadX = index * (cardWidth - cardOverlap) - expandedCenterOffset + cardWidth / 2
  const spreadRotate = (index - (totalCards - 1) / 2) * 5

  return (
    <motion.div
      onClick={onClick}
      animate={{
        x: isExpanded ? spreadX : defaultX,
        y: isExpanded ? 0 : defaultY,
        rotate: isExpanded ? spreadRotate : defaultRotate,
        scale: isExpanded ? 1 : defaultScale,
        zIndex: index,
      }}
      className={cn('absolute flex items-center justify-center transition-all duration-500 ease-out transform-gpu cursor-pointer group')}
      initial={{ x: defaultX, y: defaultY, rotate: defaultRotate, scale: defaultScale }}
      style={{
        width: 420,
        height: '100%',
        transformStyle: 'preserve-3d',
        perspective: '2000px',
        left: '50%',
        marginLeft: -210,
      }}
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 30,
        mass: 0.8,
        restDelta: 0.001,
        restSpeed: 0.001,
      }}
    >
      <div className="relative w-full max-w-[420px]">
        <div
          className={cn(
            'absolute -inset-1 rounded-[34px] blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-700 bg-linear-to-b',
            data.theme.outerGlowClassName,
          )}
        />
        <TechFeatureCardBody data={data} />
      </div>
    </motion.div>
  )
}

function TechCardStack({ className }: { className?: string }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [cardOrder, setCardOrder] = useState<number[]>([0, 1, 2])

  const cards: TechCardData[] = [
    {
      id: 'tech-ct',
      title: 'Critical Thinking',
      primaryItem: {
        icon: 'solar:graph-up-linear',
        iconClassName: 'text-purple-300 text-2xl drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]',
        beamClassName: 'bg-gradient-to-t from-purple-500/20 to-transparent',
        label: 'Analysis Protocol',
        status: 'STATUS: ACTIVE',
      },
      secondaryItem: {
        icon: 'solar:verified-check-linear',
        iconClassName:
          'text-indigo-300 text-xl opacity-60 group-hover/item:opacity-100 group-hover/item:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)]',
        label: 'Evaluation Logic',
        status: 'STATUS: STANDBY',
      },
      theme: {
        outerGlowClassName: 'from-purple-500/20 to-indigo-500/10',
        innerBgGradientClassName: 'from-purple-900/40 via-[#1a1a1a] to-[#0a0a0a]',
      },
    },
    {
      id: 'tech-ps',
      title: 'Problem Solving',
      primaryItem: {
        icon: 'solar:cpu-bolt-linear',
        iconClassName: 'text-emerald-300 text-2xl drop-shadow-[0_0_8px_rgba(52,211,153,0.85)]',
        beamClassName: 'bg-gradient-to-t from-emerald-500/20 to-transparent',
        label: 'Constraint Engine',
        status: 'STATUS: ACTIVE',
      },
      secondaryItem: {
        icon: 'solar:shield-check-linear',
        iconClassName:
          'text-cyan-300 text-xl opacity-60 group-hover/item:opacity-100 group-hover/item:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]',
        label: 'Solution Validator',
        status: 'STATUS: STANDBY',
      },
      theme: {
        outerGlowClassName: 'from-emerald-500/20 to-cyan-500/10',
        innerBgGradientClassName: 'from-emerald-900/25 via-[#1a1a1a] to-[#0a0a0a]',
      },
    },
    {
      id: 'tech-cr',
      title: 'Creativity',
      primaryItem: {
        icon: 'solar:lightbulb-bolt-linear',
        iconClassName: 'text-orange-300 text-2xl drop-shadow-[0_0_8px_rgba(251,146,60,0.85)]',
        beamClassName: 'bg-gradient-to-t from-orange-500/20 to-transparent',
        label: 'Ideation Burst',
        status: 'STATUS: ACTIVE',
      },
      secondaryItem: {
        icon: 'solar:palette-linear',
        iconClassName:
          'text-rose-300 text-xl opacity-60 group-hover/item:opacity-100 group-hover/item:drop-shadow-[0_0_8px_rgba(251,113,133,0.8)]',
        label: 'Synthesis Layer',
        status: 'STATUS: STANDBY',
      },
      theme: {
        outerGlowClassName: 'from-orange-500/20 to-rose-500/10',
        innerBgGradientClassName: 'from-orange-900/20 via-[#1a1a1a] to-[#0a0a0a]',
      },
    },
  ]

  const handleCardClick = (clickedOriginalIndex: number) => {
    setCardOrder((prevOrder) => {
      const currentVisualIndex = prevOrder.indexOf(clickedOriginalIndex)
      if (currentVisualIndex === prevOrder.length - 1) return prevOrder

      const newOrder = prevOrder.filter((idx) => idx !== clickedOriginalIndex)
      newOrder.push(clickedOriginalIndex)
      return newOrder
    })
  }

  return (
    <div
      className={cn(
        'relative mx-auto',
        'min-h-[520px] w-full max-w-[90vw]',
        'md:max-w-[1200px]',
        'flex items-center justify-center',
        className,
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {cards.map((card, originalIndex) => {
        const visualIndex = cardOrder.indexOf(originalIndex)
        return (
          <TechCard
            key={card.id}
            index={visualIndex}
            totalCards={cards.length}
            isExpanded={isExpanded}
            data={card}
            onClick={() => handleCardClick(originalIndex)}
          />
        )
      })}
    </div>
  )
}

export function TechDashboardPage() {
  const [isAvatarHovered, setIsAvatarHovered] = useState(false)
  const [showLeaderboard, setShowLeaderboard] = useState(false)
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const leaderboardRef = useRef<HTMLDivElement>(null)

  const handleSendMessage = (data: {
    message: string;
    files: UploadedFile[];
    pastedContent: PastedSnippet[];
    model: string;
    isThinkingEnabled: boolean;
  }) => {
    console.log("Sending message:", data.message);
    console.log("Files:", data.files);
    console.log("Pasted:", data.pastedContent);
    console.log("Model:", data.model, "Thinking:", data.isThinkingEnabled);
  };

  // TODO: wire to auth/user state when available
  const userName = 'Saify'
  const greeting = useMemo(() => getGreeting(new Date()), [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showLeaderboard &&
        leaderboardRef.current &&
        !leaderboardRef.current.contains(event.target as Node)
      ) {
        setShowLeaderboard(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showLeaderboard])

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
    setIsAvatarHovered(true)
  }

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsAvatarHovered(false)
    }, 1000)
  }

  return (
    <div className="dark min-h-screen relative overflow-x-hidden flex flex-col items-center text-slate-400 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Ensure we fully control the page background, independent of App-level backdrops */}
      <div className="fixed inset-0 bg-[#030303] z-0" aria-hidden="true" />

      {/* Ambient Tech Background */}
      <div className="fixed inset-0 bg-grid-tech z-0 pointer-events-none" aria-hidden="true" />
        <div
          className="fixed top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none z-0"
          aria-hidden="true"
        />

      {/* Decorative Corner Marks */}
      <div className="fixed top-8 left-8 w-4 h-4 border-l border-t border-slate-700 opacity-50 z-0" aria-hidden="true" />
      <div className="fixed top-8 right-8 w-4 h-4 border-r border-t border-slate-700 opacity-50 z-0" aria-hidden="true" />
      <div className="fixed bottom-8 left-8 w-4 h-4 border-l border-b border-slate-700 opacity-50 z-0" aria-hidden="true" />
      <div className="fixed bottom-8 right-8 w-4 h-4 border-r border-b border-slate-700 opacity-50 z-0" aria-hidden="true" />

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-4xl px-6 pt-20 pb-20 flex flex-col items-center">
        {/* Tech Avatar Container */}
        <div className="mb-8 relative">
          <div
            className="relative inline-block group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <AnimatePresence>
              {(isAvatarHovered || showLeaderboard) && (
                <>
                  {/* Streak Badge - left */}
                  <motion.div
                    initial={{ opacity: 0, x: 20, pointerEvents: 'none' }}
                    animate={{ opacity: 1, x: 0, pointerEvents: 'auto' }}
                    exit={{ opacity: 0, x: 20, pointerEvents: 'none' }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="absolute right-full top-1/2 -translate-y-1/2 mr-3 z-20"
                  >
                    <StreakBadge streak={6} />
                  </motion.div>

                  {/* League Badge - right */}
                  <motion.div
                    initial={{ opacity: 0, x: -20, pointerEvents: 'none' }}
                    animate={{ opacity: 1, x: 0, pointerEvents: 'auto' }}
                    exit={{ opacity: 0, x: -20, pointerEvents: 'none' }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="absolute left-full top-1/2 -translate-y-1/2 ml-3 flex items-center z-20"
                    ref={leaderboardRef}
                  >
                    <div className="relative">
                      <LeagueBadge
                        level={3}
                        xp={480}
                        maxXp={500}
                        onClick={() => setShowLeaderboard(!showLeaderboard)}
                      />

                      <AnimatePresence>
                        {showLeaderboard && (
                          <motion.div
                            initial={{ opacity: 0, x: -20, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -20, scale: 0.95 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="absolute left-full top-0 ml-4 z-50 w-[300px]"
                          >
                            <CosmicLeaderboard title="Gold League" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <div
              className="absolute inset-0 -m-4 border border-indigo-500/20 rounded-full animate-[spin_10s_linear_infinite]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 -m-4 border border-t-indigo-500/60 rounded-full animate-[spin_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            />

            <div className="relative w-24 h-24 rounded-full p-1 bg-linear-to-b from-white/10 to-transparent z-10">
              <img
                src={avatarPerson}
                alt={`${userName} avatar`}
                className="w-full h-full rounded-full bg-[#0f0f0f] object-cover object-top relative z-10"
              />
            </div>
          </div>
        </div>

        {/* Greeting */}
        <header className="mb-10 text-center relative">
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-2 flex flex-wrap justify-center gap-2">
            <MatrixText text={greeting + ","} initialDelay={100} />
            <MatrixText
              text={userName}
              className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-400 glow-text"
              initialDelay={700}
            />
          </h1>
        </header>

        {/* Search Command Line & Quick Actions */}
        <div className="w-full max-w-2xl -mb-10 -mt-4 relative z-20">
          <ClaudeChatInput onSendMessage={handleSendMessage} />

          <div className="flex flex-wrap justify-center gap-2 mt-4 px-4">
            <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              Write
            </button>
            <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2.5 6 2.5 6 2.5s6 0 6-2.5v-5" />
              </svg>
              Learn
            </button>
            <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
              </svg>
              Code
            </button>
            <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Life stuff
            </button>
          </div>
        </div>

        {/* Tech Feature Card Stack (hover fan-out + click-to-front) */}
        <TechCardStack />
      </main>
    </div>
  )
}

