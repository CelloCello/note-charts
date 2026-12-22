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

it("keeps the original caption and its links in place", () => {
  const { table, root } = setup();
  const wrapper = document.createElement("div");
  table.before(wrapper);
  wrapper.append(table);
  const link = document.createElement("a");
  wrapper.before(link);
  const [panel] = enhance(root);
  expect(link.nextElementSibling).toBe(panel);
  expect(panel.nextElementSibling).toBe(wrapper);
  cleanup(panel);
  expect(link.nextElementSibling).toBe(wrapper);
});
it("does not show percentages twice or stretch short bars to 100%", () => {
  const { table, root } = setup("bar-chart");
  table.rows[0].cells[1].textContent = "Share (%)";
  table.rows[1].cells[1].textContent = "45";
  const [panel] = enhance(root);
  expect(panel.querySelector("i")?.style.width).toBe("45%");
  cleanup(panel);
  root.dataset.callout = "donut-chart";
  table.rows[2].cells[1].textContent = "55";
  const [donut] = enhance(root);
  expect(donut.querySelector(".nc-total")?.textContent).toBe("100%");
  expect(donut.querySelector(".nc-key b")?.textContent).toBe("45%");
});
it.each(["vertical", "grouped", "stacked"])(
  "renders %s columns and supports keyboard inspection",
  (option) => {
    const { root, table } = setup("bar-chart");
    root.dataset.calloutMetadata = option;
    if (option !== "vertical")
      Array.from(table.rows).forEach(
        (row, i) => (row.insertCell().textContent = i ? "12" : "B"),
      );
    const [panel] = enhance(root);
    const graph = panel.querySelector("svg")!;
    const bars = graph.querySelectorAll("rect");
    expect(bars.length).toBe(option === "vertical" ? 2 : 4);
    if (option === "stacked")
      expect(bars[0].getAttribute("x")).toEqual(bars[1].getAttribute("x"));
    graph.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
    expect(panel.querySelector(".nc-live")?.textContent).toContain("Week · W1");
    expect(panel.querySelector(".nc-legend b")?.textContent).toBe("3");
    cleanup(panel);
    expect(table.hidden).toBe(false);
  },
);

it("shows the original table instead of summing different currencies", () => {
  const { root, table } = setup("bar-chart");
  root.dataset.calloutMetadata = "stacked";
  table.rows[0].cells[1].textContent = "Cost (USD)";
  Array.from(table.rows).forEach(
    (row, i) => (row.insertCell().textContent = i ? "35" : "Cost (TWD)"),
  );
  expect(enhance(root)).toHaveLength(0);
  expect(table.hidden).toBe(false);
});
it("uses distinct focus axis labels and an accurate baseline", () => {
  const { root, table } = setup();
  root.dataset.calloutMetadata = "focus";
  table.rows[1].cells[1].textContent = "1.000000000000001";
  table.rows[2].cells[1].textContent = "1.000000000000002";
  const [panel] = enhance(root);
  const ticks = Array.from(
    panel.querySelectorAll('svg text[text-anchor="end"]'),
    (node) => node.textContent,
  );
  expect(ticks.length).toBeGreaterThan(1);
  expect(new Set(ticks).size).toBe(ticks.length);
  expect(panel.querySelector(".nc-live")!.textContent).toContain(
    "Axis starts at " + ticks[0],
  );
});
