# Game of Thrones, season 4 places: research notes

Research for the places of the fourth stage (#1743): season 4 of the show
(episodes 31–40) and _A Storm of Swords_ chapters 53–81, Tyrion VI to the
epilogue (site chapters 197–225; site = 144 + the chapter, epilogue 225). Each
place's pages are under its key in `game-of-thrones.json`, and every Game of
Thrones Wiki and Ice and Fire Wiki page read is pinned in `sources.json`. A Wiki
of Ice and Fire's chapter pages were read from the shared cache
(`.gate/firecrawl/`), unpinned. No text is copied from the sources.

## Rules

The stage-3 rules (`game-of-thrones-season-3-places.md`), restated:

- **What is filed.** A place a scene is set in, in either medium, and a place
  both media name in the stage and neither visits (#1035, #1476). Roads and
  camps are not filed; rooms, towers and gates inside a filed place fold into
  it; regions stay regions.
- **Gates.** A visited place opens in each medium at the first scene set there,
  once named in that medium; a place one medium visits and the other neither
  visits nor names in the stage is a `source` record, its other number only
  ordering it. A named-only place opens at each medium's first naming in the
  stage. The naming signal for places is the 2026-11-13 rule: a POV character's
  close-third narration counts as thought.
- **Dated steps.** A place filed earlier that the stage visits for the first
  time, or that the stage takes, sacks, burns or attacks, gets a dated `visits`
  entry with both pins, or a `source` when one medium alone tells it; a
  destroyed, badly damaged or taken place also gets a drawing stage. A place
  filed earlier and only visited again gets nothing. A place's visits need an
  episode and a chapter of their own, strictly after its gate.
- **Scope.** Nothing past episode 40 or site 225 is filed as reached; a book pin
  the other medium shows later keeps its later chapter (#852).
- **Not viewed.** Neither the episodes nor the books were viewed. Show gates
  follow the Game of Thrones Wiki's synopses, quotes, Appearances pages and
  place pages; book gates follow A Wiki of Ice and Fire's chapter pages (the
  Place row, the synopsis and the "Mentions: Places" list). A naming that rests
  only on a Mentions list is an owner check below. No fan transcript was used
  (owner, 2026-12-02).

The candidates come from the Place row and Mentions list of every chapter from
53 to the epilogue, crossed with the Locations and Mentions of every season 4
Appearances page and the place links of every season 4 episode page.

## Visited places

| Place      | Episode | Chapter | Note                                          |
| ---------- | ------- | ------- | --------------------------------------------- |
| `saltpans` | 40      | 218     | book only; Arya XIII, the show's port unnamed |

## Named-only places

| Place       | Episode | Chapter | Naming                                                   |
| ----------- | ------- | ------- | -------------------------------------------------------- |
| `sunspear`  | 31      | 197     | Lord Blackmont on Prince Doran; Tyrion VI, Tywin         |
| `naath`     | 34      | 215     | Missandei to Grey Worm; Daenerys VI (Mentions)           |
| `barrowton` | 40      | 199     | Aemon's eulogy for the dead brothers; Jon VII (Mentions) |

## Dated steps on earlier places

| Place           | Episode | Chapter | Step                                                      |
| --------------- | ------- | ------- | --------------------------------------------------------- |
| `meereen`       | 33      | 201     | the army at the walls, the city's champion killed         |
| `meereen`       | 34      | 215     | taken through the sewers; drawing stage (#1667)           |
| `moles-town`    | 38      | 199     | raided and left in ruins; drawing stage (#1741)           |
| `castle-black`  | 39      | 199     | attacked from the south; books-only drawing stage (#1741) |
| `the-wall`      | 39      | 208     | Mance's host at the gate, the giant in the tunnel         |
| `braavos`       | 36      | 210     | the show alone: Stannis and Davos at the Iron Bank        |
| `crasters-keep` | 35      | 212     | the show alone: raided and burned; new drawing stage      |
| `the-fingers`   | 35      | 212     | the books alone: Petyr's tower, Lysa's wedding            |

The only new drawing stage is Craster's Keep burning, the show's alone at 35 /
212: its roof gone but for the gable ends, flames and smoke in the gap.
Meereen's, Mole's Town's, Castle Black's and the Wall's stage-4 stages were
filed by the drawing audit (#1667) and the stage check (#1741); this child adds
the dated steps beside them.

## Open points

### Visited

- `saltpans`: Arya XIII (218), where Sandor says they will make for the Saltpans
  to find a ship, and Arya rides on there alone and boards the _Titan's
  Daughter_ for Braavos. The show's Arya reaches a harbour in "The Children"
  (40); the Game of Thrones Wiki gives it the name only as a book conjecture, so
  the record is the books' and episode 40 orders it. Its log holds at 218: the
  harbour's shops partly plundered by the war. The sack by Rorge's band is _A
  Feast for Crows_', past the stage. Italian "Saltpans" assumed. `filedHere` is
  empty: Ternesio Terys is pending in the Arya and the Hound inventory.

### Named only

- `sunspear`: show 31, Lord Blackmont tells Tyrion that Prince Doran's health
  keeps him at Sunspear (the place page's quote). Book 197, Tyrion VI, Tywin
  recounts Jon Arryn's talks with Prince Doran in Sunspear (synopsis). The books
  name it from _A Clash of Kings_ (site 115); a named-only place opens at the
  stage's own naming, as Castamere did. `nameSaidAt: 16` covers Myrcella's
  books-only story ordered at 16 / 115. New region Dorne. Italian "Lancia del
  Sole", Italian Wikipedia's section.
- `naath`: show 34, Missandei tells Grey Worm she is from Naath (the episode
  page notes it is the first time she says it in dialogue). Book 215, Daenerys
  VI (Mentions; owner check). The books named it first in Daenerys II (167),
  stage 3, when the show had not. The summary and log say only that it is an
  island in the seas south of Essos.
- `barrowton`: show 40, Maester Aemon's eulogy (quoted on the episode page); the
  show first named it in episode 15. Book 199, Jon VII (Mentions; owner check).
  Italian "Città delle Tombe", the Italian Game of Thrones Wiki.

### Dated steps

- `meereen` 33 / 201: "Breaker of Chains" and Daenerys V. The show's champion is
  killed by Daario, the books' Oznak by Belwas; the note names neither. 34 /
  215: the show takes the city in "Oathkeeper"; Daenerys VI opens with it taken
  through the sewers, the drawing stage's pin.
- `moles-town` 38 / 199: the show's raiders kill everyone they find; the books'
  set the emptied village alight (Ice and Fire Wiki, Mole's Town). The note says
  only that they fall on it and leave it in ruins.
- `castle-black` 39 / 199: "The Watchers on the Wall" and Jon VII, the raiders
  who climbed the Wall attack from the south.
- `the-wall` 39 / 208: Mance's host at the gate; Mag the Mighty breaks into the
  tunnel and dies there with Grenn's six in the show, beside Donal Noye in Jon
  VIII. The books' sealed tunnel (217) stays a drawing stage: a second visit
  would need an episode of its own.
- `braavos` 36 / 210, the show alone: the Iron Bank. The books' first visit is
  Arya's, in _A Feast for Crows_, past the stage; chapter 210 (the trial the
  episode also tells) orders it.
- `crasters-keep` 35 / 212, the show alone: Jon's raid on the mutineers, and the
  keep burned. The books never return to it in the stage; chapter 212, where
  they reach the same point, orders the visit and the stage.
- `the-fingers` 35 / 212, the books alone: Sansa VI, Petyr's tiny tower and
  Lysa's wedding there; the show's Sansa goes to the Eyrie.

### Omitted

- Moat Cailin, taken by Ramsay through Theon in "The Mountain and the Viper"
  (38): the episode is the place's own show gate, and a visit must come after
  it; the books tell the taking in Reek II of _A Dance with Dragons_ (site 292),
  past the stage. The log keeps the place as it stands at its gate (owner
  check).
- The Dreadfort (Yara's raid, episode 36, the show alone), the Eyrie (Lysa's
  fall, 37 / 224), the Bloody Gate (Arya and the Hound, 38), Winterfell (the
  Boltons reach the ruins, 38), the Inn at the Crossroads (Polliver, 31 / 218;
  Hot Pie, 37), Dragonstone, King's Landing, the Nightfort (its visit at 30 /
  200 was filed in stage 3), Oldstones (the epilogue) and the Haunted Forest:
  visited again with no change to the place.
- Astapor: its fall to a butcher king is reported to Daenerys ("First of His
  Name", 35, with Yunkai's masters back in power; Daenerys VI, 215, by an
  envoy), not shown; no scene is set there (owner check).
- The village in the foothills of Arya XII (209), the inn of Jaime VII (206),
  Olly's village in the Gift (33), the farm near the stream (33): unnamed.
- Fairmarket: the Hound says they are near it in "Breaker of Chains" (33), at a
  stream, not in the town, and Aemon names it in "The Children" (40); no chapter
  of the stage names it (owner check).
- The cave of the three-eyed raven ("The Children"): a descriptor, never named
  on screen; the books reach it in _A Dance with Dragons_.
- The Land of Always Winter ("Oathkeeper"): its name is from the Histories and
  Lore, never said on screen, and a region.
- Mance Rayder's camp (40; Jon X–XI): a camp. The Frostfangs stay folded into
  the Skirling Pass.
- Lemonwood, Kingsgrave, the Water Gardens, Osric's Hill, Gin Alley, Mantarys:
  the show names them; no chapter of the stage does.
- The Temple of the Graces, the Great Pyramid, the Tower of the Hand, the White
  Sword Tower, the black cells, the throne room, Littlefinger's brothel and
  Chataya's, Petyr's tower on the Fingers: inside filed places.
- Dorne, the Gift, Slaver's Bay, the Riverlands, the Vale, the Westerlands, the
  Reach and the other regions: regions or lands.
- The other places only the book names in the stage (Skagos, Long Lake,
  Stokeworth, Raventree Hall, Gulltown, Starfall and the rest): the season 4
  Appearances pages and episode pages name none of them.
