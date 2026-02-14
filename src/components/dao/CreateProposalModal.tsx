"use client";

import { useState } from "react";
import { X, Info, Check, Wallet } from "lucide-react";
import { useAccount } from "wagmi";

interface CreateProposalModalProps {
  onClose: () => void;
}

export function CreateProposalModal({ onClose }: CreateProposalModalProps) {
  const { isConnected } = useAccount();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-zinc-700">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Create Proposal</h2>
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
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              Proposal Created
            </p>
            <p className="text-sm text-gray-500 dark:text-zinc-400">
              Your proposal has been submitted successfully.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-5">
            <label className="block">
              <span className="text-sm font-medium text-gray-600 dark:text-zinc-400">Title</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter proposal title"
                required
                className="mt-1.5 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-600"
              />
            </label>

            <label className="mt-4 block">
              <span className="text-sm font-medium text-gray-600 dark:text-zinc-400">
                Description
              </span>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your proposal in detail"
                required
                rows={4}
                className="mt-1.5 block w-full resize-none rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-600"
              />
            </label>

            <div className="mt-5 flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-800/50">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <p className="text-xs leading-relaxed text-gray-500 dark:text-zinc-400">
                You must hold $300 worth of WOJAK to create a proposal. Your
                tokens stay in your wallet -- this is a balance check only.
              </p>
            </div>

            {isConnected ? (
              <button
                type="submit"
                className="mt-5 w-full rounded-lg bg-green-500 py-3 font-semibold text-white transition-colors hover:bg-green-600"
              >
                Submit Proposal
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-gray-200 py-3 font-semibold text-gray-500 dark:bg-zinc-700 dark:text-zinc-400"
              >
                <Wallet className="h-4 w-4" />
                Connect Wallet to Submit
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
