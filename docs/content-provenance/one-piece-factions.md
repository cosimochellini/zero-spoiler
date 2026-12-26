# One Piece's factions (#2006)

The first 31 records of `src/data/series/one-piece/records/factions.ts`; each
saga adds its own (#2009 to #2019, #2420),
[the East Blue saga](one-piece-factions-east-blue.md),
[the Alabasta saga](one-piece-factions-alabasta.md),
[the Skypiea saga](one-piece-factions-skypiea.md),
[the Water Seven saga](one-piece-factions-water-seven.md),
[the Thriller Bark saga](one-piece-factions-thriller-bark.md),
[the Summit War saga](one-piece-factions-summit-war.md),
[the Fish-Man Island saga](one-piece-factions-fish-man-island.md),
[the Dressrosa saga](one-piece-factions-dressrosa.md),
[the Wano saga](one-piece-factions-wano.md),
[the Egghead saga](one-piece-factions-egghead.md),
[the Elbaph saga](one-piece-factions-elbaf.md) and
[the Whole Cake Island saga](one-piece-factions-whole-cake.md) among them. They
were every group of `src/i18n/dictionaries/one-piece/factions.ts` but
`independent`. Read through the English One Piece MediaWiki API at the revisions
linked below, on 2026-12-25. No manga page, anime frame, subtitle or transcript
was viewed: a synopsis says what is told in a scene, seldom the exact words. The
pages open in #2008.

## Decisions (orchestrator, 2026-12-25)

- The faction ids `alabasta` and `punk-hazard` are now `alabasta-kingdom` and
  `punk-hazard-laboratory`, since an arc, a place and a faction cannot share an
  id. The arcs and the places keep theirs. The id is in no address and in no
  stored value.
- Between two gates in doubt, the later one.
- `features.factionPages` stays off until #2008.
- No member tag is added here, beyond the steps under "Texts changed": missing
  members and crews are #2009 to #2019.
- The Kozuki alliance takes the story's own name, and its gate moves back to 772
  / 820; its tag is now `ninja-pirate-mink-samurai-alliance`.
- The Beasts Pirates keep the ranks gate, 739 / 795, before the name is said.
- Kept as filed, each with its doubt below: the Straw Hat Pirates, the Thriller
  Bark Pirates, the Kurozumi family and the Knights of God.
- Galley-La's president and three foremen are tagged now, not in #2012: a list
  of three spies alone gives them away.

A member is tagged on an affiliation entry, or holds a seat of the body on the
ranks page. A seat lost, a later entry without the tag or a death makes a former
member; `presumed-dead` moves nobody.

## Gates

A gate is the first scene both media share that names the group, or presents it
where its name is in doubt. No body on the ranks page and no tag opens before
its record (`src/data/factions.test.ts`), and no gate of the ranks page moved.

| Faction                            | Episode | Chapter | Scene                                                                                                            | Pages read                                                                                                                                                                                                                                                                     |
| ---------------------------------- | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Red Hair Pirates                   |       4 |       1 | Luffy's memory of the crew that stayed in his village. Ranks gate.                                               | [Chapter 1](https://onepiece.fandom.com/index.php?oldid=2131942), [Episode 4](https://onepiece.fandom.com/index.php?oldid=2113718)                                                                                                                                             |
| Marines                            |       1 |       2 | Koby tells Luffy that he wants to join them.                                                                     | [Chapter 2](https://onepiece.fandom.com/index.php?oldid=2088950), [Episode 1](https://onepiece.fandom.com/index.php?oldid=2131598)                                                                                                                                             |
| Straw Hat Pirates                  |       3 |       6 | Zoro joins Luffy: from here there is a crew. Ranks gate. In doubt, see below.                                    | [Chapter 6](https://onepiece.fandom.com/index.php?oldid=2046355), [Episode 3](https://onepiece.fandom.com/index.php?oldid=2122930)                                                                                                                                             |
| Buggy Pirates                      |       5 |       9 | Luffy hears from Nami who holds the town, and meets Buggy. Buggy's own gate.                                     | [Chapter 9](https://onepiece.fandom.com/index.php?oldid=2046368), [Episode 5](https://onepiece.fandom.com/index.php?oldid=2094037)                                                                                                                                             |
| Seven Warlords of the Sea          |      31 |      69 | Yosaku explains the Seven Warlords to Luffy and Sanji. Ranks gate.                                               | [Chapter 69](https://onepiece.fandom.com/index.php?oldid=2108466), [Episode 31](https://onepiece.fandom.com/index.php?oldid=2092571)                                                                                                                                           |
| World Government                   |      52 |      98 | An officer orders Luffy off the scaffold, which belongs to the World Government.                                 | [Chapter 98](https://onepiece.fandom.com/index.php?oldid=2049155), [Episode 52](https://onepiece.fandom.com/index.php?oldid=2042943)                                                                                                                                           |
| Baroque Works                      |      64 |     107 | Zoro says the name to the agents of Whisky Peak, who are shocked that he knows it.                               | [Chapter 107](https://onepiece.fandom.com/index.php?oldid=2106842), [Episode 64](https://onepiece.fandom.com/index.php?oldid=2106843)                                                                                                                                          |
| Kingdom of Alabasta                |      65 |     110 | Mr. 5 and Miss Valentine say that Miss Wednesday is the princess of Alabasta.                                    | [Chapter 110](https://onepiece.fandom.com/index.php?oldid=2020719), [Episode 65](https://onepiece.fandom.com/index.php?oldid=2134719)                                                                                                                                          |
| Whitebeard Pirates                 |      94 |     157 | Smoker recognises Ace as the commander of their second division. Ranks gate.                                     | [Chapter 157](https://onepiece.fandom.com/index.php?oldid=2068008), [Episode 94](https://onepiece.fandom.com/index.php?oldid=1990789)                                                                                                                                          |
| Blackbeard Pirates                 |     151 |     234 | Laffitte asks the Warlords' meeting to remember the name. Ranks gate.                                            | [Chapter 234](https://onepiece.fandom.com/index.php?oldid=2123796), [Episode 151](https://onepiece.fandom.com/index.php?oldid=2123927)                                                                                                                                         |
| Galley-La Company                  |     230 |     324 | A spectator explains to Luffy who the shipwrights are.                                                           | [Chapter 324](https://onepiece.fandom.com/index.php?oldid=2082959), [Episode 230](https://onepiece.fandom.com/index.php?oldid=2101875)                                                                                                                                         |
| Cipher Pol 9                       |     244 |     345 | The masked agents show Iceburg who they are.                                                                     | [Chapter 345](https://onepiece.fandom.com/index.php?oldid=2084575), [Episode 244](https://onepiece.fandom.com/index.php?oldid=2102002)                                                                                                                                         |
| Five Elders                        |     277 |     395 | Clover speaks to them, and they order the attack on Ohara.                                                       | [Chapter 395](https://onepiece.fandom.com/index.php?oldid=2097501), [Episode 277](https://onepiece.fandom.com/index.php?oldid=2036622), [Chapter 394](https://onepiece.fandom.com/index.php?oldid=2097425)                                                                     |
| Emperors                           |     314 |     432 | Garp explains the Four Emperors to Luffy. Ranks gate.                                                            | [Chapter 432](https://onepiece.fandom.com/index.php?oldid=2126981), [Episode 314](https://onepiece.fandom.com/index.php?oldid=2021360)                                                                                                                                         |
| Revolutionary Army                 |     314 |     432 | Garp names Luffy's father, and Robin says that he leads it. Ranks gate.                                          | [Chapter 432](https://onepiece.fandom.com/index.php?oldid=2126981), [Episode 314](https://onepiece.fandom.com/index.php?oldid=2021360)                                                                                                                                         |
| Thriller Bark Pirates              |     349 |     455 | Moria meets his officers; his own record prints the crew's name from here. In doubt.                             | [Chapter 455](https://onepiece.fandom.com/index.php?oldid=2131698), [Episode 349](https://onepiece.fandom.com/index.php?oldid=1958660)                                                                                                                                         |
| Supernovas                         |     392 |     498 | Shakky tells the crew of the eleven rookies. Ranks gate.                                                         | [Chapter 498](https://onepiece.fandom.com/index.php?oldid=2081702), [Episode 392](https://onepiece.fandom.com/index.php?oldid=2038733)                                                                                                                                         |
| Kuja Pirates                       |     410 |     516 | Momonga's men recall the stories about them. Hancock's own gate.                                                 | [Chapter 516](https://onepiece.fandom.com/index.php?oldid=1947301), [Episode 410](https://onepiece.fandom.com/index.php?oldid=2119972)                                                                                                                                         |
| Big Mom Pirates                    |     571 |     653 | Pekoms and Tamago, of the crew, deal with Luffy over the sweets, a scene that starts in chapter 651. Ranks gate. | [Chapter 653](https://onepiece.fandom.com/index.php?oldid=2111488), [Episode 571](https://onepiece.fandom.com/index.php?oldid=2064959), [Chapter 651](https://onepiece.fandom.com/index.php?oldid=2132167)                                                                     |
| Punk Hazard laboratory             |     584 |     659 | The men in protective suits report to their Master in the laboratory. In doubt.                                  | [Chapter 659](https://onepiece.fandom.com/index.php?oldid=2085961), [Episode 584](https://onepiece.fandom.com/index.php?oldid=1880312)                                                                                                                                         |
| Donquixote Pirates                 |     618 |     692 | Baby 5 and Buffalo are introduced on their way to the island. In doubt.                                          | [Chapter 692](https://onepiece.fandom.com/index.php?oldid=2018434), [Episode 618](https://onepiece.fandom.com/index.php?oldid=2129678)                                                                                                                                         |
| Cipher Pol 0                       |     635 |     705 | Its agents arrive, and are called the strongest intelligence agency in the world.                                | [Chapter 705](https://onepiece.fandom.com/index.php?oldid=2024856), [Episode 635](https://onepiece.fandom.com/index.php?oldid=2024880)                                                                                                                                         |
| Tontatta Kingdom                   |     641 |     711 | Robin wakes up among the dwarves of the kingdom.                                                                 | [Chapter 711](https://onepiece.fandom.com/index.php?oldid=2093040), [Episode 641](https://onepiece.fandom.com/index.php?oldid=2080680)                                                                                                                                         |
| Beasts Pirates                     |     739 |     795 | Kaido is introduced. Ranks gate.                                                                                 | [Chapter 795](https://onepiece.fandom.com/index.php?oldid=2116684), [Episode 739](https://onepiece.fandom.com/index.php?oldid=2018676)                                                                                                                                         |
| Straw Hat Grand Fleet              |     745 |     800 | Seven captains drink to Luffy, and the fleet is formed.                                                          | [Chapter 800](https://onepiece.fandom.com/index.php?oldid=2051551), [Episode 745](https://onepiece.fandom.com/index.php?oldid=1976165)                                                                                                                                         |
| Kozuki family                      |     767 |     816 | Kin'emon presents himself as a retainer of the family.                                                           | [Chapter 816](https://onepiece.fandom.com/index.php?oldid=2052916), [Episode 767](https://onepiece.fandom.com/index.php?oldid=2052917)                                                                                                                                         |
| Ninja-Pirate-Mink-Samurai Alliance |     772 |     820 | The allies agree to part and meet again in Wano; the synopses of both use the name.                              | [Chapter 820](https://onepiece.fandom.com/index.php?oldid=2123833), [Episode 772](https://onepiece.fandom.com/index.php?oldid=2132244), [Chapter 819](https://onepiece.fandom.com/index.php?oldid=2095519), [Episode 771](https://onepiece.fandom.com/index.php?oldid=2132243) |
| Nine Red Scabbards                 |     927 |     932 | Orochi warns the guests of his banquet that they have come back.                                                 | [Chapter 932](https://onepiece.fandom.com/index.php?oldid=2099462), [Episode 927](https://onepiece.fandom.com/index.php?oldid=2053934)                                                                                                                                         |
| Kurozumi family                    |     931 |     935 | Shinobu says that Hyogoro refused to submit to the family. In doubt.                                             | [Chapter 935](https://onepiece.fandom.com/index.php?oldid=2018489), [Episode 931](https://onepiece.fandom.com/index.php?oldid=2018721)                                                                                                                                         |
| Cross Guild                        |    1083 |    1056 | Kid tells Luffy of Buggy's new organisation. Ranks gate.                                                         | [Chapter 1056](https://onepiece.fandom.com/index.php?oldid=2083012), [Episode 1083](https://onepiece.fandom.com/index.php?oldid=2018635)                                                                                                                                       |
| Knights of God                     |    1117 |    1083 | Dragon speaks of them after Sabo's return. In doubt for the manga.                                               | [Chapter 1083](https://onepiece.fandom.com/index.php?oldid=2113153), [Episode 1117](https://onepiece.fandom.com/index.php?oldid=2115269), [Chapter 1054](https://onepiece.fandom.com/index.php?oldid=2083009)                                                                  |

### Notes on the gates

- **Straw Hat Pirates, kept.** The crew exists from 3 / 6, the ranks page's
  gate, where Luffy's and Zoro's texts already print the name. The wiki says
  that nobody calls it so before Smoker, in chapter 212 and episode 127
  ([Straw Hat Pirates](https://onepiece.fandom.com/index.php?oldid=2136877)).
  The name gives nothing away, and waiting for him would close the crew's record
  through most of the first two sagas.
- **Buggy Pirates.** The wiki gives chapter 8 and episode 4, where men of the
  crew speak of their captain. Kept at Buggy's own gate, the later pair.
- **Marines.** The ranks page tells the force's shape only from 151 / 234. The
  name is Koby's dream from the start. The wiki gives chapter 3 for the group,
  its first sight;
  [Chapter 2](https://onepiece.fandom.com/index.php?oldid=2088950) has Koby say
  that he wants to join.
- **World Government.**
  [Chapter 96](https://onepiece.fandom.com/index.php?oldid=2111621) notes an
  earlier mention, over Luffy's bounty, and the notes of
  [Chapter 69](https://onepiece.fandom.com/index.php?oldid=2108466) use the name
  to explain the Warlords. The scaffold is the first scene that both synopses
  tell with the name. The wiki's 142 / 91 is a later sight.
- **Baroque Works.** The synopsis of episode 64 does not print the name. The
  wiki's own first mention is this one: Zoro identifies the company in chapter
  107 (pp. 13–14), episode 64
  ([Baroque Works](https://onepiece.fandom.com/index.php?oldid=2136279)).
- **Kingdom of Alabasta.** The wiki gives 113 / 78, a later sight.
- **Blackbeard Pirates.** Dalton speaks of a pirate Blackbeard at 80 / 133, not
  of the crew.
- **Galley-La Company.** The wiki gives chapter 323. Chapter 324 explains it.
- **Cipher Pol 9.** Overheard in the city at 230 / 325, with nothing said of
  what it is. The gate is where the agents say it, the same as their first tags.
- **Five Elders.** Shown at 151 / 233, and named as narration in the synopses of
  chapters 233, 303 and 355, never by anyone in the scene. Clover asks for them
  by name in chapter 394, at the end of episode 276 or the start of 277. The
  body on the ranks page stays at 277 / 397.
- **Revolutionary Army.** The synopsis of episode 264 has Spandam mention it.
  Its chapters (375, 376) do not, so the ranks gate stands.
- **Thriller Bark Pirates, kept.** 349 / 455 is where Moria's record prints the
  name; no synopsis there has anyone say it. The wiki cites the name at 917 /
  925
  ([Thriller Bark Pirates](https://onepiece.fandom.com/index.php?oldid=2097466)).
  Perona's and Absalom's tags were at 343 / 452, on texts that say only
  "Thriller Bark".
- **Kuja Pirates, kept at 410.** The wiki gives episode 415, the first sight of
  the ship and its flag (chapter 516, p. 9). But Boa Hancock's record opens at
  410 / 516 and prints "Seven Warlords; Kuja Pirates, captain; Kuja tribe",
  tagged, and that episode has the crew argue with the Marines; the men's
  stories are in the synopsis of chapter 516, which it adapts. In the anime the
  drawing shows the flag five episodes early.
- **Punk Hazard laboratory, in doubt.** The label is the archive's. Chapter 659
  and episode 584 both show the laboratory, its men and someone they call
  Master.
- **Donquixote Pirates.** Not in doubt: the infoboxes of Baby 5 and Buffalo cite
  their crew's name at 618 / 692, where both are introduced and tagged. A
  synopsis first says "Donquixote Family" at 629 / 700.
- **Beasts Pirates.** Kaido's introduction, the ranks gate. The crew's name is
  first said later, at 757 / 808.
- **Ninja-Pirate-Mink-Samurai Alliance.** Formed at 771 / 819
  ([Ninja-Pirate-Mink-Samurai Alliance](https://onepiece.fandom.com/index.php?oldid=2129140)),
  a meeting that goes on in 772 / 820: of the two, the later pair. That Kaido
  and the shogun of Wano are the enemy is told just before, in
  [Chapter 818](https://onepiece.fandom.com/index.php?oldid=2018463) and
  [Episode 770](https://onepiece.fandom.com/index.php?oldid=2132239), and again
  in chapter 819. The archive's former label, "Kozuki alliance", was its own.
- **Nine Red Scabbards.**
  [Chapter 919](https://onepiece.fandom.com/index.php?oldid=2099289) has an
  earlier mention, which the synopsis of its episode does not tell.
- **Kurozumi family, kept.** The wiki's page cites the name at 909 / 919
  ([Kurozumi Family](https://onepiece.fandom.com/index.php?oldid=2107380)), and
  "Kurozumi" is in Orochi's name from 921 / 927. So Shinobu, at 931 / 935, is
  not the first to name them; hers is the first scene in both synopses that
  speaks of the family as a power to submit to.
- **Knights of God, kept.** The manga names them first at chapter 1054, the
  anime at episode 1117, which adapts chapter 1083. The wiki disagrees with
  itself on episode 1081, the one that adapts 1054
  ([Knights of God](https://onepiece.fandom.com/index.php?oldid=2137835)). At
  1054 a chapter reader would have read the name 29 chapters earlier; the later
  pair is kept because it is the same scene in both. The summary says "knights
  who serve the World Government", from the synopsis of chapter 1083; that of
  episode 1117 says only that Dragon mentions them.

## Members

Computed from the archive with `factionMembers` and pinned in
`src/server/archive/onePieceFactions.test.ts`. The steps were filed and checked
with their characters; here they were read against their texts, not checked
again person by person on the wiki. "Joins" is where the reader first sees the
member on the faction's page, so never before either record opens; "Leaves" is
where they become a former member. The same point twice is someone first met as
they leave.

### Red Hair Pirates

With Lucky Roux, of [the East Blue saga](one-piece-factions-east-blue.md), and
Rockstar, of [the Skypiea saga](one-piece-factions-skypiea.md), at the end of
both media 5 current and 0 former.

| Member       | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------ | -------------: | --------------: | -------------: | --------------: |
| Shanks       |              4 |               — |              1 |               — |
| Benn Beckman |              4 |               — |              1 |               — |
| Yasopp       |              9 |               — |             25 |               — |

### Marines

With the members of [the East Blue saga](one-piece-factions-east-blue.md), T
Bone, of [the Water Seven saga](one-piece-factions-water-seven.md), Sentomaru,
of [the Summit War saga](one-piece-factions-summit-war.md), six members of
[the Egghead saga](one-piece-factions-egghead.md), Dragon, of
[the Elbaph saga](one-piece-factions-elbaf.md), and Gion and Tokikake, of
[the Whole Cake Island saga](one-piece-factions-whole-cake.md), at the end of
the anime 33 current and 7 former; of the manga (chapter 1172) 33 and 8.

| Member               | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------------------- | -------------: | --------------: | -------------: | --------------: |
| Smoker               |             49 |               — |             97 |               — |
| Hina                 |            128 |               — |            217 |               — |
| Sengoku              |            151 |               — |            234 |               — |
| Aokiji               |            227 |             570 |            321 |             650 |
| Monkey D. Garp       |            313 |               — |            431 |               — |
| Borsalino            |            401 |               — |            510 |               — |
| Momonga              |            410 |               — |            523 |               — |
| Lacroix              |            464 |               — |            555 |               — |
| Tsuru                |            461 |               — |            556 |               — |
| Sakazuki             |            463 |               — |            556 |               — |
| Vergo                |            599 |             624 |            673 |             698 |
| Issho                |            634 |               — |            706 |               — |
| Maynard              |            634 |               — |            708 |               — |
| Bastille             |            647 |               — |            717 |               — |
| Donquixote Rosinante |            704 |             704 |            768 |             768 |
| Ryokugyu             |            882 |               — |            905 |               — |
| X Drake              |            957 |               — |            956 |               — |
| Doll                 |           1090 |               — |           1061 |               — |
| Kujaku               |           1113 |               — |           1080 |               — |
| Bluegrass            |           1128 |               — |           1094 |               — |

### Straw Hat Pirates

At the end of the anime 10 current and 0 former; of the manga (chapter 1172) 10
and 0.

| Member            | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ----------------- | -------------: | --------------: | -------------: | --------------: |
| Monkey D. Luffy   |              3 |               — |              6 |               — |
| Roronoa Zoro      |              3 |               — |              6 |               — |
| Usopp             |       17 / 323 |             235 |       41 / 438 |             331 |
| Sanji             |             30 |               — |             68 |               — |
| Nami              |             44 |               — |             95 |               — |
| Tony Tony Chopper |             90 |               — |            152 |               — |
| Nico Robin        |      130 / 278 |             240 |      218 / 398 |             340 |
| Franky            |            322 |               — |            437 |               — |
| Brook             |            381 |               — |            489 |               — |
| Jinbe             |            980 |               — |            976 |               — |

### Buggy Pirates

With the members of [the East Blue saga](one-piece-factions-east-blue.md), at
the end of both media 5 current and 1 former.

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Buggy  |              5 |               — |              9 |               — |
| Alvida |             47 |               — |             98 |               — |
| Mr. 3  |            512 |            1086 |            593 |            1058 |

### Seven Warlords of the Sea

At the end of the anime 0 current and 11 former; of the manga (chapter 1172) 0
and 11.

| Member                | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------------------- | -------------: | --------------: | -------------: | --------------: |
| Dracule Mihawk        |             31 |             957 |             69 |             956 |
| Crocodile             |             92 |             127 |            155 |             211 |
| Bartholomew Kuma      |            151 |             957 |            233 |             956 |
| Donquixote Doflamingo |            151 |             746 |            233 |             801 |
| Gecko Moria           |            349 |             490 |            455 |             581 |
| Marshall D. Teach     |            369 |             485 |            474 |             576 |
| Boa Hancock           |            410 |             957 |            516 |             956 |
| Jinbe                 |            430 |             466 |            528 |             557 |
| Trafalgar Law         |            584 |             643 |            659 |             713 |
| Buggy                 |            629 |             957 |            700 |             956 |
| Edward Weevil         |            751 |             957 |            802 |             956 |

### World Government

With the members of [the Water Seven saga](one-piece-factions-water-seven.md)
the staff of Impel Down, of
[the Summit War saga](one-piece-factions-summit-war.md), and York, of
[the Egghead saga](one-piece-factions-egghead.md), at the end of both media 17
current and 2 former.

| Member   | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------- | -------------: | --------------: | -------------: | --------------: |
| Magellan |            425 |               — |            530 |               — |
| Kong     |            511 |               — |            594 |               — |
| Im       |            889 |               — |            908 |               — |
| S-Shark  |           1095 |               — |           1065 |               — |
| Vegapunk |           1096 |            1100 |           1066 |            1069 |
| S-Bear   |           1098 |               — |           1068 |               — |
| S-Snake  |           1099 |               — |           1069 |               — |
| S-Hawk   |           1099 |               — |           1069 |               — |

### Baroque Works

With the members of [the Alabasta saga](one-piece-factions-alabasta.md), at the
end of both media 0 current and 19 former.

| Member               | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------------------- | -------------: | --------------: | -------------: | --------------: |
| Mr. 5                |             66 |             127 |            114 |             211 |
| Miss Valentine       |             66 |             127 |            114 |             211 |
| Mr. 3                |             70 |             127 |            120 |             211 |
| Bon Clay             |             78 |             127 |            133 |             211 |
| Crocodile            |             92 |             127 |            155 |             211 |
| Mr. 1                |            103 |             127 |            170 |             211 |
| Miss Doublefinger    |            103 |             127 |            170 |             211 |
| Miss Merry Christmas |            103 |             127 |            170 |             211 |
| Lassoo               |            113 |             127 |            184 |             211 |

### Kingdom of Alabasta

With the members of [the Alabasta saga](one-piece-factions-alabasta.md), at the
end of both media 7 current and 2 former.

| Member | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------ | -------------: | --------------: | -------------: | --------------: |
| Pell   |            100 |               — |            167 |               — |
| Chaka  |            100 |               — |            167 |               — |

### Whitebeard Pirates

With Thatch, of [the Water Seven saga](one-piece-factions-water-seven.md), and
five members of [the Wano saga](one-piece-factions-wano.md), at the end of the
anime 4 current and 9 former; of the manga (chapter 1172) 4 and 9.

| Member         | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------------- | -------------: | --------------: | -------------: | --------------: |
| Portgas D. Ace |             95 |             483 |            159 |             574 |
| Edward Newgate |            151 |             485 |            234 |             576 |
| Marco          |            316 |             890 |            434 |             909 |
| Jozu           |            463 |               — |            556 |               — |
| Atmos          |            465 |               — |            556 |               — |
| Vista          |            462 |               — |            561 |               — |
| Blenheim       |            482 |               — |            573 |               — |

### Blackbeard Pirates

At the end of the anime 11 current and 0 former; of the manga (chapter 1172) 11
and 0.

| Member            | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ----------------- | -------------: | --------------: | -------------: | --------------: |
| Marshall D. Teach |            151 |               — |            234 |               — |
| Jesus Burgess     |            151 |               — |            234 |               — |
| Van Augur         |            151 |               — |            234 |               — |
| Doc Q             |            151 |               — |            234 |               — |
| Laffitte          |            151 |               — |            234 |               — |
| Shiryu            |            452 |               — |            549 |               — |
| Catarina Devon    |            484 |               — |            576 |               — |
| Vasco Shot        |            484 |               — |            576 |               — |
| San Juan Wolf     |            484 |               — |            576 |               — |
| Avalo Pizarro     |            484 |               — |            576 |               — |
| Aokiji            |            736 |               — |            793 |               — |

### Galley-La Company

With Zambai, of [the Water Seven saga](one-piece-factions-water-seven.md), for
chapter readers alone, at the end of the anime 4 current and 3 former; of the
manga (chapter 1172) 5 and 3.

| Member       | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------ | -------------: | --------------: | -------------: | --------------: |
| Lucci        |            230 |             244 |            326 |             345 |
| Kaku         |            231 |             244 |            326 |             345 |
| Kalifa       |            231 |             244 |            327 |             345 |
| Iceburg      |            231 |               — |            327 |               — |
| Paulie       |            232 |               — |            326 |               — |
| Peepley Lulu |            233 |               — |            328 |               — |
| Tilestone    |            238 |               — |            337 |               — |

### Cipher Pol 9

With Hattori, of [the Water Seven saga](one-piece-factions-water-seven.md), at
the end of the anime 1 current and 10 former; of the manga (chapter 1172) 1
and 10.

| Member    | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------- | -------------: | --------------: | -------------: | --------------: |
| Lucci     |            244 |             746 |            345 |             801 |
| Kaku      |            244 |             886 |            345 |             907 |
| Kalifa    |            244 |            1117 |            345 |            1083 |
| Blueno    |            244 |            1117 |            345 |            1083 |
| Spandam   |            250 |             746 |            360 |             801 |
| Nero      |            259 |             262 |            370 |             373 |
| Jabra     |            264 |            1117 |            385 |            1083 |
| Kumadori  |            264 |            1117 |            385 |            1083 |
| Fukurou   |            264 |            1117 |            385 |            1083 |
| Funkfreed |            285 |               — |            400 |               — |

### Five Elders

At the end of the anime 5 current and 1 former; of the manga (chapter 1172) 5
and 1.

| Member                | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------------------- | -------------: | --------------: | -------------: | --------------: |
| Jaygarcia Saturn      |           1105 |            1155 |           1073 |            1125 |
| Marcus Mars           |           1120 |               — |           1086 |               — |
| Topman Warcury        |           1120 |               — |           1086 |               — |
| Ethanbaron V. Nusjuro |           1120 |               — |           1086 |               — |
| Shepherd Ju Peter     |           1120 |               — |           1086 |               — |
| Figarland Garling     |           1155 |               — |           1125 |               — |

### Emperors

At the end of the anime 4 current and 3 former; of the manga (chapter 1172) 4
and 3.

| Member            | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ----------------- | -------------: | --------------: | -------------: | --------------: |
| Shanks            |            314 |               — |            432 |               — |
| Edward Newgate    |            314 |             485 |            432 |             576 |
| Marshall D. Teach |            570 |               — |            650 |               — |
| Kaido             |            739 |            1080 |            795 |            1053 |
| Charlotte Linlin  |            786 |            1080 |            831 |            1053 |
| Monkey D. Luffy   |           1080 |               — |           1053 |               — |
| Buggy             |           1080 |               — |           1053 |               — |

### Revolutionary Army

With Hack, of [the Dressrosa saga](one-piece-factions-dressrosa.md), and Ginny,
of [the Egghead saga](one-piece-factions-egghead.md), at the end of both media
14 current and 2 former.

| Member           | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ---------------- | -------------: | --------------: | -------------: | --------------: |
| Monkey D. Dragon |            314 |               — |            432 |               — |
| Emporio Ivankov  |            441 |               — |            539 |               — |
| Inazuma          |            441 |               — |            541 |               — |
| Bartholomew Kuma |            507 |             888 |            591 |             908 |
| Sabo             |            663 |               — |            731 |               — |
| Koala            |            663 |               — |            731 |               — |
| Belo Betty       |            880 |               — |            905 |               — |
| Morley           |            880 |               — |            905 |               — |
| Karasu           |            880 |               — |            905 |               — |
| Lindbergh        |            880 |               — |            905 |               — |
| Ahiru            |           1116 |               — |           1082 |               — |
| Ushiano          |           1116 |               — |           1082 |               — |
| Jiron            |           1116 |               — |           1082 |               — |
| Gambo            |           1116 |               — |           1082 |               — |

### Thriller Bark Pirates

With the members of
[the Thriller Bark saga](one-piece-factions-thriller-bark.md), at the end of the
anime 3 current and 12 former; of the manga (chapter 1172) 3 and 12.

| Member      | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ----------- | -------------: | --------------: | -------------: | --------------: |
| Perona      |            349 |               — |            455 |               — |
| Absalom     |            349 |             917 |            455 |             925 |
| Gecko Moria |            349 |               — |            455 |               — |

### Supernovas

At the end of the anime 11 current and 0 former; of the manga (chapter 1172) 11
and 0.

| Member          | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------------- | -------------: | --------------: | -------------: | --------------: |
| Monkey D. Luffy |            392 |               — |            498 |               — |
| Roronoa Zoro    |            392 |               — |            498 |               — |
| Trafalgar Law   |            392 |               — |            498 |               — |
| Eustass Kid     |            392 |               — |            498 |               — |
| Killer          |            392 |               — |            498 |               — |
| Scratchmen Apoo |            392 |               — |            498 |               — |
| Basil Hawkins   |            392 |               — |            498 |               — |
| X Drake         |            392 |               — |            498 |               — |
| Urouge          |            392 |               — |            498 |               — |
| Capone Bege     |            392 |               — |            498 |               — |
| Jewelry Bonney  |            392 |               — |            498 |               — |

### Kuja Pirates

With six members of [the Summit War saga](one-piece-factions-summit-war.md) and
Shakky, of [the Elbaph saga](one-piece-factions-elbaf.md), at the end of the
anime 9 current and 0 former; of the manga (chapter 1172) 8 and 1.

| Member          | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------------- | -------------: | --------------: | -------------: | --------------: |
| Boa Hancock     |            410 |               — |            516 |               — |
| Boa Sandersonia |            412 |               — |            521 |               — |
| Boa Marigold    |            412 |               — |            521 |               — |

### Big Mom Pirates

With Bobbin, of
[the Fish-Man Island saga](one-piece-factions-fish-man-island.md), and six
members of [the Whole Cake Island saga](one-piece-factions-whole-cake.md), at
the end of the anime 22 current and 2 former; of the manga (chapter 1172) 22
and 2.

| Member              | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------------- | -------------: | --------------: | -------------: | --------------: |
| Pekoms              |            571 |               — |            653 |               — |
| Baron Tamago        |            571 |               — |            653 |               — |
| Capone Bege         |            756 |             843 |            807 |             872 |
| Charlotte Pudding   |            786 |               — |            831 |               — |
| Charlotte Linlin    |            786 |               — |            831 |               — |
| Charlotte Brûlée    |            792 |               — |            834 |               — |
| Charlotte Perospero |            795 |               — |            834 |               — |
| Charlotte Cracker   |            796 |               — |            835 |               — |
| Charlotte Opera     |            806 |               — |            843 |               — |
| Charlotte Smoothie  |            812 |               — |            854 |               — |
| Charlotte Mont-d’Or |            811 |               — |            855 |               — |
| Charlotte Katakuri  |            825 |               — |            860 |               — |
| Charlotte Compote   |            831 |               — |            861 |               — |
| Charlotte Daifuku   |            826 |               — |            864 |               — |
| Charlotte Oven      |            827 |               — |            864 |               — |
| Streusen            |            830 |               — |            867 |               — |
| Amande              |            849 |               — |            877 |               — |

### Punk Hazard laboratory

With Brownbeard and Smiley, of
[the Dressrosa saga](one-piece-factions-dressrosa.md), at the end of the anime 0
current and 4 former; of the manga (chapter 1172) 0 and 4.

| Member       | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------ | -------------: | --------------: | -------------: | --------------: |
| Caesar Clown |            588 |             623 |            663 |             697 |
| Monet        |            587 |             599 |            664 |             673 |

### Donquixote Pirates

With Bellamy, of [the Skypiea saga](one-piece-factions-skypiea.md), and six
members of [the Dressrosa saga](one-piece-factions-dressrosa.md), at the end of
the anime 13 current and 7 former; of the manga (chapter 1172) 13 and 7.

| Member                | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------------------- | -------------: | --------------: | -------------: | --------------: |
| Baby 5                |            618 |             710 |            692 |             771 |
| Buffalo               |            618 |               — |            692 |               — |
| Donquixote Doflamingo |            618 |               — |            692 |               — |
| Trebol                |            629 |               — |            700 |               — |
| Diamante              |            632 |               — |            702 |               — |
| Señor Pink            |            635 |               — |            711 |               — |
| Machvise              |            635 |               — |            711 |               — |
| Violet                |            640 |             660 |            712 |             728 |
| Jora                  |            644 |               — |            714 |               — |
| Pica                  |            652 |               — |            722 |               — |
| Gladius               |            653 |               — |            723 |               — |
| Sugar                 |            663 |               — |            731 |               — |
| Donquixote Rosinante  |            704 |             704 |            768 |             768 |

### Cipher Pol 0

With Spandam and Hattori, of
[the Water Seven saga](one-piece-factions-water-seven.md), Maha and Guernica, of
[the Wano saga](one-piece-factions-wano.md), and Stussy, of
[the Whole Cake Island saga](one-piece-factions-whole-cake.md), at the end of
the anime 10 current and 2 former; of the manga (chapter 1172) 10 and 2.

| Member   | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------- | -------------: | --------------: | -------------: | --------------: |
| Lucci    |            746 |               — |            801 |               — |
| Kaku     |            886 |               — |            907 |               — |
| Kalifa   |           1117 |               — |           1083 |               — |
| Blueno   |           1117 |               — |           1083 |               — |
| Jabra    |           1117 |               — |           1083 |               — |
| Kumadori |           1117 |               — |           1083 |               — |
| Fukurou  |           1117 |               — |           1083 |               — |

### Tontatta Kingdom

With Wicca, of [the Dressrosa saga](one-piece-factions-dressrosa.md), at the end
of the anime 3 current and 0 former; of the manga (chapter 1172) 3 and 0.

| Member    | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------- | -------------: | --------------: | -------------: | --------------: |
| Leo       |            641 |               — |            711 |               — |
| Mansherry |            693 |               — |            755 |               — |

### Beasts Pirates

With Scratchmen Apoo, of
[the Summit War saga](one-piece-factions-summit-war.md), fifteen members of
[the Wano saga](one-piece-factions-wano.md), and Sheepshead, of
[the Whole Cake Island saga](one-piece-factions-whole-cake.md), at the end of
the anime 25 current and 3 former; of the manga (chapter 1172) 23 and 5.

| Member        | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------- | -------------: | --------------: | -------------: | --------------: |
| Kaido         |            739 |               — |            795 |               — |
| Jack          |            757 |               — |            809 |               — |
| Basil Hawkins |            894 |               — |            911 |               — |
| X Drake       |            894 |            1001 |            912 |             990 |
| Page One      |            923 |               — |            929 |            1148 |
| King          |            923 |               — |            935 |               — |
| Queen         |            930 |               — |            935 |               — |
| Ulti          |            982 |               — |            980 |            1146 |
| Who’s-Who     |            982 |               — |            980 |               — |
| Black Maria   |            982 |               — |            980 |               — |
| Sasaki        |            982 |               — |            980 |               — |

### Straw Hat Grand Fleet

With thirteen members of [the Dressrosa saga](one-piece-factions-dressrosa.md)
and four of [the Elbaph saga](one-piece-factions-elbaf.md), at the end of both
media 20 current and 0 former.

| Member          | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| --------------- | -------------: | --------------: | -------------: | --------------: |
| Bartolomeo      |            745 |               — |            800 |               — |
| Leo             |            745 |               — |            800 |               — |
| Monkey D. Luffy |           1086 |               — |           1058 |               — |

### Kozuki family

With Kin’emon and Kanjuro, of
[the Dressrosa saga](one-piece-factions-dressrosa.md), and eleven members of
[the Wano saga](one-piece-factions-wano.md), at the end of the anime 12 current
and 4 former; of the manga (chapter 1172) 12 and 4.

| Member      | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ----------- | -------------: | --------------: | -------------: | --------------: |
| Momonosuke  |            768 |               — |            817 |               — |
| Kozuki Toki |            963 |             963 |            966 |             966 |
| Tama        |           1083 |               — |           1056 |               — |

### Ninja-Pirate-Mink-Samurai Alliance

With Hyogoro, of [the Wano saga](one-piece-factions-wano.md), at the end of the
anime 3 current and 0 former; of the manga (chapter 1172) 3 and 0.

| Member  | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------- | -------------: | --------------: | -------------: | --------------: |
| Shinobu |            912 |               — |            930 |               — |
| Yamato  |           1007 |               — |            994 |               — |

### Nine Red Scabbards

With Kin’emon, of [the Dressrosa saga](one-piece-factions-dressrosa.md), and six
members of [the Wano saga](one-piece-factions-wano.md), at the end of the anime
7 current and 2 former; of the manga (chapter 1172) 7 and 2.

| Member  | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------- | -------------: | --------------: | -------------: | --------------: |
| Raizo   |            930 |               — |            935 |               — |
| Kanjuro |            936 |             977 |            939 |             974 |

### Kurozumi family

With Kanjuro, of [the Dressrosa saga](one-piece-factions-dressrosa.md), and
Kazenbo, of [the Wano saga](one-piece-factions-wano.md), at the end of the anime
2 current and 3 former; of the manga (chapter 1172) 2 and 3.

| Member             | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| ------------------ | -------------: | --------------: | -------------: | --------------: |
| Kurozumi Orochi    |            931 |            1075 |            935 |            1048 |
| Kurozumi Higurashi |            970 |             974 |            969 |             972 |
| Kurozumi Semimaru  |            970 |               — |            969 |               — |

### Cross Guild

With the members of [the East Blue saga](one-piece-factions-east-blue.md) and
Mr. 3, of [the Alabasta saga](one-piece-factions-alabasta.md), at the end of
both media 9 current and 0 former.

| Member         | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------------- | -------------: | --------------: | -------------: | --------------: |
| Buggy          |           1083 |               — |           1056 |               — |
| Dracule Mihawk |           1083 |               — |           1056 |               — |
| Crocodile      |           1083 |               — |           1056 |               — |
| Mr. 1          |           1086 |               — |           1058 |               — |

### Knights of God

With Garling, of [the Egghead saga](one-piece-factions-egghead.md), and Shamrock
and Harald, of [the Elbaph saga](one-piece-factions-elbaf.md), at the end of the
anime 4 current and 1 former; of the manga (chapter 1172) 4 and 2.

| Member               | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter |
| -------------------- | -------------: | --------------: | -------------: | --------------: |
| Gunko                |           1166 |               — |           1137 |               — |
| Shepherd Sommers     |           1170 |               — |           1143 |               — |
| Rimoshifu Killingham |           1170 |               — |           1143 |               — |

## Left out

Every character is read against every group since #2420. Whoever carries no tag
at any bookmark, by reason, each with the detail in their saga's inventory:

- **A shop, a house or a job, no group**: Makino, Zeff, Carne, Patty, Kaya,
  Merry, Kureha, Hiluluk, Camie, Pappag, Disco, Haredas, Shyarly, Den, Gatz,
  Chimney, Tsuru of the tea house.
- **Residents, villagers and their officers**: Rika, Boodle, Nojiko, Genzo,
  Toto, Conis, Pagaya, Tonjit, Heracles, Iscat, Colon.
- **On their own or in a pair**: Gaimon, Johnny, Yosaku, Jean Ango, Spartan,
  Rock and Scotch, Urashima, Biblo.
- **Animals, weapons and other beings**: Chouchou, the Lord of the Coast,
  Hasami, Pierre, Su, Nola, Surume, Ucy, Zunesha, Emet, Cerberus, Ragnir.
- **A crew or a gang no synopsis names**: Higuma, Roshio, Doma, Whitey Bay,
  Little Oars Jr., Demalo Black, Joy Boy.
- **Kin or a pupil of someone, with no group of their own**: Kuina, Rouge, Lami,
  Pound, Mocha, Toko.
- **Already former when they are told**: Gan Fall, Gedatsu, Spandine, Jarul,
  Jorul.
- **A second record of someone who has the tag**: Komurasaki, Tenguyama Hitetsu.
- **No group told**: Noland, whose kingdom has no page here; Im, on the Empty
  Throne; Lili, still `missing` at chapter 1172.

The Ninja-Pirate-Mink-Samurai Alliance has three members tagged out of some
thirty-five:
[the exact list](one-piece-factions-whole-cake.md#the-alliance-one-pass-before-2008)
is due before #2008.

### Under fog in one faction alone

Six people's records open in two factions at once. Each is covered on the page
of the faction that opens last, and never counted on the other:

| Character            | Opens     | Covered on            | Shown under fog       | Never counted on          |
| -------------------- | --------- | --------------------- | --------------------- | ------------------------- |
| Crocodile            | 92 / 155  | Baroque Works         | 64–91 / 107–154       | Warlords                  |
| Donquixote Rosinante | 704 / 768 | Donquixote Pirates    | 618–703 / 692–767     | Marines                   |
| Charlotte Linlin     | 786 / 831 | Charlotte family      | 763–785 / 812–830     | Emperors, Big Mom Pirates |
| Gecko Moria          | 349 / 455 | Thriller Bark Pirates | never, same threshold | Warlords                  |
| Boa Hancock          | 410 / 516 | Kuja Pirates          | never, same threshold | Warlords                  |
| Kaido                | 739 / 795 | Beasts Pirates        | never, same threshold | Emperors                  |

A tile prints a threshold and no name, so it says only that some member's record
opens there. Crocodile's does not say that he is the head, or a Warlord: the
ranks page prints a seat of an unmet holder with no threshold and no handle, and
the Warlords' page does not count him. None of the three gives anyone away.

### Lists that mislead as they stand

To settle before the pages open (#2008):

- **Donquixote Pirates**: Doflamingo and his officers stay current after the
  crew's fall and their arrest (746 / 801).
- **Beasts Pirates** and **Big Mom Pirates**: Kaido and Linlin stay current
  after "fell at Wano" (1080 / 1053).
- **Ninja-Pirate-Mink-Samurai Alliance**: its members stay current after the
  battle it was made for is won (chapter 1050), with no later text.
- **World Government**: neither the Five Elders nor Cipher Pol is listed.
- **Baroque Works**: Robin's and Vivi's past in it is not listed.
- **Cipher Pol 9**: from 1117 / 1083 its one current member is Funkfreed,
  Spandam's sword. The wiki's infobox puts him in CP0 with no scene, and dates
  nothing of his after the time skip, so he has no later text.
- **Beasts Pirates and Marines**: X Drake's seat keeps him in the first after
  his text says SWORD, from 957 / 956 to 1001 / 990.

## Texts changed

- Perona and Absalom: at 343 / 452 "Thriller Bark" alone, tagged `independent`;
  from 349 / 455 the Thriller Bark Pirates, as Hogback already had.
- Orochi: at 921 / 927 "Shogun of Wano", tagged `independent`; from 931 / 935
  the Kurozumi family.
- Gold Roger's log says neither who executes him nor that the age takes his
  name: the World Government is named at 52 / 98.
- Alvida: her step with Buggy is pinned at chapter 98, where the manga says who
  she is. It opened a chapter early.
- Iceburg, Paulie, Peepley Lulu and Tilestone: tagged `galley-la`.
- Kalifa and Blueno: Cipher Pol 0 from 1117 / 1083, their seats in Cipher Pol 9
  emptied there.
- Laffitte: both his steps tagged `blackbeard-pirates`.
- Leo: from 745 / 800 the Tontatta Kingdom and the Grand Fleet, both tagged.
- Tama: from 1083 / 1056 `kozuki-family`, which her text names.
- Inazuma: the step of episode 441 pinned at chapter 541.
- The Going Merry's first fate is pinned at chapter 41, her record's: the flag
  stage of 18 / 42 would have moved it a chapter later.
- Shinobu, Hyogoro, Yamato and Kanjuro's tie to Orochi: the alliance's new name,
  or no name.

The new gates are anchors of the chapter table, which now reads chapter 99 as
episode 51 (it was 49) and moves a few others. Five entries with no chapter of
their own open earlier for a chapter reader, all at or after the chapter that
tells them: Ryokugyu's fruit (1056, told by 1054) and Shanks's step (1056, told
at 1055), Robin's and Clover's stories of Ohara (396, told by 396), Sakazuki's
step (659, told by 658). The alliance's gate opens two stories of episodes 769
and 772 at chapter 820 instead of 825: Robin's red Poneglyph (told by 818) and
Nekomamushi's voyage with Roger (told at 820).

## Drawings

One object or emblem each, in `src/data/series/one-piece/art/factions.ts`
(#2007). An emblem first seen after the record's gate is a dated stage, with one
exception: the Kuja Pirates open at 410 / 516, where Hancock's text names the
crew, and the wiki dates the ship that flies their flag to episode 415, so an
anime reader sees it five episodes early. For the Donquixote Pirates' flag the
wiki gives a chapter and no episode. No faces, no lettering, and no member's
mark on the Emperors, the Warlords, the Supernovas and Cipher Pol 9. The shapes
come from the wiki's text and its source notes, and from descriptions of its
pictures; no frame or page was copied. "Seen" is episode / chapter. A grade of B
is legible at tile size and leans on the name.

Compared with the wiki's picture by the orchestrator on 2026-12-26, for every
drawing the wiki has a picture of: they hold, but for the Kurozumi family's
crest: its picture shows five fat petals, flat along the pentagon and cut into
three lobes by two short notches, with no veins. Redrawn from the orchestrator's
description, in the site's own strokes; no picture was copied. The orchestrator
looked at the new drawing beside the picture the same day: it matches.

| Faction                            | Object                                |              Seen | Wiki file or section                                       | Grade |
| ---------------------------------- | ------------------------------------- | ----------------: | ---------------------------------------------------------- | ----- |
| Red Hair Pirates                   | The flag                              |             4 / 1 | Red Hair Pirates' Original Jolly Roger                     | A     |
| Marines                            | The boat Koby built                   |             — / 2 | Chapter 2, Koby                                            | B     |
| Straw Hat Pirates                  | Hat on three swords                   |             3 / 6 | —                                                          | B     |
| Buggy Pirates                      | The flag                              |             5 / 9 | Buggy Pirates, Jolly Roger                                 | A     |
| Seven Warlords of the Sea          | Seven shadows in a row                |           31 / 69 | Shadowed Seven Warlords of the Sea.png                     | B     |
| World Government                   | Scaffold and the executioners' swords |           52 / 98 | Loguetown Execution Platform.png                           | B     |
| Baroque Works                      | Tankard before two pistols            |          64 / 107 | —                                                          | B     |
| Kingdom of Alabasta                | Princess on her duck                  |          65 / 110 | —                                                          | B     |
| Whitebeard Pirates                 | The flag, as on Ace's back            |          94 / 157 | Whitebeard Pirates, Jolly Roger                            | A     |
| Blackbeard Pirates                 | Laffitte's hat and cane               |         151 / 234 | Laffitte, Appearance                                       | A     |
| Galley-La Company                  | Hull and crane                        |         230 / 324 | Dock 1 Infobox.png, Galley-La Company Infobox.png          | A     |
| Cipher Pol 9                       | Bull and skull masks                  | 243–244 / 343–345 | —                                                          | B     |
| Five Elders                        | Armchair, papers, Den Den Mushi       |         277 / 395 | Five Elders Listening to Clover.png, Room of Authority.png | B     |
| Emperors                           | Chart with four ships                 |         314 / 432 | Garp Speaks About the Four Emperors.png                    | B     |
| Revolutionary Army                 | Fallen crown                          |         314 / 432 | —                                                          | B     |
| Thriller Bark Pirates              | The flag                              |         343 / 449 | Thriller Bark's Jolly Roger.png                            | A     |
| Supernovas                         | Eleven blank posters                  |         392 / 498 | —                                                          | B     |
| Kuja Pirates                       | The flag                              |         415 / 516 | Kuja Pirates, Jolly Roger                                  | A     |
| Big Mom Pirates                    | The flag                              |         571 / 651 | Big Mom Pirates, Jolly Roger                               | A     |
| Punk Hazard laboratory             | Protective suit                       |         580 / 656 | Punk Hazard Hazmat Men.png                                 | A     |
| Donquixote Pirates                 | The flag                              |           — / 223 | Donquixote Pirates' Jolly Roger.png                        | A     |
| Cipher Pol 0                       | Curled white hat, mask, coat          |         635 / 705 | CP0 Infobox.png                                            | A     |
| Tontatta Kingdom                   | Round houses under flowers            |         641 / 711 | Tontatta Kingdom Infobox.png                               | A     |
| Beasts Pirates                     | The flag                              |         739 / 795 | Beasts Pirates' Jolly Roger.png                            | A     |
| Straw Hat Grand Fleet              | Seven cups and a large one            |         745 / 800 | Synopses only; no picture seen                             | A     |
| Kozuki family                      | Samurai from behind                   |         767 / 816 | —                                                          | B     |
| Ninja-Pirate-Mink-Samurai Alliance | Star, cutlass, paw and sword          |         772 / 820 | The name itself                                            | B     |
| Nine Red Scabbards                 | Nine sheathed swords                  |         927 / 932 | The name itself                                            | A     |
| Kurozumi family                    | The crest                             |         892 / 909 | Kurozumi Family, Crest                                     | A     |
| Cross Guild                        | Captain's hat, hook and black sword   |       1083 / 1056 | Cross Guild Poster.png                                     | B     |
| Knights of God                     | Armoured knight from behind           |       1117 / 1083 | Knights of God, text                                       | B     |

The boat is chapter 2's alone, and the wiki does not say how it looks. Episode 1
shows the gull, so an anime reader has the stage from the start. It is filed
once a medium, and a visitor with no bookmark keeps the boat.

Stages:

| Faction             | Object                      |        From | Grade |
| ------------------- | --------------------------- | ----------: | ----- |
| Marines             | Uniform shirt with the gull |       1 / 3 | A     |
| Red Hair Pirates    | The flag, jaw closed        | 1081 / 1054 | A     |
| Straw Hat Pirates   | The flag                    |     18 / 42 | A     |
| World Government    | The flag                    |   278 / 398 | A     |
| Baroque Works       | Winged skull                |    95 / 159 | A     |
| Kingdom of Alabasta | The flag                    |    79 / 130 | A     |
| Blackbeard Pirates  | The flag                    |   152 / 235 | A     |
| Revolutionary Army  | The flag                    |   880 / 904 | A     |
| Kozuki family       | The crest                   |   768 / 817 | A     |

The Cross Guild's own mark is not a stage: it was made public in March 2024,
outside the story. The plain triangular flag of the Revolutionary Army (510
/ 593) is not drawn. The crescent on the ankles of the Kozuki's supporters (911
/ 920) is the family's on the wiki, not the alliance's, and is not drawn.

Each first drawing was read with one question: does the object tie the group to
someone or something the reader has not been told belongs to it? One did. The
Blackbeard Pirates were a pie, an apple and a rifle, the things of the men met
in Mock Town, whom the story ties to the crew only at 152 / 235. The other
objects belong to a scene at or before the gate, or to people named with the
group there; the Emperors, the Warlords and the Supernovas carry no mark at all.

## Unverified

- The balloons, captions and spoken lines behind every gate.
- The gates marked in doubt above.
- The members' steps, beyond the reading of their texts.
