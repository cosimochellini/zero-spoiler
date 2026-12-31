# The Iron Throne and the small council on the ranks page (#2506)

The body in `src/data/series/game-of-thrones/power/iron-throne.ts`: seven seats,
the king or queen on the Iron Throne on top, then the Hand, the masters of coin,
whisperers, laws and ships, and the Grand Maester. Show facts were read through
the Game of Thrones Wiki API, and book facts through the A Wiki of Ice and Fire
chapter pages in the shared Firecrawl cache (`.gate/firecrawl/`), the Ice and
Fire Wiki API and three A Wiki of Ice and Fire office pages fetched with the
Firecrawl tool (Small council, Master of ships, Master of laws). For seasons
1–6, nothing past episode 60 or site chapter 344 is filed except deaths, through
the status steps already filed (Cersei and Qyburn at 72). Season 8's holdings
are under Season 8 (#2660).

## Rulings applied

- **A death the story tells empties the seat**, at the death's own pair, through
  the status steps already filed: Robert (7 / 50), Joffrey (32 / 204), Tywin (40
  / 221), the Great Sept for the show's Kevan, Mace and Pycelle (60), the books'
  Pycelle in the epilogue (344), and the show's Cersei and Qyburn (72).
- **A holder who is only missing keeps the seat**: Varys stays master of
  whisperers after he vanishes with Tyrion (40 / 221) until the story names
  Qyburn (42 / 243).
- **A holder who leaves the court, is removed or replaced, or is arrested,
  leaves the seat**: Renly flees at Robert's death (7 / 50), Tyrion is arrested
  for Joffrey's murder (32 / 204), and the books' Orton and Aurane flee and
  Qyburn is put off the council (47 / 269).
- **An acting holder takes no seat**, as Feitan does not take the Phantom
  Troupe's (#1445): Tyrion as acting Hand (10 / 58 to 40), Cersei as queen
  regent.
- **The throne seat is the Iron Throne's king or queen, never a claimant**:
  Stannis, Renly, Robb, Balon and Daenerys get no holding. Daenerys never sits
  the throne within the stage, so the seat stays vacant from 72.
- **A holder with no record gets one** (epic #2504): Paxter Redwyne is filed in
  `records/season-5.ts` with this PR (books only, gate 42 / 242), with his
  drawing, four stories and his relationships.
- **A one-medium holding still files both counts** (frame #2512): a show-only
  holding past the books takes chapter 344 (Cersei, Qyburn); a books-only
  holding takes the episode that lists its chapter, the holder's own step pair
  (Gyles Rosby, 41), or the episode the holder's own step already uses (Cersei's
  council at 42, 46, 47; Kevan's council at 48).
- **The group has no faction record** (owner default from #2512): `iron-throne`
  is a `ThronesGroup` with labels in
  `src/i18n/dictionaries/game-of-thrones/groups.ts`, so the body is named on the
  ranks page and in seat links, but there is no faction page, no factions-index
  tile and no sitemap entry. No affiliation is tagged with it.

## Seats

| Seat                 | Italian              | Told, episode | Told, chapter | Where                                                                                      | Pages read                                                                                                                                                                                            |
| -------------------- | -------------------- | ------------: | ------------: | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monarch              | Monarca              |             3 |            19 | The body's gate                                                                            | [King of the Andals and the Rhoynar and the First Men](https://gameofthrones.fandom.com/index.php?oldid=747938), [Winter Is Coming](https://gameofthrones.fandom.com/index.php?oldid=740149)          |
| Hand                 | Primo Cavaliere      |             3 |            19 | The body's gate                                                                            | [Hand of the King](https://gameofthrones.fandom.com/index.php?oldid=749790), [Hand of the King](https://iceandfire.fandom.com/index.php?oldid=23436)                                                  |
| Master of Coin       | Maestro del conio    |             3 |            19 | "Lord Snow", Ned called to the council; Catelyn IV, Littlefinger the king's master of coin | [Master of Coin](https://gameofthrones.fandom.com/index.php?oldid=743390), [Lord Snow](https://gameofthrones.fandom.com/index.php?oldid=740188), A Game of Thrones Chapter 18 (cache)                 |
| Master of Whisperers | Maestro dei sussurri |             3 |            21 | "Lord Snow"; Eddard IV, the first council meeting                                          | [Master of Whisperers](https://gameofthrones.fandom.com/index.php?oldid=742174), A Game of Thrones Chapter 20 (cache)                                                                                 |
| Master of Laws       | Maestro delle leggi  |             3 |            21 | The same meeting, Renly                                                                    | [Master of Laws](https://gameofthrones.fandom.com/index.php?oldid=666282), [Master of Laws](https://iceandfire.fandom.com/index.php?oldid=27357), A Game of Thrones Chapter 20 (cache)                |
| Master of Ships      | Maestro delle navi   |            36 |           242 | "The Laws of Gods and Men", Mace already master of ships; Jaime II, the rumour             | [Master of Ships](https://gameofthrones.fandom.com/index.php?oldid=748551), [The Laws of Gods and Men](https://gameofthrones.fandom.com/index.php?oldid=748947), A Feast for Crows Chapter 16 (cache) |
| Grand Maester        | Gran Maestro         |             3 |            21 | The same meeting, Pycelle                                                                  | [Grand Maester](https://gameofthrones.fandom.com/index.php?oldid=726973), [Pycelle](https://iceandfire.fandom.com/index.php?oldid=27343), A Game of Thrones Chapter 20 (cache)                        |

The body opens at episode 3, site chapter 19, where both media have named the
small council and Littlefinger as master of coin; its one description says only
what both tell there. The Hand and the throne are named from the first episode
and Eddard I, but a seat is told no earlier than its body. Eddard IV's council
(21) seats Varys, Renly and Pycelle. The master of ships is the one seat both
media name late: no chapter or episode before 242 / 36 names the office with a
holder (Stannis's office is the books' appendix and the show's backstory). The
Italian titles follow Italian Wikipedia's dub terms (Primo Cavaliere, Maestro
del conio, Maestro dei sussurri, Maestro delle leggi, Maestro delle navi, Gran
Maestro), as the records' own roles do; "Monarca" holds for a king and a queen.

The body's label is "Iron Throne and small council" / "Trono di Spade e Concilio
ristretto".

## Holdings

| Seat                 | Holder             | Episode | Chapter | Source | Fact                                                                                                                                                                                                   | Pages read                                                                                                                                                                                                                     |
| -------------------- | ------------------ | ------: | ------: | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Monarch              | Robert Baratheon   |       3 |      19 | both   | King since before the story begins                                                                                                                                                                     | [Winter Is Coming](https://gameofthrones.fandom.com/index.php?oldid=740149)                                                                                                                                                    |
| Monarch              | Joffrey Baratheon  |       7 |      50 | both   | Robert dies of the boar, Joffrey proclaimed (status steps)                                                                                                                                             | A Game of Thrones Chapter 49, Eddard XIV (cache)                                                                                                                                                                               |
| Monarch              | vacant             |      32 |     204 | both   | Poisoned at his wedding feast (his status step)                                                                                                                                                        | A Storm of Swords Chapter 60, Tyrion VIII (cache)                                                                                                                                                                              |
| Monarch              | Tommen Baratheon   |      35 |     216 | both   | Crowned in "First of His Name"; the books first have him sign as king in Jaime IX                                                                                                                      | [First of His Name](https://gameofthrones.fandom.com/index.php?oldid=740194), [Tommen I Baratheon](https://iceandfire.fandom.com/index.php?oldid=26607), A Storm of Swords Chapter 72 (cache)                                  |
| Monarch              | Cersei Lannister   |      60 |     344 | show   | Tommen dies after the sept burns and Qyburn proclaims Cersei queen                                                                                                                                     | [The Winds of Winter](https://gameofthrones.fandom.com/index.php?oldid=748970)                                                                                                                                                 |
| Monarch              | vacant             |      72 |     344 | show   | Cersei dies in "The Bells" (her status step)                                                                                                                                                           | [Cersei Lannister](https://gameofthrones.fandom.com/index.php?oldid=748953)                                                                                                                                                    |
| Hand                 | Eddard Stark       |       3 |      19 | both   | Hand since the road south (his role step, 2 / 7); the seat opens with the body                                                                                                                         | [The Kingsroad](https://gameofthrones.fandom.com/index.php?oldid=743072), A Game of Thrones Chapter 6, Catelyn II (cache)                                                                                                      |
| Hand                 | vacant             |       5 |      34 | both   | He resigns when Robert orders Daenerys killed                                                                                                                                                          | [The Wolf and the Lion](https://gameofthrones.fandom.com/index.php?oldid=740156), A Game of Thrones Chapter 33, Eddard VIII (cache)                                                                                            |
| Hand                 | Eddard Stark       |       6 |      40 | both   | Robert pins the badge on him again                                                                                                                                                                     | [A Golden Crown](https://gameofthrones.fandom.com/index.php?oldid=749117), A Game of Thrones Chapter 39, Eddard IX (cache)                                                                                                     |
| Hand                 | vacant             |       7 |      50 | both   | Arrested in the throne room                                                                                                                                                                            | A Game of Thrones Chapter 49, Eddard XIV (cache)                                                                                                                                                                               |
| Hand                 | Tywin Lannister    |      10 |      58 | both   | Joffrey's court names him Hand (Sansa IV); the show's "Fire and Blood" has him send Tyrion in his stead                                                                                                | [Fire and Blood](https://gameofthrones.fandom.com/index.php?oldid=723065), A Game of Thrones Chapter 57 (cache)                                                                                                                |
| Hand                 | vacant             |      40 |     221 | both   | Shot by Tyrion (his status step)                                                                                                                                                                       | A Storm of Swords Chapter 77, Tyrion XI (cache)                                                                                                                                                                                |
| Hand                 | Harys Swyft        |      42 |     243 | books  | Cersei's new council (Cersei IV)                                                                                                                                                                       | [Harys Swyft](https://iceandfire.fandom.com/index.php?oldid=27084), A Feast for Crows Chapter 17 (cache)                                                                                                                       |
| Hand                 | Orton Merryweather |      46 |     265 | books  | Cersei demotes Harys and offers Orton the Hand (Cersei IX)                                                                                                                                             | [Orton Merryweather](https://iceandfire.fandom.com/index.php?oldid=27005), A Feast for Crows Chapter 39 (cache)                                                                                                                |
| Hand                 | vacant             |      47 |     269 | books  | Orton and Taena flee the court (Cersei X)                                                                                                                                                              | A Feast for Crows Chapter 43 (cache)                                                                                                                                                                                           |
| Hand                 | Mace Tyrell        |      48 |     326 | books  | Kevan tells Cersei that Mace is Hand (Cersei I of A Dance with Dragons; Mace's role step)                                                                                                              | [Mace Tyrell](https://iceandfire.fandom.com/index.php?oldid=27170), A Dance with Dragons Chapter 54 (cache)                                                                                                                    |
| Hand                 | Kevan Lannister    |      48 |     326 | show   | Pycelle summons Kevan to serve as Hand; he has arrived ("Hardhome")                                                                                                                                    | [Hardhome](https://gameofthrones.fandom.com/index.php?oldid=734023), [Kevan Lannister](https://gameofthrones.fandom.com/index.php?oldid=736314)                                                                                |
| Hand                 | Qyburn             |      60 |     344 | show   | Kevan dies in the sept; Qyburn, "who is now her Hand", proclaims and crowns Cersei                                                                                                                     | [The Winds of Winter](https://gameofthrones.fandom.com/index.php?oldid=748970), [Hand of the King](https://gameofthrones.fandom.com/index.php?oldid=749790), [Qyburn](https://gameofthrones.fandom.com/index.php?oldid=749126) |
| Hand                 | vacant             |      72 |     344 | show   | Qyburn dies (his status step)                                                                                                                                                                          | [Qyburn](https://gameofthrones.fandom.com/index.php?oldid=749126)                                                                                                                                                              |
| Master of Coin       | Petyr Baelish      |       3 |      19 | both   | Master of coin at the body's gate                                                                                                                                                                      | [Petyr Baelish](https://gameofthrones.fandom.com/index.php?oldid=733529), A Game of Thrones Chapter 18 (cache)                                                                                                                 |
| Master of Coin       | Tyrion Lannister   |      23 |     163 | both   | Littlefinger leaves for the Vale and Tywin names Tyrion                                                                                                                                                | [Walk of Punishment](https://gameofthrones.fandom.com/index.php?oldid=737648), A Storm of Swords Chapter 19, Tyrion III (cache)                                                                                                |
| Master of Coin       | vacant             |      32 |     204 | both   | Arrested for Joffrey's murder (his status step)                                                                                                                                                        | A Storm of Swords Chapter 60 (cache)                                                                                                                                                                                           |
| Master of Coin       | Gyles Rosby        |      41 |     233 | books  | Cersei asks him on the ride back from the sept (Cersei II); episode 41 orders it, as his gate and steps do                                                                                             | [Gyles Rosby](https://iceandfire.fandom.com/index.php?oldid=27259), A Feast for Crows Chapter 7 (cache)                                                                                                                        |
| Master of Coin       | Mace Tyrell        |      42 |     243 | show   | Tommen makes Mace master of coin on top of ships                                                                                                                                                       | [The House of Black and White](https://gameofthrones.fandom.com/index.php?oldid=748570)                                                                                                                                        |
| Master of Coin       | Harys Swyft        |      46 |     265 | books  | Gyles dies; Cersei makes Harys lord treasurer (Cersei IX)                                                                                                                                              | A Feast for Crows Chapter 39 (cache)                                                                                                                                                                                           |
| Master of Coin       | vacant             |      60 |     344 | show   | Mace dies in the sept (his status step)                                                                                                                                                                | [The Winds of Winter](https://gameofthrones.fandom.com/index.php?oldid=748970)                                                                                                                                                 |
| Master of Whisperers | Varys              |       3 |      21 | both   | At the first council meeting; missing from 40 / 221, he keeps the seat                                                                                                                                 | [Varys](https://gameofthrones.fandom.com/index.php?oldid=736479), A Game of Thrones Chapter 20 (cache)                                                                                                                         |
| Master of Whisperers | Qyburn             |      42 |     243 | both   | Named in "The House of Black and White" and Cersei IV                                                                                                                                                  | [Master of Whisperers](https://gameofthrones.fandom.com/index.php?oldid=742174), [Qyburn](https://iceandfire.fandom.com/index.php?oldid=27013), A Feast for Crows Chapter 17 (cache)                                           |
| Master of Whisperers | vacant             |      47 |     269 | books  | Harys and Pycelle put Qyburn off the council (Cersei X)                                                                                                                                                | A Feast for Crows Chapter 43 (cache)                                                                                                                                                                                           |
| Master of Whisperers | vacant             |      72 |     344 | show   | Qyburn dies (his status step)                                                                                                                                                                          | [Master of Whisperers](https://gameofthrones.fandom.com/index.php?oldid=742174)                                                                                                                                                |
| Master of Laws       | Renly Baratheon    |       3 |      21 | both   | At the first council meeting                                                                                                                                                                           | [Renly Baratheon](https://gameofthrones.fandom.com/index.php?oldid=745074), A Game of Thrones Chapter 20 (cache)                                                                                                               |
| Master of Laws       | vacant             |       7 |      50 | both   | He flees the city as Robert dies; the show leaves the seat empty                                                                                                                                       | [Master of Laws](https://gameofthrones.fandom.com/index.php?oldid=666282), A Game of Thrones Chapter 49 (cache)                                                                                                                |
| Master of Laws       | Orton Merryweather |      42 |     243 | books  | Cersei's new justiciar (Cersei IV)                                                                                                                                                                     | [Orton Merryweather](https://iceandfire.fandom.com/index.php?oldid=27005), A Feast for Crows Chapter 17 (cache)                                                                                                                |
| Master of Laws       | vacant             |      46 |     265 | books  | Raised to Hand                                                                                                                                                                                         | A Feast for Crows Chapter 39 (cache)                                                                                                                                                                                           |
| Master of Laws       | Randyll Tarly      |      48 |     326 | books  | Kevan names him justiciar to Cersei (Cersei I)                                                                                                                                                         | [Randyll Tarly](https://iceandfire.fandom.com/index.php?oldid=27053), A Dance with Dragons Chapter 54 (cache)                                                                                                                  |
| Master of Ships      | Mace Tyrell        |      36 |     242 | show   | Master of ships at the council of "The Laws of Gods and Men"                                                                                                                                           | [Master of Ships](https://gameofthrones.fandom.com/index.php?oldid=748551), [The Laws of Gods and Men](https://gameofthrones.fandom.com/index.php?oldid=748947)                                                                |
| Master of Ships      | Aurane Waters      |      42 |     243 | books  | Cersei seats him as grand admiral (Cersei IV; his role step)                                                                                                                                           | [Aurane Waters](https://iceandfire.fandom.com/index.php?oldid=20384), A Feast for Crows Chapter 17 (cache)                                                                                                                     |
| Master of Ships      | vacant             |      47 |     269 | books  | He sails off with the new dromonds (Cersei X; his role step)                                                                                                                                           | A Feast for Crows Chapter 43 (cache)                                                                                                                                                                                           |
| Master of Ships      | Paxter Redwyne     |      48 |     326 | books  | Kevan tells Cersei that Paxter is the king's admiral (Cersei I)                                                                                                                                        | [Paxter Redwyne](https://iceandfire.fandom.com/index.php?oldid=20969), A Dance with Dragons Chapter 54 (cache)                                                                                                                 |
| Master of Ships      | vacant             |      60 |     344 | show   | Mace dies in the sept                                                                                                                                                                                  | [The Winds of Winter](https://gameofthrones.fandom.com/index.php?oldid=748970)                                                                                                                                                 |
| Grand Maester        | Pycelle            |       3 |      21 | both   | At the first council meeting; Tyrion's cell (13 / 99) does not strip his title: stripping a Grand Maester of the office is the Conclave’s decision (A Storm of Swords Chapter 12, Tyrion II, site 156) | [Pycelle](https://gameofthrones.fandom.com/index.php?oldid=744294), [Pycelle](https://iceandfire.fandom.com/index.php?oldid=27343), A Storm of Swords Chapter 12 (cache)                                                       |
| Grand Maester        | vacant             |      60 |     344 | both   | The show kills him before the sept burns; the books' epilogue has Varys kill him (his status step)                                                                                                     | [The Winds of Winter](https://gameofthrones.fandom.com/index.php?oldid=748970), A Dance with Dragons Epilogue (cache)                                                                                                          |

## Left out

| Holding                                                  | Medium | Reason                                                                                                             |
| -------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------ |
| Jon Arryn, Hand before the story                         | both   | Dead before the body opens; the seat opens with Eddard                                                             |
| Tyrion, acting Hand, 10 / 58 to 32                       | both   | Acting: Tywin holds the seat                                                                                       |
| Cersei, queen regent                                     | both   | A regent is not the throne's holder, and no council seat is a regent's                                             |
| Kevan offered the Hand by Cersei, 233                    | books  | He refuses it and leaves for Casterly Rock (Cersei II): no holding. He serves as Lord Regent from 326, not as Hand |
| Kevan as master of laws, Mace as books master of ships   | books  | Only A Dance with Dragons' appendix gives the titles; no chapter read tells them                                   |
| Stannis as master of ships                               | both   | No chapter or episode in the stage names his office while he holds it                                              |
| Kevan as "Master of War", 42                             | show   | He refuses the post he is offered; not one of the seven seats                                                      |
| Janos Slynt, Oberyn Martell, Mathis Rowan at the council | both   | Councillors with no seat of the seven                                                                              |
| Qyburn still running the whisperers after 269            | books  | He tells Cersei he is off the council; the seat stays vacant                                                       |
| Claimants: Stannis, Renly, Robb, Balon, Daenerys         | both   | Not the Iron Throne's holder; their Hands and councils are other bodies                                            |
| Tyrion as Daenerys's Hand, Davos as Stannis's Hand       | both   | The Hands of claimants, not of the Iron Throne                                                                     |

## Unverified

- Paxter Redwyne's book gate, 242: Jaime II (Chapter 16) names him only in
  Jaime's reported speech, as Tyrion VIII of A Clash of Kings (110, Chapter 36)
  does in Littlefinger's; neither synopsis quotes his name, so the later chapter
  is kept as the safe pin (owner check). The character lists of 28, 163, 172,
  203, 210, 233 and 238 never count.
- Varys's role step: the books first name his office at Eddard IV (21, Chapter
  20), but his "Master of whisperers" step stays at his gate, 3 / 19: a role
  opens on its record in both media, and one episode holds one step, so it
  cannot move to 21 without a books-only step the show's episode 3 shares. His
  summary, his 3 / 19 story and Petyr's 19 card drop the title (verifier,
  #2506); the role step needs a ruling.
- Eddard's Hand seat opens with the body at 3 / 19; the show tells his
  acceptance in "Winter Is Coming" and his role step is 2 / 7. The body cannot
  open before the small council is named.
- Tywin's Hand in the show: the Game of Thrones Wiki's Hand page cites episode
  8, but its synopsis of "The Pointy End" lacks the naming; the holding keeps
  10, "Fire and Blood", where Tywin sends Tyrion to act in his stead, as his
  role step does.
- Tyrion's coin seat ends at his arrest (32 / 204); no page says when the post
  is taken from him in either medium, so the arrest is the safe pair.
- Kevan's show Hand at 48 rests on the "Hardhome" synopsis: Pycelle has summoned
  him to serve as Hand, and he has arrived.
- No frame or line of any episode was viewed; page numbers of the books were not
  checked.

## Season 7 (#2574)

Episodes 61 to 67, the show's alone, move no seat. Every seat holds what "The
Winds of Winter" (episode 60) left: Cersei on the throne, Qyburn her Hand and
master of whisperers, the rest vacant.

| Seat                 | Season 7                                                                       | Holding           | Pages read                                                                                                                                                                                                               |
| -------------------- | ------------------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Monarch              | Cersei reigns through the season                                               | Cersei, unchanged | [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797)                                                                                                                                                 |
| Hand                 | Qyburn stays her Hand; Tyrion is Daenerys's Hand, not the crown's              | Qyburn, unchanged | [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797), [Hand of the King](https://gameofthrones.fandom.com/index.php?oldid=749790), [Qyburn](https://gameofthrones.fandom.com/index.php?oldid=749126) |
| Master of Coin       | Cersei names no one; the wiki lists the seat as unknown                        | vacant            | [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797), [Master of Coin](https://gameofthrones.fandom.com/index.php?oldid=743390)                                                                      |
| Master of Whisperers | Qyburn, with the Hand                                                          | unchanged         | [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797), [Master of Whisperers](https://gameofthrones.fandom.com/index.php?oldid=742174)                                                                |
| Master of Laws       | No one named                                                                   | vacant            | [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797)                                                                                                                                                 |
| Master of Ships      | Euron commands Cersei's fleet from "The Queen's Justice" (63), no council seat | vacant            | [Master of Ships](https://gameofthrones.fandom.com/index.php?oldid=748551), [Euron Greyjoy](https://gameofthrones.fandom.com/index.php?oldid=748954), his `role` step at 63                                              |
| Grand Maester        | No one named after Pycelle                                                     | vacant            | [Grand Maester](https://gameofthrones.fandom.com/index.php?oldid=726973), [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797)                                                                       |

## Season 8 (#2660)

Episodes 68 to 73, the show's alone. Cersei and Qyburn hold the throne and the
Hand until their deaths in "The Bells" (72), through their status steps, filed
before this section. Daenerys takes the city at 72 but is never crowned, and
dies at 73: a claimant takes no seat, so the seats stay vacant until King Bran's
council sits in "The Iron Throne" (73; owner ruling, 2026-12-31). Every holding
at 73 is `source: 'episode'`, with chapter 344 only to order it, and each
matches its holder's `role` step at 73.

| Seat                 | Season 8                                                                                                             | Holding                   | Pages read                                                                                                                                                                                                                        |
| -------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monarch              | Cersei dies (72). The lords in the Dragonpit hail Bran king, "Lord of the Six Kingdoms" (73)                         | vacant 72, Bran from 73   | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992), [King of the Andals and the First Men](https://gameofthrones.fandom.com/index.php?oldid=747938)                                                       |
| Hand                 | Qyburn dies (72). Tyrion resigns as Daenerys's Hand, and Bran names him his own (73)                                 | vacant 72, Tyrion from 73 | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992), [Hand of the King](https://gameofthrones.fandom.com/index.php?oldid=749790), [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797) |
| Master of Coin       | Bronn, now Lord of Highgarden, is master of coin (73)                                                                | Bronn from 73             | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992), [Master of Coin](https://gameofthrones.fandom.com/index.php?oldid=743390), [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797)   |
| Master of Whisperers | Varys dies (72), holding no seat. Bran says the council still lacks one (73)                                         | vacant                    | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992), [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797)                                                                              |
| Master of Laws       | Bran says the council still lacks one (73)                                                                           | vacant                    | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992), [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797)                                                                              |
| Master of Ships      | Davos sits on the council and asks for funds to rebuild the navy (73); the Master of Ships page gives him the office | Davos from 73             | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992), [Master of Ships](https://gameofthrones.fandom.com/index.php?oldid=748551), [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797)  |
| Grand Maester        | Sam comes to the council as Grand Maester (73)                                                                       | Sam from 73               | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992), [Grand Maester](https://gameofthrones.fandom.com/index.php?oldid=726973), [Small Council](https://gameofthrones.fandom.com/index.php?oldid=749797)    |

The body's description gets a second version at 73: Drogon melts the throne, the
North leaves the realm, and the lords now choose the king, hailed Lord of the
Six Kingdoms. Grey Worm's Master of War (73) and Brienne's seat at the council
table are not among the body's seven seats; Brienne's command is the
Kingsguard's.

### Owner checks

- **O9. Daenerys at 72.** The wiki lists Daenerys among the monarchs, as one who
  "briefly seized the capital". She is never crowned on screen, and the body
  already holds the throne vacant from 72, so it stays so until Bran.
