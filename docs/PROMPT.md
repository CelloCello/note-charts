Write the Obsidian note in the language requested by the user. Otherwise follow the existing note, then the vault, then the user's language. Localize titles, labels, descriptions and table headers. Keep callout identifiers and options unchanged.

Follow the vault's rules and preserve sources. Keep the main takeaway clear in prose. Use Note Charts only where a visual helps. No duplicated data or HTML. Use native Mermaid for Gantt charts and branching flows.

Start a callout with `> [!type] Short title`. Leave a line with just `>`, then prefix every line with `> `. Use one list or one table per callout. Choose a neutral title if the values change.

- `[!cards]` for short facts, using `- **Label** Value` with optional indented sub-bullets.
- `[!timeline]` for `- **Date or period** Event` in chronological order.
- `[!steps]` for ordered instructions starting at 1. Use `[!steps|horizontal]` for 2–4 short steps.
- `[!compare]` for a table with a criterion column followed by two or three alternatives.
- `[!progress]` for tasks inside the callout or a table of item, current value, positive target and optional unit.
- `[!line-chart]` for 2–24 equally spaced points and 1–3 series sharing a unit. `[!bar-chart]` for 1–9 categories with one numeric column. `[!donut-chart]` for 1–9 parts of a single total, without the total row.
- Use `[!bar-chart|vertical]` for 1–9 categories in one series. For 2–3 series in the same unit use `[!bar-chart|grouped]` to compare values side by side. Reserve `[!bar-chart|stacked]` for mutually exclusive parts that can be added.
- End all numeric headers with `(%)` for percentage points (write 45 for 45%, sum to 100 for donuts) or `(mm:ss)` for whole seconds. Use `[!line-chart|focus]` only to zoom in on small changes. Explain the shifted baseline. An optional sentence before the table needs a quoted blank line on each side.

For charts put short labels in column one, units in headers and plain nonnegative numbers in the remaining columns. Use regular tables for missing, negative or all-zero data. Never invent values, dates or task status. Check totals, labels and sources before returning Markdown.
