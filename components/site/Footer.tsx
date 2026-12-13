import Link from "next/link";
import { HOUSES, DECKS } from "@/lib/data";
import { NAV, SITE_NAME } from "@/lib/site";
import { Wordmark } from "./Wordmark";

const col = "mb-4 font-display text-lg uppercase tracking-wide text-gold";
const lnk = "text-sm text-muted-foreground transition-colors hover:text-gold";
export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-[hsl(216_26%_6%)]">
      <div className="container-page grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Wordmark size="lg" />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">A supernatural card game of rival Houses fighting to become the Dark Regent. Set in the Knightverge universe.</p>
        </div>
        <nav aria-label="Explore"><h3 className={col}>Explore</h3><ul className="grid gap-y-2.5">{NAV.map((n) => <li key={n.href}><Link href={n.href} className={lnk}>{n.label}</Link></li>)}<li><Link href="/table" className={lnk}>Play the table</Link></li></ul></nav>
        <nav aria-label="Houses"><h3 className={col}>Houses</h3><ul className="grid gap-y-2.5">{HOUSES.map((h) => <li key={h.id}><Link href={`/houses/${h.id}`} className={lnk}>House {h.name}</Link></li>)}</ul></nav>
        <nav aria-label="Decks"><h3 className={col}>Decks</h3><ul className="grid gap-y-2.5">{DECKS.map((d) => <li key={d.id}><Link href={`/cards/${d.id}`} className={lnk}>{d.label}</Link></li>)}</ul></nav>
      </div>
      <div className="border-t border-border py-5">
        <div className="container-page space-y-2 text-xs leading-relaxed text-muted-foreground">
          <p>© {new Date().getUTCFullYear()} Roll Combat, a brand of Sparkthunder. All rights reserved.</p>
          <p className="max-w-3xl">{SITE_NAME} is a Knightverge game. This is a prototype: card text and numbers are draft until a balance pass.</p>
        </div>
      </div>
    </footer>
  );
}
