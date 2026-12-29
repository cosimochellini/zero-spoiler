# The Lords Paramount on the ranks page (#2509)

The body in `src/data/series/game-of-thrones/power/lords-paramount.ts`: eight
seats, one per great house's castle, in the epic's order: Winterfell, Casterly
Rock, Riverrun, the Eyrie, Highgarden, Sunspear, Pyke and Storm's End. Show
facts were read through the Game of Thrones Wiki API, book facts through the A
Wiki of Ice and Fire chapter pages in the shared Firecrawl cache
(`.gate/firecrawl/`) and the Ice and Fire Wiki API, at the revisions pinned in
`sources.json`. Site chapters count every prologue: A Wiki of Ice and Fire's
"Chapter N" is site N+1 in book 1, 74+N in book 2, 144+N in book 3, 226+N in
book 4 and 272+N in book 5. Nothing past episode 60 or site chapter 344 is
filed. No record is added: every holder the story names in a seat has one.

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
  Storm's End waits for its castle's record too (see Unverified).
- **The holder** is the one who rules the region from the castle: granted it by
  the crown, or raised by the region. A title held elsewhere, or a lordship
  under a living father, is not the seat (see Left out).
- **A death empties the seat** at the holder's death status step, even past
  episode 60, as One Piece's and Hunter x Hunter's bodies do (owner ruling). A
  captive is stripped of it, as Edmure's role step is at 30 / 197. A holder
  whose castle is taken keeps the seat, unless their own role step says they
  lost it: Walder Frey's does in the show (55 to 58). An acting holder, a regent
  or a claimant takes no seat.
- **The two media.** A change only one medium tells carries its `source`; its
  other number only orders it. A show-only change past the books takes
  chapter 344. A books-only change takes an episode that keeps the seat's order,
  before the next holding both media tell.

## Seats and holdings

| Seat          | Holder            | Episode | Chapter | Medium | Scene                                                                                                                      | Pages read                                                                                                                                                                                                |
| ------------- | ----------------- | ------: | ------: | ------ | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Winterfell    | Eddard Stark      |       1 |       2 | both   | Lord of Winterfell at the deserter's execution (Bran I), his gate and role step                                            | A Game of Thrones Chapter 1, Bran I (cache), his `role` step                                                                                                                                              |
| Winterfell    | vacant            |       9 |      66 | both   | Beheaded (Arya V; "Baelor")                                                                                                | his `status` step, A Game of Thrones Chapter 65 (cache)                                                                                                                                                   |
| Winterfell    | Robb Stark        |      10 |      72 | both   | The news reaches his camp and his lords proclaim him King in the North (Catelyn XI; "Fire and Blood")                      | his `role` step, A Game of Thrones Chapter 71 (cache), [Lord of Winterfell](https://gameofthrones.fandom.com/index.php?oldid=717470)                                                                      |
| Winterfell    | vacant            |      29 |     195 | both   | Killed at the Red Wedding                                                                                                  | his `status` step                                                                                                                                                                                         |
| Winterfell    | Roose Bolton      |      30 |     197 | both   | Named Warden of the North for the Red Wedding (Tyrion VI; "Mhysa")                                                         | A Storm of Swords Chapter 53 (cache), his `role` step, [Lord of Winterfell](https://gameofthrones.fandom.com/index.php?oldid=717470), [Roose Bolton](https://iceandfire.fandom.com/index.php?oldid=24975) |
| Winterfell    | Ramsay Bolton     |      52 |     344 | show   | He kills his father and is Lord Bolton, master of Winterfell ("Home")                                                      | his `role` step, [Lord of Winterfell](https://gameofthrones.fandom.com/index.php?oldid=717470)                                                                                                            |
| Winterfell    | vacant            |      59 |     344 | show   | Dead after the Battle of the Bastards                                                                                      | his `status` step                                                                                                                                                                                         |
| Winterfell    | Jon Snow          |      60 |     344 | show   | The northern lords proclaim him King in the North ("The Winds of Winter")                                                  | his `role` step, [Jon Snow](https://gameofthrones.fandom.com/index.php?oldid=749120)                                                                                                                      |
| Casterly Rock | Tywin Lannister   |       7 |      57 | both   | Lord Tywin of Casterly Rock at his army's camp (Tyrion VII), his gate and role step                                        | A Game of Thrones Chapter 56 (cache), [Tywin Lannister](https://gameofthrones.fandom.com/index.php?oldid=748203)                                                                                          |
| Casterly Rock | vacant            |      40 |     221 | both   | Shot by Tyrion; neither medium names a new lord in the stage                                                               | his `status` step                                                                                                                                                                                         |
| Riverrun      | Hoster Tully      |      23 |      72 | books  | On his sickbed when Catelyn comes home (Catelyn XI); the show meets him dead                                               | A Game of Thrones Chapter 71 (cache), his record                                                                                                                                                          |
| Riverrun      | vacant            |      23 |     179 | show   | His funeral ("Walk of Punishment"); chapter 179, his death in the books, only orders it                                    | his `status` step                                                                                                                                                                                         |
| Riverrun      | Edmure Tully      |      26 |     179 | both   | Lord after his father (Catelyn IV; "The Climb")                                                                            | his `role` step                                                                                                                                                                                           |
| Riverrun      | vacant            |      30 |     197 | books  | A captive of the Freys; Tywin says the crown will grant Riverrun to Emmon Frey once the Blackfish yields                   | A Storm of Swords Chapter 53 (cache), Edmure's `role` and `status` steps                                                                                                                                  |
| Riverrun      | Walder Frey       |      30 |     197 | show   | Lord of the Crossing and of Riverrun ("Mhysa")                                                                             | his `role` step, [Walder Frey](https://gameofthrones.fandom.com/index.php?oldid=728091)                                                                                                                   |
| Riverrun      | vacant            |      55 |     344 | show   | The Blackfish retakes the castle; Walder's role step says he has lost it ("The Door")                                      | his and Brynden's `role` steps                                                                                                                                                                            |
| Riverrun      | Emmon Frey        |      57 |     259 | books  | Named Lord of Riverrun, the castle still holding out (Jaime V), his gate and role step                                     | A Feast for Crows Chapter 33 (cache), his `role` step                                                                                                                                                     |
| Riverrun      | Walder Frey       |      58 |     270 | show   | Riverrun back in Frey hands after its surrender ("No One")                                                                 | his `role` step                                                                                                                                                                                           |
| Riverrun      | vacant            |      60 |     344 | show   | Killed by Arya                                                                                                             | his `status` step                                                                                                                                                                                         |
| The Eyrie     | Robin Arryn       |       5 |      35 | both   | Lord of the Eyrie, a child on his mother's lap (Catelyn VI; "The Wolf and the Lion"), his gate and role step               | A Game of Thrones Chapter 34 (cache), his `role` step                                                                                                                                                     |
| Highgarden    | Mace Tyrell       |      32 |     139 | both   | Lord of Highgarden at the court of rewards (Sansa VIII), his gate and role step                                            | A Clash of Kings Chapter 65 (cache), his `role` step                                                                                                                                                      |
| Highgarden    | Olenna Tyrell     |      60 |     344 | show   | Mace dies in the Great Sept and she is the head of House Tyrell ("The Winds of Winter")                                    | her `role` step, Mace's `status` step, [Olenna Tyrell](https://gameofthrones.fandom.com/index.php?oldid=749445)                                                                                           |
| Sunspear      | Doran Martell     |      44 |     228 | both   | Prince of Dorne (The Captain of Guards), his gate and role                                                                 | A Feast for Crows Chapter 2 (cache), [Doran Martell](https://gameofthrones.fandom.com/index.php?oldid=749062)                                                                                             |
| Sunspear      | vacant            |      51 |     344 | show   | Killed by Ellaria ("The Red Woman")                                                                                        | his `status` step                                                                                                                                                                                         |
| Pyke          | Balon Greyjoy     |      12 |      85 | both   | Lord of the Iron Islands at Pyke (Theon I; "The Night Lands"), his gate and role step                                      | A Clash of Kings Chapter 11 (cache), his `role` step                                                                                                                                                      |
| Pyke          | vacant            |      52 |     189 | both   | Fallen from a bridge at Pyke                                                                                               | his `status` step, A Storm of Swords Chapter 45 (cache)                                                                                                                                                   |
| Pyke          | Euron Greyjoy     |      55 |     245 | both   | The kingsmoot shouts him king (The Drowned Man; "The Door")                                                                | A Feast for Crows Chapter 19 (cache), his `role` steps                                                                                                                                                    |
| Storm's End   | Renly Baratheon   |      18 |     105 | books  | Lord of Storm's End since Sansa I (16); the seat waits for the castle's record, Catelyn III, where his host camps below it | A Game of Thrones Chapter 15 and A Clash of Kings Chapter 31 (cache), the `storms-end` place record                                                                                                       |
| Storm's End   | vacant            |      18 |     107 | books  | Killed by the shadow                                                                                                       | his `status` step                                                                                                                                                                                         |
| Storm's End   | vacant            |      18 |     105 | show   | The castle's record opens in "The Prince of Winterfell"; Renly has been dead since "The Ghost of Harrenhal" (15)           | the `storms-end` place record, Renly's `status` step                                                                                                                                                      |
| Storm's End   | Stannis Baratheon |      18 |     118 | books  | The castle yields once Ser Cortnay is dead (Tyrion X)                                                                      | A Clash of Kings Chapters 44 and 45 (cache), [Stannis Baratheon](https://iceandfire.fandom.com/index.php?oldid=25119), [Lord Paramount](https://iceandfire.fandom.com/index.php?oldid=26184)              |

The description has one version, at the body's gate (1 / 2). It names no one and
no change of holder.

## Left out

| Holding                                                         | Medium | Reason                                                                                                                                                                                            |
| --------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Robb as acting Lord of Winterfell while Eddard is Hand          | both   | Acting: Eddard keeps the seat                                                                                                                                                                     |
| Bran, Lord of Winterfell in his brother's absence, from 11 / 90 | both   | Acting, his role step says so: Robb keeps the seat                                                                                                                                                |
| Theon, Prince of Winterfell, from 16 / 120                      | both   | He takes the castle for his father: a claimant. Robb keeps the seat; the Game of Thrones Wiki lists Theon's lordship as disputed                                                                  |
| Ramsay, Lord of Winterfell by marriage in the books, 309        | books  | He holds the castle under his father, the Warden, who rules the North from it; the Ice and Fire Wiki gives Roose as Lord Paramount of the North and Ramsay as Lord of Winterfell                  |
| Sansa, Lady of Winterfell, from episode 60                      | show   | The Game of Thrones Wiki's page dates the title to "The Winds of Winter"; her role step says only that she is back at Winterfell, and the lords raise Jon. Owner check                            |
| Jaime or Tyrion as Lord of Casterly Rock after Tywin            | both   | Neither takes it in the stage: Jaime stays in the Kingsguard, Tyrion is a fugitive                                                                                                                |
| Petyr Baelish, Lord Paramount of the Trident, from 139          | books  | A title of the riverlands held from Harrenhal: the seat is Riverrun's castle, which the Tullys and then Emmon hold. Owner check                                                                   |
| The Blackfish at Riverrun, 55 to 58                             | show   | He holds the castle for the captive Edmure: acting                                                                                                                                                |
| Lysa Arryn, Lady of the Eyrie                                   | both   | Regent for Robin                                                                                                                                                                                  |
| Petyr Baelish, Lord Protector of the Vale, from 236             | books  | Regent for Robin                                                                                                                                                                                  |
| Ellaria Sand, in control of Dorne from 53                       | show   | She rules Dorne with no title in the stage (her role step; the Game of Thrones Wiki names her ruler of Dorne only in its succession box). Owner check                                             |
| Arianne Martell, Doran's heir                                   | books  | An heir: Doran is alive at 344                                                                                                                                                                    |
| Euron in the Seastone Chair before the kingsmoot, 244           | books  | He seizes it the day after Balon's death; Aeron calls the kingsmoot against him. A claimant until 245                                                                                             |
| Asha, Victarion and the other claimants at the kingsmoot        | books  | Claimants                                                                                                                                                                                         |
| Yara, claimant at the kingsmoot, 55                             | show   | Claimant                                                                                                                                                                                          |
| Stannis at Storm's End after Renly, from 15                     | show   | The Game of Thrones Wiki's Stannis page cites "The Ghost of Harrenhal" for the title, but the episode's synopsis says only that Renly's bannermen join him. Unconfirmed, so the seat stays vacant |
| Joffrey and Tommen as Lords of Storm's End                      | show   | The Game of Thrones Wiki says "presumably", from a map; no episode tells it                                                                                                                       |
| Stannis's death, 50                                             | show   | He holds no seat in the show                                                                                                                                                                      |

## Unverified

- **Storm's End opens late.** Its seat's title names the castle, so the seat
  waits for the castle's place record (18 / 105, `records/season-2.ts`); the
  leak scan fails a title that names a place before its record. Renly is lord
  from Sansa I (16) in the books and at the parley near the castle in "Garden of
  Bones" (14) in the show
  ([Storm's End](https://gameofthrones.fandom.com/index.php?oldid=749060),
  [Renly Baratheon](https://gameofthrones.fandom.com/index.php?oldid=745074)),
  but the show's reader meets the seat vacant, and the books' at 105. Owner
  check: open the castle's record earlier, or keep the seat late.
- Walder Frey losing Riverrun at 55 and regaining it at 58: the seat follows his
  role steps, which rest on the Game of Thrones Wiki's pages for "The Door" and
  "No One"; no line of either episode was viewed.
- No frame or line of any episode was viewed; page numbers of the books were not
  checked.
