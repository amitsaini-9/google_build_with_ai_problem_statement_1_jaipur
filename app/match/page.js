"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import PageBackground from "../components/PageBackground";
import PredictionCard from "../components/PredictionCard";
import ReactionBar from "../components/ReactionBar";

const liveFeed = [
  { id: 1, user: "Sanjay", text: "Kohli looking in sublime touch today. Strike rate climbing!", type: "friend", time: "2m ago" },
  { id: 2, user: "Rahul_Fan99", text: "WHAT A SHOT! 🔥🔥🔥", type: "fan", time: "1m ago" },
  { id: 3, user: "Rocky", text: "THIS PARTNERSHIP IS INSANE!! 🚀", type: "friend", time: "45s ago" },
  { id: 4, user: "CricketLover", text: "This partnership is gold!", type: "fan", time: "30s ago" },
  { id: 5, user: "Pappu", text: "Cummins bowling like he forgot his GPS at home 📦", type: "friend", time: "10s ago" },
];

const ballByBall = [
  { over: "32.4", result: "4", desc: "Cover drive, boundary!" },
  { over: "32.3", result: "1", desc: "Single to mid-on" },
  { over: "32.2", result: "0", desc: "Dot ball, good length" },
  { over: "32.1", result: "6", desc: "SIX! Over long-on!" },
];

export default function MatchPage() {
  const [feed] = useState(liveFeed);
  const [activeTab, setActiveTab] = useState("predict");

  return (
    <main className="min-h-screen pb-28 px-4 max-w-md mx-auto relative">
      <PageBackground />

      {/* Score Bar - Enhanced */}
      <div className="glass-strong p-5 mt-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🇮🇳</span>
            <div>
              <p className="text-white font-bold text-xl tracking-tight">187/3</p>
              <p className="text-gray-400 text-xs">32.4 overs • RR 5.76</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/15 border border-green-500/30">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-[10px] font-bold uppercase">Live</span>
            </div>
            <span className="text-[10px] text-gray-500">ODI World Cup</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-white font-bold text-xl tracking-tight">AUS</p>
              <p className="text-gray-400 text-xs">Bowling</p>
            </div>
            <span className="text-3xl">🇦🇺</span>
          </div>
        </div>

        {/* Current Batsmen */}
        <div className="border-t border-white/5 pt-3 flex justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-yellow-400">🏏</span>
            <span className="text-xs text-white font-medium">V. Kohli</span>
            <span className="text-xs text-blue-400 font-bold">82*(61)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-white font-medium">KL Rahul</span>
            <span className="text-xs text-gray-400">34*(42)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-gray-500">Cummins</span>
            <span className="text-[10px] text-red-400">2/48</span>
          </div>
        </div>
      </div>

      {/* Ball by Ball ticker */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
        {ballByBall.map((ball, i) => (
          <div key={i} className="glass-subtle shrink-0 px-3 py-2 flex flex-col items-center min-w-[60px]">
            <span className="text-[10px] text-gray-500">{ball.over}</span>
            <span className={`text-lg font-bold ${
              ball.result === "6" ? "text-purple-400" :
              ball.result === "4" ? "text-blue-400" :
              ball.result === "0" ? "text-gray-500" : "text-white"
            }`}>{ball.result}</span>
          </div>
        ))}
        <div className="glass-subtle shrink-0 px-3 py-2 flex flex-col items-center min-w-[60px] border-dashed border-purple-500/30">
          <span className="text-[10px] text-gray-500">32.5</span>
          <span className="text-lg text-purple-400 animate-pulse">?</span>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="glass-subtle p-1 mb-4 flex gap-1">
        {[
          { id: "predict", label: "Predict", icon: "🎯" },
          { id: "react", label: "React", icon: "⚡" },
          { id: "feed", label: "Feed", icon: "💬" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              activeTab === tab.id
                ? "bg-white/10 text-white border border-white/10"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "predict" && (
        <div className="space-y-4">
          <PredictionCard question="Will Virat hit a boundary this over?" />
          <PredictionCard question="Will India cross 200 in 35 overs?" />
        </div>
      )}

      {activeTab === "react" && (
        <div className="glass-strong p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Live Reactions</p>
            <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">1.2K reacting</span>
          </div>
          <ReactionBar />
          <div className="mt-4 pt-3 border-t border-white/5">
            <p className="text-xs text-gray-500 text-center">Tap to react • Your reactions are visible to all fans</p>
          </div>
        </div>
      )}

      {activeTab === "feed" && (
        <div className="glass-strong p-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Live Feed</p>
            <span className="text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">5 new</span>
          </div>
          <div className="space-y-3">
            {feed.map((item) => (
              <div key={item.id} className="flex gap-3 items-start glass-subtle p-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 ${
                  item.type === "friend" ? "bg-purple-500/20 border border-purple-500/30" : "bg-blue-500/20 border border-blue-500/30"
                }`}>
                  {item.type === "friend" ? "🧠" : "👤"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium ${item.type === "friend" ? "text-purple-400" : "text-blue-400"}`}>
                      {item.user}
                    </span>
                    <span className="text-[10px] text-gray-600">{item.time}</span>
                  </div>
                  <p className="text-sm text-gray-300 mt-0.5">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Navbar />
    </main>
  );
}
