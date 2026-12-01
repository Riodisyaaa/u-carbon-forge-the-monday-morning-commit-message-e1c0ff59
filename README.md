# The Monday Morning Commit Message

A single-sentence git commit message explaining why production broke on Monday morning, entered in the [make.fun bounty](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59).

[![make.fun](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/Riodisyaaa/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/Riodisyaaa/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

## The entry

> fix: production broke Monday because Friday's deploy passed every test except the one where a user logs in

## How it works

`main.ts` (Node 22, no dependencies beyond `node:fs`) writes one plain string constant — the commit message above — to `/output/entry.txt`, with no trailing newline. The output is a fixed constant, so every run produces byte-identical output.

Run it with:

```sh
node main.ts
```
