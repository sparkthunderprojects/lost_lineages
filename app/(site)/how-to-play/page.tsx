import Link from "next/link";
import type { Metadata } from "next";
import { RULES } from "@/lib/rules";
import { Crumbs } from "@/components/site/Crumbs";
import { JsonLd } from "@/components/site/JsonLd";

export const metadata: Metadata = { title: "How to play", description: "Learn Lost Lineages in a few minutes: set up your House, draw Event cards, roll a d6, check the Tome of Shadows and pass to the next player.", alternates: { canonical: "/how-to-play" } };

export default function HowToPlay() {
  const setup = RULES.find((r) => r.id === "setup")!, play = RULES.find((r) => r.id === "how-to-play")!;
  return (
    <div className="wrap page">
      <Crumbs trail={[{ name: "How to play", href: "/how-to-play" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "HowTo", name: "How to play Lost Lineages", step: [...setup.body, ...play.body].map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) }} />
      <h1 className="h1">How to play</h1>
      <p className="kicker">Lead a lineage of Progenitors to victory or ruin. Each round, players take turns drawing Event cards and reacting with their Stats and a little Roleplay.</p>
      <div className="prose narrow">
        <h2 className="h2">Setup</h2>{setup.body.map((p, i) => <p key={i}>{p}</p>)}
        <h2 className="h2">On your turn</h2>{play.body.map((p, i) => <p key={i}>{p}</p>)}
        <aside className="frame example"><h3>Example</h3><p>Player 1 draws the Verdict card <em>The Contract</em>. Player 2 can read out the flavour text, or play the Rival and improvise a scene with Player 1, then give them the options and check the Tome of Shadows for the result.</p></aside>
        <h2 className="h2">Going further</h2>
        <p>Read about the <Link href="/rules/stats">six Stats</Link>, meet the <Link href="/houses">Houses</Link>, learn the <Link href="/cards">card decks</Link>, or choose a <Link href="/game-types">game type</Link>.</p>
      </div>
      <div className="actions left"><Link className="btn primary" href="/table">Try it at the table</Link></div>
    </div>
  );
}
