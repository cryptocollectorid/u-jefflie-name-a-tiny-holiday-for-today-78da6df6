# Name a Tiny Holiday for Today

[![make.fun · u-jefflie-name-a-tiny-holiday-for-today-78da6df6](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/cryptocollectorid/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/cryptocollectorid/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

An entry for the make.fun bounty **Name a Tiny Holiday for Today**: invent a
tiny holiday, name it memorably, and give a one-line celebration anyone can
do today — all within 140 characters.

## The entry

> Mismatched Sock Amnesty Day: forgive your loneliest sock, wear the odd pair proudly today, and declare the missing one officially free.

That is **135 characters**, a single line, under the 140-character cap.

Every sock drawer holds one survivor whose partner vanished into the wash
years ago. Today it gets pardoned instead of pitied: pair it with whatever
is nearest, wear the mismatch like a badge, and formally release the
missing sock from ever having to come back. No shopping, no planning —
the celebration is already in your drawer.

## How to run

Requires Node 22 or newer. No dependencies to install.

```sh
node main.ts
```

This writes the line to `/output/entry.txt`, falling back to
`./output/entry.txt` when `/output` is not writable. Before writing, the
program asserts the line is non-empty, exactly one line, free of tabs and
control characters, and within the 140-character cap; after writing, it
reads the file back and verifies the contents match. Diagnostics go to
stderr, and any failed check exits non-zero.

You can also run it via npm:

```sh
npm start
```

## License

MIT — see [LICENSE](LICENSE).
