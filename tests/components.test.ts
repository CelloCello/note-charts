// @vitest-environment jsdom
import { expect, it } from "vitest";
import { cleanup, enhance } from "../src/callouts";

function render(kind: string, markup: string) {
  const outer = document.createElement("div");
  outer.innerHTML = `<div class="callout"><div class="callout-content">${markup}</div></div>`;
  const call = outer.querySelector<HTMLElement>(".callout")!;
  call.dataset.callout = kind;
  const original = outer.innerHTML;
  const [panel] = enhance(outer);
  return { outer, original, panel };
}
const table = (rows: string[][]) =>
  "<table>" +
  rows
    .map((r, i) => {
      const tag = i ? "td" : "th";
      const group = i ? "tbody" : "thead";
      return (
        `<${group}><tr>` +
        r.map((v) => `<${tag}>${v}</${tag}>`).join("") +
        `</tr></${group}>`
      );
    })
    .join("") +
  "</table>";

it.each(["cards", "timeline", "steps"])(
  "preserves links and list semantics for %s",
  (kind) => {
    const tag = kind === "steps" ? "ol" : "ul";
    const { outer, original, panel } = render(
      kind,
      `<${tag}><li><strong>今日は</strong> <a href="#example">讀書</a></li></${tag}>`,
    );
    expect(outer.querySelector(".nc-" + kind + " a")?.textContent).toBe("讀書");
    expect(enhance(outer)).toHaveLength(0);
    cleanup(panel);
    expect(outer.querySelector("a")?.closest(tag)).not.toBeNull();
    expect(outer.querySelector(".nc-ready")).toBeNull();
    expect(outer.innerHTML.replace(' class=""', "")).toBe(original);
  },
);
it("counts only the tasks in this block and tracks native changes", () => {
  const { outer, panel } = render(
    "progress",
    "<ul><li><input type=checkbox checked>one</li><li><input type=checkbox>two</li></ul>",
  );
  outer.insertAdjacentHTML("beforeend", "<input type=checkbox checked>");
  document.body.replaceChildren(outer);
  const box = outer.querySelectorAll("li input")[1] as HTMLInputElement;
  expect(panel.querySelector(".nc-percent")?.textContent).toBe("50%");
  box.click();
  expect(panel.querySelector(".nc-percent")?.textContent).toBe("100%");
  cleanup(panel);
  box.click();
  expect(panel.querySelector(".nc-percent")?.textContent).toBe("100%");
  expect(outer.querySelectorAll("input")).toHaveLength(3);
});
it("shows goal progress, units and uncapped overachievement", () => {
  const { panel, outer } = render(
    "progress",
    table([
      ["項目", "目前", "目標", "單位"],
      ["A", "0", "6", "本"],
      ["B", "12", "10", "件"],
    ]),
  );
  expect(panel.textContent).toContain("12 / 10 件");
  expect(panel.textContent).toContain("120%");
  expect(
    Array.from(
      panel.querySelectorAll<HTMLElement>(".nc-fill"),
      (e) => e.style.width,
    ),
  ).toEqual(["0%", "100%"]);
  expect(outer.querySelector("table")?.hidden).toBe(true);
  cleanup(panel);
  expect(outer.querySelector("table")?.hidden).toBe(false);
});
it("switches between the original table and a comparison in place", () => {
  const { panel, outer, original } = render(
    "compare",
    table([
      ["面向", "選項甲", "選項乙"],
      ["鍵盤", "支援", "部分支援"],
    ]),
  );
  const td = outer.querySelector<HTMLElement>("td[data-nc-label]")!;
  expect(td.dataset.ncLabel).toBe("選項甲");
  const btn = panel.querySelector("button")!;
  btn.click();
  expect(td.closest(".nc-compare")).toBeNull();
  btn.click();
  expect(td.closest(".nc-compare")).toBeTruthy();
  cleanup(panel);
  expect(outer.innerHTML.replace(' class=""', "")).toBe(original);
});
it("switches multi-series lines to bars without losing the original data", () => {
  const { panel, outer } = render(
    "line-chart",
    table([
      ["X", "A", "B"],
      ["W1", "2", "4"],
      ["W2", "3", "5"],
    ]),
  );
  const btn = panel.querySelector<HTMLButtonElement>(".nc-switch")!;
  btn.click();
  expect(panel.querySelectorAll(".nc-bar")).toHaveLength(4);
  expect(outer.querySelector("table")?.hidden).toBe(true);
  btn.click();
  expect(panel.querySelectorAll("polyline")).toHaveLength(2);
});
it.each([
  ["progress", "<ul><li>普通清單</li></ul>"],
  [
    "progress",
    table([
      ["A", "B", "C"],
      ["a", "2", "0"],
    ]),
  ],
  [
    "progress",
    table([
      ["A", "B", "C"],
      ["a", "-2", "3"],
    ]),
  ],
  [
    "compare",
    table([
      ["A", "B"],
      ["a", "1"],
    ]),
  ],
  ["timeline", "<ul><li>no date</li></ul>"],
  ["steps", "<ul><li>no sequence</li></ul>"],
  ["cards", "<ul><li>no label</li></ul>"],
])("falls back safely for invalid %s data", (kind, markup) => {
  const { panel, outer, original } = render(kind, markup);
  expect(panel).toBeUndefined();
  expect(outer.innerHTML).toBe(original);
});
