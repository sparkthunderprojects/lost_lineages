import { STATS, type StatBlock } from "@/lib/data";
export function StatBars({ stats, core }: { stats: StatBlock; core?: string }) {
  return (
    <ul className="bars" aria-label="Stats">
      {STATS.map((s) => {
        const v = stats[s];
        return (
          <li key={s} className={s === core ? "core" : ""}>
            <span>{s}{s === core ? " (core)" : ""}</span>
            <div className="track" aria-hidden><i className={v < 0 ? "neg" : "pos"} style={{ width: `${Math.abs(v) / 3 * 50}%`, [v < 0 ? "right" : "left"]: "50%" } as React.CSSProperties} /></div>
            <b className={v < 0 ? "neg" : "pos"}>{v > 0 ? "+" : ""}{v}</b>
          </li>
        );
      })}
    </ul>
  );
}
