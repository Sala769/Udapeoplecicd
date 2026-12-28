/* global process, console */
// Stills of a drawn film for a visual check: two per scene, tiled into contact sheets.
//   node scripts/film_stills.mjs <slug> [scene ids...]
// (a tall film gets sheets of four by two)
// Add frames within a scene to look at exact moments: storm@200,300
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";

const [slug, ...picks] = process.argv.slice(2);
const only = new Map(picks.map((p) => p.split("@")).map(([id, at]) => [id, at?.split(",").map(Number)]));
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
for (const [i, s] of data.scenes.entries()) {
  const id = s.props.id ?? s.props.type, from = Math.round(s.start * 30), length = Math.round((s.end - s.start) * 30);
  if (only.size && !only.has(id)) continue;
  for (const [k, at] of (only.get(id) ?? [Math.round(length * 0.42), Math.round(length * 0.93)]).entries())
    jobs.push({ frame: from + at, output: `${dir}/${String(i).padStart(2, "0")}-${String(k).padStart(2, "0")}.jpg` });
}
await Promise.all([0, 1, 2, 3].map(async (w) => {
  for (let j = w; j < jobs.length; j += 4)
    await renderStill({ serveUrl, composition, inputProps, puppeteerInstance: browser, scale: 0.4, imageFormat: "jpeg", jpegQuality: 85, ...jobs[j] });
}));
execFileSync("ffmpeg", ["-v", "error", "-y", "-pattern_type", "glob", "-i", `${dir}/*.jpg`, "-vf", data.tall ? "tile=4x2:padding=6" : "tile=2x4:padding=6", `${dir}/../sheet%d.jpg`]);
console.log(`${slug}: ${jobs.length} stills`);
await browser.close({ silent: true });
process.exit(0);
