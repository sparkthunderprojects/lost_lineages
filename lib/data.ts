// Lost Lineages game data. DRAFT: sample cards only, text and numbers to be finalised.
export const STATS = ["Guile", "Menace", "Poise", "Reason", "Stealth", "Wealth"] as const;
export type Stat = (typeof STATS)[number];
export type StatBlock = Record<Stat, number>;

export type HouseId = "bathory" | "bishop" | "caine" | "cleary" | "faelad" | "pendragon";
export type House = {
  id: HouseId; name: string; epithet: string; motto: string; core: Stat; blurb: string;
  stats: StatBlock; art: string | null; avatar: string; startingProgenitors: number;
};
const sb = (g: number, m: number, p: number, r: number, s: number, w: number): StatBlock =>
  ({ Guile: g, Menace: m, Poise: p, Reason: r, Stealth: s, Wealth: w });

export const HOUSES: House[] = [
  { id: "bathory", name: "Báthory", epithet: "The Sanguine", motto: "Own the Room.", core: "Poise",
    blurb: "Vampires, revenants, leeches. Predatory and charismatic, they seek political and social power through honeyed words and subtle threats.",
    stats: sb(-2, 2, 3, -1, -3, 1), art: "/art/bathory.jpg", avatar: "/art/av-bathory.jpg", startingProgenitors: 5 },
  { id: "bishop", name: "Bishop", epithet: "The Seers", motto: "Knowledge is Power.", core: "Reason",
    blurb: "Sorcerers of hidden libraries, determined to uncover every secret the world has to offer.",
    stats: sb(1, -2, -3, 3, 2, -1), art: "/art/bishop.jpg", avatar: "/art/av-bishop.jpg", startingProgenitors: 5 },
  { id: "caine", name: "Caine", epithet: "The Fiends", motto: "Smoke and Mirrors.", core: "Guile",
    blurb: "Cruel beguilers of Hell, manipulating and spreading chaos. Sin fuels their power.",
    stats: sb(3, -1, 2, -2, 1, -3), art: "/art/caine.jpg", avatar: "/art/av-caine.jpg", startingProgenitors: 5 },
  { id: "cleary", name: "Cleary", epithet: "The Mimics", motto: "Hidden in Plain Sight.", core: "Stealth",
    blurb: "Shapeless infiltrators who leave little trace but a large impact, striking when the moment is most opportune.",
    stats: sb(2, -3, -1, 1, 3, -2), art: null, avatar: "/art/av-cleary.jpg", startingProgenitors: 5 },
  { id: "faelad", name: "Fáelad", epithet: "The Shifters", motto: "Iron Fist Rule.", core: "Menace",
    blurb: "Were-creatures who rule through brute force. Few dare say no, and fewer survive refusing.",
    stats: sb(-1, 3, 1, -3, -2, 2), art: "/art/faelad.jpg", avatar: "/art/av-faelad.jpg", startingProgenitors: 5 },
  { id: "pendragon", name: "Pendragon", epithet: "The Wyverns", motto: "Wealth above All.", core: "Wealth",
    blurb: "The pinnacle of greed. They punish anyone foolish enough to steal from their hoard, with no mercy and no quarter.",
    stats: sb(-3, 1, -2, 2, -1, 3), art: "/art/pendragon.jpg", avatar: "/art/av-pendragon.jpg", startingProgenitors: 5 },
];
export const houseById = (id: HouseId) => HOUSES.find((h) => h.id === id)!;

export type DeckId = "verdict" | "omen" | "duel" | "antique" | "lineage";
export const DECKS: { id: DeckId; label: string; back: string; note: string }[] = [
  { id: "verdict", label: "Verdict", back: "/art/verdict-back.jpg", note: "Choice-based cards with multiple outcomes." },
  { id: "omen", label: "Omen", back: "/art/omen-back.jpg", note: "Draw at the end of each round." },
  { id: "duel", label: "Duel", back: "/art/duel-back.jpg", note: "Roll 1d6 + your Stat. Highest wins." },
  { id: "antique", label: "Antique", back: "/art/antique-back.jpg", note: "Items that help or hinder." },
  { id: "lineage", label: "Lineage", back: "/art/lineage-back.jpg", note: "Only when prompted by another card." },
];

export type Effect = { stat?: Stat; amount?: number; draw?: DeckId; note?: string };
export type Outcome = { range: [number, number]; text: string; effects?: Effect[] };
export type Choice = { label: string; outcomes: Outcome[] };
export type Card = {
  id: string; deck: DeckId; title: string; text: string; art: string | null;
  choices?: Choice[]; // Tome of Shadows entry; roll 1d6 after choosing
  effects?: string; special?: string;
  mods?: Partial<StatBlock>; // applied when an Antique is kept
};

export const CARDS: Card[] = [
  { id: "the-stranger", deck: "verdict", title: "The Stranger", art: null,
    text: "A hooded stranger walks up to you in the street, holding out their hand. Do you accept?",
    choices: [
      { label: "Refuse", outcomes: [
        { range: [1, 2], text: "The Stranger leaves you alone." },
        { range: [3, 4], text: "The Stranger attacks you.", effects: [{ draw: "duel", note: "Enter a Duel." }] },
        { range: [5, 6], text: "The Stranger curses you.", effects: [{ draw: "omen" }] } ] },
      { label: "Accept", outcomes: [
        { range: [1, 2], text: "The Stranger gives you an item.", effects: [{ draw: "antique" }] },
        { range: [3, 4], text: "The Stranger gives you 2 items.", effects: [{ draw: "antique", note: "Draw 2 Antique cards." }] },
        { range: [5, 6], text: "The Stranger curses you.", effects: [{ draw: "omen" }] } ] },
    ] },
  { id: "the-contract", deck: "verdict", title: "The Contract", art: "/art/the-contract.jpg",
    text: "You have been approached regarding a lucrative business deal. Accept, Refuse or Negotiate, then roll 1d6 for your result.",
    choices: ["Accept", "Refuse", "Negotiate"].map((label) => ({ label, outcomes: [
      { range: [1, 6] as [number, number], text: "Tome of Shadows entry not written yet. Resolve this by agreement and adjust Stats by hand." } ] })) },
  { id: "the-hunter", deck: "omen", title: "The Hunter", art: "/art/the-hunter.jpg",
    text: "The god-fearing locals have called upon a prolific monster hunter to save them from the rumoured supernatural beasts. Refer to the Tome of Shadows for effects and resolution." },
  { id: "house-hostilities", deck: "duel", title: "House Hostilities", art: "/art/house-hostilities.jpg",
    text: "You and another player's House have a disagreement over territory, love, ideology, or another reason. The loser: -1 to a Stat of the victor's choice." },
  { id: "cracked-mirror", deck: "antique", title: "Cracked Mirror", art: "/art/cracked-mirror.jpg",
    text: "Some say cracked mirrors are bad luck.", effects: "+2 Poise, -2 Guile", mods: { Poise: 2, Guile: -2 },
    special: "Temporarily reduce your opponent's Stat by 1 during a Duel." },
  { id: "the-bite", deck: "lineage", title: "The Bite", art: "/art/the-bite.jpg",
    text: "You find a viable candidate to accept Undeath, willingly or otherwise. Refer to the Tome of Shadows for your result (Lineage, Báthory)." },
];
