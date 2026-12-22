import type { Chart, Unit } from "./model";

export function formatValue(value: number, unit: Unit, source?: string) {
  if (unit === "duration") {
    const seconds = Math.round(value);
    return (
      Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
    );
  }
  // Preserve intentional decimal places in the source, including trailing zeros.
  const [whole, decimal] = (
    source ?? String(Number.isInteger(value) ? value : +value.toPrecision(14))
  ).split(".");
  const digits =
    whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
    (decimal ? "." + decimal : "");
  return digits + (unit === "percent" ? "%" : "");
}

export function scale(chart: Chart, focus: boolean) {
  const { kind, num, max, unit } = chart;
  const sums = num.map((row) => row.reduce((a, b) => a + b, 0));
  const peak = kind === "stacked" ? Math.max(...sums) : max;
  const low = kind === "line" && focus ? Math.min(...num.flat()) : 0;
  const fixed = unit === "percent" && peak <= 100 && !low;
  const high = fixed ? 100 : peak;
  const target = (high - low || high) / 4;
  const magnitude = 10 ** Math.floor(Math.log10(target));
  const step =
    unit === "duration"
      ? ([
          1, 2, 5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 300, 600, 900, 1800,
          3600,
        ].find((v) => v >= target) ?? Math.ceil(target / 3600) * 3600)
      : fixed
        ? 25
        : Math.ceil(target / magnitude) * magnitude;
  // At machine precision a rounded step can produce repeated tick positions
  // or a lower bound above the minimum. Use representable points instead.
  if (low > 0 && low < high && step <= high * Number.EPSILON * 4) {
    const ticks = Array.from(
      new Set([low, low + target, low + 2 * target, low + 3 * target, high]),
    );
    return { sums, ticks, bottom: low, top: high };
  }
  let bottom = low < high ? Math.min(low, Math.floor(low / step) * step) : 0;
  const count = Math.ceil((high - bottom) / step);
  if (bottom > 0 && count < 4) bottom = Math.max(0, bottom - step);
  const ticks = Array.from(
    { length: Math.ceil((high - bottom) / step) + 1 },
    (_, i) => bottom + i * step,
  );
  const last = ticks.length - 1;
  ticks[last] = Math.max(ticks[last], high);
  return { sums, ticks, bottom, top: ticks[last] };
}
