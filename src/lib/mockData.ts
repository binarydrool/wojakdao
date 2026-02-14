export type ProposalStatus = "active" | "completed";

export interface VoteMessage {
  voter: string;
  support: "yes" | "no";
  message: string;
  timestamp: string;
}

export interface Proposal {
  id: number;
  title: string;
  description: string;
  status: ProposalStatus;
  result?: "passed" | "failed";
  yesVotes: number;
  noVotes: number;
  totalWallets: number;
  startDate: string;
  endDate: string;
  proposer: string;
  voteMessages: VoteMessage[];
}

export interface DAOStats {
  totalProposals: number;
  eligibleVoters: number;
  yourVotingPower: number;
}

const now = Date.now();
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

export const daoStats: DAOStats = {
  totalProposals: 3,
  eligibleVoters: 14200,
  yourVotingPower: 1414,
};

export const proposals: Proposal[] = [
  {
    id: 1,
    title: "Petition Coinbase to List WOJAK",
    description:
      "Submit a formal community-backed petition to Coinbase requesting the listing of the WOJAK token (0x5026F006B85729a8b14553FAE6af249aD16c9aaB). This proposal creates an on-chain record of community consensus that can be presented alongside the listing application.",
    status: "active",
    yesVotes: 1842,
    noVotes: 312,
    totalWallets: 42,
    startDate: new Date(now - 2 * DAY).toISOString(),
    endDate: new Date(now + 3 * DAY).toISOString(),
    proposer: "0x1a2B3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9fC3",
    voteMessages: [
      {
        voter: "0x7a8B9c0D1e2F3a4B5c6D7e8F9a0B1c2D3e4F1dE4",
        support: "yes",
        message:
          "More exchange listings means more accessibility for the community",
        timestamp: new Date(now - 2 * HOUR).toISOString(),
      },
      {
        voter: "0xCc9D0e1F2a3B4c5D6e7F8a9B0c1D2e3F4a5B5fA6",
        support: "no",
        message:
          "We should focus on DEX liquidity before pursuing CEX listings",
        timestamp: new Date(now - 5 * HOUR).toISOString(),
      },
      {
        voter: "0xEe0F1a2B3c4D5e6F7a8B9c0D1e2F3a4B5c6D8bC7",
        support: "yes",
        message:
          "Coinbase listing would bring massive visibility to WOJAK",
        timestamp: new Date(now - 1 * DAY).toISOString(),
      },
      {
        voter: "0x9a0B1c2D3e4F5a6B7c8D9e0F1a2B3c4D5e6F7a8B",
        support: "yes",
        message:
          "On-chain proof of community support strengthens our application",
        timestamp: new Date(now - 1.5 * DAY).toISOString(),
      },
    ],
  },
  {
    id: 2,
    title: "Adopt New Wojak Community Logo",
    description:
      "Replace the current community logo with the new green Wojak design created by community artist @wojakdesigner. The new logo features the classic Wojak face with green accents matching the DAO branding. This vote determines the official community identity going forward.",
    status: "active",
    yesVotes: 2680,
    noVotes: 890,
    totalWallets: 68,
    startDate: new Date(now - 1 * DAY).toISOString(),
    endDate: new Date(now + 4 * DAY).toISOString(),
    proposer: "0x3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0B2eA1",
    voteMessages: [
      {
        voter: "0x2b3C4d5E6f7A8b9C0d1E2f3A4b5C6d7E8f9A6eD8",
        support: "yes",
        message: "The new design captures the Wojak spirit perfectly",
        timestamp: new Date(now - 1 * HOUR).toISOString(),
      },
      {
        voter: "0xDd4E5f6A7b8C9d0E1f2A3b4C5d6E7f8A9b0C9aF1",
        support: "yes",
        message: "Fresh branding is exactly what we need for growth",
        timestamp: new Date(now - 3 * HOUR).toISOString(),
      },
      {
        voter: "0x6f7A8b9C0d1E2f3A4b5C6d7E8f9A0b1C2d3E2cB3",
        support: "no",
        message:
          "The classic Wojak look is iconic and should not be changed",
        timestamp: new Date(now - 6 * HOUR).toISOString(),
      },
      {
        voter: "0x8a9B0c1D2e3F4a5B6c7D8e9F0a1B2c3D4e5F4dE5",
        support: "yes",
        message: "Green theme ties everything together nicely with the DAO",
        timestamp: new Date(now - 1 * DAY).toISOString(),
      },
      {
        voter: "0xBb0C1d2E3f4A5b6C7d8E9f0A1b2C3d4E5f6A1aB2",
        support: "yes",
        message: "Voted yes but we should keep elements of the original",
        timestamp: new Date(now - 1.2 * DAY).toISOString(),
      },
    ],
  },
  {
    id: 3,
    title: "Establish Official WOJAK Social Media Channels",
    description:
      "Create and verify official WOJAK community accounts across major social media platforms. This ensures the community has a unified, recognizable presence and prevents impersonation. Verified accounts will be linked from the WojakDAO website.",
    status: "completed",
    result: "passed",
    yesVotes: 5420,
    noVotes: 980,
    totalWallets: 156,
    startDate: new Date(now - 10 * DAY).toISOString(),
    endDate: new Date(now - 3 * DAY).toISOString(),
    proposer: "0x5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0B1c2D4bC2",
    voteMessages: [
      {
        voter: "0xAa1B2c3D4e5F6a7B8c9D0e1F2a3B4c5D6e7F7fC6",
        support: "yes",
        message: "Official channels will help unify the community voice",
        timestamp: new Date(now - 8 * DAY).toISOString(),
      },
      {
        voter: "0x4c5D6e7F8a9B0c1D2e3F4a5B6c7D8e9F0a1B0eA8",
        support: "yes",
        message:
          "We need verified accounts to prevent impersonation",
        timestamp: new Date(now - 7.5 * DAY).toISOString(),
      },
      {
        voter: "0xFf2E3a4B5c6D7e8F9a0B1c2D3e4F5a6B7c8D3bD9",
        support: "yes",
        message:
          "A strong social presence will help grow the community",
        timestamp: new Date(now - 7 * DAY).toISOString(),
      },
      {
        voter: "0x9a0B1c2D3e4F5a6B7c8D9e0F1a2B3c4D5e6F6cF2",
        support: "no",
        message: "Resources should go to exchange listings first",
        timestamp: new Date(now - 6.5 * DAY).toISOString(),
      },
      {
        voter: "0x1a2B3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F8eAA",
        support: "yes",
        message:
          "Voted yes but we need clear guidelines for content",
        timestamp: new Date(now - 6 * DAY).toISOString(),
      },
    ],
  },
];
