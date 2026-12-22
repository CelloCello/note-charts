import { describe, it, expect } from "vitest";
import { parseTable } from "../src/model";
describe("Markdown data", () => {
  const head = ["Week", "Count"];
  const series = (n: number) => [
    head,
    ...Array.from({ length: n }, (_, i) => [String(i), "2"]),
  ];
  it("preserves original formatting but computes with numbers", () => {
    expect(
      parseTable("bar", [head, [" A ", " 0.50 "], ["B", "1"]]),
    ).toMatchObject({
      rows: [
        ["A", "0.50"],
        ["B", "1"],
      ],
      num: [[0.5], [1]],
      max: 1,
      total: 1.5,
    });
  });
  it.each([
    "",
    "1,000",
    "-1",
    "12%",
    "0x42",
    "NaN",
    "2e3",
    "9007199254740992",
    "1".repeat(400),
  ])("rejects invalid value %s", (v) => {
    expect(parseTable("bar", [head, ["A", v], ["B", "1"]])).toBeNull();
  });
  it("rejects incomplete rows, blank labels and zero-only data", () => {
    for (const cells of [
      [],
      [head],
      [head, ["A"]],
      [head, ["A", "1", "2"]],
      [
        ["A", " "],
        ["x", "1"],
      ],
      [head, [" ", "2"]],
      [head, ["x", "0"]],
    ])
      expect(parseTable("donut", cells)).toBeNull();
  });
  it.each(["bar", "donut"] as const)(
    "limits %s to nine categories and one series",
    (kind) => {
      expect(parseTable(kind, series(9))).toBeTruthy();
      expect(parseTable(kind, series(10))).toBeNull();
      expect(
        parseTable(
          kind,
          series(2).map((row) => [...row, "2"]),
        ),
      ).toBeNull();
    },
  );
  it("limits line charts to 2–24 points and three series", () => {
    expect(parseTable("line", series(1))).toBeNull();
    expect(
      parseTable(
        "line",
        series(24).map((row) => [...row, "3", "4"]),
      ),
    ).toBeTruthy();
    expect(parseTable("line", series(25))).toBeNull();
    expect(
      parseTable(
        "line",
        series(2).map((row) => [...row, "2", "3", "4"]),
      ),
    ).toBeNull();
  });
});
