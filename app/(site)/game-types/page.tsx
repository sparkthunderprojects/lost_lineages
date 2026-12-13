import Link from "next/link";
import type { Metadata } from "next";
import { GAME_TYPES } from "@/lib/lore";
import { Crumbs } from "@/components/site/Crumbs";

export const metadata: Metadata = { title: "Game types", description: "Play Lost Lineages competitively, cooperatively or solo. Each version has different win conditions.", alternates: { canonical: "/game-types" } };

export default function GameTypes() {
  return (
    <div className="wrap page">
      <Crumbs trail={[{ name: "Game types", href: "/game-types" }]} />
      <h1 className="h1">Game types</h1>
      <p className="kicker">Play competitively, cooperatively or solo. Each version has different win conditions.</p>
      <ul className="trip big">
        {GAME_TYPES.map((g) => (
          <li key={g.id} id={g.id} className="frame"><h2>{g.name}</h2><p className="dim">{g.how}</p><p>{g.body}</p><p className="win"><b>To win:</b> {g.win}</p></li>
        ))}
      </ul>
      <div className="actions left"><Link className="btn primary" href="/table">Start a game</Link></div>
    </div>
  );
}
