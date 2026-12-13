"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { SITE_NAME } from "@/lib/site";
import { ROLL_COMBAT_GAMES } from "@/lib/nav";
import { Wordmark } from "./Wordmark";
import { MegaMenu, MobileMenu } from "./MegaMenu";
import { GameRow, RollCombatMenu } from "./RollCombatMenu";
import { OPEN_QUICK_SEARCH, QuickSearch } from "./QuickSearch";
import { AccountMenu, MobileAccount } from "@/components/auth/AccountMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-background/95 backdrop-blur-md">
      <a href="#main" className="skip-link rounded bg-gold px-3 py-2 text-primary-foreground">Skip to content</a>
      <div className="flex h-[68px] items-stretch">
        <RollCombatMenu />
        <Link href="/" aria-label={`${SITE_NAME} home`} onClick={() => setOpen(false)} className="steel plate-left flex items-center pl-5 pr-14 sm:pl-8 xl:pl-12"><Wordmark /></Link>
        <MegaMenu />
        <div className="ml-auto flex items-stretch xl:ml-0">
          <AccountMenu />
          <button type="button" aria-label="Search the site (Ctrl+K)" title="Search (Ctrl+K)" onClick={() => window.dispatchEvent(new Event(OPEN_QUICK_SEARCH))} className="flex items-center px-4 text-foreground/85 hover:text-gold"><Search className="h-5 w-5" aria-hidden /></button>
          <button type="button" className="px-5 xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu">{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background px-5 pb-5 pt-2 xl:hidden">
          <MobileMenu onGo={() => setOpen(false)} />
          <MobileAccount onGo={() => setOpen(false)} />
          <div className="mt-4 border-t border-border pt-3" data-testid="rc-mobile">
            <p className="px-3 pb-1 font-display text-xs uppercase tracking-[0.25em] text-white/50">Roll Combat games</p>
            <ul>{ROLL_COMBAT_GAMES.map((g) => <li key={g.slug}><GameRow game={g} /></li>)}</ul>
          </div>
        </nav>
      )}
    </header>
    <QuickSearch />
    </>
  );
}
