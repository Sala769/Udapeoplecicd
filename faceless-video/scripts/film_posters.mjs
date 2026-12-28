/* global process */
// Thumbnails only, for a quick look: node scripts/film_posters.mjs <slug> ...  ->  out/<slug>/thumbnail.jpg
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const browserExecutable = process.env.BROWSER_EXECUTABLE ?? null;
const serveUrl = await bundle({ entryPoint: "src/film.tsx" });
for (const slug of process.argv.slice(2)) {
  const inputProps = { slug };
  const composition = await selectComposition({ serveUrl, id: "Poster", inputProps, browserExecutable });
  await renderStill({ serveUrl, composition, inputProps, browserExecutable, scale: 0.6667, imageFormat: "jpeg", jpegQuality: 92, output: `out/${slug}/thumbnail.jpg` });
}
