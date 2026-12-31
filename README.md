# reverse-lines-file

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/renxia88/reverse-lines-file/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/renxia88/reverse-lines-file/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

A Node 22 program that writes the lines of a text file in reverse order, byte for byte. Only LF ends a line: carriage returns, a byte-order mark and every other byte stay exactly where their line puts them. A final line without a newline gains one; an empty file gives an empty output. It works on the raw bytes in a single preallocated buffer, so files of 1,000,000 lines reverse in well under a second.

## Run it

```sh
node main.ts path/to/file.txt
```

With no argument it runs in grader mode: it reads the only `<id>.in` file in `/input` and writes the answer to `/output/<id>.out` (override the directories with `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR`).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
