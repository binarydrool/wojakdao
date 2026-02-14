"use client";

import { useWojakData } from "@/hooks/useWojakData";
import { PriceDisplay } from "@/components/dashboard/PriceDisplay";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { PriceChart } from "@/components/dashboard/PriceChart";
import { ContractInfo } from "@/components/dashboard/ContractInfo";
import { QuickLinks } from "@/components/dashboard/QuickLinks";

export default function DashboardPage() {
  const { priceUsd, priceEth, change24h, marketCap, holders, liquidity, totalTxs, lastUpdated, loading } = useWojakData();

  return (
    <div>
      <PriceDisplay priceUsd={priceUsd} priceEth={priceEth} change24h={change24h} loading={loading} />
      <DashboardStats marketCap={marketCap} holders={holders} liquidity={liquidity} totalTxs={totalTxs} loading={loading} lastUpdated={lastUpdated} />
      <PriceChart change24h={change24h} loading={loading} />
      <ContractInfo />
      <QuickLinks />
    </div>
  );
}
