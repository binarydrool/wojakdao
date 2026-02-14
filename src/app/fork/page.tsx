"use client";

import { useState } from "react";
import { Copy, Check, Star, GitFork, Terminal, Settings, Rocket, Share2, Box } from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative mt-3 max-w-full overflow-hidden rounded-lg bg-gray-900 p-3 sm:p-4 dark:bg-black">
      <button
        onClick={handleCopy}
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-zinc-700 text-zinc-300 transition-colors hover:bg-zinc-600 hover:text-white"
        title="Copy"
      >
        {copied ? (
          <Check className="h-4 w-4 text-green-400" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
      <pre className="overflow-x-auto pr-12 text-xs text-green-400 sm:text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const steps = [
  {
    number: 1,
    title: "Clone the Repository",
    icon: GitFork,
    description:
      "Clone the WojakDAO repo to get the full frontend and smart contract boilerplate.",
    code: "git clone https://github.com/binarydrool/wojakdao.git",
  },
  {
    number: 2,
    title: "Install Dependencies",
    icon: Terminal,
    description:
      "Navigate into the project directory and install all required packages.",
    code: "cd wojakdao && npm install",
  },
  {
    number: 3,
    title: "Configure Your Token",
    icon: Settings,
    description:
      "Edit src/config/token.ts and replace the WOJAK contract address with your token's address. Update the branding: logo, colors, and name throughout the project.",
    code: `// src/config/token.ts
export const TOKEN = {
  name: "YourToken",
  address: "0xYOUR_TOKEN_CONTRACT_ADDRESS",
  chain: "ethereum", // or "base", "polygon", etc.
};`,
  },
  {
    number: 4,
    title: "Deploy the Smart Contract",
    icon: Box,
    description:
      "Update the voting contract with your token address. Deploy to Ethereum mainnet or any EVM-compatible chain using Hardhat.",
    code: `npx hardhat compile
npx hardhat run scripts/deploy.ts --network mainnet`,
  },
  {
    number: 5,
    title: "Deploy the Frontend",
    icon: Rocket,
    description:
      "Push your forked repo to GitHub, connect it to Vercel (or any hosting provider), and deploy. Your DAO frontend will be live in minutes.",
    code: `git add . && git commit -m "Configure my DAO"
git push origin main
# Connect to Vercel at vercel.com/new`,
  },
  {
    number: 6,
    title: "Share with Your Community",
    icon: Share2,
    description:
      "Your DAO is live. Share the link with your community. Start creating proposals and voting on-chain. No admin keys. No backend. Just community voice.",
    code: null,
  },
];

export default function ForkPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-gray-200 px-4 py-8 sm:px-6 sm:py-12 dark:border-zinc-800">
        <div className="mx-auto max-w-3xl text-center">
          <img
            src="/images/Wojak_black.png"
            alt="WojakDAO"
            className="mx-auto mb-6 drop-shadow-lg"
            style={{ height: "110px", width: "110px", animation: "subtlePulse 250ms ease-out" }}
          />
          <h1 className="text-3xl font-bold text-gray-900 sm:text-5xl dark:text-white">
            Fork WojakDAO<br />for Your Community
          </h1>
          <p className="mx-auto mt-4 text-base text-gray-600 sm:text-lg dark:text-zinc-400">
            Deploy your own on-chain governance in minutes.<br />No admin keys. No backend. Just community voice.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-3xl space-y-4 sm:space-y-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 dark:border-zinc-700 dark:bg-zinc-900"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-100 text-sm font-bold text-green-600 sm:h-10 sm:w-10 sm:text-lg dark:bg-green-500/20 dark:text-green-400">
                  {step.number}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <step.icon className="h-4 w-4 shrink-0 text-green-600 sm:h-5 sm:w-5 dark:text-green-400" />
                    <h3 className="text-base font-bold text-gray-900 sm:text-lg dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed dark:text-zinc-400">
                    {step.description}
                  </p>
                  {step.code && <CodeBlock code={step.code} />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-xl border border-gray-200 bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-center shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-white">Ready to Build?</h2>
            <p className="mx-auto mt-2 max-w-md text-white/80">
              The entire codebase is open source. Fork it, customize it, and give your community a voice.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://github.com/binarydrool/wojakdao"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-green-700 shadow-lg transition-colors hover:bg-gray-100"
              >
                <GitHubIcon className="h-5 w-5" />
                View on GitHub
              </a>
              <a
                href="https://github.com/binarydrool/wojakdao"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/50 px-6 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Star className="h-5 w-5" />
                Star on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
