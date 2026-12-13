import Link from "next/link";
import type { Metadata } from "next";
import { RULES } from "@/lib/rules";
import { Crumbs } from "@/components/site/Crumbs";

export const metadata: Metadata = { title: "Rules reference", description: "Every Lost Lineages rule in one place: setup, turns, Stats, Houses, Progenitors, Event cards, the Tome of Shadows, Duels, Vaults, Omens and Death.", alternates: { canonical: "/rules" } };

export default function Rules() {
  return (
    <div className="wrap page">
      <Crumbs trail={[{ name: "Rules", href: "/rules" }]} />
      <h1 className="h1">Rules reference</h1>
      <p className="kicker">Draft rules from the first prototype. They will change as the game is balanced.</p>
      <ul className="rulegrid">
        {RULES.map((r) => (
          <li key={r.id}><Link href={`/rules/${r.id}`} className="frame rtile"><h2>{r.title}</h2><p>{r.body[0].length > 130 ? r.body[0].slice(0, 127).trimEnd() + "…" : r.body[0]}</p></Link></li>
        ))}
      </ul>
    </div>
  );
}
