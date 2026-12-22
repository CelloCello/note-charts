// Run from a trusted checkout. The plugin only copies this text.
// Guard directories and dangling links alike to avoid nesting or replacing an install.
export const installCommand = [
  "(",
  "  set -eu",
  '  src="$PWD/skills/note-charts"',
  '  dst="${HOME:?}/.agents/skills/note-charts"',
  '  if [ ! -f "$src/SKILL.md" ]; then echo "Run from the Note Charts source root." >&2; exit 1; fi',
  '  if [ -e "$dst" ] || [ -L "$dst" ]; then echo "Already exists: $dst" >&2; exit 1; fi',
  '  mkdir -p "$HOME/.agents/skills"',
  '  ln -s "$src" "$dst"',
  ")",
].join("\n");

// Only parse the bundled galleries. Obsidian parses the Markdown itself.
export function galleryBlocks(markdown: string) {
  return (
    markdown.replace(/\r\n/g, "\n").match(/(?:^>[^\n]*(?:\n|$))+/gm) ?? []
  )
    .map((block) => block.trimEnd())
    .filter((block) => block.startsWith("> [!"));
}
