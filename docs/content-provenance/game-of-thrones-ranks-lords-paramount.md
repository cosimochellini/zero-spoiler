# The Lords Paramount on the ranks page (#2509)

The body in `src/data/series/game-of-thrones/power/lords-paramount.ts`: eight
seats, one per great house's castle, in the epic's order: Winterfell, Casterly
Rock, Riverrun, the Eyrie, Highgarden, Sunspear, Pyke and Storm's End. Show
facts were read through the Game of Thrones Wiki API, book facts through the A
Wiki of Ice and Fire chapter pages in the shared Firecrawl cache
(`.gate/firecrawl/`) and the Ice and Fire Wiki API, at the revisions pinned in
`sources.json`. Site chapters count every prologue: A Wiki of Ice and Fire's
"Chapter N" is site N+1 in book 1, 74+N in book 2, 144+N in book 3, 226+N in
book 4 and 272+N in book 5. For seasons 1–6, nothing past episode 60 or site
chapter 344 is filed, save a holder's filed death (season 8's holdings are under
Season 8, #2660): the death empties the seat wherever the record files it
(Olenna at 63, Euron at 72). No record is added: every holder the story names in
a seat has one.

## How the seats are told

- **The body** opens with Lord Eddard Stark of Winterfell, Warden of the North,
  at his gate: episode 1, site chapter 2 (Bran I; its cached page lists Lord of
  Winterfell and Warden of the North). It is a council: eight equal seats, none
  above the rest.
- **A seat's title is its castle**, in the Italian of the place records (Grande
  Inverno, Castel Granito, Delta delle Acque, Nido dell'Aquila, Alto Giardino,
  Lancia del Sole, Pyke, Capo Tempesta). A castle names no house and no gender,
  so a Frey, a Bolton, a prince of Dorne, a crowned Greyjoy and Lady Olenna sit
  under the same word. The body's label is "Lords Paramount" / "Lord supremi",
  after the records' "Lord supremo del Tridente".
- **Each seat is told with its first holder**, at that holder's gate or later:
  nothing opens before the holder's record, in either medium (owner ruling).
  Storm's End waits for its castle's record too (see Owner checks, O1).
- **The holder** is the one who rules the region from the castle: granted it by
  the crown, or raised by the region. A title held elsewhere, or a lordship
  under a living father, is not the seat (see Left out).
- **A death empties the seat** at the holder's death status step, even past
  episode 60, as One Piece's and Hunter x Hunter's bodies do (owner ruling). A
  captive keeps the seat unless their own role step, or a grant to someone else,
  takes it: Edmure's does at 30 / 197, while Cersei, the Faith's captive from
  269, keeps Casterly Rock. A holder whose castle is taken keeps the seat,
  unless their own role step says they lost it: Walder Frey's does in the show
  (55 to 58). An acting holder, a regent or a claimant takes no seat.
- **The two media.** A change only one medium tells carries its `source`; its
  other number only orders it. A show-only change past the books takes
  chapter 344. A books-only change takes an episode that keeps the seat's order,
  before the next holding both media tell.

## Seats and holdings

| Seat          | Holder            | Episode | Chapter | Medium | Scene                                                                                                                                                                                                  | Pages read                                                                                                                                                                                                |
| ------------- | ----------------- | ------: | ------: | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Winterfell    | Eddard Stark      |       1 |       2 | both   | Lord of Winterfell at the deserter's execution (Bran I), his gate and role step                                                                                                                        | A Game of Thrones Chapter 1, Bran I (cache), his `role` step                                                                                                                                              |
| Winterfell    | vacant            |       9 |      66 | both   | Beheaded (Arya V; "Baelor")                                                                                                                                                                            | his `status` step, A Game of Thrones Chapter 65 (cache)                                                                                                                                                   |
| Winterfell    | Robb Stark        |      10 |      72 | both   | The news reaches his camp and his lords proclaim him King in the North (Catelyn XI; "Fire and Blood")                                                                                                  | his `role` step, A Game of Thrones Chapter 71 (cache), [Lord of Winterfell](https://gameofthrones.fandom.com/index.php?oldid=717470)                                                                      |
| Winterfell    | vacant            |      29 |     195 | both   | Killed at the Red Wedding                                                                                                                                                                              | his `status` step                                                                                                                                                                                         |
| Winterfell    | Roose Bolton      |      30 |     197 | both   | Named Warden of the North for the Red Wedding (Tyrion VI; "Mhysa")                                                                                                                                     | A Storm of Swords Chapter 53 (cache), his `role` step, [Lord of Winterfell](https://gameofthrones.fandom.com/index.php?oldid=717470), [Roose Bolton](https://iceandfire.fandom.com/index.php?oldid=24975) |
| Winterfell    | Ramsay Bolton     |      52 |     344 | show   | He kills his father and is Lord Bolton, master of Winterfell ("Home")                                                                                                                                  | his `role` step, [Lord of Winterfell](https://gameofthrones.fandom.com/index.php?oldid=717470)                                                                                                            |
| Winterfell    | vacant            |      59 |     344 | show   | Dead after the Battle of the Bastards                                                                                                                                                                  | his `status` step                                                                                                                                                                                         |
| Winterfell    | Jon Snow          |      60 |     344 | show   | The northern lords proclaim him King in the North ("The Winds of Winter")                                                                                                                              | his `role` step, [Jon Snow](https://gameofthrones.fandom.com/index.php?oldid=749120)                                                                                                                      |
| Casterly Rock | Tywin Lannister   |       7 |      57 | both   | Lord Tywin of Casterly Rock at his army's camp (Tyrion VII), his gate and role step                                                                                                                    | A Game of Thrones Chapter 56 (cache), [Tywin Lannister](https://gameofthrones.fandom.com/index.php?oldid=748203)                                                                                          |
| Casterly Rock | vacant            |      40 |     221 | both   | Shot by Tyrion                                                                                                                                                                                         | his `status` step                                                                                                                                                                                         |
| Casterly Rock | Cersei Lannister  |      41 |     233 | books  | As Tywin's eldest child she is acknowledged Lady of Casterly Rock; Cersei I (229) and Cersei II (233) index the title, and the holding takes the safe later one                                        | [House Lannister](https://iceandfire.fandom.com/index.php?oldid=25682), A Feast for Crows Chapters 3 and 7 (cache)                                                                                        |
| Riverrun      | Hoster Tully      |      23 |      72 | books  | On his sickbed when Catelyn comes home (Catelyn XI); the show meets him dead                                                                                                                           | A Game of Thrones Chapter 71 (cache), his record                                                                                                                                                          |
| Riverrun      | Edmure Tully      |      23 |     179 | show   | Lord at his father's funeral ("Walk of Punishment"); chapter 179, Hoster's death in the books, only orders it                                                                                          | Hoster's `status` step, [Edmure Tully](https://gameofthrones.fandom.com/index.php?oldid=731983) (its infobox cites GOT303 for the title)                                                                  |
| Riverrun      | Edmure Tully      |      26 |     179 | books  | Lord after his father (Catelyn IV); episode 26, his role step's, only orders it                                                                                                                        | his `role` step                                                                                                                                                                                           |
| Riverrun      | vacant            |      30 |     197 | books  | A captive of the Freys; Tywin says the crown will grant Riverrun to Emmon Frey once the Blackfish yields                                                                                               | A Storm of Swords Chapter 53 (cache), Edmure's `role` and `status` steps                                                                                                                                  |
| Riverrun      | Walder Frey       |      30 |     197 | show   | Lord of the Crossing and of Riverrun ("Mhysa")                                                                                                                                                         | his `role` step, [Walder Frey](https://gameofthrones.fandom.com/index.php?oldid=728091)                                                                                                                   |
| Riverrun      | vacant            |      55 |     344 | show   | The Blackfish retakes the castle; Walder's role step says he has lost it ("The Door")                                                                                                                  | his and Brynden's `role` steps                                                                                                                                                                            |
| Riverrun      | Emmon Frey        |      58 |     270 | books  | Named Lord of Riverrun at Jaime V (259), he holds the castle once it yields (Jaime VII); he holds the castle, not the region                                                                           | A Feast for Crows Chapters 33 and 44 (cache), his `role` step                                                                                                                                             |
| Riverrun      | Walder Frey       |      58 |     270 | show   | Riverrun back in Frey hands after its surrender ("No One")                                                                                                                                             | his `role` step                                                                                                                                                                                           |
| Riverrun      | vacant            |      60 |     344 | show   | Killed by Arya                                                                                                                                                                                         | his `status` step                                                                                                                                                                                         |
| The Eyrie     | Robin Arryn       |       5 |      35 | both   | Lord of the Eyrie, a child on his mother's lap (Catelyn VI; "The Wolf and the Lion"), his gate and role step                                                                                           | A Game of Thrones Chapter 34 (cache), his `role` step                                                                                                                                                     |
| Highgarden    | Mace Tyrell       |      32 |     139 | both   | Lord of Highgarden at the court of rewards (Sansa VIII), his gate and role step                                                                                                                        | A Clash of Kings Chapter 65 (cache), his `role` step                                                                                                                                                      |
| Highgarden    | Olenna Tyrell     |      60 |     344 | show   | Mace dies in the Great Sept and she is the head of House Tyrell ("The Winds of Winter"). Her lordship is effective, not a title the episode gives: the wiki says she "assumed House Tyrell's lordship" | her `role` step, Mace's `status` step, [Olenna Tyrell](https://gameofthrones.fandom.com/index.php?oldid=749445), [House Tyrell](https://gameofthrones.fandom.com/index.php?oldid=743871)                  |
| Highgarden    | vacant            |      63 |     344 | show   | Dead at Highgarden ("The Queen's Justice"), past the stage: a filed death empties the seat                                                                                                             | her `status` step in `records/season-3.ts`                                                                                                                                                                |
| Sunspear      | Doran Martell     |      44 |     228 | both   | Prince of Dorne (The Captain of Guards), his gate and role                                                                                                                                             | A Feast for Crows Chapter 2 (cache), [Doran Martell](https://gameofthrones.fandom.com/index.php?oldid=749062)                                                                                             |
| Sunspear      | vacant            |      51 |     344 | show   | Killed by Ellaria ("The Red Woman")                                                                                                                                                                    | his `status` step                                                                                                                                                                                         |
| Pyke          | Balon Greyjoy     |      12 |      85 | both   | Lord of the Iron Islands at Pyke (Theon I; "The Night Lands"), his gate and role step                                                                                                                  | A Clash of Kings Chapter 11 (cache), his `role` step                                                                                                                                                      |
| Pyke          | vacant            |      52 |     189 | both   | Fallen from a bridge at Pyke                                                                                                                                                                           | his `status` step, A Storm of Swords Chapter 45 (cache)                                                                                                                                                   |
| Pyke          | Euron Greyjoy     |      55 |     245 | both   | The kingsmoot shouts him king (The Drowned Man; "The Door")                                                                                                                                            | A Feast for Crows Chapter 19 (cache), his `role` steps                                                                                                                                                    |
| Pyke          | vacant            |      72 |     344 | show   | Killed by Jaime below the Red Keep ("The Bells"), past the stage: a filed death empties the seat                                                                                                       | his `status` step (#2524), Game of Thrones Wiki, The Bells                                                                                                                                                |
| Storm's End   | Renly Baratheon   |      18 |     105 | books  | Lord of Storm's End since Sansa I (16); the seat waits for the castle's record, Catelyn III, where his host camps below it                                                                             | A Game of Thrones Chapter 15 and A Clash of Kings Chapter 31 (cache), the `storms-end` place record                                                                                                       |
| Storm's End   | vacant            |      18 |     107 | books  | Killed by the shadow                                                                                                                                                                                   | his `status` step                                                                                                                                                                                         |
| Storm's End   | Stannis Baratheon |      18 |     105 | show   | Renly's stormlords swear to him in "The Ghost of Harrenhal" (15) and he takes the castle as his own; the seat opens with the castle's record                                                           | [Stannis Baratheon](https://gameofthrones.fandom.com/index.php?oldid=745076) (its infobox cites GOT205), [Lord of Storm's End](https://gameofthrones.fandom.com/index.php?oldid=726972), his gate (11)    |
| Storm's End   | vacant            |      50 |     344 | show   | Killed by Brienne ("Mother's Mercy")                                                                                                                                                                   | his `status` step                                                                                                                                                                                         |
| Storm's End   | Stannis Baratheon |      18 |     118 | books  | The castle yields once Ser Cortnay is dead (Tyrion X)                                                                                                                                                  | A Clash of Kings Chapters 44 and 45 (cache), [Stannis Baratheon](https://iceandfire.fandom.com/index.php?oldid=25119), [Lord Paramount](https://iceandfire.fandom.com/index.php?oldid=26184)              |

The description has one version, at the body's gate (1 / 2). It names no one and
no change of holder.

## Left out

| Holding                                                         | Medium | Reason                                                                                                                                                                                        |
| --------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Robb as acting Lord of Winterfell while Eddard is Hand          | both   | Acting: Eddard keeps the seat                                                                                                                                                                 |
| Bran, Lord of Winterfell in his brother's absence, from 11 / 90 | both   | Acting, his role step says so: Robb keeps the seat                                                                                                                                            |
| Theon, Prince of Winterfell, from 16 / 120                      | both   | He takes the castle for his father: a claimant. Robb keeps the seat; the Game of Thrones Wiki lists Theon's lordship as disputed                                                              |
| Ramsay, Lord of Winterfell by marriage in the books, 309        | books  | He holds the castle under his father, the Warden, who rules the North from it; the Ice and Fire Wiki gives Roose as Lord Paramount of the North and Ramsay as Lord of Winterfell              |
| Sansa, Lady of Winterfell, from episode 60                      | show   | The Game of Thrones Wiki's page dates the title to "The Winds of Winter"; her role step says only that she is back at Winterfell, and the lords raise Jon. Owner check O3: Jon keeps the seat |
| Jaime or Tyrion as Lord of Casterly Rock after Tywin            | both   | Neither takes it in the stage: Jaime stays in the Kingsguard, Tyrion is a fugitive                                                                                                            |
| Cersei as Lady of Casterly Rock after Tywin                     | show   | The Game of Thrones Wiki's Cersei page says no mention was made of who holds Tywin's titles after his death, so the show's seat stays vacant                                                  |
| Petyr Baelish, Lord Paramount of the Trident, from 139          | books  | The region's overlord by grant, but not seated: he holds the title from Harrenhal, and the seat is Riverrun's castle, which the Tullys and then Emmon hold                                    |
| The Blackfish at Riverrun, 55 to 58                             | show   | He holds the castle for the captive Edmure: acting                                                                                                                                            |
| Lysa Arryn, Lady of the Eyrie                                   | both   | Regent for Robin                                                                                                                                                                              |
| Petyr Baelish, Lord Protector of the Vale, from 236             | books  | Regent for Robin                                                                                                                                                                              |
| Ellaria Sand, in control of Dorne from 53                       | show   | She rules Dorne with no title in the stage (her role step; the Game of Thrones Wiki names her ruler of Dorne only in its succession box). Owner check O4: she stays out                       |
| Arianne Martell, Doran's heir                                   | books  | An heir: Doran is alive at 344                                                                                                                                                                |
| Euron in the Seastone Chair before the kingsmoot, 244           | books  | He seizes it the day after Balon's death; Aeron calls the kingsmoot against him. A claimant until 245                                                                                         |
| Asha, Victarion and the other claimants at the kingsmoot        | books  | Claimants                                                                                                                                                                                     |
| Yara, claimant at the kingsmoot, 55                             | show   | Claimant                                                                                                                                                                                      |
| Yara, back in the Iron Islands in season 8                      | show   | Past the stage, her role steps file no title; the seat stays vacant from Euron's death                                                                                                        |
| Joffrey and Tommen as Lords of Storm's End                      | show   | The Game of Thrones Wiki says "presumably", from a map; no episode tells it                                                                                                                   |

## Owner checks

Resolved by the independent verifier's review of #2509:

- **O1. Storm's End opens late.** Its seat's title names the castle, so the seat
  waits for the castle's place record (18 / 105, `records/season-2.ts`); the
  leak scan fails a title that names a place before its record. Renly is lord
  from Sansa I (16) in the books and at the parley near the castle in "Garden of
  Bones" (14) in the show
  ([Storm's End](https://gameofthrones.fandom.com/index.php?oldid=749060),
  [Renly Baratheon](https://gameofthrones.fandom.com/index.php?oldid=745074)).
  Accepted as late, not a leak.
- **O3. Winterfell at 60.** Jon stays: he rules the region, and the infobox of
  [Sansa Stark](https://gameofthrones.fandom.com/index.php?oldid=735757) cites
  her title from GOT701 (episode 61), past the stage.
- **O4. Dorne after Doran.** Ellaria stays out: she rules without the title.
- **O5. Winterfell after the Red Wedding.** Roose stays, in both media.
- **O6. The Trident.** Littlefinger, the books' Lord Paramount of the Trident
  from 139, is the region's overlord but is not seated; Emmon holds the castle
  from 270.
- **O7. Casterly Rock after Tywin.** Cersei in the books from 233; vacant in the
  show.

## Unverified

- Edmure's role step says "Lord of Riverrun" from 26 / 179 in both media, while
  the show's seat has him lord from 23. The step's comment keeps 26 on purpose
  (#1635: Hoster is dead when the record opens, so a second step at 23 cannot be
  told apart), so moving it is left for a follow-up and an owner check.
- Walder Frey losing Riverrun at 55 and regaining it at 58: the seat follows his
  role steps, which rest on the Game of Thrones Wiki's pages for "The Door" and
  "No One"; no line of either episode was viewed.
- No frame or line of any episode was viewed; page numbers of the books were not
  checked.

## Season 7 (#2574)

Episodes 61 to 67, the show's alone, move one seat: Highgarden falls vacant at
Olenna's death (63), filed above. Every other seat holds what episode 60 left.

| Seat          | Season 7                                                                                                                                                                                                                                           | Holding          | Pages read                                                                                                                                                                                                                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Winterfell    | Jon, King in the North, sails to Dragonstone and leaves Sansa to rule the North while he is away (62, her `role` step); acting, she takes no seat. Bran declines the lordship (63). Jon pledges himself to Daenerys (66) and still rules the North | Jon, unchanged   | [Lord of Winterfell](https://gameofthrones.fandom.com/index.php?oldid=717470), [Sansa Stark](https://gameofthrones.fandom.com/index.php?oldid=735757), [Jon Snow](https://gameofthrones.fandom.com/index.php?oldid=749120), Sansa's and Jon's steps                                                 |
| Casterly Rock | The Unsullied take the castle (63); no lord is named                                                                                                                                                                                               | vacant           | [Lord of Casterly Rock](https://gameofthrones.fandom.com/index.php?oldid=734894), the castle's place record                                                                                                                                                                                         |
| Riverrun      | Arya poisons the Freys at the Twins (61); the wiki calls the lordship uncertain                                                                                                                                                                    | vacant           | [Lord of Riverrun](https://gameofthrones.fandom.com/index.php?oldid=685699), [Edmure Tully](https://gameofthrones.fandom.com/index.php?oldid=731983)                                                                                                                                                |
| The Eyrie     | Littlefinger is named Lord Protector of the Vale and dies at Winterfell (67): a regent, never seated                                                                                                                                               | Robin, unchanged | [Lord of the Eyrie](https://gameofthrones.fandom.com/index.php?oldid=685696), [Petyr Baelish](https://gameofthrones.fandom.com/index.php?oldid=733529), [Robin Arryn](https://gameofthrones.fandom.com/index.php?oldid=727939)                                                                      |
| Highgarden    | The Lannisters take the castle and Olenna dies (63). Randyll is promised the Wardenship of the South (62), not the castle; Bronn's lordship comes in season 8                                                                                      | vacant from 63   | [Lord of Highgarden](https://gameofthrones.fandom.com/index.php?oldid=698156), [Olenna Tyrell](https://gameofthrones.fandom.com/index.php?oldid=749445), [Randyll Tarly](https://gameofthrones.fandom.com/index.php?oldid=731311), [Bronn](https://gameofthrones.fandom.com/index.php?oldid=742810) |
| Sunspear      | Ellaria, ruling without a title, is taken at sea (62)                                                                                                                                                                                              | vacant           | her `role` steps                                                                                                                                                                                                                                                                                    |
| Pyke          | Euron, Cersei's ally and the commander of her fleet from 63                                                                                                                                                                                        | Euron, unchanged | [Euron Greyjoy](https://gameofthrones.fandom.com/index.php?oldid=748954), his `role` step                                                                                                                                                                                                           |
| Storm's End   | No lord until Gendry in season 8                                                                                                                                                                                                                   | vacant           | [Lord of Storm's End](https://gameofthrones.fandom.com/index.php?oldid=726972)                                                                                                                                                                                                                      |

### Owner checks

- **O8. Winterfell in season 7.** The Game of Thrones Wiki styles Sansa Lady of
  Winterfell from episode 60 and cites it to "Dragonstone" (61). She rules the
  North for Jon, the king, who rules the region from the castle until he leaves
  it, so the seat stays with him, as O3 held at 60.

## Season 8 (#2660)

Episodes 68 to 73, the show's alone, move four seats. Each holding is
`source: 'episode'`, with chapter 344 only to order it, at the episode its
holder's `role` step gives; the page cited in each row gives the title.

The body's description gets a second version at 73, the show's alone: the North
leaves the realm and the king is hailed Lord of the Six Kingdoms
([The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992)). A
book reader keeps the first.

| Seat          | Season 8                                                                                                                                                                                                      | Holding          | Pages read                                                                                                                                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Winterfell    | Jon has given up his crown, and the lords rebuke him ("Winterfell", 68). The Lord of Winterfell page gives Sansa the title, citing that episode, where Tyrion compliments her on it. Queen in the North at 73 | Sansa from 68    | [Lord of Winterfell](https://gameofthrones.fandom.com/index.php?oldid=717470), Sansa's and Jon's `role` steps at 68                                                                                                              |
| Casterly Rock | The wiki makes Tyrion lord after Cersei's and Jaime's deaths (72), by inference; no episode names him so                                                                                                      | vacant           | [Lord of Casterly Rock](https://gameofthrones.fandom.com/index.php?oldid=734894), [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992)                                                                     |
| Riverrun      | Edmure sits in the Dragonpit (73); the episode names no title, and his `role` step gives none                                                                                                                 | vacant           | [Lord of Riverrun](https://gameofthrones.fandom.com/index.php?oldid=685699), [Edmure Tully](https://gameofthrones.fandom.com/index.php?oldid=731983), [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992) |
| The Eyrie     | Robin sits in the Dragonpit (73)                                                                                                                                                                              | Robin, unchanged | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992)                                                                                                                                                       |
| Highgarden    | Promised the castle at 71, Bronn holds it as master of coin ("The Iron Throne", 73). The synopsis and the Lord of Highgarden page both give the title                                                         | Bronn from 73    | [Lord of Highgarden](https://gameofthrones.fandom.com/index.php?oldid=698156), [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992), his `role` step                                                       |
| Sunspear      | A new Prince of Dorne, unnamed and unfiled, sits in the Dragonpit (73)                                                                                                                                        | vacant           | [The Iron Throne](https://gameofthrones.fandom.com/index.php?oldid=742992)                                                                                                                                                       |
| Pyke          | Yara retakes the Iron Islands (71); Euron dies (72), filed before this section. Her title at 73 comes from the script alone                                                                                   | vacant from 72   | [Lord of the Iron Islands](https://gameofthrones.fandom.com/index.php?oldid=672276), [Yara Greyjoy](https://gameofthrones.fandom.com/index.php?oldid=732245), her `role` steps                                                   |
| Storm's End   | Daenerys legitimizes Gendry and names him Lord of Storm's End ("The Last of the Starks", 71), as the Lord of Storm's End page gives it                                                                        | Gendry from 71   | [Lord of Storm's End](https://gameofthrones.fandom.com/index.php?oldid=726972), [The Last of the Starks](https://gameofthrones.fandom.com/index.php?oldid=749435), his `role` step                                               |

### Owner checks

- **O11. Winterfell at 68.** Jon, who gave up his crown, is Warden of the North
  from 68, and the Lord of Winterfell page says that title is held apart from
  the lordship of Winterfell: "Jon as Warden of the North and Sansa as Lady of
  Winterfell". So Sansa takes the seat at 68. If the owner rules that Jon keeps
  it as Warden, Sansa takes it at 73, when he leaves for the Watch.
- **O10. Edmure, Yara and Tyrion at 73.** The wiki styles Edmure restored Lord
  of Riverrun, Yara Lady of the Iron Islands (citing the script) and Tyrion Lord
  of Casterly Rock (by inference). None of the three titles is spoken in an
  episode synopsis, and no `role` step gives one, so the seats stay vacant. If
  the owner rules otherwise, each takes the seat at 73.
