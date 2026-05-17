"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import PageBackground from "../components/PageBackground";

export default function PartyPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      <PageBackground />

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Watch Party</h1>
        <p className="text-gray-400 text-sm">Choose how you want to join</p>
      </div>

      <div className="grid gap-4 w-full max-w-sm">
        <Link href="/party/text" className="glass-strong p-6 text-center hover:border-purple-500/30 transition-all">
          <div className="text-4xl mb-3">💬</div>
          <h2 className="text-white font-semibold mb-1">Text Chat</h2>
          <p className="text-gray-400 text-xs">Chat with friends during the match</p>
        </Link>

        <Link href="/party/voice" className="glass-strong p-6 text-center hover:border-green-500/30 transition-all">
          <div className="text-4xl mb-3">🎙️</div>
          <h2 className="text-white font-semibold mb-1">Voice Room</h2>
          <p className="text-gray-400 text-xs">Live voice chat with cricket fans</p>
        </Link>
      </div>

      <Navbar />
    </main>
  );
}
