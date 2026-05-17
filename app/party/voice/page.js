"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import PageBackground from "../../components/PageBackground";

const voiceFriends = [
  { id: "rocky", avatar: "🔥", name: "Rocky", role: "Hype Guy" },
  { id: "sanjay", avatar: "🧠", name: "Sanjay", role: "Analyst" },
  { id: "pappu", avatar: "😂", name: "Pappu", role: "Comic" },
];

export default function VoicePartyPage() {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const wsRef = useRef(null);
  const messagesEndRef = useRef(null);
  const responseBufferRef = useRef("");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const connectToVoice = async () => {
    setConnecting(true);
    setError("");

    try {
      const res = await fetch("/api/live");
      const data = await res.json();

      if (data.error) {
        setError(data.error);
        setConnecting(false);
        return;
      }

      const { wsUrl, model } = data;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        const setupMsg = {
          setup: {
            model,
            generationConfig: { responseModalities: ["TEXT"] },
            systemInstruction: {
              parts: [{
                text: `You are Rocky, a passionate Indian cricket fan in a voice call watching India vs Australia. Talk casually in Hindi-English mix. React to match events, crack jokes. Keep responses short (1-2 lines). Never break character.`
              }]
            },
            tools: [{ googleSearch: {} }],
          },
        };
        ws.send(JSON.stringify(setupMsg));
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.setupComplete) {
          setConnected(true);
          setConnecting(false);
          setTimeout(() => {
            sendToWs("Hey everyone! Match shuru ho gaya kya?");
          }, 500);
        }

        if (data.serverContent?.modelTurn?.parts) {
          for (const part of data.serverContent.modelTurn.parts) {
            if (part.text) {
              responseBufferRef.current += part.text;
            }
          }
        }

        if (data.serverContent?.turnComplete) {
          if (responseBufferRef.current.trim()) {
            setMessages((prev) => [
              ...prev,
              { id: Date.now(), avatar: "🔥", name: "Rocky", text: responseBufferRef.current.trim(), isUser: false },
            ]);
          }
          responseBufferRef.current = "";
        }
      };

      ws.onerror = () => {
        setError("Connection failed");
        setConnecting(false);
        setConnected(false);
      };

      ws.onclose = () => {
        setConnected(false);
        setConnecting(false);
      };
    } catch (err) {
      setError("Failed to connect");
      setConnecting(false);
    }
  };

  const sendToWs = (text) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        clientContent: {
          turns: [{ role: "user", parts: [{ text }] }],
          turnComplete: true,
        },
      }));
    }
  };

  const sendMessage = () => {
    if (!inputText.trim() || !connected) return;
    setMessages((prev) => [...prev, { id: Date.now(), avatar: "😎", name: "You", text: inputText, isUser: true }]);
    sendToWs(inputText);
    setInputText("");
  };

  const disconnect = () => {
    wsRef.current?.close();
    setConnected(false);
    setMessages([]);
  };

  return (
    <main className="min-h-screen flex flex-col max-w-md mx-auto relative">
      <PageBackground />

      <div className="glass-strong m-4 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Link href="/party" className="text-gray-400 hover:text-white">←</Link>
            <h1 className="text-lg font-bold text-white">Voice Room 🎙️</h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            IND 187/3
          </div>
        </div>

        <div className="flex justify-center gap-4 py-4">
          {voiceFriends.map((f) => (
            <div key={f.id} className="flex flex-col items-center">
              <div className={`w-14 h-14 rounded-full glass-strong flex items-center justify-center text-2xl relative ${connected ? "ring-2 ring-green-500/50" : ""}`}>
                {f.avatar}
                {connected && (
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-black flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  </span>
                )}
              </div>
              <span className="text-xs text-white mt-2">{f.name}</span>
              <span className="text-[10px] text-gray-500">{f.role}</span>
            </div>
          ))}
          <div className="flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full glass-strong flex items-center justify-center text-2xl ${connected ? "ring-2 ring-blue-500/50" : ""}`}>
              😎
            </div>
            <span className="text-xs text-white mt-2">You</span>
            <span className="text-[10px] text-green-400">Host</span>
          </div>
        </div>
      </div>

      {!connected && !connecting ? (
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <button
              onClick={connectToVoice}
              className="glass-strong p-8 hover:border-green-500/30 transition-all"
            >
              <div className="text-5xl mb-4">🎙️</div>
              <h2 className="text-white font-semibold mb-2">Join Voice Room</h2>
              <p className="text-gray-400 text-xs">Tap to connect</p>
            </button>
            {error && <p className="text-red-400 text-xs mt-4">{error}</p>}
          </div>
        </div>
      ) : connecting ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl animate-pulse mb-3">🎙️</div>
            <p className="text-gray-400 text-sm">Connecting...</p>
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto px-4 space-y-3 pb-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.isUser ? "flex-row-reverse" : ""}`}>
                <div className="w-8 h-8 rounded-full glass-subtle flex items-center justify-center text-sm shrink-0">
                  {msg.avatar}
                </div>
                <div className={`max-w-[75%] ${msg.isUser ? "text-right" : ""}`}>
                  <span className={`text-[10px] font-medium ${msg.isUser ? "text-blue-400" : "text-orange-400"}`}>
                    {msg.name}
                  </span>
                  <div className={`mt-1 px-3 py-2 rounded-2xl text-sm ${
                    msg.isUser ? "glass-strong text-blue-100 rounded-br-md" : "glass text-gray-200 rounded-bl-md"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Say something..."
                className="flex-1 px-4 py-3 rounded-2xl glass-subtle text-white placeholder-gray-500 text-sm focus:outline-none"
              />
              <button
                onClick={sendMessage}
                disabled={!inputText.trim()}
                className="px-4 py-3 rounded-2xl bg-green-500/20 border border-green-500/30 text-green-300 text-sm disabled:opacity-50"
              >
                🎤
              </button>
            </div>
            <button
              onClick={disconnect}
              className="w-full py-3 rounded-2xl bg-red-500/20 border border-red-500/30 text-red-400 text-sm font-medium"
            >
              Leave Room
            </button>
          </div>
        </>
      )}
    </main>
  );
}
