// Keep list items, links, tasks and table cells in their original Obsidian DOM.
export function element<K extends keyof HTMLElementTagNameMap>(
  parent: HTMLElement,
  tag: K,
  cls: string,
  text = "",
) {
  const node = parent.ownerDocument.createElement(tag);
  node.className = cls;
  node.textContent = text;
  parent.append(node);
  return node;
}
export type Dispose = () => void;
export function listView(
  panel: HTMLElement,
  list: HTMLElement,
  type: string,
  zh: boolean,
): Dispose | null {
  const items = Array.from(list.children);
  if (!items.length || items.some((li) => li.tagName !== "LI")) return null;
  if (type === "progress") return taskProgress(panel, list, zh);
  if (type === "steps") {
    if (
      list.tagName !== "OL" ||
      (list.hasAttribute("start") && list.getAttribute("start") !== "1")
    )
      return null;
  } else if (type === "timeline" || type === "cards") {
    if (
      list.tagName !== "UL" ||
      items.some(
        (li) =>
          !li.querySelector(
            ":scope > strong:first-of-type, :scope > p:first-of-type > strong:first-of-type",
          ),
      )
    )
      return null;
  } else return null;
  const cls = "nc-" + type;
  list.classList.add(cls);
  panel.hidden = true;
  return () => list.classList.remove(cls);
}

function taskProgress(
  panel: HTMLElement,
  list: HTMLElement,
  zh: boolean,
): Dispose | null {
  // Loose lists wrap the task checkbox in a paragraph. Each parent and
  // subtask contributes exactly once, even when Obsidian replaces a node.
  const tasks = () =>
    list.querySelectorAll<HTMLInputElement>(
      "li > input[type=checkbox], li > p:first-of-type > input[type=checkbox]",
    );
  if (!tasks().length) return null;
  const meter = progressMeter(panel, zh ? "任務" : "Tasks");
  panel.setAttribute("aria-live", "polite");
  const update = () => {
    const inputs = Array.from(tasks());
    panel.hidden = inputs.length === 0;
    if (panel.hidden) return;
    const done = inputs.filter((input) => input.checked).length;
    meter(done, inputs.length, zh ? "已完成" : "Completed");
  };
  update();
  // Live Preview can consume a checkbox event without changing the HTML
  // attribute. Read the final checked property after native click handling.
  const afterClick = (event: MouseEvent) => {
    if (
      event.target instanceof list.ownerDocument.defaultView!.HTMLInputElement
    )
      queueMicrotask(() => {
        if (panel.parentElement) update();
      });
  };
  list.addEventListener("click", afterClick, true);
  list.addEventListener("change", update, true);
  // Obsidian may update a task attribute without dispatching a change event.
  const Observer = list.ownerDocument.defaultView!.MutationObserver;
  const observer = new Observer(update);
  observer.observe(list, {
    childList: true,
    attributes: true,
    subtree: true,
    attributeFilter: ["data-task", "checked"],
  });
  return () => {
    observer.disconnect();
    list.removeEventListener("click", afterClick, true);
    list.removeEventListener("change", update, true);
  };
}

function progressMeter(panel: HTMLElement, label: string) {
  const row = element(panel, "div", "nc-meter");
  const heading = element(row, "div", "nc-meter-heading");
  const title = element(heading, "span", "nc-metric", label);
  const values = element(heading, "span", "nc-amount");
  const percent = element(heading, "b", "nc-percent");
  const rail = element(row, "div", "nc-rail");
  rail.setAttribute("role", "progressbar");
  rail.setAttribute("aria-label", label);
  const fill = element(rail, "div", "nc-fill");
  return (value: number, target: number, name = label, unit = "") => {
    const ratio = (value / target) * 100;
    const pct =
      ratio > 0 && ratio < 0.1
        ? "<0.1"
        : ratio < 100 && ratio > 99.9
          ? ">99.9"
          : String(+ratio.toFixed(1));
    title.textContent = name;
    values.textContent = `${value} / ${target}${unit ? " " + unit : ""}`;
    percent.textContent = pct + "%";
    const width = String(Math.min(100, ratio));
    rail.setAttribute("aria-valuenow", width);
    rail.setAttribute(
      "aria-valuetext",
      values.textContent + " · " + percent.textContent,
    );
    fill.style.width = width + "%";
  };
}
export function goals(panel: HTMLElement, cells: string[][]) {
  const [head, ...rows] = cells;
  if (
    !head ||
    ![3, 4].includes(head.length) ||
    head.some((h) => !h) ||
    !rows.length
  )
    return false;
  const numeric = (s: string) =>
    /^\d+(?:\.\d+)?$/.test(s) && Number(s) <= Number.MAX_SAFE_INTEGER;
  for (const row of rows) {
    const [label, current, target] = row;
    if (
      row.length !== head.length ||
      !label ||
      !numeric(current) ||
      !numeric(target) ||
      Number(target) <= 0 ||
      !Number.isFinite((Number(current) / Number(target)) * 100)
    )
      return false;
    progressMeter(panel, label)(Number(current), Number(target), label, row[3]);
  }
  return true;
}

export function comparison(
  panel: HTMLElement,
  table: HTMLTableElement,
  cells: string[][],
  zh: boolean,
): Dispose | null {
  const [head, ...rows] = cells;
  if (
    !head ||
    ![3, 4].includes(head.length) ||
    head.some((v) => !v) ||
    !rows.length ||
    !table.tHead ||
    rows.some((row) => row.length !== head.length || !row[0])
  )
    return null;
  const labels: HTMLElement[] = [];
  for (const row of Array.from(table.rows).slice(1)) {
    Array.from(row.cells)
      .slice(1)
      .forEach((cell, i) => {
        cell.dataset.ncLabel = head[i + 1];
        labels.push(cell);
      });
  }
  const button = element(panel, "button", "nc-toggle");
  button.type = "button";
  function show(active: boolean) {
    table.classList.toggle("nc-compare", active);
    button.textContent = active
      ? zh
        ? "原始表格"
        : "Original table"
      : zh
        ? "比較視圖"
        : "Compare";
  }
  button.addEventListener("click", () =>
    show(!table.classList.contains("nc-compare")),
  );
  show(true);
  return () => {
    table.classList.remove("nc-compare");
    labels.forEach((c) => delete c.dataset.ncLabel);
  };
}
