import Link from "next/link";
export default function Home() {
  return (
    <main className="setup"><div className="setup-card">
      <h1>Lost Lineages</h1>
      <p className="sub">The ruling House has fallen. Six families line up to become the Dark Regent.</p>
      <p style={{ textAlign: "center", color: "var(--dim)" }}>Prototype table. Pass and play on one screen, 1 to 6 players.</p>
      <div className="actions"><Link className="btn primary" href="/table">Open the table</Link></div>
    </div></main>
  );
}
