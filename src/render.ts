import type { Chart } from "./model";
export function draw(
  doc: Document,
  { kind, head, rows, num, max, total }: Chart,
  title: string,
) {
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
    attrs: Record<string, string | number> = {},
    txt: string | number = "",
  ) {
    const e = doc.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    e.textContent = String(txt);
    p.append(e);
    return e;
  }
  const colors = [
    "#21856e",
    "#6179d9",
    "#e69c3c",
    "#b35f94",
    "#518693",
    "#b86548",
    "#978347",
    "#797692",
    "#b68383",
  ];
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
  if (kind === "line") {
    const labels = head.slice(1),
      keys = add(area, "div", "nc-legend");
    const status = add(area, "div", "nc-live");
    const graph = svg(area, "svg", {
      role: "img",
      viewBox: "0 0 352 175",
    });
    // Obsidian's aria-label tooltip handler expects HTMLElement.isShown().
    svg(graph, "title", {}, title);
    const unit = 10 ** Math.floor(Math.log10(max / 4));
    const step = Math.ceil(max / 4 / unit) * unit;
    const x = (i: number) => 34 + (i * 300) / (rows.length - 1),
      y = (v: number) => 146 - (v * 130) / (step * 4);
    for (let j = 0; j <= 4; j++) {
      const val = +(j * step).toPrecision(6);
      svg(graph, "line", {
        x1: 34,
        x2: 334,
        y1: y(val),
        y2: y(val),
        stroke: "currentColor",
        opacity: 0.13,
      });
      svg(graph, "text", { x: 27, y: y(val) + 3, "text-anchor": "end" }, val);
    }
    const guide = svg(graph, "line", {
      y1: 9,
      y2: 146,
      stroke: "currentColor",
      "stroke-dasharray": "3 3",
      opacity: 0.4,
    });
    const plots = labels.map((label, j) => {
      const key = legend(keys, j, label, " ");
      svg(graph, "polyline", {
        points: num.map((v, i) => x(i) + "," + y(v[j])).join(" "),
        stroke: colors[j],
        "stroke-width": 2.5,
        fill: "none",
        "stroke-linejoin": "round",
        "stroke-dasharray": j === 1 ? "6 3" : "none",
      });
      const dots = num.map((v, i) =>
        svg(graph, "circle", {
          cx: x(i),
          cy: y(v[j]),
          r: 3.4,
          fill: colors[j],
          stroke: "var(--nc-bg)",
          "stroke-width": 1.4,
        }),
      );
      return { dots, key };
    });
    let selected = rows.length - 1;
    function select(i: number) {
      selected = i;
      guide.setAttribute("x1", String(x(i)));
      guide.setAttribute("x2", String(x(i)));
      status.textContent = head[0] + " · " + rows[i][0];
      plots.forEach(({ dots, key }, j) => {
        dots.forEach((d, k) => d.setAttribute("r", k === i ? "5" : "3.4"));
        key.lastChild!.textContent = String(num[i][j]);
      });
    }
    rows.forEach((r, i) => {
      if (
        (i % Math.ceil(rows.length / 8) === 0 && i < rows.length - 1) ||
        i === rows.length - 1
      )
        svg(
          graph,
          "text",
          { x: x(i), y: 166, "text-anchor": "middle" },
          r[0].slice(0, 4),
        );
    });
    const pick = (e: PointerEvent) => {
      const box = graph.getBoundingClientRect();
      if (!box.width) return;
      select(
        Math.min(
          rows.length - 1,
          Math.max(
            0,
            Math.round(
              ((((e.clientX - box.left) / box.width) * 352 - 34) / 300) *
                (rows.length - 1),
            ),
          ),
        ),
      );
    };
    graph.setAttribute("tabindex", "0");
    graph.addEventListener("keydown", (e) => {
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
    graph.addEventListener("pointermove", pick);
    graph.addEventListener("pointerdown", pick);
    select(rows.length - 1);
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
      legend(list, i, r[0], r[1] + " · " + +pct.toFixed(1) + "%");
    });
    svg(
      g,
      "text",
      { x: 80, y: 84, "text-anchor": "middle", class: "nc-total" },
      +total.toPrecision(9),
    );
    svg(g, "text", { x: 80, y: 105, "text-anchor": "middle" }, head[1]);
  } else {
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
        bar.style.width = (value / max) * 100 + "%";
        if (multi) bar.style.backgroundColor = colors[j];
        add(row, "b", "", r[j + 1]);
      });
    });
  }
  return panel;
}
