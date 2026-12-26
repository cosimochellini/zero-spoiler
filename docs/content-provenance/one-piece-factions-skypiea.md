# The Skypiea saga's factions (#2011)

The seven records in `src/data/series/one-piece/records/skypiea.factions.ts`,
and the saga's 39 characters read against every faction filed. It follows
[the first inventory](one-piece-factions.md), whose rules hold here. Read
through the One Piece MediaWiki API at the revisions linked below, on
2026-12-25. No manga page, anime frame, subtitle or transcript was viewed. A
synopsis seldom gives the exact words.

## Decisions (orchestrator, 2026-12-25)

- God's Army is one record, for Enel, his priests, Yama and the beasts. "Enel's
  priests" and the Divine Soldiers are a rank and a unit of it.
- The Masira Pirates, the Shoujou Pirates and the Saruyama Alliance are three
  records, though only three characters are in them.
- The Shandia are filed: a people, not a crew.
- The White Berets are "Berretti Bianchi" in Italian, the name the Italian wiki
  gives as the group's Italian one ("in passato") on its page
  [Guardie del dio](https://onepiece.fandom.com/it/index.php?oldid=372856). The
  Alliance stays "Alleanza Saruyama": its page
  [Coalizione della montagna delle scimmie](https://onepiece.fandom.com/it/index.php?oldid=367456)
  gives no name from the Italian edition.
- Gedatsu has no tag: he falls before the army's record opens, at 173 / 264.
- Bellamy is in the Donquixote Pirates from 635 / 706 to 746 / 801.
- Doflamingo is tagged with his crew from its own gate, 618 / 692, and not
  from 632. The step belongs to Dressrosa (#2016), his record to this saga.
- Between two gates in doubt, the later one.

## Gates

| Faction           | Episode | Chapter | Scene                                                                      | Pages read                                                                                                                                                                                                                                                                       |
| ----------------- | ------: | ------: | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Masira Pirates    |     144 |     222 | Masira gives his name and his crew’s. His own gate.                        | [Chapter 219](https://onepiece.fandom.com/index.php?oldid=2077297), [Episode 144](https://onepiece.fandom.com/index.php?oldid=2014757), [Masira Pirates](https://onepiece.fandom.com/index.php?oldid=2141088)                                                                    |
| Bellamy Pirates   |     146 |     224 | The hotel of Mock Town is reserved for Bellamy and his crew. His own gate. | [Chapter 223](https://onepiece.fandom.com/index.php?oldid=2120249), [Episode 146](https://onepiece.fandom.com/index.php?oldid=2099849), [Bellamy Pirates](https://onepiece.fandom.com/index.php?oldid=2140532)                                                                   |
| Shoujou Pirates   |     147 |     226 | Shoujou bars the Going Merry’s way. In doubt, see below.                   | [Chapter 226](https://onepiece.fandom.com/index.php?oldid=2109181), [Episode 147](https://onepiece.fandom.com/index.php?oldid=2099504), [Shoujou Pirates](https://onepiece.fandom.com/index.php?oldid=2141087)                                                                   |
| Saruyama Alliance |     148 |     229 | Named in Cricket’s house. Held to Cricket’s own gate.                      | [Chapter 228](https://onepiece.fandom.com/index.php?oldid=2076394), [Episode 148](https://onepiece.fandom.com/index.php?oldid=1992232), [Saruyama Alliance](https://onepiece.fandom.com/index.php?oldid=2124751)                                                                 |
| White Berets      |     156 |     242 | McKinley and his men come up the beach. Held to his own gate.              | [Chapter 241](https://onepiece.fandom.com/index.php?oldid=2078975), [Chapter 242](https://onepiece.fandom.com/index.php?oldid=1950910), [Episode 156](https://onepiece.fandom.com/index.php?oldid=2099663), [God Guardians](https://onepiece.fandom.com/index.php?oldid=2109215) |
| Shandia           |     163 |     249 | The village in the clouds, and Wyper among its warriors. His own gate.     | [Chapter 249](https://onepiece.fandom.com/index.php?oldid=2078985), [Episode 163](https://onepiece.fandom.com/index.php?oldid=2045906), [Shandia](https://onepiece.fandom.com/index.php?oldid=2132376)                                                                           |
| God’s Army        |     173 |     264 | Enel counts who is left after two hours of battle.                         | [Chapter 264](https://onepiece.fandom.com/index.php?oldid=2080059), [Episode 173](https://onepiece.fandom.com/index.php?oldid=1992711), [God's Army](https://onepiece.fandom.com/index.php?oldid=2127756)                                                                        |

- **Masira Pirates.** Named in both media's first scene, 144 / 219; Masira's
  record opens at 222.
- **Shoujou Pirates.** The synopsis of episode 147 says the name. That of
  chapter 226 has it in its list of characters alone, and the crew's page cites
  chapter 226 for its captain and its name. No later chapter read does better.
- **Saruyama Alliance.** Chapter 228 names it. The record says Cricket's name,
  so it waits for his.
- **White Berets.** Seen from 155 / 241; McKinley's record opens at 156 / 242.
- **Shandia.** Gan Foll says the name at 162 / 248
  ([Chapter 248](https://onepiece.fandom.com/index.php?oldid=2078976),
  [Episode 162](https://onepiece.fandom.com/index.php?oldid=1992695)), before
  any member is met.
- **God's Army.** The group's page cites chapter 264 and episode 173 for its
  name. The synopsis of episode 173 says "his army". The priests are met from
  160 / 256, and are in no faction until then.

## Members

Pinned in `src/test/skypieaFactions.ts`, with the columns of the first
inventory. The factions filed before list only whom this issue adds.

### Masira Pirates

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Masira |            144 |               — |            222 |               — |

### Bellamy Pirates

| Member   | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------- | -------------: | --------------: | -------------: | --------------: |
| Bellamy  |            146 |             635 |            224 |             706 |
| Sarquiss |            146 |               — |            224 |               — |

### Shoujou Pirates

| Member  | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------- | -------------: | --------------: | -------------: | --------------: |
| Shoujou |            147 |               — |            226 |               — |

### Saruyama Alliance

| Member             | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------------ | -------------: | --------------: | -------------: | --------------: |
| Mont Blanc Cricket |            148 |               — |            229 |               — |
| Masira             |            148 |               — |            229 |               — |
| Shoujou            |            148 |               — |            229 |               — |

### White Berets

| Member   | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------- | -------------: | --------------: | -------------: | --------------: |
| McKinley |            156 |               — |            242 |               — |

### Shandia

| Member        | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------- | -------------: | --------------: | -------------: | --------------: |
| Wyper         |            163 |               — |            249 |               — |
| Aisa          |            163 |               — |            250 |               — |
| Kamakiri      |            163 |               — |            280 |               — |
| Braham        |            164 |               — |            280 |               — |
| Genbo         |            164 |               — |            280 |               — |
| Laki          |            165 |               — |            280 |               — |
| Shandia Chief |            181 |               — |            275 |               — |
| Mousse        |            187 |             187 |            288 |             288 |
| Kalgara       |            187 |             187 |            292 |             292 |
| Seto          |            187 |             187 |            292 |             292 |

### God’s Army

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Enel   |            173 |             193 |            264 |             300 |
| Satori |            173 |             193 |            264 |             300 |
| Shura  |            173 |             193 |            264 |             300 |
| Ohm    |            173 |             193 |            264 |             300 |
| Yama   |            173 |             193 |            264 |             300 |
| Fuza   |            173 |             193 |            264 |             300 |
| Holy   |            173 |             193 |            264 |             300 |

### Red Hair Pirates

| Member   | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------- | -------------: | --------------: | -------------: | --------------: |
| Rockstar |            151 |               — |            234 |               — |

### Donquixote Pirates

| Member  | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------- | -------------: | --------------: | -------------: | --------------: |
| Bellamy |            635 |             746 |            706 |             801 |

A member filed before whose step changes: Doflamingo joins the Donquixote
Pirates at 618 / 692, where Baby 5 and Buffalo are introduced and call him
([Chapter 692](https://onepiece.fandom.com/index.php?oldid=2018434),
[Episode 618](https://onepiece.fandom.com/index.php?oldid=2129678)).

- **Bellamy** tells Luffy that he lost men on a sky island and will board
  Doflamingo's ship
  ([Chapter 706](https://onepiece.fandom.com/index.php?oldid=2036503),
  [Bellamy](https://onepiece.fandom.com/index.php?oldid=2131044), which cites
  episode 635). The long synopsis of
  [Episode 635](https://onepiece.fandom.com/index.php?oldid=2024880) leaves the
  scene out; its short one has the two of them meet. He goes his own way at 746
  / 801 ([Episode 746](https://onepiece.fandom.com/index.php?oldid=1976166),
  [Chapter 801](https://onepiece.fandom.com/index.php?oldid=2103658)).
- **Sarquiss** stays current: "it is unknown what became of Sarquiss"
  ([Sarquiss](https://onepiece.fandom.com/index.php?oldid=2131043)).
- **Masira, Shoujou and Cricket** are still together in
  [Chapter 1117](https://onepiece.fandom.com/index.php?oldid=2131199) and
  [Episode 1150](https://onepiece.fandom.com/index.php?oldid=2131200).
- **McKinley** stays: the squad has another name on the cover of
  [Chapter 647](https://onepiece.fandom.com/index.php?oldid=2050699), told
  nowhere else. That he only pretended to obey Enel is told at 182 / 279, so he
  is in God's Army on no page.
- **Enel's men** leave when he flees and the priests are set adrift
  ([Chapter 300](https://onepiece.fandom.com/index.php?oldid=2109584)).
  [Episode 193](https://onepiece.fandom.com/index.php?oldid=1992201) tells only
  that Enel sails away; the pages of
  [Ohm](https://onepiece.fandom.com/index.php?oldid=2113280),
  [Shura](https://onepiece.fandom.com/index.php?oldid=2121716),
  [Satori](https://onepiece.fandom.com/index.php?oldid=2128491) and
  [Yama](https://onepiece.fandom.com/index.php?oldid=2136512) cite both.
- **Mousse, Kalgara and Seto** open as former: they died centuries before.

### Under fog in one faction alone

No record of this saga opens in two factions at once. Masira and Shoujou join
the Alliance after their own records open, and so do Enel and his men in God's
Army, so none of them is covered there.

## Left out

- **Roshio Pirates.** No synopsis says the name
  ([Roshio Pirates](https://onepiece.fandom.com/index.php?oldid=2133734)).
  Roshio's text keeps it.
- **God's Guards.** Wyper, Kamakiri, Braham and Genbo, on the cover of chapter
  648 alone
  ([God's Guards](https://onepiece.fandom.com/index.php?oldid=2127703)).
- **God Guardians.** The White Berets under a later name.
- **Divine Squad.** Gan Foll's men, none of them filed
  ([Divine Squad](https://onepiece.fandom.com/index.php?oldid=2107954)).
- **Skypiea, as a country.** The arc has the name, and its people serve two
  rulers.
- **Lvneel Kingdom and Mont Blanc Family.** Noland, whom the kingdom put to
  death, and Cricket, who ran from the family
  ([Lvneel Kingdom](https://onepiece.fandom.com/index.php?oldid=2088269),
  [Mont Blanc Family](https://onepiece.fandom.com/index.php?oldid=2088369)).
- **The Wano alliance, for Marco.** He "acted as an ally"
  ([Marco](https://onepiece.fandom.com/index.php?oldid=2125780)).
- **No group**: Roshio, Gan Foll, Su, Conis, Pagaya, Noland, Nola. Pierre is
  `independent`. The tags of Teach, Kuma, Sengoku, Newgate and Marco were right.

### Before the pages open (#2008)

- **Gedatsu** is in no list of God's Army, so its page has three priests of
  four.
- **Kuma** as king of Sorbet and founder of the Freedom Fighters, both over when
  told: the first is in [the Egghead saga](one-piece-factions-egghead.md), in
  the flashback (#2018).
- **Teach** with the Whitebeard Pirates: over when his record opens.
- **Newgate** in the Rocks Pirates, told after his death: #2017.
- **Doflamingo** in his family of World Nobles: over when told.

## Texts changed

- Masira and Shoujou: the Alliance beside their crews from 148 / 229.
- Bellamy: "Bellamy Pirates, captain; Colosseum gladiator under Doflamingo’s
  flag" at 633 / 704, the Donquixote Pirates at 635 / 706, on his own at 746
  / 801. For chapter readers he is a dyer from the cover of
  [Chapter 915](https://onepiece.fandom.com/index.php?oldid=2021989). His bounty
  of 195 million is pinned at chapter 706: chapter readers got it from 711.
- Doflamingo: his crew at 618 / 692. King of Dressrosa stays at 632, pinned at
  chapter 702. He is called king at 629 / 700, on the day of the false news that
  he had resigned, so the step is held to the colosseum.
- Enel: "God of Skypiea, head of God’s Army" at 173 / 264. "Fled to the moon" is
  pinned at chapter 300: chapter readers got it from 304.
- Satori, Shura, Ohm and Yama: the army at 173 / 264, and "Former priest of
  Enel" or "Former commander of the Divine Soldiers" at 193 / 300, in role and
  affiliation. They were current for good.
- Yama's first story: Robin asks him if he is one of the god's soldiers, not of
  "God’s army", a name that opens later.
- Fuza and Holy: the army at 173 / 264, and their masters alone at 193 / 300.
- Gedatsu: "Former priest of Enel, fallen to the Blue Sea" at 172 / 263. For
  chapter readers he is alive at 316 and settled at 319, two covers
  ([Chapter 316](https://onepiece.fandom.com/index.php?oldid=2082897),
  [Chapter 319](https://onepiece.fandom.com/index.php?oldid=2082953)).
- McKinley, two of Conis's and his stories and Angel Island's text: "Berretti
  Bianchi" in Italian. English is unchanged.
- The first affiliations of Rockstar, McKinley, Kamakiri, Braham, Genbo, Laki,
  Kalgara, Seto, Satori, Shura and Masira now pin their record's chapter, where
  they already opened.

## Drawings

In `src/data/series/one-piece/art/skypiea.factions.ts`, from the wiki's text and
from descriptions of its pictures; no picture was copied. "Seen" is episode /
chapter.

Compared with the wiki's picture by the orchestrator on 2026-12-26, for every
drawing the wiki has a picture of: they hold.

| Faction           | Object                                           |            Seen | Wiki file or section                  |
| ----------------- | ------------------------------------------------ | --------------: | ------------------------------------- |
| Masira Pirates    | The flag: a monkey’s head before crossed bananas |       144 / 219 | Masira Pirates' Jolly Roger.png       |
| Bellamy Pirates   | The flag: lips and a tongue over crossed bones   | 146 / not dated | Bellamy Pirates' Jolly Roger.png      |
| Shoujou Pirates   | The flag: an ape’s skull with green hair         |       147 / 226 | Shoujou Pirates' Jolly Roger.png      |
| Saruyama Alliance | Masira’s and Shoujou’s ships, side by side       |       147 / 226 | Victory Hunter and Utan Sonar, text   |
| White Berets      | The uniform: beret and cloud-print trousers      |       155 / 241 | God Guardians Infobox.png, text       |
| Shandia           | A shooter, with its breath dial                  |       153 / 237 | Shooter, text                         |
| God’s Army        | A Divine Soldier’s robe, collar, wings, horns    |       169 / 257 | Divine Soldiers, text and Infobox.png |

- The Alliance's flag, a chestnut over crossed bones, is on the wiki from a
  databook alone. Cricket's painted castle is his own drawing. The two ships are
  a B: at tile size they read as ships, less at once as these two.
- The Masira Pirates' flag is a B: at tile size the bananas can read as horns.
  The Shandia's shooter is a B: large and clear, but few know it without the
  name.
- Doflamingo's smile, which Sarquiss wears, is not on the Bellamy Pirates'
  drawing: whose it is comes out at 207 / 303.
- The file of the Shandia's picture is of episode 164, after the gate. Their
  feathers and spears are left out, and the shooter is Wyper's, who rides a pair
  from [153 / 237](https://onepiece.fandom.com/index.php?oldid=2108090).
- God's Army has no emblem on the wiki.

## Unverified

- The balloons, captions and spoken lines behind every gate.
- That chapter 226 prints "Shoujou Pirates", and chapter 264 "God's Army".
- The chapters that first show the flags of the Bellamy Pirates and the Divine
  Soldiers' robes: the wiki's files cite the episodes.
- That episode 193 tells of the priests' punishment.
