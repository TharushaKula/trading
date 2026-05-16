import type { ReactNode } from "react";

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

function TopBar() {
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

      <div className="flex items-center justify-between h-8 px-3 border-t border-zinc-900">
        <div className="flex items-center gap-4 text-[10px]">
          <Ticker symbol="BTC/USD" price="64,231.50" change="(+1.2%)" positive />
          <Ticker symbol="ETH/USD" price="$3,450.21" />
          <Ticker symbol="SOL/USD" price="$142.12" />
        </div>
        <div className="flex items-center gap-4 text-[10px]">
          <div className="flex items-center gap-2">
            <span className="text-zinc-500 uppercase tracking-wider">Latency</span>
            <span className="text-zinc-200">0.42ms</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-zinc-500 uppercase tracking-wider">Engine</span>
            <span className="text-emerald-400 inline-flex items-center gap-1.5">
              ACTIVE
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </span>
          </div>
        </div>
      </div>

      <ContextBar />
    </div>
  );
}

function Ticker({
  symbol,
  price,
  change,
  positive,
}: {
  symbol: string;
  price: string;
  change?: string;
  positive?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-zinc-500">{symbol}</span>
      <span className="text-zinc-200">{price}</span>
      {change && (
        <span className={positive ? "text-emerald-400" : "text-rose-400"}>
          {change}
        </span>
      )}
    </span>
  );
}

function Pill({
  children,
  color,
}: {
  children: ReactNode;
  color: "rose" | "emerald" | "violet" | "amber";
}) {
  const map = {
    rose: "bg-rose-500/15 text-rose-400 border-rose-500/40",
    emerald: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
    violet: "bg-violet-500/15 text-violet-300 border-violet-500/40",
    amber: "bg-amber-500/15 text-amber-400 border-amber-500/40",
  } as const;
  return (
    <span
      className={`inline-block px-2 py-[1px] text-[9px] tracking-wider border ${map[color]}`}
    >
      {children}
    </span>
  );
}

function ProgressBar({
  pct,
  color = "emerald",
  width = "w-20",
}: {
  pct: number;
  color?: "emerald" | "rose" | "amber" | "zinc";
  width?: string;
}) {
  const colorMap = {
    emerald: "bg-emerald-400",
    rose: "bg-rose-400",
    amber: "bg-amber-400",
    zinc: "bg-zinc-500",
  } as const;
  return (
    <span
      className={`inline-block ${width} h-[3px] bg-zinc-800 overflow-hidden rounded-sm align-middle`}
    >
      <span
        className={`block h-full ${colorMap[color]}`}
        style={{ width: `${pct}%` }}
      />
    </span>
  );
}

function ContextBar() {
  return (
    <div className="flex items-center gap-4 h-8 px-3 border-t border-zinc-900 text-[10px] overflow-x-auto">
      <div className="flex items-center gap-2 whitespace-nowrap">
        <span className="text-zinc-500 uppercase tracking-wider">HTF Bias</span>
        <Pill color="rose">BEARISH</Pill>
        <span className="text-zinc-300">Strong</span>
      </div>

      <div className="flex items-center gap-3 whitespace-nowrap">
        <span className="text-zinc-500 uppercase tracking-wider">MTF Context</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="text-zinc-400">—</span>
          <span className="text-amber-400">Daily</span>
          <ProgressBar pct={80} color="amber" />
          <span className="text-zinc-300">80%</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="text-rose-400">↓</span>
          <span className="text-rose-400">H4</span>
          <ProgressBar pct={5} color="rose" />
          <span className="text-rose-400">5%</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="text-rose-400">↓</span>
          <span className="text-rose-400">M15</span>
          <ProgressBar pct={5} color="rose" />
          <span className="text-rose-400">5%</span>
        </span>
      </div>

      <div className="flex items-center gap-2 whitespace-nowrap">
        <span className="text-zinc-500 uppercase tracking-wider">Decision Block</span>
        <Pill color="emerald">ENTRY READY</Pill>
        <span className="text-emerald-400">92%</span>
      </div>

      <div className="flex items-center gap-2 whitespace-nowrap">
        <span className="text-zinc-500 uppercase tracking-wider">Signal</span>
        <Pill color="violet">↑ WHALE_INI</Pill>
        <span className="text-zinc-300">QUIET_BEFORE_STORM</span>
        <span className="text-zinc-400">00:04:12s</span>
      </div>

      <div className="flex items-center gap-2 ml-auto whitespace-nowrap">
        <span className="relative inline-flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 36 36" className="-rotate-90">
            <circle cx="18" cy="18" r="14" stroke="rgb(63 63 70)" strokeWidth="3" fill="none" />
            <circle
              cx="18"
              cy="18"
              r="14"
              stroke="rgb(52 211 153)"
              strokeWidth="3"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 14}`}
              strokeDashoffset={`${2 * Math.PI * 14 * 0.05}`}
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className="text-emerald-400">A+ Grade</span>
      </div>
    </div>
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

function Metric({
  label,
  value,
  valueClass = "text-zinc-200",
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-zinc-500">{label}</span>
      <span className={valueClass}>{value}</span>
    </span>
  );
}

function SignalRow({
  pillLabel,
  context,
  timer,
  conf,
  str,
  metricA,
  metricB,
  metricC,
}: {
  pillLabel: string;
  context: string;
  timer: string;
  conf: number;
  str: number;
  metricA: { label: string; value: string; valueClass?: string };
  metricB: { label: string; value: string; valueClass?: string };
  metricC: { label: string; value: string; valueClass?: string };
}) {
  return (
    <div className="border border-zinc-800 bg-zinc-950/40 p-3 space-y-2">
      <div className="flex items-center gap-3 text-[10px]">
        <Pill color="violet">{pillLabel}</Pill>
        <span className="text-zinc-300">{context}</span>
        <span className="ml-auto text-zinc-400">{timer}</span>
      </div>
      <div className="flex items-center gap-5 text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="text-zinc-500">PRED</span>
          <Pill color="emerald">BUY</Pill>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-zinc-500">CONF</span>
          <ProgressBar pct={conf} color="emerald" width="w-16" />
          <span className="text-zinc-200">{conf}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-zinc-500">STR</span>
          <span className="text-emerald-400">{str}</span>
        </div>
      </div>
      <div className="flex items-center gap-6 text-[10px]">
        <Metric {...metricA} />
        <Metric {...metricB} />
        <Metric {...metricC} />
      </div>
    </div>
  );
}

function SignalReasoningPanel() {
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title="SIGNAL-REASONING-ENGINE - 02" />
      <div className="p-2 grid grid-cols-2 gap-2">
        <SignalRow
          pillLabel="↑ WHALE_INI"
          context="QUIET_BEFORE_STORM"
          timer="00:04:12s"
          conf={80}
          str={80}
          metricA={{ label: "Imbalance", value: "12.97x", valueClass: "text-emerald-400" }}
          metricB={{ label: "Whales", value: "9:1", valueClass: "text-emerald-400" }}
          metricC={{ label: "Δ", value: "+27M", valueClass: "text-emerald-400" }}
        />
        <SignalRow
          pillLabel="↑ MOMENTUM_IGN"
          context=""
          timer="00:01:45s"
          conf={80}
          str={65}
          metricA={{ label: "Velocity", value: "+12.4 t/s", valueClass: "text-emerald-400" }}
          metricB={{ label: "Delta_1M", value: "+4.2M", valueClass: "text-emerald-400" }}
          metricC={{ label: "", value: "" }}
        />
      </div>
    </section>
  );
}

function DonutMetric({ label, pct }: { label: string; pct: number }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-zinc-400 uppercase tracking-wider">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1 bg-zinc-800 rounded-sm overflow-hidden">
          <div className="h-full bg-emerald-400" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-zinc-300 w-7 text-right">{pct}%</span>
      </div>
    </div>
  );
}

function DonutPanel() {
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title="Donut Graph of ..." />
      <div className="p-4 flex items-center gap-6">
        <div className="relative">
          <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
            <circle cx="40" cy="40" r="32" stroke="rgb(39 39 42)" strokeWidth="6" fill="none" />
            <circle
              cx="40"
              cy="40"
              r="32"
              stroke="rgb(52 211 153)"
              strokeWidth="6"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 32}`}
              strokeDashoffset={`${2 * Math.PI * 32 * 0.08}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-emerald-400 text-lg font-semibold leading-none">A+</span>
            <span className="text-[9px] text-zinc-500 mt-0.5">Grade</span>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-x-4 gap-y-3 text-[10px]">
          <DonutMetric label="ORIGIN" pct={92} />
          <DonutMetric label="VOLUME" pct={78} />
          <DonutMetric label="FRESHNESS" pct={65} />
        </div>
      </div>
    </section>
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

type ZoneRow = {
  zoneId: string;
  type: "SUPPLY" | "DEMAND";
  range: string;
  volume: string;
  volumePositive: boolean;
  strength: string;
  status: "RESPECTED" | "INTESTED" | "DORMANT";
};

const ZONE_ROWS: ZoneRow[] = [
  { zoneId: "sz-4491", type: "SUPPLY", range: "73,760 - 74,550", volume: "-42M", volumePositive: false, strength: "A+", status: "RESPECTED" },
  { zoneId: "DZ-8122", type: "SUPPLY", range: "72,920 - 73,040", volume: "+11.8M", volumePositive: true, strength: "A", status: "INTESTED" },
  { zoneId: "sz-2003", type: "SUPPLY", range: "73,350 - 73,480", volume: "+11.8M", volumePositive: true, strength: "B", status: "DORMANT" },
  { zoneId: "DZ-8122", type: "DEMAND", range: "72,400 - 72,500", volume: "-1.1M", volumePositive: false, strength: "A", status: "DORMANT" },
  { zoneId: "DZ-8122", type: "SUPPLY", range: "73,760 - 74,550", volume: "+11.8M", volumePositive: true, strength: "B", status: "DORMANT" },
  { zoneId: "DZ-8122", type: "DEMAND", range: "73,350 - 73,480", volume: "-1.1M", volumePositive: false, strength: "A", status: "DORMANT" },
  { zoneId: "DZ-8122", type: "SUPPLY", range: "74,200 - 74,350", volume: "+11.8M", volumePositive: true, strength: "A+", status: "INTESTED" },
  { zoneId: "DZ-8122", type: "DEMAND", range: "74,200 - 74,350", volume: "-1.1M", volumePositive: false, strength: "A", status: "DORMANT" },
];

function TypePill({ type }: { type: ZoneRow["type"] }) {
  return type === "SUPPLY" ? (
    <Pill color="emerald">SUPPLY</Pill>
  ) : (
    <Pill color="rose">DEMAND</Pill>
  );
}

function Cell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`px-3 py-2 border-b border-zinc-900 ${className}`.trim()}>
      {children}
    </div>
  );
}

const FULL_HEADERS = ["Zone ID", "Type", "Price Range", "Volume Delta", "Strength", "Status"];

function ZoneTableFull({ title }: { title: string }) {
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title={title} />
      <div className="grid grid-cols-[1.2fr_1fr_2fr_1.2fr_1fr_1.4fr] text-[10px]">
        {FULL_HEADERS.map((h) => (
          <div key={h} className="px-3 py-2 text-zinc-500 border-b border-zinc-900">
            {h}
          </div>
        ))}
        {ZONE_ROWS.map((row, i) => (
          <ZoneRowCells key={i} row={row} />
        ))}
      </div>
    </section>
  );
}

function ZoneTableSmall({ title }: { title: string }) {
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title={title} />
      <div className="grid grid-cols-[1.1fr_1fr_1.4fr_1fr_0.7fr_0.7fr] text-[10px]">
        {[...FULL_HEADERS.slice(0, 5), "Stat..."].map((h) => (
          <div key={h} className="px-3 py-2 text-zinc-500 border-b border-zinc-900">
            {h}
          </div>
        ))}
        {ZONE_ROWS.map((row, i) => (
          <SmallRowCells key={i} row={row} />
        ))}
      </div>
      <div className="h-1 mx-3 my-1 bg-zinc-800 rounded-sm overflow-hidden">
        <div className="h-full bg-zinc-700 w-1/4" />
      </div>
    </section>
  );
}

function ZoneRowCells({ row }: { row: ZoneRow }) {
  return (
    <>
      <Cell className="text-zinc-300">{row.zoneId}</Cell>
      <Cell><TypePill type={row.type} /></Cell>
      <Cell className="text-zinc-200">{row.range}</Cell>
      <Cell className={row.volumePositive ? "text-emerald-400" : "text-rose-400"}>{row.volume}</Cell>
      <Cell className="text-zinc-200">{row.strength}</Cell>
      <Cell className="text-zinc-300">{row.status}</Cell>
    </>
  );
}

function SmallRowCells({ row }: { row: ZoneRow }) {
  const statusShort = row.status.slice(0, 4) + ".";
  return (
    <>
      <Cell className="text-zinc-300">{row.zoneId}</Cell>
      <Cell><TypePill type={row.type} /></Cell>
      <Cell className="text-zinc-200">{row.range}</Cell>
      <Cell className={row.volumePositive ? "text-emerald-400" : "text-rose-400"}>{row.volume}</Cell>
      <Cell className="text-zinc-200">{row.strength}</Cell>
      <Cell className="text-zinc-400">{statusShort}</Cell>
    </>
  );
}

export default function SupplyDemand() {
  return (
    <div className="min-h-screen w-full bg-black text-zinc-300 font-mono text-[11px]">
      <TopBar />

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

        <div className="grid grid-cols-[1.6fr_1fr] gap-2">
          <SignalReasoningPanel />
          <DonutPanel />
        </div>

        <TimeframeBar />

        <ZoneTableFull title="1 Min - Zone Ranking Table" />

        <div className="grid grid-cols-3 gap-2">
          <ZoneTableSmall title="5 Min - Zone Ranking Table" />
          <ZoneTableSmall title="15 Min - Zone Ranking Table" />
          <ZoneTableSmall title="30 Min - Zone Ranking Table" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <ZoneTableSmall title="1 Hr - Zone Ranking Table" />
          <ZoneTableSmall title="4 Hr - Zone Ranking Table" />
          <ZoneTableSmall title="1 Day - Zone Ranking Table" />
        </div>
      </div>
    </div>
  );
}
