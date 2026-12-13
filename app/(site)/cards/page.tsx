import Link from "next/link";
import type { Metadata } from "next";
import { CARDS, DECKS } from "@/lib/data";
import { DECK_PAGE } from "@/lib/lore";
import { Crumbs } from "@/components/site/Crumbs";

export const metadata: Metadata = { title: "Event cards", description: "Verdict, Omen, Duel, Antique and Lineage: the five decks of Event cards that drive every round of Lost Lineages.", alternates: { canonical: "/cards" } };

export default function Cards() {
  return (
    <div className="wrap page">
      <Crumbs trail={[{ name: "Cards", href: "/cards" }]} />
      <h1 className="h1">Event cards</h1>
      <p className="kicker">Event cards trigger choices, affect your Stats, add or remove Progenitors, grant items and add complications that affect all players. Some need the Tome of Shadows to resolve.</p>
      <ul className="housegrid">
        {DECKS.map((d) => {
          const sample = CARDS.filter((c) => c.deck === d.id && c.art);
          return (
            <li key={d.id} className="frame hbox">
              <Link href={`/cards/${d.id}`} className="himg" aria-label={DECK_PAGE[d.id].title}><img src={d.back} alt="" width={400} height={560} loading="lazy" /></Link>
              <div>
                <h2><Link href={`/cards/${d.id}`}>{DECK_PAGE[d.id].title}</Link></h2>
                <p>{DECK_PAGE[d.id].tagline}</p>
                <p className="dim">{sample.length ? `Sample: ${sample.map((c) => c.title).join(", ")}` : "Sample cards coming soon."}</p>
                <Link className="more" href={`/cards/${d.id}`}>Read the rules for {d.label.toLowerCase()} cards</Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
