import type { Product } from "../../types/product";

interface Props {
  products: Product[];
  totalStockUnits: number;
}

const StockChart = ({ products, totalStockUnits }: Props) => {
  const categoryMap = new Map<string, number>();
  for (const item of products) {
    const key = item.category || "other";
    categoryMap.set(key, (categoryMap.get(key) ?? 0) + item.stock);
  }
  const chartData = Array.from(categoryMap.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => a.label.localeCompare(b.label));

  const chartWidth = 480;
  const chartHeight = 190;
  const padX = 36;
  const padTop = 18;
  const padBottom = 30;
  const plotW = chartWidth - padX * 2;
  const plotH = chartHeight - padTop - padBottom;
  const rawMax = Math.max(...chartData.map((d) => d.value), 1);
  const step = rawMax <= 100 ? 25 : 200;
  const maxVal = Math.ceil(rawMax / step) * step;

  const points = chartData.map((d, idx) => {
    const x =
      chartData.length === 1
        ? padX + plotW / 2
        : padX + (idx / (chartData.length - 1)) * plotW;
    const y = padTop + plotH - (d.value / maxVal) * plotH;
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
          padTop + plotH
        ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(
          1,
        )} Z`
      : "";

  return (
    <div className="lg:col-span-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-900">
          Stock by Category
        </h3>
        <span className="text-xs text-neutral-500">
          {totalStockUnits.toLocaleString("en-US")} total units
        </span>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-4">
        {points.length > 0 ? (
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-52 w-full"
            role="img"
            aria-label="Stock overview by category"
          >
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = padTop + plotH * (1 - ratio);
              const tickVal = Math.round(maxVal * ratio);
              return (
                <g key={ratio}>
                  <line
                    x1={padX}
                    y1={y}
                    x2={chartWidth - padX}
                    y2={y}
                    stroke="#e5e5e5"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={padX - 8}
                    y={y + 3}
                    textAnchor="end"
                    className="fill-neutral-400 text-[10px]"
                  >
                    {tickVal}
                  </text>
                </g>
              );
            })}

            <path d={areaPath} fill="#eef2ff" />
            <path
              d={linePath}
              fill="none"
              stroke="#4f46e5"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((p) => (
              <g key={p.label}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="3.5"
                  fill="#ffffff"
                  stroke="#4f46e5"
                  strokeWidth="2"
                >
                  <title>{`${p.label}: ${p.value} units`}</title>
                </circle>
                <text
                  x={p.x}
                  y={p.y - 8}
                  textAnchor="middle"
                  className="fill-neutral-500 text-[9px] tabular-nums"
                >
                  {p.value}
                </text>
                <text
                  x={p.x}
                  y={padTop + plotH + 18}
                  textAnchor="middle"
                  className="fill-neutral-500 text-[10px] capitalize"
                >
                  {p.label}
                </text>
              </g>
            ))}
          </svg>
        ) : (
          <p className="py-12 text-center text-sm text-neutral-400">
            No stock data available
          </p>
        )}
      </div>
    </div>
  );
};

export default StockChart;
