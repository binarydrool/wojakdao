import {
  Wallet,
  MousePointer,
  Eye,
  Vote,
  MessageSquare,
  CheckCircle,
  Lock,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Step {
  icon: LucideIcon;
  text: string;
}

const steps: Step[] = [
  {
    icon: Wallet,
    text: "Hold at least $100 worth of WOJAK in your wallet",
  },
  {
    icon: MousePointer,
    text: "Go to the DAO page and connect your wallet",
  },
  {
    icon: Eye,
    text: "Browse active proposals",
  },
  {
    icon: Vote,
    text: 'Click "Vote" on a proposal you care about',
  },
  {
    icon: MessageSquare,
    text: "Choose Yes or No, optionally add a message",
  },
  {
    icon: CheckCircle,
    text: "Confirm the transaction -- your vote and message are stored permanently on-chain",
  },
  {
    icon: Lock,
    text: "Your tokens never leave your wallet",
  },
];

export function HowToVote() {
  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">How to Vote</h2>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-700 dark:bg-zinc-900">
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                  <step.icon className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="flex items-start gap-3 pt-2">
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">
                    {i + 1}.
                  </span>
                  <p className="text-gray-600 dark:text-zinc-300">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            <div className="rounded-lg border border-gray-200 bg-gray-50 px-5 py-4 dark:border-zinc-700 dark:bg-zinc-800/50">
              <p className="text-sm text-gray-600 dark:text-zinc-300">
                <span className="font-semibold text-gray-900 dark:text-white">To create a proposal,</span>{" "}
                you need $300 worth of WOJAK. Same process -- your tokens stay in your
                wallet.
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50 px-5 py-4 dark:border-zinc-700 dark:bg-zinc-800/50">
              <p className="text-sm text-gray-500 dark:text-zinc-400">
                All values are subject to community vote before the final smart contract
                is deployed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
