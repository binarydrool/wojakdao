"use client";

import { useState } from "react";
import { X, ThumbsUp, ThumbsDown, Check, Wallet } from "lucide-react";
import { useAccount } from "wagmi";
import type { Proposal } from "@/lib/mockData";

interface VoteModalProps {
  proposal: Proposal;
  onClose: () => void;
}

export function VoteModal({ proposal, onClose }: VoteModalProps) {
  const { isConnected } = useAccount();
  const [selectedVote, setSelectedVote] = useState<"yes" | "no" | null>(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);

  // Interactive vote counts - start from proposal's current counts
  const [yesCount, setYesCount] = useState(proposal.yesVotes);
  const [noCount, setNoCount] = useState(proposal.noVotes);
  const [walletCount, setWalletCount] = useState(proposal.totalWallets);

  // Mock voting power for preview
  const votingPower = 1414;

  const totalVotes = yesCount + noCount;
  const yesPercent = totalVotes > 0 ? (yesCount / totalVotes) * 100 : 50;
  const noPercent = 100 - yesPercent;
  const quorum = 100;
  const participationPercent = Math.min((walletCount / quorum) * 100, 100);

  function handleVoteClick(vote: "yes" | "no") {
    // If already voted, undo previous vote first
    if (selectedVote === "yes") {
      setYesCount((c) => c - votingPower);
      setWalletCount((c) => c - 1);
    } else if (selectedVote === "no") {
      setNoCount((c) => c - votingPower);
      setWalletCount((c) => c - 1);
    }

    // If clicking the same vote again, deselect
    if (selectedVote === vote) {
      setSelectedVote(null);
      return;
    }

    // Apply new vote
    setSelectedVote(vote);
    if (vote === "yes") {
      setYesCount((c) => c + votingPower);
    } else {
      setNoCount((c) => c + votingPower);
    }
    setWalletCount((c) => c + 1);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedVote) return;
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  }

  const descriptionTooLong = proposal.description.length > 150;
  const displayDesc = descExpanded
    ? proposal.description
    : proposal.description.slice(0, 150);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-zinc-700">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Cast Your Vote</h2>
          <button
            onClick={onClose}
            className="text-gray-400 transition-colors hover:text-gray-700 dark:text-zinc-500 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-12">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-500/20">
              <Check className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">Vote Submitted</p>
            <p className="text-sm text-gray-500 dark:text-zinc-400">
              Your vote has been recorded successfully.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-6">
            {/* Proposal title */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {proposal.title}
            </h3>

            {/* Description - compact with expand */}
            <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-zinc-400">
              {displayDesc}
              {descriptionTooLong && !descExpanded && "..."}
            </p>
            {descriptionTooLong && (
              <button
                type="button"
                onClick={() => setDescExpanded(!descExpanded)}
                className="mt-1 text-xs font-medium text-green-600 hover:text-green-500 dark:text-green-400"
              >
                {descExpanded ? "Show less" : "Read more"}
              </button>
            )}

            {/* Vote tally bar — updates in real-time */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-green-600 dark:text-green-400">
                  Yes {yesPercent.toFixed(1)}%
                </span>
                <span className="text-purple-500 dark:text-purple-400">
                  No {noPercent.toFixed(1)}%
                </span>
              </div>
              <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-800">
                <div
                  className="rounded-l-full bg-green-500 transition-all duration-500"
                  style={{ width: `${yesPercent}%` }}
                />
                <div
                  className="rounded-r-full bg-purple-500 transition-all duration-500"
                  style={{ width: `${noPercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-xs text-gray-400 dark:text-zinc-500">
                <span>{yesCount.toLocaleString()} votes</span>
                <span>{noCount.toLocaleString()} votes</span>
              </div>
            </div>

            {/* Participation indicator */}
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-800">
                <div
                  className="h-full rounded-full bg-green-400 transition-all duration-500"
                  style={{ width: `${participationPercent}%` }}
                />
              </div>
              <span className="shrink-0 text-xs text-gray-400 dark:text-zinc-500">
                {walletCount} / {quorum} wallets
              </span>
            </div>

            {/* Voting power indicator */}
            <p className="mt-3 text-center text-xs text-gray-400 dark:text-zinc-500">
              Your voting power: <span className="font-semibold text-green-600 dark:text-green-400">{votingPower.toLocaleString()}</span>
            </p>

            {/* Vote buttons */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleVoteClick("yes")}
                className={`flex items-center justify-center gap-2 rounded-xl py-4 text-sm font-bold transition-all ${
                  selectedVote === "yes"
                    ? "bg-green-500 text-white shadow-lg"
                    : "bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/20"
                }`}
              >
                <ThumbsUp className="h-5 w-5" />
                Vote Yes
              </button>
              <button
                type="button"
                onClick={() => handleVoteClick("no")}
                className={`flex items-center justify-center gap-2 rounded-xl py-4 text-sm font-bold transition-all ${
                  selectedVote === "no"
                    ? "bg-purple-500 text-white shadow-lg"
                    : "bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-500/10 dark:text-purple-400 dark:hover:bg-purple-500/20"
                }`}
              >
                <ThumbsDown className="h-5 w-5" />
                Vote No
              </button>
            </div>

            {/* Message input */}
            {selectedVote && (
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Add a message to your vote (optional)"
                className="mt-4 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-600"
              />
            )}

            {/* Submit / Connect Wallet */}
            {selectedVote && (
              isConnected ? (
                <button
                  type="submit"
                  className="mt-4 w-full rounded-lg bg-green-500 py-3 font-semibold text-white transition-colors hover:bg-green-600"
                >
                  Submit Vote
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-gray-200 py-3 font-semibold text-gray-500 dark:bg-zinc-700 dark:text-zinc-400"
                >
                  <Wallet className="h-5 w-5" />
                  Connect Wallet to Confirm
                </button>
              )
            )}

            {/* Requirement note */}
            <p className="mt-4 text-center text-xs text-gray-400 dark:text-zinc-500">
              You must hold $100 worth of WOJAK to vote. Tokens stay in your wallet.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
