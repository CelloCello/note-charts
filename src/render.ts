import type { Chart } from "./model";
import { formatValue, scale } from "./scale";
export function draw(
  doc: Document,
  chart: Chart,
  title: string,
  focus = false,
  zh = false,
) {
  const { kind, head, rows, num, max, total, unit } = chart;
  function add<K extends keyof HTMLElementTagNameMap>(
    p: Element,
    tag: K,
    cls = "",
    text = "",
  ) {
    const e = doc.createElement(tag);
    e.className = cls;
    e.textContent = text;
    p.append(e);
    return e;
  }
  function svg<K extends keyof SVGElementTagNameMap>(
    p: Element,
    tag: K,
    attrs: Record<string, string | number | undefined> = {},
    txt: string | number = "",
  ) {
    const e = doc.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs))
      if (v !== undefined) e.setAttribute(k, String(v));
    e.textContent = String(txt);
    p.append(e);
    return e;
  }
  const colors = Array.from(
    { length: 9 },
    (_, i) => "var(--nc-color-" + (i + 1) + ")",
  );
  const panel = doc.createElement("div");
  panel.className = "nc-figure";

  const area = add(panel, "div", "nc-area");
  function legend(p: HTMLElement, i: number, label: string, val: string) {
    const row = add(p, "div", "nc-key");
    add(row, "i").style.background = colors[i];
    add(row, "span", "", label);
    if (val) add(row, "b", "", val);
    return row;
  }
  const valueAt = (i: number, j: number) =>
    formatValue(num[i][j], unit, rows[i][j + 1]);
  const labelOf = (h: string) =>
    h.replace(/\s*[(（]\s*(?:[%％]|mm:ss)\s*[)）]$/, "") || h;
  if (kind !== "bar" && kind !== "donut") {
    const labels = head.slice(1).map(labelOf);
    const keys = add(area, "div", "nc-legend");
    const readout = labels.map((label, j) => legend(keys, j, label, " "));
    const status = add(area, "div", "nc-live");
    keys.setAttribute("aria-live", "polite");
    keys.setAttribute("aria-atomic", "true");
    status.setAttribute("aria-live", "polite");
    const graph = svg(area, "svg", {
      role: "img",
      viewBox: "0 0 360 180",
      tabindex: 0,
    });
    svg(graph, "title", {}, title);
    const { ticks, bottom, top, sums } = scale(chart, focus);
    const rounded = ticks.map((v) => formatValue(v, unit));
    // Keep ordinary axes compact. Fall back to the shortest round-trip
    // representation when rounding merges distinct ticks on a focused axis.
    const tickLabels =
      new Set(rounded).size === ticks.length
        ? rounded
        : ticks.map((v) => formatValue(v, unit, String(v)));
    const left = Math.min(
      96,
      Math.max(34, ...tickLabels.map((v) => v.length * 8 + 12)),
    );
    const line = kind === "line",
      stacked = kind === "stacked";
    const right = line ? 334 : 354;
    const spacing = (right - left) / (rows.length - (line ? 1 : 0));
    const x = (i: number) => left + spacing * (line ? i : i + 0.5);
    const y = (v: number) => 150 - (128 * (v - bottom)) / (top - bottom);
    ticks.forEach((value, j) => {
      svg(graph, "line", {
        x1: left,
        x2: right,
        y1: y(value),
        y2: y(value),
        stroke: "currentColor",
        opacity: j ? 0.11 : 0.22,
      });
      svg(
        graph,
        "text",
        {
          x: left - 6,
          y: y(value) + 3,
          "text-anchor": "end",
          textLength: tickLabels[j].length > 10 ? left - 8 : undefined,
          lengthAdjust: "spacingAndGlyphs",
        },
        tickLabels[j],
      );
    });
    const guide = svg(graph, "line", {
      y1: 14,
      y2: 150,
      stroke: "currentColor",
      "stroke-dasharray": "3 3",
      opacity: line ? 0.38 : 0,
    });
    const marks = rows.map((): SVGElement[] => []);
    if (line) {
      labels.forEach((_, j) => {
        svg(graph, "polyline", {
          points: num.map((v, i) => x(i) + "," + y(v[j])).join(" "),
          stroke: colors[j],
          "stroke-width": 2.45,
          fill: "none",
          "stroke-linejoin": "round",
          "stroke-dasharray": ["none", "6 3", "2 3"][j],
        });
        num.forEach((v, i) =>
          marks[i].push(
            svg(graph, "circle", {
              cx: x(i),
              cy: y(v[j]),
              r: 3.4,
              fill: colors[j],
              stroke: "var(--nc-bg)",
              "stroke-width": 1.4,
            }),
          ),
        );
      });
    } else {
      const count = stacked ? 1 : labels.length;
      const width = Math.min(count === 1 ? 39 : 24, (spacing * 0.7) / count);
      num.forEach((vals, i) => {
        let base = 0;
        vals.forEach((v, j) => {
          const h = y(base) - y(base + v);
          const pos = x(i) + (stacked ? -0.5 : j - count / 2) * width;
          marks[i].push(
            svg(graph, "rect", {
              x: pos + 0.7,
              y: y(base + v),
              width: width - 1.4,
              height: h,
              rx: stacked ? 0 : Math.min(3, width / 4),
              fill: colors[j],
            }),
          );
          if (stacked) base += v;
        });
        const text = stacked ? formatValue(sums[i], unit) : valueAt(i, 0);
        if (count === 1 && text.length * 7 < spacing - 3)
          svg(
            graph,
            "text",
            {
              class: "nc-bar-value",
              x: x(i),
              y: y(sums[i]) - 6,
              "text-anchor": "middle",
            },
            text,
          );
      });
    }
    // Space ticks evenly including the endpoints. Full labels remain in the readout.
    const longest = Math.max(
      ...rows.map((r) => Math.min(4, Array.from(r[0]).length)),
    );
    const visible = Math.min(
      rows.length,
      Math.floor((x(rows.length - 1) - x(0)) / Math.max(32, 13 * longest + 6)) +
        1,
    );
    for (let k = 0; k < visible; k++) {
      const i = Math.round((k * (rows.length - 1)) / Math.max(1, visible - 1));
      const chars = Array.from(rows[i][0]);
      const text =
        chars.length > 4 ? chars.slice(0, 3).join("") + "…" : rows[i][0];
      svg(
        graph,
        "text",
        { x: Math.min(334, x(i)), y: 171, "text-anchor": "middle" },
        text,
      );
    }
    const tip = add(area, "div", "nc-tip");
    tip.hidden = true;
    tip.setAttribute("aria-hidden", "true");
    let selected = rows.length - 1;
    function select(i: number) {
      selected = i;
      guide.setAttribute("x1", String(x(i)));
      guide.setAttribute("x2", String(x(i)));
      const note =
        bottom > 0
          ? (zh ? " · 縱軸起點 " : " · Axis starts at ") + tickLabels[0]
          : "";
      const sum = stacked
        ? (zh ? " · 合計 " : " · Total ") + formatValue(sums[i], unit)
        : "";
      status.textContent = head[0] + " · " + rows[i][0] + sum + note;
      readout.forEach((key, j) => (key.lastChild!.textContent = valueAt(i, j)));
      marks.forEach((group, k) =>
        group.forEach((el) => {
          if (line) el.setAttribute("r", k === i ? "5" : "3.4");
          else el.setAttribute("opacity", k === i ? "1" : "0.83");
        }),
      );
      tip.replaceChildren();
      add(tip, "strong", "", rows[i][0] + sum);
      labels.forEach((label, j) => legend(tip, j, label, valueAt(i, j)));
      tip.classList.toggle("nc-end", x(i) > 180);
    }
    function pick(e: PointerEvent) {
      const box = graph.getBoundingClientRect();
      if (!box.width) return;
      const pos = ((e.clientX - box.left) * 360) / box.width;
      const i = Math.min(
        rows.length - 1,
        Math.max(0, Math.round((pos - x(0)) / spacing)),
      );
      if (selected !== i) select(i);
      tip.hidden = e.pointerType !== "mouse";
    }
    graph.addEventListener("keydown", (e) => {
      tip.hidden = true;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      select(
        Math.max(
          0,
          Math.min(
            rows.length - 1,
            selected + (e.key === "ArrowRight" ? 1 : -1),
          ),
        ),
      );
    });
    graph.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") pick(e);
    });
    graph.addEventListener("pointerdown", pick);
    graph.addEventListener("pointerleave", () => (tip.hidden = true));
    select(selected);
  } else if (kind === "donut") {
    area.classList.add("nc-donut");
    const g = svg(area, "svg", {
      viewBox: "0 0 160 160",
      role: "img",
    });
    svg(g, "title", {}, title);
    const list = add(area, "div", "nc-list");
    let start = 0;
    rows.forEach((r, i) => {
      const pct = (num[i][0] * 100) / total;
      svg(g, "circle", {
        cx: 80,
        cy: 80,
        r: 65,
        fill: "none",
        stroke: colors[i],
        "stroke-width": 21,
        pathLength: 100,
        "stroke-dasharray":
          Math.max(0, pct - Math.min(0.55, pct * 0.05)) + " 100",
        transform: "rotate(" + (start * 3.6 - 90) + " 80 80)",
      });
      start += pct;
      const share =
        pct > 0 && pct < 0.1
          ? "<0.1"
          : pct < 100 && pct > 99.9
            ? ">99.9"
            : String(+pct.toFixed(1));
      legend(
        list,
        i,
        r[0],
        valueAt(i, 0) + (unit === "percent" ? "" : " · " + share + "%"),
      );
    });
    const center = formatValue(total, unit);
    const totalLabel = svg(
      g,
      "text",
      { x: 80, y: 84, "text-anchor": "middle", class: "nc-total" },
      center,
    );
    totalLabel.style.fontSize = Math.min(32, 175 / center.length) + "px";
    const caption = labelOf(head[1]);
    if (caption.length <= 9)
      svg(g, "text", { x: 80, y: 105, "text-anchor": "middle" }, caption);
    else list.prepend(add(list, "div", "nc-live", caption));
  } else {
    const ceiling = unit === "percent" && max <= 100 ? 100 : max;
    const multi = head.length > 2;
    if (multi) {
      const keys = add(area, "div", "nc-legend");
      head.slice(1).forEach((name, j) => legend(keys, j, name, ""));
    } else add(area, "div", "nc-live", head[1]);
    rows.forEach((r, i) => {
      num[i].forEach((value, j) => {
        const row = add(area, "div", "nc-bar");
        const label = multi ? r[0] + " · " + head[j + 1] : r[0];
        add(row, "span", "", label);
        const bar = add(add(row, "div"), "i");
        bar.style.width = (value / ceiling) * 100 + "%";
        if (multi) bar.style.backgroundColor = colors[j];
        add(row, "b", "", valueAt(i, j));
      });
    });
  }
  return panel;
}
