import Link from "next/link";

const PAGES = [
  {
    href: "/tape-reading",
    title: "Tape Reading",
    description:
      "Real-time tape — features, delta panels, velocity, context flags, pattern signals, whale flow.",
  },
  {
    href: "/fair-value-gap",
    title: "Fair Value Gap",
    description:
      "Multi-timeframe chart grid with macro context bar and zone ranking table.",
  },
  {
    href: "/supply-demand",
    title: "Supply / Demand",
    description:
      "Signal reasoning engine, donut grade, and supply/demand zone tables across timeframes.",
  },
  {
    href: "/market-structures",
    title: "Market Structures",
    description:
      "Per-timeframe uptrend / down trend / consolidation tables, trend summary graph, and structure event timeline.",
  },
  {
    href: "/heat-map",
    title: "Heat Map",
    description:
      "Liquidity threshold heatmap with view-type swatches and a wide per-minute feature table.",
  },
  {
    href: "/volume-footprint",
    title: "Volume Footprint",
    description:
      "Per-minute footprint heatmap — POC, VAH/VAL, delta, imbalance, absorption, and migration metrics.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-black text-zinc-300 font-mono">
      <header className="flex items-center h-9 border-b border-zinc-800 bg-black px-3">
        <span className="text-emerald-400 text-sm mr-1.5">▲</span>
        <span className="text-[11px] font-semibold tracking-wider text-zinc-100">
          THERON
        </span>
        <span className="text-[10px] text-zinc-500 ml-1">v0.1</span>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-zinc-100 text-lg font-semibold tracking-wide mb-1">
          UI Pages
        </h1>
        <p className="text-[11px] text-zinc-500 mb-8">
          Choose a screen to preview.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PAGES.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="block border border-zinc-800 hover:border-emerald-500/60 bg-zinc-950/60 p-4 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] text-zinc-100 font-semibold">
                    {p.title}
                  </span>
                  <span className="text-emerald-400 text-xs">→</span>
                </div>
                <div className="text-[10px] text-zinc-500 leading-relaxed">
                  {p.description}
                </div>
                <div className="text-[10px] text-zinc-600 mt-2">{p.href}</div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
