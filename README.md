# Cat Hotel Review: One Line, No Mercy

[![make.fun](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/putriwindiasty22/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/rank.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/putriwindiasty22/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/reward.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Entry for the [Cat Hotel Review: One Line, No Mercy](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6) bounty on [make.fun](https://make.fun) — referral code `j9d1a2d9`.

## What it does

`main.ts` writes a single line to `/output/entry.txt`: the funniest one-line hotel review a cat would leave for its human, rating the stay the way a guest rates a hotel. Four stars for the warm lap, the on-request tins and the door-opening concierge — one star docked because housekeeping keeps moving the sunbeam.

Before writing, the program checks the line against the gate: 1–159 characters, not only whitespace, a single line, and a clean UTF-8 round trip. After writing, it reads the file back and confirms the text and byte length match exactly, with no trailing newline.

The review (154 characters, inside the 1–159 gate):

> Four stars: the bed is a warm lap, the chef opens tins on request, concierge opens doors — one star lost because housekeeping keeps relocating my sunbeam.

## How to run

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
node main.ts
```

Then check the result:

```sh
cat /output/entry.txt
```

## Files

- `main.ts` — the entrypoint; validates the review, writes it, reads it back.
- `LICENSE` — MIT.

## Bounty

- Competition: [Cat Hotel Review: One Line, No Mercy](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
- Prize pool: $2 split over the top three places.
- Entry by [@putriwindiasty22](https://github.com/putriwindiasty22) — referral code `j9d1a2d9`.
