export interface QAPair {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
}

export const chatbotData: QAPair[] = [
  {
    id: "what-is",
    question: "What is WojakDAO?",
    answer:
      "WojakDAO is a trustless voting system for WOJAK holders. Hold WOJAK, connect your wallet, and vote on community decisions. All votes are stored permanently on-chain.",
    keywords: ["what", "wojakdao", "dao", "about", "explain"],
  },
  {
    id: "how-vote",
    question: "How do I vote?",
    answer:
      "You need to hold $100 worth of WOJAK. Connect your wallet, find an active proposal, and cast your vote Yes or No. Your tokens never leave your wallet.",
    keywords: ["vote", "voting", "how", "cast"],
  },
  {
    id: "create-proposal",
    question: "How do I create a proposal?",
    answer:
      "You need to hold $300 worth of WOJAK. Click Create Proposal, fill in a title and description, and submit. The proposal text is stored on-chain and you pay the gas fee.",
    keywords: ["create", "proposal", "propose", "submit", "new"],
  },
  {
    id: "tokens-safe",
    question: "Do my tokens leave my wallet?",
    answer:
      "Never. The contract only reads your WOJAK balance to verify you qualify. Your tokens stay in your wallet at all times.",
    keywords: ["tokens", "leave", "wallet", "safe", "security", "risk", "lose"],
  },
  {
    id: "quorum",
    question: "What is the quorum?",
    answer:
      "A minimum of 100 unique wallets must vote for a proposal to be valid. If fewer than 100 wallets vote, the proposal fails.",
    keywords: ["quorum", "minimum", "wallets", "100", "valid"],
  },
  {
    id: "sqrt-voting",
    question: "What is square root voting?",
    answer:
      "Your voting power equals the square root of your WOJAK balance. This prevents whales from dominating while still giving larger holders more say.",
    keywords: ["square", "root", "sqrt", "voting", "power", "whale", "whales"],
  },
  {
    id: "legal",
    question: "Is this legally binding?",
    answer:
      "No. WojakDAO creates a permanent on-chain record of community decisions. It can be shared with exchanges and third parties as proof of community consensus.",
    keywords: ["legal", "binding", "law", "court", "official"],
  },
  {
    id: "fork",
    question: "Can other communities use this?",
    answer:
      "Yes. The entire codebase is open-source. Any token community can fork WojakDAO and deploy their own governance system.",
    keywords: ["fork", "other", "communities", "open", "source", "use", "copy"],
  },
  {
    id: "buy",
    question: "Where can I buy WOJAK?",
    answer:
      "You can buy WOJAK on CowSwap: swap.cow.fi",
    keywords: ["buy", "purchase", "get", "swap", "exchange", "where"],
  },
  {
    id: "gas",
    question: "How much does it cost to vote?",
    answer:
      "You pay a small Ethereum gas fee to cast your vote. The vote and any message you include are stored permanently on-chain. Gas costs vary with network activity.",
    keywords: ["cost", "gas", "fee", "price", "pay", "expensive", "eth"],
  },
  {
    id: "voting-period",
    question: "How long do proposals last?",
    answer:
      "The recommended voting period is 5 days. This gives enough time for the community to review and vote on each proposal.",
    keywords: ["long", "duration", "time", "period", "days", "last", "expire"],
  },
  {
    id: "on-chain",
    question: "Where is the data stored?",
    answer:
      "Everything is stored on the Ethereum blockchain. Proposals, votes, and vote messages are all on-chain. There is no backend server or database -- it is fully decentralized.",
    keywords: ["data", "stored", "blockchain", "chain", "decentralized", "server", "database"],
  },
  {
    id: "why-exists",
    question: "Why does WojakDAO exist?",
    answer:
      "WojakDAO was created to give WOJAK holders a verifiable on-chain voice. It provides a permanent record of community decisions that can be used as proof of consensus when dealing with exchanges or third parties.",
    keywords: ["why", "exist", "purpose", "reason", "created", "mission"],
  },
];

export function findAnswer(input: string): QAPair | null {
  const lower = input.toLowerCase().trim();

  // Direct question match
  const exact = chatbotData.find(
    (qa) => qa.question.toLowerCase() === lower
  );
  if (exact) return exact;

  // Keyword scoring
  let bestMatch: QAPair | null = null;
  let bestScore = 0;

  for (const qa of chatbotData) {
    let score = 0;
    for (const kw of qa.keywords) {
      if (lower.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = qa;
    }
  }

  return bestScore >= 1 ? bestMatch : null;
}
