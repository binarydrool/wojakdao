"use client";

import { useState, useEffect } from "react";


interface PriceDisplayProps {
  priceUsd: number;
  priceEth: number;
  change24h: number;
  loading: boolean;
}

function EthDiamond() {
  return (
    <svg
      viewBox="0 0 256 417"
      className="inline-block h-5 w-3 text-black sm:h-8 sm:w-5 dark:text-white"
      fill="currentColor"
      aria-hidden="true"
    >
      <polygon points="127.9,0 125.1,9.5 125.1,285.1 127.9,287.8 255.8,212.4" />
      <polygon points="127.9,0 0,212.4 127.9,287.8 127.9,154.2" />
      <polygon points="127.9,312.2 126.3,314.1 126.3,412.7 127.9,416.9 255.9,236.8" />
      <polygon points="127.9,416.9 127.9,312.2 0,236.8" />
      <polygon points="127.9,287.8 255.8,212.4 127.9,154.2" />
      <polygon points="0,212.4 127.9,287.8 127.9,154.2" />
    </svg>
  );
}

function formatPrice(price: number, currency: "usd" | "eth"): string {
  if (price === 0) return currency === "usd" ? "$0.00" : "0.00 ETH";
  if (currency === "usd") {
    if (price < 0.0001) {
      return "$" + price.toFixed(10).replace(/0+$/, "");
    }
    if (price < 1) {
      return "$" + price.toFixed(6);
    }
    return "$" + price.toFixed(2);
  }
  // ETH
  if (price < 0.0001) {
    return price.toFixed(12).replace(/0+$/, "") + " ETH";
  }
  if (price < 1) {
    return price.toFixed(8) + " ETH";
  }
  return price.toFixed(4) + " ETH";
}

export function PriceDisplay({ priceUsd, priceEth, change24h, loading }: PriceDisplayProps) {
  const [showEth, setShowEth] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowEth((prev) => !prev);
    }, 9000);
    return () => clearInterval(interval);
  }, []);

  const displayPrice = showEth
    ? formatPrice(priceEth, "eth")
    : formatPrice(priceUsd, "usd");
  const label = "WOJAK PRICE";

  return (
    <section className="border-b border-gray-200 px-4 py-8 sm:px-6 sm:py-12 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
          {label}
        </p>
        <div className="relative mt-3 h-[48px] overflow-hidden sm:h-[72px] md:h-[80px]">
          <p
            key={showEth ? "eth" : "usd"}
            className="animate-price-in flex items-center justify-center gap-1 text-2xl font-bold text-gray-900 sm:gap-2 sm:text-5xl md:text-6xl dark:text-white"
          >
            {loading ? (
              <span className="inline-block h-12 w-64 animate-pulse rounded-lg bg-gray-200 dark:bg-zinc-800" />
            ) : (
              <>
                {showEth && <EthDiamond />}
                {displayPrice}
              </>
            )}
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes priceIn {
          0% {
            opacity: 0;
            transform: translateY(16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-price-in {
          animation: priceIn 0.4s ease-out;
        }
      `}</style>
    </section>
  );
}
