export type Kind = "line" | "bar" | "donut";
export interface Chart {
  kind: Kind;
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
  if (
    !head ||
    head.length < 2 ||
    head.length > (line ? 4 : 2) ||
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
  return { kind, head, rows, num, max, total };
}
