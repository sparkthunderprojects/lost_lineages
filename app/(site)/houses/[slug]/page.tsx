import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HOUSES, type HouseId } from "@/lib/data";
import { HOUSE_LORE } from "@/lib/lore";
import { Crumbs } from "@/components/site/Crumbs";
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
    <div className="wrap page">
      <Crumbs trail={[{ name: "Houses", href: "/houses" }, { name: `House ${h.name}`, href: `/houses/${h.id}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: `House ${h.name}: ${h.epithet}`, description: h.blurb, image: abs(h.art ?? h.avatar), mainEntityOfPage: abs(`/houses/${h.id}`), publisher: { "@type": "Organization", name: "Roll Combat" } }} />
      <article className="detail">
        <div className="dimg"><img src={h.art ?? h.avatar} alt={`House ${h.name} card`} width={400} height={h.art ? 560 : 400} /></div>
        <div>
          <p className="eyebrow left">{h.epithet}</p>
          <h1 className="h1">House {h.name}</h1>
          <p className="motto">{h.motto}</p>
          {HOUSE_LORE[h.id as HouseId].map((p, k) => <p key={k}>{p}</p>)}
          <h2 className="h3">Stats</h2>
          <p className="dim">Core Stat: <b>{h.core}</b>. Starting Progenitors: <b>{h.startingProgenitors}</b>.</p>
          <StatBars stats={h.stats} core={h.core} />
          <div className="actions left"><Link className="btn primary" href="/table">Play as House {h.name}</Link><Link className="btn" href="/rules/houses">House rules</Link></div>
        </div>
      </article>
      <nav className="pn" aria-label="Other Houses">
        <Link href={`/houses/${prev.id}`}>← House {prev.name}</Link>
        <Link href={`/houses/${next.id}`}>House {next.name} →</Link>
      </nav>
    </div>
  );
}
