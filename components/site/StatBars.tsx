import { STATS, type StatBlock } from "@/lib/data";
export function StatBars({ stats, core }: { stats: StatBlock; core?: string }) {
  return (
    <ul className="mt-4 grid max-w-md gap-2.5" aria-label="Stats">
      {STATS.map((s) => {
        const v = stats[s];
        return (
          <li key={s} className="grid grid-cols-[110px_1fr_36px] items-center gap-3 font-display text-xs uppercase tracking-[0.14em]">
            <span className={s === core ? "text-gold" : "text-foreground/85"}>{s}{s === core ? " ★" : ""}</span>
            <div className="ll-track" aria-hidden><i className={v < 0 ? "neg" : "pos"} style={{ width: `${(Math.abs(v) / 3) * 50}%`, [v < 0 ? "right" : "left"]: "50%" } as React.CSSProperties} /></div>
            <b className={`text-right text-base ${v < 0 ? "text-[#e0786f]" : "text-[#7fcf94]"}`}>{v > 0 ? "+" : ""}{v}</b>
          </li>
        );
      })}
    </ul>
  );
}
