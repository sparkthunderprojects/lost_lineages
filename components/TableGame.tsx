"use client";
import { useEffect, useMemo, useState } from "react";
import { CARDS, DECKS, HOUSES, STATS, houseById, type DeckId, type HouseId } from "@/lib/data";
import { adjustProgenitors, adjustStat, cardById, chooseOption, dismissCard, drawCard, endTurn, keepAntique, newGame, randomHouses, rollForCard, type GameState } from "@/lib/game";
import { CardFace } from "./CardFace";
import { RulesPanel } from "./RulesPanel";

const KEY = "lost-lineages:game:v1";
const rng = () => Math.random();
type Tab = "house" | "log" | "rules" | null;

function loadSaved(): GameState | null {
  try { const raw = localStorage.getItem(KEY); if (!raw) return null; const g = JSON.parse(raw) as GameState;
    return g && Array.isArray(g.players) && g.players.length && g.decks ? g : null; } catch { return null; }
}
const save = (g: GameState | null) => { try { g ? localStorage.setItem(KEY, JSON.stringify(g)) : localStorage.removeItem(KEY); } catch {} };

export function TableGame() {
  const [game, setGame] = useState<GameState | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setGame(loadSaved()); setReady(true); }, []);
  useEffect(() => { if (ready) save(game); }, [game, ready]);
  if (!ready) return <main className="setup" />;
  if (!game) return <Setup onStart={setGame} />;
  return <Play game={game} setGame={setGame} onQuit={() => setGame(null)} />;
}

function Setup({ onStart }: { onStart: (g: GameState) => void }) {
  const [count, setCount] = useState(3);
  const [names, setNames] = useState<string[]>(Array(6).fill(""));
  const [houses, setHouses] = useState<HouseId[]>(() => HOUSES.map((h) => h.id));
  const rows = Array.from({ length: count }, (_, i) => i);
  const dupes = new Set(houses.slice(0, count)).size !== count;
  return (
    <main className="setup"><div className="setup-card">
      <h1>Lost Lineages</h1>
      <p className="sub">Choose who is at the table. Each player takes a different House.</p>
      <div className="count" role="group" aria-label="Number of players">
        {[1, 2, 3, 4, 5, 6].map((n) => <button key={n} className={`btn ${n === count ? "on" : ""}`} onClick={() => setCount(n)}>{n}</button>)}
      </div>
      {rows.map((i) => (
        <div className="row" key={i}>
          <img src={houseById(houses[i]).avatar} alt="" />
          <input className="field" placeholder={`Player ${i + 1}`} value={names[i]} onChange={(e) => setNames(names.map((n, j) => j === i ? e.target.value : n))} aria-label={`Player ${i + 1} name`} />
          <select className="field" value={houses[i]} onChange={(e) => setHouses(houses.map((h, j) => j === i ? e.target.value as HouseId : h))} aria-label={`Player ${i + 1} House`}>
            {HOUSES.map((h) => <option key={h.id} value={h.id}>House {h.name}</option>)}
          </select>
        </div>
      ))}
      {dupes && <p style={{ color: "var(--red)", textAlign: "center" }}>Each player needs a different House.</p>}
      <div className="actions">
        <button className="btn" onClick={() => setHouses(randomHouses(6, rng))}>Random Houses</button>
        <button className="btn primary" disabled={dupes} onClick={() => onStart(newGame(rows.map((i) => ({ name: names[i], house: houses[i] })), rng))}>Start game</button>
      </div>
    </div></main>
  );
}

const Icon = ({ d }: { d: string }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d={d} /></svg>);

function Play({ game, setGame, onQuit }: { game: GameState; setGame: (g: GameState) => void; onQuit: () => void }) {
  const [tab, setTab] = useState<Tab>(null);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const me = game.players[game.turn];
  const house = houseById(me.house);
  const drawn = game.drawn;
  const card = drawn ? cardById(drawn.cardId) : null;
  const mood = card?.deck ?? "";
  const canEnd = !drawn;
  const hasChoices = !!card?.choices;
  const rolled = drawn?.roll != null;

  const tome = useMemo(() => {
    if (!card?.choices) return null;
    return card;
  }, [card]);

  return (
    <main className="table" data-mood={mood}>
      <div className="mood" />
      <nav className="layer tools" aria-label="Menus">
        <button className={tab === "house" ? "on" : ""} onClick={() => setTab(tab === "house" ? null : "house")} aria-label="House and Stats" title="House and Stats"><Icon d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" /></button>
        <button className={tab === "log" ? "on" : ""} onClick={() => setTab(tab === "log" ? null : "log")} aria-label="Game log" title="Game log"><Icon d="M4 5h16v11H9l-5 4z" /></button>
        <button className={tab === "rules" ? "on" : ""} onClick={() => setTab(tab === "rules" ? null : "rules")} aria-label="Rules" title="Rules"><Icon d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6zM12 6v13" /></button>
      </nav>

      <div className="layer turnbar" aria-label="Turn order">
        {game.players.map((p, i) => (
          <div key={i} className={`p ${i === game.turn ? "on" : ""}`} aria-current={i === game.turn}>
            <img src={houseById(p.house).avatar} alt="" />Player {i + 1}<small>{p.name !== `Player ${i + 1}` ? p.name + " · " : ""}{houseById(p.house).name}</small>
          </div>
        ))}
      </div>
      <div className="layer banner" role="status">Round {game.round} · {me.name}'s turn{game.omenDue ? " · Draw an Omen" : ""}</div>

      <div className="layer decks">
        {DECKS.map((d) => (
          <button key={d.id} className={`deck ${d.id === "omen" && game.omenDue && !drawn ? "due" : ""}`} disabled={!!drawn} onClick={() => setGame(drawCard(game, d.id, rng))} aria-label={`Draw ${d.label}. ${d.note}`} title={d.note}>
            <img src={d.back} alt="" /><span className="n">{game.decks[d.id].length || "↻"}</span>
          </button>
        ))}
      </div>

      <div className="layer mine">
        <figure>
          <figcaption>Your House</figcaption>
          {house.art ? <div className="cf"><img src={house.art} alt={`House ${house.name}`} /></div> : <HouseGen name={house.name} motto={house.motto} />}
        </figure>
        <figure>
          <figcaption>Progenitor</figcaption>
          {house.art ? <div className="cf"><img src={house.art} alt={`${house.name} progenitor`} /></div> : <HouseGen name={`${house.name} Progenitor`} motto={`${me.progenitors} remain`} />}
        </figure>
      </div>

      {card && drawn && (
        <div className="layer cardwrap">
          <CardFace card={card} />
          {card.deck === "antique" && !drawn.kept && <p style={{ margin: 0, textAlign: "center", background: "var(--panel)", padding: "4px 12px" }}>Effects: {card.effects}. {card.special}</p>}
          {hasChoices && !rolled && (
            <div className="choices">{card.choices!.map((c, i) => (
              <button key={c.label} className={`btn ${drawn.choice === i ? "primary" : ""}`} onClick={() => setGame(chooseOption(game, i))}>{c.label}</button>
            ))}</div>
          )}
          <div className="choices">
            {!rolled && <button className="btn primary" disabled={hasChoices && drawn.choice === null} onClick={() => setGame(rollForCard(game, rng))}>Roll d6</button>}
            {rolled && <span className="die" aria-label={`Rolled ${drawn.roll}`}>{drawn.roll}</span>}
            {card.deck === "antique" && !drawn.kept && <button className="btn primary" onClick={() => setGame(keepAntique(game))}>Keep (add to Vault)</button>}
            {drawn.outcome?.effects?.map((e, i) => e.draw && (
              <button key={i} className="btn" onClick={() => setGame(drawCard(dismissCard(game), e.draw as DeckId, rng))}>Draw {e.draw}{e.note?.startsWith("Draw 2") ? " (x2)" : ""}</button>
            ))}
            <button className="btn" onClick={() => setGame(dismissCard(game))}>{card.deck === "antique" && !drawn.kept ? "Discard" : "Done"}</button>
          </div>
        </div>
      )}

      {tome && drawn && (
        <aside className="layer tome" aria-label="Tome of Shadows">
          <h4>Event: {tome.title}</h4>
          <p className="ln">Roll 1d6 to determine your outcome, based on your decision.</p>
          {tome.choices!.map((c, ci) => (
            <div key={c.label} style={{ opacity: drawn.choice !== null && drawn.choice !== ci ? .45 : 1 }}>
              <h4>{c.label}</h4>
              {c.outcomes.map((o, oi) => {
                const hit = rolled && drawn.choice === ci && drawn.roll! >= o.range[0] && drawn.roll! <= o.range[1];
                return <p key={oi} className={`ln ${hit ? "res" : ""}`}>{o.range[0] === o.range[1] ? o.range[0] : `${o.range[0]}-${o.range[1]}`} · {o.text}{o.effects?.[0]?.note ? ` (${o.effects[0].note})` : o.effects?.[0]?.draw ? ` (Draw ${o.effects[0].draw}.)` : ""}</p>;
              })}
            </div>
          ))}
        </aside>
      )}

      <button className="layer btn endturn" disabled={!canEnd} onClick={() => setGame(endTurn(game))} title={canEnd ? "Pass to the next player" : "Finish the drawn card first"}>End turn</button>

      {tab && (
        <aside className="layer side" aria-label="Menu">
          <button className="close" onClick={() => setTab(null)} aria-label="Close menu">×</button>
          {tab === "rules" && <RulesPanel />}
          {tab === "log" && <div className="log"><h3 style={{ marginBottom: 8 }}>Game log</h3>{game.log.map((l, i) => <p key={i}>{l}</p>)}<div className="actions"><button className="btn" onClick={() => { if (confirmQuit) onQuit(); else setConfirmQuit(true); }}>{confirmQuit ? "Tap again to quit and clear" : "Quit game"}</button></div></div>}
          {tab === "house" && (
            <div>
              <h3>House {house.name}</h3>
              <p style={{ color: "var(--dim)", margin: ".3rem 0" }}>{house.epithet} · <em>{house.motto}</em></p>
              <p style={{ fontSize: ".95rem" }}>{house.blurb}</p>
              <h3 style={{ margin: "14px 0 6px" }}>{me.name}'s Stats</h3>
              {STATS.map((s) => (
                <div className={`stat ${s === house.core ? "core" : ""}`} key={s}>
                  <span>{s}{s === house.core ? " (core)" : ""}</span>
                  <button aria-label={`Lower ${s}`} onClick={() => setGame(adjustStat(game, game.turn, s, -1))}>−</button>
                  <b>{me.stats[s] > 0 ? "+" : ""}{me.stats[s]}</b>
                  <button aria-label={`Raise ${s}`} onClick={() => setGame(adjustStat(game, game.turn, s, 1))}>+</button>
                </div>
              ))}
              <div className="stat"><span>Progenitors</span>
                <button aria-label="Lose a Progenitor" onClick={() => setGame(adjustProgenitors(game, game.turn, -1))}>−</button><b>{me.progenitors}</b>
                <button aria-label="Gain a Progenitor" onClick={() => setGame(adjustProgenitors(game, game.turn, 1))}>+</button></div>
              <h3 style={{ margin: "14px 0 6px" }}>Antiques</h3>
              {me.antiques.length === 0 ? <p style={{ color: "var(--dim)" }}>None yet.</p> : me.antiques.map((id, i) => <p key={i} style={{ margin: ".2rem 0" }}>{CARDS.find((c) => c.id === id)?.title}</p>)}
            </div>
          )}
        </aside>
      )}
    </main>
  );
}

function HouseGen({ name, motto }: { name: string; motto: string }) {
  return (<div className="cf gen" data-deck="verdict"><div className="tx" style={{ margin: 6, padding: 8 }}><h3 style={{ fontSize: "1rem" }}>{name}</h3><p style={{ fontSize: ".8rem" }}>{motto}</p></div></div>);
}
