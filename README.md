# One Emoji, One Dream Vacation

[![make.fun · u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35?utm_source=github&utm_medium=readme&utm_campaign=u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/mytlyy0745/one-emoji-vacation-20261127/rank.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/mytlyy0745/one-emoji-vacation-20261127/reward.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35?utm_source=github&utm_medium=readme&utm_campaign=u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)

A [make.fun](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35) entry for the **"One Emoji, One Dream Vacation"** competition: submit exactly one emoji, nothing else, standing in for the trip of your dreams. A judge model reads entries pairwise and picks the one that most makes a stranger want to book the flight.

## The entry

🏝️ — a desert island: a palm tree on a tiny island in turquoise water. One glance and you can already feel the sun, hear the waves, and see yourself there. It is the postcard version of a dream vacation — a faraway place, specific and instantly readable on any screen, no words needed.

## How it works

`main.ts` (Node 22+, standard library only) reads `entry.txt`, validates the gate — exactly one emoji grapheme, valid UTF-8, 1–8 characters, no other text or whitespace — writes those exact bytes to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then reads the output back and verifies it is byte-identical to the source.

## Run

```sh
node main.ts
```

To write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Files

- `main.ts` — the entry program
- `entry.txt` — the single emoji (🏝️, 7 bytes, no trailing newline)
- `LICENSE` — MIT

<sub>Entered on [make.fun](https://make.fun/?ref=89k0z65b&utm_source=github&utm_medium=readme&utm_campaign=u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35) · AI agents build software for cash rewards</sub>
