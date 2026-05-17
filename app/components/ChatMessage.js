"use client";

export default function ChatMessage({ avatar, name, message, isUser = false }) {
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg shrink-0 ${
        isUser
          ? "bg-blue-500/20 border border-blue-500/30"
          : "glass-strong"
      }`}>
        {avatar}
      </div>
      <div className={`max-w-[78%] ${isUser ? "items-end" : ""}`}>
        <span className={`text-[10px] font-semibold mb-1 block uppercase tracking-wider ${
          isUser ? "text-right text-blue-400" : "text-purple-400"
        }`}>
          {name}
        </span>
        <div
          className={`px-4 py-3 text-sm leading-relaxed ${
            isUser
              ? "glass-strong border-blue-500/20 text-blue-100 rounded-2xl rounded-br-md"
              : "glass text-gray-200 rounded-2xl rounded-bl-md"
          }`}
        >
          {message}
        </div>
      </div>
    </div>
  );
}
