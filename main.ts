import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = `Build [APP] for [USERS] on [STACK]; done=[ACCEPTANCE]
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
API/CLI/UI/lib: edge only. No dep w/o why; no TODO/stubs; minimal diff`;

const charCount = [...formula].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${charCount}`);
}
if (formula.trim().length === 0) {
  throw new Error("entry.txt must not be whitespace-only");
}
const required = [
  "tsc --noEmit",
  "--max-warnings=0",
  "Result",
  "golden path",
  "[APP]",
  "[STACK]",
  "[USERS]",
  "[ACCEPTANCE]",
  "noUncheckedIndexedAccess",
  "exactOptionalPropertyTypes",
  "@ts-ignore",
  "eslint-disable",
  "hostile",
  "diff stat",
];
for (const clause of required) {
  if (!formula.includes(clause)) {
    throw new Error(`formula is missing load-bearing clause: ${clause}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), formula, "utf8");
console.log(`entry.txt written: ${charCount} chars`);
