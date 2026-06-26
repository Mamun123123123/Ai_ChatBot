"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function sendMessage() {
    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage,
      }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: data.reply,
      },
    ]);

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-5">

      <div className="w-full max-w-5xl h-[90vh] rounded-3xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl flex flex-col">

        {/* Header */}

        <div className="h-16 border-b border-slate-700 flex items-center justify-between px-6">

          <div className="flex items-center gap-3">

            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center">

              <Sparkles size={20} />

            </div>

            <div>

              <h1 className="font-bold text-lg">
                Gemini AI Assistant
              </h1>

              <p className="text-xs text-slate-400">
                Powered by Gemini API
              </p>

            </div>

          </div>

          <div className="text-sm text-green-400">
            ● Online
          </div>

        </div>

     

        <div className="flex-1 overflow-y-auto p-8 space-y-6">

          {messages.length === 0 && (

            <div className="flex flex-col items-center justify-center h-full">

              <div className="bg-blue-600 h-24 w-24 rounded-full flex items-center justify-center">

                <Bot size={45} />

              </div>

              <h2 className="text-3xl font-bold mt-6">
                Welcome 👋
              </h2>

              <p className="text-slate-400 mt-2">
                Ask anything to Gemini AI
              </p>

            </div>

          )}

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`flex gap-4 ${
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              {msg.role === "assistant" && (

                <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center">

                  <Bot size={18} />

                </div>

              )}

              <div
                className={`max-w-[75%] rounded-2xl px-5 py-4 whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-blue-600 rounded-br-sm"
                    : "bg-slate-800 border border-slate-700 rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>

              {msg.role === "user" && (

                <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center">

                  <User size={18} />

                </div>

              )}

            </div>

          ))}

          {loading && (

            <div className="flex gap-4">

              <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center">

                <Bot size={18} />

              </div>

              <div className="bg-slate-800 border border-slate-700 px-5 py-4 rounded-2xl">

                <div className="flex gap-2">

                  <span className="animate-bounce">●</span>
                  <span className="animate-bounce delay-100">●</span>
                  <span className="animate-bounce delay-200">●</span>

                </div>

              </div>

            </div>

          )}

          <div ref={bottomRef}></div>

        </div>

    

        <div className="border-t border-slate-700 p-5">

          <div className="flex gap-3">

            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
              placeholder="Message Gemini..."
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500"
            />

            <button
              onClick={sendMessage}
              className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl transition"
            >

              <Send />

            </button>

          </div>

        </div>

      </div>

    </div>
  );
}