import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CARDS, DECKS, type DeckId } from "@/lib/data";
import { DECK_PAGE, DECK_RULE } from "@/lib/lore";
import { RULES } from "@/lib/rules";
import { PageHero } from "@/components/site/PageHero";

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
    <>
      <PageHero trail={[{ name: "Cards", href: "/cards" }, { name: DECK_PAGE[id].title, href: `/cards/${id}` }]} eyebrow="Deck" title={DECK_PAGE[id].title} intro={DECK_PAGE[id].tagline} art={d.back} />
      <div className="container-page section-pad">
        <div className="ll-prose max-w-3xl text-lg">{rule.body.map((p, i) => <p key={i}>{p}</p>)}<p><Link href={`/rules/${rule.id}`}>Full rule: {rule.title}</Link></p></div>
        <h2 className="section-title mt-12">Sample cards</h2>
        <ul className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4 xl:grid-cols-5">
          {cards.map((c) => (
            <li key={c.id} className="flex flex-col gap-2">
              {c.art ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={c.art} alt={c.title} width={400} height={560} loading="lazy" className="ll-card aspect-[5/7] w-full object-cover" /> : <div className="cf gen ll-card flex aspect-[5/7] flex-col justify-end bg-gradient-to-b from-[#1b2a3a] to-[#0b1018] p-4 text-center"><h3 className="text-lg">{c.title}</h3><p className="mt-1 text-sm text-muted-foreground">{c.text}</p></div>}
              <b className="font-display uppercase tracking-wide">{c.title}</b>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted-foreground">These are draft sample cards from the prototype. The full decks are still being written.</p>
        <p className="mt-8"><Link className="btn-gold" href="/table">Draw one at the table</Link></p>
      </div>
    </>
  );
}
