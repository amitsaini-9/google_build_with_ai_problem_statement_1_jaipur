"use client";

import { useState } from "react";

const defaultReactions = [
  { emoji: "🔥", label: "fire" },
  { emoji: "🎉", label: "celebrate" },
  { emoji: "😱", label: "shocked" },
  { emoji: "👏", label: "clap" },
  { emoji: "💔", label: "heartbreak" },
  { emoji: "🏏", label: "cricket" },
];

export default function ReactionBar() {
  const [counts, setCounts] = useState(
    defaultReactions.map(() => Math.floor(Math.random() * 50) + 10)
  );
  const [tapped, setTapped] = useState(defaultReactions.map(() => false));

  const handleReact = (index) => {
    setCounts((prev) => prev.map((c, i) => (i === index ? c + 1 : c)));
    setTapped((prev) => prev.map((t, i) => (i === index ? true : t)));
  };

  return (
    <div className="grid grid-cols-6 gap-2">
      {defaultReactions.map((r, i) => (
        <button
          key={r.label}
          onClick={() => handleReact(i)}
          className={`flex flex-col items-center gap-1.5 py-3 rounded-2xl transition-all active:scale-125 ${
            tapped[i]
              ? "glass-strong border-purple-500/30"
              : "glass-subtle hover:bg-white/10"
          }`}
        >
          <span className={`text-2xl transition-transform ${tapped[i] ? "scale-110" : ""}`}>{r.emoji}</span>
          <span className={`text-[10px] font-medium ${tapped[i] ? "text-purple-300" : "text-gray-500"}`}>{counts[i]}</span>
        </button>
      ))}
    </div>
  );
}
