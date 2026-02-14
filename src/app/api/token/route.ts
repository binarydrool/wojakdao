import { NextResponse } from "next/server";

const WOJAK_CONTRACT = "0x5026F006B85729a8b14553FAE6af249aD16c9aaB";

// --- GeckoTerminal ---
async function fetchGeckoTerminal() {
  try {
    const res = await fetch(
      `https://api.geckoterminal.com/api/v2/networks/eth/tokens/${WOJAK_CONTRACT}`,
      { signal: AbortSignal.timeout(10000), next: { revalidate: 30 } }
    );
    if (!res.ok) throw new Error(`GeckoTerminal HTTP ${res.status}`);
    const data = await res.json();
    const attrs = data?.data?.attributes;
    if (!attrs) throw new Error("No GeckoTerminal attributes");
    return {
      priceUsd: parseFloat(attrs.price_in_usd || "0") || 0,
      marketCap: parseFloat(attrs.fdv_in_usd || attrs.market_cap_in_usd || "0") || 0,
      volume24h: parseFloat(attrs.volume_in_usd || "0") || 0,
    };
  } catch (err) {
    console.error("GeckoTerminal fetch failed:", err);
    return { priceUsd: 0, marketCap: 0, volume24h: 0 };
  }
}

// --- CoinGecko ---
async function fetchCoinGecko() {
  try {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/token_price/ethereum?contract_addresses=${WOJAK_CONTRACT}&vs_currencies=usd,eth&include_24hr_change=true&include_market_cap=true`,
      { signal: AbortSignal.timeout(10000), next: { revalidate: 30 } }
    );
    if (!res.ok) throw new Error(`CoinGecko HTTP ${res.status}`);
    const data = await res.json();
    const tokenData = data[WOJAK_CONTRACT.toLowerCase()] || data[WOJAK_CONTRACT];
    if (!tokenData) throw new Error("No CoinGecko data for token");
    return {
      priceUsd: tokenData.usd || 0,
      priceEth: tokenData.eth || 0,
      change24h: tokenData.usd_24h_change || 0,
      marketCap: tokenData.usd_market_cap || 0,
    };
  } catch (err) {
    console.error("CoinGecko fetch failed:", err);
    return { priceUsd: 0, priceEth: 0, change24h: 0, marketCap: 0 };
  }
}

// --- Ethplorer ---
async function fetchEthplorer() {
  try {
    const res = await fetch(
      `https://api.ethplorer.io/getTokenInfo/${WOJAK_CONTRACT}?apiKey=freekey`,
      { signal: AbortSignal.timeout(10000), next: { revalidate: 60 } }
    );
    if (!res.ok) throw new Error(`Ethplorer HTTP ${res.status}`);
    const data = await res.json();
    return {
      holders: data.holdersCount || 0,
      totalTxs: data.transfersCount || 0,
    };
  } catch (err) {
    console.error("Ethplorer fetch failed:", err);
    return { holders: 0, totalTxs: 0 };
  }
}

// --- DexScreener ---
async function fetchDexScreener() {
  try {
    const res = await fetch(
      `https://api.dexscreener.com/latest/dex/tokens/${WOJAK_CONTRACT}`,
      { signal: AbortSignal.timeout(10000), next: { revalidate: 30 } }
    );
    if (!res.ok) throw new Error(`DexScreener HTTP ${res.status}`);
    const data = await res.json();
    if (!data.pairs || data.pairs.length === 0) {
      throw new Error("No pairs found on DexScreener");
    }
    const pair = data.pairs.reduce(
      (best: { liquidity?: { usd: number } }, p: { liquidity?: { usd: number } }) =>
        (p.liquidity?.usd || 0) > (best.liquidity?.usd || 0) ? p : best
    );
    return {
      priceUsd: parseFloat(pair.priceUsd) || 0,
      priceEth: parseFloat(pair.priceNative) || 0,
      change24h: pair.priceChange?.h24 || 0,
      marketCap: pair.fdv || 0,
      liquidity: pair.liquidity?.usd || 0,
      volume24h: pair.volume?.h24 || 0,
    };
  } catch (err) {
    console.error("DexScreener fetch failed:", err);
    return { priceUsd: 0, priceEth: 0, change24h: 0, marketCap: 0, liquidity: 0, volume24h: 0 };
  }
}

export async function GET() {
  const [geckoTerminal, coinGecko, ethplorer, dexScreener] = await Promise.all([
    fetchGeckoTerminal(),
    fetchCoinGecko(),
    fetchEthplorer(),
    fetchDexScreener(),
  ]);

  const priceUsd = coinGecko.priceUsd || geckoTerminal.priceUsd || dexScreener.priceUsd;
  const priceEth = coinGecko.priceEth || dexScreener.priceEth;
  const change24h = coinGecko.change24h || dexScreener.change24h;
  const marketCap = coinGecko.marketCap || geckoTerminal.marketCap || dexScreener.marketCap;
  const liquidity = dexScreener.liquidity;
  const volume24h = geckoTerminal.volume24h || dexScreener.volume24h;
  const holders = ethplorer.holders;
  const totalTxs = ethplorer.totalTxs;

  return NextResponse.json({
    priceUsd,
    priceEth,
    change24h,
    marketCap,
    holders,
    liquidity,
    totalTxs,
    volume24h,
    lastUpdated: Date.now(),
  });
}
