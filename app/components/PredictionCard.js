"use client";

import { useState, useEffect } from "react";

export default function PredictionCard({ question = "Will Virat hit a boundary this over?" }) {
  const [voted, setVoted] = useState(null);
  const [timer, setTimer] = useState(15);
  const [yesPercent, setYesPercent] = useState(64);
  const [totalVotes, setTotalVotes] = useState(847);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleVote = (choice) => {
    if (voted || timer <= 0) return;
    setVoted(choice);
    setTotalVotes((t) => t + 1);
    if (choice === "yes") setYesPercent((p) => Math.min(p + 2, 99));
    else setYesPercent((p) => Math.max(p - 2, 1));
  };

  return (
    <div className="glass-strong p-5 relative overflow-hidden">
      {/* Shimmer effect */}
      <div className="absolute inset-0 shimmer pointer-events-none" />

      <div className="relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm">🎯</span>
            <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">Prediction</span>
          </div>
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${
            timer <= 5 ? "bg-red-500/15 border border-red-500/30" : "bg-white/5 border border-white/10"
          }`}>
            <span className={`text-xs font-mono font-bold ${timer <= 5 ? "text-red-400" : "text-white"}`}>
              {timer > 0 ? `${timer}s` : "Closed"}
            </span>
          </div>
        </div>

        {/* Question */}
        <p className="text-white font-semibold text-base mb-5 leading-snug">{question}</p>

        {/* Vote Buttons */}
        <div className="flex gap-3 mb-5">
          <button
            onClick={() => handleVote("yes")}
            disabled={!!voted || timer <= 0}
            className={`flex-1 py-3.5 rounded-2xl font-semibold text-sm transition-all active:scale-95 ${
              voted === "yes"
                ? "bg-green-500/20 border-2 border-green-400 text-green-300 shadow-lg shadow-green-500/10"
                : voted
                ? "bg-white/3 border border-white/5 text-gray-500"
                : "glass-btn text-white hover:border-green-400/50"
            } disabled:cursor-not-allowed`}
          >
            {voted === "yes" ? "✓ Yes" : "Yes 👍"}
          </button>
          <button
            onClick={() => handleVote("no")}
            disabled={!!voted || timer <= 0}
            className={`flex-1 py-3.5 rounded-2xl font-semibold text-sm transition-all active:scale-95 ${
              voted === "no"
                ? "bg-red-500/20 border-2 border-red-400 text-red-300 shadow-lg shadow-red-500/10"
                : voted
                ? "bg-white/3 border border-white/5 text-gray-500"
                : "glass-btn text-white hover:border-red-400/50"
            } disabled:cursor-not-allowed`}
          >
            {voted === "no" ? "✓ No" : "No 👎"}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-700 rounded-full"
              style={{ width: `${yesPercent}%` }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-blue-300 font-medium">Yes {yesPercent}%</span>
            <span className="text-[10px] text-gray-500">{totalVotes} votes</span>
            <span className="text-xs text-pink-300 font-medium">No {100 - yesPercent}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
