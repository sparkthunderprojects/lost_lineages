import { DECKS, HOUSES } from "./data";
import { RULES } from "./rules";

export type NavLink = { label: string; href: string; blurb?: string };
export type NavItem = {
  label: string; href?: string;
  quick?: NavLink[];
  columns?: { heading: string; links: NavLink[] }[];
  feature?: { eyebrow: string; title: string; href: string; cta: string };
};

/** Header menus. A menu with quick links or columns opens a panel; otherwise it is a plain link. */
export const MENUS: NavItem[] = [
  { label: "Play", quick: [
      { label: "Pass-and-play table", href: "/table" },
      { label: "How to play", href: "/how-to-play" },
      { label: "Game types", href: "/game-types" },
    ],
    feature: { eyebrow: "Pass-and-play", title: "Sit down at the table", href: "/table", cta: "Play now" } },
  { label: "Houses", columns: [{ heading: "The six Houses", links: HOUSES.map((h) => ({ label: `${h.name}, ${h.epithet}`, href: `/houses/${h.id}` })) }],
    quick: [{ label: "All Houses", href: "/houses" }] },
  { label: "Cards", columns: [{ heading: "The five decks", links: DECKS.map((d) => ({ label: d.label, href: `/cards/${d.id}` })) }],
    quick: [{ label: "All cards", href: "/cards" }] },
  { label: "Rules", columns: [{ heading: "Rules", links: RULES.map((r) => ({ label: r.title, href: `/rules/${r.id}` })) }],
    quick: [{ label: "All rules", href: "/rules" }] },
];

/** Roll Combat family switcher at the far left of the header. */
export type RollCombatGame = { slug: string; name: string; status: "here" | "live" | "development"; url?: string; logo?: { src: string; width: number; height: number } };
export const ROLL_COMBAT_GAMES: RollCombatGame[] = [
  { slug: "lost-lineages", name: "Lost Lineages", status: "here" },
  { slug: "knightverge-legacy", name: "Knightverge Legacy", status: "live", url: "https://knightvergelegacy.com", logo: { src: "/brand/knightverge-legacy-mark.webp", width: 640, height: 229 } },
  { slug: "occult-inc", name: "Occult Inc", status: "development", logo: { src: "/brand/occult-inc-logo.webp", width: 640, height: 233 } },
  { slug: "vast-sands", name: "Vast Sands", status: "development", logo: { src: "/brand/vast-sands-logo.webp", width: 640, height: 360 } },
];
export const STATUS_LABEL = { here: "You are here", live: "Play now", development: "Under development" } as const;
