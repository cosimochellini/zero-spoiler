# Game of Thrones, season 7 places: research notes

Research for the places of the seventh stage (#2551): season 7 of the show
(episodes 61–67), the first stage past the books. Each place's pages are under
its key in `game-of-thrones.json`, and every Game of Thrones Wiki page read is
pinned in `sources.json`. No text is copied from the sources, and no transcript
was read.

## Rules

The stage-6 rules (`game-of-thrones-season-6-places.md`), with the epic's
(#2548):

- **What is filed.** A place season 7 visits for the first time. Roads and camps
  are not filed; rooms, buildings and gates inside a filed place fold into it;
  regions stay regions. Places filed in earlier stages are not filed again.
- **Gates.** A place opens at its first explicit naming signal inside the stage,
  even before the visit (`filing-records` §2): a name said aloud or a caption. A
  vision or an unnamed visit does not count.
- **Show only.** Every record and step is `source: 'episode'`; chapter 344, the
  books' last site chapter, only orders it (#852). The books never reach the
  stage, so no place both media name can be filed as named only (#1035), and
  none is.
- **Earlier places.** A place filed earlier gains only the steps it needs: its
  first visit, when season 7 is the first to show it, as a `visits` entry in the
  module that filed it (#1991's precedent). A place can take one visit at
  chapter 344 only (`archive.test.ts`: visits are distinct in both units and
  after the place's own chapter).
- **Scope.** Nothing past episode 67 is told as reached.
- **Map.** Each new place gets a point in `map/points.ts` inside its region; no
  outline changes and no new region.
- **Not viewed.** The episodes were not viewed. Facts follow the Game of Thrones
  Wiki's season 7 episode and Appearances pages and its place pages.

The candidates are the Locations and Mentions of the seven season 7 Appearances
pages, the synopsis of each episode page, and the epic's examples (Dragonstone's
interiors, the dragonpit, Eastwatch, the frozen lake beyond the Wall, the
Goldroad battlefield, the Citadel's rooms).

## Places visited (1)

| Place       | Episode | Chapter | Source  | Naming                                                                         |
| ----------- | ------- | ------- | ------- | ------------------------------------------------------------------------------ |
| `dragonpit` | 61      | 344     | episode | "Dragonstone": Geoff, a Lannister soldier on the road, says he found it a ruin |

The name is first said in "Dragonstone" (61): the Dragonpit's page cites the
episode for it, and the episode's notes call the soldiers' line its first
mention in a live-action episode. The first visit is the summit of "The Dragon
and the Wolf" (67). The gate takes the naming, as `filing-records` §2 rules
(Mandai City, named as the rendezvous before the visit). The record's chapter is
344, and a visit needs a later chapter, so the summit cannot be a `visits`
entry: the log says only what the soldier says (owner check below).

The books name it (at least at site 152), but no book shares this stage, so it
stays show only.

It has its own drawing (the broken ring of tiers, its front wall fallen low, and
one tall wall of arches; the accent is that wall), `filedHere: []` for the cast
groups (#2552) to fill, and a point on the map. Its texts and its drawing hold
only what episode 61 tells, a ruin in the capital: the arena, its dragons' past
and the skulls inside are first seen at 67, and nothing of them is drawn or
written (verifier, #2592).

## Map points (1)

| Place       | Region         | x   | y   |
| ----------- | -------------- | --- | --- |
| `dragonpit` | the-crownlands | 326 | 512 |

On the hill above Flea Bottom, north-east of the Red Keep, as the Dragonpit's
page places it, by eye, inside the Crownlands' polygon (`points.test.ts`). No
region gains its first place.

## First visits to earlier places (3)

| Place           | Module        | Episode | Chapter | Source  | Scene                                                           |
| --------------- | ------------- | ------- | ------- | ------- | --------------------------------------------------------------- |
| `casterly-rock` | `season-1.ts` | 63      | 344     | episode | "The Queen's Justice": the Unsullied take it through the sewers |
| `highgarden`    | `season-2.ts` | 63      | 344     | episode | "The Queen's Justice": the Lannister army takes it              |
| `eastwatch`     | `season-1.ts` | 65      | 344     | episode | "Eastwatch": Jon's party lands and sets out beyond the Wall     |

Each was filed as named only and first shown in season 7 (the place pages'
history sections and the episodes' Locations). Eastwatch's fall in "The Dragon
and the Wolf" (67) is already a drawing stage (#1236); a second visit cannot
share chapter 344, so the first visit is the one told.

## Out, with the reason

- **A road**: the Goldroad (64, 65), where the Loot Train is attacked. The show
  names it only in season 8 (the place page cites `GOT804` and `GOT806`), and
  roads are not filed.
- **Folded into a filed place**: the Blackwater Rush (64, 65; Randyll calls it
  "the Blackwater" in 64), folded into `blackwater-bay` in stage 2
  (`game-of-thrones-season-2-places.md`).
- **First visited in an earlier stage**: the Land of Always Winter (61, 65; seen
  in "Oathkeeper", 34, and season 6), a region too. The farmhouse where the
  Hound buries the farmer and his daughter (61; season 4).
- **Never named in the show**: Tumbleton, which the "The Spoils of War"
  Appearances page lists; its page cites only _House of the Dragon_. The Tower
  of Joy, in Bran's vision of Jon's birth (67): Bran says only "a tower in
  Dorne", as in stage 6. Pending, with no naming scene inside the show.
- **Descriptors, not names**: the frozen lake beyond the Wall (66), the mountain
  like an arrowhead (61, the Hound's vision; 66), the dragonglass mine under
  Dragonstone and its cave drawings (64, 65), the sept of Rhaegar's wedding in
  Bran's vision (67), the road where Arya meets the Lannister soldiers (61), the
  forest where she meets Nymeria (62).
- **Inside filed places**: on Dragonstone, the Chamber of the Painted Table (on
  screen from season 2), the throne room and the mine; in Oldtown, the Citadel's
  library, restricted section and sickrooms (61 on) and the Hightower (60, the
  Oldtown visit); in King's Landing, the throne room, the black cells (63), the
  Tower of the Hand (67), Cersei's painted map, the Mud Gate (66, mentioned);
  Winterfell's godswood, great hall and rookery; Eastwatch's ice cells (65).
- **Filed, and visited again**: the Twins (61), Winterfell, King's Landing and
  the Red Keep, Oldtown and the Citadel, Dragonstone (61, Daenerys's landing),
  the Narrow Sea (62), the Inn at the Crossroads (62), Flea Bottom and the
  Street of Steel (65), the Wall and Castle Black (61), the Haunted Forest (67).
  These are returns, not first visits, so no `visits` entry (owner check:
  Dragonstone's change of hands at 61 has a Winterfell precedent at 59).
- **Named only, already filed** (every place under Mentions on the seven
  Appearances pages): Winter town, Old Valyria (`valyria`), the Whispering Wood,
  Hardhome, the Fist of the First Men, the Dothraki Sea, Blackwater Bay, the
  Eyrie, Horn Hill, Bear Island, Last Hearth, Karhold, Sunspear, Highgarden,
  Casterly Rock, Eastwatch-by-the-Sea, the Great Sept of Baelor, the Dragonpit
  (this issue), Asshai, Meereen, Naath, Volantis, Braavos, White Harbor, Pyke,
  Lord Harroway's Town, the Wall, Castle Black, Flea Bottom, King's Landing and
  the Citadel.
- **Named only, not filed**: the Sea of Dorne, the Fourteen Seas and the Cave of
  the Three-Eyed Raven (named here, never visited in season 7), the Mud Gate
  (inside King's Landing) and the River Road (a road). The books do not reach
  the stage, so a place one medium names stays out, as in every earlier stage.
- **Regions and lands**: the Riverlands, the North, the Reach, the Westerlands,
  the Crownlands, the Vale of Arryn, the Iron Islands, Dorne, beyond the Wall,
  Essos and Westeros.

## Open points

### Gates (owner checks)

- **The Dragonpit at 61**: the naming is the soldiers' line in "Dragonstone",
  read from the Dragonpit's page and the episode's notes, not from the episode.
  The other choice is 67, the summit, where the log could tell the visit; the
  rule as written takes 61.

### Steps not filed

- **Drawing stages on taken castles**: Casterly Rock (63, taken by the Unsullied
  and left) and Highgarden (63, taken by the Lannisters). Neither is destroyed
  or badly damaged, so `line-drawings` asks no stage; Harrenhal and Riverrun
  took one as an owner choice.
- **The Wall at Eastwatch**: the breach at 67 is Eastwatch's drawing stage
  (#1236); the Wall's own record keeps its drawing (owner check).
