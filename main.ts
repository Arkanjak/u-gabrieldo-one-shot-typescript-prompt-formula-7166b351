// One-Shot TypeScript Prompt Formula — make.fun entry (program/v1).
// Writes the reusable prompt formula to /output/entry.txt.
// Gate: UTF-8 text, 1-1000 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula: paste-ready, parameterized, project-agnostic.
const FORMULA = [
  "You are a senior TypeScript engineer. Build [APP] with [STACK] to do [GOAL].",
  "Rules (non-negotiable): strict TypeScript — strict:true, no any, no unknown casts,",
  "no @ts-ignore, no non-null assertions; every function fully typed, no implicit any.",
  "Handle every error explicitly: no silent catch, no swallowed promise, no TODOs,",
  "no stubs, no mock data. Ship source, unit tests for every public function plus",
  "edge cases, and README run steps. Work in order: types first, then",
  "implementation, then tests, then verification. If a requirement is ambiguous,",
  "pick the simplest reading, state it in the README, and build exactly that.",
  "Verify before you call it done: run typecheck, lint, tests, and build — all must",
  "pass with zero errors and zero warnings; fix the code, never suppress a gate.",
  "Then run the app end-to-end for every feature and paste the exact commands and",
  "outputs as proof. If any gate fails, fix it and re-run all gates.",
  "Output only finished, working code.",
].join("\n");

const here = import.meta.dirname;
const outDir = tryOutputDir();

function tryOutputDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    // Local runs without a sandbox /output: write beside this entry.
    const local = join(here, "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const text = FORMULA.trim() + "\n";
if (text.length < 1 || text.length > 1000 || !text.trim()) {
  throw new Error(`formula must be 1-1000 chars, got ${text.length}`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
