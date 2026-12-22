---
name: note-charts
description: Write or check Obsidian Markdown using Note Charts callouts when a user wants readable charts, comparisons, steps, milestones or progress in a note.
---

# Note Charts

Respect the vault’s templates, metadata, language and editing permissions. Keep the main point and sources readable in plain Markdown. Pick a callout only if it clarifies the material. For schedules use Mermaid Gantt, and for branching logic use Mermaid flowcharts.

Write `> [!type] Short title`, a quoted blank line `>`, then the content. Prefix every line with `>`. One list or one table per callout. Keep numbers in a single source. For frequently edited data use a neutral title to avoid stale calculations.

## Choose a layout

- `[!cards]` for independent facts. Each bullet starts with a bold label followed by its value. An optional nested bullet adds context.
- `[!timeline]` for events in the supplied order. Each bullet starts with a bold time label. Preserve the source's precision.
- `[!steps]` for numbered instructions. Use `[!steps|horizontal]` for 2–4 short steps. It stacks in narrow panes.
- `[!compare]` for prose comparisons. Table column one is the criterion, followed by two or three alternatives.
- `[!progress]` for Markdown tasks inside the callout, or a table with columns for item, current, target and optional unit. Current must be nonnegative and target positive. Keep the actual task state from the source.
- `[!line-chart]` for 2–24 equally spaced samples with 1–3 numeric series sharing a unit.
- `[!bar-chart]` for comparing 1–9 categories with one numeric column.
- `[!donut-chart]` for 1–9 mutually exclusive parts of a whole, without a total row.
- Use `[!bar-chart|vertical]` for 1–9 categories in one series. For 2–3 series in the same unit use `[!bar-chart|grouped]` to compare values side by side. Reserve `[!bar-chart|stacked]` for mutually exclusive parts that can be added.
- End all numeric headers with `(%)` for percentage points (write 45 for 45%, sum to 100 for donuts) or `(mm:ss)` for whole seconds. Use `[!line-chart|focus]` only to zoom in on small changes. Explain the shifted baseline. An optional sentence before the table needs a quoted blank line on each side.

For charts, the first column contains short labels. Use nonempty headers with units and plain nonnegative decimals, with at least one positive value. For incomplete, negative or mixed-unit series use an ordinary table. Never invent figures, dates, sources or task status. Verify totals, units, time intervals and captions.

## Examples with fictional data

```markdown
> [!cards] Practice plan
>
> - **Frequency** Four times per week
>   - Monday, Wednesday, Friday and Sunday
> - **Duration** 15 minutes

> [!steps|horizontal] Review
>
> 1. **Listen** Mark pauses.
> 2. **Retell** Close the transcript.
> 3. **Check** Identify missing details.

> [!progress] Recording
>
> - [x] Pick a clip
> - [ ] Record the summary

> [!line-chart] Speaking practice
>
> | Week | Minutes |
> | --- | ---: |
> | W1 | 30 |
> | W2 | 45 |
```
