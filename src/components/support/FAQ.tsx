"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is WojakDAO?",
    answer:
      "WojakDAO is a trustless voting system for WOJAK holders. It lets the community make decisions through on-chain proposals and votes. No treasury, no governance token, no admin keys.",
  },
  {
    question: "Do my tokens leave my wallet?",
    answer:
      "Never. The contract only reads your WOJAK balance to verify you qualify to propose or vote. Your tokens stay in your wallet at all times.",
  },
  {
    question: "How much WOJAK do I need?",
    answer:
      "$100 worth to vote, $300 worth to create a proposal. These thresholds are recommendations and will be finalized by community vote.",
  },
  {
    question: "What is square root voting?",
    answer:
      "Your voting power equals the square root of your WOJAK balance. This prevents whales from dominating votes while still giving larger holders more influence. For example, holding 1,000,000 tokens gives you ~1,000 votes, not 1,000,000.",
  },
  {
    question: "What happens if fewer than 100 wallets vote?",
    answer:
      "The proposal fails automatically. The 100-wallet quorum ensures decisions represent the community, not just a few wallets.",
  },
  {
    question: "Is this legally binding?",
    answer:
      "No. WojakDAO creates a verifiable on-chain record of community decisions. It has no legal weight on its own -- but it provides permanent proof of what the community voted for, which can be shared with exchanges, Etherscan, and regulators.",
  },
  {
    question: "Can anyone fork this?",
    answer:
      "Yes. The entire codebase will be open-source. Any meme coin community can fork WojakDAO and deploy their own governance system.",
  },
  {
    question: "Are these parameters final?",
    answer:
      "No. Everything -- voting thresholds, quorum size, voting power model, voting periods -- will be decided by community vote before the smart contract is deployed.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
            >
              <button
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-gray-50 dark:hover:bg-zinc-800/50"
              >
                <span className="font-semibold text-gray-900 dark:text-white">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200 dark:text-zinc-400 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="border-t border-gray-200 px-5 pb-5 pt-4 dark:border-zinc-700">
                  <p className="leading-relaxed text-gray-600 dark:text-zinc-300">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
