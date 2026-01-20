import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Badges from "../../assets/badge.png"

interface User {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  isYou?: boolean;
}

interface CosmicLeaderboardProps {
  users?: User[];
  season?: string;
  title?: string;
}

export default function CosmicLeaderboard({
  users = [
    { rank: 1, name: "StarLord_X", avatar: "👨‍🚀", xp: 15420, isYou: false },
    { rank: 2, name: "NebulaNinja", avatar: "🥷", xp: 14850, isYou: false },
    { rank: 3, name: "CosmicQueen", avatar: "👸", xp: 13200, isYou: false },
    { rank: 4, name: "OrbitOliver", avatar: "🧑‍💻", xp: 9800, isYou: false },
    { rank: 5, name: "MeteorMike", avatar: "🦸‍♂️", xp: 8750, isYou: true },
    { rank: 6, name: "AstroAce", avatar: "🎮", xp: 7600, isYou: false },
    { rank: 7, name: "VoidVoyager", avatar: "🚀", xp: 6900, isYou: false },
    { rank: 8, name: "PulsarPete", avatar: "⚡", xp: 5420, isYou: false },
  ],
  title = "Cosmic League",
}: CosmicLeaderboardProps) {
  const [stars, setStars] = useState<
    { id: number; left: number; top: number; size: number; delay: number }[]
  >([]);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const newStars = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      delay: Math.random() * 3,
    }));
    setStars(newStars);
  }, []);

  const formatXP = (xp: number) => {
    if (xp >= 1000) {
      return (xp / 1000).toFixed(1) + "K";
    }
    return xp.toLocaleString();
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return null;
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Keyframes */}
      <style>{`
        @keyframes leaderboard-twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.3); }
        }
        @keyframes leaderboard-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        @keyframes rank-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        .leaderboard-header:hover {
          background: rgba(217, 119, 87, 0.08) !important;
        }
      `}</style>

      <div
        className="relative overflow-hidden rounded-2xl border border-white/10 p-6"
        style={{
          background:
            "linear-gradient(180deg, rgba(20, 15, 25, 0.85) 0%, rgba(10, 8, 15, 0.95) 100%)",
          backdropFilter: "blur(16px)",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* Stars background */}
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              background: "#fff",
              animation: `leaderboard-twinkle 2.5s ease-in-out infinite`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}

        {/* Nebula glow */}
        <div
          className="absolute -top-16 -right-16 w-40 h-40 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(217, 119, 87, 0.15) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 180, 120, 0.08) 0%, transparent 70%)",
          }}
        />

        {/* Header */}
        <button
          className="leaderboard-header relative z-10 w-full flex items-center justify-between mb-4 bg-transparent border-none cursor-pointer transition-colors duration-200 rounded-xl p-2 -m-2"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-3">
            <motion.span
              className="text-2xl"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img src={Badges} alt="Leaderboard" className="w-7 h-8" />
            </motion.span>
            <div className="text-left">
              <div
                className="text-m font-bold tracking-wide"
                style={{
                  background: "linear-gradient(90deg, #fff 0%, #D97757 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {title}
              </div>
            </div>
          </div>

          <motion.svg
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            style={{ color: "#D97757" }}
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </button>

        {/* Users list */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ 
                height: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
                opacity: { duration: 0.25, ease: "easeInOut" }
              }}
              className="relative z-10 overflow-hidden"
              style={{
                borderTop: "1px solid rgba(217, 119, 87, 0.15)",
              }}
            >
              <motion.div
                initial={{ y: -10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="pt-4"
              >
                {users.map((user, index) => {
                  const badge = getRankBadge(user.rank);

                  return (
                    <motion.div
                      key={user.rank}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        duration: 0.3, 
                        delay: index * 0.03,
                        ease: "easeOut"
                      }}
                      className="user-row-hover flex items-center p-2.5 rounded-xl cursor-pointer transition-all duration-200"
                      style={{
                        marginBottom: index < users.length - 1 ? "2px" : 0,
                        background: user.isYou ? "rgba(217, 119, 87, 0.12)" : "transparent",
                        border: user.isYou
                          ? "1px solid rgba(217, 119, 87, 0.3)"
                          : "1px solid transparent",
                      }}
                      whileHover={{ x: 3, backgroundColor: "rgba(217, 119, 87, 0.08)" }}
                    >
                      {/* Rank */}
                      <div className="w-8 text-center mr-2.5">
                        {badge ? (
                          <motion.span
                            className="text-lg inline-block"
                            animate={{ scale: [1, 1.08, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          >
                            {badge}
                          </motion.span>
                        ) : (
                          <span
                            className="text-xs font-bold"
                            style={{ color: "rgba(255,255,255,0.45)" }}
                          >
                            {user.rank}
                          </span>
                        )}
                      </div>

                      {/* Avatar */}
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-lg mr-2.5"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(217, 119, 87, 0.2) 0%, rgba(217, 119, 87, 0.08) 100%)",
                          border: "1px solid rgba(217, 119, 87, 0.25)",
                        }}
                      >
                        {user.avatar}
                      </div>

                      {/* Name */}
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-[13px] font-medium flex items-center gap-2 truncate"
                          style={{
                            color: user.isYou ? "#D97757" : "rgba(255,255,255,0.85)",
                          }}
                        >
                          <span className="truncate">{user.name}</span>
                          {user.isYou && (
                            <span
                              className="text-[9px] px-1.5 py-0.5 rounded-md text-white font-medium shrink-0"
                              style={{
                                background:
                                  "linear-gradient(135deg, #D97757 0%, #e8956a 100%)",
                              }}
                            >
                              YOU
                            </span>
                          )}
                        </div>
                      </div>

                      {/* XP */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className="text-[13px] font-bold"
                          style={{
                            background:
                              "linear-gradient(135deg, #D97757 0%, #ffb88c 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          {formatXP(user.xp)}
                        </span>
                        <span className="text-[9px] text-white/35 font-medium">
                          XP
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
