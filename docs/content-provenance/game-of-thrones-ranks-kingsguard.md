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
  the books takes chapter 344. A books-only change's episode is the earliest the
  seat allows (the seat's own `told`), since no holding both media tell follows
  it in that seat.
- **Scope.** Nothing past episode 60 or chapter 344 is filed. The deaths of
  seasons 7 and 8 (Jaime, Sandor and Gregor Clegane at 72) end no holding.

## Seats and holdings

| Seat           | Holder             | Episode | Chapter | Medium | Scene                                                                                                           | Pages read                                                                                                                                                                                                                       |
| -------------- | ------------------ | ------: | ------: | ------ | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lord Commander | (told, unnamed)    |       1 |       5 | both   | The body's gate                                                                                                 | `records/factions.ts`                                                                                                                                                                                                            |
| Lord Commander | Barristan Selmy    |       3 |      16 | both   | He introduces himself to Sansa as Lord Commander (Sansa I); "Lord Snow"                                         | [AGOT Chapter 15](https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_15), his `role` step                                                                                                                           |
| Lord Commander | Jaime Lannister    |       8 |      58 | both   | Barristan is relieved of command and Jaime named in his place (Sansa V); "The Pointy End"                       | [AGOT Chapter 57](https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_57), [The Pointy End](https://gameofthrones.fandom.com/wiki/The_Pointy_End), Jaime's `role` step                                               |
| Lord Commander | vacant             |      56 |     344 | show   | Tommen strips him of his place after the standoff at the Great Sept; the show names no successor                | [Blood of My Blood](https://gameofthrones.fandom.com/wiki/Blood_of_My_Blood), [Lord Commander of the Kingsguard](https://gameofthrones.fandom.com/wiki/Lord_Commander_of_the_Kingsguard) ("Unknown/Vacant"), Jaime's `role` step |
| Brother 1      | Jaime Lannister    |       1 |       5 | both   | The king's party reaches Winterfell                                                                             | `records/factions.ts`, Jaime's first `affiliation` step                                                                                                                                                                          |
| Brother 1      | Sandor Clegane     |       8 |      58 | both   | Named to fill Barristan's vacancy (Sansa V)                                                                     | [AGOT Chapter 57](https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_57), Sandor's `role` step                                                                                                                      |
| Brother 1      | vacant             |      19 |     136 | both   | He leaves the battle; in Sansa VII he strips off his white cloak and leaves                                     | [ACOK Chapter 62](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_62), [Blackwater](https://gameofthrones.fandom.com/wiki/Blackwater), Sandor's "Deserter" step                                                   |
| Brother 1      | Loras Tyrell       |      20 |     139 | books  | Named to the Kingsguard among the heroes of the Blackwater (Sansa VIII)                                         | [ACOK Chapter 65](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_65), Loras's books `affiliation` step                                                                                                           |
| Brother 2      | Meryn Trant        |       8 |      30 | both   | His gate: the Hand's tourney (Sansa II); "The Pointy End"                                                       | his record                                                                                                                                                                                                                       |
| Brother 2      | vacant             |      50 |     344 | show   | Arya kills him in Braavos, "Mother's Mercy"                                                                     | his `status` step                                                                                                                                                                                                                |
| Brother 2      | Gregor Clegane     |      58 |     344 | show   | First called a knight of the Kingsguard, "No One" (owner ruling, #2502)                                         | his `affiliation` step, [Kingsguard](https://gameofthrones.fandom.com/wiki/Kingsguard) ("Replaced by Ser Gregor Clegane")                                                                                                        |
| Brother 3      | Boros Blount       |      19 |      34 | both   | His gate: at the small council in his white cloak (Eddard VIII); "Blackwater"                                   | his record                                                                                                                                                                                                                       |
| Brother 3      | Osmund Kettleblack |      19 |     123 | books  | Boros stripped of his cloak for yielding Tommen; Joffrey gives the cloaks to Balon Swann and Osmund (Tyrion XI) | [ACOK Chapter 49](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_49)                                                                                                                                             |
| Brother 4      | Mandon Moore       |      19 |      52 | both   | His gate: at the council chamber doors (Sansa IV); "Blackwater"                                                 | his record                                                                                                                                                                                                                       |
| Brother 4      | vacant             |      19 |     141 | show   | Podrick kills him in "Blackwater", the episode that names him                                                   | his `status` step, [Blackwater](https://gameofthrones.fandom.com/wiki/Blackwater)                                                                                                                                                |
| Brother 4      | vacant             |      19 |     141 | books  | Drowned in the Blackwater, told in Tyrion XV                                                                    | his `status` step, [ACOK Chapter 67](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_67)                                                                                                                          |
| Brother 4      | Boros Blount       |      21 |     156 | books  | Restored to the Kingsguard, the one seat open (Tyrion II)                                                       | [ASOS Chapter 12](https://awoiaf.westeros.org/index.php/A_Storm_of_Swords-Chapter_12), Boros's books `affiliation` step                                                                                                          |
| Brother 5      | (told, unnamed)    |      31 |       — | show   | Jaime posts "Ser Preston" for the wedding in "Two Swords"; the show never shows which knight he is              | [Preston Greenfield](https://gameofthrones.fandom.com/wiki/Preston_Greenfield) (Game of Thrones Wiki)                                                                                                                            |
| Brother 5      | Preston Greenfield |      31 |      58 | books  | In the throne room at Barristan's dismissal, laughing (Sansa V)                                                 | [Preston Greenfield](https://awoiaf.westeros.org/index.php/Preston_Greenfield), [AGOT Chapter 57](https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_57)                                                            |
| Brother 5      | vacant             |      31 |     115 | books  | Killed by the mob in the riot (Tyrion IX)                                                                       | [ACOK Chapter 41](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_41)                                                                                                                                             |
| Brother 5      | Balon Swann        |      31 |     123 | books  | Named "to replace Ser Preston Greenfield" (Tyrion XI)                                                           | [ACOK Chapter 49](https://awoiaf.westeros.org/index.php/A_Clash_of_Kings-Chapter_49)                                                                                                                                             |
| Brother 6      | Arys Oakheart      |       8 |      58 | books  | His gate: in the throne room at Barristan's dismissal (Sansa V); the show never names a seventh knight          | his record, [Kingsguard](https://gameofthrones.fandom.com/wiki/Kingsguard) ("never named in the TV series")                                                                                                                      |
| Brother 6      | vacant             |       8 |     247 | books  | Killed on the Greenblood (The Queenmaker)                                                                       | his `status` step                                                                                                                                                                                                                |
| Brother 6      | Robert Strong      |      50 |     337 | books  | Tommen names Qyburn's champion to the Kingsguard in Arys's place (Cersei II)                                    | [Robert Strong](https://awoiaf.westeros.org/index.php/Robert_Strong), [ADWD Chapter 65](https://awoiaf.westeros.org/index.php/A_Dance_with_Dragons-Chapter_65)                                                                   |

The description has two versions: at the body's gate (1 / 5), and at Barristan's
dismissal (8 / 58), when the new king puts the queen's brother at their head.
Neither names anyone.

## Holders filed in this PR

- **Preston Greenfield** (books only), gated at Sansa V (58) like Arys Oakheart,
  with a drawing, a death stage at 115 and two book stories. The show names him
  once and never shows him, so it files no record; his seat there is told and
  unnamed. Owner check: whether Sansa V names him in dialogue (the chapter text
  was not read); Eddard XIII (48) and Eddard XIV (50) list him as appearing.

## Left out

| Holding                                                                    | Reason                                                                                                                                                            |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The show's replacements for Sandor Clegane and Mandon Moore                | The show never names them. The Game of Thrones Wiki's "presumably" Balon Swann and Osmund Kettleblack is the wiki's guess, so both seats stay vacant in the show. |
| The show's seventh knight                                                  | Never named in the show: Arys's seat is the books' alone.                                                                                                         |
| A Lord Commander after Jaime in the show                                   | None is named through episode 60.                                                                                                                                 |
| Jaime's absence, capture and disappearance (books)                         | A captive or a missing knight keeps his seat.                                                                                                                     |
| Arys Oakheart in Dorne, Balon Swann in Dorne, Jaime at Riverrun            | A knight sent away keeps his seat.                                                                                                                                |
| Osmund Kettleblack held by the Faith (books)                               | A prisoner keeps his seat; no dismissal is told.                                                                                                                  |
| Loras Tyrell wounded at Dragonstone (books)                                | Not dead; he keeps his seat.                                                                                                                                      |
| Gregor Clegane as the unnamed "newest" Kingsguard at "Mother's Mercy" (50) | Owner ruling (#2502): the show's Kingsguard from episode 58.                                                                                                      |
| Robert Strong in the show                                                  | The show never says the name; the giant is Gregor's record.                                                                                                       |
| Duck in Prince Aegon's Kingsguard                                          | A claimant's guard, not the Iron Throne's (factions inventory).                                                                                                   |
| Barristan Selmy's Queensguard                                              | Daenerys's court, not this body.                                                                                                                                  |
| The seasons 7 and 8 holders and deaths                                     | Past episode 60 (epic #2504).                                                                                                                                     |

Italian titles: "Lord Comandante", as the records' role steps give Jaime's and
Barristan's command, and "Confratello giurato", the sworn brother the records
use for the Night's Watch; the body's name is the faction's, "Guardia reale".
