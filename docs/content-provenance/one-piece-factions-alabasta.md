# The Alabasta saga's factions (#2010)

The seven records in `src/data/series/one-piece/records/alabasta.factions.ts`,
and the saga's 44 characters read against every faction filed. It follows
[the first inventory](one-piece-factions.md), whose rules hold here. Read
through the One Piece MediaWiki API at the revisions linked below, on
2026-12-25. No manga page, anime frame, subtitle or transcript was viewed.

## Decisions (orchestrator, 2026-12-25)

- Every membership of Baroque Works ends at 127 / 211, where Crocodile is
  arrested, beaten the chapter before (126 / 210). The wiki says that the
  company is disbanded there, most of its members arrested
  ([Baroque Works](https://onepiece.fandom.com/index.php?oldid=2136279),
  [Chapter 211](https://onepiece.fandom.com/index.php?oldid=2119154),
  [Episode 127](https://onepiece.fandom.com/index.php?oldid=2119162)).
- Drum has one record. The Sakura Kingdom is the same country under a new name
  ([Sakura Kingdom](https://onepiece.fandom.com/index.php?oldid=2085835)), told
  at 324 / 440, so Dalton stays a member as its king.
- Italian names follow #452: "Pirati Giganti Guerrieri"
  ([it-wiki](https://onepiece.fandom.com/it/index.php?oldid=372673)), "Squadra
  di anatre combattenti", the singular of the dub's name
  ([it-wiki](https://onepiece.fandom.com/it/index.php?oldid=328566)). A passing
  name in a story stays as it is.
- Mr. 3 is in the Cross Guild from 1086 / 1058, and his time with the Buggy
  Pirates ends there
  ([Galdino](https://onepiece.fandom.com/index.php?oldid=2135169),
  [Chapter 1058](https://onepiece.fandom.com/index.php?oldid=2131987),
  [Episode 1086](https://onepiece.fandom.com/index.php?oldid=2077895)).
- Members filed with other sagas are tagged by those sagas' issues.
- Between two gates in doubt, the later one.

## Gates

| Faction                      | Episode | Chapter | Scene                                                                         | Pages read                                                                                                                                                                                                                   |
| ---------------------------- | ------: | ------: | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giant Warrior Pirates        |      71 |     118 | Mr. 3 tells his partners of the crew and of its two captains.                 | [Chapter 118](https://onepiece.fandom.com/index.php?oldid=2066908), [Giant Warrior Pirates](https://onepiece.fandom.com/index.php?oldid=2133918)                                                                             |
| Bliking Pirates              |      79 |     133 | They board the Going Merry. Raised to Wapol’s own record.                     | [Chapter 131](https://onepiece.fandom.com/index.php?oldid=2081163), [Bliking Pirates](https://onepiece.fandom.com/index.php?oldid=2112480)                                                                                   |
| Drum Kingdom                 |      80 |     133 | Dalton tells of the king who fled.                                            | [Chapter 133](https://onepiece.fandom.com/index.php?oldid=2108474), [Episode 80](https://onepiece.fandom.com/index.php?oldid=2053956)                                                                                        |
| Rebel Army of Alabasta       |     100 |     164 | Vivi says that Kohza leads the rebels.                                        | [Episode 100](https://onepiece.fandom.com/index.php?oldid=2109384), [Koza](https://onepiece.fandom.com/index.php?oldid=2130248), [Operation Utopia](https://onepiece.fandom.com/index.php?oldid=2130878)                     |
| Super Spot-Billed Duck Squad |     113 |     183 | Karoo and the squad come to Vivi’s help.                                      | [Super Spot-Billed Duck Troops](https://onepiece.fandom.com/index.php?oldid=2127708), [Episode 112](https://onepiece.fandom.com/index.php?oldid=2049447), [Chapter 181](https://onepiece.fandom.com/index.php?oldid=2119150) |
| Nefertari family             |     653 |     722 | Doflamingo tells Law of the twenty families, and of the one that stayed home. | [Chapter 722](https://onepiece.fandom.com/index.php?oldid=2036515), [Episode 653](https://onepiece.fandom.com/index.php?oldid=2018670)                                                                                       |
| Black Drum Kingdom           |     778 |     823 | Wapol, its king, gets ready for the Reverie.                                  | [Chapter 823](https://onepiece.fandom.com/index.php?oldid=2028736), [Episode 778](https://onepiece.fandom.com/index.php?oldid=2064963)                                                                                       |

- **Giant Warrior Pirates.** The wiki cites episode 71 for the name; the
  synopsis of that episode does not print it, and the wiki's own first sight, 78
  / 129, is later. The crew broke up when the duel began and is together again
  at 1109 / 1076, but Dorry and Brogy are its captains throughout, so neither
  leaves.
- **Bliking Pirates.** The wiki gives 79 / 131, page 11. No filed member is met
  before Wapol's own record.
- **Drum Kingdom.** Wapol asks the way to it at 79 / 131; the record says so
  (`nameSaidAt`).
- **Rebel Army of Alabasta.** The label is the archive's: the wiki has no page
  for the rebels.
  [Episode 93](https://onepiece.fandom.com/index.php?oldid=2004178) speaks of a
  rebel army, and
  [Chapter 160](https://onepiece.fandom.com/index.php?oldid=2090615) of rebel
  leaders. The gate is the first scene in both media that has their leader.
- **Super Spot-Billed Duck Squad.** Chapter 181's title names the ducks, and
  they are seen at 111 / 180. The gate is where Karoo is called their captain,
  the step already filed on his record.
- **Nefertari family.** The wiki's first sight of the family is Vivi's. The gate
  is the first scene that speaks of it as a family.

## Members

Pinned in `src/test/alabastaFactions.ts`, with the columns of the first
inventory. Baroque Works and the Kingdom of Alabasta list only whom this issue
adds.

### Baroque Works

| Member            | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ----------------- | -------------: | --------------: | -------------: | --------------: |
| Mr. 9             |             64 |             127 |            107 |             211 |
| Igaram            |             64 |              67 |            114 |             114 |
| Miss Monday       |             64 |             127 |            114 |             211 |
| Miss Goldenweek   |             70 |             127 |            120 |             211 |
| Mr. 11            |             79 |              95 |            130 |             159 |
| Mr. 13            |             91 |             127 |            155 |             211 |
| Miss Friday       |             91 |             127 |            155 |             211 |
| Mr. 4             |            103 |             127 |            170 |             211 |
| Mr. 7             |            125 |             127 |            206 |             211 |
| Miss Father’s Day |            125 |             127 |            206 |             211 |

### Kingdom of Alabasta

| Member           | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ---------------- | -------------: | --------------: | -------------: | --------------: |
| Igaram           |             67 |               — |            114 |               — |
| Nefertari Vivi   |             67 |               — |            114 |               — |
| Nefertari Cobra  |             93 |            1081 |            160 |            1054 |
| Karoo            |            113 |               — |            183 |               — |
| Tsumegeri Guards |            120 |             120 |            196 |             196 |
| Terracotta       |            128 |               — |            213 |               — |
| Matsuge          |            130 |               — |            217 |               — |

### Cross Guild

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Mr. 3  |           1086 |               — |           1058 |               — |

### Giant Warrior Pirates

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Dorry  |             71 |               — |            118 |               — |
| Brogy  |             71 |               — |            118 |               — |

### Bliking Pirates

| Member     | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ---------- | -------------: | --------------: | -------------: | --------------: |
| Wapol      |             79 |              89 |            133 |             151 |
| Chess      |             87 |              89 |            147 |             151 |
| Kuromarimo |             87 |              89 |            147 |             151 |

### Drum Kingdom

| Member     | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ---------- | -------------: | --------------: | -------------: | --------------: |
| Wapol      |             80 |              89 |            133 |             151 |
| Dalton     |             80 |               — |            135 |               — |
| Chess      |             87 |              89 |            147 |             151 |
| Kuromarimo |             87 |              89 |            147 |             151 |

### Rebel Army of Alabasta

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Kohza  |            100 |             127 |            164 |             211 |

### Super Spot-Billed Duck Squad

| Member  | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------- | -------------: | --------------: | -------------: | --------------: |
| Karoo   |            113 |               — |            183 |               — |
| Matsuge |            130 |               — |            217 |               — |

### Nefertari family

| Member          | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------------- | -------------: | --------------: | -------------: | --------------: |
| Nefertari Vivi  |            653 |               — |            722 |               — |
| Nefertari Cobra |            653 |            1081 |            722 |            1054 |

### Black Drum Kingdom

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Wapol  |            778 |               — |            823 |               — |

Members filed before whose step changes: Mr. 5, Miss Valentine, Bon Clay, Mr. 1,
Miss Doublefinger, Miss Merry Christmas, Lassoo and Mr. 3 leave Baroque Works at
127 / 211. At the end of both media it has nobody left.

The Kingdom of Alabasta's Cobra and Tsumegeri Guards are former by their death.
Wapol, Chess and Kuromarimo lose crew and kingdom at 89 / 151, when Wapol is
thrown out of Drum.

### Under fog in one faction alone

Added to [the first inventory's list](one-piece-factions.md):

| Character                      | Opens    | Covered on          | Shown under fog       |
| ------------------------------ | -------- | ------------------- | --------------------- |
| Igaram, episodes               | 64       | Baroque Works       | never, same threshold |
| Igaram, chapters               | 114      | Kingdom of Alabasta | 110–113               |
| Wapol                          | 79 / 133 | Bliking Pirates     | never, same threshold |
| Chess and Kuromarimo, episodes | 87       | Drum Kingdom        | 80–86                 |
| Chess and Kuromarimo, chapters | 147      | Bliking Pirates     | 133–146               |

Karoo's record opens at 65 / 114 with no tag, so he is under fog on neither
page.

Igaram's record opens as Mr. 8 at episode 64 and shows the royal guard at 67. A
chapter reader meets both entries at 114, so for them he is under fog on the
kingdom's page. Crocodile stays covered on Baroque Works.

## Left out

- **Rumbar Pirates.** Filed with Thriller Bark (#2013). Laboon, whom the wiki
  calls a former member
  ([Laboon](https://onepiece.fandom.com/index.php?oldid=2135194)), has no tag
  until then.
- **Buggy's Delivery.** Mr. 3 says in chapter 1058 that he never officially
  joined Buggy, so he has no tag for it.
- **The Unluckies.** Mr. 13 and Miss Friday, a pair inside Baroque Works.
- **Black Cage Corps.** Hina's unit of the Marines
  ([Black Cage Corps](https://onepiece.fandom.com/index.php?oldid=2120272)).
- **Officer and frontier agents, Billions and Millions.** Ranks of Baroque
  Works.
- **Royal guard of Alabasta.** An office of the kingdom.
- **Isshi-20 and Isshi-100.** Kureha leads them only on the cover of
  chapter 637.
- **No group**: Toto, a citizen who refuses the rebels; Hasami; Hiluluk, an
  outlaw doctor; Kureha, whom the wiki lists under the Sakura Kingdom without a
  date.
- **Chess and Kuromarimo at Black Drum.** Only in the film Stampede.
- **Karoo and Matsuge before the squad.** Karoo's mount duty at 65 would give
  Miss Wednesday away.

### Before the pages open (#2008)

A timeline holds one entry per episode, so a living person who has already left
a group when the story tells of it cannot open as its former member. No tag was
filed for:

- **Baroque Works**: Vivi (Miss Wednesday, unmasked at 65 / 110; her record
  opens at 67 / 114) and Robin (Miss All Sunday; her record opens at 130 / 218).
- **Roger Pirates**: Crocus, once their ship's doctor (400 / 506).
- **Sand-Sand Clan**, no record: Kohza, its leader, and Vivi, his second, as
  children, told at 100 / 164
  ([Sand-Sand Clan](https://onepiece.fandom.com/index.php?oldid=2127763),
  [Chapter 163](https://onepiece.fandom.com/index.php?oldid=2020740)). It-wiki
  calls it "Gruppo Suna-Suna".
- **Spade Pirates**, no record: Ace, its captain before he joined Whitebeard.
  Told at 460 / 551, the ship and the flag seen at 461 / 552
  ([Spade Pirates](https://onepiece.fandom.com/index.php?oldid=2136146),
  [Chapter 551](https://onepiece.fandom.com/index.php?oldid=2132835),
  [Episode 460](https://onepiece.fandom.com/index.php?oldid=2106662)). It-wiki
  calls them "Pirati di picche".

## Texts changed

- The agents of Baroque Works have a step at 127 / 211: "Former Baroque Works
  agent", or frontier agent or messenger. Bon Clay, Mr. 1 and Mr. 3 had it at
  431 / 530, 434 / 533 and 424 / 527. Their roles change with it.
- Wapol: "Bliking Pirates, captain" at 79 / 133, and "King of Drum, in exile;
  Bliking Pirates, captain" at 80 / 133. "King of the Black Drum Kingdom" opens
  at 778 / 823; it was at episode 878, and his role at 885 / 906.
- Dalton: "Drum Kingdom, captain of the island's guard", then "King of Drum
  Island".
- Chess and Kuromarimo: the crew and their office in the kingdom, and a step at
  89 / 151 that calls them former.
- Vivi and Cobra: the Nefertari family from 653 / 722.
- Mr. 3: the Cross Guild, as affiliation and as role, from 1086 / 1058.
- In Italian, the giants' crew and the ducks' squad take the names above, on
  every record that files them.

The new gates are anchors of the chapter table: chapter 183 now reads as episode
112 (it was 111), chapters 823 and 824 as episode 778 (772), and episodes 773 to
778 as chapter 823 (825). Every entry in those ranges has a chapter of its own,
so none moves.

## Drawings

One object each, in `src/data/series/one-piece/art/alabasta.factions.ts`, from
the wiki's text and from descriptions of its pictures; no frame or page was
copied. "Seen" is episode / chapter.

Compared with the wiki's picture by the orchestrator on 2026-12-26, for every
drawing the wiki has a picture of: they hold.

| Faction                      | Object                                       |      Seen | Wiki file or section                                   | Grade |
| ---------------------------- | -------------------------------------------- | --------: | ------------------------------------------------------ | ----- |
| Giant Warrior Pirates        | Horned helmet over a sword and an axe        |  71 / 118 | Dorry vs. Brogy.png                                    | A     |
| Bliking Pirates              | Their round ship, hippo at the bow           |  79 / 131 | Bliking_Infobox.png                                    | B     |
| Drum Kingdom                 | Its castle under snow                        |  80 / 132 | Drum Castle.png                                        | A     |
| Rebel Army of Alabasta       | Head cloth, sabre and spear                  | 100 / 164 | Koza’s Rebellion and Arabasta’s Royal Guards Clash.png | B     |
| Super Spot-Billed Duck Squad | A duck in cap and goggles, saluting          | 112 / 181 | Super Spot-Billed Duck Troops Infobox.png              | A     |
| Nefertari family             | The king’s coat and sash, a princess’s dress | 129 / 216 | Nefertari Cobra and Nefertari Vivi, Appearance         | B     |
| Black Drum Kingdom           | Its castle, with pointed towers              | 778 / 823 | Black Drum Kingdom.png                                 | B     |

- The giants' flag, a skull with a horned helmet over two crossed sabres, is not
  drawn: the wiki does not say where it is first seen. Nor is the Bliking
  Pirates'.
- Drum's castle has no flag. The one with cherry petals belongs to a story told
  at 89 / 151.
- The rebels have no emblem on the wiki. The Nefertari have no crest, and the
  king's high-backed chair is seen only in episode 777.
- The duck is not Karoo: he wears no goggles.

## Unverified

- The balloons, captions and spoken lines behind every gate.
- That episode 71 says the name of the giants' crew.
- Where the giants' and the Bliking Pirates' flags are first seen.
