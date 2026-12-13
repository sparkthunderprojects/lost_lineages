"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV, SITE_NAME } from "@/lib/site";
import { Wordmark } from "./Wordmark";
import { AccountMenu, MobileAccount } from "@/components/auth/AccountMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-background/95 backdrop-blur-md">
      <a href="#main" className="skip-link rounded bg-gold px-3 py-2 text-primary-foreground">Skip to content</a>
      <div className="flex h-[68px] items-stretch">
        <Link href="/" aria-label={`${SITE_NAME} home`} onClick={() => setOpen(false)} className="steel plate-left flex items-center pl-5 pr-14 sm:pl-8 xl:pl-12"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden flex-1 items-stretch justify-center gap-1 xl:flex">
          {NAV.map((n) => {
            const on = path === n.href || path.startsWith(n.href + "/");
            return <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined} className={`flex items-center border-b-2 px-5 font-display text-sm font-semibold uppercase tracking-wider transition-colors hover:text-gold ${on ? "border-gold text-gold" : "border-transparent text-foreground/90"}`}>{n.label}</Link>;
          })}
        </nav>
        <div className="ml-auto flex items-stretch xl:ml-0">
          <Link href="/table" className="btn-gold btn-sm my-auto mr-4 hidden sm:inline-flex xl:mr-6">Play</Link>
          <AccountMenu />
          <button type="button" className="px-5 xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu">{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background px-5 pb-5 pt-2 xl:hidden">
          {[...NAV, { href: "/table", label: "Play the table" }].map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3 font-display uppercase tracking-wider hover:text-gold">{n.label}</Link>)}
        <MobileAccount onGo={() => setOpen(false)} />
        </nav>
      )}
    </header>
  );
}
