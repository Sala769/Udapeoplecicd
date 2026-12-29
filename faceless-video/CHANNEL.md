# What we have agreed for the channel

Channel: **Exquisitenlightenment**. Series: **The Ten-Minute Money Shelf**.
Last updated 28 December 2026. When something here changes, change this file too.
How to run the tools is in [README.md](README.md).

## Decided by Ahmed

### One voice
- Every new video and short is told by Ezra in one voice: **the old lighthouse keeper**, option 5
  of the five Ahmed heard on 2026-12-28. It is low, weathered and calm, about 70 years old, and
  American. It replaced Voice D, "Gravel", which sounded too young for him.
- He tells the story with natural pauses, and with excitement or other feelings where the story
  calls for them. Never like a machine reading, but kept light, because the videos are not for
  children. The tools give him six feelings: calm, excited, tense, warm, wry and sad.
- It is Ezra's own voice.

### One character
- The channel revolves around **Ezra Wick**, the old storyteller with a lantern. He appears in
  the videos and the thumbnails.
- His colours stay the same in every video, and his life story has to match from video to video.
- He gets an introduction video that tells his background, built on the story of young Ezra
  losing everything on one boat.
  It is `content/books/meet-ezra.yaml`, about 2 minutes 40, and waits for Ahmed's review.

### How every long video runs
From *The Intelligent Investor* (29 December 2026, Ahmed: "I like your idea") the video starts with one
short promise of what the viewer will learn, before the trouble. It is a `promise` scene: different words
for each book, the same place and length in every video. The trouble is then cut to about 35 seconds, and
the reminder and the intro (`short: true`) are shorter too. The other films still have the old opening.

1. **Trouble:** a fictional story of how Ezra got into a problem that fits the book.
2. **Reminder:** one short, creatively animated like, share, subscribe and comment reminder,
   right after the opening and before the intro music. No long scene for it, and none mid-video.
3. **Intro:** the channel's opening with its own theme music: Ezra lights the lantern, the
   lighthouse wakes and the channel's name lights up. Every video has it. Ezra's introduction
   video starts with it instead, because Ahmed wants that one to begin with an intro.
4. **The book:** the summary.
5. **The way out:** how Ezra solves his problem with the book.
6. **Your turn:** how the viewer can use the advice.

### Graphics and sound
- Graphics should look creative, handmade and like they took time. Any graphics tools or plugins
  needed may be used.
- Graphics and animation should come close to those of the most popular channels.
- The graphics of Ezra's introduction video are "perfect" (Ahmed, 28 December 2026), so that film
  is the look to match.
- What happens on screen should be heard where possible: thunder sounds like thunder.

### Shorts
- Vertical, about a minute, in the style of the *Richest Man in Babylon* short.

### Where the code lives
- Everything stays on the channel branch, `claude/modest-ramanujan-t8ytwy`, and is not merged
  into `master`, which holds an unrelated app.

### Books
| | Long videos |
|---|---|
| 1 to 6 | The Psychology of Money, The Intelligent Investor, The Little Book of Common Sense Investing, The Simple Path to Wealth, A Random Walk Down Wall Street, The Richest Man in Babylon |
| 7 to 11 | Rich Dad Poor Dad, The Total Money Makeover, One Up On Wall Street, The Millionaire Next Door, Die With Zero |

All eleven were first made before the voice and Ezra were chosen. Ahmed decided on 28 December 2026
that all of them are made again with Ezra ("we are redoing everything"), starting with *The
Psychology of Money*, then the other older ones in the order above, then 7 to 11.

## Working details we set to follow those decisions

These are our choices, not Ahmed's words. He can change any of them.

### Ezra's fixed colours
Defined as `EZ` in `src/cinema/cast.tsx`. Tint the scene, never the character.

| Part | Colour |
|---|---|
| Skin | `#C98B62` |
| Eyes | `#4F8FA8` |
| Coat and vest | `#27385F` |
| Scarf | `#D2402F` |
| Lantern brass | `#E9B44C` |
| Shirt | `#F3E3C2` |
| Hair, young / old | `#2A2230` / `#EFECE6` |

The red scarf and blue eyes appear at every age. Otto, the owl from the logo, can appear as his
companion: body `#7C52D9`, glasses `#EC3F5C`, belly `#F6DDB0`, bag `#15858A`.

### Ezra's timeline
The stories take place in Lantern Bay, a harbour town with no dates and no phones.

| Age | What happens |
|---|---|
| About 10 | A boy with a scarf too big for him. His grandmother Nell lights the harbour lamps. |
| 28 | A trader after ten lucky trips. He puts everything on one boat and loses it in a storm. He keeps only the scarf and Nell's broken lantern. |
| 28, days later | The lighthouse keeper gives him bread and a book. The lantern lights again. |
| About 30 to 40 | Young Ezra, with a dark beard, makes one new mistake per book. Borrowing to start again, at about 30, is *The Total Money Makeover*: he owes the baker 6 coins, the blacksmith 24 and the innkeeper 90, fills a jar with ten coins, pays old Tam to mend his roof and sells his sled to the Duke before he pays them back. |
| A few years after the debts | He spends everything on a golden carriage to look rich, and the bay freezes. Marta, who sweeps the quay, buys it and teaches him to live by "enough". Four winters later the bay freezes again and he is ready: *The Psychology of Money*. |
| 30 to 40, order open | He owns a share of the harbour ferry with a partner who shouts a new price every morning, and trades on his moods: *The Intelligent Investor*. |
| 30 to 40, order open | For eight years he pays Silas Finch, in the green coat, to pick the best fishing boat. The baker owns a piece of every boat: *Common Sense Investing*. |
| 30 to 40, order open | He keeps the Duke's books, with a fine house and eleven hats, and must run when the bell rings. Old Tam, who mends nets, is free. He fills a jar until he can say no: *The Simple Path to Wealth*. |
| 30 to 40, order open | He bets a summer's wages on where Bernard the goat will sleep: *A Random Walk Down Wall Street*. |
| 30 to 40, order open | He paints boats for ten coins a week and pays everybody but himself. Tobias the thief finds nothing to steal and leaves him a coin. He starts a pot named "Ezra": *The Richest Man in Babylon*. |
| 30 to 40, order open | Silas Finch gives him Fortuna, an elephant worth a thousand coins, and leaves town. She eats more than he earns, until he puts her to work: *Rich Dad Poor Dad*. |
| 30 to 40, order open | Silas Finch whispers a tip, and he pays forty coins for a piece of The Invisible Fish Company. The best business in the bay is Pearl's dumpling stall, with a line of people he never noticed: *One Up On Wall Street*. |
| 30 to 40, order open | He looks for the richest man in the bay and polishes Count Valdemar's boots for a year, until the wind blows the Count's painted palace over. The rich one is Agnes next door, who mends shoes and borrows sugar. She leaves the gold for the harbour lamps every winter, and nobody knows: *The Millionaire Next Door*. |
| 30 to 40, seven summers | His friend Benno, a fiddler, asks him every summer to ride the mountain train. He says "next summer" and fills a chest named "Someday", until Benno's knees are too old for the climb. He spends the chest to have Benno carried up in a chair, with the whole bay: *Die With Zero*. |
| About 70 | Old Ezra keeps the lighthouse and its books, with Otto. He tells every story in the first person. |

The lantern is dark while he is wrong and lights when the lesson lands.

### Look
- Models: Kurzgesagt, MSA and TED-Ed. We learn from their methods and never copy their
  characters or art.
- Paper-cut shapes with one clear light source per scene; night blue and warm lantern gold.
- Layers with depth, a camera that keeps moving, and something new every 2 to 4 seconds, on the
  spoken word.

### Sound
- Visible events get their own sound, and each scene gets a background such as sea, wind or rain.
- Background sounds and thunder sink while Ezra speaks, so every word stays clear.
- Sounds and music are made by `scripts/music.py`, so there is nothing to license.

### Script length
- Ezra speaks about 130 words a minute when his lines are directed with feelings and pauses:
  about 1,300 words for ten minutes, and 125 to 150 words for a short. Undirected text runs
  faster, about 175 words a minute.

### Before a video is posted
- Listen to all of it. The tools check frames and sound levels, not how the voice sounds.
- Check facts and quotes against the book.
- Say that the voice is machine generated. The upload text
  for long videos says so. The text for shorts does not yet, so add it by hand.
- Use original wording, no book covers or author photos, and no copyrighted music.

## Still open
- The posting dates. The ones discussed so far are suggestions.
