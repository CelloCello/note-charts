export type Kind =
  "line" | "bar" | "donut" | "vertical" | "grouped" | "stacked";
export type Unit = "percent" | "duration" | "number";
function unitOf(header: string): Unit {
  if (/[%％][)）]?$/.test(header)) return "percent";
  if (/mm:ss[)）]?$/.test(header)) return "duration";
  return "number";
}

export interface Chart {
  kind: Kind;
  unit: Unit;
  head: string[];
  rows: string[][];
  num: number[][];
  max: number;
  total: number;
}

// A malformed table stays readable. Never silently drop or coerce missing values.
export function parseTable(kind: Kind, cells: string[][]): Chart | null {
  const [head, ...rows] = cells.map((row) => row.map((s) => s.trim()));
  const line = kind === "line";
  const multi = kind === "grouped" || kind === "stacked";
  if (
    !head ||
    head.length < (multi ? 3 : 2) ||
    head.length > (line || multi ? 4 : 2) ||
    head.some((h) => !h)
  )
    return null;
  if (rows.length < (line ? 2 : 1) || rows.length > (line ? 24 : 9))
    return null;
  if (
    rows.some(
      (row) =>
        row.length !== head.length ||
        !row[0] ||
        row
          .slice(1)
          .some((v) => !/^\d+(\.\d+)?$/.test(v) || !Number.isFinite(+v)),
    )
  )
    return null;
  const num = rows.map((row) => row.slice(1).map(Number));
  const max = Math.max(...num.flat()),
    total = num.reduce((sum, row) => sum + row[0], 0);
  if (
    max === 0 ||
    !Number.isFinite(total) ||
    max > Number.MAX_SAFE_INTEGER ||
    max < 1e-12
  )
    return null;
  const unit = unitOf(head[1]);
  if (head.slice(2).some((h) => unitOf(h) !== unit)) return null;
  if (unit === "duration" && num.flat().some((n) => !Number.isInteger(n)))
    return null;
  if (unit === "percent" && kind === "donut" && Math.abs(total - 100) > 1e-9)
    return null;
  return { kind, unit, head, rows, num, max, total };
}
