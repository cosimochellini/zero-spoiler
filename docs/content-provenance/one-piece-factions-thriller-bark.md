# The Thriller Bark saga's factions (#2013)

The three records in
`src/data/series/one-piece/records/thriller-bark.factions.ts`, and the saga's 20
characters read against every faction filed, with Laboon, of the Alabasta saga.
It follows [the first inventory](one-piece-factions.md), whose rules hold here.
Read through the English and Italian One Piece MediaWiki APIs at the revisions
linked below, on 2026-12-25. No manga page, anime frame, subtitle or transcript
was viewed. A synopsis seldom gives the exact words.

## Decisions (orchestrator, 2026-12-25)

- A zombie is tagged where its shadow leaves it. The zombies are `deceased` from
  their records' opening or soon after, and the dead are former members: a tag
  at 349 / 455 would list them as former while they still serve.
- Laboon is one of the Rumbar Pirates from 379 / 487 to 381 / 489.
- Gecko Moria stays in his crew at 490 / 581.
- The Victims' Association is filed, with Lola in it, and nobody leaves it.
- Yorki's record opens at chapter 487, not 489.
- Italian names follow #452: "Pirati Rumbar"
  ([it-wiki](https://onepiece.fandom.com/it/index.php?oldid=303745)), "Pirati
  Rolling" ([it-wiki](https://onepiece.fandom.com/it/index.php?oldid=343479)),
  "Associazione vittime del furto d’ombra"
  ([it-wiki](https://onepiece.fandom.com/it/index.php?oldid=338831)). The issue
  asks that the stories printing an old name change too, so all four do.
- Between two gates in doubt, the later one.

The dub evidence for the Italian names is in
[the Dressrosa inventory](one-piece-factions-dressrosa.md#dub-evidence-for-the-italian-names).

## Gates

| Faction                            | Episode | Chapter | Scene                                                               | Pages read                                                                                                                                                                                                                                                                         |
| ---------------------------------- | ------: | ------: | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rolling Pirates                    |     370 |     476 | The Risky Brothers say whose crew they are. Held to their own gate. | [Chapter 475](https://onepiece.fandom.com/index.php?oldid=2131719), [Chapter 476](https://onepiece.fandom.com/index.php?oldid=2131720), [Episode 370](https://onepiece.fandom.com/index.php?oldid=2104051), [Rolling Pirates](https://onepiece.fandom.com/index.php?oldid=2135618) |
| Thriller Bark Victims’ Association |     375 |     483 | Lola recognises its chairman, Spoil. His own gate.                  | [Chapter 483](https://onepiece.fandom.com/index.php?oldid=2136355), [Episode 375](https://onepiece.fandom.com/index.php?oldid=2118782), [Thriller Bark Victim’s Association](https://onepiece.fandom.com/index.php?oldid=2129870)                                                  |
| Rumbar Pirates                     |     379 |     487 | Brook remembers his crew of fifty years ago.                        | [Chapter 486](https://onepiece.fandom.com/index.php?oldid=2136402), [Chapter 487](https://onepiece.fandom.com/index.php?oldid=2131730), [Episode 379](https://onepiece.fandom.com/index.php?oldid=1963192), [Rumbar Pirates](https://onepiece.fandom.com/index.php?oldid=2122201)  |

- **Rolling Pirates.** Chapter 475 ends with the name; in
  [Episode 369](https://onepiece.fandom.com/index.php?oldid=2056643) they are
  only strangers.
- **Victims' Association.** The synopsis of episode 375 has the name. That of
  chapter 483 tells the scene without it, the Italian one prints it
  ([Capitolo 483](https://onepiece.fandom.com/it/index.php?oldid=327629)), and
  chapter 486 prints it. The Italian synopses use it at 370 / 476 too: the later
  point is kept, where the archive already had it (#2279).
- **Rumbar Pirates.** Chapter 486 names them on its last pages; nothing shows
  that episode 378 does. The synopsis of
  [Episode 63](https://onepiece.fandom.com/index.php?oldid=2120367) names them
  when Crocus speaks of the whale's pirates; chapters 103 and 104, the same
  scene, only in a list of characters. Episode 379 has no long synopsis in
  English; the Italian one has the name
  ([Episodio 379](https://onepiece.fandom.com/it/index.php?oldid=251171)).
- **Thriller Bark Pirates**, filed before at 349 / 455: gate, name, summary and
  drawing are unchanged.

## Members

Pinned in `src/test/thrillerBarkFactions.ts`, with the columns of the first
inventory. The factions filed before list only whom this issue adds.

### Rolling Pirates

| Member         | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------------- | -------------: | --------------: | -------------: | --------------: |
| Lola           |            370 |               — |            476 |               — |
| Risky Brothers |            370 |               — |            476 |               — |

### Thriller Bark Victims’ Association

| Member         | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------------- | -------------: | --------------: | -------------: | --------------: |
| Lola           |            375 |               — |            483 |               — |
| Risky Brothers |            375 |               — |            483 |               — |
| Spoil          |            375 |               — |            483 |               — |

### Rumbar Pirates

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Brook  |            379 |             381 |            487 |             489 |
| Laboon |            379 |             381 |            487 |             489 |
| Yorki  |            380 |             381 |            487 |             489 |

### Thriller Bark Pirates

| Member             | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------------ | -------------: | --------------: | -------------: | --------------: |
| Hogback            |            349 |               — |            455 |               — |
| Tararan            |            349 |             349 |            456 |             456 |
| Kumashi            |            360 |             360 |            465 |             465 |
| Ryuma              |            362 |             362 |            467 |             467 |
| Victoria Cindry    |            373 |             373 |            481 |             481 |
| Oars               |            373 |             373 |            481 |             481 |
| Hildon             |            373 |             373 |            481 |             481 |
| Cerberus           |            373 |             373 |            481 |             481 |
| Buhichuck          |            373 |             373 |            481 |             481 |
| John               |            373 |             373 |            481 |             481 |
| Jigoro             |            373 |             373 |            481 |             481 |
| Gyoro, Nin and Bao |            373 |             373 |            486 |             486 |

A member filed before whose step changes: Gecko Moria no longer leaves the
Thriller Bark Pirates at 490 / 581.

- **Gecko Moria** loses his seat among the Warlords at 490 / 581
  ([Chapter 581](https://onepiece.fandom.com/index.php?oldid=2103970),
  [Episode 490](https://onepiece.fandom.com/index.php?oldid=2109601)). No page
  tells the end of his crew:
  [Thriller Bark Pirates](https://onepiece.fandom.com/index.php?oldid=2097466)
  cites its name to chapter 925, where he and Perona are introduced. He is
  `presumed-dead` from 509 / 592, which moves nobody.
- **Hogback** is one of Moria's officers at 349 / 455, as Perona and Absalom are
  ([Chapter 455](https://onepiece.fandom.com/index.php?oldid=2131698),
  [Episode 349](https://onepiece.fandom.com/index.php?oldid=1958660)).
- **The zombies.** Tararan's shadow leaves him at 349 / 455, a chapter before
  his record. Kumashi is fed salt at 360 / 465
  ([Episode 360](https://onepiece.fandom.com/index.php?oldid=2006161),
  [Chapter 465](https://onepiece.fandom.com/index.php?oldid=2131709)); Ryuma
  loses to Zoro at 362 / 467
  ([Episode 362](https://onepiece.fandom.com/index.php?oldid=2016289),
  [Chapter 467](https://onepiece.fandom.com/index.php?oldid=2131711)). Moria
  takes back every other shadow at 373 / 481
  ([Episode 373](https://onepiece.fandom.com/index.php?oldid=2073225),
  [Chapter 481](https://onepiece.fandom.com/index.php?oldid=2131725)). The
  record of Gyoro, Nin and Bao opens at chapter 486, so they are former there.
- **Brook** joins the Straw Hats at 381 / 489
  ([Episode 381](https://onepiece.fandom.com/index.php?oldid=2126345),
  [Chapter 489](https://onepiece.fandom.com/index.php?oldid=2136429)).
- **Yorki** says his name in chapter 487, page 9
  ([Yorki](https://onepiece.fandom.com/index.php?oldid=2116985)); his illness
  and the parting are in that chapter and in
  [Episode 380](https://onepiece.fandom.com/index.php?oldid=2008976). He leaves
  where the crew is buried and Brook says that he became its captain, 381 / 489.
  The wiki only assumes that he died, so his status stays `unknown`.
- **Laboon** is told that he and the crew are crew mates in chapter 487, and
  [Laboon](https://onepiece.fandom.com/index.php?oldid=2135194) lists him as a
  former member. He leaves where the crew is buried.
- **The association** went on after the shadows came back, says its English
  page; the Italian one calls it dissolved. Neither gives a scene.
- **Lola** is Big Mom's daughter from 797 / 835
  ([Charlotte Lola](https://onepiece.fandom.com/index.php?oldid=2142439)) and
  stays with her crew.

### Under fog in one faction alone

No character of the saga opens in two factions at once, except Gecko Moria,
already in the first inventory. Yorki is covered on the Rumbar Pirates' page at
episode 379, Tararan on the Thriller Bark Pirates' at chapter 455, and Gyoro,
Nin and Bao there from chapter 455 to 485.

## Left out

- **Rocks Pirates, for John.** Told in
  [Chapter 957](https://onepiece.fandom.com/index.php?oldid=2075183), with no
  record yet: #2017. So is Ryuma's **Shimotsuki Family**
  ([Shimotsuki Family](https://onepiece.fandom.com/index.php?oldid=2133047)).
- **Charlotte Family, for Lola**: #2420.
- **Units of the crew**: the Mysterious Four, the General, Soldier, Surprise and
  Wild Zombies, the Spider Mice.
- **Crocus** lived with the Rumbar Pirates for three months; no page makes him
  one of them.
- **The zombie bride.** Lola's record has no affiliation before 370 / 476: until
  then it tells of the zombie that carries her shadow.
- **Fire Tank Pirates, for Lola**: from a card game alone. The cover of
  [Chapter 993](https://onepiece.fandom.com/index.php?oldid=2113463) shows her
  wedding, her own crew beside theirs.
- **Perona on Kuraigana** and **Brook's battle convoy**: no named group.

### Settled before the pages open (#2008)

- **Gecko Pirates**, left out: Moria's lost crew has no record and nobody else
  filed. Already over when it is told, at 971 / 969
  ([Gecko Pirates](https://onepiece.fandom.com/index.php?oldid=2132991)).
- **Lola** in the Big Mom Pirates, left out: her page has the Charlotte family
  and not the crew
  ([Charlotte Lola](https://onepiece.fandom.com/index.php?oldid=2142439)).

## Texts changed

- Moria: "Thriller Bark Pirates, captain; former Warlord" at 490 / 581. It said
  "Former Warlord" alone.
- Yorki: "Former captain of the Rumbar Pirates" at 381 / 489, in role and
  affiliation. He was captain for good.
- Laboon: "Waits at Twin Cape for his crew of fifty years ago, the Rumbar
  Pirates" at 379 / 487, "None: at Twin Cape; once with the Rumbar Pirates" at
  381 / 489.
- Lola: the association beside her crew from 375 / 483, and still at 797 / 835.
- The zombies: a line that tells the service as past, from the points above.
  Tararan's one line says it from his record on. Their roles are unchanged, as
  every dead member's is.
- "Pirati Rumbar" and "Pirati Rolling" in Italian, on Brook, Yorki, Lola and the
  Risky Brothers, and in one story each of Brook (two), the Risky Brothers and
  Franky. English is unchanged.
- "Lovon" in Italian on four relationship cards that said "Lovoon".

For chapter readers, these open earlier:

| Entry                                    | Old | New | Told in                                                                             |
| ---------------------------------------- | --: | --: | ----------------------------------------------------------------------------------- |
| Yorki, his record, facts and cards       | 489 | 487 | chapter 487                                                                         |
| Brook's card on Yorki                    | 489 | 487 | chapter 487                                                                         |
| Brook's story of the farewell            | 489 | 487 | chapter 487                                                                         |
| Jigoro as Hogback's bodyguard            | 486 | 461 | chapter 461, page 6 ([Jigoro](https://onepiece.fandom.com/index.php?oldid=2106392)) |
| Zoro’s and Kuma’s stories of episode 377 | 489 | 485 | chapter 485                                                                         |

Chapters 487 and 488 now reach episode 380 in the chapter table (they reached
375), and an unpinned entry of episodes 376 to 380 would open at chapter 487,
not 489. None is left. Nothing moves for episode readers.

Reworded on the pages of their scene, after an independent check:

- Yorki's log: a crew that sang at every chance and wanted to make crying
  children smile (chapter 487, episode 380).
- Brook's story of the farewell and his card on Yorki: Yorki asks for the song.
  No page has Brook playing it, or Yorki laughing, as they part.
- Zoro's and Kuma's stories of episode 377: Zoro's cut wounds Kuma's shoulder
  ([Chapter 485](https://onepiece.fandom.com/index.php?oldid=2136401),
  [Episode 377](https://onepiece.fandom.com/index.php?oldid=2092572)). They said
  that he could not touch him.
- Franky's story of the grave, in English: "the crew of fifty years ago".

## Drawings

In `src/data/series/one-piece/art/thriller-bark.factions.ts`, from the wiki's
text alone. "Seen" is episode / chapter.

Compared with the wiki's picture by the orchestrator on 2026-12-26, for every
drawing the wiki has a picture of: they hold, but for the Rumbar Pirates' flag.
Redrawn from the orchestrator's description, in the site's own strokes; no
picture was copied. The orchestrator looked at the new drawing beside the
picture the same day: it matches.

| Faction                            | Object                                                     |      Seen | Wiki file or section                       |
| ---------------------------------- | ---------------------------------------------------------- | --------: | ------------------------------------------ |
| Rolling Pirates                    | A loose shadow, with nobody to cast it                     | 370 / 476 | Episode 370 and Chapter 476, text          |
| Thriller Bark Victims’ Association | The giant scissors that cut their shadows                  | 349 / 455 | Episode 349 and Gecko Moria, text          |
| Rumbar Pirates                     | The flag’s emblem: a horned human skull over crossed bones | 379 / 487 | Rumbar Pirates, Jolly Roger; it-wiki, text |

- The Rolling Pirates have no flag on the wiki, nor has it a picture of a loose
  shadow: its look is ours. Their drawing is a B: at tile size it reads as a
  shadow, not at once as this crew.
- The association's text gives nothing its members share but the theft. The
  scissors are a B: clear, but few would know whose victims without the name.
  Spoil's lantern is his own drawing.
- The Rumbar Pirates' flag is an A. The picture shows a human skull, not a
  bull's: angular, angry eye holes, pointed cheeks, a long toothed jaw that
  widens at the bottom, horns that come out sideways and curl up and in, and two
  bones crossed behind. The number of teeth is a choice. The Italian page calls
  it a smiling buffalo's skull, which fits the figurehead: that has no mane in
  chapter 104 and episode 63, and one in chapter 487 and episode 380.

## Unverified

- The balloons, captions and spoken lines behind every gate.
- That episode 379 says "Rumbar Pirates" aloud, and that chapter 483 prints the
  association's name. Episode 375's synopses use it.
