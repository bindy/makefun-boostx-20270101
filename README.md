# Boost X — four quote posts

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261231-2000.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261231-2000/bindy/makefun-boostx-20270101/rank.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261231-2000/bindy/makefun-boostx-20270101/reward.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)

Entry for the Boost X daily bounty on [make.fun](https://make.fun/bounty/boost-x-daily-20261231-2000):
four quote posts from one public X account, each quoting a different
@makefunai post from the bounty's pool, each in words of its own,
carrying the @makefunai tag and the account's play code
`makefun-needle-binder-pipeline`. The same account likes each
@makefunai post it answers.

The pool posts quoted:

- Judge SIM, a courtroom game built with Claude Code —
  https://x.com/makefunai/status/2137645462320742699
- Deniz Sancar, who says he can't code —
  https://x.com/makefunai/status/2137005203589406988
- Tiny Harvest, a cozy farming game —
  https://x.com/makefunai/status/2134386836470653401
- BroFri, a truck route planner that avoids low bridges —
  https://x.com/makefunai/status/2135286657523802336

`POSTS.json` lists the four quote posts. `main.ts` (Node, standard
library only) copies `POSTS.json` into the output directory unchanged:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Scoring is the posts' own counts gained after entry: likes plus twice
the reposts and twice the quotes, read by the house from X.
