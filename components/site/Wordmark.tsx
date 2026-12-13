export function Wordmark({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="flex flex-col items-center leading-none" aria-hidden>
      <span className={`bg-gradient-to-b from-[#fbe39a] via-[#e0aa3d] to-[#a8711a] bg-clip-text font-display font-bold uppercase text-transparent [filter:drop-shadow(0_2px_6px_rgba(0,0,0,.7))] ${big ? "text-5xl tracking-[0.06em]" : "text-[28px] tracking-[0.05em]"}`}>Lost Lineages</span>
      <span className={`mt-1 font-display uppercase text-gold/90 ${big ? "text-xs tracking-[0.7em]" : "text-[9px] tracking-[0.62em]"}`}>— Knightverge —</span>
    </span>
  );
}
