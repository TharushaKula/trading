function GearIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function ChartBlank({ className = "" }: { className?: string }) {
  return (
    <div className={`border border-zinc-800 bg-[#0a0f1a] ${className}`.trim()} />
  );
}

function FauxSelect({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  return (
    <button
      className={`inline-flex items-center justify-between gap-3 h-7 px-2 border border-zinc-700 bg-zinc-900/60 text-[10px] text-zinc-200 ${className}`.trim()}
    >
      <span>{value}</span>
      <span className="text-zinc-500">▾</span>
    </button>
  );
}

function ThresholdSlider({ pct = 73 }: { pct?: number }) {
  return (
    <div className="inline-flex items-center gap-2">
      <div className="relative w-44 h-1 bg-zinc-800 rounded-full">
        <div
          className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500"
          style={{ width: `${pct}%` }}
        />
        <div
          className="absolute -top-[3px] w-2 h-2 rounded-sm bg-blue-400 border border-blue-200"
          style={{ left: `calc(${pct}% - 4px)` }}
        />
      </div>
      <span className="text-[10px] text-zinc-400">{pct}%</span>
    </div>
  );
}

function ViewTypeSwatches() {
  const gradients = [
    "linear-gradient(135deg, #fde68a, #f87171, #c084fc)",
    "linear-gradient(135deg, #fda4af, #f43f5e, #7f1d1d)",
    "linear-gradient(135deg, #67e8f9, #3b82f6, #1e3a8a)",
    "linear-gradient(135deg, #facc15, #f97316, #6b21a8)",
  ];
  return (
    <div className="inline-flex items-center gap-1.5">
      {gradients.map((g, i) => (
        <button
          key={i}
          aria-label={`view type ${i + 1}`}
          className="w-5 h-5 border border-zinc-700"
          style={{ background: g }}
        />
      ))}
    </div>
  );
}

function TopHeader() {
  return (
    <div className="border-b border-zinc-800 bg-black">
      <div className="flex items-center justify-between h-9 px-3">
        <div className="flex items-center gap-1.5">
          <span className="text-emerald-400 text-sm">▲</span>
          <span className="text-[11px] font-semibold tracking-wider text-zinc-100">
            THERON
          </span>
          <span className="text-[10px] text-zinc-500">v0.1</span>
        </div>
        <button aria-label="Settings" className="text-zinc-500 hover:text-zinc-200">
          <GearIcon />
        </button>
      </div>

      <div className="flex items-center justify-center gap-8 h-10 px-3 border-t border-zinc-900">
        <div className="inline-flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider text-zinc-500">
            Type
          </span>
          <FauxSelect value="Binance BTC/USDT Perpetual" className="w-56" />
        </div>
        <div className="inline-flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider text-zinc-500">
            Feature
          </span>
          <FauxSelect value="Select Feature" className="w-36" />
        </div>
        <div className="inline-flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider text-zinc-500">
            Liquidity Threshold
          </span>
          <ThresholdSlider pct={73} />
        </div>
        <div className="inline-flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider text-zinc-500">
            View type
          </span>
          <ViewTypeSwatches />
        </div>
      </div>
    </div>
  );
}

const TIMEFRAMES = ["1 Min", "5 Min", "15 Min", "30 Min", "1 Hr", "4 Hr", "1 Day"];

function TimeframeBar() {
  return (
    <div className="flex items-center justify-between border-y border-zinc-800 bg-black px-2 h-8">
      <div className="flex items-center gap-1">
        {TIMEFRAMES.map((tf, i) => (
          <button
            key={tf}
            className={`px-2 py-1 text-[10px] uppercase tracking-wider ${
              i === 0
                ? "text-zinc-100 border-b border-emerald-400"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {tf}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 text-zinc-500">
        <span className="text-[12px]">▤</span>
        <span className="text-[12px]">≡</span>
      </div>
    </div>
  );
}

function PanelHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between h-7 px-2 border-b border-zinc-800 bg-zinc-950/80">
      <div className="flex items-center gap-1.5">
        <span className="text-zinc-600 text-[10px]">⋮⋮</span>
        <span className="text-[10px] uppercase tracking-wider text-zinc-300">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-2 text-zinc-500">
        <span className="text-[11px] leading-none">—</span>
        <span className="text-[10px] leading-none">⤢</span>
      </div>
    </div>
  );
}

type HeatmapRow = {
  label: string;
  value: string;
  kind?: "direction";
  pattern?: ("UP" | "DOWN")[];
};

const COL_COUNT = 14;
const DIR_PATTERN: ("UP" | "DOWN")[] = [
  "DOWN", "DOWN", "UP", "DOWN", "DOWN", "UP", "UP",
  "DOWN", "DOWN", "DOWN", "DOWN", "DOWN", "UP", "DOWN",
];

const HEATMAP_ROWS: HeatmapRow[] = [
  { label: "liq_above_sum", value: "0.0" },
  { label: "liq_below_sum", value: "4.0215394224026..." },
  { label: "liq_total", value: "4.0215394224026..." },
  { label: "liq_asymmetry", value: "0.0" },
  { label: "nearest_cluster_abo...", value: "null" },
  { label: "nearest_cluster_bel...", value: "737.73309558004..." },
  { label: "peak_cluster_above_p...", value: "4.9311733767681..." },
  { label: "peak_cluster_below_p...", value: "737.73309558004..." },
  { label: "peak_cluster_above_d...", value: "0.0" },
  { label: "peak_cluster_below_d...", value: "2.2980225270872..." },
  { label: "lev_fragility_above", value: "0.0" },
  { label: "lev_fragility_below", value: "4.8650688279250..." },
  { label: "lev_fragility_ratio", value: "0.0" },
  { label: "oi_lev_fragility_ab...", value: "0.0" },
  { label: "oi_lev_fragility_be...", value: "0.0" },
  { label: "delta_asymmetry_1h", value: "null" },
  { label: "delta_liq_total_1h", value: "null" },
  { label: "delta_lev_fragility_...", value: "null" },
  { label: "direction", value: "", kind: "direction", pattern: DIR_PATTERN },
  { label: "nearest_cluster_dis...", value: "737.73309558004..." },
  { label: "nearest_cluster_side", value: "", kind: "direction", pattern: DIR_PATTERN.map((d, i) => (i === 3 ? "UP" : d)) },
  { label: "fuel_above_proxy", value: "0.0" },
  { label: "fuel_below_proxy", value: "4.0215394224026..." },
  { label: "contribution_score", value: "100" },
  { label: "cascade_up_100", value: "0.0" },
  { label: "cascade_down_100", value: "0.0" },
  { label: "cascade_up_200", value: "0.0" },
  { label: "cascade_down_200", value: "0.0" },
  { label: "cascade_up_300", value: "0.0" },
  { label: "cascade_down_300", value: "0.0" },
  { label: "cascade_up_400", value: "0.0" },
  { label: "cascade_down_400", value: "0.0" },
  { label: "cascade_up_500", value: "0.0" },
  { label: "cascade_down_500", value: "0.0" },
];

function DirCell({ value }: { value: "UP" | "DOWN" }) {
  const cls =
    value === "UP"
      ? "bg-emerald-900/50 text-emerald-400"
      : "bg-rose-900/50 text-rose-400";
  return (
    <div
      className={`px-2 py-1 border-b border-zinc-900 text-center text-[10px] ${cls}`}
    >
      {value}
    </div>
  );
}

function RowFrag({ row }: { row: HeatmapRow }) {
  return (
    <>
      <div className="px-2 py-1 text-zinc-400 border-b border-zinc-900 whitespace-nowrap sticky left-0 bg-black/60">
        {row.label}
      </div>
      {Array.from({ length: COL_COUNT }, (_, i) => {
        if (row.kind === "direction" && row.pattern) {
          return <DirCell key={i} value={row.pattern[i % row.pattern.length]} />;
        }
        const isNull = row.value === "null";
        const cls = isNull ? "text-zinc-500" : "text-zinc-300";
        return (
          <div
            key={i}
            className={`px-2 py-1 border-b border-zinc-900 whitespace-nowrap ${cls}`}
          >
            {row.value}
          </div>
        );
      })}
    </>
  );
}

function HeatmapTable() {
  const times = Array.from({ length: COL_COUNT }, () => "00:00:00+00:00");
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title="1 Min - Heatmap Table" />
      <div className="overflow-x-auto">
        <div
          className="grid text-[10px] min-w-full"
          style={{
            gridTemplateColumns: `160px repeat(${COL_COUNT}, minmax(110px, 1fr))`,
          }}
        >
          <div className="px-2 py-1 text-zinc-500 border-b border-zinc-900 sticky left-0 bg-black/60">
            Time
          </div>
          {times.map((t, i) => (
            <div
              key={i}
              className="px-2 py-1 text-zinc-500 border-b border-zinc-900 whitespace-nowrap"
            >
              {t}
            </div>
          ))}

          {HEATMAP_ROWS.map((row, i) => (
            <RowFrag key={i} row={row} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HeatMap() {
  return (
    <div className="min-h-screen w-full bg-black text-zinc-300 font-mono text-[11px]">
      <TopHeader />

      <div className="p-2 space-y-2">
        <ChartBlank className="h-[380px]" />

        <div className="grid grid-cols-3 gap-2">
          <ChartBlank className="h-[260px]" />
          <ChartBlank className="h-[260px]" />
          <ChartBlank className="h-[260px]" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <ChartBlank className="h-[260px]" />
          <ChartBlank className="h-[260px]" />
          <ChartBlank className="h-[260px]" />
        </div>

        <TimeframeBar />

        <HeatmapTable />
      </div>
    </div>
  );
}
