# Turbo Pitch ⚽

[![make.fun](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/longlong520dandan-eng/turbo-pitch-soccer/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/longlong520dandan-eng/turbo-pitch-soccer/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)


A fast, complete 6-a-side soccer game that runs **offline in a desktop browser
from static files** — no build step, no network requests, no external assets.
All art is drawn on a `<canvas>` and all sound is synthesized with WebAudio.

You are **Blue**, attacking right. Two minutes on the clock: outscore the Red
CPU team before full time.

## How to play

Open `game/index.html` in any modern desktop browser (double-click works), pick
a difficulty, and hit **Kick Off**.

| Control | Action |
|---|---|
| `W A S D` / arrow keys | Move the highlighted player |
| `Shift` | Sprint |
| Mouse | Aim shots |
| Hold `Space` or mouse button, release | Charge and shoot |
| `J` | Pass to the best-placed teammate |
| `K` | Tackle / lunge |
| `Q` | Switch controlled player |
| `P` / `Esc` | Pause |
| `M` | Mute |

The controlled player auto-switches to whoever is closest to the ball (or to
the ball carrier). Goals trigger a celebration and a kickoff reset; throw-ins,
corners and goal kicks are awarded by last touch; goalkeepers rush loose balls
and parry hard shots. At 0:00 the full-time screen shows the result and offers
a rematch.

Features: striped pitch with full markings and netted goals, two distinct kits
with shirt numbers, ball physics (friction, post bounces, deflections),
dribbling, charged shooting with an aim guide and power meter, passing with
lead targets, tackling, formation-based AI for teammates and opponents (three
difficulties), scoreboard, match clock, pause, synthesized kick/whistle/goal
sounds, and confetti.

## Build / run

Requires Node 22+ for the hand-in step (the game itself needs nothing):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# copies game/ and screenshots/ into out/ and writes out/dossier.json
# then open out/game/index.html (or game/index.html directly) in a browser
```

## Project layout

```
main.ts                 Node entry point: copies game/ + screenshots/ to the
                        output directory and writes dossier.json there
vendor/makefun-game.ts  make.fun kit library, copied unchanged
game/index.html         The entire game (single self-contained file)
screenshots/            Real screenshots of the game running
README.md               This file
LICENSE                 MIT
```
