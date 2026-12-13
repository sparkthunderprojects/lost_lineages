import Link from "next/link";
import type { Metadata } from "next";
import { CARDS, DECKS } from "@/lib/data";
import { DECK_PAGE } from "@/lib/lore";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "Event cards", description: "Verdict, Omen, Duel, Antique and Lineage: the five decks of Event cards that drive every round of Lost Lineages.", alternates: { canonical: "/cards" } };

export default function Cards() {
  return (
    <>
      <PageHero trail={[{ name: "Cards", href: "/cards" }]} eyebrow="What you will draw" title="Event cards" intro="Event cards trigger choices, affect your Stats, add or remove Progenitors, grant items and add complications that affect all players. Some need the Tome of Shadows to resolve." art="/art/the-hunter.jpg" />
      <div className="container-page section-pad">
        <ul className="grid gap-6">
          {DECKS.map((d) => {
            const sample = CARDS.filter((c) => c.deck === d.id && c.art);
            return (
              <li key={d.id} className="frame frame-gold-edge grid gap-6 p-5 sm:grid-cols-[200px_1fr] sm:p-6">
                <Link href={`/cards/${d.id}`} aria-label={DECK_PAGE[d.id].title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.back} alt="" width={400} height={560} loading="lazy" className="ll-card aspect-[5/7] w-full object-cover" />
                </Link>
                <div className="min-w-0">
                  <h2 className="text-3xl font-semibold"><Link href={`/cards/${d.id}`} className="hover:text-gold">{DECK_PAGE[d.id].title}</Link></h2>
                  <p className="mt-2 text-lg text-foreground/90">{DECK_PAGE[d.id].tagline}</p>
                  <p className="mt-2 text-muted-foreground">{sample.length ? `Sample: ${sample.map((c) => c.title).join(", ")}` : "Sample cards coming soon."}</p>
                  <Link className="mt-5 inline-flex font-display text-sm uppercase tracking-wider text-gold hover:underline" href={`/cards/${d.id}`}>Read the rules for {d.label.toLowerCase()} cards →</Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
