import Link from "next/link";
import { NAV, SITE_NAME } from "@/lib/site";
export function Header() {
  return (
    <header className="sh">
      <div className="sh-in">
        <Link href="/" className="logo" aria-label={`${SITE_NAME} home`}>Lost <span>Lineages</span></Link>
        <nav className="dnav" aria-label="Main">{NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
        <Link href="/table" className="btn primary sh-cta">Play</Link>
        <details className="mnav">
          <summary aria-label="Open menu"><span /><span /><span /></summary>
          <nav aria-label="Mobile">{NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/table">Play the table</Link></nav>
        </details>
      </div>
    </header>
  );
}
