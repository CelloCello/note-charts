import { parseTable } from "./model";
import { draw } from "./render";
const selector =
  '.callout:is([data-callout="line-chart"],[data-callout="bar-chart"],[data-callout="donut-chart"])';
export function enhance(root: HTMLElement) {
  const panels: HTMLElement[] = [];
  const calls = new Set(root.querySelectorAll<HTMLElement>(selector));
  const parent = root.closest<HTMLElement>(selector);
  if (parent) calls.add(parent);
  for (const call of calls) {
    const body = call.querySelector<HTMLElement>(":scope > .callout-content");
    if (
      !body ||
      body.querySelector(".nc-chart") ||
      body.querySelectorAll("table").length !== 1
    )
      continue;
    const table = body.querySelector("table");
    if (!table || table.closest(".callout") !== call || table.hidden) continue;
    const kind = call.dataset.callout?.split("-")[0];
    if (kind !== "line" && kind !== "bar" && kind !== "donut") continue;
    const chart = parseTable(
      kind,
      Array.from(table.rows, (r) =>
        Array.from(r.cells, (c) => c.textContent ?? ""),
      ),
    );
    if (!chart) continue;
    const title =
      call.querySelector(".callout-title-inner")?.textContent ||
      chart.head.join(" / ");
    const panel = draw(body.ownerDocument, chart, title);
    const button = body.ownerDocument.createElement("button");
    button.type = "button";
    button.className = "nc-toggle";
    const zh =
      body.ownerDocument.documentElement.lang.startsWith("zh") ||
      (!body.ownerDocument.documentElement.lang &&
        navigator.language.startsWith("zh"));
    function show(open: boolean) {
      if (!table) return;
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
    panel.append(button);
    body.prepend(panel);
    show(false);
    call.classList.add("nc-ready");
    panels.push(panel);
  }
  return panels;
}

// An old render child may unload after the callout has been rebuilt.
export function cleanup(panel: Element) {
  const body = panel.parentElement;
  if (!body) return;
  panel.remove();
  body.parentElement?.classList.remove("nc-ready");
  const table = body.querySelector("table");
  if (table) table.hidden = false;
}
