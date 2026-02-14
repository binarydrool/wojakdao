"use client";

import { useState } from "react";
import { ThumbsUp, ThumbsDown, ChevronDown, ChevronUp } from "lucide-react";
import type { VoteMessage } from "@/lib/mockData";

function formatRelativeTime(timestamp: string): string {
  const now = Date.now();
  const time = new Date(timestamp).getTime();
  const diff = now - time;

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return "just now";
}

interface VoteMessagesProps {
  messages: VoteMessage[];
}

export function VoteMessages({ messages }: VoteMessagesProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleMessages = expanded ? messages : messages.slice(0, 3);

  return (
    <div className="border-t border-gray-200 px-6 py-4 dark:border-zinc-700">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
        Vote Messages
      </p>
      <div className="space-y-3">
        {visibleMessages.map((msg, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="mt-0.5">
              {msg.support === "yes" ? (
                <ThumbsUp className="h-3.5 w-3.5 text-green-500 dark:text-green-400" />
              ) : (
                <ThumbsDown className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-gray-400 dark:text-zinc-500">
                  {msg.voter.slice(0, 6)}...{msg.voter.slice(-4)}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                    msg.support === "yes"
                      ? "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400"
                      : "bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400"
                  }`}
                >
                  {msg.support}
                </span>
                <span className="text-[10px] text-gray-400 dark:text-zinc-600">
                  {formatRelativeTime(msg.timestamp)}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-gray-600 dark:text-zinc-400">{msg.message}</p>
            </div>
          </div>
        ))}
      </div>

      {messages.length > 3 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-green-600 transition-colors hover:text-green-500 dark:text-green-400 dark:hover:text-green-300"
        >
          {expanded ? (
            <>
              Show less <ChevronUp className="h-3 w-3" />
            </>
          ) : (
            <>
              Show all votes ({messages.length}){" "}
              <ChevronDown className="h-3 w-3" />
            </>
          )}
        </button>
      )}
    </div>
  );
}
