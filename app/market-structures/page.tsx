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

type Cell4 = [string, string, string, string];

function MiniTable({
  caption,
  rows,
}: {
  caption: string;
  rows: Cell4[];
}) {
  return (
    <div className="border border-zinc-900">
      <div className="px-2 py-1 text-[10px] text-zinc-400 border-b border-zinc-900 bg-zinc-950/40">
        {caption}
      </div>
      <div className="grid grid-cols-4 text-[10px]">
        {rows.flatMap((row, ri) =>
          row.map((cell, ci) => (
            <div
              key={`${ri}-${ci}`}
              className={`px-2 py-1 ${
                ci % 2 === 0 ? "text-zinc-500" : "text-zinc-300"
              } border-t border-zinc-900 first:border-t-0`}
              style={ri === 0 ? { borderTop: "none" } : undefined}
            >
              {cell}
            </div>
          )),
        )}
      </div>
    </div>
  );
}

function TrendSection({
  title,
  dot,
  left,
  right,
  rightCaption = "System ..",
}: {
  title: string;
  dot: "emerald" | "rose" | "amber";
  left: Cell4[];
  right: Cell4[];
  rightCaption?: string;
}) {
  const dotClass = {
    emerald: "bg-emerald-400",
    rose: "bg-rose-400",
    amber: "bg-amber-400",
  }[dot];
  const titleClass = {
    emerald: "text-emerald-400",
    rose: "text-rose-400",
    amber: "text-amber-400",
  }[dot];

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 px-2 pt-2">
        <span className={`text-[10px] ${titleClass}`}>{title}</span>
        <span className={`inline-block w-1.5 h-1.5 rounded-full ${dotClass}`} />
      </div>
      <div className="grid grid-cols-2 gap-1.5 px-2 pb-2">
        <MiniTable caption="Trend View" rows={left} />
        <MiniTable caption={rightCaption} rows={right} />
      </div>
    </div>
  );
}

const UPTREND_LEFT: Cell4[] = [
  ["HL", "xxx", "HH", "xxx"],
  ["H1", "xxx", "High", "xxx"],
  ["Low", "xxx", "-", "-"],
];
const UPTREND_RIGHT: Cell4[] = [
  ["-", "-", "-", "-"],
  ["BOS", "xxx", "CHOCH", "xxx"],
  ["BOS", "xxx", "CHOCH", "xxx"],
];
const DOWNTREND_LEFT: Cell4[] = [
  ["LH", "xxx", "LL", "xxx"],
  ["LH", "xxx", "Low", "xxx"],
  ["High", "xxx", "-", "-"],
];
const DOWNTREND_RIGHT: Cell4[] = [
  ["-", "-", "-", "-"],
  ["BOS", "xxx", "CHOCH", "xxx"],
  ["BOS", "xxx", "CHOCH", "xxx"],
];
const CONSOLIDATION_LEFT: Cell4[] = [
  ["-", "-", "-", "-"],
  ["EL", "xxx", "EH", "xxx"],
  ["EL", "xxx", "EH", "xxx"],
];
const CONSOLIDATION_RIGHT: Cell4[] = [
  ["-", "-", "-", "-"],
  ["-", "-", "-", "-"],
  ["Upper bd", "xxx", "Lower bd", "xxx"],
];

function TimeframePanel({ title }: { title: string }) {
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title={title} />
      <div className="divide-y divide-zinc-900">
        <TrendSection title="Uptrend" dot="emerald" left={UPTREND_LEFT} right={UPTREND_RIGHT} />
        <TrendSection title="Down Trend" dot="rose" left={DOWNTREND_LEFT} right={DOWNTREND_RIGHT} />
        <TrendSection
          title="Consolidation"
          dot="amber"
          left={CONSOLIDATION_LEFT}
          right={CONSOLIDATION_RIGHT}
          rightCaption="Bounds"
        />
      </div>
    </section>
  );
}

function TrendLabel({
  text,
  color,
}: {
  text: string;
  color: "emerald" | "rose";
}) {
  const cls = color === "emerald" ? "text-emerald-400" : "text-rose-400";
  return <span className={`text-[10px] ${cls}`}>{text}</span>;
}

function TrendGraph() {
  const segments = [
    { d: "M 5 90 L 60 30", color: "rgb(52 211 153)" },
    { d: "M 60 30 L 100 70", color: "rgb(248 113 113)" },
    { d: "M 100 70 L 140 40", color: "rgb(52 211 153)" },
    { d: "M 140 40 L 180 50", color: "rgb(251 191 36)" },
    { d: "M 180 50 L 215 20", color: "rgb(52 211 153)" },
    { d: "M 215 20 L 290 105", color: "rgb(248 113 113)" },
  ];
  return (
    <svg viewBox="0 0 300 110" className="w-full h-full" preserveAspectRatio="none">
      {segments.map((s, i) => (
        <path
          key={i}
          d={s.d}
          stroke={s.color}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

function SummaryPanel() {
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title="Summary" />
      <div className="p-3 space-y-3 text-[10px]">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-zinc-500 mb-1">Current Trend</div>
            <TrendLabel text="Up Trend" color="emerald" />
          </div>
          <div>
            <div className="text-zinc-500 mb-1">Last 2 Previous Trend</div>
            <div className="flex items-center gap-2">
              <TrendLabel text="Down Trend" color="rose" />
              <span className="text-zinc-500">→</span>
              <TrendLabel text="Up Trend" color="emerald" />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-500">Previous Trend View</span>
            <TrendLabel text="Up Trend" color="emerald" />
          </div>
          <div className="grid grid-cols-4 gap-y-1">
            <div className="text-zinc-500">LH</div>
            <div className="text-zinc-300">xxx</div>
            <div className="text-zinc-500">LL</div>
            <div className="text-zinc-300">xxx</div>
            <div className="text-zinc-500">LH</div>
            <div className="text-zinc-300">xxx</div>
            <div className="text-zinc-500">Low</div>
            <div className="text-zinc-300">xxx</div>
            <div className="text-zinc-500">High</div>
            <div className="text-zinc-300">xxx</div>
            <div className="text-zinc-500">-</div>
            <div className="text-zinc-500">-</div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-500">Trend View Graph</span>
            <span className="text-zinc-500">Overall graph</span>
          </div>
          <div className="h-32 border border-zinc-900 bg-zinc-950/40 p-2">
            <TrendGraph />
          </div>
        </div>
      </div>
    </section>
  );
}

const SUMMARY_TIMES = Array.from({ length: 13 }, (_, i) => {
  if (i >= 9) return "00:09:00+00:00";
  return `00:0${i}:00+00:00`;
});

type SummaryRow = { label: string; value: string };
const SUMMARY_ROWS: SummaryRow[] = [
  { label: "trend_dir", value: "0" },
  { label: "trend_strength", value: "0.0" },
  { label: "momentum_fading", value: "0" },
  { label: "last_high", value: "-1.0" },
  { label: "last_low", value: "-1.0" },
  { label: "last_high_label", value: "0" },
  { label: "last_low_label", value: "0" },
  { label: "dist_to_high", value: "-1.0" },
  { label: "dist_to_low", value: "-1.0" },
  { label: "bars_since_high", value: "-1" },
  { label: "bars_since_low", value: "-1" },
  { label: "last_event", value: "0" },
  { label: "bars_bos_bull", value: "-1" },
  { label: "bars_bos_bear", value: "-1" },
  { label: "bars_choch_bull", value: "-1" },
  { label: "bars_choch_bear", value: "-1" },
  { label: "bars_mss_bull", value: "-1" },
  { label: "bars_mss_bear", value: "-1" },
  { label: "bars_sfp_high", value: "-1" },
  { label: "bars_sfp_low", value: "-1" },
];

function RowFrag({ row }: { row: SummaryRow }) {
  return (
    <>
      <div className="px-2 py-1 text-zinc-400 border-b border-zinc-900 whitespace-nowrap">
        {row.label}
      </div>
      {SUMMARY_TIMES.map((_, i) => (
        <div
          key={i}
          className="px-2 py-1 text-zinc-300 border-b border-zinc-900 whitespace-nowrap"
        >
          {row.value}
        </div>
      ))}
    </>
  );
}

function BottomSummaryTable() {
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title="Summary" />
      <div className="overflow-x-auto">
        <div
          className="grid text-[10px] min-w-full"
          style={{
            gridTemplateColumns: `160px repeat(${SUMMARY_TIMES.length}, minmax(80px, 1fr))`,
          }}
        >
          <div className="px-2 py-1 text-zinc-500 border-b border-zinc-900">Time</div>
          {SUMMARY_TIMES.map((t, i) => (
            <div
              key={i}
              className="px-2 py-1 text-zinc-500 border-b border-zinc-900 whitespace-nowrap"
            >
              {t}
            </div>
          ))}
          {SUMMARY_ROWS.map((row) => (
            <RowFrag key={row.label} row={row} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MarketStructures() {
  return (
    <div className="min-h-screen w-full bg-black text-zinc-300 font-mono text-[11px]">
      <TopHeader />

      <div className="p-2 space-y-2">
        <ChartBlank className="h-[300px]" />

        <div className="grid grid-cols-3 gap-2">
          <ChartBlank className="h-[220px]" />
          <ChartBlank className="h-[220px]" />
          <ChartBlank className="h-[220px]" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <ChartBlank className="h-[220px]" />
          <ChartBlank className="h-[220px]" />
          <ChartBlank className="h-[220px]" />
        </div>

        <div className="grid grid-cols-[1.6fr_1fr] gap-2 items-start">
          <TimeframePanel title="1 Mins" />
          <SummaryPanel />
        </div>

        <div className="grid grid-cols-3 gap-2 items-start">
          <TimeframePanel title="5 Mins" />
          <TimeframePanel title="15 Mins" />
          <TimeframePanel title="30 Mins" />
        </div>

        <div className="grid grid-cols-3 gap-2 items-start">
          <TimeframePanel title="1 Hour" />
          <TimeframePanel title="4 Hours" />
          <TimeframePanel title="1 Day" />
        </div>

        <BottomSummaryTable />
      </div>
    </div>
  );
}
