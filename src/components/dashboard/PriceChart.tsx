"use client";

import { useState, useCallback, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { fetchChartData, type ChartPoint } from "@/lib/api";

type TimeRange = "7D" | "30D" | "90D" | "1Y";

const RANGE_DAYS: Record<TimeRange, number> = {
  "7D": 7,
  "30D": 30,
  "90D": 90,
  "1Y": 365,
};

interface PriceChartProps {
  change24h: number;
  loading: boolean;
}

export function PriceChart({ change24h, loading }: PriceChartProps) {
  const [range, setRange] = useState<TimeRange>("30D");
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [chartLoading, setChartLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setChartLoading(true);
    fetchChartData(RANGE_DAYS[range])
      .then((data) => {
        if (!cancelled) {
          setChartData(data);
          setChartLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setChartLoading(false);
      });
    return () => { cancelled = true; };
  }, [range]);

  const prices = chartData.map((d) => d.price);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 1;
  const priceRange = maxPrice - minPrice || 0.0000001;

  const isPositive = change24h >= 0;

  const svgWidth = 800;
  const svgHeight = 300;
  const padding = { top: 20, right: 60, bottom: 40, left: 10 };
  const chartWidth = svgWidth - padding.left - padding.right;
  const chartHeight = svgHeight - padding.top - padding.bottom;

  const getX = useCallback(
    (i: number) => padding.left + (chartData.length > 1 ? (i / (chartData.length - 1)) * chartWidth : 0),
    [chartData.length, chartWidth, padding.left]
  );
  const getY = useCallback(
    (price: number) =>
      padding.top + chartHeight - ((price - minPrice) / priceRange) * chartHeight,
    [chartHeight, minPrice, padding.top, priceRange]
  );

  const pathD = chartData
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(d.price)}`)
    .join(" ");

  const areaD = chartData.length > 0
    ? `${pathD} L ${getX(chartData.length - 1)} ${padding.top + chartHeight} L ${padding.left} ${padding.top + chartHeight} Z`
    : "";

  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const price = minPrice + (priceRange * i) / 4;
    return { price, y: getY(price) };
  });

  const xLabelInterval = Math.max(1, Math.floor(chartData.length / 6));

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  };

  const hoverData = hoverIndex !== null && chartData[hoverIndex] ? chartData[hoverIndex] : null;

  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-white">Price Chart</h2>
            <div className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold sm:gap-1.5 sm:px-3 sm:py-1 sm:text-sm ${
              isPositive
                ? "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400"
                : "bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400"
            }`}>
              {isPositive ? (
                <TrendingUp className="h-3.5 w-3.5" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5" />
              )}
              {loading ? "--" : `${isPositive ? "+" : ""}${change24h.toFixed(1)}%`} (24h)
            </div>
          </div>
          <div className="flex gap-1">
            {(["7D", "30D", "90D", "1Y"] as TimeRange[]).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  range === r
                    ? "bg-green-500 text-white"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          {chartLoading ? (
            <div className="flex h-[200px] items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-green-500 border-t-transparent" />
            </div>
          ) : chartData.length === 0 ? (
            <div className="flex h-[200px] items-center justify-center text-gray-400 dark:text-zinc-500">
              No chart data available
            </div>
          ) : (
            <>
              {hoverData && (
                <div className="mb-2 text-sm">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ${hoverData.price.toFixed(7)}
                  </span>
                  <span className="ml-2 text-gray-400 dark:text-zinc-500">
                    {formatDate(hoverData.timestamp)}
                  </span>
                </div>
              )}

              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full"
                onMouseLeave={() => setHoverIndex(null)}
              >
                {yTicks.map((tick, i) => (
                  <line
                    key={i}
                    x1={padding.left}
                    y1={tick.y}
                    x2={svgWidth - padding.right}
                    y2={tick.y}
                    className="stroke-gray-100 dark:stroke-zinc-800"
                    strokeWidth="1"
                  />
                ))}

                <path d={areaD} fill="url(#greenGradient)" opacity="0.15" />

                <path
                  d={pathD}
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <defs>
                  <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {yTicks.map((tick, i) => (
                  <text
                    key={i}
                    x={svgWidth - padding.right + 8}
                    y={tick.y + 4}
                    className="fill-gray-400 text-[11px] dark:fill-zinc-500"
                  >
                    ${tick.price.toFixed(7)}
                  </text>
                ))}

                {chartData.map(
                  (d, i) =>
                    i % xLabelInterval === 0 && (
                      <text
                        key={i}
                        x={getX(i)}
                        y={svgHeight - 8}
                        textAnchor="middle"
                        className="fill-gray-400 text-[11px] dark:fill-zinc-500"
                      >
                        {formatDate(d.timestamp)}
                      </text>
                    )
                )}

                {chartData.map((_, i) => (
                  <rect
                    key={i}
                    x={getX(i) - chartWidth / chartData.length / 2}
                    y={padding.top}
                    width={chartWidth / chartData.length}
                    height={chartHeight}
                    fill="transparent"
                    onMouseEnter={() => setHoverIndex(i)}
                  />
                ))}

                {hoverIndex !== null && chartData[hoverIndex] && (
                  <circle
                    cx={getX(hoverIndex)}
                    cy={getY(chartData[hoverIndex].price)}
                    r="4"
                    fill="#22c55e"
                    stroke="white"
                    strokeWidth="2"
                  />
                )}
              </svg>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
