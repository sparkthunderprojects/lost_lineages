import Link from "next/link";
import { HOUSES } from "@/lib/data";
import { NAV, SITE_NAME, TAGLINE } from "@/lib/site";
export function Footer() {
  return (
    <footer className="sf">
      <div className="sf-in">
        <div><p className="logo">Lost <span>Lineages</span></p><p className="dim">{TAGLINE}</p><p className="dim small">A Knightverge game by Roll Combat. Prototype: card text and numbers are draft.</p></div>
        <div><h2>Explore</h2>{NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/table">Play the table</Link></div>
        <div><h2>Houses</h2>{HOUSES.map((h) => <Link key={h.id} href={`/houses/${h.id}`}>House {h.name}</Link>)}</div>
      </div>
      <p className="sf-base">© {new Date().getUTCFullYear()} {SITE_NAME}. All rights reserved.</p>
    </footer>
  );
}
