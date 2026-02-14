"use client";

import { useState, useEffect } from "react";
import { Clock } from "lucide-react";
import type { Proposal } from "@/lib/mockData";
import { VoteMessages } from "./VoteMessages";

function useCountdown(endDate: string) {
  const [timeLeft, setTimeLeft] = useState("");
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    function calculate() {
      const end = new Date(endDate).getTime();
      const now = Date.now();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft("");
        setEnded(true);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    }

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [endDate]);

  return { timeLeft, ended };
}

interface ProposalCardProps {
  proposal: Proposal;
  onVote?: (id: number) => void;
  showVoteMessages?: boolean;
}

export function ProposalCard({
  proposal,
  onVote,
  showVoteMessages = false,
}: ProposalCardProps) {
  const {
    title,
    description,
    yesVotes,
    noVotes,
    totalWallets,
    status,
    result,
  } = proposal;

  const totalVotes = yesVotes + noVotes;
  const yesPercent = totalVotes > 0 ? (yesVotes / totalVotes) * 100 : 50;
  const quorum = 100;
  const participationPercent = Math.min((totalWallets / quorum) * 100, 100);
  const { timeLeft, ended } = useCountdown(proposal.endDate);

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {status === "completed" && result && (
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                    result === "passed"
                      ? "border-green-200 bg-green-100 text-green-600 dark:border-green-500/30 dark:bg-green-500/20 dark:text-green-400"
                      : "border-purple-200 bg-purple-100 text-purple-600 dark:border-purple-500/30 dark:bg-purple-500/20 dark:text-purple-400"
                  }`}
                >
                  {result === "passed" ? "PASSED" : "FAILED"}
                </span>
              )}
            </div>

            <h3 className="mt-3 text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-zinc-400">
              {description}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-2">
            <div
              className="h-20 w-20 rounded-full border-2 border-gray-200 dark:border-zinc-700"
              style={{
                background: `conic-gradient(#22c55e ${yesPercent}%, #a855f7 ${yesPercent}%)`,
              }}
            />
            <div className="flex gap-3 text-xs">
              <span className="text-green-600 dark:text-green-400">
                {yesVotes.toLocaleString()} Yes
              </span>
              <span className="text-purple-500 dark:text-purple-400">
                {noVotes.toLocaleString()} No
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs text-gray-400 dark:text-zinc-500">
            <span>Participation</span>
            <span>
              {totalWallets} / {quorum} wallets
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-green-500 transition-all"
              style={{ width: `${participationPercent}%` }}
            />
          </div>
          {totalWallets < quorum ? (
            <p className="mt-1 text-xs text-gray-400 dark:text-zinc-600">
              {quorum - totalWallets} more wallets needed for quorum
            </p>
          ) : (
            <p className="mt-1 text-xs text-green-600 dark:text-green-500">Quorum reached</p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-zinc-400">
            <Clock className="h-4 w-4" />
            {status === "active" && !ended ? (
              <span>{timeLeft} remaining</span>
            ) : (
              <span>Voting ended</span>
            )}
          </div>

          {status === "active" && onVote && (
            <button
              onClick={() => onVote(proposal.id)}
              className="rounded-lg bg-green-500 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-600"
            >
              Vote
            </button>
          )}
        </div>

        <p className="mt-3 text-xs text-gray-400 dark:text-zinc-600">
          Proposed by {proposal.proposer.slice(0, 6)}...
          {proposal.proposer.slice(-4)}
        </p>
      </div>

      {showVoteMessages && proposal.voteMessages.length > 0 && (
        <VoteMessages messages={proposal.voteMessages} />
      )}
    </div>
  );
}
