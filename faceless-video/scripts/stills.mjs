// One still per scene of a long book, plus a contact sheet, for a visual check.
//   node scripts/stills.mjs <slug> [<slug> ...]
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";

const browserExecutable = process.env.BROWSER_EXECUTABLE ?? null;
const serveUrl = await bundle({ entryPoint: "src/index.ts" });
const browser = await openBrowser("chrome", { browserExecutable });
for (const slug of process.argv.slice(2)) {
  const data = JSON.parse(readFileSync(`public/${slug}/data.json`, "utf8"));
  const composition = await selectComposition({ serveUrl, id: "LongBook", inputProps: { slug }, puppeteerInstance: browser });
  const dir = `out/${slug}/frames`;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  for (const [i, s] of data.scenes.entries()) {
    await renderStill({
      serveUrl, composition, inputProps: { slug }, puppeteerInstance: browser, scale: 0.33,
      frame: Math.round((s.start + (s.end - s.start) * 0.88) * 30), output: `${dir}/${String(i).padStart(2, "0")}.png`,
    });
  }
  execFileSync("ffmpeg", ["-v", "error", "-y", "-pattern_type", "glob", "-i", `${dir}/*.png`,
    "-vf", "tile=4x10:padding=6:color=red", "-frames:v", "1", `${dir}/../sheet.png`]);
  console.log(`${slug}: ${data.scenes.length} stills`);
}
await browser.close({ silent: true });
process.exit(0);
