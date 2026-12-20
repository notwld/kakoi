// Copies the skill's assets into the demo, so editing the skill updates the app. src/kakoi is generated: never edit it.
// The skill's tokens go between the kakoi markers in globals.css, so one file holds every token.
import { copyFileSync, existsSync, mkdirSync, readFileSync, watch, writeFileSync } from "node:fs";
import { dirname, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const demo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repo = resolve(demo, "..");
let started = false;
const FILES = [
  ["skills/kakoi/assets/kakoi-tokens.css", "src/app/globals.css"],
  ["skills/kakoi/assets/kakoi-charts.tsx", "src/kakoi/kakoi-charts.tsx"],
  ["docs/logo.svg", "src/app/icon.svg"],
  ["docs/logo.svg", "public/logo.svg"],
];

function sync([from, to]) {
  const src = resolve(repo, from), out = resolve(demo, to);
  if (!existsSync(src)) return; // editors briefly remove a file while saving
  mkdirSync(dirname(out), { recursive: true });
  if (!to.endsWith(".css")) return copyFileSync(src, out);
  const css = readFileSync(out, "utf8"), start = "/* kakoi:start */", end = "/* kakoi:end */";
  const open = css.indexOf(start), close = css.indexOf(end), tokens = readFileSync(src, "utf8").trim();
  if (open < 0 || close < open) {
    console.error(`demo/${to} has no "${start}" and "${end}" lines, so the skill's tokens have nowhere to go.\nAn editor probably saved an old copy of the file. To bring it back: git checkout -- ${to}`);
    if (!started) process.exit(1);
    return; // while the dev server runs, keep it running
  }
  const next = `${css.slice(0, open + start.length)}\n${tokens}\n${css.slice(close)}`;
  if (tokens && next !== css) writeFileSync(out, next);
}
FILES.forEach(sync);
started = true;
console.log(`synced ${FILES.length} files from the skill`);

if (process.argv.includes("--dev")) {
  for (const dir of new Set(FILES.map(([from]) => dirname(resolve(repo, from))))) {
    let timer;
    watch(dir, (_event, name) => {
      const hit = FILES.filter(([from]) => dirname(resolve(repo, from)) === dir && basename(from) === name);
      if (!hit.length) return;
      clearTimeout(timer);
      timer = setTimeout(() => { hit.forEach(sync); console.log(`skill changed: ${name}`); }, 80);
    });
  }
  const args = process.argv.slice(process.argv.indexOf("--dev") + 1);
  const next = spawn(resolve(demo, "node_modules/.bin/next"), ["dev", ...args], { cwd: demo, stdio: "inherit" });
  for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => next.kill(s));
  next.on("exit", (code) => process.exit(code ?? 0));
}
