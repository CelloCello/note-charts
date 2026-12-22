---
name: note-charts
description: Write, organize or review Obsidian notes, reading summaries and study guides where Note Charts is available or requested. Decide whether a visual helps even when the user only asks for a note. Also use for explicit Note Charts syntax and troubleshooting.
---

# Note Charts

Keep the vault's language, templates, metadata and sources. Work only on the requested content. When writing an ordinary note, make the layout decision silently. A useful result can contain no callouts.

## Decide what the reader needs

- State the takeaway in prose. For a reading summary, distinguish the author's claims from interpretation. For a lesson, explain the concept and give an example before adding a visual that resolves a specific difficulty.
- Ask what becomes easier to understand, compare or recall. Keep short notes, simple lists, code and exact lookup tables in ordinary Markdown. Use Mermaid for branching flows, dependencies and Gantt schedules.
- Select the smallest useful visual near the relevant text. A short explanation can interpret a chart. Keep the underlying data in one place. Write a procedure directly as steps instead of repeating it in prose. Avoid extra HTML and decorative summaries.
- Prefer short, meaningful labels and few columns for phone reading. Preserve units, caveats and sources when abbreviating. The raw list or table must make sense with the plugin disabled.

## Choose by question

Write `> [!type] Short title`, a line containing only `>`, then one list or one Markdown table. Prefix every line of the block with `>`. An optional caption above a table needs a quoted blank line on both sides. Keep titles neutral when values change often. Localize headings and labels, keeping callout identifiers unchanged.

### Facts, actions and decisions

- **What should I remember?** `[!cards]` for a few independent facts. Use `- **Label** Value` with an optional indented bullet for context. Keep connected arguments in prose.
- **What do I do next?** `[!steps]` for an ordered list starting at 1. Use `[!steps|horizontal]` for 2–4 short steps that also read well vertically.
- **What happened when?** `[!timeline]` for chronological bullets like `- **Period** Event`. Preserve the source's date precision.
- **Which option fits?** `[!compare]` for a table with a criterion column and two or three alternatives. Compare each option on the same criteria. For numeric differences consider bars.
- **How far along are we?** `[!progress]` counts native tasks inside the block. Preserve the actual checkbox states. For measured goals use a table ordered by item, nonnegative current value, positive target and optional unit. A proposed plan alone does not establish progress.

### Measurements

Use short labels in column one, nonempty headers with units, and plain nonnegative numbers such as `0` and `12.5`. Omit thousands separators and unit symbols in cells. Use an ordinary table for missing, negative, all-zero, mixed-unit or out-of-range data. Never invent measurements or fill gaps with zero.

- **Trend over time?** `[!line-chart]` takes 2–24 equally spaced observations with 1–3 series. For irregular dates retain a dated table. Reserve `[!line-chart|focus]` for small changes and explain the shifted baseline.
- **Which is larger?** `[!bar-chart]` takes 1–9 categories with one numeric column. Use horizontal bars for rankings or longer labels and `[!bar-chart|vertical]` for short ordered labels.
- **How do groups differ?** With 1–9 categories and 2–3 same-unit series, use `[!bar-chart|grouped]` for side-by-side comparisons such as before and after. Use `[!bar-chart|stacked]` only for mutually exclusive parts that can be added within each row. Never stack independent rates.
- **What makes up one whole?** `[!donut-chart]` takes 1–9 mutually exclusive parts in one numeric column. Omit the total row. Use bars for overlapping categories or a partial breakdown.

End every numeric header with `(%)` or `（%）` for percentages, entering 45 for 45%. A percentage donut must sum to 100. For `(mm:ss)` enter whole seconds, so 1540 displays as 25:40. Verify denominators, totals, time intervals and labels against the source. Retain uncertainty and avoid causal claims based on a trend alone.

## Examples with fictional data

A short procedure can stand on its own.

```markdown
> [!steps|horizontal] Review a recording
>
> 1. **Listen** Mark pauses.
> 2. **Retell** Hide the transcript.
> 3. **Check** Identify missing details.
```

Two quiz results share a scale but cannot be added. Keep the observation close to the evidence.

```markdown
> [!bar-chart|grouped] Quiz accuracy
>
> Both groups improved. Group B gained more percentage points.
>
> | Group | Before (%) | After (%) |
> | --- | ---: | ---: |
> | A | 60 | 72 |
> | B | 48 | 68 |
```

If the source only says that learners felt more confident, preserve that qualitative observation in prose. Do not infer test scores.
