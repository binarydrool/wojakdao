"use client";

import { Plus, ArrowDown } from "lucide-react";

interface HeroBannerProps {
  onCreateProposal: () => void;
}

export function HeroBanner({ onCreateProposal }: HeroBannerProps) {
  return (
    <section className="px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl text-center">
        <img
          src="/images/Wojak_white.png"
          alt="WojakDAO"
          className="mx-auto mb-6 drop-shadow-lg"
          style={{ height: "110px", width: "110px", animation: "subtlePulse 250ms ease-out" }}
        />

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
          WojakDAO
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-gray-600 dark:text-zinc-400">
          Hold WOJAK. Connect Wallet. Vote.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onCreateProposal}
            className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-green-600"
          >
            <Plus className="h-5 w-5" />
            Create Proposal
          </button>
          <a
            href="#rules"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-green-500/50 px-6 py-3 font-semibold text-green-600 transition-colors hover:border-green-500 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-500/10"
          >
            <ArrowDown className="h-5 w-5" />
            How It Works
          </a>
        </div>
      </div>
    </section>
  );
}
