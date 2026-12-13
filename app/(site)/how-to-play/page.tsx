import Link from "next/link";
import type { Metadata } from "next";
import { RULES } from "@/lib/rules";
import { PageHero } from "@/components/site/PageHero";
import { JsonLd } from "@/components/site/JsonLd";

export const metadata: Metadata = { title: "How to play", description: "Learn Lost Lineages in a few minutes: set up your House, draw Event cards, roll a d6, check the Tome of Shadows and pass to the next player.", alternates: { canonical: "/how-to-play" } };

export default function HowToPlay() {
  const setup = RULES.find((r) => r.id === "setup")!, play = RULES.find((r) => r.id === "how-to-play")!;
  return (
    <>
      <PageHero trail={[{ name: "How to play", href: "/how-to-play" }]} eyebrow="Learn in minutes" title="How to play" intro="Lead a lineage of Progenitors to victory or ruin. Each round, players take turns drawing Event cards and reacting with their Stats and a little Roleplay." />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "HowTo", name: "How to play Lost Lineages", step: [...setup.body, ...play.body].map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) }} />
      <div className="container-page section-pad">
        <div className="ll-prose max-w-3xl text-lg">
          <h2 className="section-title">Setup</h2><div className="mt-6">{setup.body.map((p, i) => <p key={i}>{p}</p>)}</div>
          <h2 className="section-title mt-12">On your turn</h2><div className="mt-6">{play.body.map((p, i) => <p key={i}>{p}</p>)}</div>
          <aside className="frame frame-gold-edge my-8 p-6"><h3 className="font-display text-xl uppercase tracking-wide text-gold">Example</h3><p className="mt-2 !mb-0">Player 1 draws the Verdict card <em>The Contract</em>. Player 2 can read out the flavour text, or play the Rival and improvise a scene with Player 1, then give them the options and check the Tome of Shadows for the result.</p></aside>
          <h2 className="section-title mt-12">Going further</h2>
          <p className="mt-6">Read about the <Link href="/rules/stats">six Stats</Link>, meet the <Link href="/houses">Houses</Link>, learn the <Link href="/cards">card decks</Link>, or choose a <Link href="/game-types">game type</Link>.</p>
        </div>
        <p className="mt-8"><Link className="btn-gold" href="/table">Try it at the table</Link></p>
      </div>
    </>
  );
}
