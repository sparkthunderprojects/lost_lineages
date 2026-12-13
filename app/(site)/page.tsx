import Link from "next/link";
import { DECKS, HOUSES } from "@/lib/data";
import { GAME_TYPES } from "@/lib/lore";
import { JsonLd } from "@/components/site/JsonLd";
import { SITE_NAME, SITE_URL, TAGLINE, abs } from "@/lib/site";

export const metadata = { title: { absolute: "Lost Lineages: a supernatural card game of rival Houses" }, description: TAGLINE, alternates: { canonical: "/" } };

const FAN = [["bathory", -18, 14], ["bishop", -9, 4], ["caine", 0, 0], ["faelad", 9, 4], ["pendragon", 18, 14]] as const;
const ROUND = [
  ["Draw", "On your turn, draw the top Verdict card and read the event aloud."],
  ["Decide", "Choose, roll a d6 and check the Tome of Shadows. Your Stats rise and fall with every result."],
  ["Roleplay", "The next player plays the Rival. Bring your Progenitor to life, or just read the card."],
  ["Pass", "When everyone has played, draw an Omen and begin a new round."],
] as const;

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
        { "@type": "Game", name: SITE_NAME, description: TAGLINE, url: SITE_URL, numberOfPlayers: { "@type": "QuantitativeValue", minValue: 1, maxValue: 6 }, image: abs("/art/caine.jpg") },
      ] }} />
      <section className="hero-s">
        <div className="heroCards" aria-hidden>{FAN.map(([n, r, y]) => <img key={n} src={`/art/${n}.jpg`} alt="" width={400} height={560} style={{ ["--r" as string]: r, ["--y" as string]: y }} />)}</div>
        <p className="eyebrow">Knightverge presents</p>
        <h1 className="title">Lost Lineages</h1>
        <p className="lede">The ruling House has fallen. Six opportunistic families line up to take their place as the Dark Regent, Sovereign of the Shadows, by any means necessary.</p>
        <div className="actions"><Link className="btn primary" href="/table">Take your seat</Link><Link className="btn" href="/how-to-play">How to play</Link></div>
        <p className="eyebrow soft">Prototype · 1 to 6 players · play it in your browser</p>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="h2">A round of Lost Lineages</h2>
          <p className="kicker">Lead a lineage of Progenitors. Every card pushes your Stats, your House and your luck.</p>
          <ol className="steps">{ROUND.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section className="wrap">
        <div className="sechead"><h2 className="h2">Six Houses</h2><Link href="/houses" className="more">All Houses</Link></div>
        <ul className="cardgrid">
          {HOUSES.map((h) => (
            <li key={h.id}><Link href={`/houses/${h.id}`} className="tile">
              <span className="tileimg">{h.art ? <img src={h.art} alt="" width={400} height={560} loading="lazy" /> : <img src={h.avatar} alt="" width={160} height={160} loading="lazy" />}</span>
              <span className="tilebody"><b>House {h.name}</b><em>{h.epithet}</em><span>{h.motto}</span></span>
            </Link></li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sechead"><h2 className="h2">Three ways to play</h2><Link href="/game-types" className="more">Game types</Link></div>
          <ul className="trip">{GAME_TYPES.map((g) => <li key={g.id} className="frame"><h3>{g.name}</h3><p>{g.how}</p></li>)}</ul>
        </div>
      </section>

      <section className="wrap">
        <div className="sechead"><h2 className="h2">Five decks of fate</h2><Link href="/cards" className="more">All cards</Link></div>
        <ul className="decks-row">{DECKS.map((d) => (
          <li key={d.id}><Link href={`/cards/${d.id}`}><img src={d.back} alt="" width={400} height={560} loading="lazy" /><b>{d.label}</b><span>{d.note}</span></Link></li>
        ))}</ul>
      </section>

      <section className="cta">
        <h2 className="h2">The crown is empty</h2>
        <p className="lede">Pick a House, draw a card and see how long you hold the throne.</p>
        <div className="actions"><Link className="btn primary" href="/table">Play the table</Link></div>
      </section>
    </>
  );
}
