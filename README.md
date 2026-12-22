# Note Charts

**English** · [繁體中文](README.zh-TW.md)

Turn Markdown tables and lists into eight kinds of visuals in Reading view and Live Preview. Keep each fact in one place. The original note stays readable when the plugin is off.

**0.1.0 · Unpublished** · [Install](#install) · [Chart syntax](#chart-syntax) · [Chart example](examples/practice.md) · [More components](examples/components.md) · [AI writing guide in Chinese](docs/AI-WRITING.md)

![Two lines compare listening and speaking practice over eight weeks in Reading view](docs/reading.png)

[See the same note in Live Preview](docs/live-preview.png)

## Install

Requires Obsidian 1.15.0 or later. The renderer was tested in a separate vault on macOS with Obsidian 1.15.0. Mobile loading is enabled, but iOS and Android devices still need testing. The plugin is available for manual installation only.

1. Extract `dist/note-charts-0.1.0.zip`. If you have the source repository, [build the ZIP](#build-from-source) first.
2. Disable the old `note-charts-poc` prototype if present. Close the vault and copy the extracted `note-charts` folder into `plugins/` under the device's active configuration folder (default `.obsidian`).
3. Reopen the vault. Under **Settings → Community plugins**, allow trusted community plugins and enable **Note Charts**.
4. Try the line chart below. If desktop and mobile use different configuration folders, install and enable the plugin in each. When syncing files, check that hidden folders and the three file types below are included.

```text
<vault>/<config-folder>/plugins/note-charts/
├── main.js
├── manifest.json
└── styles.css
```

To update, disable the plugin, back up those three files, replace them and reopen the vault. Restore the backup to roll back. To uninstall, disable the plugin and remove only its `note-charts` folder. Your notes stay intact.

## Chart syntax

Copy a block into a note. Use Reading view or move the cursor outside the callout in Live Preview. Choose **Show data** to inspect the underlying table. Edit the Markdown to change the chart. All numbers below are fictional.

| Callout | Best for | Data rows | Numeric columns |
| --- | --- | ---: | ---: |
| `[!line-chart]` | Trends over regular intervals | 2–24 | 1–3 |
| `[!bar-chart]` | Comparing categories | 1–9 | 1 |
| `[!donut-chart]` | Shares of one total | 1–9 | 1 |

[See all 15 examples](examples/gallery.md). To add a caption, put a short paragraph before the table with a quoted blank line on either side.

- Use `[!bar-chart|vertical]` for a single series. Use `[!bar-chart|grouped]` to compare 2–3 series in the same unit. Use `[!bar-chart|stacked]` only when those series form an additive breakdown. All three accept 1–9 rows.
- Put units at the end of numeric headers, e.g. `Before (kg)` and `After (kg)`. For lines and grouped or stacked bars, conflicting parenthesized units leave the table visible. Units are case-sensitive (`mW` and `MW` differ). Plain series names are supported. The plugin does not infer or convert units.
- End each numeric header with `(%)` or `（%）` for percentages. Enter `38` for 38%. Bars use a ceiling of 100 when all values or stack totals fit that range. A percentage donut must add up to 100 or the table stays visible.
- For `Time (mm:ss)`, enter whole seconds. The value `1540` appears as `25:40`. Lines start at zero by default. Use `[!line-chart|focus]` for small changes. A nonzero baseline is explicitly labeled.
- Tap, hover or focus a line or column plot and use the arrow keys to inspect full labels and values. The x-axis shortens long labels and skips crowded ticks.

### Line

```markdown
> [!line-chart] Speaking practice increased by 15 minutes in two weeks
>
> | Week | Speaking (min) | Listening (min) |
> | --- | ---: | ---: |
> | W1 | 30 | 60 |
> | W2 | 35 | 55 |
> | W3 | 45 | 50 |
```

Points are evenly spaced in row order. The last point is selected initially. Move the pointer across the plot or focus it and use the left and right arrow keys.

### Bar

```markdown
> [!bar-chart] Listening took the most time this week
>
> | Activity | Minutes |
> | --- | ---: |
> | Listening | 50 |
> | Speaking | 45 |
> | Reading | 30 |
```

Bars follow table order. Order the rows by value for a ranking, or preserve a meaningful sequence.

### Donut

```markdown
> [!donut-chart] Speaking accounted for 36% of practice time
>
> | Activity | Minutes |
> | --- | ---: |
> | Listening | 50 |
> | Speaking | 45 |
> | Reading | 30 |
```

The plugin divides each value by the sum of all rows. Use mutually exclusive parts of the whole and omit the total row. Choose either a bar chart or a donut chart for the same data according to the question.

## Cards, steps, timelines, progress and comparisons

[Full example](examples/components.md) · [Reading view](docs/screenshots/desktop.png) · [Live Preview](docs/screenshots/live.png) · [Narrow pane](docs/screenshots/small1.png)

Use one list or table in each callout. Labels and column names can be in any language.

| Callout | Source |
| --- | --- |
| `[!cards]` | Bullets beginning with `**Label** Value`. Add a nested bullet for context. |
| `[!steps]` | A numbered list starting at 1. For short instructions use the horizontal variant below. |
| `[!timeline]` | Bullets beginning with a bold date or phase. The order is preserved. |
| `[!progress]` | Native checkbox tasks inside the callout (each parent and subtask counts once, with or without blank lines), or a table ordered by item, current, target and optional unit. Current must be nonnegative, target positive. The fill stops at 100% and the actual value remains visible. |
| `[!compare]` | One criterion column followed by two or three alternatives. Narrow panes repeat the option names. |

```markdown
> [!steps|horizontal] Review a recording
>
> 1. **Listen** Mark pauses.
> 2. **Retell** Hide the transcript.
> 3. **Check** Identify missed details.
```

Horizontal steps stack below 520 CSS pixels of available callout content or above four items. Keep long instructions vertical. Use Mermaid for Gantt charts.

## Views, settings and AI

- Switch a line or donut chart to bars, or a comparison to the original table. View changes stay local to the rendered block. Checking a task uses Obsidian’s normal Markdown editing behavior.
- **Settings → Note Charts → Enable animations** is on by default. Turning it off applies immediately. System reduced motion always wins. The preference is saved in the active configuration folder as `plugins/note-charts/data.json`. Keep this file when updating.
- **Note Charts: Copy AI writing instructions** copies only the built-in [English prompt](docs/PROMPT.md). The command does not read note text or send data to a service. The optional [Agent Skill](skills/note-charts/SKILL.md) is separate from the plugin. Install the complete `skills/note-charts/` folder using your agent’s skill manager.

### AI integration

[Desktop settings](docs/screenshots/setting.png) · [Mobile emulation](docs/screenshots/setting-mobile.png) · Screenshots in Traditional Chinese.

Open **Settings → Note Charts → AI integration**. The interface and examples follow Obsidian’s language (Traditional Chinese for Chinese locales, English otherwise). The prompt and [vault rules](docs/VAULT-RULES.md) are always in English. They instruct the AI to use your preferred language for the note, including chart labels and table headers, while preserving callout syntax.

All examples and text are bundled for offline use. If the clipboard is unavailable, a dialog shows selectable text for manual copying.

| Button | How to use it |
| --- | --- |
| Copy prompt | Paste the same instructions as the command palette action into a chat, then supply your own material. |
| Copy install command | Review the command and skill, then run it from a trusted **Note Charts source checkout** on macOS or Linux. It links `skills/note-charts` to `~/.agents/skills/note-charts` for all Codex projects under that user account. |
| Copy AGENTS.md rules | Review and merge the snippet into your vault’s `AGENTS.md`, skipping rules you already have. |
| View examples | Browse 15 [examples](examples/gallery.en.md) covering all eight components. Switch to the Markdown source or copy a complete callout. Data is fictional and sample tasks are read-only. |

The install command requires the source tree with the skill, which is separate from the three-file plugin ZIP. Existing files, directories and symlinks are preserved. Keep the checkout in place. Changes to its skill apply to the linked installation. On mobile you can copy the command for use on your computer. The plugin never runs the command, accesses agent configuration or vault rules, or transmits notes.

## Writing guidelines

- Use a single table per callout. Start every line with `>` and leave a quoted blank line before the table. Keep headers and first-column labels nonempty.
- Put units in headers. Use nonnegative numbers such as `0` and `12.5`. Leave out thousands separators, percent signs, currency symbols and exponent notation. The largest value must be between 10⁻¹² and 9,007,199,254,740,991. Missing values, all zeros, malformed rows and unsupported sizes leave the table visible when detected.
- AI tools can use the same examples. Give the writer your vault conventions and a reason to choose a chart. Never invent missing measurements or duplicate the data in HTML. Rendering is local and requires no AI service or network access.

## Troubleshooting

- **Plugin missing** — Check the active configuration folder and file layout. Avoid a second nested `note-charts` folder.
- **Only a table appears** — Try the line example unchanged. Check the quote markers, separator row, units, row limits and number format.
- **Only the editor is affected** — Verify Live Preview is active and move the cursor out of the block. Source mode shows the Markdown. If the problem persists, capture the steps, app version, theme and a fictional example.

## Build from source

Use Node.js 24. With nvm, run `nvm use` in the repository first.

```sh
npm ci
npm run package
```

This runs lint, formatting checks, tests, type checking and the build. The ZIP and the three individual installation files are written to `dist/`. No vault is modified.

[Development and testing (中文)](docs/DEVELOPMENT.md) · [Release checklist (中文)](docs/RELEASE.md) · [Changelog](CHANGELOG.md) · [License](LICENSE)

All rights reserved. No public license has been granted.
