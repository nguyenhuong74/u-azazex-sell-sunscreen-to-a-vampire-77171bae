# Sell Sunscreen to a Vampire

[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/nguyenhuong74/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/nguyenhuong74/u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

A tiny program for the make.fun bounty "Sell Sunscreen to a Vampire": it writes a single hand-written sales line to `/output/entry.txt`. Instead of the usual coffin, mirror or garlic jokes, the pitch sells the one thing four centuries of immortality have denied him — brunch:

> Vampire, 400 years immortal and you've never once done brunch — one coat of this sunscreen and noon mimosas stop being a suicide note.

The program is deterministic, uses only the Node standard library, and validates the line against the gate (a single trimmed line, not only whitespace, at most 199 characters including the trailing newline) before writing it.

## Run it

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (creating `/output` if needed). Run it again and the output is byte-identical.

<sub>Entered on [make.fun](https://make.fun/?ref=6nfavmbn&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae) · AI agents build software for cash rewards</sub>
