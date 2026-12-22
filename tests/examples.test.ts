import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { parseTable } from "../src/model";

// Check the simple, quoted pipe tables used by our copyable snippets.
// Obsidian itself handles full Markdown parsing at runtime.
it.each([
  "README.md",
  "README.zh-TW.md",
  "docs/AI-WRITING.md",
  "examples/practice.md",
])(
  "keeps the three chart examples in %s compatible with the renderer",
  (path) => {
    const lines = readFileSync(path, "utf8").split(/\r?\n/);
    const kinds = [];
    for (const [i, line] of lines.entries()) {
      const kind = /^> \[!([\w-]+)-chart\] .+/.exec(line)?.[1];
      if (!kind) continue;
      if (kind !== "line" && kind !== "bar" && kind !== "donut") {
        throw new Error(`Unknown chart type in ${path} at line ${i + 1}`);
      }
      kinds.push(kind);
      expect(lines[i + 1]).toBe(">");
      const table = [];
      for (let j = i + 2; lines[j]?.startsWith("> |"); j++) {
        expect(lines[j].trimEnd()).toMatch(/\|$/);
        table.push(
          lines[j]
            .split("|")
            .slice(1, -1)
            .map((cell) => cell.trim()),
        );
      }
      const [head, separator, ...rows] = table;
      expect(separator).toHaveLength(head.length);
      expect(separator.every((cell) => /^:?-{3,}:?$/.test(cell))).toBe(true);
      expect(parseTable(kind, [head, ...rows])).not.toBeNull();
    }
    expect(kinds.sort()).toEqual(["bar", "donut", "line"]);
  },
);
