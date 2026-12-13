import { Crumbs } from "./Crumbs";

/** Full-width inner-page header, as on Knightverge Legacy: art behind, eyebrow, big title, intro. */
export function PageHero({ trail, eyebrow, title, intro, art = "/art/wood.jpg", children }: { trail: { name: string; href: string }[]; eyebrow: string; title: string; intro?: string; art?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate flex min-h-[34vh] items-end overflow-hidden border-b border-gold/30 lg:min-h-[38vh]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={art} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[hsl(216_30%_5%/0.95)] via-[hsl(216_30%_5%/0.75)] to-[hsl(216_30%_5%/0.35)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-background to-transparent" />
      <div className="container-page pb-10 pt-12 sm:pb-14">
        <Crumbs trail={trail} />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
