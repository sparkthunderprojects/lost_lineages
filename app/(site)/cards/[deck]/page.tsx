import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CARDS, DECKS, type DeckId } from "@/lib/data";
import { DECK_PAGE, DECK_RULE } from "@/lib/lore";
import { RULES } from "@/lib/rules";
import { Crumbs } from "@/components/site/Crumbs";

export const dynamicParams = false;
export function generateStaticParams() { return DECKS.map((d) => ({ deck: d.id })); }
type P = { params: Promise<{ deck: string }> };
const find = (id: string) => DECKS.find((d) => d.id === id);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = find((await params).deck); if (!d) return {};
  return { title: DECK_PAGE[d.id].title, description: `${DECK_PAGE[d.id].tagline} ${d.note}`, alternates: { canonical: `/cards/${d.id}` } };
}

export default async function DeckPage({ params }: P) {
  const d = find((await params).deck); if (!d) notFound();
  const id = d.id as DeckId;
  const rule = RULES.find((r) => r.id === DECK_RULE[id])!;
  const cards = CARDS.filter((c) => c.deck === id);
  return (
    <div className="wrap page">
      <Crumbs trail={[{ name: "Cards", href: "/cards" }, { name: DECK_PAGE[id].title, href: `/cards/${id}` }]} />
      <h1 className="h1">{DECK_PAGE[id].title}</h1>
      <p className="kicker">{DECK_PAGE[id].tagline}</p>
      <div className="prose narrow">{rule.body.map((p, i) => <p key={i}>{p}</p>)}<p><Link href={`/rules/${rule.id}`}>Full rule: {rule.title}</Link></p></div>
      <h2 className="h2">Sample cards</h2>
      <ul className="cardgrid small">
        {cards.map((c) => (
          <li key={c.id} className="samp">
            {c.art ? <img src={c.art} alt={c.title} width={400} height={560} loading="lazy" /> : <div className="cf gen" data-deck={c.deck}><div className="tx"><h3>{c.title}</h3><p>{c.text}</p></div></div>}
            <b>{c.title}</b>
          </li>
        ))}
      </ul>
      <p className="dim">These are draft sample cards from the prototype. The full decks are still being written.</p>
      <div className="actions left"><Link className="btn primary" href="/table">Draw one at the table</Link></div>
    </div>
  );
}
