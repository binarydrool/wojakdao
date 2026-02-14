"use client";

import { DollarSign, Users, Lock, Activity } from "lucide-react";

interface DashboardStatsProps {
  marketCap: number;
  holders: number;
  liquidity: number;
  totalTxs: number;
  loading: boolean;
  lastUpdated: number;
}

function formatDollar(n: number): string {
  if (n === 0) return "--";
  if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  if (n >= 1_000) return "$" + (n / 1_000).toFixed(0) + "K";
  return "$" + n.toFixed(0);
}

function formatCount(n: number): string {
  if (n === 0) return "--";
  return n.toLocaleString();
}

function timeAgo(ts: number): string {
  if (ts === 0) return "";
  const seconds = Math.floor((Date.now() - ts) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 120) return "1 min ago";
  return `${Math.floor(seconds / 60)} min ago`;
}

export function DashboardStats({ marketCap, holders, liquidity, totalTxs, loading, lastUpdated }: DashboardStatsProps) {
  const stats = [
    {
      label: "Market Cap",
      value: loading ? "--" : formatDollar(marketCap),
      subtitle: "Fully diluted valuation",
      icon: DollarSign,
    },
    {
      label: "Holders",
      value: loading ? "--" : (holders > 0 ? formatCount(holders) : "--"),
      subtitle: "Unique wallet addresses",
      icon: Users,
    },
    {
      label: "Liquidity",
      value: loading ? "--" : (liquidity > 0 ? formatDollar(liquidity) + " (Locked)" : "--"),
      subtitle: "LP locked until 2100",
      icon: Lock,
    },
    {
      label: "Total Transactions",
      value: loading ? "--" : (totalTxs > 0 ? formatCount(totalTxs) : "--"),
      subtitle: "On-chain transfers (all time)",
      icon: Activity,
    },
  ];

  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                <stat.icon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
                {stat.label}
              </span>
            </div>
            <p className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-green-600 dark:text-green-400">
              {stat.subtitle}
            </p>
          </div>
        ))}
      </div>
      {lastUpdated > 0 && !loading && (
        <p className="mx-auto mt-2 max-w-5xl text-right text-xs text-gray-300 dark:text-zinc-600">
          Updated {timeAgo(lastUpdated)}
        </p>
      )}
    </section>
  );
}
