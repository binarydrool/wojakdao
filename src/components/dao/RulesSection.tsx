import {
  FileText,
  DollarSign,
  BarChart3,
  Users,
  Scale,
  Settings,
} from "lucide-react";
const votingPowerExamples = [
  { balance: "10,000", power: "100" },
  { balance: "100,000", power: "316" },
  { balance: "1,000,000", power: "1,000" },
  { balance: "10,000,000", power: "3,162" },
  { balance: "100,000,000", power: "10,000" },
  { balance: "1,000,000,000", power: "31,623" },
];

export function RulesSection() {
  return (
    <section id="rules" className="border-t border-gray-200 px-4 py-10 sm:px-6 sm:py-16 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white">
          How It Works
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-500 dark:text-zinc-400">
          WojakDAO is a trustless, on-chain voting system. No tokens leave your
          wallet. Every vote is permanent and verifiable.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Create a Proposal
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-zinc-400">
              Hold <span className="font-semibold text-gray-900 dark:text-white">$300</span> worth
              of WOJAK in your connected wallet. Your tokens stay in your wallet
              -- this is a balance check only. The proposal text is stored
              permanently on-chain. You pay gas to submit.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                <DollarSign className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Cast a Vote
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-zinc-400">
              Hold <span className="font-semibold text-gray-900 dark:text-white">$100</span> worth
              of WOJAK in your connected wallet. Your tokens stay in your wallet.
              Each vote includes an optional on-chain message. You pay gas to
              vote.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                <BarChart3 className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Square Root Voting Power
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-zinc-400">
              Your voting power equals the square root of your WOJAK balance.
              This prevents whales from dominating votes while still rewarding
              larger holders.
            </p>
            <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 dark:border-zinc-700">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 dark:border-zinc-700 dark:bg-zinc-800/50">
                    <th className="px-3 py-2 text-left font-medium text-gray-500 dark:text-zinc-400">
                      WOJAK Balance
                    </th>
                    <th className="px-3 py-2 text-right font-medium text-gray-500 dark:text-zinc-400">
                      Voting Power
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {votingPowerExamples.map((row) => (
                    <tr
                      key={row.balance}
                      className="border-b border-gray-100 last:border-0 dark:border-zinc-800/50"
                    >
                      <td className="px-3 py-2 font-mono text-gray-700 dark:text-zinc-300">
                        {row.balance}
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-green-600 dark:text-green-400">
                        {row.power}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                100 Wallet Quorum
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-zinc-400">
              A minimum of{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                100 unique wallets
              </span>{" "}
              must vote for any proposal to be valid. If fewer than 100 wallets
              vote, the proposal fails regardless of the vote split. Non-voters
              are not counted.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 sm:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                <Scale className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Proposal Lifecycle
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-zinc-400">
              Submit a proposal (title + description, stored on-chain). The community
              votes during the voting period (recommended 5 days). If 100+ wallets vote,
              the majority wins. Under 100 wallets? The proposal fails automatically.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-amber-300 bg-amber-50 p-6 dark:border-amber-500/30 dark:bg-amber-500/5">
          <div className="flex items-start gap-3">
            <Settings className="mt-0.5 h-5 w-5 shrink-0 text-amber-500 dark:text-amber-400" />
            <div>
              <h3 className="font-semibold text-amber-700 dark:text-amber-400">
                All Values Subject to Community Vote
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                The thresholds, voting model, quorum, voting period, and
                supermajority percentage shown above are recommendations only.
                These parameters will be finalized by community vote before the
                smart contract is deployed. Nothing is set in stone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
