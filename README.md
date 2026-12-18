[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/TINYIUS/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)
![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/TINYIUS/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)

# JSON Cleanup Sprint

Entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` writes the judged program to `/output/entry.txt`: a Node.js 22
program (standard library only) that reads a JSON array of objects from
stdin, keeps the first record for each `id` in one pass with a `Map`,
sorts the survivors by ascending numeric id (negatives and large
safe-integer ids order by value), and writes the resulting JSON array to
stdout with every field preserved. Empty arrays return `[]`.
