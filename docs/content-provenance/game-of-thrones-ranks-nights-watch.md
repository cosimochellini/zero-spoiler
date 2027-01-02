# The Night's Watch officers on the ranks page (#2508)

The body in `src/data/series/game-of-thrones/power/nights-watch.ts`: five seats,
the Lord Commander on top, the First Ranger, the First Builder, the head of the
stewards and the maester of Castle Black. Show facts were read through the Game
of Thrones Wiki API, book facts through the A Wiki of Ice and Fire chapter pages
in the shared Firecrawl cache (`.gate/firecrawl/`) and the Ice and Fire Wiki
API, at the revisions pinned in `sources.json`. Nothing past episode 60 or site
chapter 344 is filed.

## Rulings applied

- **A death the story tells empties the seat** at the death's own pair, as One
  Piece's (Whitebeard, #1084) and Hunter x Hunter's (Netero, Uvogin, #1443,
  #1445) do, through the status steps already filed.
- **A holder who is missing, or left for dead and never told dead, keeps the
  seat**: Benjen as First Ranger until the books' Black Jack Bulwer (300) and
  the show's Alliser (43) take it, and Jon as Lord Commander in the books after
  site chapter 341 (`presumed-dead`).
- **A holder with no record gets one** (epic #2504): Jack Bulwer is filed in
  `records/season-6.ts` with this PR, with his drawing, two stories and his
  relationships.
- **An acting Lord Commander takes no seat**, as Feitan's turn as acting leader
  does not take Chrollo's (#1445): the seat stays vacant.
- **The Castle Black mutineers keep their seats** after the mutiny (owner,
  2026-12-29, in `game-of-thrones-factions.md`) until the show hangs them.
- **The stewards' seat says neither title.** The books call Bowen Marsh Lord
  Steward and the show First Steward, a title no episode in the stage speaks
  (the Game of Thrones Wiki cites only an interview for it). The seat reads
  "Head of the stewards" / "Capo degli attendenti", as his role step does.

## Seats

| Seat                    | Italian                  | Told, episode | Told, chapter | Where                                                             | Pages read                                                                                                                                                                                             |
| ----------------------- | ------------------------ | ------------: | ------------: | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Lord Commander          | Lord Comandante          |             3 |            20 | "Lord Snow"; Jon III                                              | [Lord Commander](https://gameofthrones.fandom.com/index.php?oldid=726974) (GOT103), A Game of Thrones Chapter 19 (cache)                                                                               |
| First Ranger            | Primo Ranger             |             3 |            20 | "Lord Snow", Benjen: "I'm the First Ranger"; Jon III              | [First Ranger](https://gameofthrones.fandom.com/index.php?oldid=735950) (GOT103), A Game of Thrones Chapter 19 (cache, terms)                                                                          |
| First Builder           | Primo Costruttore        |            37 |            49 | "Mockingbird", Othell first named; Jon VI, the swearing           | [First Builder](https://gameofthrones.fandom.com/index.php?oldid=676675) (GOT407), [Mockingbird](https://gameofthrones.fandom.com/index.php?oldid=740196), A Game of Thrones Chapter 48 (cache, terms) |
| Head of the stewards    | Capo degli attendenti    |            45 |            22 | "Kill the Boy", Bowen's first lines; Tyrion III, the Lord Steward | [Bowen Marsh](https://gameofthrones.fandom.com/index.php?oldid=728267), [First Steward](https://gameofthrones.fandom.com/index.php?oldid=676679), A Game of Thrones Chapter 21 (cache, terms)          |
| Maester of Castle Black | Maestro di Castello Nero |             3 |            22 | "Lord Snow"; Tyrion III, the officers' supper                     | [Aemon Targaryen](https://gameofthrones.fandom.com/index.php?oldid=746594), A Game of Thrones Chapter 21 (cache)                                                                                       |

The body opens with its name at episode 1, site chapter 1 (the prologue's
rangers in both media, `nights-watch` in `game-of-thrones-factions.md`); its
description says only what both prologues tell. The Italian titles follow
Italian Wikipedia's
[Guardiani della notte](https://it.wikipedia.org/w/index.php?oldid=150653340)
(Lord Comandante, Primo Ranger, Primo Costruttore) and the records' own roles
(Capo degli attendenti, Maestro di Castello Nero).

## Holdings

| Seat                    | Holder         | Episode | Chapter | Source | Fact                                                                                                                                           | Pages read                                                                                                                                                                                                         |
| ----------------------- | -------------- | ------: | ------: | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Lord Commander          | Jeor Mormont   |       3 |      20 | both   | Lord Commander at Castle Black                                                                                                                 | [Jeor Mormont](https://gameofthrones.fandom.com/index.php?oldid=748990), [Lord Snow](https://gameofthrones.fandom.com/index.php?oldid=740188), A Game of Thrones Chapter 19 (cache)                                |
| Lord Commander          | vacant         |      24 |     177 | both   | The mutineers kill him at Craster's Keep (his status step)                                                                                     | [And Now His Watch Is Ended](https://gameofthrones.fandom.com/index.php?oldid=740182), A Storm of Swords Chapter 33, Samwell II (cache)                                                                            |
| Lord Commander          | Jon Snow       |      42 |     223 | both   | The brothers choose him (his role step)                                                                                                        | [The House of Black and White](https://gameofthrones.fandom.com/index.php?oldid=748570), A Storm of Swords Chapter 79, Jon XII (cache)                                                                             |
| Lord Commander          | vacant         |      50 |     341 | show   | The mutineers kill him; the books leave him presumed dead, and he keeps the seat there                                                         | [Mother's Mercy](https://gameofthrones.fandom.com/index.php?oldid=748545), [Lord Commander](https://gameofthrones.fandom.com/index.php?oldid=726974)                                                               |
| Lord Commander          | Jon Snow       |      52 |     344 | show   | Brought back to life; the wiki has him resume the office before he leaves it                                                                   | [Home](https://gameofthrones.fandom.com/index.php?oldid=740218), [Lord Commander](https://gameofthrones.fandom.com/index.php?oldid=726974)                                                                         |
| Lord Commander          | vacant         |      53 |     344 | show   | He hangs the mutineers, gives Edd his cloak and leaves the Watch (his role step "Former Lord Commander")                                       | [Oathbreaker](https://gameofthrones.fandom.com/index.php?oldid=740219), [Eddison Tollett](https://gameofthrones.fandom.com/index.php?oldid=728493)                                                                 |
| First Ranger            | Benjen Stark   |       3 |      20 | both   | First Ranger; missing beyond the Wall from 7 / 25 and never told dead in the stage                                                             | [First Ranger](https://gameofthrones.fandom.com/index.php?oldid=735950), [Benjen Stark](https://gameofthrones.fandom.com/index.php?oldid=748680), A Clash of Kings Chapter 6, Jon I (cache)                        |
| First Ranger            | Alliser Thorne |      43 |     279 | show   | Jon names him First Ranger (his role step)                                                                                                     | [High Sparrow](https://gameofthrones.fandom.com/index.php?oldid=742038), [Alliser Thorne](https://gameofthrones.fandom.com/index.php?oldid=728488)                                                                 |
| First Ranger            | Jack Bulwer    |      54 |     300 | books  | He leads one of Jon's three rangings; only the book's appendix calls him First Ranger, so the holding waits for this chapter (verifier, #2508) | [Jack Bulwer](https://awoiaf.westeros.org/index.php/Jack_Bulwer) (cache), A Dance with Dragons Chapter 28, Jon VI (cache)                                                                                          |
| First Ranger            | vacant         |      55 |     303 | books  | His head comes back on a spear (his status step)                                                                                               | A Dance with Dragons Chapter 31, Melisandre I (cache)                                                                                                                                                              |
| First Ranger            | vacant         |      53 |     344 | show   | Hanged for the mutiny (his status step)                                                                                                        | [Oathbreaker](https://gameofthrones.fandom.com/index.php?oldid=740219)                                                                                                                                             |
| First Builder           | Othell Yarwyck |      37 |      49 | both   | First Builder; in season 1 the show has him as an unnamed officer, and first names him in "Mockingbird"                                        | [Othell Yarwyck](https://gameofthrones.fandom.com/index.php?oldid=728549), [Mockingbird](https://gameofthrones.fandom.com/index.php?oldid=740196), A Game of Thrones Chapter 48 (cache)                            |
| First Builder           | vacant         |      53 |     344 | show   | Hanged for the mutiny (his status step); alive in the books                                                                                    | [Oathbreaker](https://gameofthrones.fandom.com/index.php?oldid=740219)                                                                                                                                             |
| Head of the stewards    | Bowen Marsh    |      45 |      22 | both   | Head of the stewards; at 41 the show has him silent in the background, and "Kill the Boy" is his first speaking scene among the officers       | [Bowen Marsh](https://gameofthrones.fandom.com/index.php?oldid=728267), [Kill the Boy](https://gameofthrones.fandom.com/index.php?oldid=740307), [Tyrion III](https://iceandfire.fandom.com/index.php?oldid=24728) |
| Head of the stewards    | vacant         |      53 |     344 | show   | Hanged for the mutiny (his status step); alive in the books                                                                                    | [Oathbreaker](https://gameofthrones.fandom.com/index.php?oldid=740219)                                                                                                                                             |
| Maester of Castle Black | Aemon          |       3 |      22 | both   | Maester of Castle Black (his role step)                                                                                                        | [Aemon Targaryen](https://gameofthrones.fandom.com/index.php?oldid=746594), A Game of Thrones Chapter 21 (cache)                                                                                                   |
| Maester of Castle Black | vacant         |      42 |     231 | books  | Jon sends him to Oldtown by sea and his role step drops Castle Black; no other maester is named                                                | A Feast for Crows Chapter 5, Samwell I (cache)                                                                                                                                                                     |
| Maester of Castle Black | vacant         |      47 |     261 | show   | He dies at Castle Black (his status step); no successor is named in the stage                                                                  | [The Gift](https://gameofthrones.fandom.com/index.php?oldid=740212)                                                                                                                                                |

A Clash of Kings Chapter 6 (site chapter 80): Mormont tells Thoren Smallwood
that Benjen "remains First Ranger until his death is confirmed" (the cache's
summary).

## Left out

| Holding                                             | Medium | Reason                                                                                                                       |
| --------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Alliser Thorne, acting Lord Commander, 31 to 42     | show   | Acting: the seat stays vacant from Mormont's death to Jon's choosing                                                         |
| Alliser Thorne, acting again after Jon's death, 50  | show   | Acting, and a mutineer's hold on the castle; the seat stays vacant                                                           |
| Eddison Tollett, in command of Castle Black from 53 | show   | Jon gives him the castle, not the office; his role step makes him acting Lord Commander at 55. Acting: the seat stays vacant |
| Jaremy Rykker, acting First Ranger, episode 7       | show   | Acting: takes no seat; Benjen keeps it                                                                                       |
| Bowen Marsh, temporary commander after Mormont      | books  | Acting: takes no seat; the Lord Commander's seat stays vacant until Jon's choosing                                           |
| Thoren Smallwood, First Ranger, from site 80        | books  | He claims the command as First Ranger and Mormont refuses: Benjen keeps the seat until his death is confirmed                |
| Donal Noye, Janos Slynt, Alliser Thorne at the Wall | books  | They command the defence of Castle Black after Mormont's death, none as Lord Commander                                       |
| Cotter Pyke, Commander of Eastwatch-by-the-Sea      | books  | A castle's commander, not one of the five seats; a candidate in the choosing                                                 |
| Denys Mallister, Commander of the Shadow Tower      | both   | The same                                                                                                                     |
| Clydas, Castle Black's ravens after Aemon           | books  | A steward, not a maester                                                                                                     |
| Jon's book stabbing, site 341                       | books  | `presumed-dead`, not `deceased`: the books tell no death, and he keeps the seat                                              |
| Benjen saves Bran, episode 56                       | show   | No seat changes: Ser Alliser has held the First Ranger's seat since 43, and it is vacant from 53                             |

## Unverified

- Othell's and Bowen's own records opened earlier in the show (gate 7, role
  step 41) than the scenes that name them in their office (37, 45); the verifier
  found both. #2514 moved Othell's show gate to 37 and Bowen's office to a show
  role step at 45.
- Jack Bulwer's First Ranger title: A Wiki of Ice and Fire cites only A Dance
  with Dragons' appendix, so the holding takes the safe later chapter, 300,
  where he leads a ranging (verifier, #2508). His record's gate is the same
  chapter, as an owner check: no page read quotes his name in dialogue.
- Jon holding the seat again from "Home" (episode 52) rests on the Game of
  Thrones Wiki's list of Lords Commander ("brought back to life. After executing
  ... he then gave up his position"); no episode line was viewed.
- No frame or line of any episode was viewed; page numbers of the books were not
  checked.

## Season 7 (#2574)

Episodes 61 to 67 name no officer. Edd commands Castle Black as acting Lord
Commander, a title his wiki page gives as acting, so he takes no seat; every
seat stays vacant from "Oathbreaker" (53). Pages read:
[Lord Commander of the Night's Watch](https://gameofthrones.fandom.com/index.php?oldid=726974),
[Eddison Tollett](https://gameofthrones.fandom.com/index.php?oldid=728493).

## Season 8 (#2660)

Episodes 68 to 73 change no seat. Edd dies in the battle of Winterfell (70) as
acting Lord Commander, which held no seat. King Bran sends Jon back to the Watch
in "The Iron Throne" (73) as a brother, his `role` step and Night's Watch tag,
not as an officer, and the show names no officer. Pages read:
[The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992),
[Lord Commander of the Night's Watch](https://gameofthrones.fandom.com/index.php?oldid=726974).
