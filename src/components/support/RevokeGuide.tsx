import { ShieldAlert, ExternalLink } from "lucide-react";

const steps = [
  "Go to etherscan.io/tokenapprovalchecker",
  "Connect your wallet",
  "Review all active approvals",
  "Revoke any approvals you don't recognize",
];

export function RevokeGuide() {
  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-600/20">
            <ShieldAlert className="h-5 w-5 text-purple-500 dark:text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Protect Your Wallet</h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-700 dark:bg-zinc-900">
          <p className="mb-6 leading-relaxed text-gray-600 dark:text-zinc-300">
            If you ever connected your wallet to an unknown site or approved a contract
            to spend your tokens, revoke those approvals immediately. Old approvals can
            be exploited to drain your wallet without your knowledge.
          </p>

          <div className="mb-8 space-y-3">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-600 dark:bg-green-500/20 dark:text-green-400">
                  {i + 1}
                </span>
                <p className="pt-1 text-gray-600 dark:text-zinc-300">{step}</p>
              </div>
            ))}
          </div>

          <a
            href="https://etherscan.io/tokenapprovalchecker"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-600"
          >
            Check Your Approvals
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
