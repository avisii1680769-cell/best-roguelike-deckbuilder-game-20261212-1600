[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/avisii1680769-cell/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/avisii1680769-cell/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

# Thornclock Reliquary

Time grows as thorns. You keep a clockwork garden, climbing three terraces to reclaim your hours from the Hourmother. An original offline roguelike deckbuilder with 39 upgradeable cards, 11 enemy types, two elites, 13 passive relics, three potion slots and a branching 15-floor seeded run. All art is drawn in code; sound is WebAudio synthesis. No game dependencies, downloads, telemetry or persistence.

Bloom bursts at four stacks for 10 damage and a draw. Gear banks next-turn energy, reduces costs and retains cards. Thorn combines reflection, defensive attacks and Echo copies. Powers last for the combat, exhausted cards leave its shuffle, and every enemy telegraphs its next action. The Hourmother changes pattern at half health and enrages in phase II from turn 10.

## Controls

Click a card, then an enemy for targeted effects; skills and powers resolve on click. Hover to raise a card/read tooltips. Right-click or Esc cancels targeting.

- Enter: start/restart, confirm target, travel to focused map node or take reward.
- 1–9: select/play hand cards. Left/right: choose enemy. E or Space: end turn.
- Map: arrows select reachable rooms, Enter travels. M opens/closes map in combat.
- Rewards: 1–3 choose, 0 skips. Rooms: 1/2 choose, 0 leaves.
- Shop: 1–3 cards, 4 relic, 5 energy potion, 6 removal; 0 leaves.
- D deck, X discard. Viewer arrows select; up/down changes page; Enter upgrades/removes.
- Q/W/R use potion slots; fire targets the focused enemy.
- H help, P/Esc pause, Shift+M mute, F fullscreen, C reduce motion/flashing.

## Run it

Node 22+ (tested on Node 24): `node serve.ts`, then open the printed localhost address. `PORT` can change 8080. The game is static `game/` and runs without internet on an ordinary local static server. CSP disables external connections, inline scripts and dynamic code.

`MAKEFUN_OUTPUT_DIR=out node main.ts` copies the game and four screenshots and writes the canonical dossier using the unmodified kit vendor library. Two builds produce identical bytes.

`node tests/rules.mjs` verifies card zones, seeded replay, shuffle distribution, statuses, all card upgrades and bot runs. `node tests/browser.mjs` uses the environment's cached Playwright/Chromium for real mouse/keyboard scenarios and captures the four shots; adjust its two absolute tool paths on another machine. No dependencies are needed by the game itself.

`shots.json` lists deterministic real-render fixtures, available as `?shot=1-cover`, `?shot=2-map`, `?shot=3-reward`, `?shot=4-boss`. `window.thornclock` exposes production rule functions for local testing. Fixtures set an illustrative real state; they are not pictures or composites.

Source is separated into cards, enemy patterns, relics, statuses, map generation, combat, shop/events, drawing, card/combat/map rendering, art, input, audio and shot setup. See `VALIDATION.md` for evidence and limitations.
