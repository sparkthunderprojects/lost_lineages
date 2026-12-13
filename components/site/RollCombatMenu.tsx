"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ROLL_COMBAT_GAMES, STATUS_LABEL, type RollCombatGame } from "@/lib/nav";
import { Wordmark } from "./Wordmark";

function Badge({ game }: { game: RollCombatGame }) {
  const cls = game.status === "development" ? "bg-white/10 text-white/60" : game.status === "here" ? "bg-gold/15 text-gold" : "bg-gold text-black";
  return <span className={`inline-block rounded px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider ${cls}`}>{STATUS_LABEL[game.status]}</span>;
}

export function GameRow({ game }: { game: RollCombatGame }) {
  const inner = (
    <>
      <span className="flex h-14 w-36 shrink-0 items-center">
        {game.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={game.logo.src} alt={game.name} width={game.logo.width} height={game.logo.height} loading="lazy" className={`max-h-full max-w-full object-contain object-left ${game.status === "development" ? "opacity-75" : ""}`} />
        ) : <Wordmark />}
      </span>
      <span className="ml-auto"><Badge game={game} /></span>
    </>
  );
  const base = "flex items-center gap-3 rounded-md px-3 py-2";
  if (game.status === "live" && game.url) return <a href={game.url} rel="noopener" className={`${base} transition-colors hover:bg-white/[0.06]`}>{inner}</a>;
  return <div className={base} aria-disabled={game.status === "development" ? true : undefined}>{inner}</div>;
}

export function RollCombatMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={ref} className="relative hidden items-stretch border-r border-border bg-[hsl(216_26%_7%)] sm:flex" data-testid="rc-menu">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="true" aria-controls="rc-games" aria-label="Roll Combat games" className={`flex items-center gap-1.5 px-4 transition-colors hover:bg-white/[0.06] ${open ? "bg-white/[0.08]" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/roll-combat-logo.webp" alt="" width={36} height={36} className="h-10 w-auto brightness-[1.6] contrast-110" />
        <ChevronDown className={`h-4 w-4 text-white/70 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div id="rc-games" className="absolute left-2 top-[calc(100%+6px)] z-50 w-[22rem] overflow-hidden rounded-lg border border-white/10 bg-[hsl(216_20%_11%)] shadow-2xl shadow-black/60" data-testid="rc-games">
          <p className="px-5 pb-1 pt-4 font-display text-xs uppercase tracking-[0.25em] text-white/50">Roll Combat games</p>
          <ul className="p-2">{ROLL_COMBAT_GAMES.map((g) => <li key={g.slug}><GameRow game={g} /></li>)}</ul>
        </div>
      )}
    </div>
  );
}
