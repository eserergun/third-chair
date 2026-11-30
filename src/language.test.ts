import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { findBanned } from "./language";

// The files people read. Paths are relative to the repository root.
const FILES = [
  "README.md",
  "SPEC.md",
  "ROADMAP.md",
  "deployments/ARCHIVE.md",
  "index.html",
  "package.json",
  "src/content.ts",
  "src/ui/App.tsx",
];

describe("language rules", () => {
  it.each(FILES)("%s uses no banned word", (file) => {
    const text = readFileSync(path.resolve(process.cwd(), file), "utf8");
    expect(findBanned(text)).toEqual([]);
  });

  it("finds a banned word as a whole word only", () => {
    expect(findBanned("The veto window stays open.")).toEqual([]);
    expect(findBanned("The funds move between the vault and the pool.")).toEqual([]);
    expect(findBanned("A better handle on mistakes.")).toEqual([]);
    expect(findBanned("Place a bet and win the prize.")).toEqual(["bet", "prize", "win"]);
  });
});
