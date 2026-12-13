import Link from "next/link";
import type { Metadata } from "next";
import { HOUSES } from "@/lib/data";
import { Crumbs } from "@/components/site/Crumbs";
import { StatBars } from "@/components/site/StatBars";

export const metadata: Metadata = { title: "The six Houses", description: "Meet the six Houses of Lost Lineages: Báthory, Bishop, Caine, Cleary, Fáelad and Pendragon. Each has its own talents, flaws and core Stat.", alternates: { canonical: "/houses" } };

export default function Houses() {
  return (
    <div className="wrap page">
      <Crumbs trail={[{ name: "Houses", href: "/houses" }]} />
      <h1 className="h1">The six Houses</h1>
      <p className="kicker">Clans of vampires, werewolves, mages, demons, shapeshifters and dragons. Each House is strong in one Stat and weak in another, with +3, +2, +1, -1, -2 and -3 spread across the six.</p>
      <ul className="housegrid">
        {HOUSES.map((h) => (
          <li key={h.id} className="frame hbox">
            <Link href={`/houses/${h.id}`} className="himg" aria-label={`House ${h.name}`}><img src={h.art ?? h.avatar} alt="" width={400} height={h.art ? 560 : 400} loading="lazy" /></Link>
            <div>
              <h2><Link href={`/houses/${h.id}`}>House {h.name}</Link></h2>
              <p className="dim">{h.epithet} · <em>{h.motto}</em></p>
              <p>{h.blurb}</p>
              <StatBars stats={h.stats} core={h.core} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
