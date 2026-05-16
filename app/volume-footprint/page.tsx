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

function TopHeader() {
  return (
    <header className="flex items-center justify-between h-9 border-b border-zinc-800 bg-black px-3">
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
    </header>
  );
}

function ChartBlank({ className = "" }: { className?: string }) {
  return (
    <div className={`border border-zinc-800 bg-[#0a0f1a] ${className}`.trim()} />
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

const COL_COUNT = 14;

type Row = { label: string; value: string };

const ROWS: Row[] = [
  { label: "open", value: "71750.4" },
  { label: "high", value: "71761.4" },
  { label: "low", value: "71711.4" },
  { label: "close", value: "71753.8" },
  { label: "total_volume", value: "102.73" },
  { label: "total_buy_volume", value: "44.586" },
  { label: "delta", value: "13.558" },
  { label: "delta_percent", value: "13.197703" },
  { label: "poc_price", value: "71752.4" },
  { label: "poc_volume", value: "13.192" },
  { label: "poc_position", value: "0.82" },
  { label: "vah", value: "71761.4" },
  { label: "val", value: "71736.4" },
  { label: "va_width", value: "25.0" },
  { label: "va_volume_ratio", value: "0.70292" },
  { label: "profile_type_encoded", value: "1" },
  { label: "upper_half_volume_ra...", value: "0.70292" },
  { label: "lower_half_volume_ra...", value: "0.29708" },
  { label: "hvn_count", value: "60" },
  { label: "lvn_count", value: "372" },
  { label: "hvn_volume_ratio", value: "0.877504" },
  { label: "max_delta_price", value: "71743.5" },
  { label: "max_delta_value", value: "5.154" },
  { label: "min_delta_price", value: "71761.3" },
  { label: "min_delta_value", value: "-4.407" },
  { label: "positive_delta_levels", value: "172" },
  { label: "negative_delta_levels", value: "268" },
  { label: "delta_skew", value: "0.37069" },
  { label: "buy_imbalance_count", value: "124" },
  { label: "sell_imbalance_count", value: "184" },
  { label: "net_imbalance", value: "-60" },
  { label: "stacked_buy_imbalanc...", value: "9" },
  { label: "stacked_sell_imbalan...", value: "16" },
  { label: "max_stacked_buy_leng...", value: "5" },
  { label: "max_stacked_sell_len...", value: "8" },
  { label: "finished_auction_top", value: "0" },
  { label: "finished_auction_bot...", value: "0" },
  { label: "absorption_at_bottom", value: "0" },
  { label: "absorption_at_top", value: "0" },
  { label: "bottom_sell_intensity", value: "0.40699" },
  { label: "top_buy_intensity", value: "7.6421" },
  { label: "exhaustion_at_top", value: "0" },
  { label: "exhaustion_at_bottom", value: "0" },
  { label: "top_delta_slope", value: "1.112" },
  { label: "bottom_delta_slope", value: "0.071" },
  { label: "candle_range", value: "50.0" },
  { label: "body_size", value: "3.4" },
  { label: "upper_wick", value: "7.6" },
  { label: "lower_wick", value: "39.0" },
  { label: "body_to_range_ratio", value: "0.068" },
  { label: "close_vs_poc", value: "0.028" },
  { label: "open_vs_poc", value: "-0.04" },
  { label: "cumulative_delta", value: "-13.558" },
  { label: "delta_change", value: "null" },
  { label: "delta_change_percent", value: "null" },
  { label: "volume_change_percent", value: "null" },
  { label: "poc_migration", value: "null" },
  { label: "poc_migration_direct...", value: "null" },
  { label: "delta_divergence", value: "0" },
  { label: "va_overlap", value: "0" },
];

function RowFrag({ row }: { row: Row }) {
  const isNull = row.value === "null";
  const valCls = isNull ? "text-zinc-500" : "text-zinc-300";
  return (
    <>
      <div className="px-2 py-1 text-zinc-400 border-b border-zinc-900 whitespace-nowrap sticky left-0 bg-black/60">
        {row.label}
      </div>
      {Array.from({ length: COL_COUNT }, (_, i) => (
        <div
          key={i}
          className={`px-2 py-1 border-b border-zinc-900 whitespace-nowrap ${valCls}`}
        >
          {row.value}
        </div>
      ))}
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
            gridTemplateColumns: `170px repeat(${COL_COUNT}, minmax(90px, 1fr))`,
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

          {ROWS.map((row, i) => (
            <RowFrag key={i} row={row} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function VolumeFootprint() {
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
