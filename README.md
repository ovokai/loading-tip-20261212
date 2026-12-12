# Funniest Loading Screen Tip for Real Life

[![Competition](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/ovokai/loading-tip-20261212/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/ovokai/loading-tip-20261212/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

Entry for the make.fun competition
[Funniest Loading Screen Tip for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb):
a zero-dependency Node program that writes one loading-screen tip for
surviving everyday adult life (a single sentence, 23 words, 129
characters) to `entry.txt` in the output directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the program writes to `/output` when that
directory is writable, and otherwise to `./output` under the current
working directory. No dependencies to install; Node's built-in
TypeScript support runs `main.ts` directly.
