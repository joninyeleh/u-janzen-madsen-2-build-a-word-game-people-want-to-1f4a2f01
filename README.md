# Wordfall Chain

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/joninyeleh/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/joninyeleh/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game with a twist: **letter tiles rain into seven columns, and every word you
spell must chain onto the last one** — each word after the first must start with the
last letter of the word before it. CAT → TIGER → RAIN → NEST… How long can you keep
the chain alive before the board overflows or the 90 seconds run out?

## The twist — the chain

Most word games score words one at a time. Here every word sets the first letter of
the next one, so you are always playing two words at once: the one in your tray and
the letter you need next. The rain helps: the letter the chain needs falls more
often, so a chain never stalls for want of one letter — but the columns keep filling,
and any column that reaches the red overflow line ends the round.

## How to play

- **Click a tile** (or **type its letter**) to put it in your word tray, up to 8 letters.
- **Enter** (or the SUBMIT WORD button) submits the word. A word counts when it has
  3+ letters, starts with the chain letter, and is in the word list.
- **Backspace** returns the last tray letter to its column; clicking a tray letter
  returns just that one; CLEAR returns them all.
- **P** pauses. **Space** starts a round and plays again.
- Scoring: 10 points per letter, +5 per word already in the chain, +20 for a word of
  6–7 letters, +40 for 8 letters.
- The round ends when the 90 seconds run out or any column fills to the red line.

The how-to-play panel on the title screen shows the rules, the controls and the twist,
so the first screenshot carries them.

## Files

- `game/index.html` — the page; loads `game/src/main.js`, nothing else, no network.
- `game/src/main.js` — boot, the fixed-step loop, screens (title / play / paused / over),
  and the `?shot=start|play|end` scenes used for the screenshots.
- `game/src/world.js` — the rules and state: falling tiles, the tray, the chain rule,
  scoring, the timer, the round's end.
- `game/src/render.js` — drawing only: board, tiles, tray, HUD, panels, hit-testing.
- `game/src/input.js` — keyboard and pointer input.
- `game/src/config.js` — every tuning number and colour.
- `game/src/words.js` — the word list (~1,500 common English words) and letter weights.
- `game/src/random.js` — the seeded random generator (same seed, same game).
- `game/src/shots.js` — the screenshot scenes: a real autopilot plays the real rules.
- `main.ts` — the entry program: copies `game/` and `screenshots/` to the output
  directory and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-game.ts` — the dossier house library, unchanged from the kit.
- `screenshots/` — three real renders of the game in a browser: the how-to-play
  screen, a round in progress, and the end of a round.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the entrant's wallet claim file.

## Run

Serve `game/` with any static server and open `game/index.html` in desktop Chrome —
no install, no build step, no network:

```sh
# from the repository root, with Node 22:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes `out/game/`, `out/screenshots/` and `out/dossier.json`. Requires Node 22.
