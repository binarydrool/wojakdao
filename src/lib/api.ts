export interface WojakData {
  priceUsd: number;
  priceEth: number;
  change24h: number;
  marketCap: number;
  holders: number;
  liquidity: number;
  totalTxs: number;
  volume24h: number;
  lastUpdated: number;
}

export interface ChartPoint {
  timestamp: number;
  price: number;
}

// Fetch combined token data via our server-side API route (no CORS issues)
export async function fetchWojakData(): Promise<WojakData> {
  const res = await fetch("/api/token", { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`Token API HTTP ${res.status}`);
  return res.json();
}

// Fetch OHLCV chart data via our server-side API route
export async function fetchChartData(days: number): Promise<ChartPoint[]> {
  const res = await fetch(`/api/chart?days=${days}`, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`Chart API HTTP ${res.status}`);
  const json = await res.json();
  return json.data || [];
}
