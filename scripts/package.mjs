import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { zipSync } from "fflate";
const { id, version } = JSON.parse(readFileSync("manifest.json", "utf8"));
const files = ["manifest.json", "main.js", "styles.css"];
const entries = {};
mkdirSync("dist", { recursive: true });
for (const name of files) {
  const data = readFileSync(name);
  writeFileSync("dist/" + name, data);
  entries[id + "/" + name] = data;
}
const archive = "dist/" + id + "-" + version + ".zip";
writeFileSync(archive, zipSync(entries));
console.log(archive);
