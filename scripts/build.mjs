import * as esbuild from "esbuild";
import { readFileSync } from "node:fs";
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const { id, name, description, version, minAppVersion } = json("manifest.json");
const lock = json("package-lock.json");
if (
  id !== "note-charts" ||
  !name ||
  !description.endsWith(".") ||
  description.length > 250 ||
  !/^\d+\.\d+\.\d+$/.test(version) ||
  version !== json("package.json").version ||
  version !== lock.version ||
  version !== lock.packages[""].version ||
  !minAppVersion ||
  json("versions.json")[version] !== minAppVersion
)
  throw Error(
    "Check manifest.json, package.json, package-lock.json and versions.json",
  );
if (
  process.env.GITHUB_REF_TYPE === "tag" &&
  process.env.GITHUB_REF_NAME !== version
)
  throw Error("Git tag must equal manifest version");
const watch = process.argv.includes("--watch");
const options = {
  // Community installs receive main.js separately from the source repository.
  banner: { js: `/*!\n${readFileSync("LICENSE", "utf8").trim()}\n*/` },
  entryPoints: ["src/main.ts"],
  outfile: "main.js",
  bundle: true,
  loader: { ".md": "text" },
  platform: "browser",
  format: "cjs",
  target: "es2020",
  external: ["obsidian", "@codemirror/*", "@lezer/*"],
  sourcemap: watch ? "inline" : false,
  logLevel: "info",
};
if (watch) {
  const context = await esbuild.context(options);
  await context.watch();
} else await esbuild.build(options);
