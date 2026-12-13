import Link from "next/link";
import { ArrowRight, ChevronDown, Skull, Swords, Users } from "lucide-react";
import { DECKS, HOUSES, STATS } from "@/lib/data";
import { GAME_TYPES } from "@/lib/lore";
import { RULES } from "@/lib/rules";
import { JsonLd } from "@/components/site/JsonLd";
import { SITE_NAME, SITE_URL, TAGLINE, abs } from "@/lib/site";

export const metadata = { title: { absolute: "Lost Lineages: a supernatural card game of rival Houses" }, description: TAGLINE, alternates: { canonical: "/" } };

const FAN = [["bathory", -22, 40, 30], ["bishop", -11, 12, 80], ["caine", 0, 0, 130], ["faelad", 11, 12, 80], ["pendragon", 22, 40, 30]] as const;
const ROUND = [
  ["Draw", "On your turn, draw the top Verdict card and read the event aloud."],
  ["Decide", "Choose, roll a d6 and check the Tome of Shadows. Your Stats rise and fall with every result."],
  ["Roleplay", "The next player plays the Rival. Bring your Progenitor to life, or just read the card."],
  ["Pass", "When everyone has played, draw an Omen and begin a new round."],
] as const;
const ICON = { competitive: Swords, cooperative: Users, solo: Skull } as const;
const FAQ = [
  ["How many players?", "One to six. Play competitively against rivals, cooperatively against a shared threat, or solo against the clock."],
  ["What do I need to play?", "Nothing but a browser. The table deals the cards, rolls the d6 and reads the Tome of Shadows for you. Pass and play on one screen."],
  ["What is the Tome of Shadows?", "A book of outcomes. When a card asks for a roll, the Tome says what a 1 to 6 means for your choice."],
  ["Who is the Dark Regent?", "The player who rules the fallen throne. In a competitive game, hold the title for 3 rounds or outlast everyone else's Progenitors to win."],
  ["Is it finished?", "No. This is an early prototype: card text and numbers are draft until a balance pass."],
] as const;
const STRIP = [[HOUSES.length, "Houses"], [DECKS.length, "Decks"], [RULES.length, "Rule sections"], [STATS.length, "Stats"]] as const;

function TwoTone({ id, lead, rest }: { id: string; lead: string; rest: string }) {
  return <h2 id={id} className="twotone text-4xl sm:text-5xl"><em>{lead}</em> {rest}</h2>;
}

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
        { "@type": "Game", name: SITE_NAME, description: TAGLINE, url: SITE_URL, numberOfPlayers: { "@type": "QuantitativeValue", minValue: 1, maxValue: 6 }, image: abs("/art/caine.jpg") },
        { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      ] }} />

      <section className="relative isolate h-[78vh] min-h-[620px] overflow-hidden bg-[hsl(216_26%_5%)]" aria-label="Lost Lineages">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/wood.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div className="ll-glow absolute inset-0 -z-10" aria-hidden />
        <div className="ll-mist absolute inset-x-0 bottom-0 -z-10 h-2/3" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[hsl(216_40%_4%/0.92)] via-[hsl(216_40%_4%/0.55)] to-[hsl(216_40%_4%/0.15)]" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[hsl(216_26%_6%)] via-transparent to-transparent to-50%" aria-hidden />
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
          {Array.from({ length: 22 }, (_, i) => <span key={i} className="ll-ember" style={{ left: `${(i * 47) % 100}%`, animationDuration: `${9 + (i * 7) % 9}s`, animationDelay: `${-((i * 5) % 14)}s`, ["--dx" as string]: `${((i * 13) % 80) - 40}px` }} />)}
        </div>
        <div className="container-page relative flex h-full items-center">
          <div className="flex max-w-3xl flex-col">
            <h1 className="ll-title font-epic uppercase leading-[0.9]">
              <span className="ll-small block text-[clamp(.85rem,1.6vw,1.1rem)] font-semibold tracking-[0.55em]">Knightverge presents</span>
              <span className="ll-word block text-[clamp(2.6rem,7vw,5.6rem)] font-black tracking-[0.02em]">Lost</span>
              <span className="ll-word block text-[clamp(2.6rem,7vw,5.6rem)] font-black tracking-[0.02em]">Lineages</span>
            </h1>
            <p className="mt-5 max-w-xl text-base italic text-[#ffe6bd] [text-shadow:0_1px_12px_rgba(0,0,0,0.9)] sm:text-lg">The ruling House has fallen. Six opportunistic families line up to take their place as the Dark Regent, Sovereign of the Shadows, by any means necessary.</p>
            <p className="mt-5 font-display text-lg font-medium uppercase tracking-[0.12em] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.9)] sm:text-xl">A supernatural card game for 1 to 6 players.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/table" className="ll-btn">Take your seat</Link>
              <Link href="/how-to-play" className="group inline-flex items-center gap-2 border-b-2 border-white/80 pb-1 font-display text-lg font-medium tracking-wide text-white transition-colors hover:border-[#ffd28a] hover:text-[#ffd28a]">How to play <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
            </div>
          </div>
          <div className="ll-fan pointer-events-none absolute bottom-6 right-6 hidden h-[78%] w-[46%] lg:block xl:right-12" aria-hidden>
            {FAN.map(([n, r, y, z], i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={`/art/${n}.jpg`} alt="" width={400} height={560} className="ll-card absolute top-1/2 w-[26%] max-w-[210px]" style={{ left: `${i * 18}%`, zIndex: z, transform: `translateY(calc(-50% + ${y}px)) rotate(${r}deg)` }} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[hsl(216_26%_6%)]" aria-label="At a glance">
        <ul className="grid grid-cols-2 divide-x divide-border md:grid-cols-4">
          {STRIP.map(([n, l]) => <li key={l} className="py-8 text-center"><p className="font-display text-6xl font-semibold text-gold">{n}</p><p className="mt-1 font-display text-xs font-medium uppercase tracking-[0.25em] text-foreground/80">{l}</p></li>)}
        </ul>
      </section>

      <section className="section-pad" aria-labelledby="play-heading">
        <div className="container-page">
          <div className="text-center">
            <TwoTone id="play-heading" lead="Play" rest="Lost Lineages" />
            <p className="mt-3 text-foreground/75">Lead a lineage of Progenitors. Every card pushes your Stats, your House and your luck.</p>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {ROUND.map(([t, d], i) => (
              <li key={t} className="frame frame-gold-edge p-6">
                <p className="font-display text-5xl font-semibold text-gold/30">{i + 1}</p>
                <h3 className="mt-1 text-2xl font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border bg-[#0b1018] section-pad" aria-labelledby="houses-heading">
        <div className="container-page">
          <p className="eyebrow">Choose your lineage</p>
          <h2 id="houses-heading" className="section-title">Six Houses</h2>
          <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-6">
            {HOUSES.map((h) => (
              <li key={h.id}><Link href={`/houses/${h.id}`} className="frame frame-hover block h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.art ?? h.avatar} alt={`House ${h.name}`} width={400} height={560} loading="lazy" className="aspect-[5/7] w-full object-cover" />
                <span className="block border-t-2 border-gold/60 p-4"><b className="block font-display text-lg uppercase tracking-wide">House {h.name}</b><em className="block text-sm not-italic text-gold">{h.epithet}</em><span className="mt-1 block text-sm italic text-muted-foreground">{h.motto}</span></span>
              </Link></li>
            ))}
          </ul>
          <p className="mt-8"><Link href="/houses" className="btn-steel">Compare all Houses <ArrowRight className="h-4 w-4" aria-hidden /></Link></p>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="types-heading">
        <div className="container-page">
          <p className="eyebrow">Three ways to play</p>
          <h2 id="types-heading" className="section-title">Game types</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {GAME_TYPES.map((g) => { const Icon = ICON[g.id]; return (
              <article key={g.id} className="frame frame-gold-edge p-6">
                <Icon className="h-8 w-8 text-gold" aria-hidden />
                <h3 className="mt-3 text-3xl font-semibold">{g.name}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{g.how}</p>
              </article>
            ); })}
          </div>
          <p className="mt-6"><Link href="/game-types" className="font-display text-sm uppercase tracking-wider text-gold hover:underline">Win conditions for each →</Link></p>
        </div>
      </section>

      <section className="border-t border-border bg-black/20 section-pad" aria-labelledby="decks-heading">
        <div className="container-page">
          <p className="eyebrow">What you will draw</p>
          <h2 id="decks-heading" className="section-title">Five decks of fate</h2>
          <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-5">
            {DECKS.map((d) => (
              <li key={d.id}><Link href={`/cards/${d.id}`} className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.back} alt="" width={400} height={560} loading="lazy" className="ll-card aspect-[5/7] w-full object-cover transition-transform duration-200 group-hover:-translate-y-1.5" />
                <b className="mt-3 block font-display text-lg uppercase tracking-wide group-hover:text-gold">{d.label}</b>
                <span className="text-sm text-muted-foreground">{d.note}</span>
              </Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border section-pad" aria-labelledby="faq-heading">
        <div className="container-page">
          <p className="eyebrow">Before you sit down</p>
          <h2 id="faq-heading" className="section-title">Questions</h2>
          <div className="mt-8 grid max-w-4xl gap-2">
            {FAQ.map(([q, a]) => (
              <details key={q} className="frame group px-5 py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display uppercase tracking-wide [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="h-5 w-5 shrink-0 text-gold transition-transform group-open:rotate-180" aria-hidden /></summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="art-fallback relative isolate overflow-hidden border-t border-gold/30">
        <div className="art-grid absolute inset-0 -z-10" aria-hidden />
        <div className="container-page flex flex-col items-center py-14 text-center">
          <h2 className="max-w-3xl text-5xl font-semibold sm:text-6xl">The crown is empty</h2>
          <p className="mt-4 max-w-xl text-lg text-foreground/85">Pick a House, draw a card and see how long you hold the throne.</p>
          <Link href="/table" className="btn-gold mt-8">Play the table <ArrowRight className="h-5 w-5" aria-hidden /></Link>
        </div>
      </section>
    </>
  );
}
