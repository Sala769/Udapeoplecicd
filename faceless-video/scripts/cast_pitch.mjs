/* global process, console */
// Character pitch: a line-up, plus a design sheet, thumbnail, two story stills and a nine second clip each -> out/cast/
//   node scripts/cast_pitch.mjs            # stills only
//   node scripts/cast_pitch.mjs clips      # stills and clips
//   node scripts/cast_pitch.mjs otto penny # only these
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";

const args = process.argv.slice(2);
const picked = args.filter((a) => a !== "clips");
const browserExecutable = process.env.BROWSER_EXECUTABLE ?? null;
const serveUrl = await bundle({ entryPoint: "src/cast.tsx" });
const puppeteerInstance = await openBrowser("chrome", { browserExecutable });
for (const who of picked.length ? picked : ["ezra", "otto", "rufus", "penny"]) {
  const inputProps = { who };
  const get = (id) => selectComposition({ serveUrl, id, inputProps, puppeteerInstance });
  const clip = await get("Clip");
  for (const [name, composition, frame] of [["sheet", await get("Sheet"), 0], ["thumbnail", await get("Thumb"), 0], ["problem", clip, 98], ["solution", clip, 250]])
    await renderStill({ serveUrl, composition, inputProps, puppeteerInstance, frame, imageFormat: "jpeg", jpegQuality: 90, output: `out/cast/${who}-${name}.jpg` });
  if (args.includes("clips"))
    await renderMedia({ serveUrl, composition: clip, inputProps, puppeteerInstance, codec: "h264", crf: 21, scale: 2 / 3, muted: true, outputLocation: `out/cast/${who}-clip.mp4` });
  console.log(who, "done");
}
await renderStill({ serveUrl, composition: await selectComposition({ serveUrl, id: "Lineup", puppeteerInstance }), puppeteerInstance, imageFormat: "jpeg", jpegQuality: 90, output: "out/cast/lineup.jpg" });
await puppeteerInstance.close({ silent: true });
