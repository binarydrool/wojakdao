"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send } from "lucide-react";
import Image from "next/image";
import { chatbotData, findAnswer } from "@/lib/chatbotData";

interface ChatMessage {
  id: string;
  sender: "user" | "wojak";
  text: string;
}

const INITIAL_SUGGESTIONS = [
  "What is WojakDAO?",
  "How do I vote?",
  "Do my tokens leave my wallet?",
  "What is square root voting?",
  "Where can I buy WOJAK?",
];

function getSuggestions(usedIds: Set<string>): string[] {
  const available = chatbotData.filter((qa) => !usedIds.has(qa.id));
  return available.slice(0, 4).map((qa) => qa.question);
}

export function WojakChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());
  const [showInitial, setShowInitial] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleQuestion(questionText: string) {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: questionText,
    };

    const match = findAnswer(questionText);
    let responseText: string;
    const newAnsweredIds = new Set(answeredIds);

    if (match) {
      responseText = match.answer;
      newAnsweredIds.add(match.id);
    } else {
      responseText =
        'I\'m not sure about that. Ask the community in our Telegram! https://t.me/wojakcoincommunity';
    }

    const wojakMsg: ChatMessage = {
      id: `wojak-${Date.now()}`,
      sender: "wojak",
      text: responseText,
    };

    setMessages((prev) => [...prev, userMsg, wojakMsg]);
    setAnsweredIds(newAnsweredIds);
    setShowInitial(false);
    setInput("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    handleQuestion(input.trim());
  }

  const suggestions = showInitial
    ? INITIAL_SUGGESTIONS
    : getSuggestions(answeredIds);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 flex h-[480px] w-80 flex-col rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-zinc-700 dark:bg-zinc-900 sm:w-96">
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 overflow-hidden rounded-full">
                <Image
                  src="/images/wojakChatBot.jpg"
                  alt="Wojak"
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-semibold text-white">Ask Wojak</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 transition-colors hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-3">
            {/* Welcome message */}
            <div className="mb-3 flex items-start gap-2">
              <div className="mt-0.5 h-7 w-7 flex-shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/images/wojakChatBot.jpg"
                  alt="Wojak"
                  width={28}
                  height={28}
                  className="h-full w-full object-cover"
                  style={{ transform: "scaleX(-1)" }}
                />
              </div>
              <div className="rounded-xl rounded-tl-sm bg-gray-100 px-3 py-2 text-sm text-gray-800 dark:bg-zinc-800 dark:text-zinc-200">
                Hey! I&apos;m Wojak. Ask me anything about WojakDAO.
              </div>
            </div>

            {/* Chat messages */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-3 flex ${
                  msg.sender === "user" ? "justify-end" : "items-start gap-2"
                }`}
              >
                {msg.sender === "wojak" && (
                  <div className="mt-0.5 h-7 w-7 flex-shrink-0 overflow-hidden rounded-full">
                    <Image
                      src="/images/wojakChatBot.jpg"
                      alt="Wojak"
                      width={28}
                      height={28}
                      className="h-full w-full object-cover"
                      style={{ transform: "scaleX(-1)" }}
                    />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-xl px-3 py-2 text-sm ${
                    msg.sender === "user"
                      ? "rounded-tr-sm bg-green-500 text-white"
                      : "rounded-tl-sm bg-gray-100 text-gray-800 dark:bg-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Suggested questions */}
            {suggestions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {suggestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleQuestion(q)}
                    className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs text-green-700 transition-colors hover:bg-green-100 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/20"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-gray-200 p-3 dark:border-zinc-700"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Wojak anything..."
              className="flex-1 rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            />
            <button
              type="submit"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500 text-white transition-colors hover:bg-green-600"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full shadow-lg transition-transform hover:scale-105"
      >
        {isOpen ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-green-500 to-emerald-500">
            <X className="h-6 w-6 text-white" />
          </div>
        ) : (
          <Image
            src="/images/wojakChatBot.jpg"
            alt="Chat with Wojak"
            width={56}
            height={56}
            className="h-full w-full object-cover"
          />
        )}
      </button>
    </div>
  );
}
