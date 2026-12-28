# Faceless book explainers

What the channel is and the rules every video follows: [CHANNEL.md](CHANNEL.md).

Animated book summaries with word-by-word captions, in three formats:

- **Long (1920x1080, about 10 minutes)**, one file per book in `content/books/`.
- **Drawn film (1920x1080, about 8 minutes)**: a long video where every scene is its own illustration (`format: cinema`).
- **Short (1080x1920, about 60 s)**, from `content/script.json`.

## Long videos

```bash
scripts/setup_voice.sh                   # once: offline voice
scripts/make_books.sh                    # all books
scripts/make_books.sh random-walk        # one book
node scripts/stills.mjs random-walk      # one still per scene -> out/random-walk/sheet.png
```

Each book gets `out/<slug>/` with the video, `thumbnail.jpg`, `captions.srt`,
`upload.txt` (title, description, YouTube chapters, hashtags) and `script.md`.
Only scenes whose narration changed are re-voiced.

**Ezra narrates every video**, in the voice of an old lighthouse keeper (`scripts/narrator.py`).
Six recordings of him in `content/voice/` carry his feelings: `calm`, `excited`, `tense`, `warm`,
`wry` and `sad`. `narrator.speak_lines([(line, feeling), ...])` reads each line in that manner;
a plain `say` is read calmly. A drifting or unclear take is recorded again, and any line left
without a clean take is printed as a warning, so listen to it. Voicing takes about three times
as long as the finished speech on 4 cores, and needs 16 GB of memory. Books 1 to 11 were first
published with other voices. To use a book file's own `voice` and `speed` (Kokoro) instead,
set `TTS_ENGINE=kokoro`.

**New book:** copy a file in `content/books/` and edit it. Top level: `theme`
(`night`, `ledger`, `grid`, `trail`, `blueprint`, `desert`), `book`, `author`,
`upload`, `scenes`. Each scene has `say`
(narration), `type`, `title`, and the fields that type draws; add `chapter` to
start a YouTube chapter (the first scene needs one, and YouTube wants at least
10 s per chapter). On-screen items appear in step with the sentences, or at a
word you name with `at:`. Write "dollars" rather than "$".

Scene types: `cover chapter story list bars growth donut compare flow timeline
quote stat grid action` plus the illustrations `iceberg mrmarket bridge leak
haystack trek walk bubble tablet` and `remind` (see below). The existing books show each one's fields.
Themes live in `src/long/themes.ts`, drawings in `src/long/art.tsx`.

**Like, share, subscribe, comment:** a `remind` scene directly after the cover plays before the
series card. Each theme draws it differently (wax seals, rising bars, flags on a ridge,
darts, clay tablets). Each item has `do` (`like`, `share`, `subscribe` or `comment`) and
`at`, the word that sets it off.

**Music and series card:** `scripts/music.py` synthesises a calm track per theme and
the chime on the series card shown after the first scene. To use your own track, save it
as `public/<slug>/custom-music.mp3` (check you have the right to use it). `shelf:` in a
book file is its place on the card; the titles on the spines are the `SHELF` list in
`src/long/scenes/basic.tsx`, so add a new book there too.

Before publishing: listen to the whole video, check facts and figures against
the book, and follow your platform's rules on disclosing synthetic voices and
on repetitive or mass-produced content.

## Drawn films

Books 7 to 11 are paper-cut films: jointed characters, a moving camera over layered
scenery, and drawings and sound effects that land on the spoken word.

```bash
scripts/setup_voice.sh                           # once: offline voice
scripts/make_films.sh rich-dad-poor-dad          # voice, render, thumbnail -> out/<slug>/
node scripts/film_stills.mjs rich-dad-poor-dad   # two stills per scene -> out/<slug>/sheet*.jpg
node scripts/film_stills.mjs rich-dad-poor-dad pipes cta   # only those scenes
node scripts/film_posters.mjs rich-dad-poor-dad  # thumbnail only
```

A full render takes roughly 20 minutes on 4 cores. If Remotion cannot download its
browser, set `BROWSER_EXECUTABLE` to a Chrome headless shell.

**Book file:** each scene has an `id`, `say`, an optional `chapter`, and `cues`: words
from the narration, in order, each with an optional sound (`"boat:splash"`; sounds are in
`effect()` in `scripts/music.py`). `python scripts/check_cues.py <slug>` checks that every
cue is really spoken.

A scene can also have `lead` (seconds of picture and sound before the first word) and `open`
(the sound it starts with). Long sounds and beds sink while someone speaks.

`bed: [sea, wind]` plays background sounds through a scene (`BEDS` in `scripts/music.py`), `hold`
is how many seconds the picture stays after the last word, and `"word:thunder+wave"` plays two
sounds at once.

**The channel's opening:** `opening: {at: reminder, line: "Rich Dad Poor Dad"}` in a book file plays
the 7.6 second opening (`src/cinema/opening.tsx`: Ezra lights the lantern, the lighthouse wakes, the
channel's name lights up) after the reminder, in place of the series card. `at: start` plays it before
the hook. `line` is the text under the name and defaults to "with Ezra Wick". Its music is
`signature()` in `scripts/music.py` (played with the sound effects), timed to the picture and the same in every video.

**Directing the voice:** `say` can be a list of lines, each with a `feel` (calm, excited, tense,
warm, wry or sad) and a `pause` in seconds after it, as in `meet-ezra.yaml`:
`- {line: "And then, the sky cracked.", feel: tense, pause: 1.2}`. The recordings are kept in `content/recordings/<slug>`, so a rebuild sounds the
same; only changed lines are read again. To get another reading of a line, delete its two files.

**Ezra's world:** `meet-ezra` is his introduction (`kind: intro` in the book file: no book, its own
upload text and title card). Lantern Bay, its lighthouse, boats and sea are in
`src/cinema/harbor.tsx`, and light, rain and clouds in `src/cinema/light.tsx`; reuse them so the
place stays the same. `wipe: "dive"` in `looks.ts` makes scenes join by flying through.
For exact moments, add frames within a scene: `node scripts/film_stills.mjs meet-ezra storm@200,300`.

**Tall films:** `shape: tall` in the book file makes a 1080x1920 short in the same drawn style, with no
series card or thumbnail. The camera then sees x 420 to 1500 and y -420 to 1500, and captions sit at
about y 950, clear of the buttons Shorts puts over the picture. `ezra-invite` is the example: Ezra
invites people to the channel. Render it with `scripts/make_films.sh ezra-invite`. `psychology-short`
is a short made from a book film: a headline that is whole on the first frame, three wrong steps, the
lesson, and a last line that leads back to the first.

`total-money-makeover-sample` is a three-minute style sample with Ezra; the villagers he owes
are in `src/cinema/villagers.tsx`.

**Drawings:** `src/cinema/films/<book>.tsx` has one component per scene `id`, plus `thumb`.
It receives `c` (the frame of each cue) and `dur`. Register new films in
`src/cinema/films/index.ts`. Shared parts are `lib.tsx` (camera, layers, labels),
`people.tsx`, `props.tsx`, and `looks.ts` (fonts and colours per world). Fonts are local
files in `public/fonts`, all under the SIL Open Font License.

The second scene, `cta`, is a short like, comment, share and subscribe reminder in the
book's own world. It plays right after the opening, before the series card and its chime.

**Main character options:** `src/cinema/cast.tsx` holds the candidates (Ezra, Otto, Rufus,
Penny) as posable figures: `<Star who="ezra" feel="wow" pose={{ l: [120, 30] }} />`. Their
design sheets, thumbnails and story clips are in `src/cinema/pitch.tsx`:

```bash
node scripts/cast_pitch.mjs             # stills -> out/cast/
node scripts/cast_pitch.mjs ezra clips  # one character, with the clip
```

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

- `github.com` and `huggingface.co` (voice models, about 5 GB, `scripts/setup_voice.sh`)
- `fonts.gstatic.com` (Inter font)
- `remotion.media` (Remotion's browser, first render only)

## script.json

| Field | Meaning |
|---|---|
| `slug` | output file name |
| `book`, `author` | used in the credits |
| `voice`, `rate` | edge-tts only: any of its voices; speed such as `+7%` |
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
- **Other voices:** the narrator is used unless you set `TTS_ENGINE` to `kokoro`
  (`kokoroVoice` in script.json), `edge-tts` or `elevenlabs`.
- **ElevenLabs:** set `TTS_ENGINE=elevenlabs` and `ELEVENLABS_API_KEY` (and optionally `ELEVENLABS_VOICE_ID`).
  This path has not been run yet.
- **Preview without a voice:** `scripts/render.sh --draft` writes a silent
  `out/<slug>-draft.mp4` with estimated timings. It overwrites the captions and
  `words.json`, so run the normal command before publishing.
- **Studio:** `npm run dev`, after one run of the voice step.
- **Own browser:** set `BROWSER_EXECUTABLE` to a Chrome headless shell.

## Licences

Remotion is free for individuals and companies of up to 3 people; larger ones
need a paid licence: https://www.remotion.dev/docs/license
Ezra's voice is made with Qwen3-TTS (Apache 2.0). It was designed from a text description and
is not a copy of a real person. Follow YouTube's rules on saying that a voice is synthetic.
edge-tts uses Microsoft's online voice service without an official API
agreement. Check the terms before commercial use.
