# Note Charts

**English** · [繁體中文](README.zh-TW.md)

Turn one Markdown table into a line, bar or donut chart in Obsidian. Keep the numbers in your note, inspect them under the chart, and edit them in Markdown. The table stays readable when the plugin is off.

**0.1.0 · Private build** · [Install](#install) · [Chart syntax](#chart-syntax) · [Sample note in Chinese](examples/practice.md) · [AI writing guide in Chinese](docs/AI-WRITING.md)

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

Points are evenly spaced in row order. Use short labels, as the x-axis shows up to the first four characters. The last point is selected initially. Move the pointer across the plot or focus it and use the left and right arrow keys.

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

## Writing guidelines

- Use a single table per callout. Start every line with `>` and leave a quoted blank line before the table. Keep headers and first-column labels nonempty.
- Put units in headers. Use nonnegative numbers such as `0` and `12.5`. Leave out thousands separators, percent signs, currency symbols and exponent notation. The largest value must be between 10⁻¹² and 9,007,199,254,740,991. Missing values, all zeros, malformed rows and unsupported sizes leave the table visible when detected.
- These are the only three custom callouts. For instructions, use a numbered list. For qualitative comparisons, use a Markdown table. For branching processes, use Mermaid. Keep the conclusion and source readable without the chart.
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
