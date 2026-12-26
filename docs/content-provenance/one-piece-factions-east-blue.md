# The East Blue saga's factions (#2009)

The eight records in `src/data/series/one-piece/records/east-blue.factions.ts`,
and the saga's 55 characters read against every faction filed: 38 are in at
least one, 17 in none. It follows [the first inventory](one-piece-factions.md),
whose rules hold here. Read through the One Piece MediaWiki API at the revisions
linked below, on 2026-12-25. No manga page, anime frame, subtitle or transcript
was viewed. A synopsis seldom gives the exact words.

## Decisions (orchestrator, 2026-12-25)

- Buggy's Delivery is filed, though it lives only from 752 / 803 to 1086 / 1058.
- The Baratie stays a place, not a faction.
- Buggy and his crew are in both the Cross Guild and the Buggy Pirates, from
  1083 / 1056 for him and 1086 / 1058 for them. His company folds into the Guild
  at 1086 / 1058, for all of them. Mr. 3 is #2010's.
- Nami has a step of her own at 37 / 81. Nothing points at her time with Arlong
  before 31 / 71.
- `sword` is tagged here on X Drake, Kujaku, Hibari and Prince Grus, whose texts
  already say SWORD.
- Fullbody's demotion has one entry per medium.
- "Cook Pirates" is now "Zeff's crew" in Sanji's story: the name is in a
  databook alone
  ([Cook Pirates](https://onepiece.fandom.com/index.php?oldid=2137897)).
- Italian names follow the archive's own: Usop, Creek, Bagy.
- Members filed with other sagas are tagged by those sagas' issues.
- Between two gates in doubt, the later one.

## Gates

| Faction           | Episode | Chapter | Scene                                                          | Pages read                                                                                                                                                                                                                                                                                                                                           |
| ----------------- | ------: | ------: | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alvida Pirates    |       1 |       2 | Koby tells Luffy whose ship he scrubs. In doubt, see below.    | [Chapter 2](https://onepiece.fandom.com/index.php?oldid=2088950), [Episode 1](https://onepiece.fandom.com/index.php?oldid=2131598), [Alvida Pirates](https://onepiece.fandom.com/index.php?oldid=2114632)                                                                                                                                            |
| Usopp Pirates     |       9 |      23 | The three children find Usopp in his tree.                     | [Chapter 23](https://onepiece.fandom.com/index.php?oldid=2091802), [Episode 9](https://onepiece.fandom.com/index.php?oldid=2132615), [Usopp Pirates](https://onepiece.fandom.com/index.php?oldid=2127710)                                                                                                                                            |
| Black Cat Pirates |      10 |      26 | Usopp recognises Captain Kuro of the Black Cat Pirates.        | [Chapter 26](https://onepiece.fandom.com/index.php?oldid=2074447), [Episode 10](https://onepiece.fandom.com/index.php?oldid=2008945), [Black Cat Pirates](https://onepiece.fandom.com/index.php?oldid=2092803)                                                                                                                                       |
| Krieg Pirates     |      22 |      50 | Krieg’s own record opens. Zeff has already spoken of the crew. | [Chapter 46](https://onepiece.fandom.com/index.php?oldid=1947238), [Chapter 47](https://onepiece.fandom.com/index.php?oldid=1947249), [Episode 22](https://onepiece.fandom.com/index.php?oldid=2135790), [Krieg Pirates](https://onepiece.fandom.com/index.php?oldid=2114684)                                                                        |
| Arlong Pirates    |      31 |      71 | Zoro is brought before Arlong.                                 | [Chapter 71](https://onepiece.fandom.com/index.php?oldid=2062720), [Episode 31](https://onepiece.fandom.com/index.php?oldid=2092571), [Arlong Pirates](https://onepiece.fandom.com/index.php?oldid=2072523)                                                                                                                                          |
| Roger Pirates     |     398 |     504 | Rayleigh’s record names it. In doubt, see below.               | [Chapter 500](https://onepiece.fandom.com/index.php?oldid=2136758), [Chapter 506](https://onepiece.fandom.com/index.php?oldid=2121148), [Episode 394](https://onepiece.fandom.com/index.php?oldid=2005912), [Episode 400](https://onepiece.fandom.com/index.php?oldid=2007763), [Roger Pirates](https://onepiece.fandom.com/index.php?oldid=2136196) |
| Buggy’s Delivery  |     752 |     803 | The company feasts, and its five giants have quit.             | [Chapter 803](https://onepiece.fandom.com/index.php?oldid=2099738), [Episode 752](https://onepiece.fandom.com/index.php?oldid=2123960), [Buggy's Delivery](https://onepiece.fandom.com/index.php?oldid=2137790)                                                                                                                                      |
| SWORD             |     957 |     956 | Koby and X Drake speak in private.                             | [Chapter 956](https://onepiece.fandom.com/index.php?oldid=2082082), [Episode 957](https://onepiece.fandom.com/index.php?oldid=2050518), [SWORD](https://onepiece.fandom.com/index.php?oldid=2141426)                                                                                                                                                 |

- **Alvida Pirates.** The synopsis of episode 1 names the crew; that of chapter
  2 does not. The records of Koby and Alvida print it there.
- **Krieg Pirates.** The wiki gives 21 / 45, and Zeff speaks of them in
  chapter 47. The faction's name holds Krieg's, whose record opens at 50.
- **Arlong Pirates.** Yosaku names Arlong in
  [Chapter 69](https://onepiece.fandom.com/index.php?oldid=2108466); his record
  opens at 71.
- **Roger Pirates.** A caption calls Rayleigh their first mate at 394 / 500, and
  he tells the crew's story at 400 / 506. The later pair would be 400 / 506, but
  Rayleigh's record prints the name at 398 / 504, and no text may name a faction
  before its record.
- **Buggy's Delivery.** At 629 / 700 only the business is told, not the name.

## Members

Pinned in `src/test/eastBlueFactions.ts`, with the columns of the first
inventory. The factions filed before list only whom this issue adds.

### Alvida Pirates

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Alvida |              1 |              47 |              2 |              98 |
| Koby   |              1 |               3 |              2 |               7 |

### Usopp Pirates

| Member                      | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------------------------- | -------------: | --------------: | -------------: | --------------: |
| Usopp                       |              9 |              17 |             23 |              41 |
| Ninjin, Piiman and Tamanegi |              9 |              17 |             23 |              40 |

### Black Cat Pirates

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Jango  |             10 |             128 |             26 |             172 |
| Kuro   |             12 |               — |             28 |               — |
| Buchi  |             13 |               — |             32 |               — |
| Sham   |             13 |               — |             32 |               — |

### Krieg Pirates

| Member    | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------- | -------------: | --------------: | -------------: | --------------: |
| Don Krieg |             22 |               — |             50 |               — |
| Gin       |             22 |               — |             50 |               — |
| Pearl     |             25 |               — |             58 |               — |

### Arlong Pirates

| Member  | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------- | -------------: | --------------: | -------------: | --------------: |
| Arlong  |             31 |             387 |             71 |             492 |
| Nami    |             31 |              37 |             71 |              81 |
| Hatchan |             31 |             386 |             74 |             183 |
| Chew    |             33 |             387 |             75 |             492 |
| Kuroobi |             36 |             387 |             75 |             492 |
| Momoo   |             38 |             524 |             82 |             605 |

### Roger Pirates

| Member     | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ---------- | -------------: | --------------: | -------------: | --------------: |
| Gold Roger |            398 |             398 |            504 |             504 |

### Buggy’s Delivery

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Buggy  |            752 |            1086 |            803 |            1058 |
| Alvida |            752 |            1086 |            803 |            1058 |
| Mohji  |            752 |            1086 |            803 |            1058 |
| Cabaji |            752 |            1086 |            803 |            1058 |
| Richie |            752 |            1086 |            803 |            1058 |

### SWORD

| Member      | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ----------- | -------------: | --------------: | -------------: | --------------: |
| X Drake     |            957 |               — |            956 |               — |
| Koby        |           1113 |               — |           1080 |               — |
| Kujaku      |           1113 |               — |           1080 |               — |
| Helmeppo    |           1114 |               — |           1061 |               — |
| Hibari      |           1114 |               — |           1061 |               — |
| Prince Grus |           1114 |               — |           1061 |               — |

### Red Hair Pirates

| Member     | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ---------- | -------------: | --------------: | -------------: | --------------: |
| Lucky Roux |              4 |               — |              1 |               — |

### Marines

| Member      | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ----------- | -------------: | --------------: | -------------: | --------------: |
| Morgan      |              2 |               3 |              4 |               7 |
| Koby        |              3 |               — |              7 |               — |
| Fullbody    |             20 |               — |             43 |               — |
| Bell-mère   |             35 |              35 |             78 |              78 |
| Nezumi      |             36 |               — |             84 |               — |
| Tashigi     |             49 |               — |             99 |               — |
| Helmeppo    |             68 |               — |             83 |               — |
| Jango       |            128 |               — |            172 |               — |
| Hibari      |           1090 |               — |           1061 |               — |
| Prince Grus |           1090 |               — |           1061 |               — |

### Buggy Pirates

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Mohji  |              6 |               — |             21 |               — |
| Richie |              6 |               — |             21 |               — |
| Cabaji |              7 |               — |             21 |               — |

### Cross Guild

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Alvida |           1086 |               — |           1058 |               — |
| Mohji  |           1086 |               — |           1058 |               — |
| Cabaji |           1086 |               — |           1058 |               — |
| Richie |           1086 |               — |           1058 |               — |

A member filed before whose step changes: Buggy no longer leaves the Buggy
Pirates at 1083 / 1056.

- **Nami** is in the Arlong Pirates from 31 / 71, later than her own record, so
  she is under fog on no page.
- **Koby** and **Helmeppo** are in SWORD from 1113 / 1080 and 1114 / 1080. Notes
  of [Chapter 956](https://onepiece.fandom.com/index.php?oldid=2082082) and
  [Chapter 1061](https://onepiece.fandom.com/index.php?oldid=2033098) have them
  in it before; the synopses of
  [Episode 957](https://onepiece.fandom.com/index.php?oldid=2050518) and
  [Episode 1090](https://onepiece.fandom.com/index.php?oldid=2070683) do not say
  so. The anime keeps the later gate, for Hibari and Prince Grus too; since
  [the Egghead saga](one-piece-factions-egghead.md) (#2018) the manga has
  Helmeppo, Hibari and Prince Grus there from chapter 1061.
- **Kuro, Buchi and Sham** stay current. Luffy throws the beaten Kuro to his
  crew, who run for the ship
  ([Chapter 40](https://onepiece.fandom.com/index.php?oldid=1947172)), and no
  page read shows any of them leave.
- **Hatchan** leaves at chapter 183, on whose cover he gives up his pirate days
  ([Chapter 183](https://onepiece.fandom.com/index.php?oldid=2119151)); the
  anime does not tell it, so an episode reader learns it at 386. He sells
  takoyaki from 386 / 492:
  [Chapter 491](https://onepiece.fandom.com/index.php?oldid=2124796) tells of
  Camie's friend without saying who he is; the crew recognises him in
  [Chapter 492](https://onepiece.fandom.com/index.php?oldid=2136754).
- **Momoo** flees still in harness in
  [Chapter 604](https://onepiece.fandom.com/index.php?oldid=1947399), and is
  freed in [Chapter 605](https://onepiece.fandom.com/index.php?oldid=2101287).
- **The three children** leave when Usopp disbands the crew in
  [Chapter 40](https://onepiece.fandom.com/index.php?oldid=1947172). Usopp joins
  the Straw Hats at 17 / 41.
- **Chew** and **Kuroobi** leave with Arlong, when Hatchan says that the Marines
  took the crew
  ([Chapter 492](https://onepiece.fandom.com/index.php?oldid=2136754),
  [Episode 387](https://onepiece.fandom.com/index.php?oldid=2104344)).
- **Alvida, Mohji, Cabaji and Richie** are at the company's feast
  ([Chapter 803](https://onepiece.fandom.com/index.php?oldid=2099738),
  [Episode 752](https://onepiece.fandom.com/index.php?oldid=2123960)) and at the
  Guild's table
  ([Chapter 1058](https://onepiece.fandom.com/index.php?oldid=2131987),
  [Episode 1086](https://onepiece.fandom.com/index.php?oldid=2077895)).
- **Gold Roger** and **Bell-mère** are former by their death.

### Under fog in one faction alone

Added to [the first inventory's list](one-piece-factions.md): Kujaku's record
opens at 1113 / 1080 in the Marines and in SWORD at once. She is covered on
SWORD's page alone, at 957–1112 / 956–1079, and never counted on the Marines'.

## Left out

- **Someone already gone from a group when the story tells of it.** Two entries
  at one gate, the first tagged and the second not, would list them as former.
  The archive's tests forbid them: a timeline is strictly ascending, and each
  entry is the latest at its gate. So Rayleigh, Shanks and Buggy have no Roger
  Pirates tag (400 / 506).
- **Sun Pirates.** Arlong, Hatchan, Kuroobi and Chew are past members
  ([Sun Pirates](https://onepiece.fandom.com/index.php?oldid=2117556)). Filed
  with [Fish-Man Island](one-piece-factions-fish-man-island.md) (#2015), where
  they are members from 540 / 620 to 544 / 624.
- **Freedom Fighters.** Dragon's past
  ([Freedom Fighters](https://onepiece.fandom.com/index.php?oldid=2132109)).
  #2018.
- **Knights of God.** Shanks's past, told in the manga alone
  ([Chapter 1167](https://onepiece.fandom.com/index.php?oldid=2110662)).
- **Germa 66 and the Vinsmoke family.** Sanji's past
  ([Vinsmoke Family](https://onepiece.fandom.com/index.php?oldid=2136933)); an
  issue of its own.
- **Buggy and Alvida Alliance.** The name is in a databook alone
  ([Buggy and Alvida Alliance](https://onepiece.fandom.com/index.php?oldid=2124447)).
- **Usopp Security Force, Nyaban Brothers, Johnny and Yosaku.** The Usopp
  Pirates under another name, and two pairs.
- **Hina's unit, G-5, the 153rd and 16th Branches.** Units of the Marines. SWORD
  has a name, a captain and rules of its own.
- **Tashigi in SWORD.** Notes of
  [Chapter 1117](https://onepiece.fandom.com/index.php?oldid=2131199) say so;
  her page's infobox does not
  ([Tashigi](https://onepiece.fandom.com/index.php?oldid=2134069)).
- **No group**: Rika, Makino, Higuma, Chouchou, Boodle, Kaya, Merry, Gaimon,
  Kuina, Johnny, Yosaku, Nojiko, Genzo, the Lord of the Coast, Zeff, Carne and
  Patty.

### Before the pages open (#2008)

- The Roger Pirates' page lists Gold Roger and, from 398 / 504 to 400 / 506,
  Rayleigh ([the Summit War saga](one-piece-factions-summit-war.md)). Crocus
  (#2010), Scopper Gaban and Oden, whose first step says "Roger Pirates" at 960
  / 960 (#2017), are other sagas'.
- Living members who left before the reader meets them need a way to be listed:
  Rayleigh, Shanks and Buggy here.

## Texts changed

- Fullbody: a chapter reader is told that he was demoted at chapter 168, its
  cover ([Chapter 168](https://onepiece.fandom.com/index.php?oldid=2068645)); it
  opened at 96.
- Gold Roger: "Pirate captain; King of the Pirates" until 398 / 504, when "Roger
  Pirates" opens. It was at 1 / 1.
- Nami: "Arlong Pirates, officer and cartographer" at 31 / 71 and "On her own,
  against Arlong" at 37 / 81
  ([Chapter 81](https://onepiece.fandom.com/index.php?oldid=2062726),
  [Episode 37](https://onepiece.fandom.com/index.php?oldid=1959769)).
- Gin: "Krieg Pirates" at 22 / 50; battle commander at 59, which was at 69.
- Don Krieg: "Krieg Pirates, admiral; defeated, fled" at 29 / 67.
- Chew and Kuroobi: "Defeated, under Marine arrest" at 387 / 492.
- Buggy: his company from 752 / 803 to 1086 / 1058, and his crew beside the
  Cross Guild from 1083 / 1056. Alvida, Mohji, Cabaji and Richie: both steps.
- Koby and Helmeppo: their new ranks at 879 / 903
  ([Chapter 903](https://onepiece.fandom.com/index.php?oldid=2126889)); they
  were at 880. Helmeppo's story "Lieutenant commander" moves with them.
  Charlotte Linlin's story at episode 946 is pinned at chapter 947.
- Helmeppo: a Marine at chapter 83, as his role says, and SWORD at 1114 / 1061.
- Kuro: "Black Cat Pirates; defeated, fled" at 17 / 40. The three children's
  crew is disbanded at 17 / 40.
- Hatchan: "Left the pirate life", and a former crewman, for chapter readers at
  183; seller at Sabaody, and captured, at 386 / 492. Momoo: free at 524 / 605.
- Ninjin, Piiman and Tamanegi: their role is "Children who play at pirates". It
  repeated their crew's name.
- Sanji's story of the rock: "Zeff's crew", and one text per medium, at episode
  26 and chapter 58. In the anime Zeff cuts his leg free of the wreck
  ([Episode 26](https://onepiece.fandom.com/index.php?oldid=2126929)); in the
  manga he cuts it off on the rock and eats it
  ([Chapter 57](https://onepiece.fandom.com/index.php?oldid=2062711),
  [Chapter 58](https://onepiece.fandom.com/index.php?oldid=2062712)). The next
  story, at 30 / 68, says that he lost it to save Sanji, which holds in both.

Hina's unit stays at 128 / 217 for Fullbody. The cover of
[Chapter 172](https://onepiece.fandom.com/index.php?oldid=2020746) tells it, but
Hina's record opens at 217.

## Drawings

In `src/data/series/one-piece/art/east-blue.factions.ts`, from the wiki's text
and from descriptions of its pictures; no picture was copied. "Seen" is episode
/ chapter.

Compared with the wiki's picture by the orchestrator on 2026-12-26, for every
drawing the wiki has a picture of: they hold.

| Faction                  | Object                                          |      Seen | Wiki file or section               |
| ------------------------ | ----------------------------------------------- | --------: | ---------------------------------- |
| Alvida Pirates           | The flag: a skull in profile with a heart       |     1 / 2 | Alvida Pirates' Jolly Roger.png    |
| Usopp Pirates            | The flag: a skull with a long open mouth        |    9 / 23 | Usopp Pirates' Jolly Roger.png     |
| Black Cat Pirates        | Their ship, a cat at the bow                    |   10 / 26 | Bezan Black, text                  |
| Black Cat Pirates, stage | The flag: a cat's skull                         |   12 / 28 | Black Cat Pirates' Jolly Roger.png |
| Krieg Pirates            | The flag: a skull between two hourglasses       |   22 / 46 | Krieg Pirates' Jolly Roger.png     |
| Arlong Pirates           | The flag: a saw-nosed shark                     |   31 / 71 | Arlong Pirates' Jolly Roger.png    |
| Roger Pirates            | A pirate ship under a plain skull               |    8 / 19 | Chapter 19, text                   |
| Roger Pirates, stage     | The flag: a skull with a curled moustache       | 966 / 966 | Roger Pirates' Jolly Roger.png     |
| Buggy's Delivery         | Its emblem: a clown's skull over a striped band | 752 / 803 | Buggy's Delivery Infobox.png       |
| SWORD                    | A Den Den Mushi, its receiver in the cradle     | 957 / 956 | Drake Informs Koby.png             |

- The Arlong Pirates' tattoo is not drawn: it points at Nami.
- The Roger Pirates' ship is not the Oro Jackson, whose look is shown later. It
  has no straw hat and no red nose: they point at Shanks and Buggy.
- SWORD has no emblem on the wiki.

## Unverified

- The balloons, captions and spoken lines behind every gate.
- That chapter 2 prints "Alvida Pirates".
- The ranks of Koby and Helmeppo in episode 879.
- The scenes that first show the Black Cat Pirates' flag (12 / 28) and the Roger
  Pirates' (966 / 966): their dates rest on the sources of the wiki's files.
