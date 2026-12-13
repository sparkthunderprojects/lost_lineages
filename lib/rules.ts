// Rules text for the in-game rules menu. DRAFT: taken from the Lost Lineages document.
export type RuleSection = { id: string; title: string; body: string[] };
export const RULES: RuleSection[] = [
  { id: "setup", title: "Setup", body: [
    "Houses: Shuffle the House cards and select one at random.",
    "Progenitors: Take the corresponding Progenitor pack, shuffle the deck and pick the top card.",
    "Card Decks: Shuffle the other card decks: Verdicts, Antiques, Duels, Lineages and Omens.",
    "Turns: Select who goes first using any method you like (suggested: the player whose birthday is next), then continue clockwise." ] },
  { id: "how-to-play", title: "How to Play", body: [
    "On your turn, draw the top Verdict card and read the event listed. When prompted, alter your Stats and resolve decisions using the Tome of Shadows and a six-sided die (d6). If a card prompts you to draw another card, do so and resolve the Event. Once you have drawn all cards, move on to the next player.",
    "When a Rival (a non-player character) rolls dice or requires Roleplay, or a Tome of Shadows entry needs reading, the next player in the turn order fulfils this role." ] },
  { id: "game-types", title: "Game Types", body: [
    "Competitive: Claim the title of Dark Regent through luck and skill. To win, remain as the Dark Regent for 3 rounds, or survive until other players run out of Progenitors.",
    "Cooperative: Achieve a mutual goal to save all Houses.",
    "Solo: Survive as long as you can." ] },
  { id: "stats", title: "Stats", body: [
    "Guile: Schemes and Deception. Menace: Intimidation and Strength. Poise: Charm and Presence. Reason: Investigation and Deduction. Stealth: Sneaking and Slyness. Wealth: Money and Treasures.",
    "Stats can reach a maximum of +10 and a minimum of -10. Once one or more Stats reach -10, your Progenitor is in grave danger." ] },
  { id: "houses", title: "Houses", body: [
    "Houses are clans of supernatural beings. Each House has natural talents and flaws, assigned +3, +2, +1, -1, -2 and -3 across the six Stats.",
    "Báthory, The Sanguine (Poise). Bishop, The Seers (Reason). Caine, The Fiends (Guile). Cleary, The Mimics (Stealth). Fáelad, The Shifters (Menace). Pendragon, The Wyverns (Wealth)." ] },
  { id: "progenitors", title: "Progenitors", body: [
    "Progenitors are the characters players act as. Each House has several, with their own Stats on top of the House card. When a Progenitor dies or disappears, you select another to continue your lineage. Once all Progenitors have fallen, so does your House.",
    "You can create more Progenitors during the game through Lineage cards, primarily triggered by Verdict cards." ] },
  { id: "roleplay", title: "Roleplay", body: [
    "Embody your Progenitors in their mannerisms, speech and decisions. It is not required, but highly encouraged.",
    "Tips: read your House description for inspiration; lean into each Progenitor's personality and goals; embrace dice rolls and random chance; bounce off other players' actions and words." ] },
  { id: "event-cards", title: "Event Cards", body: [
    "Event cards trigger choices, affect your Stats, add or remove Progenitors, grant items and add complications that affect all players.",
    "Verdict: choice-based cards with multiple outcomes. Antique: special items that help or hinder your ambitions. Duel: encounters that put your Stats to the test. Lineage: cards tailored to your House. Omen: events that could spell doom for all Progenitors and their House." ] },
  { id: "tome", title: "The Tome of Shadows", body: [
    "The Tome of Shadows contains the extra details needed for card interactions: every core Verdict outcome and Omen resolution. At this table it opens automatically when you draw a card that has an entry." ] },
  { id: "verdicts", title: "Verdicts", body: [
    "Choice-based events whose outcomes are decided by your decisions, Stats and luck. Your Stats may open up new choices or lock you out of others. They can trigger other card types." ] },
  { id: "antiques", title: "Antiques", body: [
    "Items your Progenitors collect and add to their Vault. They raise or lower your Stats and grant special abilities. Once used, the Antique is destroyed. They can be lost during Duels.",
    "When your Progenitor dies, all Antiques return to the deck unless in your Vault. When one disappears, its Antiques disappear with it." ] },
  { id: "vaults", title: "Vaults and Heirlooms", body: [
    "The Vault lets you claim one collected Antique as an Heirloom, protecting it from being destroyed, stolen or lost (outside Omen events). Heirlooms apply to all your Progenitors and can be used repeatedly. You can change your Heirloom at any time during your turn." ] },
  { id: "duels", title: "Duels", body: [
    "Go head to head with Rivals or other Progenitors. Each card says which Stat(s) can be used. Roll 1d6 and add your Stat. The highest result wins.",
    "Losing: reduce your chosen Duel Stat by 1 or sacrifice an Antique (Heirlooms excluded). If the fight is between Progenitors, the winner can reduce their own Duel Stat by 1 to gain the discarded Antique instead." ] },
  { id: "lineages", title: "Lineages", body: [
    "Lineage cards change how many Progenitors you have: create new, revive dead, locate missing, kill, or make Progenitors disappear. They can only be drawn when prompted by another card, or when your final Progenitor dies as a last chance." ] },
  { id: "omens", title: "Omens", body: [
    "Omen cards can spell doom for all Houses. Draw one at the end of each round, or when prompted by another card. Omen effects linger until resolved." ] },
  { id: "death", title: "Death and Disappearance", body: [
    "If one or more of your Stats fall to -10, roll 1d6 for each affected Stat at the end of your turn. On a 1, your Progenitor dies. If your Stats improve before the end of the turn, you do not have to roll.",
    "A Progenitor can also die or disappear when an Event card dictates it." ] },
];
