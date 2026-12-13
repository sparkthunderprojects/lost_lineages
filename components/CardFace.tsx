"use client";
import { useRef, type ReactNode } from "react";
import type { Card } from "@/lib/data";

const Scales = () => (<svg viewBox="0 0 64 64" aria-hidden><path d="M32 8v44M16 52h32M32 12l-16 4M32 12l16 4M16 16L8 34h16zM48 16l-8 18h16z" strokeLinejoin="round" /></svg>);
const Skull = () => (<svg viewBox="0 0 64 64" aria-hidden><path d="M32 8c-11 0-18 8-18 18 0 7 3 11 8 14v8h20v-8c5-3 8-7 8-14 0-10-7-18-18-18zM25 28a4 4 0 100 .1M39 28a4 4 0 100 .1M32 36v4" strokeLinejoin="round" /></svg>);

export function CardFace({ card }: { card: Card }) {
  if (card.art) return (<div className="cf"><img src={card.art} alt={card.title} /></div>);
  return (
    <div className="cf gen" data-deck={card.deck}>
      <div className="mark">{card.deck === "omen" ? <Skull /> : <Scales />}</div>
      <div className="tx"><h3>{card.title}</h3><p>{card.text}</p></div>
    </div>
  );
}

/** Gentle 3D tilt that follows the pointer. */
export function Tilt({ children, max = 7 }: { children: ReactNode; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * max * 2}deg) rotateX(${-y * max * 2}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (<div className="tilt" onPointerMove={move} onPointerLeave={leave}><div ref={ref} style={{ transition: "transform .2s ease-out" }}>{children}</div></div>);
}
