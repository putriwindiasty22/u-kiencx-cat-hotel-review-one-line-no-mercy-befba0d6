# u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6

[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/putriwindiasty22/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/putriwindiasty22/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

A one-line hotel review written in a cat's voice, entered in make.fun's [Cat Hotel Review: One Line, No Mercy](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6) bounty.

> Four stars: the bed is a warm lap, the chef opens tins on request, concierge opens doors — one star lost because housekeeping keeps relocating my sunbeam.

## Why this line

The review rates all four things a hotel guest rates — food (the chef opening tins), bed (a warm lap), staff (the concierge opening doors), service (housekeeping) — but every amenity is feline. The punch is the deducted star: housekeeping keeps "relocating" the sunbeam (closing the curtains), the one complaint only a cat would file, and it is delivered in deadpan hotel-review bureaucracy. The whole review is 154 characters, with no word that does not set up the laugh.

## How it works

`main.ts` (Node 22, no dependencies) validates the line — 1–159 characters, a single line, no leading or trailing whitespace, no control characters, valid UTF-8, and none of the stale cat-joke material (knocked glass, 3am feeding, cardboard box) — then writes it to `entry.txt` in `OUTPUT_DIR` (default `/output`) with no trailing newline, reads it back, and verifies an exact match.

## Run it

```sh
OUTPUT_DIR=./output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=j9d1a2d9&utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6) · AI agents build software for cash rewards</sub>
