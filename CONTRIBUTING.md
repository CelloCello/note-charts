# Contributing to Note Charts

Start with a small note that shows the problem. A table with three rows or a list with two items is often enough.

## Report an issue

- For a bug, use the **Bug report** form under **Issues → New issue**. Include the Markdown, Obsidian and plugin versions, view, theme, and device. Replace personal information with fictional data.
- For a new feature, use **Feature request**. Show what the reader needs to understand and what the Markdown should look like with the plugin disabled.
- For a security concern, follow [SECURITY.md](SECURITY.md). Keep details out of public issues.

## Run the project

Use Node.js 24 and npm in the repository root.

```sh
npm ci
npm run package
```

This runs ESLint, Prettier checks, tests, type checking and a production build. For local iteration use `npm run dev`. Stop the watcher before packaging because both builds write `main.js`.

## Test in Obsidian

1. Create an empty test vault. Close it and copy `dist/main.js`, `dist/manifest.json` and `dist/styles.css` into its `.obsidian/plugins/note-charts/` folder.
2. Reopen the vault, enable Note Charts in Community plugins and open a copy of [Weekly practice](examples/weekly-practice.md).
3. In Reading view and Live Preview, check the chart and tasks. In Live Preview, move the cursor outside the callout. Change the final speaking value from 55 to 35 and confirm the lines no longer cross.
4. Disable the plugin. Check that the original table and tasks are visible and that only your edits changed the Markdown. Re-enable it and check for duplicate visuals.

For layout changes, check light and dark themes, a narrow pane and mobile. State whether you used a phone or the emulator. For parser changes, include unsupported input and confirm the original data stays readable.

## Send a pull request

Keep each change focused. Explain the problem, your solution and what you tested. Add regression tests for fixes and screenshots for visual changes. Use synthetic examples. Keep generated builds, vaults and personal settings out of the diff.

Preserve a single source of truth in Markdown. Keep rendering offline and treat note content as untrusted text. When syntax changes, update both example galleries, both READMEs, the [writing guide](docs/AI-WRITING.md), [prompt](docs/PROMPT.md), [vault rules](docs/VAULT-RULES.md), [skill](skills/note-charts/SKILL.md) and relevant tests together. Leave version changes to the release maintainer.
