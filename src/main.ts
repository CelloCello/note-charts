import { Plugin, MarkdownRenderChild } from "obsidian";
import { ViewPlugin } from "@codemirror/view";
import type { EditorView, ViewUpdate } from "@codemirror/view";
import { enhance, cleanup } from "./callouts";

class ChartEditor {
  private readonly root: HTMLElement;
  private readonly win: Window;
  private frame?: number;
  constructor(view: EditorView) {
    this.root = view.contentDOM;
    this.win = view.dom.ownerDocument.defaultView!;
    this.schedule();
  }
  update(update: ViewUpdate) {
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
    if (this.frame != null) this.win.cancelAnimationFrame(this.frame);
    this.root
      .querySelectorAll(".nc-ready > .callout-content > .nc-chart")
      .forEach(cleanup);
  }
}
export default class NoteCharts extends Plugin {
  onload() {
    this.registerMarkdownPostProcessor((el, ctx) => {
      const panels = enhance(el);
      if (!panels.length) return;
      const child = new MarkdownRenderChild(el);
      child.register(() => panels.forEach(cleanup));
      ctx.addChild(child);
    }, 100);
    // Live Preview may have created its callouts before the plugin loaded.
    this.registerEditorExtension(ViewPlugin.fromClass(ChartEditor));
  }
}
