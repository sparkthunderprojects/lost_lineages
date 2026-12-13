import Link from "next/link";
import type { Metadata } from "next";
import { GAME_TYPES } from "@/lib/lore";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "Game types", description: "Play Lost Lineages competitively, cooperatively or solo. Each version has different win conditions.", alternates: { canonical: "/game-types" } };

export default function GameTypes() {
  return (
    <>
      <PageHero trail={[{ name: "Game types", href: "/game-types" }]} eyebrow="Three ways to play" title="Game types" intro="Play competitively, cooperatively or solo. Each version has different win conditions." />
      <div className="container-page section-pad">
        <div className="grid gap-5">
          {GAME_TYPES.map((g) => (
            <article key={g.id} id={g.id} className="frame frame-gold-edge p-6 sm:p-8">
              <h2 className="text-4xl font-semibold">{g.name}</h2>
              <p className="mt-1 text-gold">{g.how}</p>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/90">{g.body}</p>
              <p className="mt-4 border-t border-border pt-4"><b className="font-display uppercase tracking-wider text-gold">To win</b> <span className="text-foreground/90">{g.win}</span></p>
            </article>
          ))}
        </div>
        <p className="mt-8"><Link className="btn-gold" href="/table">Start a game</Link></p>
      </div>
    </>
  );
}
