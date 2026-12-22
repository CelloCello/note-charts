import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  lstatSync,
  symlinkSync,
  realpathSync,
  rmSync,
  readdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { galleryBlocks, installCommand } from "../src/integration";

it("keeps localized galleries in sync and copies just the quoted block", () => {
  const load = (suffix: string) =>
    galleryBlocks(readFileSync("examples/gallery" + suffix + ".md", "utf8"));
  const types = (blocks: string[]) => blocks.map((b) => b.split("]")[0]);
  expect(types(load(".en"))).toEqual(types(load("")));
  const demo = "> [!steps] Recall\n>\n> 1. Close the book.";
  expect(
    galleryBlocks(
      "# Note\n\n" + demo.split("\n").join("\r\n") + "\n\n## More\n" + demo,
    ),
  ).toEqual([demo, demo]);
});

it.each(["docs/PROMPT.md", "docs/VAULT-RULES.md"])(
  "keeps %s in English while respecting the note language and callout syntax",
  (path) => {
    const text = readFileSync(path, "utf8");
    expect(text).not.toMatch(/\p{Script=Han}/u);
    expect(text).toContain("language requested by the user");
    expect(text).toContain("Keep callout identifiers and options unchanged");
    expect(text).not.toContain("/Users/");
  },
);
it.skipIf(process.platform === "win32")(
  "links a local skill only from the source root and preserves existing installs",
  () => {
    const tmp = mkdtempSync(join(tmpdir(), "nc install "));
    try {
      const src = join(tmp, "skills/note-charts");
      function install(home: string) {
        return spawnSync("/bin/sh", ["-c", installCommand], {
          cwd: tmp,
          env: { HOME: join(tmp, home), PATH: "/usr/bin:/bin" },
        }).status;
      }
      expect(install("empty")).not.toBe(0);
      expect(existsSync(join(tmp, "empty"))).toBe(false);
      mkdirSync(src, { recursive: true });
      writeFileSync(join(src, "SKILL.md"), "Sample");
      const path = (home: string) =>
        join(tmp, home, ".agents/skills/note-charts");
      expect(install("new")).toBe(0);
      expect(lstatSync(path("new")).isSymbolicLink()).toBe(true);
      expect(realpathSync(path("new"))).toBe(realpathSync(src));
      expect(install("new")).not.toBe(0);
      expect(readdirSync(src)).toEqual(["SKILL.md"]);
      mkdirSync(path("existing"), { recursive: true });
      expect(install("existing")).not.toBe(0);
      expect(readdirSync(path("existing"))).toEqual([]);
      mkdirSync(join(tmp, "broken/.agents/skills"), { recursive: true });
      symlinkSync(join(tmp, "missing"), path("broken"));
      expect(install("broken")).not.toBe(0);
      expect(lstatSync(path("broken")).isSymbolicLink()).toBe(true);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  },
);
