import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
  const [isExpanded, setIsExpanded] = useState(true);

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
        @keyframes leaderboard-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        @keyframes rank-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        .leaderboard-header:hover {
          background: rgba(59, 130, 246, 0.08) !important;
        }
      `}</style>

      <div
        className="relative overflow-hidden rounded-2xl border border-white/10 p-6"
        style={{
          background: "rgba(15, 23, 42, 0.6)", // Simple translucent navy
          backdropFilter: "blur(16px)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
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
              <span className="text-2xl">🥇</span>
            </motion.span>
            <div className="text-left">
              <div
                className="text-m font-bold tracking-wide"
                style={{
                  background: "linear-gradient(90deg, #facc15 0%, #eab308 100%)", // Gold gradient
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
            style={{ color: "#eab308" }} // Gold icon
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
                borderTop: "1px solid rgba(234, 179, 8, 0.15)", // Gold separator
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
                        background: user.isYou ? "rgba(59, 130, 246, 0.12)" : "transparent", // Blue tint for YOU
                        border: user.isYou
                          ? "1px solid rgba(59, 130, 246, 0.3)" // Blue border for YOU
                          : "1px solid transparent",
                      }}
                      whileHover={{ x: 3, backgroundColor: "rgba(59, 130, 246, 0.08)" }}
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
                            "linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0.08) 100%)",
                          border: "1px solid rgba(59, 130, 246, 0.25)",
                        }}
                      >
                        {user.avatar}
                      </div>

                      {/* Name */}
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-[13px] font-medium flex items-center gap-2 truncate"
                          style={{
                            color: user.isYou ? "#60A5FA" : "rgba(255,255,255,0.85)", // Light Blue for YOU name
                          }}
                        >
                          <span className="truncate">{user.name}</span>
                          {user.isYou && (
                            <span
                              className="text-[9px] px-1.5 py-0.5 rounded-md text-white font-medium shrink-0"
                              style={{
                                background:
                                  "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)", // Blue badge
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
                              "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)", // Blue gradient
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
