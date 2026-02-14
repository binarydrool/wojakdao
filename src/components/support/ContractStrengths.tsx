"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Lock,
  Ban,
  FileCheck,
  Users,
  Activity,
  Droplets,
  Award,
  Copy,
  Check,
} from "lucide-react";
import { useWojakData } from "@/hooks/useWojakData";

const CONTRACT_ADDRESS = "0x5026F006B85729a8b14553FAE6af249aD16c9aaB";

function formatNumber(n: number): string {
  if (n === 0) return "--";
  if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  if (n >= 1_000) return "$" + (n / 1_000).toFixed(0) + "K";
  return "$" + n.toFixed(0);
}

export function ContractStrengths() {
  const [copied, setCopied] = useState(false);
  const { holders, liquidity, totalTxs, loading } = useWojakData();

  function handleCopy() {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const strengths = [
    {
      label: "Contract",
      value: "RENOUNCED",
      description: "No admin functions, no owner",
      icon: ShieldCheck,
    },
    {
      label: "LP Lock",
      value: "Locked until 2100",
      description: "~75 years remaining",
      icon: Lock,
    },
    {
      label: "Tax",
      value: "0% Buy/Sell",
      description: "Zero tax on all transactions",
      icon: Ban,
    },
    {
      label: "Code",
      value: "Clean ERC-20",
      description: "OpenZeppelin standard",
      icon: FileCheck,
    },
    {
      label: "Holders",
      value: loading ? "--" : (holders > 0 ? holders.toLocaleString() + "+" : "19,000+"),
      description: "Active community",
      icon: Users,
    },
    {
      label: "Transactions",
      value: loading ? "--" : (totalTxs > 0 ? totalTxs.toLocaleString() + "+" : "--"),
      description: "On-chain transfers (all time)",
      icon: Activity,
    },
    {
      label: "Liquidity",
      value: loading ? "--" : (liquidity > 0 ? formatNumber(liquidity) + " Pooled" : "--"),
      description: "100% locked",
      icon: Droplets,
    },
    {
      label: "DEX Score",
      value: "99/100",
      description: "Near-perfect rating",
      icon: Award,
    },
  ];

  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          The WOJAK Contract Speaks for Itself
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                <item.icon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
                  {item.label}
                </p>
                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                  {item.value}
                </p>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
            Contract Address
          </p>
          <div className="flex items-center gap-3">
            <code className="flex-1 truncate rounded-lg bg-gray-100 px-4 py-2.5 font-mono text-sm text-green-600 dark:bg-zinc-800 dark:text-green-400">
              {CONTRACT_ADDRESS}
            </code>
            <button
              onClick={handleCopy}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 transition-colors hover:border-gray-400 hover:bg-gray-50 dark:border-zinc-700 dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
              title="Copy address"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-500 dark:text-green-400" />
              ) : (
                <Copy className="h-4 w-4 text-gray-400 dark:text-zinc-400" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
