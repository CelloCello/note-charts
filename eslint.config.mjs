import { defineConfig } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";
import tseslint from "typescript-eslint";

export default defineConfig([
  {
    files: ["src/**/*.ts", "manifest.json", "package.json", "LICENSE"],
    extends: [obsidianmd.configs.recommended],
    languageOptions: { parserOptions: { projectService: true } },
  },
  { files: ["tests/**/*.ts"], extends: [tseslint.configs.recommended] },
  {
    files: ["**/*.ts"],
    rules: { "@typescript-eslint/consistent-type-imports": "error" },
  },
]);
