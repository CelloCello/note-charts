import {
  Plugin,
  Notice,
  MarkdownRenderChild,
  PluginSettingTab,
  type SettingDefinitionItem,
} from "obsidian";
import english from "../docs/PROMPT.md";
import chinese from "../docs/PROMPT.zh-TW.md";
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
  animations = true;
  get chinese() {
    return this.app.workspace.containerEl.ownerDocument.documentElement.lang.startsWith(
      "zh",
    );
  }
  private motion(enabled: boolean) {
    const workspace = this.app.workspace;
    const documents = new Set([workspace.containerEl.ownerDocument]);
    workspace.iterateAllLeaves((leaf) => {
      documents.add(leaf.view.containerEl.ownerDocument);
    });
    for (const doc of documents)
      doc.body.classList.toggle("nc-motion-enabled", enabled);
  }
  async setAnimations(enabled: boolean) {
    this.animations = enabled;
    this.motion(enabled);
    await this.saveData({ animations: enabled });
  }
  async onload() {
    this.animations = (await this.loadData())?.animations !== false;
    this.motion(this.animations);
    this.register(() => this.motion(false));
    this.registerEvent(
      this.app.workspace.on("window-open", (_, win) => {
        win.document.body.classList.toggle(
          "nc-motion-enabled",
          this.animations,
        );
      }),
    );
    this.addSettingTab(new NoteChartsSettings(this));
    this.addCommand({
      id: "copy-writing-instructions",
      name: this.chinese ? "複製 AI 寫作指引" : "Copy AI writing instructions",
      callback: async () => {
        const zh = this.chinese;
        try {
          await this.app.workspace.containerEl.ownerDocument.defaultView!.navigator.clipboard.writeText(
            zh ? chinese : english,
          );
          new Notice(
            zh
              ? "已複製 Note Charts 寫作指引"
              : "Copied Note Charts writing instructions",
          );
        } catch {
          new Notice(
            zh
              ? "無法寫入剪貼簿，請從文件複製指引。"
              : "Clipboard unavailable. Copy the prompt from the documentation.",
          );
        }
      },
    });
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

class NoteChartsSettings extends PluginSettingTab {
  constructor(private readonly owner: NoteCharts) {
    super(owner.app, owner);
  }
  getSettingDefinitions(): SettingDefinitionItem[] {
    const zh = this.owner.chinese;
    return [
      {
        name: zh ? "啟用動畫" : "Enable animations",
        desc: zh
          ? "圖表與清單使用短暫動態效果。系統啟用「減少動態效果」時，動畫會自動停用。"
          : "Animate charts and lists briefly. System reduced motion takes precedence.",
        control: { type: "toggle", key: "animations", defaultValue: true },
      },
    ];
  }
  getControlValue(key: string) {
    return key === "animations" ? this.owner.animations : undefined;
  }
  async setControlValue(key: string, value: unknown) {
    if (key === "animations" && typeof value === "boolean")
      await this.owner.setAnimations(value);
  }
}
