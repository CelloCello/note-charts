# Note Charts development

- This repository builds a plugin. For note authoring, consult docs/AI-WRITING.md.
- Keep the Markdown table or list authoritative and readable without this plugin. Never write to the vault, evaluate user input, or fetch external resources from the renderer.
- Preserve the eight callout identifiers and horizontal Steps metadata. Update the examples, writer guide and tests together when changing the format.
- Use npm ci and npm run package. Commit source, tests, lockfile and metadata. Keep build output, local settings and vault content out of Git.
- Verify editor changes in a disposable test vault. Never use a personal vault for integration tests. Check both view modes and clean teardown.
- Publishing, selecting a public license and installing into personal vaults require explicit authorization.
