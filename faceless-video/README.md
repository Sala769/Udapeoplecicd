# Faceless book explainers

Animated book summaries with word-by-word captions, in two formats:

- **Long (1920x1080, about 10 minutes)**, one file per book in `content/books/`.
- **Short (1080x1920, about 60 s)**, from `content/script.json`.

## Long videos

```bash
scripts/setup_kokoro.sh                  # once: offline voice
scripts/make_books.sh                    # all books
scripts/make_books.sh random-walk        # one book
node scripts/stills.mjs random-walk      # one still per scene -> out/random-walk/sheet.png
```

Each book gets `out/<slug>/` with the video, `thumbnail.jpg`, `captions.srt`,
`upload.txt` (title, description, YouTube chapters, hashtags) and `script.md`.
Only scenes whose narration changed are re-voiced.

**New book:** copy a file in `content/books/` and edit it. Top level: `theme`
(`night`, `ledger`, `grid`, `trail`, `blueprint`, `desert`), `book`, `author`,
`voice` (a Kokoro voice), `speed`, `upload`, `scenes`. Each scene has `say`
(narration), `type`, `title`, and the fields that type draws; add `chapter` to
start a YouTube chapter (the first scene needs one, and YouTube wants at least
10 s per chapter). On-screen items appear in step with the sentences, or at a
word you name with `at:`. Write "dollars" rather than "$".

Scene types: `cover chapter story list bars growth donut compare flow timeline
quote stat grid action` plus the illustrations `iceberg mrmarket bridge leak
haystack trek walk bubble tablet`. The existing books show each one's fields.
Themes live in `src/long/themes.ts`, drawings in `src/long/art.tsx`.

**Music and series card:** `scripts/music.py` synthesises a calm track per theme and
the chime on the series card shown after the first scene. To use your own track, save it
as `public/<slug>/custom-music.mp3` (check you have the right to use it). `shelf:` in a
book file is its place on the card; the titles on the spines are the `SHELF` list in
`src/long/scenes/basic.tsx`, so add a new book there too.

Before publishing: listen to the whole video, check facts and figures against
the book, and follow your platform's rules on disclosing synthetic voices and
on repetitive or mass-produced content.

---

# Short videos

## Make the next video

1. Edit `content/script.json`.
2. Run:

```bash
scripts/render.sh
```

That makes the voice, renders `out/<slug>.mp4`, and writes `out/captions.srt`,
`out/upload.txt` and `content/script.md`. Then check the frames:

```bash
scripts/qa.sh out/<slug>.mp4      # one frame every 5 s in out/frames/
```

The first run installs the npm and Python packages.

### More shorts

Shorts for other books live in `content/shorts/<slug>.json`, in the same format.
Add each new file to `SHORTS` in `src/script.ts`, then run
`scripts/render.sh <slug>`. The video, captions, upload text and script go to
`out/shorts/<slug>/`. Without a slug the commands above work on `content/script.json`.

## Needs

Node 22 (or 20.19+), ffmpeg, Python 3.10+ and internet access to:

- `speech.platform.bing.com` (edge-tts voice)
- `fonts.gstatic.com` (Inter font)
- `remotion.media` (Remotion's browser, first render only)

## script.json

| Field | Meaning |
|---|---|
| `slug` | output file name |
| `book`, `author` | used in the credits |
| `voice`, `rate` | any edge-tts voice; speed such as `+7%` |
| `accent` | the one accent colour |
| `upload` | title (under 60 characters), description, hashtags |
| `scenes[]` | one per part of the video, see below |

Each scene has `id`, `narration`, `headline`, `visual` (a description, for you),
`targetDuration` (a planning note; real length follows the voice), an optional
`kicker` such as `LESSON 1`, plus:

- `beats`: the visual changes. Each has a `cue` (a word from the narration, in
  order) and the `headline` to show from that word on. Keep them 2-3 s apart;
  the voice step warns you if one holds too long. Add `"extra": true` to a beat
  that should only change the headline, not step the animation.
- `visualType` and `props`: which animation to use and its labels.

| `visualType` | Picture | `props` | Beats |
|---|---|---|---|
| `stat` | counting ring and lifetime bar | `value`, `suffix`, `label`, `startLabel`, `markLabel`, `markAt` (0-1) | 2 |
| `curve` | compounding curve | `xStart`, `xEnd`, `startTag`, `flatTag`, `boomTag` | 5 |
| `iceberg` | seen and unseen | `topLabel`, `bottomLabel`, `items` (3) | 4 |
| `buffer` | shocks and a cushion | `shocks` (3), `cushionLabel`, `planLabel` | 4 |
| `goalpost` | moving target | `amounts` (3), `youLabel`, `safeLabel` | 4 |
| `hours` | clock and day planner | `locked`, `free`, `slots` (4) | 4 |
| `coins` | ten coins sorted into groups | `groups` (2-3 of `n`, `label`; the last is the one you keep) | 2, or 1 + groups |
| `queue` | who gets paid first | `others` (3), `you`, `paid`, `empty`, `first` | 4 |
| `gap` | spending catching up with income | `income`, `spending`, `gap` | 4 |
| `gem` | a jewel that turns out to be glass | `savings`, `promise`, `fake`, `ask` | 4 |
| `dots` | a crowd of 60 dots, some lit | `stages` (each `lit`, `label`; optional `pick` lights different dots) | 1 per stage |
| `versus` | two amounts side by side | `left`, `right` (each `value`, `text`, `label`), `highlight` (0 or 1), `point` | 4 |
| `walk` | coin flips that look like a price chart | `reveal` | 4 |
| `bubble` | a tulip craze that pops | `before`, `after`, `when` | 4 |
| `offset` | a sun and an umbrella business that balance | `first`, `second`, `both` | 4 |
| `checks` | a list that gets ticked | `items` (3) | 4 |
| `cards` | two roles compared | `left`, `right` (each `title`, `lines`), `rule` | 4 |
| `mood` | Mr. Market's mood and price | `prices` (4), `note` | 4 |
| `mix` | a stocks and bonds bar with limits | `top`, `bottom`, `max`, `min` | 5 |
| `cycle` | buying high, selling low, a calm line | `top`, `bottom`, `you` | 4 |
| `cta` | balance scale and follow button | `light`, `heavy`, `button`, `line` | 3 |

Use the beat count shown (not counting `extra` beats). Keep labels about as short as the current ones. To add
a new picture, add a component in `src/visuals/` and register it in
`src/visuals/index.tsx`. The top icon on the iceberg is a car.

## Options

- **Music:** put a track you have the rights to at `public/music.mp3`. It plays
  about 20 dB down.
- **Offline voice:** if edge-tts cannot connect, run `scripts/setup_kokoro.sh`
  once, then `TTS_ENGINE=kokoro scripts/render.sh`. It uses the open-source
  Kokoro voice (`kokoroVoice` in script.json); the model reports its own word
  timings.
  The first video in this repo was made this way.
- **ElevenLabs:** set `ELEVENLABS_API_KEY` (and optionally `ELEVENLABS_VOICE_ID`).
  This path has not been run yet.
- **Preview without a voice:** `scripts/render.sh --draft` writes a silent
  `out/<slug>-draft.mp4` with estimated timings. It overwrites the captions and
  `words.json`, so run the normal command before publishing.
- **Studio:** `npm run dev`, after one run of the voice step.
- **Own browser:** set `BROWSER_EXECUTABLE` to a Chrome headless shell.

## Licences

Remotion is free for individuals and companies of up to 3 people; larger ones
need a paid licence: https://www.remotion.dev/docs/license
edge-tts uses Microsoft's online voice service without an official API
agreement. Check the terms before commercial use.
