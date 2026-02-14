"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { fetchWojakData, type WojakData } from "@/lib/api";

interface UseWojakDataReturn extends WojakData {
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const REFRESH_INTERVAL = 60_000; // 60 seconds

export function useWojakData(): UseWojakDataReturn {
  const [data, setData] = useState<WojakData>({
    priceUsd: 0,
    priceEth: 0,
    change24h: 0,
    marketCap: 0,
    holders: 0,
    liquidity: 0,
    totalTxs: 0,
    volume24h: 0,
    lastUpdated: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const lastGoodData = useRef<WojakData | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const result = await fetchWojakData();

      // If all critical fields are zero, use last known good data
      const hasData = result.priceUsd > 0 || result.holders > 0;
      if (hasData) {
        lastGoodData.current = result;
        setData(result);
        setError(null);
      } else if (lastGoodData.current) {
        // Keep last good data but update the timestamp info
        setData(lastGoodData.current);
        setError("Using cached data");
      }
    } catch (err) {
      if (lastGoodData.current) {
        setData(lastGoodData.current);
      }
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchData]);

  return {
    ...data,
    loading,
    error,
    refetch: fetchData,
  };
}
