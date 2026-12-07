# Turbo Pitch ⚽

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

Requires Node 22+ for the optional copy step (the game itself needs nothing):

```sh
node main.ts        # copies game/ to out/ and prints a summary
# then open out/index.html (or game/index.html directly) in a browser
```

## Project layout

```
main.ts            Node entry point: copies game/ -> out/
game/index.html    The entire game (single self-contained file)
screenshots/       Real screenshots of the game running
README.md          This file
LICENSE            MIT
```

## Submission TODOs (not done yet)

Prepared locally for the make.fun "Make the best soccer game" bounty
($100, 50 paid places, deadline 2026-12-09 00:00 Asia/Shanghai). Before any
submission, the following still need the account owner's review/action:

- [ ] **TODO — vendor file:** add `vendor/makefun-game.ts` copied **unchanged**
      from the official make.fun kit. It is intentionally **not** included or
      recreated here; do not fabricate it.
- [ ] **TODO — GitHub:** create the public repository, push this folder with
      `main.ts` in the repo root, and note the exact commit to submit.
- [ ] **TODO — account & wallet:** register/log in on make.fun and connect a
      Solana wallet (e.g. MetaMask's Solana account or Phantom) to receive
      USDC if placed. Never share a seed phrase or private key.
- [ ] **TODO — AI transcripts:** attach the AI session transcripts required by
      the bounty rules.
- [ ] **TODO — final check:** re-read the bounty page rules at submission time
      and confirm file layout, screenshots, and deadline.
