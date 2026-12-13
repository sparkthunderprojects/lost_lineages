import Link from "next/link";
const FAN = [["bathory", -18, 14], ["bishop", -9, 4], ["caine", 0, 0], ["faelad", 9, 4], ["pendragon", 18, 14]] as const;
export default function Home() {
  return (
    <main className="stage"><div className="hero">
      <div className="heroCards" aria-hidden>
        {FAN.map(([n, r, y]) => <img key={n} src={`/art/${n}.jpg`} alt="" style={{ ["--r" as string]: r, ["--y" as string]: y }} />)}
      </div>
      <p className="eyebrow">Knightverge presents</p>
      <h1 className="title">Lost Lineages</h1>
      <p className="lede">The ruling House has fallen. Six families line up to become the Dark Regent, Sovereign of the Shadows, by any means necessary.</p>
      <div className="actions"><Link className="btn primary" href="/table">Take your seat</Link></div>
      <p className="eyebrow" style={{ marginTop: 26 }}>Prototype · 1 to 6 players · pass and play</p>
    </div></main>
  );
}
