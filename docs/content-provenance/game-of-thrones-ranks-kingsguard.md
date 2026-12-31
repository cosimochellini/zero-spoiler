# The Kingsguard on the ranks page (#2507)

The body in `src/data/series/game-of-thrones/power/kingsguard.ts`: seven seats,
the Lord Commander and six sworn brothers, under epic #2504. Book facts come
from A Wiki of Ice and Fire's chapter synopses and character pages, read from
the cache in `.gate/firecrawl/` (its Preston Greenfield page through the
Firecrawl tool), and from the Ice and Fire Wiki's API; show facts from the Game
of Thrones Wiki's API. Neither the books nor the episodes were read or viewed.
Site chapters count every prologue: A Wiki of Ice and Fire's "Chapter N" is site
N+1 in book 1, 74+N in book 2, 144+N in book 3, 226+N in book 4 and 272+N in
book 5.

## How the seats are told

- **The body** opens at the Kingsguard's own gate, episode 1 and chapter 5
  (`records/factions.ts`).
- **The Lord Commander's seat** is told with the body: the page stands a crew's
  lead first (`leadsFirst` in `src/test/power.ts`), so the seat shows with no
  one named until Barristan Selmy is named to it.
- **Each sworn brother's seat** is told with the first knight the story names in
  it, as the Zoldyck family's are (#1444). No count of seven is filed: no source
  checked says one by episode 1 or chapter 5.
- **A seat changes hands** where the story tells the change: a dismissal, a
  desertion, a death or a new white cloak. A captive, a knight sent to Dorne or
  Riverrun, a knight missing in the riverlands and one held by the Faith keep
  their seats. A death empties the seat, as in One Piece's and Hunter x Hunter's
  bodies (Gotoh's in the Zoldyck family, Uvogin's in the Phantom Troupe).
- **The two media** part after the Blackwater. A change only one medium tells
  carries its `source`; its other number only orders it. A show-only change past
  the books takes chapter 344. A books-only change's episode is one the seat's
  order allows, and earlier than the next holding both media tell. It only
  orders the change.
- **Scope.** Nothing past episode 60 or chapter 344 is filed, except a death
  through its status step, which ends a holding (epic #2504). Of the holders
  still seated past 60, only Gregor Clegane dies, at 72 in the show; Jaime's and
  Sandor's deaths at 72 come after they left their seats, and Boros Blount has
  no death step.

## Seats and holdings

| Seat           | Holder             | Episode | Chapter | Medium | Scene                                                                                                                                                                                                                     | Pages read                                                                                                                                                                                                                                                  |
| -------------- | ------------------ | ------: | ------: | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lord Commander | (told, unnamed)    |       1 |       5 | both   | The body's gate                                                                                                                                                                                                           | `records/factions.ts`                                                                                                                                                                                                                                       |
| Lord Commander | Barristan Selmy    |       3 |      16 | both   | He introduces himself to Sansa as Lord Commander (Sansa I); "Lord Snow"                                                                                                                                                   | [AGOT Chapter 15](https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_15), his `role` step                                                                                                                                                      |
| Lord Commander | Jaime Lannister    |       8 |      58 | both   | Barristan is relieved of command and Jaime named in his place (Sansa V); "The Pointy End"                                                                                                                                 | [AGOT Chapter 57](https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_57), [The Pointy End](https://gameofthrones.fandom.com/wiki/The_Pointy_End), Jaime's `role` step                                                                          |
| Lord Commander | vacant             |      56 |     344 | show   | Tommen strips him of his place after the standoff at the Great Sept; the show names no successor                                                                                                                          | [Blood of My Blood](https://gameofthrones.fandom.com/wiki/Blood_of_My_Blood), [Lord Commander of the Kingsguard](https://gameofthrones.fandom.com/wiki/Lord_Commander_of_the_Kingsguard) ("Unknown/Vacant"), Jaime's `role` step                            |
| Brother 1      | Jaime Lannister    |       1 |       5 | both   | The king's party reaches Winterfell                                                                                                                                                                                       | `records/factions.ts`, Jaime's first `affiliation` step                                                                                                                                                                                                     |
| Brother 1      | Sandor Clegane     |       8 |      58 | both   | Named to fill Barristan's vacancy (Sansa V)                                                                                                                                                                               | [AGOT Chapter 57](https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_57), Sandor's `role` step                                                                                                                                                 |
| Brother 1      | vacant             |      19 |     136 | both   | He leaves the battle; in Sansa VII he strips off his white cloak and leaves                                                                                                                                               | [ACOK Chapter 62](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_62), [Blackwater](https://gameofthrones.fandom.com/wiki/Blackwater), Sandor's "Deserter" step                                                                              |
| Brother 1      | Loras Tyrell       |      20 |     139 | books  | Named to the Kingsguard among the heroes of the Blackwater (Sansa VIII)                                                                                                                                                   | [ACOK Chapter 65](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_65), Loras's books `affiliation` step                                                                                                                                      |
| Brother 2      | Meryn Trant        |       8 |      30 | both   | His gate: the Hand's tourney (Sansa II); "The Pointy End"                                                                                                                                                                 | his record                                                                                                                                                                                                                                                  |
| Brother 2      | vacant             |      50 |     344 | show   | Arya kills him in Braavos, "Mother's Mercy"                                                                                                                                                                               | his `status` step                                                                                                                                                                                                                                           |
| Brother 2      | Gregor Clegane     |      58 |     344 | show   | First called a knight of the Kingsguard, "No One" (owner ruling, #2502)                                                                                                                                                   | his `affiliation` step, [Kingsguard](https://gameofthrones.fandom.com/wiki/Kingsguard) ("Replaced by Ser Gregor Clegane")                                                                                                                                   |
| Brother 2      | vacant             |      72 |     344 | show   | Sandor throws him into the fire, "The Bells"; past episode 60, filed as his death ends the holding                                                                                                                        | [The Bells](https://gameofthrones.fandom.com/wiki/The_Bells), his `status` step                                                                                                                                                                             |
| Brother 3      | Boros Blount       |      19 |      34 | both   | His gate: at the small council in his white cloak (Eddard VIII); "Blackwater"                                                                                                                                             | his record                                                                                                                                                                                                                                                  |
| Brother 3      | Osmund Kettleblack |      19 |     123 | books  | Boros stripped of his cloak for yielding Tommen; Joffrey gives the cloaks to Balon Swann and Osmund (Tyrion XI); the Ice and Fire Wiki pairs them the other way; seated here in the order the reader learns the vacancies | [ACOK Chapter 49](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_49)                                                                                                                                                                        |
| Brother 4      | Mandon Moore       |      19 |      52 | both   | His gate: at the council chamber doors (Sansa IV); "Blackwater"                                                                                                                                                           | his record                                                                                                                                                                                                                                                  |
| Brother 4      | vacant             |      19 |     141 | show   | Podrick kills him in "Blackwater", the episode that names him                                                                                                                                                             | his `status` step, [Blackwater](https://gameofthrones.fandom.com/wiki/Blackwater)                                                                                                                                                                           |
| Brother 4      | vacant             |      19 |     141 | books  | Drowned in the Blackwater, told in Tyrion XV                                                                                                                                                                              | his `status` step, [ACOK Chapter 67](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_67)                                                                                                                                                     |
| Brother 4      | Boros Blount       |      21 |     156 | books  | Restored to the Kingsguard, the one seat open (Tyrion II)                                                                                                                                                                 | [ASOS Chapter 12](https://awoiaf.westeros.org/index.php/A_Storm_of_Swords-Chapter_12), Boros's books `affiliation` step                                                                                                                                     |
| Brother 5      | (told, unnamed)    |      31 |       — | show   | Jaime posts "Ser Preston" for the wedding in "Two Swords"; the show never shows which knight he is                                                                                                                        | [Preston Greenfield](https://gameofthrones.fandom.com/wiki/Preston_Greenfield) (Game of Thrones Wiki)                                                                                                                                                       |
| Brother 5      | Preston Greenfield |      31 |      58 | books  | In the throne room at Barristan's dismissal (Sansa V, Appearing list only); his record opens at Sansa II (92), so the seat stays unnamed until then                                                                       | [Preston Greenfield](https://awoiaf.westeros.org/index.php/Preston_Greenfield), [AGOT Chapter 57](https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_57), [ACOK Chapter 18](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_18) |
| Brother 5      | vacant             |      31 |     115 | books  | Killed by the mob in the riot (Tyrion IX)                                                                                                                                                                                 | [ACOK Chapter 41](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_41)                                                                                                                                                                        |
| Brother 5      | Balon Swann        |      31 |     123 | books  | Named "to replace Ser Preston Greenfield" (Tyrion XI)                                                                                                                                                                     | [ACOK Chapter 49](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_49)                                                                                                                                                                        |
| Brother 6      | Arys Oakheart      |       8 |      58 | books  | His gate: in the throne room at Barristan's dismissal (Sansa V); the show never names a seventh knight                                                                                                                    | his record, [Kingsguard](https://gameofthrones.fandom.com/wiki/Kingsguard) ("never named in the TV series")                                                                                                                                                 |
| Brother 6      | vacant             |       8 |     247 | books  | Killed on the Greenblood (The Queenmaker)                                                                                                                                                                                 | his `status` step                                                                                                                                                                                                                                           |
| Brother 6      | Robert Strong      |      50 |     337 | books  | Tommen names Qyburn's champion to the Kingsguard in Arys's place (Cersei II)                                                                                                                                              | [Robert Strong](https://awoiaf.westeros.org/index.php/Robert_Strong), [ADWD Chapter 65](https://awoiaf.westeros.org/index.php/A_Dance_with_Dragons-Chapter_65)                                                                                              |

The description has two versions: at the body's gate (1 / 5), and at Barristan's
dismissal (8 / 58), when a Lord Commander is dismissed as too old. The second
names no change of holder, which the seats show, and neither names anyone.

## Holders filed in this PR

- **Preston Greenfield** (books only, `records/season-2.ts`), gated at Sansa II
  of A Clash of Kings (92), the first cached synopsis that gives his name as
  Sansa's thought ("Ser Preston will still ask where she is going"). Sansa V
  (58), Eddard XIII (48) and Eddard XIV (50) list him only as appearing, so his
  seat, told at 58, stays unnamed until 92 (the unconfirmed-pin rule). The gate
  is owner-accepted, chapter 92: the chapter's prose names him; no page confirms
  quoted dialogue before his death (owner, 2026-12-29). He has a drawing, a
  death stage at 115 and two book stories, the drawbridge (92) and the riot
  (115). Sansa I (76), where he beats Sansa on Joffrey's orders, is before his
  gate and gets no story. The show names him once and never shows him, so it
  files no record; his seat there is told and unnamed.

## Left out

| Holding                                                                    | Reason                                                                                                                                                                                                                                                |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The show's replacements for Sandor Clegane and Mandon Moore                | The show refills them with knights it never names (five guard Tommen in 44, seven stand in 60); no line tells the appointment, and a seat that has been vacant cannot hold an unnamed knight. Both seats stay vacant in the show (owner, 2026-12-29). |
| The show's seventh knight                                                  | Never named in the show: Arys's seat is the books' alone.                                                                                                                                                                                             |
| A Lord Commander after Jaime in the show                                   | None is named through episode 60.                                                                                                                                                                                                                     |
| Jaime's absence, capture and disappearance (books)                         | A captive or a missing knight never told dead keeps his seat.                                                                                                                                                                                         |
| Arys Oakheart in Dorne, Balon Swann in Dorne, Jaime at Riverrun            | A knight sent away keeps his seat.                                                                                                                                                                                                                    |
| Osmund Kettleblack imprisoned by Kevan Lannister (books, 344)              | A prisoner keeps his seat; no dismissal is told.                                                                                                                                                                                                      |
| Loras Tyrell wounded at Dragonstone (books)                                | Not dead; he keeps his seat.                                                                                                                                                                                                                          |
| Gregor Clegane as the unnamed "newest" Kingsguard at "Mother's Mercy" (50) | Owner ruling (#2502): the show's Kingsguard from episode 58.                                                                                                                                                                                          |
| Robert Strong in the show                                                  | The show never says the name; the giant is Gregor's record.                                                                                                                                                                                           |
| Duck in Prince Aegon's Kingsguard                                          | A claimant's guard, not the Iron Throne's (factions inventory).                                                                                                                                                                                       |
| Barristan Selmy's Queensguard                                              | Daenerys's court, not this body.                                                                                                                                                                                                                      |
| The seasons 7 and 8 holders and deaths                                     | Past episode 60 (epic #2504).                                                                                                                                                                                                                         |

Italian titles: "Lord Comandante", as the records' role steps give Jaime's and
Barristan's command, and "Confratello giurato", the sworn brother the records
use for the Night's Watch; the body's name is the faction's, "Guardia reale".

## Season 7 (#2574)

Episodes 61 to 67 name no new knight of Cersei's guard and no Lord Commander
after Jaime's dismissal (56): the wiki lists the command as unknown or vacant
under Cersei, and her guard's only named knight is Gregor, who holds his seat
until "The Bells" (72). Jaime commands Cersei's armies (63, his `role` step),
which is no seat of the guard or the council; he stays dismissed. No seat
changes. Pages read:
[Lord Commander of the Kingsguard](https://gameofthrones.fandom.com/index.php?oldid=744930),
[Kingsguard](https://gameofthrones.fandom.com/index.php?oldid=748510).

## Season 8 (#2660)

Episodes 68 to 73, the show's alone. Gregor dies at 72, filed before this
section. In "The Iron Throne" (73) Brienne, the first Lady Commander of King
Bran's Kingsguard, fills in Jaime's page of the Book of Brothers, and Podrick,
now a knight, leaves the small council with the king as one of his guard (owner
ruling, 2026-12-31). Both holdings are `source: 'episode'` at 73, with chapter
344 only to order them, and match the two's `role` steps and Kingsguard tags
at 73. Podrick takes the first seat the show left vacant, the one Sandor
deserted at 19, as Gregor took Meryn's; the seats are not told by name. The wiki
notes that no one calls Brienne Lord Commander on screen; the owner's ruling
seats her. Pages read:
[The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992),
[Lord Commander of the Kingsguard](https://gameofthrones.fandom.com/index.php?oldid=744930),
[Kingsguard](https://gameofthrones.fandom.com/index.php?oldid=748510).

Bran's guard is Brienne and Podrick alone, as the Kingsguard page lists it under
Bran I. So at 73 the two seats Cersei's guard still held in the show fall vacant
too: Boros Blount's, and the one whose knight the show named only in "Two
Swords" (31). Boros's record gets a show-only step at 73 that takes him out of
the Kingsguard (`formerFactions`), with a matching `role` step.

### Owner checks

- **O12. Cersei's old guard at 73.** Boros, never dismissed in the show, leaves
  the Kingsguard at 73 with no death filed: the episode does not name him, and
  the earlier inventories declined to file one. Bran's guard is Brienne and
  Podrick alone. If the owner rules otherwise, Boros keeps the seat to the end.
