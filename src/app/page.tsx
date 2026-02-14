"use client";

import { useState } from "react";
import { proposals, daoStats } from "@/lib/mockData";
import { useWojakData } from "@/hooks/useWojakData";
import { HeroBanner } from "@/components/dao/HeroBanner";
import { StatCards } from "@/components/dao/StatCards";
import { ProposalCard } from "@/components/dao/ProposalCard";
import { CreateProposalModal } from "@/components/dao/CreateProposalModal";
import { VoteModal } from "@/components/dao/VoteModal";
import { RulesSection } from "@/components/dao/RulesSection";

export default function DAOPage() {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [voteProposalId, setVoteProposalId] = useState<number | null>(null);
  const { holders, loading } = useWojakData();

  const activeProposals = proposals.filter((p) => p.status === "active");
  const pastProposals = proposals.filter((p) => p.status === "completed");
  const voteProposal = proposals.find((p) => p.id === voteProposalId) || null;

  // Use live holder count for eligible voters, fallback to mock
  const liveStats = {
    ...daoStats,
    eligibleVoters: !loading && holders > 0 ? holders : daoStats.eligibleVoters,
  };

  return (
    <div>
      <HeroBanner onCreateProposal={() => setCreateModalOpen(true)} />

      <StatCards stats={liveStats} />

      {/* Active Proposals */}
      <section className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
            Active Proposals
          </h2>
          <div className="space-y-6">
            {activeProposals.map((proposal) => (
              <ProposalCard
                key={proposal.id}
                proposal={proposal}
                onVote={(id) => setVoteProposalId(id)}
                showVoteMessages
              />
            ))}
            {activeProposals.length === 0 && (
              <p className="text-center text-gray-500 dark:text-zinc-500">
                No active proposals right now.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Past Proposals */}
      <section className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
            Past Proposals
          </h2>
          <div className="space-y-6">
            {pastProposals.map((proposal) => (
              <ProposalCard key={proposal.id} proposal={proposal} />
            ))}
            {pastProposals.length === 0 && (
              <p className="text-center text-gray-500 dark:text-zinc-500">
                No past proposals yet.
              </p>
            )}
          </div>
        </div>
      </section>

      <RulesSection />

      {/* Curved gradient action section */}
      <div
        className="relative bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-12 sm:px-6 sm:py-16"
        style={{ clipPath: "ellipse(80% 100% at 50% 100%)" }}
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to Shape the Future?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Your voice matters. Create a proposal or cast your vote to make your
            opinion count on-chain.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setCreateModalOpen(true)}
              className="rounded-lg bg-white px-6 py-3 font-semibold text-green-700 shadow-lg transition-colors hover:bg-gray-100"
            >
              Create Proposal
            </button>
            <a
              href="#rules"
              className="rounded-lg border-2 border-white/50 px-6 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Learn How It Works
            </a>
          </div>
        </div>
      </div>

      {/* Modals */}
      {createModalOpen && (
        <CreateProposalModal onClose={() => setCreateModalOpen(false)} />
      )}
      {voteProposal && (
        <VoteModal
          proposal={voteProposal}
          onClose={() => setVoteProposalId(null)}
        />
      )}
    </div>
  );
}
