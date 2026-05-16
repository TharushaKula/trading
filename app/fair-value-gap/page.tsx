import type { ReactNode } from "react";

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
    </header>
  );
}

function StatCard({
  label,
  value,
  valueClass = "text-zinc-100",
  sub,
  subClass = "text-zinc-500",
  children,
}: {
  label: string;
  value?: string;
  valueClass?: string;
  sub?: string;
  subClass?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border border-zinc-800 bg-zinc-950/60 px-3 py-2 flex flex-col gap-1">
      <span className="text-[10px] text-zinc-400">{label}</span>
      {children ?? (
        <>
          <span className={`text-[13px] font-semibold ${valueClass}`}>
            {value}
          </span>
          {sub && <span className={`text-[10px] ${subClass}`}>{sub}</span>}
        </>
      )}
    </div>
  );
}

function MLPredictionCard() {
  return (
    <div className="border border-zinc-800 bg-zinc-950/60 px-3 py-2 flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-zinc-400">ML Prediction</span>
        <span className="text-[11px] text-amber-400 font-semibold">Bearish</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-zinc-800 overflow-hidden rounded-sm">
          <div className="h-full bg-amber-400" style={{ width: "73%" }} />
        </div>
        <span className="text-[10px] text-zinc-500">73%</span>
      </div>
    </div>
  );
}

function ChartBlank({ className = "" }: { className?: string }) {
  return (
    <div
      className={`border border-zinc-800 bg-[#0a0f1a] ${className}`.trim()}
    />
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
  range: string;
  dir: "BULL" | "BEAR";
  timeframes: string;
  score: number;
  klass: "EXTREME" | "SOLID" | "ACCEPT" | "SKIP";
  ob: "Y" | "N";
  bsl: "Y" | "N";
  touches: number;
  mitig: string;
  ce: "Y" | "N";
  freshness: string;
  api: string;
};

const ZONE_ROWS: ZoneRow[] = [
  { range: "73,760 - 74,550", dir: "BEAR", timeframes: "5m 15m 30m 1h", score: 320, klass: "EXTREME", ob: "Y", bsl: "Y", touches: 1, mitig: "15%", ce: "N", freshness: "0.92", api: "zone [0]" },
  { range: "72,920 - 73,040", dir: "BEAR", timeframes: "4h 15m", score: 320, klass: "SOLID", ob: "N", bsl: "N", touches: 1, mitig: "10%", ce: "N", freshness: "0.88", api: "zone [1]" },
  { range: "73,350 - 73,480", dir: "BEAR", timeframes: "1h 15m", score: 68, klass: "ACCEPT", ob: "N", bsl: "Y", touches: 2, mitig: "45%", ce: "Y", freshness: "0.65", api: "zone [2]" },
  { range: "72,400 - 72,500", dir: "BEAR", timeframes: "5m 15m 30m 1h", score: 34, klass: "ACCEPT", ob: "Y", bsl: "N", touches: 0, mitig: "0%", ce: "Y", freshness: "0.92", api: "zone [3]" },
  { range: "73,760 - 74,550", dir: "BULL", timeframes: "1h 15m", score: 110, klass: "EXTREME", ob: "N", bsl: "N", touches: 1, mitig: "10%", ce: "Y", freshness: "0.92", api: "zone [4]" },
  { range: "73,350 - 73,480", dir: "BEAR", timeframes: "15m", score: 68, klass: "ACCEPT", ob: "N", bsl: "Y", touches: 2, mitig: "0%", ce: "Y", freshness: "0.65", api: "zone [5]" },
  { range: "74,200 - 74,350", dir: "BULL", timeframes: "1h", score: 55, klass: "SKIP", ob: "N", bsl: "N", touches: 3, mitig: "62%", ce: "N", freshness: "0.31", api: "zone [6]" },
  { range: "74,200 - 74,350", dir: "BEAR", timeframes: "15m", score: 34, klass: "SKIP", ob: "N", bsl: "N", touches: 3, mitig: "62%", ce: "Y", freshness: "0.31", api: "zone [7]" },
];

function ClassPill({ klass }: { klass: ZoneRow["klass"] }) {
  const map = {
    EXTREME: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
    SOLID: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
    ACCEPT: "bg-amber-500/15 text-amber-400 border-amber-500/40",
    SKIP: "bg-rose-500/15 text-rose-400 border-rose-500/40",
  } as const;
  return (
    <span
      className={`inline-block px-2 py-[1px] text-[9px] tracking-wider border ${map[klass]}`}
    >
      {klass}
    </span>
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

function ZoneRankingTable({ title = "1 Min - Zone Ranking Table" }: { title?: string }) {
  const headers = [
    "Price Range", "DIR", "Time Frames", "Score", "Class",
    "OB", "BSL", "Touches", "Mitig%", "CE", "Freshness", "API fields",
  ];
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title={title} />
      <div className="grid grid-cols-[1.4fr_0.6fr_1.4fr_0.6fr_0.9fr_0.4fr_0.4fr_0.6fr_0.6fr_0.4fr_0.8fr_0.8fr] text-[10px]">
        {headers.map((h) => (
          <div key={h} className="px-3 py-2 text-zinc-500 border-b border-zinc-900">
            {h}
          </div>
        ))}
        {ZONE_ROWS.map((row, i) => (
          <Row key={i} row={row} />
        ))}
      </div>
    </section>
  );
}

function SmallZoneTable({ title }: { title: string }) {
  const headers = ["Price Range", "DIR", "Time Frames", "Score", "Class", "OB"];
  return (
    <section className="border border-zinc-800 bg-black/60">
      <PanelHeader title={title} />
      <div className="grid grid-cols-[1.4fr_0.6fr_1.4fr_0.6fr_0.9fr_0.4fr] text-[10px]">
        {headers.map((h) => (
          <div key={h} className="px-3 py-2 text-zinc-500 border-b border-zinc-900">
            {h}
          </div>
        ))}
        {ZONE_ROWS.map((row, i) => (
          <SmallRow key={i} row={row} />
        ))}
      </div>
      <div className="h-1 mx-3 mb-1 mt-0.5 bg-zinc-800 rounded-sm overflow-hidden">
        <div className="h-full bg-zinc-700 w-1/4" />
      </div>
    </section>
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

function Row({ row }: { row: ZoneRow }) {
  const dirClass = row.dir === "BEAR" ? "text-rose-400" : "text-emerald-400";
  return (
    <>
      <Cell className="text-zinc-200">{row.range}</Cell>
      <Cell className={dirClass}>{row.dir}</Cell>
      <Cell className="text-zinc-400">{row.timeframes}</Cell>
      <Cell className="text-zinc-200">{row.score}</Cell>
      <Cell><ClassPill klass={row.klass} /></Cell>
      <Cell className={row.ob === "Y" ? "text-emerald-400" : "text-zinc-500"}>{row.ob}</Cell>
      <Cell className={row.bsl === "Y" ? "text-emerald-400" : "text-zinc-500"}>{row.bsl}</Cell>
      <Cell className="text-zinc-200">{row.touches}</Cell>
      <Cell className="text-zinc-200">{row.mitig}</Cell>
      <Cell className={row.ce === "Y" ? "text-emerald-400" : "text-zinc-500"}>{row.ce}</Cell>
      <Cell className="text-zinc-200">{row.freshness}</Cell>
      <Cell className="text-zinc-500">{row.api}</Cell>
    </>
  );
}

function SmallRow({ row }: { row: ZoneRow }) {
  const dirClass = row.dir === "BEAR" ? "text-rose-400" : "text-emerald-400";
  return (
    <>
      <Cell className="text-zinc-200">{row.range}</Cell>
      <Cell className={dirClass}>{row.dir}</Cell>
      <Cell className="text-zinc-400">{row.timeframes}</Cell>
      <Cell className="text-zinc-200">{row.score}</Cell>
      <Cell><ClassPill klass={row.klass} /></Cell>
      <Cell className={row.ob === "Y" ? "text-emerald-400" : "text-zinc-500"}>{row.ob}</Cell>
    </>
  );
}

export default function FairValueGap() {
  return (
    <div className="min-h-screen w-full bg-black text-zinc-300 font-mono text-[11px]">
      <TopHeader />

      <div className="p-2 space-y-2">
        <div className="grid grid-cols-7 gap-2">
          <StatCard label="Price" value="$73,586.40" valueClass="text-emerald-400" sub="-0.32% 1h" />
          <StatCard label="Funding Rate" value="-0.0028%" valueClass="text-rose-400" sub="mildly _negatrve" />
          <StatCard label="OI Change 1Hr" value="+2.3%" valueClass="text-emerald-400" sub="building" />
          <StatCard label="LIS Ratio" value="2.34" valueClass="text-emerald-400" sub="longs heavy" />
          <StatCard label="Sessions" value="LONDON" valueClass="text-emerald-400" sub="Active" />
          <StatCard label="Spread" valueClass="text-emerald-400" sub="0.83x Avg">
            <span className="text-[13px] font-semibold">
              <span className="text-emerald-400">$0.10</span>{" "}
              <span className="text-zinc-400 text-[11px] font-normal">(normal)</span>
            </span>
            <span className="text-[10px] text-zinc-500">0.83x Avg</span>
          </StatCard>
          <MLPredictionCard />
        </div>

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

        <ZoneRankingTable />

        <div className="grid grid-cols-3 gap-2">
          <SmallZoneTable title="5 Min - Zone Ranking Table" />
          <SmallZoneTable title="15 Min - Zone Ranking Table" />
          <SmallZoneTable title="30 Min - Zone Ranking Table" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <SmallZoneTable title="1 Hr - Zone Ranking Table" />
          <SmallZoneTable title="4 Hr - Zone Ranking Table" />
          <SmallZoneTable title="1 Day - Zone Ranking Table" />
        </div>
      </div>
    </div>
  );
}
