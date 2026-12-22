import { describe, it, expect } from "vitest";
import { parseTable } from "../src/model";
import { formatValue, scale } from "../src/scale";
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

it("validates multi-series layout and scales stacked bars by row total", () => {
  const cells = [
    ["Week", "A", "B"],
    ["one", "10", "5"],
    ["two", "8", "12"],
  ];
  for (const kind of ["grouped", "stacked"] as const) {
    expect(
      parseTable(
        kind,
        cells.map((r) => r.slice(0, 2)),
      ),
    ).toBeNull();
    expect(
      parseTable(
        kind,
        cells.map((r) => [...r, "3", "4"]),
      ),
    ).toBeNull();
    expect(
      parseTable(kind, [cells[0], ...Array(10).fill(cells[1])]),
    ).toBeNull();
  }
  expect(parseTable("vertical", cells)).toBeNull();
  expect(scale(parseTable("stacked", cells)!, true)).toMatchObject({
    bottom: 0,
    top: 20,
    sums: [15, 20],
  });
  expect(scale(parseTable("grouped", cells)!, false).top).toBe(12);
});
it("keeps incomplete shares, mixed units and fractional seconds as tables", () => {
  expect(
    parseTable("donut", [
      ["A", "份額（%）"],
      ["One", "20"],
    ]),
  ).toBeNull();
  expect(
    parseTable("grouped", [
      ["A", "A (%)", "B"],
      ["One", "20", "3"],
    ]),
  ).toBeNull();
  expect(
    parseTable("bar", [
      ["A", "耗時 (mm:ss)"],
      ["One", "1.1"],
    ]),
  ).toBeNull();
});
it("formats explicit units and original decimal precision", () => {
  expect(formatValue(1540, "duration")).toBe("25:40");
  expect(formatValue(5, "duration")).toBe("0:05");
  expect(formatValue(45, "percent")).toBe("45%");
  expect(formatValue(1200.1, "number", "1200.10")).toBe("1,200.10");
});
it("only zooms on request and keeps flat data on a nonempty scale", () => {
  const cells = [
    ["Week", "Time (mm:ss)"],
    ["1", "1690"],
    ["2", "1540"],
  ];
  const chart = parseTable("line", cells)!;
  expect(scale(chart, false).bottom).toBe(0);
  expect(scale(chart, true)).toMatchObject({ bottom: 1530, top: 1710 });
  cells[2][1] = "1690";
  expect(scale(parseTable("line", cells)!, true).top).toBeGreaterThanOrEqual(
    1690,
  );
});

it.each(["line", "grouped", "stacked"] as const)(
  "checks explicit units across every %s series",
  (kind) => {
    const parse = (...headers: string[]) =>
      parseTable(kind, [
        ["Date", ...headers],
        ...["1", "2"].map((d) => [d, ...headers.map(() => "10")]),
      ]);
    for (const headers of [
      ["Cost (USD)", "Cost (TWD)"],
      ["A (kg)", "B（min）"],
      ["A (mW)", "B (MW)"],
      ["A", "B (kg)", "C (g)"],
      ["A (kg)", "B (kg)", "C (g)"],
    ])
      expect(parse(...headers)).toBeNull();
    for (const headers of [
      ["A", "B"],
      ["A (kg)", "B（ kg ）"],
      ["甲（分鐘）", "乙 (分鐘)"],
      ["A (%)", "B（％）"],
      ["A (mm:ss)", "B（mm:ss）"],
    ])
      expect(parse(...headers)).not.toBeNull();
  },
);
it.each([
  ["1.000000000000001", "1.000000000000002"],
  ["1", "1.0000000000000002"],
  ["9007199254740990", "9007199254740991"],
])("keeps focused ticks distinct and bounded for %s to %s", (a, b) => {
  const chart = parseTable("line", [
    ["Day", "X"],
    ["1", a],
    ["2", b],
  ])!;
  const { ticks, top, bottom } = scale(chart, true);
  expect(top).toBeGreaterThanOrEqual(Number(b));
  expect(bottom).toBeLessThanOrEqual(Number(a));
  expect(ticks.length).toBeGreaterThan(1);
  expect(ticks.every((tick, i) => !i || tick > ticks[i - 1])).toBe(true);
});
