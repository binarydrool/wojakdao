import Link from "next/link";
import { Vote, LifeBuoy, ArrowRight } from "lucide-react";

const links = [
  {
    title: "DAO Governance",
    description: "Create proposals and vote on community decisions",
    href: "/",
    icon: Vote,
  },
  {
    title: "Support & Resources",
    description: "Guides, FAQ, and community links",
    href: "/support",
    icon: LifeBuoy,
  },
];

export function QuickLinks() {
  return (
    <section className="px-4 py-8 pb-16 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Quick Links</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-green-400 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-green-600/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100 transition-colors group-hover:bg-green-200 dark:bg-green-500/20 dark:group-hover:bg-green-500/30">
                <link.icon className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-green-600 dark:text-white dark:group-hover:text-green-400">
                  {link.title}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-zinc-400">
                  {link.description}
                </p>
              </div>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-gray-300 transition-colors group-hover:text-green-500 dark:text-zinc-600 dark:group-hover:text-green-400" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
