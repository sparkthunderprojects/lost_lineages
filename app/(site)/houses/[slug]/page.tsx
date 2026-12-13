import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HOUSES, type HouseId } from "@/lib/data";
import { HOUSE_LORE } from "@/lib/lore";
import { PageHero } from "@/components/site/PageHero";
import { StatBars } from "@/components/site/StatBars";
import { JsonLd } from "@/components/site/JsonLd";
import { abs } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return HOUSES.map((h) => ({ slug: h.id })); }
type P = { params: Promise<{ slug: string }> };
const find = (slug: string) => HOUSES.find((h) => h.id === slug);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const h = find((await params).slug); if (!h) return {};
  return { title: `House ${h.name}: ${h.epithet}`, description: `${h.motto} ${h.blurb}`, alternates: { canonical: `/houses/${h.id}` }, openGraph: { images: [{ url: h.art ?? h.avatar, alt: `House ${h.name}` }] } };
}

export default async function HousePage({ params }: P) {
  const h = find((await params).slug); if (!h) notFound();
  const i = HOUSES.findIndex((x) => x.id === h.id);
  const prev = HOUSES[(i + HOUSES.length - 1) % HOUSES.length], next = HOUSES[(i + 1) % HOUSES.length];
  return (
    <>
      <PageHero trail={[{ name: "Houses", href: "/houses" }, { name: `House ${h.name}`, href: `/houses/${h.id}` }]} eyebrow={h.epithet} title={`House ${h.name}`} intro={h.motto} art={h.art ?? h.avatar} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: `House ${h.name}: ${h.epithet}`, description: h.blurb, image: abs(h.art ?? h.avatar), mainEntityOfPage: abs(`/houses/${h.id}`), publisher: { "@type": "Organization", name: "Roll Combat" } }} />
      <div className="container-page section-pad">
        <article className="grid gap-10 lg:grid-cols-[minmax(220px,340px)_1fr] lg:gap-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={h.art ?? h.avatar} alt={`House ${h.name} card`} width={400} height={h.art ? 560 : 400} className="ll-card mx-auto w-full max-w-[340px] self-start" />
          <div className="ll-prose min-w-0">
            {HOUSE_LORE[h.id as HouseId].map((p, k) => <p key={k} className="max-w-2xl text-lg">{p}</p>)}
            <h2 className="section-title mt-10">Stats</h2>
            <p className="mt-5 text-muted-foreground">Core Stat: <b className="text-gold">{h.core}</b>. Starting Progenitors: <b className="text-foreground">{h.startingProgenitors}</b>.</p>
            <StatBars stats={h.stats} core={h.core} />
            <div className="mt-8 flex flex-wrap gap-4"><Link className="btn-gold" href="/table">Play as House {h.name}</Link><Link className="btn-steel" href="/rules/houses">House rules</Link></div>
          </div>
        </article>
        <nav className="mt-14 flex justify-between gap-4 border-t border-border pt-5 font-display text-sm uppercase tracking-wider" aria-label="Other Houses">
          <Link href={`/houses/${prev.id}`} className="hover:text-gold">← House {prev.name}</Link>
          <Link href={`/houses/${next.id}`} className="hover:text-gold">House {next.name} →</Link>
        </nav>
      </div>
    </>
  );
}
