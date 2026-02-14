"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Lock,
  Ban,
  FileCheck,
  Calendar,
  Award,
  Copy,
  Check,
} from "lucide-react";

const CONTRACT_ADDRESS = "0x5026F006B85729a8b14553FAE6af249aD16c9aaB";

const contractDetails = [
  {
    label: "Contract",
    value: "RENOUNCED",
    icon: ShieldCheck,
  },
  {
    label: "LP Lock",
    value: "Locked until 2100 (~75 years)",
    icon: Lock,
  },
  {
    label: "Tax",
    value: "0% Buy/Sell Tax",
    icon: Ban,
  },
  {
    label: "Code",
    value: "Clean OpenZeppelin ERC-20",
    icon: FileCheck,
  },
  {
    label: "Pool",
    value: "Created April 17, 2023",
    icon: Calendar,
  },
  {
    label: "DEX Score",
    value: "99/100",
    icon: Award,
  },
];

export function ContractInfo() {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Contract Details</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contractDetails.map((detail) => (
            <div
              key={detail.label}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                <detail.icon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
                  {detail.label}
                </p>
                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                  {detail.value}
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
