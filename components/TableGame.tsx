"use client";
import { useEffect, useMemo, useState } from "react";
import { CARDS, DECKS, HOUSES, STATS, houseById, type DeckId, type HouseId } from "@/lib/data";
import { adjustProgenitors, adjustStat, cardById, chooseOption, dismissCard, drawCard, endTurn, keepAntique, newGame, randomHouses, rollForCard, type GameState } from "@/lib/game";
import { CardFace, Tilt } from "./CardFace";
import { Die } from "./Die";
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
  const pick = (i: number, id: HouseId) => {
    const other = houses.indexOf(id);
    const next = houses.slice();
    if (other >= 0 && other !== i) next[other] = houses[i]; // swap so every House stays unique
    next[i] = id; setHouses(next);
  };
  return (
    <main className="stage table-root"><div className="hero">
      <p className="teyebrow">Knightverge presents</p>
      <h1 className="title">Lost Lineages</h1>
      <p className="lede">Choose who sits at the table. Each player leads a different House.</p>
      <section className="tframe setup-card">
        <h2>The Table</h2>
        <p className="sub">Players</p>
        <div className="count" role="group" aria-label="Number of players">
          {[1, 2, 3, 4, 5, 6].map((n) => <button key={n} className={`btn ${n === count ? "primary" : ""}`} onClick={() => setCount(n)}>{n}</button>)}
        </div>
        {rows.map((i) => (
          <div className="prow" key={i}>
            <label className="pname"><small>Player {i + 1} · House {houseById(houses[i]).name}</small>
              <input className="tfield" placeholder={`Player ${i + 1}`} value={names[i]} onChange={(e) => setNames(names.map((n, j) => j === i ? e.target.value : n))} aria-label={`Player ${i + 1} name`} />
            </label>
            <div className="picks" role="group" aria-label={`Player ${i + 1} House`}>
              {HOUSES.map((h) => (
                <button key={h.id} className={`pick ${houses[i] === h.id ? "on" : ""}`} onClick={() => pick(i, h.id)} aria-label={`House ${h.name}`} aria-pressed={houses[i] === h.id} title={`House ${h.name}: ${h.motto}`}>
                  <img src={h.avatar} alt="" />
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="actions">
          <button className="btn" onClick={() => setHouses(randomHouses(6, rng))}>Random Houses</button>
          <button className="btn primary" onClick={() => onStart(newGame(rows.map((i) => ({ name: names[i], house: houses[i] })), rng))}>Begin the game</button>
        </div>
      </section>
    </div></main>
  );
}

const Icon = ({ d }: { d: string }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden><path d={d} /></svg>);

const GLOW: Record<string, string> = { verdict: "rgba(110,160,230,.45)", omen: "rgba(230,70,70,.5)", duel: "rgba(240,150,60,.5)", antique: "rgba(230,200,80,.5)", lineage: "rgba(190,100,230,.5)" };

function Play({ game, setGame, onQuit }: { game: GameState; setGame: (g: GameState) => void; onQuit: () => void }) {
  const [tab, setTab] = useState<Tab>(null);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const me = game.players[game.turn];
  const house = houseById(me.house);
  const drawn = game.drawn;
  const card = drawn ? cardById(drawn.cardId) : null;
  const deckInfo = card ? DECKS.find((d) => d.id === card.deck)! : null;
  const hasChoices = !!card?.choices;
  const rolled = drawn?.roll != null;
  const toggle = (t: Tab) => setTab(tab === t ? null : t);

  return (
    <main className="tbl table-root" data-mood={card?.deck ?? ""}>
      <div className="mood" />
      <nav className="layer rail tframe" aria-label="Menus">
        <button className={tab === "house" ? "on" : ""} onClick={() => toggle("house")} aria-label="House and Stats"><Icon d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />House</button>
        <button className={tab === "log" ? "on" : ""} onClick={() => toggle("log")} aria-label="Game log"><Icon d="M5 4h14v16H5zM9 9h6M9 13h6" />Log</button>
        <button className={tab === "rules" ? "on" : ""} onClick={() => toggle("rules")} aria-label="Rules"><Icon d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6zM12 6v13" />Rules</button>
      </nav>

      <div className="layer turnbar tframe" aria-label="Turn order">
        {game.players.map((p, i) => (
          <div key={i} className={`seat ${i === game.turn ? "on" : ""}`} aria-current={i === game.turn}>
            <div className="av"><img src={houseById(p.house).avatar} alt="" /></div>
            <span className="pg" title="Progenitors remaining">{p.progenitors}</span>
            <b>{p.name}</b><small>{houseById(p.house).name}</small>
          </div>
        ))}
      </div>
      <div className="layer banner" role="status">Round {game.round} · {me.name}{game.omenDue ? " · Draw an Omen" : ""}</div>

      <div className="layer decks">
        {DECKS.map((d) => (
          <button key={d.id} className={`deck ${d.id === "omen" && game.omenDue && !drawn ? "due" : ""}`} disabled={!!drawn} onClick={() => setGame(drawCard(game, d.id, rng))} aria-label={`Draw ${d.label}. ${d.note}`} title={d.note}>
            <span className="stack s2" /><span className="stack s1" />
            <img src={d.back} alt="" /><span className="n">{game.decks[d.id].length || "↻"}</span>
          </button>
        ))}
      </div>

      <div className="layer hand">
        <div className="hcard"><h4>Your House</h4><Tilt>{house.art ? <div className="cf"><img src={house.art} alt={`House ${house.name}`} /></div> : <HouseGen name={house.name} motto={house.motto} />}</Tilt></div>
        <div className="hcard"><h4>Progenitor</h4><Tilt>{house.art ? <div className="cf"><img src={house.art} alt={`${house.name} progenitor`} /></div> : <HouseGen name={`${house.name} Progenitor`} motto={`${me.progenitors} remain`} />}</Tilt></div>
      </div>

      <div className="layer statstrip tframe" aria-label={`${me.name}'s Stats`}>
        {STATS.map((s) => (
          <div key={s} className={`chip ${me.stats[s] > 0 ? "pos" : me.stats[s] < 0 ? "neg" : ""} ${s === house.core ? "core" : ""}`}>
            <span>{s}</span><b>{me.stats[s] > 0 ? "+" : ""}{me.stats[s]}</b>
          </div>
        ))}
      </div>

      {card && drawn && deckInfo && (
        <div className="layer cardwrap">
          <div className="flip" key={drawn.uid ?? drawn.cardId}>
            <div className="flip-in">
              <span className="glow" style={{ ["--glowc" as string]: GLOW[card.deck] }} />
              <div className="face back"><div className="cf"><img src={deckInfo.back} alt="" /></div></div>
              <div className="face"><CardFace card={card} /></div>
            </div>
          </div>
          {card.deck === "antique" && !drawn.kept && <p className="note">Effects: {card.effects}. {card.special}</p>}
          {hasChoices && !rolled && (
            <div className="choices">{card.choices!.map((c, i) => (
              <button key={c.label} className={`btn ${drawn.choice === i ? "sel" : ""}`} onClick={() => setGame(chooseOption(game, i))}>{c.label}</button>
            ))}</div>
          )}
          <div className="choices">
            {!rolled && <button className="btn primary" disabled={hasChoices && drawn.choice === null} onClick={() => setGame(rollForCard(game, rng))}>Roll d6</button>}
            {rolled && <><Die key={`${drawn.uid}-${drawn.roll}`} value={drawn.roll!} /></>}
            {card.deck === "antique" && !drawn.kept && <button className="btn primary" onClick={() => setGame(keepAntique(game))}>Keep in Vault</button>}
            {drawn.outcome?.effects?.map((e, i) => e.draw && (
              <button key={i} className="btn" onClick={() => setGame(drawCard(dismissCard(game), e.draw as DeckId, rng))}>Draw {e.draw}{e.note?.startsWith("Draw 2") ? " (x2)" : ""}</button>
            ))}
            <button className="btn" onClick={() => setGame(dismissCard(game))}>{card.deck === "antique" && !drawn.kept ? "Discard" : "Done"}</button>
          </div>
        </div>
      )}

      {card?.choices && drawn && (
        <aside className="layer tome tframe" aria-label="Tome of Shadows">
          <h4>Event: {card.title}</h4>
          <p className="ln" style={{ borderLeft: 0 }}>Roll 1d6 to determine your outcome, based on your decision.</p>
          {card.choices.map((c, ci) => (
            <div key={c.label} style={{ opacity: drawn.choice !== null && drawn.choice !== ci ? .4 : 1, transition: "opacity .3s" }}>
              <h5>{c.label}</h5>
              {c.outcomes.map((o, oi) => {
                const hit = rolled && drawn.choice === ci && drawn.roll! >= o.range[0] && drawn.roll! <= o.range[1];
                return <p key={oi} className={`ln ${hit ? "res" : ""}`}><b>{o.range[0] === o.range[1] ? o.range[0] : `${o.range[0]}-${o.range[1]}`}</b>{o.text}{o.effects?.[0]?.note ? ` (${o.effects[0].note})` : o.effects?.[0]?.draw ? ` (Draw ${o.effects[0].draw}.)` : ""}</p>;
              })}
            </div>
          ))}
        </aside>
      )}

      <button className="layer btn endturn" disabled={!!drawn} onClick={() => setGame(endTurn(game))} title={drawn ? "Finish the drawn card first" : "Pass to the next player"}>End turn</button>

      {tab && (
        <aside className="layer side" aria-label="Menu">
          <button className="close" onClick={() => setTab(null)} aria-label="Close menu">×</button>
          {tab === "rules" && <><h3>Rules</h3><RulesPanel /></>}
          {tab === "log" && <div className="log"><h3>Game log</h3>{game.log.map((l, i) => <p key={i}>{l}</p>)}<div className="actions"><button className="btn" onClick={() => { if (confirmQuit) onQuit(); else setConfirmQuit(true); }}>{confirmQuit ? "Tap again to quit and clear" : "Quit game"}</button></div></div>}
          {tab === "house" && (
            <div>
              <h3>House {house.name}</h3>
              <p style={{ color: "var(--dim)", margin: ".2rem 0" }}>{house.epithet} · <em>{house.motto}</em></p>
              <p style={{ fontSize: "1rem" }}>{house.blurb}</p>
              <h3 style={{ margin: "16px 0 6px" }}>{me.name}'s Stats</h3>
              {STATS.map((s) => (
                <div className={`stat ${s === house.core ? "core" : ""}`} key={s}>
                  <span>{s}{s === house.core ? " · core" : ""}</span>
                  <button aria-label={`Lower ${s}`} onClick={() => setGame(adjustStat(game, game.turn, s, -1))}>−</button>
                  <b>{me.stats[s] > 0 ? "+" : ""}{me.stats[s]}</b>
                  <button aria-label={`Raise ${s}`} onClick={() => setGame(adjustStat(game, game.turn, s, 1))}>+</button>
                </div>
              ))}
              <div className="stat"><span>Progenitors</span>
                <button aria-label="Lose a Progenitor" onClick={() => setGame(adjustProgenitors(game, game.turn, -1))}>−</button><b>{me.progenitors}</b>
                <button aria-label="Gain a Progenitor" onClick={() => setGame(adjustProgenitors(game, game.turn, 1))}>+</button></div>
              <h3 style={{ margin: "16px 0 6px" }}>Antiques</h3>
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
