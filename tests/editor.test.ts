// @vitest-environment jsdom
import { it, expect } from "vitest";
import { ChartEditor } from "../src/editor";
import { enhance } from "../src/callouts";

function widget(value: number) {
  const wrap = document.createElement("div");
  wrap.innerHTML = `<div class="callout" data-callout="line-chart">
  <div class="callout-content"><table>
  <tr><th>Week</th><th>Readers</th></tr>
  <tr><td>A</td><td>15</td></tr><tr><td>B</td><td>${value}</td></tr>
  </table></div></div>`;
  return wrap;
}
const frame = () =>
  new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));

it("rehydrates existing Live Preview widgets once and reverses each reload", async () => {
  const contentDOM = widget(27);
  for (let i = 0; i < 3; i++) {
    const plugin = new ChartEditor({ contentDOM });
    plugin.update({ viewportChanged: true });
    await frame();
    expect(enhance(contentDOM)).toHaveLength(0);
    expect(contentDOM.querySelectorAll(".nc-chart")).toHaveLength(1);
    expect(contentDOM.querySelector("table")?.hidden).toBe(true);
    plugin.destroy();
    expect(
      contentDOM.querySelector(".nc-ready, .nc-chart, table[hidden]"),
    ).toBeNull();
  }
});
it("renders late and replaced widgets even without a viewport change", async () => {
  const contentDOM = document.createElement("div");
  const plugin = new ChartEditor({ contentDOM });
  await frame();
  for (const value of [27, 55]) {
    contentDOM.replaceChildren(widget(value));
    plugin.update({ viewportChanged: false });
    await Promise.resolve();
    await frame();
    expect(contentDOM.querySelector(".nc-key b")?.textContent).toBe(
      String(value),
    );
    expect(contentDOM.querySelectorAll(".nc-chart")).toHaveLength(1);
  }
  plugin.destroy();
  contentDOM.replaceChildren(widget(93));
  await Promise.resolve();
  await frame();
  expect(contentDOM.querySelector(".nc-chart, table[hidden]")).toBeNull();
});
it("cancels the pending editor pass when disabled before the next frame", async () => {
  const contentDOM = widget(27);
  const plugin = new ChartEditor({ contentDOM });
  plugin.destroy();
  await frame();
  expect(contentDOM.querySelector(".nc-chart, table[hidden]")).toBeNull();
});
