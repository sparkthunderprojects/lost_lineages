import { CARDS, DECKS, HOUSES, STATS, houseById, type Card, type DeckId, type HouseId, type Outcome, type StatBlock, type Stat } from "./data.ts";

export type Rng = () => number;
export type Player = { name: string; house: HouseId; stats: StatBlock; progenitors: number; antiques: string[] };
export type Drawn = { uid?: number; cardId: string; by: number; choice: number | null; roll: number | null; outcome: Outcome | null; kept: boolean };
export type GameState = {
  players: Player[]; turn: number; round: number;
  decks: Record<DeckId, string[]>; drawn: Drawn | null; omenDue: boolean; log: string[];
};
export const MIN_STAT = -10, MAX_STAT = 10;

export const cardById = (id: string): Card => CARDS.find((c) => c.id === id)!;
export const clamp = (n: number) => Math.max(MIN_STAT, Math.min(MAX_STAT, n));
export const d6 = (rng: Rng) => 1 + Math.floor(rng() * 6);

export function shuffle<T>(arr: T[], rng: Rng): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const fullDeck = (deck: DeckId, rng: Rng) => shuffle(CARDS.filter((c) => c.deck === deck).map((c) => c.id), rng);

export function newGame(entries: { name: string; house: HouseId }[], rng: Rng): GameState {
  const players: Player[] = entries.map((e, i) => ({
    name: e.name.trim() || `Player ${i + 1}`, house: e.house,
    stats: { ...houseById(e.house).stats }, progenitors: houseById(e.house).startingProgenitors, antiques: [],
  }));
  const decks = Object.fromEntries(DECKS.map((d) => [d.id, fullDeck(d.id, rng)])) as Record<DeckId, string[]>;
  return { players, turn: 0, round: 1, decks, drawn: null, omenDue: false, log: ["The ruling House has fallen. Round 1 begins."] };
}

export function randomHouses(n: number, rng: Rng): HouseId[] {
  return shuffle(HOUSES.map((h) => h.id), rng).slice(0, n);
}

const withLog = (s: GameState, line: string): string[] => [line, ...s.log].slice(0, 60);

export function drawCard(s: GameState, deck: DeckId, rng: Rng): GameState {
  const decks = { ...s.decks };
  if (decks[deck].length === 0) decks[deck] = fullDeck(deck, rng);
  const [id, ...rest] = decks[deck];
  decks[deck] = rest;
  const who = s.players[s.turn];
  return {
    ...s, decks, omenDue: deck === "omen" ? false : s.omenDue,
    drawn: { uid: Math.floor(rng() * 1e9), cardId: id, by: s.turn, choice: null, roll: null, outcome: null, kept: false },
    log: withLog(s, `${who.name} drew ${cardById(id).title} (${deck}).`),
  };
}

export function chooseOption(s: GameState, choice: number): GameState {
  if (!s.drawn || s.drawn.roll !== null) return s;
  return { ...s, drawn: { ...s.drawn, choice } };
}

export function findOutcome(card: Card, choice: number, roll: number): Outcome | null {
  const c = card.choices?.[choice];
  return c?.outcomes.find((o) => roll >= o.range[0] && roll <= o.range[1]) ?? null;
}

export function rollForCard(s: GameState, rng: Rng, forced?: number): GameState {
  if (!s.drawn || s.drawn.roll !== null) return s;
  const card = cardById(s.drawn.cardId);
  const roll = forced ?? d6(rng);
  const outcome = s.drawn.choice !== null ? findOutcome(card, s.drawn.choice, roll) : null;
  const who = s.players[s.drawn.by];
  const text = outcome ? ` ${card.choices![s.drawn.choice!].label}: ${outcome.text}` : "";
  return { ...s, drawn: { ...s.drawn, roll, outcome }, log: withLog(s, `${who.name} rolled ${roll}.${text}`) };
}

export function adjustStat(s: GameState, player: number, stat: Stat, delta: number): GameState {
  const players = s.players.map((p, i) => i === player ? { ...p, stats: { ...p.stats, [stat]: clamp(p.stats[stat] + delta) } } : p);
  return { ...s, players };
}
export function adjustProgenitors(s: GameState, player: number, delta: number): GameState {
  const players = s.players.map((p, i) => i === player ? { ...p, progenitors: Math.max(0, p.progenitors + delta) } : p);
  return { ...s, players };
}

export function keepAntique(s: GameState): GameState {
  if (!s.drawn || s.drawn.kept) return s;
  const card = cardById(s.drawn.cardId);
  if (card.deck !== "antique") return s;
  let next: GameState = { ...s, players: s.players.map((p, i) => i === s.drawn!.by ? { ...p, antiques: [...p.antiques, card.id] } : p) };
  for (const st of STATS) { const m = card.mods?.[st]; if (m) next = adjustStat(next, s.drawn.by, st, m); }
  return { ...next, drawn: { ...s.drawn, kept: true }, log: withLog(next, `${s.players[s.drawn.by].name} kept ${card.title}.`) };
}

export function dismissCard(s: GameState): GameState { return { ...s, drawn: null }; }

export function endTurn(s: GameState): GameState {
  const nextTurn = (s.turn + 1) % s.players.length;
  const wrapped = nextTurn === 0;
  return {
    ...s, drawn: null, turn: nextTurn, round: wrapped ? s.round + 1 : s.round, omenDue: s.omenDue || wrapped,
    log: withLog(s, wrapped ? `Round ${s.round} ends. Draw an Omen. Round ${s.round + 1} begins.` : `${s.players[nextTurn].name}'s turn.`),
  };
}
