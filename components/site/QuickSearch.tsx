"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { CARDS, DECKS, HOUSES } from "@/lib/data";
import { RULES } from "@/lib/rules";

export const OPEN_QUICK_SEARCH = "ll:quick-search";
type Entry = { kind: string; title: string; sub: string; href: string };
const INDEX: Entry[] = [
  ...HOUSES.map((h) => ({ kind: "House", title: `House ${h.name}`, sub: `${h.epithet}. ${h.blurb}`, href: `/houses/${h.id}` })),
  ...DECKS.map((d) => ({ kind: "Deck", title: `${d.label} deck`, sub: d.note, href: `/cards/${d.id}` })),
  ...CARDS.map((c) => ({ kind: "Card", title: c.title, sub: c.text, href: `/cards/${c.deck}` })),
  ...RULES.map((r) => ({ kind: "Rule", title: r.title, sub: r.body[0] ?? "", href: `/rules/${r.id}` })),
  { kind: "Page", title: "Pass-and-play table", sub: "Play Lost Lineages at one screen.", href: "/table" },
  { kind: "Page", title: "How to play", sub: "Learn a turn in minutes.", href: "/how-to-play" },
  { kind: "Page", title: "Game types", sub: "Ways to play.", href: "/game-types" },
];
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Ctrl+K (or Cmd+K, or / outside a text box) opens search over Houses, decks, cards and rules. */
export function QuickSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const back = useRef<HTMLElement | null>(null);
  const hits = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return INDEX.map((e) => {
      const t = fold(e.title), s = fold(e.sub);
      if (!words.every((w) => t.includes(w) || s.includes(w))) return null;
      return { e, score: words.reduce((n, w) => n + (t.startsWith(w) ? 3 : t.includes(w) ? 2 : 1), 0) };
    }).filter((x): x is { e: Entry; score: number } => !!x).sort((a, b) => b.score - a.score).slice(0, 12).map((x) => x.e);
  }, [q]);
  useEffect(() => {
    const show = () => { back.current = document.activeElement as HTMLElement; setOpen(true); };
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); show(); }
      else if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); show(); }
    };
    window.addEventListener(OPEN_QUICK_SEARCH, show); window.addEventListener("keydown", key);
    return () => { window.removeEventListener(OPEN_QUICK_SEARCH, show); window.removeEventListener("keydown", key); };
  }, []);
  useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 0); } }, [open]);
  useEffect(() => setSel(0), [q]);
  const close = () => { setOpen(false); back.current?.focus?.(); };
  const go = (href: string) => { setOpen(false); router.push(href); };
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-background/95 px-4 pt-[10vh] backdrop-blur-md sm:px-8" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div role="dialog" aria-modal="true" aria-label="Quick search" className="w-full max-w-3xl"
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
          else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, Math.max(hits.length - 1, 0))); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
          else if (e.key === "Enter") { e.preventDefault(); if (hits[sel]) go(hits[sel].href); }
        }}>
        <div className="flex items-center gap-4 border-b-2 border-gold/60 pb-2">
          <Search className="h-8 w-8 shrink-0 text-gold sm:h-10 sm:w-10" aria-hidden />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the site" placeholder="Search Houses, cards, rules" className="h-16 min-w-0 flex-1 bg-transparent font-display text-2xl uppercase tracking-wide outline-none placeholder:text-muted-foreground/60 sm:h-20 sm:text-4xl" />
          <button type="button" onClick={close} aria-label="Close search" className="shrink-0 rounded border border-border px-2 py-1 text-xs uppercase tracking-wider text-muted-foreground hover:text-gold">Esc</button>
        </div>
        <ul role="listbox" className="mt-4 max-h-[58vh] overflow-y-auto">
          {hits.map((h, i) => (
            <li key={h.kind + h.title + h.href} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onMouseDown={(e) => { e.preventDefault(); go(h.href); }}>
              <div className={`cursor-pointer border-l-4 px-3 py-2.5 ${i === sel ? "border-gold bg-gold/15" : "border-transparent"}`}>
                <div className="flex items-baseline justify-between gap-3"><span className="font-display text-lg uppercase tracking-wide">{h.title}</span><span className="text-xs uppercase tracking-wider text-gold">{h.kind}</span></div>
                <p className="line-clamp-1 text-sm text-muted-foreground">{h.sub}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 pb-10 text-sm text-muted-foreground" role="status">{q.trim() ? (hits.length ? "Up and down to choose, Enter to open." : "No match.") : "Type to search. Ctrl+K opens this anywhere."}</p>
      </div>
    </div>
  );
}
