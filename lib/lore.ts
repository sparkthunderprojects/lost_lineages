import type { DeckId, HouseId } from "./data.ts";
// DRAFT copy taken from the Lost Lineages document.
export const HOUSE_LORE: Record<HouseId, string[]> = {
  bathory: ["Vampires. Revenants. Leeches. Parasites. All names that could describe the members of House Báthory. Few can resist their charismatic nature.", "These predatory beings seek positions of political and social power, relying on honeyed words, tempting promises and subtle threats to get what they desire most."],
  bishop: ["Mortals are obsessed with magic. Fancying themselves as diviners, or hunting down the wicked witches. But amongst ancient tomes in hidden libraries, true sorcery thrives.", "House Bishop studies from the shadows, determined to uncover every secret the world has to offer. They know all, or will in time."],
  caine: ["Many tales tell of the cruel beguilers of Hell, coaxing all into depravity. Manipulating, deceiving and spreading chaos into the world.", "House Caine lives up to all these expectations and more, toying with mortal lives as if they were mere playthings. Sin fuels their power, and their ambitions know no bounds."],
  cleary: ["Can you trust your eyes? What you see before you is not always the truth. House Cleary knows this well; they have for centuries.", "Members wield their power both as weapon and shield, infiltrating wherever they please. They leave little trace, but a large impact, striking when the moment is most opportune."],
  faelad: ["A violent beast lurks within. The dual nature of House Fáelad sets them apart from their peers. To these were-creatures, power is not found in a silver tongue or reasoning, but in brute force used to bully all into submission.", "Few dare to say no, and even fewer survive refusing them."],
  pendragon: ["Tales tell of the mighty dragon, fearsome, sadistic and obsessed with wealth. House Pendragon is the pinnacle of greed, punishing anyone foolish enough to steal from their hoard.", "They offer no mercy, no quarter, only cruelty. In their eyes, life without wealth is no life at all."],
};
export const DECK_RULE: Record<DeckId, string> = { verdict: "verdicts", omen: "omens", duel: "duels", antique: "antiques", lineage: "lineages" };
export const DECK_PAGE: Record<DeckId, { title: string; tagline: string }> = {
  verdict: { title: "Verdict cards", tagline: "Choice-based events with more than one outcome." },
  omen: { title: "Omen cards", tagline: "Events that could spell doom for every House." },
  duel: { title: "Duel cards", tagline: "Encounters that put your Stats to the test." },
  antique: { title: "Antique cards", tagline: "Special items that help or hinder your ambitions." },
  lineage: { title: "Lineage cards", tagline: "Cards tailored to your House that change your Progenitors." },
};
export const GAME_TYPES = [
  { id: "competitive", name: "Competitive", how: "Claim the title of Dark Regent through luck and skill.", body: "Your task is simple. Improve your Stats, fight your rivals, and win the ultimate prize: the title of Dark Regent.", win: "Remain as the Dark Regent for 3 rounds, or survive until other players run out of Progenitors." },
  { id: "cooperative", name: "Cooperative", how: "Achieve a mutual goal to save all Houses.", body: "Work together to vanquish a mutual threat that could end you all. There can be no power struggle without ambitious schemers left to fight over the crown.", win: "Complete the chosen goal." },
  { id: "solo", name: "Solo", how: "Survive as long as you can.", body: "You are the Dark Regent, and the entire world is against you. Now you must fight for your own survival. Do whatever it takes to keep your crown.", win: "Survive against a time limit or for as long as possible." },
] as const;
