import type { ReactNode } from "react";

const COLS_WIDE = 17;
const COLS_DELTA_1S = 16;
const COLS_DELTA_SMALL = 6;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const baseTime = (i: number) =>
  `18:51:${String((i % 60) + 1).padStart(2, "0")}`;

const featuresRows = range(24).map((i) => ({
  price: "78,299.6",
  value: "0.012",
  time: baseTime(i),
}));

function Chevron({ dir = "up" }: { dir?: "up" | "down" }) {
  return (
    <span
      className={dir === "up" ? "text-emerald-400" : "text-rose-400"}
      aria-hidden
    >
      {dir === "up" ? "↑" : "↓"}
    </span>
  );
}

function Bar({
  pct,
  color,
}: {
  pct: number;
  color: "emerald" | "rose" | "zinc";
}) {
  const colorMap = {
    emerald: "bg-emerald-400",
    rose: "bg-rose-400",
    zinc: "bg-zinc-500",
  } as const;
  return (
    <span className="inline-flex h-[3px] w-12 overflow-hidden rounded-sm bg-zinc-800 align-middle">
      <span
        className={`block h-full ${colorMap[color]}`}
        style={{ width: `${pct}%` }}
      />
    </span>
  );
}

function HeaderStat({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 px-3 border-l border-zinc-800 first:border-l-0">
      <span className="text-[10px] uppercase tracking-wider text-zinc-500">
        {label}
      </span>
      <span className="text-[11px] text-zinc-200 flex items-center gap-1">
        {children}
      </span>
    </div>
  );
}

function TopHeader() {
  return (
    <header className="flex items-center h-9 border-b border-zinc-800 bg-black px-3 text-zinc-300">
      <div className="flex items-center gap-1.5 pr-4 mr-2 border-r border-zinc-800 h-full">
        <span className="text-emerald-400 text-sm">▲</span>
        <span className="text-[11px] font-semibold tracking-wider text-zinc-100">
          THERON
        </span>
        <span className="text-[10px] text-zinc-500">v0.1</span>
      </div>

      <HeaderStat label="DIR">
        <Chevron dir="up" />
        <span className="text-emerald-400">UP</span>
      </HeaderStat>
      <HeaderStat label="EXPC">
        <Chevron dir="up" />
        <span className="text-emerald-400">324.32</span>
      </HeaderStat>
      <HeaderStat label="CONF">
        <Bar pct={80} color="emerald" />
        <span className="text-zinc-400">80%</span>
      </HeaderStat>
      <HeaderStat label="DIR PROB">
        <span className="text-zinc-500">UP</span>
        <Bar pct={80} color="emerald" />
        <span className="text-emerald-400">80%</span>
      </HeaderStat>
      <HeaderStat label="NEU">
        <span className="text-zinc-500">=</span>
        <Bar pct={15} color="zinc" />
        <span className="text-zinc-400">15%</span>
      </HeaderStat>
      <HeaderStat label="DOWN">
        <Chevron dir="down" />
        <Bar pct={5} color="rose" />
        <span className="text-rose-400">5%</span>
      </HeaderStat>

      <div className="ml-auto flex items-center h-full">
        <HeaderStat label="STR">
          <span className="text-emerald-400">AGGRESSIVE-LONG</span>
        </HeaderStat>
        <HeaderStat label="VOL">
          <span className="text-zinc-200">HIGH-0.4</span>
        </HeaderStat>
        <HeaderStat label="LIQ">
          <span className="text-amber-400">ZONE-HIT</span>
        </HeaderStat>
        <button
          aria-label="Settings"
          className="ml-3 text-zinc-500 hover:text-zinc-200"
        >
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
        </button>
      </div>
    </header>
  );
}

function PanelTitleBar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between h-6 px-2 border-b border-zinc-800 bg-zinc-950/80">
      <div className="flex items-center gap-1.5">
        <span className="inline-block w-1.5 h-1.5 border border-zinc-600" />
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

function Panel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`border border-zinc-800 bg-black/60 ${className}`.trim()}
    >
      <PanelTitleBar title={title} />
      <div className="p-0">{children}</div>
    </section>
  );
}

function DataRow({
  label,
  values,
  valueClass = "text-zinc-300",
  labelClass = "text-zinc-500",
}: {
  label: string;
  values: string[];
  valueClass?: string;
  labelClass?: string;
}) {
  return (
    <div className="grid grid-flow-col auto-cols-fr items-center border-b border-zinc-900 last:border-b-0 text-[10px]">
      <div
        className={`px-2 py-1 border-r border-zinc-900 ${labelClass} whitespace-nowrap`}
      >
        {label}
      </div>
      {values.map((v, i) => (
        <div
          key={i}
          className={`px-2 py-1 border-r border-zinc-900 last:border-r-0 ${valueClass} whitespace-nowrap`}
        >
          {v}
        </div>
      ))}
    </div>
  );
}

function DeltaPanel({
  title,
  cols,
}: {
  title: string;
  cols: number;
}) {
  const times = range(cols).map((i) => baseTime(i));
  const raw = range(cols).map((i) =>
    i < cols / 2 ? "×42,150" : i < (cols * 5) / 6 ? "$385,200" : "$1,842,000",
  );
  const norm = range(cols).map((i) =>
    i < cols - 1 ? "+1.23" : "$1,842,000",
  );
  return (
    <Panel title={title}>
      <DataRow label="Time" values={times} valueClass="text-zinc-400" />
      <DataRow label="Raw Value" values={raw} valueClass="text-rose-400" />
      <DataRow label="Normalized" values={norm} valueClass="text-rose-400" />
    </Panel>
  );
}

function FieldGroup({
  name,
  cols,
  rawValue,
  rawClass = "text-rose-400",
  normValue = "+2.10",
  normClass = "text-rose-400",
}: {
  name: string;
  cols: number;
  rawValue: string;
  rawClass?: string;
  normValue?: string;
  normClass?: string;
}) {
  return (
    <>
      <div className="px-2 py-1 text-[10px] text-zinc-300 border-b border-zinc-900 bg-zinc-950/60">
        {name}
      </div>
      <DataRow
        label="Raw Value"
        values={range(cols).map(() => rawValue)}
        valueClass={rawClass}
      />
      <DataRow
        label="Normalized"
        values={range(cols).map(() => normValue)}
        valueClass={normClass}
      />
    </>
  );
}

function SectionPanel({
  title,
  fields,
  cols = COLS_WIDE,
}: {
  title: string;
  fields: {
    name: string;
    rawValue: string;
    rawClass?: string;
    normValue?: string;
    normClass?: string;
  }[];
  cols?: number;
}) {
  const times = range(cols).map(() => "18:51:00");
  return (
    <Panel title={title}>
      <DataRow label="Time" values={times} valueClass="text-zinc-400" />
      {fields.map((f) => (
        <FieldGroup key={f.name} cols={cols} {...f} />
      ))}
    </Panel>
  );
}

function FeaturesPanel() {
  return (
    <Panel title="Features">
      <div className="text-[10px] font-mono">
        {featuresRows.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[1fr_1fr_1fr] border-b border-zinc-900 last:border-b-0"
          >
            <div className="px-2 py-0.5 text-rose-400">{r.price}</div>
            <div className="px-2 py-0.5 text-cyan-400">{r.value}</div>
            <div className="px-2 py-0.5 text-zinc-500">{r.time}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-black text-zinc-300 font-mono text-[11px]">
      <TopHeader />

      <div className="p-2 space-y-2">
        <div className="grid grid-cols-[260px_1fr] gap-2">
          <div className="space-y-2">
            <FeaturesPanel />
          </div>

          <div className="flex flex-col gap-2 self-start mt-auto">
            <div className="h-[300px]" />
            <DeltaPanel title="delta_1s" cols={COLS_DELTA_1S} />
            <div className="grid grid-cols-2 gap-2">
              <DeltaPanel title="delta_10s" cols={COLS_DELTA_SMALL} />
              <DeltaPanel title="delta_1m" cols={COLS_DELTA_SMALL} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <DeltaPanel title="delta_5m" cols={COLS_DELTA_SMALL} />
              <DeltaPanel title="delta_15m" cols={COLS_DELTA_SMALL} />
            </div>
          </div>
        </div>

        <SectionPanel
          title="delta"
          fields={[
            { name: "delta_acceleration", rawValue: "15,230", rawClass: "text-zinc-200", normValue: "+2.10", normClass: "text-rose-400" },
            { name: "delta_divergence", rawValue: "-0.12", rawClass: "text-rose-400", normValue: "-0.12", normClass: "text-rose-400" },
          ]}
        />

        <SectionPanel
          title="Velocity features"
          fields={[
            { name: "velocity_current", rawValue: "42 t/s", rawClass: "text-zinc-200", normValue: "+1.80", normClass: "text-emerald-400" },
            { name: "velocity_ratio", rawValue: "2.27×", rawClass: "text-zinc-200", normValue: "+1.45", normClass: "text-emerald-400" },
            { name: "velocity_trend", rawValue: "0.85", rawClass: "text-zinc-200", normValue: "+0.62", normClass: "text-emerald-400" },
            { name: "is_velocity_spike", rawValue: "0", rawClass: "text-zinc-500", normValue: "", normClass: "text-zinc-500" },
          ]}
        />

        <SectionPanel
          title="Context flags"
          fields={[
            { name: "liquidation_pct", rawValue: "9", rawClass: "text-zinc-200", normValue: "+3.20", normClass: "text-emerald-400" },
            { name: "book_imbalance", rawValue: "1", rawClass: "text-zinc-200", normValue: "+0.15", normClass: "text-emerald-400" },
            { name: "total_depth_score", rawValue: "0.85", rawClass: "text-zinc-200", normValue: "0.85", normClass: "text-emerald-400" },
            { name: "spread_normalized", rawValue: "0.048", rawClass: "text-zinc-200", normValue: "0.048", normClass: "text-emerald-400" },
          ]}
        />

        <SectionPanel
          title="Pattern signals"
          fields={[
            { name: "absorption_active", rawValue: "1.41", rawClass: "text-zinc-200", normValue: "+0.35", normClass: "text-emerald-400" },
            { name: "absorption_side", rawValue: "0.62", rawClass: "text-zinc-200", normValue: "0.62", normClass: "text-emerald-400" },
            { name: "absorption_strength", rawValue: "-0.05", rawClass: "text-rose-400", normValue: "-0.18", normClass: "text-rose-400" },
          ]}
        />

        <SectionPanel
          title="Macro context"
          fields={[
            { name: "funding_normalized", rawValue: "1", rawClass: "text-zinc-200", normValue: "1", normClass: "text-emerald-400" },
            { name: "oi_change_pct", rawValue: "1 (BID)", rawClass: "text-zinc-200", normValue: "1", normClass: "text-emerald-400" },
          ]}
        />

        <SectionPanel
          title="Macro context"
          fields={[
            { name: "funding_normalized", rawValue: "1", rawClass: "text-zinc-200", normValue: "1", normClass: "text-emerald-400" },
            { name: "oi_change_pct", rawValue: "1 (BID)", rawClass: "text-zinc-200", normValue: "1", normClass: "text-emerald-400" },
          ]}
        />

        <SectionPanel
          title="Whale features"
          fields={[
            { name: "whale_buy_1m", rawValue: "67,567", rawClass: "text-zinc-200", normValue: "+1.90", normClass: "text-emerald-400" },
            { name: "whale_sell_1m", rawValue: "0.085", rawClass: "text-zinc-200", normValue: "-0.31", normClass: "text-rose-400" },
            { name: "whale_bias", rawValue: "0.012", rawClass: "text-zinc-200", normValue: "+0.55", normClass: "text-emerald-400" },
          ]}
        />
      </div>
    </div>
  );
}
