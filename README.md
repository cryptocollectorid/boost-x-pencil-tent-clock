# boost-x-pencil-tent-clock

[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/cryptocollectorid/boost-x-pencil-tent-clock/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/cryptocollectorid/boost-x-pencil-tent-clock/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

Entry for the make.fun bounty [boost-x-daily-20261212-2000](https://make.fun/bounty/boost-x-daily-20261212-2000): boosting @makefunai's newest posts on X.

Four quote posts from @themitecho, each quoting a different recent @makefunai post, are listed in `POSTS.json`:

- https://x.com/themitecho/status/2131881562476326942
- https://x.com/themitecho/status/2131881981860552889
- https://x.com/themitecho/status/2131882345682837598
- https://x.com/themitecho/status/2131882678748385520

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to `/output/POSTS.json` and exits 0. It is deterministic: no network, no wall clock, identical bytes on every run.

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Licensed under the MIT License (see `LICENSE`).
