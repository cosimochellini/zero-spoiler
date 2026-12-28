# Game of Thrones' factions (#2024)

The thirteen records in `src/data/series/game-of-thrones/records/factions.ts`
and their drawings in `src/data/series/game-of-thrones/art/factions.ts`. The
issue asked for the houses and sworn bodies of the first five stages; stage 6
(season 6 and _A Dance with Dragons_, episodes 51–60 and chapters 272–344) has
landed since, so the candidates cover all six. Read on 2026-12-28: the Game of
Thrones Wiki's episode and house pages through its API for the show, A Wiki of
Ice and Fire's chapter pages from the shared Firecrawl cache for the books, and
Italian Wikipedia for the Italian names. No book page and no frame of the show
was viewed, so every gate rests on a synopsis that reports the line, and every
one is an owner check until the owner confirms it.

Members are not tagged here. Each stage tags its own (#2026 to #2031), and the
faction pages open with #2032.

## The closed list

The owner confirms it on the pull request. A house is filed when it rules one of
the realm's regions in the first six stages, or comes to rule one in them
(Bolton, Frey). A sworn body is filed when its oath binds it to the realm
itself, as the Night's Watch's and the Kingsguard's do.

## Gates

A gate is the first scene where a character says the house's or the body's name,
in each medium (`filing-records` §2). Where a record the site filed earlier
already prints the name in its own text, the faction opens there too, as the
Nostrade family opens at Neon's gate in Hunter x Hunter
(`hunter-x-hunter-factions.md`): a later gate would protect nothing and would
fail the leak scan. Those gates are marked "lowered" below, with the first
naming in speech the synopses report, and they are owner checks.

| Faction         | Episode | Chapter | Scene                                                                                                    | Pages read                                                                                                                 |
| --------------- | ------: | ------: | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Night's Watch   |       1 |       1 | The three rangers argue about turning back, in the prologue of both media.                               | _A Game of Thrones_ Prologue; "Winter Is Coming"                                                                           |
| House Stark     |       1 |       2 | Eddard sentences the deserter "of the House Stark".                                                      | _A Game of Thrones_ Chapter 1 (Bran I); "Winter Is Coming"                                                                 |
| House Baratheon |       1 |       2 | The same sentence, passed in the name of King Robert "of the House Baratheon".                           | _A Game of Thrones_ Chapter 1 (Bran I); "Winter Is Coming"                                                                 |
| House Greyjoy   |       1 |       2 | Lowered: Theon Greyjoy at the beheading, his own gate.                                                   | _A Game of Thrones_ Chapter 1 (Bran I), Chapter 3 (Daenerys I); "Winter Is Coming", "What Is Dead May Never Die"           |
| House Lannister |       1 |       3 | Lowered: Casterly Rock's gate. Books: Catelyn tells Eddard the queen and her brothers are coming.        | _A Game of Thrones_ Chapter 2 (Catelyn I), Chapter 6 (Catelyn II); "Winter Is Coming"                                      |
| House Targaryen |       1 |       4 | Books: Viserys tells Daenerys who will rise for their house. Show: Eddard reminds Robert the house fell. | _A Game of Thrones_ Chapter 3 (Daenerys I); "Winter Is Coming"                                                             |
| Kingsguard      |       1 |       5 | Lowered: Jaime's own gate, as the king's party reaches Winterfell.                                       | _A Game of Thrones_ Chapter 4 (Eddard I), Chapter 15 (Sansa I); "Winter Is Coming", "Lord Snow"                            |
| House Tyrell    |       5 |       4 | Books: the same speech of Viserys's. Show, lowered: Loras rides in the Hand's tourney, his own gate.     | _A Game of Thrones_ Chapter 3 (Daenerys I); "The Wolf and the Lion", "Garden of Bones"                                     |
| House Arryn     |       5 |       5 | Books: Eddard tells Robert the title has always gone with the house. Show, lowered: Lysa's own gate.     | _A Game of Thrones_ Chapter 4 (Eddard I); "The Wolf and the Lion", "A Golden Crown"                                        |
| House Tully     |       9 |       8 | Books: Jon jokes about a sigil for the Starks and the Tullys. Show: Walder Frey bargains with Catelyn.   | _A Game of Thrones_ Chapter 7 (Arya I); "Baelor"                                                                           |
| House Frey      |       9 |      60 | Catelyn and Robb weigh what the Freys will ask for the crossing; Walder's own gate.                      | _A Game of Thrones_ Chapter 59 (Catelyn IX); "Baelor"                                                                      |
| House Bolton    |      14 |      54 | Lowered: Roose's own gate, as he leads his men for Robb.                                                 | _A Game of Thrones_ Chapter 53 (Bran VI); _A Clash of Kings_ Chapter 16 (Bran II); "Garden of Bones", "Walk of Punishment" |
| House Martell   |      13 |      94 | Tyrion's plan to send Myrcella to Dorne, and his quarrel with Cersei over it.                            | _A Clash of Kings_ Chapter 17 (Tyrion IV), Chapter 20 (Tyrion V); "What Is Dead May Never Die"                             |

Four pairs are far out of step and carry `unanchored: true`: Tyrell (5 / 4),
Arryn (5 / 5), Tully (9 / 8) and Bolton (14 / 54). Each episode adapts chapters
far past its record's.

### The lower points, for the owner

- **House Greyjoy, 1 / 2.** Theon's affiliation prints "House Greyjoy" from his
  gate. The first naming in speech the synopses report is Viserys's list in
  Daenerys I (chapter 4) and Theon arguing with his father in episode 13.
- **House Lannister, 1 / 3.** Casterly Rock's text names the house from 1 / 3.
  The synopsis of Catelyn I has Catelyn name the queen's family to Eddard;
  Lysa's letter in Catelyn II (chapter 7) and episode 1 accuses "the
  Lannisters".
- **Kingsguard, 1 / 5.** Jaime's role prints it from his gate. The first naming
  in speech the synopses report is episode 3 (Robert and Ser Barristan) and
  chapter 16 (Ser Barristan to Sansa).
- **House Tyrell, episode 5.** Loras's affiliation prints it from his gate. The
  first naming the show's synopses report is Renly's marriage, episode 14.
- **House Arryn, episode 5.** Lysa's and Robin's affiliations print it from
  their gate. Episode 8 has Tyrion name it to the hill tribes.
- **House Bolton, 14 / 54.** Roose's affiliation and role print it from his
  gate. The synopses report the name in speech from Bran II (chapter 90) and
  episode 22.

## Left out

| Candidate                                                                                                                                   | Reason                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Houses Mormont, Karstark, Umber, Reed, Manderly, Glover, Hornwood                                                                           | Northern bannermen: none rules a region. Each would need its own drawing; the owner may add any.                                           |
| Houses Tarly, Florent, Redwyne, Hightower                                                                                                   | Bannermen of the Reach, for the same reason.                                                                                               |
| Houses Royce, Waynwood, Corbray                                                                                                             | Bannermen of the Vale, for the same reason.                                                                                                |
| Houses Clegane, Payne, Swann, Stokeworth, Kettleblack, Westerling, Mallister, Blackwood, Bracken, Whent, Dondarrion, Seaworth, Tarth, Dayne | Lesser houses of a character or two each.                                                                                                  |
| Unsullied, Second Sons, Stormcrows                                                                                                          | Armies and sellsword companies of Essos, bound by purchase or pay, not by an oath to a realm.                                              |
| Brotherhood Without Banners                                                                                                                 | An outlaw band, sworn to no throne.                                                                                                        |
| Faceless Men                                                                                                                                | A guild of assassins in Braavos, not a body of the realm.                                                                                  |
| City Watch, Faith Militant                                                                                                                  | A city's watch and the Faith's armed orders: closest to the list, left for the owner to rule on.                                           |
| Small council, Citadel                                                                                                                      | Councils and orders of learning; the Citadel is already a place record.                                                                    |
| Wildlings, Dothraki, ironborn, the Others                                                                                                   | Peoples, collectives and species, which `filing-records` §2 omits.                                                                         |
| Golden Company, Iron Bank, Sand Snakes                                                                                                      | The first is named in the books' stage 6 and fought in the show's season 7; the others are a bank and a family branch. Left for the owner. |

## Names

The Italian names follow the Italian dub as Italian Wikipedia gives them, and
match the affiliations the site already prints: "Casa Stark", "Casa Lannister",
"Casa Baratheon", "Casa Targaryen", "Casa Greyjoy", "Casa Tully", "Casa Arryn",
"Casa Tyrell" and "Casa Martell" have pages of their own; "Guardiani della
notte" too. Italian Wikipedia has no page for House Frey, House Bolton or the
Kingsguard: "Casa Frey", "Casa Bolton" and "Guardia reale" are the forms its
list of characters, its season 3 episode list and its Jaime Lannister page use.

## Drawings

A house is drawn by its sigil on a heater shield seen a little from the side,
the far edge hatched; a sworn body by the cloak its brothers take, black or
white. Each was drawn by eye from the two wikis' descriptions; no frame was
viewed. Grades: Night's Watch, Stark, Tyrell, Martell, Frey A−; the rest B (flat
sigils, true and recognisable). Render them with
`npm run art:sheet -- --series game-of-thrones --kind faction`.
