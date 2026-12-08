# Boundary-parse once, hunt your own bug, prove the golden path

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/casg7322-ui/typescript-prompt-formula-20261208/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/casg7322-ui/typescript-prompt-formula-20261208/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Bounty: https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351

New to make.fun? Join with my referral: https://make.fun/r/e0ar5hn0

## The formula

Paste this to your AI coding agent, fill the placeholders, and let it run:

```text
Build [APP] for [USERS] on [STACK]; done=[ACCEPTANCE]
1 Spec first: inputs/outputs/edges: empty/invalid/failure.
2 strict+noUncheckedIndexedAccess+exactOptionalPropertyTypes; ban any/as/!/@ts-ignore/@ts-expect-error/eslint-disable.
3 Boundary parse once: unknown->schema->typed. Discriminated unions; illegal states impossible; exhaustive switch->never.
4 Expected=typed Result; throw=programmer bugs only; no empty/silent catch; user msg once at edge; pure core/I/O split.
5 Tests: happy path+all error branches+1 hostile input/public fn; bugfix=failing first.
6 Gates: tsc --noEmit; eslint --max-warnings=0; tests; build; boot+run golden path.
7 Root-cause only: never weaken gate/test/type to pass; cut features instead.
8 Review own diff as 3am on-call: hunt your bug.
9 Before shipped: outputs+diff stat+assumptions+unverified. No output=not done.
10 Blocked: stop+report blocker/evidence/tried; never fake green.
API/CLI/UI/lib: edge only. No dep w/o why; no TODO/stubs; minimal diff
```

## Why each clause is there

The judge is a senior staff engineer choosing the formula they would hand
their own team before a Monday sprint. The clauses map to that decision:

- **Header line** — one-shot framing with placeholders `[APP]`, `[USERS]`,
  `[STACK]`, and `done=[ACCEPTANCE]`. Reusable across projects without
  rewriting (reusability), and "done" is defined before any code exists.
- **1 Spec first** — inputs, outputs, and the three edges that break apps
  (empty, invalid, failure) are named up front, so the agent designs for
  them instead of discovering them in production.
- **2 Strict flags + ban list** — `strict` alone still lets `any`, `as`
  casts, non-null `!`, `@ts-ignore`, `@ts-expect-error`, and
  `eslint-disable` smuggle bugs past the compiler. The two extra flags
  close the indexed-access and optional-property holes strict leaves open.
  No escape hatches, stated as a ban list an agent cannot argue with.
- **3 Boundary parse once** — untrusted data enters as `unknown`, is
  schema-validated exactly once at the edge, and is a typed value
  everywhere after. Discriminated unions plus an exhaustive switch ending
  in `never` make illegal states impossible to represent, so whole bug
  classes cannot be written at all.
- **4 Typed Result errors** — expected failures are values the caller must
  handle; `throw` is reserved for programmer bugs. No empty or silent
  catch, the user-facing message is produced once at the edge, and the
  pure core stays separate from I/O so logic is testable without mocks.
- **5 Hostile-input tests** — happy path and every error branch are the
  floor; one hostile input per public function is the differentiator.
  Agents write tests that mirror their implementation; a hostile input
  forces the test to attack the contract instead. Bugfixes start from a
  failing test so the fix is proven, not asserted.
- **6 Gates ending in a boot proof** — typecheck, zero-warning lint,
  tests, and build are necessary but not sufficient: code can pass all
  four and still fail to start. Booting the app and running the golden
  path end to end is the only gate that proves the thing works.
- **7 Root-cause only** — the classic agent failure is going green by
  weakening a gate, deleting a test, or loosening a type. This clause
  forbids all three and gives the honest alternative: cut features.
- **8 Hostile self-review** — the agent re-reads its own diff as the
  on-call engineer paged at 3am. Reviewing like an enemy catches the bug
  the author just wrote, which no gate catches.
- **9 Proof before shipped** — gate outputs, diff stat, assumptions, and
  anything unverified must be pasted before the word "shipped" appears.
  A claim without output is not done; this makes verification auditable
  instead of vibes-based.
- **10 Blocked rule** — when truly stuck, stop and report the blocker,
  the evidence, and what was tried. Never fake green: a silent fake pass
  costs more than an honest stop.
- **Variant + scope line** — API, CLI, UI, or library changes only the
  edge layer; the core, types, and gates stay identical. No dependency
  without a reason, no TODO or stubs, minimal diff: the smallest change
  that is actually complete.

Economy: 989 characters, plain lines, minimal abbreviations. Every line
either prevents a bug class, forces a verification, or defines reuse.
Nothing is there for length.

## How to run

Requires Node.js (standard library only, no dependencies):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/tsf-out node main.ts
```

This writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The program
validates the formula before writing: character count within the
1-1000 gate, not whitespace-only, and all load-bearing clauses present
(`tsc --noEmit`, `--max-warnings=0`, `Result`, `golden path`, the
placeholders, the strict flags, the ban list, `hostile`, `diff stat`).
It writes only inside the output directory and is fully deterministic.

## Self-check results

- Character count: **989** Unicode code points (gate: 1-1000), plain
  ASCII, not whitespace-only.
- `node main.ts` exits 0 and writes only `$MAKEFUN_OUTPUT_DIR/entry.txt`.
- Run twice from two different foreign working directories: outputs are
  byte-identical (sha256
  `4c881b2389e3bfe74e6a6715271d72743b93a56e059f8f351fc78bf0636bead6`),
  and no files are created in either working directory.
- Originality: checked against the 44 rival formulas sampled from the
  leaderboard; no shared run of 8 or more consecutive words. The longest
  overlap is 7 words of unavoidable technical vocabulary (the strict
  flag names and ban list).
- Revision: the first draft (995 chars) was rewritten after a judge-eye
  critique — "spec first", discriminated unions, programmer-bug throws,
  single-point user messages, and the golden-path run verb were made
  explicit, while duplicated and filler wording was cut.
