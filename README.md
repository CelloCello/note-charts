# Note Charts

<p align="center">
  <img src="docs/listing/icon.png" width="100" height="100" alt="Note Charts">
</p>

<p align="center">
  <a href="https://community.obsidian.md/plugins/note-charts"><strong>Add to Obsidian</strong></a> · <a href="#try-it">Try it</a> · <a href="examples/gallery.en.md">15 examples</a> · <a href="#writing-with-ai">Writing with AI</a>
</p>

<p align="center">
  English · <a href="README.zh-TW.md">繁體中文</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/CelloCello/note-charts?label=license&amp;labelColor=333333&amp;color=555555" alt="MIT license"></a>
  <a href="https://github.com/CelloCello/note-charts/releases/latest"><img src="https://img.shields.io/github/v/release/CelloCello/note-charts?label=release&amp;labelColor=333333&amp;color=155249" alt="Latest stable release"></a>
  <a href="https://community.obsidian.md/plugins/note-charts"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&amp;query=%24%5B%22note-charts%22%5D.downloads&amp;label=Obsidian%20downloads&amp;labelColor=333333&amp;color=555555" alt="Downloads reported by Obsidian"></a>
  <a href="https://github.com/CelloCello/note-charts/stargazers"><img src="https://img.shields.io/github/stars/CelloCello/note-charts?label=stars&amp;labelColor=333333&amp;color=555555&amp;style=flat" alt="GitHub stars"></a>
  <a href="https://github.com/CelloCello/note-charts/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/CelloCello/note-charts/ci.yml?branch=main&amp;label=CI&amp;labelColor=333333" alt="CI status on main"></a>
  <a href="#install"><img src="https://img.shields.io/badge/Obsidian-%E2%89%A5%201.15.0-555555?style=flat&amp;labelColor=333333" alt="Requires Obsidian 1.15.0 or later"></a>
  <a href="#mobile-preview"><img src="https://img.shields.io/badge/platform-desktop%20%7C%20mobile-555555?style=flat&amp;labelColor=333333" alt="Desktop and mobile"></a>
</p>

---

**Write the table once. See the trend as you read.** In Obsidian, put a Markdown table in a `[!line-chart]` callout to plot it. Put a checklist in `[!progress]` and watch the bar update as you check off tasks.

Your data stays in the note. Disable the plugin and the same table and checklist are still readable. Everything works offline, with no AI account required.

![The same Obsidian note in Source mode and Reading view, with a table rendered as a line chart and a checklist as a progress bar.](docs/screenshots/en/weekly-practice.png)

[Open the sample note](examples/weekly-practice.md) · [Dark mode](docs/screenshots/en/dark.png) · [Mobile preview](#mobile-preview)

## Try it

After [installing Note Charts](#install), paste this Markdown into a new note. Switch to **Reading view**, or move the cursor outside the callout in **Live Preview**.

**When did speaking practice overtake listening?**

```markdown
> [!line-chart] Minutes per week
>
> | Week | Speaking | Listening |
> | --- | ---: | ---: |
> | W1 | 10 | 45 |
> | W2 | 20 | 40 |
> | W3 | 15 | 50 |
> | W4 | 35 | 45 |
> | W5 | 40 | 50 |
> | W6 | 55 | 45 |

> [!progress] Next session
>
> - [x] Pick a short interview
> - [x] Record a summary
> - [ ] Listen for pauses
```

**Week six.** Change `55` to `35` and the lines no longer cross. Check the last task to take the progress bar from **66.7% to 100%**.

Choose **Show data** to inspect the table or **Bar chart** to compare weeks. Switching views leaves the Markdown alone. Checking a task updates the original checkbox in Obsidian.

## Choose a visual

Use one table or list per callout. Keep the rest of your note in ordinary Markdown. You can write titles, headers and labels in any language.

| What do you want to show? | Callout | What to write |
| --- | --- | --- |
| A trend | `[!line-chart]` | 2–24 evenly spaced observations, 1–3 series |
| A ranking | `[!bar-chart]` | 1–9 categories and one value each |
| Parts of a whole | `[!donut-chart]` | 1–9 parts, omitting the total row |
| Key facts | `[!cards]` | Bullets starting with `**Label** Value` |
| A procedure | `[!steps]` | A numbered list starting at 1 |
| A sequence of events | `[!timeline]` | Chronological bullets starting with `**Date**` |
| Work in progress | `[!progress]` | Checkboxes or a table of goals |
| A decision | `[!compare]` | One column for criteria and two or three for alternatives |

![A donut chart and stacked columns show how study time was spent.](docs/listing/desktop/02-charts.png)

[Live Preview](docs/screenshots/en/live.png) · [Goals and comparisons](docs/listing/desktop/04-goals.png)

Prefer a starting point? Open **Settings → Note Charts → AI integration → View examples**. Pick one of the [15 examples](examples/gallery.en.md), then select **Copy Markdown**. You can [preview the result](docs/listing/desktop/05-examples.png) or [view the source](docs/screenshots/en/source.png) first. All examples use fictional data.

## Mobile preview

The same note adapts to narrow screens. For example, [steps that sit side by side on desktop](docs/listing/desktop/03-plan.png) stack vertically on a phone. These screenshots use Obsidian’s mobile emulator.

<p>
  <a href="docs/listing/mobile/01-study-time.png"><img src="docs/listing/mobile/01-study-time.png" width="32%" alt="Donut chart and progress"></a>
  <a href="docs/listing/mobile/02-steps.png"><img src="docs/listing/mobile/02-steps.png" width="32%" alt="Stacked steps and tasks"></a>
  <a href="docs/listing/mobile/03-settings.png"><img src="docs/listing/mobile/03-settings.png" width="32%" alt="Animation and AI settings"></a>
</p>

## Syntax and limits

<details>
<summary><strong>Bar or donut?</strong> Try two ways to read the same study log.</summary>

Which activity took the longest? Bars follow table order, so put the largest value first for a ranking.

```markdown
> [!bar-chart] Study time this week
>
> | Activity | Minutes |
> | --- | ---: |
> | Reading | 120 |
> | Notes | 50 |
> | Review | 30 |
```

What fraction went to reading? Change the callout type and the donut computes each share. Reading accounts for 120 of 200 minutes, or **60%**.

```markdown
> [!donut-chart] Study time this week
>
> | Activity | Minutes |
> | --- | ---: |
> | Reading | 120 |
> | Notes | 50 |
> | Review | 30 |
```

[See the donut chart and monthly goals](docs/screenshots/en/donut.png)

</details>

<details>
<summary><strong>Chart options, units and data limits</strong></summary>

- Use `[!bar-chart|vertical]` for columns, `[!bar-chart|grouped]` to compare 2–3 series side by side, or `[!bar-chart|stacked]` for 2–3 mutually exclusive parts that add up. Each accepts 1–9 categories.
- Lines start at zero. Use `[!line-chart|focus]` to inspect small differences. The chart identifies a shifted baseline. Tap or hover over a line or column, or focus the plot and use the arrow keys to read exact values.
- Keep headers and row labels nonempty. Put units in headers, such as `Before (kg)`. Conflicting parenthesized units leave the table visible. Units are case-sensitive. Note Charts never converts them.
- End every numeric header with `(%)` for percentages. Enter `38` for 38%. Percentage donuts must total 100. For `(mm:ss)` enter whole seconds, so `1540` displays as `25:40`.
- Use plain, nonnegative numbers such as `12.5`. Omit thousands separators, currency symbols and exponents. The largest value must be between 10⁻¹² and 9,007,199,254,740,991. Missing, negative or all-zero data stays in the table.
- For a caption, put a sentence above the table with a line containing only `>` on each side.

</details>

<details>
<summary><strong>Steps, goals and narrow screens</strong></summary>

```markdown
> [!steps|horizontal] A 15-minute review
>
> 1. **Recall** List key terms for 3 minutes.
> 2. **Test** Answer questions for 9 minutes.
> 3. **Correct** Spend 3 minutes on gaps.
```

Horizontal steps stack vertically below 520 CSS pixels of available content width or above four items. Comparisons repeat option names on narrow screens.

For task progress, each parent and subtask counts once, even with blank lines between them. For measured goals, use columns in this order — item, current value, target and optional unit. Current values must be nonnegative and targets positive. Exceeding a target fills the bar and shows the actual percentage.

</details>

## Writing with AI

**Note Charts works offline.** It does not contact an AI service or upload your notes. If you already use an assistant, you can give it the same syntax you use by hand.

1. Open **Settings → Note Charts → AI integration** and select **Copy prompt**, or run **Note Charts: Copy AI writing instructions** from the command palette.
2. Paste the [prompt](docs/PROMPT.md) into your assistant with your material. Try asking, “Summarize my practice log in Spanish. Show the weekly trend and turn my next actions into a checklist.”
3. Paste the result into Obsidian and check the values against your source.

[Desktop settings](docs/screenshots/en/settings.png) · [Mobile settings](docs/screenshots/en/mobile-settings.png)

<details>
<summary><strong>Set up an agent for repeated use</strong></summary>

**Copy AGENTS.md rules** gives you a [short snippet](docs/VAULT-RULES.md) to review and merge into your vault’s instructions. The prompt and rules are in English and ask the assistant to follow your preferred writing language. The interface and examples use Traditional Chinese for Chinese locales and English otherwise.

**Copy install command** is optional. Review the [Codex skill](skills/note-charts/SKILL.md) and command before running it from a trusted copy of this source repository on macOS or Linux. The plugin ZIP alone does not include the skill.

The command links `skills/note-charts` to `~/.agents/skills/note-charts` for your user account. Existing installations are preserved. Keep the source directory in place. Changes to the skill there apply to the linked installation. The plugin copies the command to your clipboard. You decide when to run it or edit your instructions.

</details>

## Privacy & Security

Note Charts renders your notes locally. It requires no account or API key, makes no network requests and collects no telemetry.

- **Clipboard.** Only a copy button or command writes to your clipboard. It replaces the current contents with built-in text you choose. Note Charts never reads or monitors your clipboard.
- **AI integration.** You can copy a writing prompt, vault rules or a Markdown example. The plugin never sends your notes to an AI service. Review what you paste into an external assistant.
- **Skill installation.** **Copy install command** copies a shell command. The plugin never runs it. Review the command and source directory before running it yourself.

To report a vulnerability privately, see the [security policy](SECURITY.md).

## Install

**[Add to Obsidian](https://community.obsidian.md/plugins/note-charts)** · Requires Obsidian 1.15.0 or later.

You can also install Note Charts directly in Obsidian.

1. Open **Settings → Community plugins** and allow community plugins if prompted.
2. Select **Browse** and search for **Note Charts** by Sero.
3. Select **Install**, then **Enable**.

If your devices use separate configuration folders, install the plugin in each one. Screenshots show Obsidian 1.15.0 on macOS and its mobile emulator. Physical iOS and Android devices still need testing.

<details>
<summary><strong>Manual installation</strong></summary>

1. Download and extract `note-charts-<version>.zip` from the [latest GitHub release](https://github.com/CelloCello/note-charts/releases/latest), or [build from source](#build-from-source).
2. Close the vault and copy the extracted `note-charts` folder into `.obsidian/plugins/`. Use your device’s active configuration folder if different.
3. Reopen the vault. In **Settings → Community plugins**, allow community plugins if needed and enable **Note Charts**.

- If the plugin is missing, check that `main.js`, `manifest.json` and `styles.css` sit directly inside `plugins/note-charts/`. Disable the old `note-charts-poc` prototype if installed.
- To update, disable the plugin, back up and replace those three files, then enable it again. Keep `data.json` for your preferences. To uninstall, disable the plugin and remove only its folder.

</details>

<details>
<summary><strong>Updates, preferences and troubleshooting</strong></summary>

- For community installs, use **Settings → Community plugins** to check for updates or uninstall Note Charts.
- To turn off animations, go to **Settings → Note Charts → Enable animations**. The system’s reduced motion preference takes priority.
- If you only see a table, check the quote markers, blank line, column counts and units. Source mode always shows Markdown. In Live Preview, move the cursor outside the callout.

</details>

## Build from source

With Node.js 24, run these commands at the repository root.

```sh
npm ci
npm run package
```

This runs lint, formatting checks, tests, type checking and the build. Find the ZIP and individual plugin files in `dist/`. Building leaves your vault untouched.

[Changelog](CHANGELOG.md) · [Development notes (中文)](docs/DEVELOPMENT.md) · [Release checklist (中文)](docs/RELEASE.md) · [MIT License](LICENSE) © 2026 Sero

[Contribute](CONTRIBUTING.md) · [Report a security issue](SECURITY.md)
