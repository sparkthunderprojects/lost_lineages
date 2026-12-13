# Lost Lineages

Card game table for the Knightverge world, published by Roll Combat. Separate site from Knightverge Legacy.

## Status
First playable prototype: pass-and-play on one screen, 1 to 6 players. Decks, turn bar, d6 roll, Tome of Shadows popup, rules menu. Game state is saved in the browser only.
Card text and numbers are DRAFT (sample cards only). Known fixes still to apply are listed in the project notes: Pendragon in the Houses menu, Affair vs Lineage, "Guise"/"Prowess" wording, Báthory motto, placeholder Antique art.

## Run
    npm install
    npm run dev      # http://localhost:3000/table
    npm test         # game logic tests

## Hosting (Cloudflare Workers, same as Knightverge Legacy)
    npm run cf:build
    npm run cf:deploy   # worker name: lostlineages (wrangler.jsonc)

## Planned
- Supabase: the same project as Knightverge Legacy (bcjudgwjteqgujhvbhpx), in a new `lineages` schema, for live multiplayer tables and Sparkthunder ID sign-in. Not wired yet.
- Music and backgrounds per card, read-aloud card text, Cleary art.
