import {
  Component,
  MarkdownRenderer,
  Modal,
  Notice,
  type App,
  type SettingDefinitionGroup,
} from "obsidian";
import writingPrompt from "../docs/PROMPT.md";
import vaultRules from "../docs/VAULT-RULES.md";
import galleryEn from "../examples/gallery.en.md";
import galleryZh from "../examples/gallery.md";
import { galleryBlocks, installCommand } from "./integration";
import { enhance, cleanup } from "./callouts";

type CopyKind = "prompt" | "install" | "rules" | "example";

async function copy(app: App, zh: boolean, kind: CopyKind, text: string) {
  const messages = {
    prompt: zh ? "已複製 AI 寫作指引" : "Copied AI writing instructions",
    install: zh
      ? "已複製安裝指令，請在 Note Charts 原始碼根目錄執行"
      : "Command copied. Run it from the Note Charts source root.",
    rules: zh ? "已複製 AGENTS.md 規則" : "Copied AGENTS.md rules",
    example: zh ? "已複製 Markdown 範例" : "Copied Markdown example",
  };
  try {
    await app.workspace.containerEl.ownerDocument.defaultView!.navigator.clipboard.writeText(
      text,
    );
    new Notice(messages[kind]);
  } catch {
    const modal = new Modal(app);
    modal.setTitle(
      zh
        ? "無法寫入剪貼簿，請手動複製"
        : "Clipboard unavailable. Copy manually.",
    );
    const field = modal.contentEl.createEl("textarea", {
      cls: "nc-manual-copy",
      attr: {
        "aria-label": zh ? "待複製文字" : "Text to copy",
        readonly: "",
        rows: "10",
      },
    });
    field.value = text;
    modal.open();
    field.select();
  }
}

export function copyPrompt(app: App, zh: boolean) {
  return copy(app, zh, "prompt", writingPrompt);
}

export function aiSettings(app: App, zh: boolean): SettingDefinitionGroup {
  const actions = [
    {
      id: "prompt",
      name: zh ? "AI 寫作指引" : "Writing instructions",
      desc: zh
        ? "英文提示詞，筆記依你指定的語言撰寫。"
        : "Paste into an AI chat and specify the language for your note.",
      button: zh ? "複製提示詞" : "Copy prompt",
      run: () => copyPrompt(app, zh),
    },
    {
      id: "install",
      name: zh ? "Codex Skill" : "Codex skill",
      desc: zh
        ? "請在 Note Charts 原始碼根目錄執行，適用 macOS 與 Linux。已有 Skill 時不覆寫。"
        : "Run from the Note Charts source root on macOS or Linux to link the skill for this user. Existing installs are preserved.",
      button: zh ? "複製安裝指令" : "Copy install command",
      run: () => copy(app, zh, "install", installCommand),
    },
    {
      id: "rules",
      name: zh ? "Vault 寫作規則" : "Vault instructions",
      desc: zh
        ? "將英文規則貼到 AGENTS.md。"
        : "Merge the snippet into AGENTS.md to guide when to use Note Charts.",
      button: zh ? "複製規則" : "Copy AGENTS.md rules",
      run: () => copy(app, zh, "rules", vaultRules),
    },
    {
      id: "examples",
      name: zh ? "元件範例" : "Component examples",
      desc: zh
        ? "預覽八種元件並複製 Markdown。"
        : "Preview all eight components and their layouts, then copy the Markdown.",
      button: zh ? "查看範例" : "View examples",
      run: () => new ExamplesModal(app, zh).open(),
    },
  ];
  return {
    type: "group",
    heading: zh ? "AI 整合" : "AI integration",
    cls: "nc-ai-settings",
    items: actions.map(({ id, name, desc, button, run }) => ({
      id,
      name,
      desc,
      render(setting) {
        setting
          .setName(name)
          .setDesc(desc)
          .setClass("nc-action-" + id)
          .addButton((btn) => btn.setButtonText(button).onClick(run));
      },
    })),
  };
}

class ExamplesModal extends Modal {
  private current?: Component;
  constructor(
    app: App,
    private readonly zh: boolean,
  ) {
    super(app);
  }
  onOpen() {
    const { zh, contentEl } = this;
    this.setTitle(zh ? "Note Charts 元件範例" : "Note Charts examples");
    this.modalEl.addClass("nc-gallery-modal");
    const blocks = galleryBlocks(zh ? galleryZh : galleryEn);
    const names = zh
      ? [
          "折線圖",
          "折線圖 · 時間聚焦",
          "環形圖",
          "環形圖 · 百分比",
          "橫條圖",
          "直條圖",
          "群組直條圖",
          "堆疊直條圖",
          "卡片",
          "步驟 · 水平",
          "步驟 · 垂直",
          "時間軸",
          "進度 · 任務",
          "進度 · 目標",
          "比較表",
        ]
      : [
          "Line",
          "Line · Focused duration",
          "Donut",
          "Donut · Percentages",
          "Bar",
          "Vertical bars",
          "Grouped bars",
          "Stacked bars",
          "Cards",
          "Steps · Horizontal",
          "Steps · Vertical",
          "Timeline",
          "Progress · Tasks",
          "Progress · Goals",
          "Comparison",
        ];
    const tools = contentEl.createDiv("nc-example-tools");
    const select = tools.createEl("select", {
      cls: "dropdown",
      attr: { "aria-label": zh ? "選擇範例" : "Choose example" },
    });
    blocks.forEach((_, i) =>
      select.createEl("option", { text: names[i], value: String(i) }),
    );
    const switcher = tools.createEl("button", { cls: "nc-example-switch" });
    const button = tools.createEl("button", {
      cls: "nc-example-copy",
      text: zh ? "複製 Markdown" : "Copy Markdown",
    });
    const host = contentEl.createDiv("nc-example-preview");
    const source = contentEl.createDiv("nc-example-source");
    const code = source.createEl("pre").createEl("code");
    const showSource = (visible: boolean) => {
      source.hidden = !visible;
      host.hidden = visible;
      switcher.textContent = visible
        ? zh
          ? "看預覽"
          : "Preview"
        : zh
          ? "看原始碼"
          : "View source";
    };
    switcher.onclick = () => showSource(source.hidden);
    showSource(false);
    const update = () => {
      const block = blocks[select.selectedIndex];
      code.textContent = block;
      void this.preview(host, block);
    };
    button.onclick = () =>
      void copy(this.app, zh, "example", blocks[select.selectedIndex]);
    select.onchange = update;
    update();
  }
  private async preview(host: HTMLElement, block: string) {
    this.current?.unload();
    const ctx = (this.current = new Component());
    ctx.load();
    host.empty();
    const root = host.createDiv("markdown-rendered");
    try {
      await MarkdownRenderer.render(this.app, block, root, "", ctx);
      if (ctx !== this.current) return;
      // Some modal renderers skip registered postprocessors.
      const panels = enhance(root);
      ctx.register(() => panels.forEach(cleanup));
      root
        .querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
        .forEach((input) => (input.disabled = true));
    } catch {
      if (ctx === this.current)
        host.setText(
          this.zh
            ? "無法預覽，請切換至原始碼。"
            : "Preview unavailable. Switch to the Markdown source.",
        );
    }
  }
  onClose() {
    this.current?.unload();
    this.current = undefined;
    this.contentEl.empty();
  }
}
