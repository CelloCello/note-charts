// @vitest-environment jsdom
import { it, expect } from "vitest";
import { enhance, cleanup } from "../src/callouts";
function setup(kind = "line-chart") {
  document.body.innerHTML =
    '<div class="callout"><div class="callout-title-inner">Time</div><div class="callout-content"><table><thead><tr><th>Week</th><th>Hours</th></tr></thead><tbody><tr><td>W1</td><td>3</td></tr><tr><td>W2</td><td>1</td></tr></tbody></table></div></div>';
  const root = document.body.firstElementChild as HTMLElement;
  root.dataset.callout = kind;
  return { root, table: root.querySelector("table")! };
}
it("enhances once across postprocessing and repeated editor passes", () => {
  const { root, table } = setup();
  const [panel] = enhance(table);
  expect(enhance(document.body)).toHaveLength(0);
  expect(table.hidden).toBe(true);
  const toggle = panel.querySelector("button")!;
  toggle.click();
  expect(table.hidden).toBe(false);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  toggle.click();
  cleanup(panel);
  expect(table.hidden).toBe(false);
  expect(root.querySelector(".nc-chart")).toBeNull();
  table.rows[2].cells[1].textContent = "65";
  const [fresh] = enhance(root);
  cleanup(panel);
  expect(fresh.querySelector("b")?.textContent).toBe("65");
  expect(table.hidden).toBe(true);
});
it("supports navigating line data by keyboard", () => {
  const [panel] = enhance(setup().root);
  const graph = panel.querySelector("svg")!;
  expect(graph.querySelector("title")?.textContent).toBe("Time");
  expect(graph.hasAttribute("aria-label")).toBe(false);
  for (const key of ["ArrowLeft", "ArrowLeft", "ArrowRight"]) {
    graph.dispatchEvent(new KeyboardEvent("keydown", { key }));
    expect(panel.querySelector(".nc-live")?.textContent).toBe(
      key === "ArrowLeft" ? "Week · W1" : "Week · W2",
    );
  }
});
it("computes shares and totals", () => {
  const [panel] = enhance(setup("donut-chart").root);
  expect(panel.querySelector(".nc-total")?.textContent).toBe("4");
  expect(panel.querySelector(".nc-key b")?.textContent).toBe("3 · 75%");
});
it("scales bars and treats labels as plain text", () => {
  const { root, table } = setup("bar-chart");
  table.rows[1].cells[0].textContent = "<img src=x>";
  const [panel] = enhance(root);
  expect(panel.querySelector("img")).toBeNull();
  expect(panel.querySelector(".nc-bar span")?.textContent).toBe("<img src=x>");
  expect(panel.querySelector("i")?.style.width).toBe("100%");
});
it("leaves unrelated, ambiguous or malformed tables alone", () => {
  const { root, table } = setup("info");
  expect(enhance(root)).toEqual([]);
  root.dataset.callout = "bar-chart";
  table.after(table.cloneNode(true));
  expect(enhance(root)).toEqual([]);
  table.nextElementSibling!.remove();
  table.rows[1].cells[1].textContent = "?";
  expect(enhance(root)).toEqual([]);
  expect(table.hidden).toBe(false);
});
