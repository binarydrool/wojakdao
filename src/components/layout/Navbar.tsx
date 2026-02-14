"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Wallet } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

function EthLogo() {
  return (
    <svg
      viewBox="0 0 256 417"
      fill="currentColor"
      className="h-5 w-5 text-green-500 md:h-6 md:w-6"
      aria-hidden="true"
    >
      <path d="M127.961 0l-2.795 9.5v275.668l2.795 2.79 127.962-75.638z" opacity="0.6" />
      <path d="M127.962 0L0 212.32l127.962 75.639V154.158z" />
      <path d="M127.961 312.187l-1.575 1.92V414.27l1.575 4.6L256 236.587z" opacity="0.6" />
      <path d="M127.962 418.87v-106.68L0 236.585z" />
      <path d="M127.961 287.958l127.96-75.637-127.96-58.162z" opacity="0.2" />
      <path d="M0 212.32l127.96 75.639v-133.8z" opacity="0.6" />
    </svg>
  );
}

function MobileWalletButton() {
  return (
    <ConnectButton.Custom>
      {({ account, openAccountModal, openConnectModal, mounted }) => {
        if (!mounted) return null;
        if (account) {
          return (
            <button
              onClick={openAccountModal}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500 text-white shadow-sm transition-colors hover:bg-green-600"
              aria-label="Wallet"
            >
              <Wallet className="h-4 w-4" />
            </button>
          );
        }
        return (
          <button
            onClick={openConnectModal}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500 text-white shadow-sm transition-colors hover:bg-green-600"
            aria-label="Connect Wallet"
          >
            <Wallet className="h-4 w-4" />
          </button>
        );
      }}
    </ConnectButton.Custom>
  );
}

const navLinks = [
  { href: "/", label: "DAO" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/support", label: "Support" },
  { href: "/fork", label: "Fork WojakDAO" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200/50 bg-white/80 px-3 py-3 backdrop-blur-lg md:px-8 md:py-4 dark:border-zinc-800/50 dark:bg-zinc-900/80">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-1.5 text-base font-bold text-gray-900 md:gap-2.5 md:text-xl dark:text-white">
        <EthLogo />
        WojakDAO
      </Link>

      {/* Nav links */}
      <div className="flex items-center gap-4 md:gap-10">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs transition-colors md:text-sm ${
                isActive
                  ? "font-semibold text-green-500"
                  : "font-normal text-gray-600 hover:text-green-500 dark:text-zinc-400 dark:hover:text-green-500"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        <ThemeToggle />
        <div className="hidden md:block">
          <ConnectButton />
        </div>
        <div className="md:hidden">
          <MobileWalletButton />
        </div>
      </div>
    </nav>
  );
}
