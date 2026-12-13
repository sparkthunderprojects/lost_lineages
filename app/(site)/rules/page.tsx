import Link from "next/link";
import type { Metadata } from "next";
import { RULES } from "@/lib/rules";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "Rules reference", description: "Every Lost Lineages rule in one place: setup, turns, Stats, Houses, Progenitors, Event cards, the Tome of Shadows, Duels, Vaults, Omens and Death.", alternates: { canonical: "/rules" } };

export default function Rules() {
  return (
    <>
      <PageHero trail={[{ name: "Rules", href: "/rules" }]} eyebrow="Reference" title="Rules reference" intro="Draft rules from the first prototype. They will change as the game is balanced." />
      <div className="container-page section-pad">
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {RULES.map((r) => (
            <li key={r.id}><Link href={`/rules/${r.id}`} className="frame frame-hover frame-gold-edge block h-full p-6">
              <h2 className="text-2xl font-semibold">{r.title}</h2>
              <p className="mt-2 text-muted-foreground">{r.body[0].length > 130 ? r.body[0].slice(0, 127).trimEnd() + "…" : r.body[0]}</p>
            </Link></li>
          ))}
        </ul>
      </div>
    </>
  );
}
