import { Shield } from "lucide-react";

export function MigrationContext() {
  return (
    <section className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
            <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Why WojakDAO Exists</h2>
        </div>

        <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 leading-relaxed text-gray-600 shadow-sm sm:p-8 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          <p>
            WojakDAO gives WOJAK holders a provable on-chain voice for community
            decisions. No single person or group can claim to speak for the
            community without proof.
          </p>
          <p>
            Every proposal and every vote is stored permanently on Ethereum. This
            creates a verifiable, transparent record of what the community actually
            decided -- a permanent shield against anyone who tries to act without
            community consent.
          </p>
          <p>
            The DAO holds zero funds, issues no governance token, and has no admin
            keys. It is a pure voting system: connect your wallet, prove you hold
            WOJAK, and make your voice heard on-chain.
          </p>
          <p className="font-medium text-gray-900 dark:text-white">
            This is the community&apos;s voice. This is the shield.
          </p>
        </div>
      </div>
    </section>
  );
}
