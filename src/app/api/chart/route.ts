import { NextRequest, NextResponse } from "next/server";

const POOL_ADDRESS = "0x0f23d49bc92ec52ff591d091b3e16c937034496e";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const days = parseInt(searchParams.get("days") || "30", 10);

  // Clamp days to valid range
  const validDays = Math.min(Math.max(days, 1), 365);

  try {
    const res = await fetch(
      `https://api.geckoterminal.com/api/v2/networks/eth/pools/${POOL_ADDRESS}/ohlcv/day?aggregate=1&limit=${validDays}`,
      { signal: AbortSignal.timeout(15000), next: { revalidate: 300 } }
    );

    if (!res.ok) {
      throw new Error(`GeckoTerminal OHLCV HTTP ${res.status}`);
    }

    const json = await res.json();
    const ohlcvList = json?.data?.attributes?.ohlcv_list;

    if (!ohlcvList || !Array.isArray(ohlcvList)) {
      throw new Error("No OHLCV data returned");
    }

    // ohlcv_list format: [[timestamp, open, high, low, close, volume], ...]
    // Timestamps are in seconds, sorted newest-first
    const chartData = ohlcvList
      .map((candle: number[]) => ({
        timestamp: candle[0] * 1000, // convert to ms
        price: candle[4], // close price
      }))
      .reverse(); // oldest first for chart display

    return NextResponse.json({ data: chartData });
  } catch (err) {
    console.error("Chart API error:", err);
    return NextResponse.json(
      { error: "Failed to fetch chart data", data: [] },
      { status: 500 }
    );
  }
}
