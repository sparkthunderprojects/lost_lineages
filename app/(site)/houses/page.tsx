import Link from "next/link";
import type { Metadata } from "next";
import { HOUSES } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";
import { StatBars } from "@/components/site/StatBars";

export const metadata: Metadata = { title: "The six Houses", description: "Meet the six Houses of Lost Lineages: Báthory, Bishop, Caine, Cleary, Fáelad and Pendragon. Each has its own talents, flaws and core Stat.", alternates: { canonical: "/houses" } };

export default function Houses() {
  return (
    <>
      <PageHero trail={[{ name: "Houses", href: "/houses" }]} eyebrow="Choose your lineage" title="The six Houses" intro="Clans of vampires, werewolves, mages, demons, shapeshifters and dragons. Each House is strong in one Stat and weak in another, with +3, +2, +1, -1, -2 and -3 spread across the six." art="/art/caine.jpg" />
      <div className="container-page section-pad">
        <ul className="grid gap-6">
          {HOUSES.map((h) => (
            <li key={h.id} className="frame frame-gold-edge grid gap-6 p-5 sm:grid-cols-[200px_1fr] sm:p-6">
              <Link href={`/houses/${h.id}`} aria-label={`House ${h.name}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.art ?? h.avatar} alt="" width={400} height={560} loading="lazy" className="ll-card aspect-[5/7] w-full object-cover" />
              </Link>
              <div className="min-w-0">
                <h2 className="text-3xl font-semibold"><Link href={`/houses/${h.id}`} className="hover:text-gold">House {h.name}</Link></h2>
                <p className="mt-1 text-muted-foreground">{h.epithet} · <em>{h.motto}</em></p>
                <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{h.blurb}</p>
                <StatBars stats={h.stats} core={h.core} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
