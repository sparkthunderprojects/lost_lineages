"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { MENUS, type NavItem } from "@/lib/nav";

const isOn = (item: NavItem, path: string) => {
  const hrefs = [item.href, ...(item.quick ?? []).map((q) => q.href), ...(item.columns ?? []).flatMap((c) => c.links.map((l) => l.href))].filter(Boolean) as string[];
  return hrefs.some((h) => path === h || path.startsWith(h + "/")) && !(item.label === "Play" && !path.startsWith("/table"));
};
const hasPanel = (i: NavItem) => !!(i.quick || i.columns);

export function MegaMenu() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const root = useRef<HTMLElement>(null);
  const close = useCallback(() => setOpen(null), []);
  useEffect(() => { close(); }, [pathname, close]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    const c = (e: MouseEvent) => { if (root.current && !root.current.contains(e.target as Node)) close(); };
    document.addEventListener("keydown", k); document.addEventListener("mousedown", c);
    return () => { document.removeEventListener("keydown", k); document.removeEventListener("mousedown", c); };
  }, [close]);
  const enter = (l: string) => { clearTimeout(timer.current); setOpen(l); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(close, 140); };
  const activeLabel = MENUS.filter((m) => isOn(m, pathname)).sort((a, b) => (b.label === "Play" ? 1 : 0) - (a.label === "Play" ? 1 : 0))[0]?.label;

  return (
    <nav ref={root} className="hidden min-w-0 flex-1 items-stretch justify-center gap-0.5 px-2 xl:flex" aria-label="Main navigation" data-testid="mega-nav">
      {MENUS.map((item) => {
        const active = item.label === activeLabel;
        const cls = `flex items-center gap-1.5 px-3 2xl:px-5 font-display text-[0.9rem] whitespace-nowrap font-medium uppercase tracking-[0.1em] transition-colors ${
          active ? "bg-gradient-to-b from-gold to-gold-deep text-primary-foreground" : open === item.label ? "bg-secondary/70 text-foreground" : "text-foreground/75 hover:bg-secondary/60 hover:text-foreground"}`;
        if (!hasPanel(item)) return <Link key={item.label} href={item.href!} onMouseEnter={close} className={cls}>{item.label}</Link>;
        const expanded = open === item.label;
        return (
          <div key={item.label} className="flex items-stretch" onMouseEnter={() => enter(item.label)} onMouseLeave={leave}>
            <button type="button" className={cls} aria-expanded={expanded} aria-controls={`mega-${item.label}`} onClick={() => setOpen(expanded ? null : item.label)}>
              {item.label} <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {expanded && (
              <div id={`mega-${item.label}`} role="region" aria-label={`${item.label} menu`} data-testid={`mega-${item.label}`} className="absolute left-0 right-0 top-full border-b border-gold/40 bg-background shadow-[0_24px_60px_rgba(0,0,0,.55)] backdrop-blur-md" style={{ animation: "sx-fade .15s ease-out" }}>
                <div className="mx-auto max-w-6xl px-8 py-6">
                  {item.quick && (
                    <ul className="flex flex-wrap items-center justify-center gap-x-9 gap-y-2 pb-5">
                      {item.quick.map((q) => <li key={q.label}><Link href={q.href} onClick={close} className="font-display text-[0.95rem] uppercase tracking-[0.1em] text-foreground/90 hover:text-gold">{q.label}</Link></li>)}
                    </ul>
                  )}
                  {item.columns?.map((col) => (
                    <div key={col.heading} className="border-t border-border/60 pt-4">
                      <p className="eyebrow mb-1.5">{col.heading}</p>
                      <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">{col.links.map((l) => <li key={l.label}><Link href={l.href} onClick={close} className="block py-1 text-sm text-muted-foreground hover:text-gold">{l.label}</Link></li>)}</ul>
                    </div>
                  ))}
                  {item.feature && (
                    <Link href={item.feature.href} onClick={close} className="frame frame-gold-edge mt-5 flex items-center justify-between gap-4 bg-gradient-to-br from-secondary/70 to-background p-4">
                      <span><span className="eyebrow block">{item.feature.eyebrow}</span><span className="font-display text-xl uppercase tracking-wide">{item.feature.title}</span></span>
                      <span className="btn-gold btn-sm">{item.feature.cta}</span>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export function MobileMenu({ onGo }: { onGo: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const row = "block py-2.5 pl-2 text-sm text-muted-foreground hover:text-gold";
  return (
    <>
      {MENUS.map((item) => (
        <div key={item.label} className="border-b border-border">
          <button type="button" className="flex w-full items-center justify-between py-3.5 font-display text-lg uppercase tracking-[0.12em] text-foreground/85" aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)}>
            {item.label} <ChevronDown className={`h-5 w-5 transition-transform ${open === item.label ? "rotate-180" : ""}`} aria-hidden />
          </button>
          {open === item.label && (
            <div className="pb-3">
              {item.quick?.map((q) => <Link key={q.label} href={q.href} onClick={onGo} className={row}>{q.label}</Link>)}
              {item.columns?.flatMap((c) => c.links).map((l) => <Link key={l.label} href={l.href} onClick={onGo} className={row}>{l.label}</Link>)}
            </div>
          )}
        </div>
      ))}
    </>
  );
}
