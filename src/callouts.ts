import { parseTable } from "./model";
import { draw } from "./render";
import { listView, comparison, goals, element } from "./components";
import type { Dispose } from "./components";

const types = [
  "line-chart",
  "bar-chart",
  "donut-chart",
  "cards",
  "steps",
  "timeline",
  "progress",
  "compare",
];
const selector = types
  .map((t) => '.callout[data-callout="' + t + '"]')
  .join(",");
const disposers = new WeakMap<Element, Dispose>();

function tableView(
  panel: HTMLElement,
  table: HTMLTableElement,
  kind: string,
  title: string,
  option: string,
  zh: boolean,
): Dispose | null {
  const cells = Array.from(table.rows, (r) =>
    Array.from(r.cells, (c) => c.textContent?.trim() ?? ""),
  );
  if (kind === "compare") return comparison(panel, table, cells, zh);
  const controls = panel.ownerDocument.createElement("div");
  controls.className = "nc-actions";
  const button = element(controls, "button", "nc-toggle");
  button.type = "button";
  if (kind === "progress") {
    if (!goals(panel, cells)) return null;
  } else {
    const chartKind = kind.split("-")[0];
    if (chartKind !== "line" && chartKind !== "bar" && chartKind !== "donut")
      return null;
    const layout =
      chartKind === "bar" &&
      (option === "vertical" || option === "stacked" || option === "grouped")
        ? option
        : chartKind;
    const chart = parseTable(layout, cells);
    if (!chart) return null;
    const render = (bar: boolean) =>
      draw(
        panel.ownerDocument,
        bar ? { ...chart, kind: "bar" } : chart,
        title || chart.head.join(" / "),
        option === "focus",
        zh,
      );
    let figure = render(false);
    panel.append(figure);
    // An explicit trend or share can also be inspected as bars. Avoid inferring
    // an ordering or a common total from arbitrary categories in a bar chart.
    if (chartKind !== "bar") {
      let bars = false;
      const switcher = element(controls, "button", "nc-switch");
      switcher.type = "button";
      const label = () => {
        switcher.textContent = bars
          ? zh
            ? "返回原圖"
            : "Original chart"
          : zh
            ? "橫條圖"
            : "Bar chart";
      };
      label();
      switcher.addEventListener("click", () => {
        bars = !bars;
        const next = render(bars);
        figure.replaceWith(next);
        figure = next;
        label();
      });
    }
  }
  function show(open: boolean) {
    table.hidden = !open;
    button.textContent = zh
      ? open
        ? "收起資料表 ▴"
        : "查看資料表 ▾"
      : open
        ? "Hide data ▴"
        : "Show data ▾";
    button.setAttribute("aria-expanded", String(open));
  }
  button.addEventListener("click", () => show(table.hidden));
  panel.append(controls);
  show(false);
  return () => {
    table.hidden = false;
  };
}

export function enhance(root: HTMLElement) {
  const panels: HTMLElement[] = [];
  const calls = new Set(root.querySelectorAll<HTMLElement>(selector));
  const parent = root.closest<HTMLElement>(selector);
  if (parent) calls.add(parent);
  for (const call of calls) {
    const body = call.querySelector<HTMLElement>(":scope > .callout-content");
    if (
      !body ||
      body.querySelector(":scope > .nc-chart") ||
      body.querySelector(".callout")
    )
      continue;
    const type = call.dataset.callout!;
    const doc = body.ownerDocument;
    const zh = (
      doc.documentElement.lang ||
      doc.defaultView?.navigator.language ||
      ""
    ).startsWith("zh");
    const panel = doc.createElement("div");
    panel.className = "nc-chart";
    const lists = body.querySelectorAll<HTMLElement>(":scope > ul,:scope > ol");
    const tables = body.querySelectorAll<HTMLTableElement>("table");
    let dispose: Dispose | null;
    if (lists.length === 1 && (!tables.length || type === "steps")) {
      dispose = listView(panel, lists[0], type, zh);
    } else if (!lists.length && tables.length === 1 && !tables[0].hidden) {
      const title =
        call.querySelector(".callout-title-inner")?.textContent ?? "";
      dispose = tableView(
        panel,
        tables[0],
        type,
        title,
        call.dataset.calloutMetadata ?? "",
        zh,
      );
    } else continue;
    if (!dispose) continue;
    if (type === "compare") body.append(panel);
    else if (tables.length && !lists.length) {
      // Place the chart where its source appears, preserving linked captions.
      const host = Array.from(body.children).find((child) =>
        child.contains(tables[0]),
      );
      body.insertBefore(panel, host ?? null);
    } else body.prepend(panel);
    call.classList.add("nc-ready");
    disposers.set(panel, () => {
      dispose();
      call.classList.remove("nc-ready");
      panel.remove();
    });
    panels.push(panel);
  }
  return panels;
}

export function cleanup(panel: Element) {
  const dispose = disposers.get(panel);
  disposers.delete(panel);
  dispose?.();
}
