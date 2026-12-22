import { readFileSync, writeFileSync } from "node:fs";
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const save = (path, data) =>
  writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
const { version } = json("package.json"),
  manifest = json("manifest.json");
if (!/^\d+\.\d+\.\d+$/.test(version))
  throw Error("Use a numeric x.y.z release");
save("manifest.json", { ...manifest, version });
save("versions.json", {
  ...json("versions.json"),
  [version]: manifest.minAppVersion,
});
