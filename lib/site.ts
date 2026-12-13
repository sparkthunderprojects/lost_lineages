export const SITE_NAME = "Lost Lineages";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lostlineages.waheed-e31.workers.dev").replace(/\/$/, "");
export const TAGLINE = "A supernatural card game of rival Houses fighting to become the Dark Regent.";
export const NAV = [
  { href: "/houses", label: "Houses" },
  { href: "/cards", label: "Cards" },
  { href: "/how-to-play", label: "How to play" },
  { href: "/game-types", label: "Game types" },
  { href: "/rules", label: "Rules" },
] as const;
export const abs = (path: string) => `${SITE_URL}${path}`;
