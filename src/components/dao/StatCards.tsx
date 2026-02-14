import { FileText, Users, Zap } from "lucide-react";
import type { DAOStats } from "@/lib/mockData";

interface StatCardsProps {
  stats: DAOStats;
}

export function StatCards({ stats }: StatCardsProps) {
  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
              <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
              Proposals
            </span>
          </div>
          <p className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
            {stats.totalProposals} Total Proposals
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-green-600 dark:text-green-400">
            Participate and propose now
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
              <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
              Eligible Voters
            </span>
          </div>
          <p className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
            {stats.eligibleVoters.toLocaleString()} Total Voters
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-green-600 dark:text-green-400">
            Hold $100 of WOJAK to vote
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
              <Zap className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
              Your Voting Power
            </span>
          </div>
          <p className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
            {stats.yourVotingPower.toLocaleString()}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-green-600 dark:text-green-400">
            Based on square root of balance
          </p>
        </div>
      </div>
    </section>
  );
}
