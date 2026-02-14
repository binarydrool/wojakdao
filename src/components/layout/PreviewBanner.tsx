"use client";

import { Construction, Send } from "lucide-react";

export function PreviewBanner() {
  return (
    <div className="flex items-center justify-center gap-2 bg-amber-500 px-3 py-1.5 text-xs font-medium text-black sm:px-4 sm:py-2 sm:text-sm">
      <Construction className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
      <span className="sm:hidden">LIVE PREVIEW -- Mock data. Share feedback!</span>
      <span className="hidden sm:inline">
        LIVE PREVIEW -- All data is mock. Parameters subject to community vote.
        Share your feedback!
      </span>
      <a
        href="https://t.me/wojakcoincommunity"
        target="_blank"
        rel="noopener noreferrer"
        className="ml-1 inline-flex items-center transition-opacity hover:opacity-70"
        aria-label="Telegram"
      >
        <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </a>
    </div>
  );
}
