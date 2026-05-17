"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import PageBackground from "../../components/PageBackground";
import ChatMessage from "../../components/ChatMessage";

const friends = [
  { id: "cricket_guru", avatar: "🧠", name: "Sanjay" },
  { id: "hype_fan", avatar: "🔥", name: "Rocky" },
  { id: "meme_lord", avatar: "😂", name: "Pappu" },
  { id: "desi_uncle", avatar: "👴", name: "Sharma Ji" },
];

export default function TextPartyPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    initiateConversation();
  }, []);

  const initiateConversation = async () => {
    setConnected(true);
    setLoading(true);

    const greetings = [
      { persona: "hype_fan", delay: 500 },
      { persona: "cricket_guru", delay: 1500 },
      { persona: "meme_lord", delay: 2500 },
    ];

    for (const g of greetings) {
      await new Promise((r) => setTimeout(r, g.delay));
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: "Match started! India vs Australia ODI. Greet everyone briefly like joining a WhatsApp group.",
            persona: g.persona,
          }),
        });
        const data = await res.json();
        const friend = friends.find((f) => f.id === g.persona);
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + Math.random(), avatar: friend.avatar, name: friend.name, message: data.response },
        ]);
      } catch {}
    }
    setLoading(false);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), avatar: "😎", name: "You", message: input, isUser: true };
    setMessages((prev) => [...prev, userMsg]);
    const userText = input;
    setInput("");
    setLoading(true);

    const respondingFriends = friends.sort(() => Math.random() - 0.5).slice(0, 2);

    for (const friend of respondingFriends) {
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userText, persona: friend.id }),
        });
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + Math.random(), avatar: friend.avatar, name: friend.name, message: data.response },
        ]);
      } catch {}
      await new Promise((r) => setTimeout(r, 600));
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex flex-col max-w-md mx-auto relative">
      <PageBackground />

      {/* Header */}
      <div className="glass-strong m-4 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Link href="/party" className="text-gray-400 hover:text-white">←</Link>
            <h1 className="text-lg font-bold text-white">Text Party 💬</h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            IND 187/3
          </div>
        </div>
        <div className="flex gap-2">
          {friends.map((f) => (
            <div key={f.id} className="w-8 h-8 rounded-full glass-subtle flex items-center justify-center text-sm relative">
              {f.avatar}
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-400 border border-black" />
            </div>
          ))}
          <div className="w-8 h-8 rounded-full glass-subtle flex items-center justify-center text-sm">😎</div>
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto px-4 space-y-3 pb-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} avatar={msg.avatar} name={msg.name} message={msg.message} isUser={msg.isUser} />
        ))}
        {loading && (
          <div className="flex items-center gap-2 px-4">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-xs text-gray-500">typing...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 pb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Message..."
            className="flex-1 px-4 py-3 rounded-2xl glass-subtle text-white placeholder-gray-500 text-sm focus:outline-none"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="px-5 py-3 rounded-2xl bg-purple-500/20 border border-purple-500/30 text-purple-300 font-medium text-sm disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}
