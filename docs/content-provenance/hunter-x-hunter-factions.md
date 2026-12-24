# Hunter x Hunter's factions (#2020, #2021)

The eleven records in `src/data/series/hunter-x-hunter/records/factions.ts`, the
tags on the affiliation entries that name their members, and their drawings.
Read through the English Hunter x Hunter MediaWiki API at the revisions linked
below, on 2026-12-24. Manga and the 2011 anime only. No manga page, licensed
anime frame or wiki image was viewed: the wiki's image host answers with a
browser check.

## Rulings (owner, 2026-12-24)

- Eleven factions, no others. The six without a body on the ranks page get none.
- A member is tagged, or holds a seat. A seat lost, a later entry without the
  tag or a death makes a former member; `presumed-dead` moves nobody.
- The Hunter Association's members are those whose affiliation names it, or who
  hold one of its seats. A licence alone is no membership.
- The Zoldycks' butlers are members; the gatekeeper, the groundskeeper and the
  guard dog are not. Killua and Illumi are members by their seats.
- The Ten Dons have no member. The Shadow Beasts are a faction of their own.

## Gates

A gate is the first scene that names the group out loud. Where a body of power
opens at the same point, the two agree (`src/data/factions.test.ts`), and no
gate of the ranks page moved.

| Faction            | Episode | Chapter | Scene                                                                                            | Pages read                                                                                                                                            |
| ------------------ | ------: | ------: | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phantom Troupe     |       1 |       2 | Kurapika tells the captain that he wants to catch the Troupe. Ranks gate.                        | [Chapter 2](https://hunterxhunter.fandom.com/index.php?oldid=424750), [Episode 1 (2011)](https://hunterxhunter.fandom.com/index.php?oldid=417858)     |
| Hunter Association |       6 |      12 | The Association's airship stops the Second Phase, with Chairman Netero aboard. Ranks gate.       | [Chapter 12](https://hunterxhunter.fandom.com/index.php?oldid=415985), [Episode 6 (2011)](https://hunterxhunter.fandom.com/index.php?oldid=416391)    |
| Zoldyck family     |      22 |      39 | On the way to Kukuroo Mountain Gon and the others are told of the family who own it. Ranks gate. | [Chapter 39](https://hunterxhunter.fandom.com/index.php?oldid=416148), [Episode 22 (2011)](https://hunterxhunter.fandom.com/index.php?oldid=416397)   |
| Nostrade family    |      41 |      71 | Neon arrives in the city with her bodyguards: her own gate, the latest safe point.               | [Chapter 71](https://hunterxhunter.fandom.com/index.php?oldid=400717), [Episode 41 (2011)](https://hunterxhunter.fandom.com/index.php?oldid=416410)   |
| Ten Dons           |      43 |      74 | Uvogin tells Chrollo of them on the phone. Ranks gate of the body.                               | [Chapter 74](https://hunterxhunter.fandom.com/index.php?oldid=416162), [Episode 43 (2011)](https://hunterxhunter.fandom.com/index.php?oldid=416412)   |
| Shadow Beasts      |      43 |      74 | The same call: one of them emptied the vault.                                                    | [Chapter 74](https://hunterxhunter.fandom.com/index.php?oldid=416162), [Episode 43 (2011)](https://hunterxhunter.fandom.com/index.php?oldid=416412)   |
| Chimera Ants       |      77 |     187 | Kite's team learn that the severed leg looks like a Chimera Ant Queen's. Ranks gate.             | [Chapter 187](https://hunterxhunter.fandom.com/index.php?oldid=383204), [Episode 77 (2011)](https://hunterxhunter.fandom.com/index.php?oldid=416442)  |
| Zodiacs            |     136 |     318 | In his video message Netero leaves the election's details to them.                               | [Chapter 318](https://hunterxhunter.fandom.com/index.php?oldid=385339), [Episode 136 (2011)](https://hunterxhunter.fandom.com/index.php?oldid=419174) |
| Xi-Yu Family       |       — |     371 | Three men on the ship explain Kakin's three Mafia families to the Troupe. Manga only.            | [Chapter 371](https://hunterxhunter.fandom.com/index.php?oldid=421605), [Xi-Yu Family](https://hunterxhunter.fandom.com/index.php?oldid=426556)       |
| Heil-Ly Family     |       — |     371 | The same scene.                                                                                  | [Chapter 371](https://hunterxhunter.fandom.com/index.php?oldid=421605), [Heil-Ly Family](https://hunterxhunter.fandom.com/index.php?oldid=426546)     |
| Cha-R Family       |       — |     371 | The same scene.                                                                                  | [Chapter 371](https://hunterxhunter.fandom.com/index.php?oldid=421605), [Cha-R Family](https://hunterxhunter.fandom.com/index.php?oldid=426543)       |

### Owner checks on the gates

- **Nostrade family.** The wiki's group page gives chapter 70 as its debut, in
  the same episode. No line that says the name was found there, so 71 stays.
- **Heil-Ly and Cha-R families.** At chapter 371 the wiki quotes the answer
  about the Xi-Yu. For the other two its notes on the same chapter list the
  prince behind each family, and the group pages say "Chapter 371 (Mentioned)";
  which balloon names them was not checked. The later certain point is 377,
  where a report says which family runs each tier.
- **Chimera Ants.** In episode 76 Kite calls a stray insect a Chimera Ant. The
  species' name is said there before the group's gate; the ranks page's gate, 77
  / 187, was kept.

## Members

Computed from the archive with `factionMembers`. "Joins" is where the reader
first sees the member on the faction's page, so never before either record
opens; "Leaves" is where they become a former member. A dash means that the
medium does not tell it.

### Phantom Troupe

At the end of the anime 11 current and 3 former; of the manga (chapter 420) 10
and 5.

| Member    | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter | Note                                        |
| --------- | -------------: | --------------: | -------------: | --------------: | ------------------------------------------- |
| Hisoka    |             32 |              72 |             55 |             119 | His seat alone; his text says "fake member" |
| Machi     |             41 |               — |             71 |               — |                                             |
| Shizuku   |             42 |               — |             72 |               — |                                             |
| Uvogin    |             43 |              47 |             74 |              84 |                                             |
| Feitan    |             43 |               — |             74 |               — |                                             |
| Franklin  |             44 |               — |             76 |               — |                                             |
| Nobunaga  |             45 |               — |             77 |               — |                                             |
| Phinks    |             45 |               — |             78 |               — |                                             |
| Shalnark  |             46 |               — |             79 |             357 |                                             |
| Pakunoda  |             49 |              58 |             90 |             119 |                                             |
| Kortopi   |             53 |               — |            100 |             357 |                                             |
| Chrollo   |             54 |               — |             71 |               — |                                             |
| Bonolenov |             55 |               — |            108 |               — |                                             |
| Kalluto   |             72 |               — |            170 |               — | Stays in the Zoldyck family too             |
| Illumi    |              — |               — |            377 |               — | Manga only, chapter 377                     |

### Hunter Association

At the end of the anime 35 current and 4 former; of the manga (chapter 420) 44
and 6.

| Member              |     Joins, episode | Leaves, episode |      Joins, chapter | Leaves, chapter | Note                                     |
| ------------------- | -----------------: | --------------: | ------------------: | --------------: | ---------------------------------------- |
| Satotz              |                  6 |               — |                  12 |               — |                                          |
| Menchi              |                  6 |               — |                  12 |               — |                                          |
| Buhara              |                  6 |               — |                  12 |               — |                                          |
| Netero              |                  6 |             126 |                  12 |             298 |                                          |
| Lippo               |                  8 |               — |                  17 |               — |                                          |
| Togari              | 10, already former |               — |                   — |               — |                                          |
| Khara               |                 14 |               — |                  23 |               — |                                          |
| Gon Freecss         |                 21 |               — |                  37 |               — |                                          |
| Leorio Paradinight  |                 21 |               — |                  37 |               — |                                          |
| Kurapika            |                 21 |               — |                  37 |               — |                                          |
| Hisoka              |                 21 |               — |                  37 |               — |                                          |
| Hanzo               |                 21 |               — |                  37 |               — |                                          |
| Pokkle              |                 21 |               — |                  37 |             198 |                                          |
| Gittarackur         |                 21 |               — |                  37 |               — | Illumi’s disguise is a record of its own |
| Illumi              |                 21 |               — |                  37 |               — |                                          |
| Ging Freecss        |                 37 |               — |                  66 |               — |                                          |
| Biscuit Krueger     |                 63 |               — |                 138 |               — |                                          |
| Killua              |                 66 |               — |                 148 |               — |                                          |
| Morel               |                 86 |               — |                 199 |               — |                                          |
| Knov                |                 86 |               — |                 200 |               — |                                          |
| Beans               |                137 |               — |                 319 |               — |                                          |
| Botobai Gigante     |                137 |               — |                 319 |               — |                                          |
| Cheadle Yorkshire   |                137 |               — |                 319 |               — |                                          |
| Cluck               |                137 |               — |                 320 |               — |                                          |
| Ginta               |                137 |               — |                 320 |               — |                                          |
| Kanzai              |                137 |               — |                 320 |               — |                                          |
| Pyon                |                137 |               — |                 320 |               — |                                          |
| Gel                 |                137 |               — |                 321 |               — |                                          |
| Pariston Hill       |                137 |               — |                 321 |               — |                                          |
| Saiyu               |                137 |               — |                 321 |               — |                                          |
| Mizaistom Nana      |                137 |               — |                 326 |               — |                                          |
| Saccho Kobayakawa   |                137 |               — |                 326 |               — |                                          |
| Bushidora Ambitious |                141 |             143 |                 326 |             329 |                                          |
| Cutie Beauty        |                141 |               — |                 326 |               — |                                          |
| Ickshonpe Katocha   |                141 |               — |                 326 |               — |                                          |
| Linne Horsdoeuvre   |                141 |               — |                 326 |               — |                                          |
| Loupe Highland      |                141 |               — |                 326 |               — |                                          |
| Sanbica Norton      |                141 |               — |                 326 |               — |                                          |
| Teradein Neutral    |                141 |             143 |                 326 |             330 |                                          |
| Jeitsari            |                  — |               — |                 121 |               — | Manga only                               |
| Tokarine            |                  — |               — |                 359 |               — |                                          |
| Sayird              |                  — |               — |                 360 |               — |                                          |
| Bill                |                  — |               — |                 360 |               — |                                          |
| Kurton              |                  — |               — | 361, already former |               — |                                          |
| Belerainte          |                  — |               — |                 370 |               — |                                          |
| Giuliano            |                  — |               — |                 372 |               — |                                          |
| Theta               |                  — |               — |                 374 |               — |                                          |
| Keeney              |                  — |               — |                 381 |             383 |                                          |
| Ridge               |                  — |               — |                 383 |               — |                                          |
| Salkov              |                  — |               — |                 386 |               — |                                          |
| Scairt              |                  — |               — |                 389 |               — |                                          |

### Zoldyck family

At the end of the anime 12 current and 3 former; of the manga (chapter 420) 13
and 3.

| Member         |      Joins, episode | Leaves, episode |      Joins, chapter | Leaves, chapter | Note                                             |
| -------------- | ------------------: | --------------: | ------------------: | --------------: | ------------------------------------------------ |
| Killua         |                  22 |               — |                  39 |               — | Seat                                             |
| Illumi         |                  22 |               — |                  39 |               — | Seat                                             |
| Milluki        |                  23 |               — |                  42 |               — |                                                  |
| Canary         |                  24 |               — |                  42 |               — |                                                  |
| Zeno           |                  24 |               — |                  42 |               — | The job for the Ten Dons is a job, no membership |
| Kalluto        |                  24 |               — |                  42 |               — |                                                  |
| Silva          |                  24 |               — |                  95 |               — |                                                  |
| Gotoh          |                  25 |             142 |                  43 |             327 |                                                  |
| Alluka Zoldyck |                 138 |               — |                 321 |               — |                                                  |
| Mitsuba        | 138, already former |               — | 322, already former |               — |                                                  |
| Kasuga         | 138, already former |               — | 322, already former |               — |                                                  |
| Yasuha         |                 139 |               — |                 323 |               — |                                                  |
| Tsubone        |                 140 |               — |                 324 |               — |                                                  |
| Amane          |                 140 |               — |                 324 |               — |                                                  |
| Hishita        |                 143 |               — |                 329 |               — |                                                  |
| Zigg Zoldyck   |                   — |               — |                 344 |               — |                                                  |

### Nostrade family

At the end of the anime 6 current and 5 former; of the manga (chapter 420) 4
and 7.

| Member           | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter | Note                               |
| ---------------- | -------------: | --------------: | -------------: | --------------: | ---------------------------------- |
| Kurapika         |             41 |               — |             71 |               — | Still their underboss in the manga |
| Melody           |             41 |               — |             71 |             350 | Guards Kacho from 350              |
| Basho            |             41 |               — |             71 |             350 | Guards a prince from 350           |
| Baise            |             41 |              43 |             71 |              73 |                                    |
| Squala           |             41 |              56 |             71 |             112 |                                    |
| Shachmono Tocino |             41 |              43 |             71 |              73 |                                    |
| Dalzollene       |             41 |              45 |             71 |              78 |                                    |
| Neon Nostrade    |             41 |               — |             71 |               — |                                    |
| Ivlenkov         |             42 |              43 |             72 |              73 |                                    |
| Linssen          |             42 |               — |             72 |               — |                                    |
| Light Nostrade   |             46 |               — |             79 |               — |                                    |

### Shadow Beasts

At the end of the anime 1 current and 4 former; of the manga (chapter 420) 1
and 4.

| Member    |     Joins, episode | Leaves, episode |     Joins, chapter | Leaves, chapter | Note |
| --------- | -----------------: | --------------: | -----------------: | --------------: | ---- |
| Worm      |                 43 |              45 |                 75 |              89 |      |
| Rabid Dog |                 43 |              44 |                 75 |              76 |      |
| Porcupine |                 44 |              45 | 76, already former |               — |      |
| Leech     | 44, already former |               — | 76, already former |               — |      |
| Owl       |                 45 |               — |                 77 |               — |      |

### Chimera Ants

At the end of the anime 1 current and 15 former; of the manga (chapter 420) 4
and 18.

| Member            |     Joins, episode | Leaves, episode |      Joins, chapter | Leaves, chapter | Note                                                |
| ----------------- | -----------------: | --------------: | ------------------: | --------------: | --------------------------------------------------- |
| Chimera Ant Queen |                 77 |              92 |                 187 |             215 |                                                     |
| Cheetu            |            79, 100 |         92, 117 |            192, 235 |        216, 278 | Leaves the nest, comes back into the King’s service |
| Rammot            |                 79 |              94 |                 192 |             219 |                                                     |
| Yunju             |                 79 |              82 | 193, already former |               — |                                                     |
| Zazan             |                 84 |              97 |                 189 |             229 |                                                     |
| Neferpitou        |                 84 |             131 |                 198 |             307 |                                                     |
| Shaiapouf         |                 86 |             135 |                 202 |             314 |                                                     |
| Menthuthuyoupi    |                 86 |             133 |                 202 |             310 |                                                     |
| Colt              |                 92 |               — |                 214 |               — | Seat                                                |
| Meruem            |                 92 |             135 |                 215 |             318 |                                                     |
| Pell              | 96, already former |               — |                   — |               — |                                                     |
| Meleoron          |                 98 |             102 |                 241 |             242 | Allies with Gon                                     |
| Flutter           |                100 |             110 |                 235 |             262 |                                                     |
| Welfin            |                104 |             136 |                 246 |             315 |                                                     |
| Bloster           |                104 |             136 |                 246 |             315 |                                                     |
| Hagya             |                106 |             107 |                 192 |             254 | Leaves and comes back in the manga alone            |
| Peggy             |                  — |               — |                 189 |             213 |                                                     |
| Pike              |                  — |               — |                 190 |             228 |                                                     |
| Baro              |                  — |               — | 195, already former |               — |                                                     |
| Baital            |                  — |               — |                 205 |               — |                                                     |
| Bihorn            |                  — |               — |                 227 |               — |                                                     |
| Remora            |                  — |               — |                 238 |               — |                                                     |
| Ikalgo            |                  — |               — |                 238 |             241 | In the anime he is met as he leaves                 |

### Zodiacs

At the end of the anime 12 current and 0 former; of the manga (chapter 420) 12
and 2.

| Member             | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter | Note                  |
| ------------------ | -------------: | --------------: | -------------: | --------------: | --------------------- |
| Ging Freecss       |            137 |               — |            319 |             340 | Leaves with Pariston  |
| Botobai Gigante    |            137 |               — |            319 |               — |                       |
| Cheadle Yorkshire  |            137 |               — |            319 |               — |                       |
| Cluck              |            137 |               — |            320 |               — |                       |
| Ginta              |            137 |               — |            320 |               — |                       |
| Kanzai             |            137 |               — |            320 |               — |                       |
| Pyon               |            137 |               — |            320 |               — |                       |
| Gel                |            137 |               — |            321 |               — |                       |
| Pariston Hill      |            137 |               — |            321 |             340 |                       |
| Saiyu              |            137 |               — |            321 |               — |                       |
| Mizaistom Nana     |            137 |               — |            326 |               — |                       |
| Saccho Kobayakawa  |            137 |               — |            326 |               — |                       |
| Leorio Paradinight |              — |               — |            343 |               — | Takes the Boar’s seat |
| Kurapika           |              — |               — |            343 |               — | Takes the Rat’s seat  |

### Xi-Yu Family

At the end of the anime 0 current and 0 former; of the manga (chapter 420) 4
and 3.

| Member          | Joins, episode | Leaves, episode |      Joins, chapter | Leaves, chapter | Note |
| --------------- | -------------: | --------------: | ------------------: | --------------: | ---- |
| Hinrigh         |              — |               — |                 378 |               — |      |
| Onior           |              — |               — |                 378 |               — |      |
| Zakuro Custard  |              — |               — |                 390 |               — |      |
| Lynch Fullbokko |              — |               — |                 390 |             405 |      |
| Misha Hao       |              — |               — | 392, already former |               — |      |
| Connelly        |              — |               — |                 393 |               — |      |
| Tassi           |              — |               — | 394, already former |               — |      |

### Heil-Ly Family

At the end of the anime 0 current and 0 former; of the manga (chapter 420) 16
and 2.

| Member         | Joins, episode | Leaves, episode |      Joins, chapter | Leaves, chapter | Note                                                   |
| -------------- | -------------: | --------------: | ------------------: | --------------: | ------------------------------------------------------ |
| Luini          |              — |               — |                 378 |             393 |                                                        |
| Morena         |              — |               — |                 378 |               — |                                                        |
| Cashew         |              — |               — |                 379 |               — |                                                        |
| Tevelares      |              — |               — |                 391 |               — |                                                        |
| Quorolle       |              — |               — |                 391 |               — |                                                        |
| Padaille       |              — |               — | 391, already former |               — |                                                        |
| Daemon         |              — |               — |                 393 |               — |                                                        |
| Gelato         |              — |               — |                 393 |               — |                                                        |
| Perigord       |              — |               — |                 393 |               — |                                                        |
| Bille          |              — |               — |                 393 |               — |                                                        |
| Voconte        |              — |               — |                 393 |               — |                                                        |
| Matvere        |              — |               — |                 393 |               — |                                                        |
| Terebellum     |              — |               — |                 394 |               — |                                                        |
| Chiffon Toto   |              — |               — |                 394 |               — |                                                        |
| Montblanc Toto |              — |               — |                 394 |               — |                                                        |
| Sodom          |              — |               — |                 394 |               — |                                                        |
| Yokotani       |              — |               — |                 394 |               — |                                                        |
| Borksen        |              — |               — |                 410 |               — | Forced in: she joins only when the conditions are told |

### Cha-R Family

At the end of the anime 0 current and 0 former; of the manga (chapter 420) 6
and 0.

| Member     | Joins, episode | Leaves, episode | Joins, chapter | Leaves, chapter | Note |
| ---------- | -------------: | --------------: | -------------: | --------------: | ---- |
| Sun-bin    |              — |               — |            377 |               — |      |
| Brocco Li  |              — |               — |            378 |               — |      |
| Ken'i Wang |              — |               — |            379 |               — |      |
| Ittoku     |              — |               — |            379 |               — |      |
| Tsudonke   |              — |               — |            380 |               — |      |
| Tajao      |              — |               — |            384 |               — |      |

### Ten Dons

No member. No Don is named, and
[their own inventory](hunter-x-hunter-ten-dons.md) says why the seats have no
holder.

## Left out

| Who                                                       | Reason                                                                              |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| The Hunter Exam's applicants, and Masta                   | Their text names the exam, not the Association                                      |
| Satotz before 12 / 6, Menchi and Buhara before 12 (manga) | The Association is not named yet; their first line now says "Hunter Exam, examiner" |
| Zebro, Mike, Seaquant                                     | The Zoldycks' gatekeeper, guard dog and groundskeeper (owner)                       |
| Nanika                                                    | No text names the family for her                                                    |
| Eliza                                                     | Attends Neon; her text does not name the family                                     |
| Hisoka, as a tagged Troupe member                         | "Fake member"; his seat covers him                                                  |
| Knuckle, Shoot, Palm                                      | Told as Netero's team or as someone's pupils, not as the Association's              |
| Kite, Kurt and Reina                                      | Their lives as humans, or after the nest, name no group                             |
| Gyro                                                      | He is told of as an ant that has already left the Queen                             |
| Taragetter                                                | His text names Welfin's squad                                                       |
| Zeno and Silva with the Ten Dons                          | Hired for one job                                                                   |
| Beyond's expedition, the princes' other guards            | Their text names the expedition or the prince                                       |
| Zenji                                                     | "Mafia", no family                                                                  |

A text that names a faction without being tagged is listed in `NAMED_ONLY` of
`src/server/archive/hunterFactions.test.ts`; any other fails.

## Texts changed

- Satotz, Menchi and Buhara: a first step without the Association's name, then
  the Association from 6 / 12.
- Meleoron: a new step at 102 / 242, when he and Gon agree to fight the King
  together; before, he stayed an ant for good.
- Ging's step at episode 37 now pins its chapter, 66.

## Drawings

All eleven from text, reference not viewed.

| Faction            | Object                                         | Told in           | Grade | Not confirmed                 |
| ------------------ | ---------------------------------------------- | ----------------- | ----- | ----------------------------- |
| Phantom Troupe     | The twelve-legged spider                       | 18 / episode 9    | A     | The legs' exact pose          |
| Hunter Association | Its airship with the licence's emblem          | 12 / episode 6    | A     | The airship's own lines       |
| Zoldyck family     | The two dragons of the Testing Gate            | 39 / episode 22   | B     | The dragons' pose             |
| Nostrade family    | The mansion behind its gates                   | 67 / episode 39   | B     | The mansion's front           |
| Ten Dons           | The table with ten chairs                      | 100 / episode 53  | B     | The shape of table and chairs |
| Shadow Beasts      | The emptied vault                              | 74 / episode 43   | B     | The door                      |
| Chimera Ants       | The severed leg with its hand-like joint       | 187 / episode 77  | A     | The leg's exact outline       |
| Zodiacs            | Three members from behind, with horns and ears | 318 / episode 136 | A     | Who stands next to whom       |
| Xi-Yu Family       | The passenger list they search                 | 378               | B     | The look of the sheets        |
| Heil-Ly Family     | The cards of the recruiting game, blank        | 407               | B     | The cards' look               |
| Cha-R Family       | The rose tattoo                                | 377               | B     | The exact flower              |

The three Kakin families have crests. The wiki only says which letter each looks
like, so none is drawn.

## Unverified

- The balloons, captions and timestamps behind every gate.
- Pokkle's death is filed for the manga alone, so he stays a current member of
  the Association in the anime.
- Hisoka's text drops the Troupe at episode 58, his seat at 72: both are older
  than this inventory and were left as they are.
- Gittarackur and Illumi are two records of one person, so the Association lists
  both.
