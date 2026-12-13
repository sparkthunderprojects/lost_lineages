import assert from "node:assert/strict";
import { newGame, drawCard, chooseOption, rollForCard, endTurn, adjustStat, keepAntique, findOutcome, cardById, randomHouses, clamp } from "../lib/game.ts";
import { HOUSES, CARDS, STATS } from "../lib/data.ts";

let seed = 7; const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// House stat blocks: each House has +3,+2,+1,-1,-2,-3 once, and its core stat is its +3
for (const h of HOUSES) {
  assert.deepEqual(STATS.map((s) => h.stats[s]).sort((a, b) => a - b), [-3, -2, -1, 1, 2, 3], h.name);
  assert.equal(h.stats[h.core], 3, `${h.name} core`);
}
assert.equal(new Set(randomHouses(6, rng)).size, 6);

const g = newGame([{ name: "A", house: "bathory" }, { name: "", house: "caine" }, { name: "C", house: "bishop" }], rng);
assert.equal(g.players[1].name, "Player 2");
assert.equal(g.round, 1);

// Stranger outcomes cover every roll for both choices
const stranger = cardById("the-stranger");
for (const c of [0, 1]) for (let r = 1; r <= 6; r++) assert.ok(findOutcome(stranger, c, r), `stranger ${c} ${r}`);
assert.equal(findOutcome(stranger, 0, 4)!.text, "The Stranger attacks you.");
for (const card of CARDS) card.choices?.forEach((ch) => { for (let r = 1; r <= 6; r++) assert.ok(ch.outcomes.some((o) => r >= o.range[0] && r <= o.range[1]), `${card.id} ${ch.label} ${r}`); });

// Draw, choose, roll
let s = drawCard(g, "verdict", rng);
assert.ok(s.drawn);
s = { ...s, drawn: { ...s.drawn!, cardId: "the-stranger" } };
s = chooseOption(s, 1);
s = rollForCard(s, rng, 6);
assert.equal(s.drawn!.outcome!.text, "The Stranger curses you.");
assert.equal(rollForCard(s, rng, 1).drawn!.roll, 6, "cannot roll twice");

// Decks reshuffle when empty
let t = g;
for (let i = 0; i < 5; i++) t = drawCard(t, "omen", rng);
assert.ok(t.drawn);

// Antique keeps and applies mods, clamps stats
let a = drawCard(g, "antique", rng); a = keepAntique(a);
assert.equal(a.players[0].stats.Poise, 5);
assert.equal(a.players[0].stats.Guile, -4);
assert.equal(keepAntique(a).players[0].stats.Poise, 5, "no double keep");
assert.equal(clamp(15), 10); assert.equal(clamp(-15), -10);
assert.equal(adjustStat(g, 0, "Poise", 99).players[0].stats.Poise, 10);

// Turn order and rounds
let e = g;
e = endTurn(e); assert.equal(e.turn, 1);
e = endTurn(e); e = endTurn(e);
assert.equal(e.turn, 0); assert.equal(e.round, 2); assert.equal(e.omenDue, true);
e = drawCard(e, "omen", rng); assert.equal(e.omenDue, false);
console.log("game tests ok");
