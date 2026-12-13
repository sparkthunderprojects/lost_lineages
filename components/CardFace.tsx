import type { Card } from "@/lib/data";
export function CardFace({ card }: { card: Card }) {
  if (card.art) return (<div className="cf"><img src={card.art} alt={card.title} /></div>);
  return (
    <div className="cf gen" data-deck={card.deck}>
      <div className="mark" aria-hidden>{card.deck === "omen" ? "☠" : "⚖"}</div>
      <div className="tx"><h3>{card.title}</h3><p>{card.text}</p></div>
    </div>
  );
}
