import { ExternalLink, Search, BarChart3, ArrowRightLeft } from "lucide-react";

const links = [
  {
    title: "X / Twitter",
    label: "@WojakToken",
    description: "Follow for updates",
    href: "https://x.com/WojakToken",
    icon: ExternalLink,
  },
  {
    title: "Etherscan",
    label: "WOJAK Contract",
    description: "View on-chain data",
    href: "https://etherscan.io/token/0x5026F006B85729a8b14553FAE6af249aD16c9aaB",
    icon: Search,
  },
  {
    title: "DexTools",
    label: "Live Chart",
    description: "Real-time price and trading",
    href: "https://www.dextools.io/app/ether/pair-explorer/0x5026F006B85729a8b14553FAE6af249aD16c9aaB",
    icon: BarChart3,
  },
  {
    title: "Buy WOJAK",
    label: "CowSwap",
    description: "Swap on CowSwap",
    href: "https://swap.cow.fi/#/1/swap/ETH/0x5026F006B85729a8b14553FAE6af249aD16c9aaB",
    icon: ArrowRightLeft,
  },
];

export function CommunityLinks() {
  return (
    <section className="px-4 py-8 pb-16 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Join the Community</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-green-400 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-green-600/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100 transition-colors group-hover:bg-green-200 dark:bg-green-500/20 dark:group-hover:bg-green-500/30">
                <link.icon className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-green-600 dark:text-white dark:group-hover:text-green-400">
                  {link.title}
                </p>
                <p className="text-sm font-medium text-green-600/70 dark:text-green-400/70">
                  {link.label}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-zinc-400">{link.description}</p>
              </div>
              <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-gray-300 transition-colors group-hover:text-green-500 dark:text-zinc-600 dark:group-hover:text-green-400" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
