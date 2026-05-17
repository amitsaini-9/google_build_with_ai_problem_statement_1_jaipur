"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 300;

function getFramePath(index) {
  const num = String(Math.min(Math.max(index, 1), TOTAL_FRAMES)).padStart(3, "0");
  return `/images/ezgif-frame-${num}.jpg`;
}

export default function Home() {
  const canvasRef = useRef(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const imagesRef = useRef([]);

  useEffect(() => {
    const images = [];
    let loaded = 0;
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loaded++;
        if (loaded === TOTAL_FRAMES) {
          imagesRef.current = images;
          setImagesLoaded(true);
        }
      };
      images.push(img);
    }
  }, []);

  useEffect(() => {
    if (!imagesLoaded) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    function drawFrame() {
      const scrollTop = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const scrollFraction = Math.min(scrollTop / maxScroll, 1);
      const frameIndex = Math.floor(scrollFraction * (TOTAL_FRAMES - 1));
      const img = imagesRef.current[frameIndex];
      if (img) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width - img.width * scale) / 2;
        const y = (canvas.height - img.height * scale) / 2;
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    }
    drawFrame();
    window.addEventListener("scroll", drawFrame);
    return () => {
      window.removeEventListener("scroll", drawFrame);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [imagesLoaded]);

  return (
    <main className="relative" style={{ minHeight: "500vh" }}>
      {!imagesLoaded && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
          <div className="text-4xl animate-pulse">🏏</div>
        </div>
      )}

      <canvas ref={canvasRef} className="fixed inset-0 -z-10 w-full h-full" />
      <div className="fixed inset-0 z-[-5] bg-black/50" />

      {/* Navbar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl glass-strong rounded-2xl">
        <div className="px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏏</span>
            <span className="text-xl font-bold text-white">FanPulse</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#sports" className="hover:text-white">Sports</a>
            <a href="#testimonials" className="hover:text-white">Fans</a>
          </div>
          <Link href="/match" className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium">
            Join Live
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Live Now
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
            Feel Every Moment.
          </span>
          <br />
          <span className="text-white">Live.</span>
        </h1>
        <p className="text-gray-400 max-w-md mb-8">
          Predictions, reactions & watch parties for live sports.
        </p>
        <div className="flex gap-3">
          <Link href="/match" className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">
            Join Match →
          </Link>
          <Link href="/party" className="px-6 py-3 rounded-2xl border border-white/10 text-white font-semibold">
            Watch Party
          </Link>
        </div>
        <div className="mt-12 flex items-center gap-8 text-center">
          <div>
            <p className="text-2xl font-bold text-white">50K+</p>
            <p className="text-xs text-gray-500">Fans</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div>
            <p className="text-2xl font-bold text-white">2M+</p>
            <p className="text-xs text-gray-500">Predictions</p>
          </div>
        </div>
      </section>

      {/* Live Match */}
      <section className="px-6 pb-20 max-w-4xl mx-auto">
        <div className="glass-strong p-6 md:p-10 relative">
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500/20 border border-red-500/40">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] text-red-400 font-medium">LIVE</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="text-3xl mb-1">🇮🇳</div>
              <p className="text-white font-bold">187/3</p>
              <p className="text-[10px] text-gray-500">32.4 ov</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-gray-500 mb-1">ODI World Cup</p>
              <p className="text-gray-600 text-2xl">vs</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-1">🇦🇺</div>
              <p className="text-white font-bold">—</p>
              <p className="text-[10px] text-gray-500">To bat</p>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-center gap-3">
            <Link href="/match" className="px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-medium">
              Predict
            </Link>
            <Link href="/party" className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-medium">
              Watch Party
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 pb-20 max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">Features</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="glass p-5 hover:border-blue-500/30 transition-colors">
            <div className="text-2xl mb-3">🎯</div>
            <h3 className="text-white font-semibold mb-1">Live Predictions</h3>
            <p className="text-gray-400 text-sm">Predict outcomes before they happen.</p>
          </div>
          <div className="glass p-5 hover:border-purple-500/30 transition-colors">
            <div className="text-2xl mb-3">🎉</div>
            <h3 className="text-white font-semibold mb-1">Watch Parties</h3>
            <p className="text-gray-400 text-sm">Chat with friends during the match.</p>
          </div>
          <div className="glass p-5 hover:border-green-500/30 transition-colors">
            <div className="text-2xl mb-3">⚡</div>
            <h3 className="text-white font-semibold mb-1">Instant Reactions</h3>
            <p className="text-gray-400 text-sm">React live with thousands of fans.</p>
          </div>
          <div className="glass p-5 hover:border-yellow-500/30 transition-colors">
            <div className="text-2xl mb-3">🏆</div>
            <h3 className="text-white font-semibold mb-1">Leaderboard</h3>
            <p className="text-gray-400 text-sm">Compete and climb the ranks.</p>
          </div>
          <div className="glass p-5 hover:border-pink-500/30 transition-colors">
            <div className="text-2xl mb-3">📊</div>
            <h3 className="text-white font-semibold mb-1">Live Stats</h3>
            <p className="text-gray-400 text-sm">Real-time player & match insights.</p>
          </div>
          <div className="glass p-5 hover:border-cyan-500/30 transition-colors">
            <div className="text-2xl mb-3">🎙️</div>
            <h3 className="text-white font-semibold mb-1">Voice Rooms</h3>
            <p className="text-gray-400 text-sm">Join live voice chats with fans.</p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="px-6 pb-20 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">How it Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-xl font-bold text-blue-400 mb-4">1</div>
            <h3 className="text-white font-semibold mb-1">Pick a Match</h3>
            <p className="text-gray-400 text-sm">Choose from live games.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-xl font-bold text-purple-400 mb-4">2</div>
            <h3 className="text-white font-semibold mb-1">Predict & React</h3>
            <p className="text-gray-400 text-sm">Make calls, react live.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-xl font-bold text-green-400 mb-4">3</div>
            <h3 className="text-white font-semibold mb-1">Win & Climb</h3>
            <p className="text-gray-400 text-sm">Earn points, top the board.</p>
          </div>
        </div>
      </section>

      {/* Sports */}
      <section id="sports" className="px-6 pb-20 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">Sports</h2>
        <div className="grid grid-cols-4 gap-3">
          {[
            { emoji: "🏏", name: "Cricket", live: true },
            { emoji: "⚽", name: "Football", live: true },
            { emoji: "🏀", name: "Basketball", live: false },
            { emoji: "🎾", name: "Tennis", live: false },
          ].map((s) => (
            <div key={s.name} className="glass p-4 text-center">
              <div className="text-2xl mb-1">{s.emoji}</div>
              <p className="text-white text-xs font-medium">{s.name}</p>
              {s.live && <span className="text-[9px] text-green-400">Live</span>}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 pb-20 max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">Fans Love It</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { name: "Rohit K.", avatar: "🧑‍💻", text: "Predicting every ball is addictive!" },
            { name: "Priya S.", avatar: "👩‍🎨", text: "Watch parties feel so real." },
            { name: "Arjun M.", avatar: "🧔", text: "Leaderboard rivalry is intense!" },
          ].map((t) => (
            <div key={t.name} className="glass p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{t.avatar}</span>
                <span className="text-white text-sm font-medium">{t.name}</span>
              </div>
              <p className="text-gray-400 text-sm">"{t.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 max-w-3xl mx-auto">
        <div className="glass-strong p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Ready to Play?</h2>
          <p className="text-gray-400 text-sm mb-6">Join the match now.</p>
          <Link href="/match" className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">
            Join Live Match
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span>🏏</span>
          <span className="text-white font-bold">FanPulse</span>
        </div>
        <p className="text-gray-600 text-xs">© 2025 FanPulse • Powered by Gemini</p>
      </footer>
    </main>
  );
}
