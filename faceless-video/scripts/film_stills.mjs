/* global process, console */
// Stills of a drawn film for a visual check: two per scene, tiled into contact sheets.
//   node scripts/film_stills.mjs <slug> [scene ids...]
//   node scripts/film_stills.mjs <slug> storm@120 snowball@470   (frames counted from the start of the scene)
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";

const [slug, ...only] = process.argv.slice(2);
const browserExecutable = process.env.BROWSER_EXECUTABLE ?? null;
const serveUrl = await bundle({ entryPoint: "src/film.tsx" });
const browser = await openBrowser("chrome", { browserExecutable });
const data = JSON.parse(readFileSync(`public/${slug}/data.json`, "utf8"));
const inputProps = { slug };
const composition = await selectComposition({ serveUrl, id: "Film", inputProps, puppeteerInstance: browser });
const dir = `out/${slug}/frames`;
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const jobs = [];
for (const [n, spec] of only.filter((a) => a.includes("@")).entries()) {
  const [id, f] = spec.split("@");
  const s = data.scenes.find((x) => (x.props.id ?? "series") === id);
  jobs.push({ frame: Math.round(s.start * 30) + Number(f), output: `${dir}/${String(n).padStart(2, "0")}.jpg` });
}
for (const [i, s] of jobs.length ? [] : data.scenes.entries()) {
  if (only.length && !only.includes(s.props.id ?? "series")) continue;
  for (const [k, q] of [[0, 0.42], [1, 0.93]])
    jobs.push({ frame: Math.round((s.start + (s.end - s.start) * q) * 30), output: `${dir}/${String(i).padStart(2, "0")}${k}.jpg` });
}
await Promise.all([0, 1, 2, 3].map(async (w) => {
  for (let j = w; j < jobs.length; j += 4)
    await renderStill({ serveUrl, composition, inputProps, puppeteerInstance: browser, scale: 0.4, imageFormat: "jpeg", jpegQuality: 85, ...jobs[j] });
}));
execFileSync("ffmpeg", ["-v", "error", "-y", "-pattern_type", "glob", "-i", `${dir}/*.jpg`, "-vf", "tile=2x4:padding=6", `${dir}/../sheet%d.jpg`]);
console.log(`${slug}: ${jobs.length} stills`);
await browser.close({ silent: true });
process.exit(0);
