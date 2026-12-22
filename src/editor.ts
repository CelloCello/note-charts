import type { EditorView, ViewUpdate } from "@codemirror/view";
import { enhance, cleanup } from "./callouts";

export class ChartEditor {
  private readonly root: HTMLElement;
  private readonly win: Window;
  private readonly observer: MutationObserver;
  private frame?: number;
  constructor(view: Pick<EditorView, "contentDOM">) {
    this.root = view.contentDOM;
    const win = this.root.ownerDocument.defaultView!;
    this.win = win;
    // A replacement callout can arrive after the first frame without any
    // viewport change. Ignore text edits and the chart's own updates.
    this.observer = new win.MutationObserver((changes) => {
      if (this.frame != null) return;
      for (const change of changes) {
        for (const node of change.addedNodes) {
          if (!(node instanceof win.HTMLElement) || node.closest(".nc-chart"))
            continue;
          if (
            node.matches(".callout") ||
            node.querySelector(".callout") ||
            (node.closest(".callout:not(.nc-ready)") &&
              (node.matches("table,ul,ol") ||
                node.querySelector("table,ul,ol")))
          ) {
            this.schedule();
            return;
          }
        }
      }
    });
    this.observer.observe(this.root, { childList: true, subtree: true });
    this.schedule();
  }
  update(update: Pick<ViewUpdate, "viewportChanged">) {
    if (update.viewportChanged) this.schedule();
  }
  private schedule() {
    if (this.frame != null) return;
    this.frame = this.win.requestAnimationFrame(() => {
      this.frame = undefined;
      enhance(this.root);
    });
  }
  destroy() {
    this.observer.disconnect();
    if (this.frame != null) this.win.cancelAnimationFrame(this.frame);
    this.root
      .querySelectorAll(".nc-ready > .callout-content > .nc-chart")
      .forEach(cleanup);
  }
}
