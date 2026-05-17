"use client";

import Navbar from "../components/Navbar";
import PageBackground from "../components/PageBackground";

const leaderboardData = [
  { rank: 1, name: "ViratFanatic", avatar: "🦁", points: 2840, accuracy: 78 },
  { rank: 2, name: "CricketNerd42", avatar: "🧠", points: 2695, accuracy: 75 },
  { rank: 3, name: "BoundaryKing", avatar: "👑", points: 2510, accuracy: 72 },
  { rank: 4, name: "SixerQueen", avatar: "💫", points: 2340, accuracy: 69 },
  { rank: 5, name: "SpinWizard", avatar: "🌀", points: 2180, accuracy: 67 },
  { rank: 6, name: "PaceMaster", avatar: "🚀", points: 2050, accuracy: 65 },
  { rank: 7, name: "You", avatar: "😎", points: 1920, accuracy: 63, isCurrentUser: true },
  { rank: 8, name: "DuckHunter", avatar: "🦆", points: 1800, accuracy: 61 },
  { rank: 9, name: "OverThinks", avatar: "🤔", points: 1650, accuracy: 58 },
  { rank: 10, name: "LastBall", avatar: "🎱", points: 1480, accuracy: 55 },
];

const medals = ["🥇", "🥈", "🥉"];

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen pb-24 px-4 max-w-md mx-auto pt-6 relative">
      <PageBackground />
      <h1 className="text-2xl font-bold text-white mb-6 text-center">Leaderboard 🏆</h1>

      {/* Top 3 */}
      <div className="flex justify-center items-end gap-4 mb-8">
        {[1, 0, 2].map((idx) => {
          const user = leaderboardData[idx];
          const heights = ["h-24", "h-32", "h-20"];
          const order = [1, 0, 2];
          return (
            <div key={user.rank} className="flex flex-col items-center">
              <span className="text-2xl mb-1">{user.avatar}</span>
              <span className="text-xs text-gray-300 font-medium mb-2">{user.name}</span>
              <div
                className={`w-20 ${heights[order.indexOf(idx)]} rounded-t-xl flex flex-col items-center justify-center ${
                  idx === 0
                    ? "bg-gradient-to-t from-yellow-500/30 to-yellow-500/10 border border-yellow-500/40"
                    : idx === 1
                    ? "bg-gradient-to-t from-gray-400/30 to-gray-400/10 border border-gray-400/40"
                    : "bg-gradient-to-t from-orange-600/30 to-orange-600/10 border border-orange-600/40"
                }`}
              >
                <span className="text-xl">{medals[idx]}</span>
                <span className="text-xs text-white font-bold">{user.points}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full List */}
      <div className="space-y-2">
        {leaderboardData.map((user) => (
          <div
            key={user.rank}
            className={`glass p-4 flex items-center gap-4 ${
              user.isCurrentUser ? "border-blue-500/40 bg-blue-500/5" : ""
            }`}
          >
            <span className="text-sm font-bold text-gray-400 w-6 text-center">
              {user.rank <= 3 ? medals[user.rank - 1] : `#${user.rank}`}
            </span>
            <span className="text-xl">{user.avatar}</span>
            <div className="flex-1">
              <p className={`text-sm font-medium ${user.isCurrentUser ? "text-blue-300" : "text-white"}`}>
                {user.name} {user.isCurrentUser && <span className="text-xs text-blue-400">(You)</span>}
              </p>
              <p className="text-xs text-gray-400">{user.accuracy}% accuracy</p>
            </div>
            <span className="text-sm font-bold text-white">{user.points}</span>
          </div>
        ))}
      </div>

      <Navbar />
    </main>
  );
}
