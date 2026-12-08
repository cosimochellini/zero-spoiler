# Game of Thrones, season 5 places: research notes

Research for the places of the fifth stage (#1838): season 5 of the show
(episodes 41–50) and _A Feast for Crows_, the prologue to Samwell V (site
chapters 226–271; site = 226 + the chapter, the prologue 226). Each place's
pages are under its key in `game-of-thrones.json`, and every Game of Thrones
Wiki page read is pinned in `sources.json`. A Wiki of Ice and Fire's chapter
pages were read from the shared cache (`.gate/firecrawl/`), unpinned. No text is
copied from the sources.

## Rules

The stage-4 rules (`game-of-thrones-season-4-places.md`), with the owner's
ruling for this stage:

- **What is filed.** Only a place a scene of the stage is set in, in either
  medium. A place the stage only mentions is omitted, with its reason, even when
  both media name it (the orchestrator's ruling for #1838; the issue body and
  #1035 / #1476 file named-only places too, an owner check below). Roads and
  camps are not filed; rooms, buildings and gates inside a filed place fold into
  it; regions stay regions. Places filed in earlier stages are not filed again.
- **Gates.** A place opens in each medium at its first explicit naming signal
  inside the stage, a name said aloud or a caption, even before the visit. A
  place one medium alone visits in the stage is a `source` record; its other
  number only orders it, and a chapter of _A Dance with Dragons_ (272 on) may
  order a show-only place but is never told as reached. A gate that rests on a
  POV character's narration or on a synopsis's paraphrase is an owner check
  below.
- **Dated steps.** A place filed earlier that the stage visits for the first
  time, or that the stage takes, sacks, burns or attacks, gets a dated `visits`
  entry, with a `source` when one medium alone tells it; a sacked place also
  gets a drawing stage. A place only visited again gets nothing. A visit needs
  an episode and a chapter of its own, strictly after its place's gate.
- **Scope.** Nothing past episode 50, and nothing from _A Dance with Dragons_,
  is told as reached.
- **Map.** Each new place gets a point in `map/points.ts` inside its region
  (owner ruling); no new region and no map epic.
- **Not viewed.** Neither the episodes nor the books were viewed. Show gates
  follow the Game of Thrones Wiki's quotes, synopses and Appearances pages; book
  gates follow A Wiki of Ice and Fire's chapter pages (the Place row, the
  synopsis and the "Mentions: Places" list). No fan transcript was used.

The candidates come from the Place row and Mentions list of every chapter from
the prologue to Samwell V, crossed with the Locations of every season 5
Appearances page and the place links of every season 5 episode page.

## Places filed (15)

| Place                      | Episode | Chapter | Source  | Naming                                                |
| -------------------------- | ------- | ------- | ------- | ----------------------------------------------------- |
| `house-of-black-and-white` | 42      | 232     | both    | Ternesio Terys to Arya; Arya I, the kindly man        |
| `water-gardens`            | 42      | 228     | both    | Ellaria to the prince; Captain of the Guards, setting |
| `hardhome`                 | 48      | 341     | episode | the visit in "Hardhome"                               |
| `castle-stokeworth`        | 42      | 250     | episode | Tyrion in "Mockingbird" (37); first visit at 42       |
| `pebbleton`                | 41      | 227     | chapter | The Prophet, Aeron preaches there                     |
| `hammerhorn`               | 41      | 227     | chapter | The Prophet, Aeron at Lord Goodbrother's hall         |
| `old-wyk`                  | 41      | 227     | chapter | The Prophet, the call to Nagga's Hill on Old Wyk      |
| `ten-towers`               | 42      | 237     | chapter | The Kraken's Daughter, Rodrik's offer                 |
| `duskendale`               | 43      | 230     | chapter | Brienne I, the hedge knights' road                    |
| `the-whispers`             | 43      | 240     | chapter | Brienne III, Nimble Dick's warning                    |
| `shandystone`              | 42      | 247     | chapter | The Queenmaker, the party at the well                 |
| `greenblood`               | 42      | 247     | chapter | The Queenmaker, "an orphan of the Greenblood"         |
| `hayford`                  | 42      | 253     | chapter | Jaime III, the host's first night                     |
| `shield-islands`           | 44      | 255     | chapter | The Reaver, the fleet takes the islands               |
| `quiet-isle`               | 43      | 251     | chapter | Brienne V, Meribald on the broken men                 |

Two shared, two the show's alone, eleven the books' alone.

## Dated steps (11)

| Place          | Episode | Chapter | Source  | Step                                                     |
| -------------- | ------- | ------- | ------- | -------------------------------------------------------- |
| `braavos`      | 42      | 232     | both    | Arya arrives by ship, a boat takes her to the temple     |
| `volantis`     | 43      | 299     | episode | Tyrion and Varys on the Long Bridge; Jorah seizes Tyrion |
| `valyria`      | 45      | 290     | episode | Jorah sails Tyrion through the ruins; the stone men      |
| `the-citadel`  | 50      | 271     | chapter | Sam arrives and is taken to Marwyn                       |
| `oldtown`      | 41      | 226     | chapter | the prologue: Pate, the alchemist, the stolen key        |
| `sunspear`     | 42      | 228     | chapter | the Sand Snakes shut in a tower                          |
| `saltpans`     | 46      | 263     | chapter | sacked by outlaws; new drawing stage                     |
| `old-wyk`      | 42      | 245     | chapter | the kingsmoot                                            |
| `duskendale`   | 44      | 235     | chapter | Brienne reaches the town                                 |
| `the-whispers` | 44      | 246     | chapter | Brienne at the ruin, the Brave Companions                |
| `quiet-isle`   | 44      | 257     | chapter | Brienne crosses to the isle, the Elder Brother           |

The only new drawing stage is the Saltpans sacked (46 / 263, the books'): the
houses roofless under smoke, the ship gone.

## Map points (15)

| Place                      | Region           | x   | y   |
| -------------------------- | ---------------- | --- | --- |
| `house-of-black-and-white` | essos            | 540 | 324 |
| `water-gardens`            | dorne            | 420 | 704 |
| `hardhome`                 | beyond-the-wall  | 290 | 58  |
| `castle-stokeworth`        | the-crownlands   | 338 | 510 |
| `duskendale`               | the-crownlands   | 354 | 504 |
| `hayford`                  | the-crownlands   | 276 | 514 |
| `the-whispers`             | the-crownlands   | 364 | 494 |
| `pebbleton`                | the-iron-islands | 94  | 420 |
| `hammerhorn`               | the-iron-islands | 80  | 414 |
| `old-wyk`                  | the-iron-islands | 116 | 419 |
| `ten-towers`               | the-iron-islands | 134 | 463 |
| `shield-islands`           | the-reach        | 74  | 610 |
| `shandystone`              | dorne            | 320 | 700 |
| `greenblood`               | dorne            | 380 | 700 |
| `quiet-isle`               | the-riverlands   | 252 | 468 |

Each point is placed by eye from the wikis' descriptions, inside its region's
polygon (`points.test.ts`).

## Open points

### Gates (owner checks)

- **Narration, not a quote**: the Water Gardens 228 (Areo Hotah's chapter is set
  there), Pebbleton and Hammerhorn 227, Shandystone 247, Hayford 253, the Shield
  Islands 255: the chapter page's Place row and synopsis, the POV's narration.
- **Paraphrase of a spoken line**: the House of Black and White 232, Old Wyk
  227, Duskendale 230, the Whispers 240, Ten Towers 237, the Quiet Isle 251.
- **Lower Mentions-only points**: Ten Towers 227, the Quiet Isle 238, the
  Greenblood 228. The gates take the later chapter whose synopsis tells the
  line.
- **Hardhome 48**: "Kill the Boy" (45) has Tormund tell Jon the free folk are at
  Hardhome (a synopsis paraphrase, no quote found), so the gate takes the safe
  later episode of the visit.
- **Castle Stokeworth** opens at its first visit, 42; the show named it in 37,
  before the stage.

### Ordering numbers

- Hardhome (341) and the Volantis (299) and Valyria (290) visits are the show's
  alone, ordered by the chapters of _A Dance with Dragons_ their episodes adapt;
  nothing from that book is told.
- The books-only places take the episode that adapts their chapter, or the
  stage's episode at the same point, to order them; Duskendale's, the Whispers'
  and the Quiet Isle's visits take 44, after their records' own.

### Name facts

- `water-gardens`: `nameSaidAt: 35`, Oberyn's story in "First of His Name".
- `duskendale`: `nameSaidAt: 26`, the stories of Robett Glover's capture.
- `the-whispers`: `commonWord`, the Italian "Sussurri" is an ordinary word and
  in "Bosco dei Sussurri".

### Omitted

- **Inside filed places**: the Long Bridge (Volantis), the Hall of Faces (the
  House of Black and White), the Great Pit of Daznak, the Great Pyramid
  (Meereen), Ragman's Harbor and the Happy Port (Braavos), the Quill and Tankard
  (Oldtown), the Tower of the Hand, the Great Sept's black cells, the Iron Bank
  and Littlefinger's brothel (King's Landing and Braavos), Lord Hewett's town
  (the Shield Islands), the Dun Fort (Duskendale), Nagga's Hill and Nagga's
  Cradle (Old Wyk).
- **Runestone**: the name is confirmed on the wiki only by _House of the
  Dragon_; no Game of Thrones quote names it. Pending.
- **Seas**: the Smoking Sea and the Shivering Sea; Valyria is filed.
- **Waypoints** with no scene of their own: Rosby, the Sow's Horn, the ruins of
  Hollard castle (no proper name).
- **Regions and islands holding filed places**: Crackclaw Point, Great Wyk,
  Harlaw, Dorne, the Iron Islands, the Reach.
- **Revisits with no change**: the Great Sept (the arrest, 47 / 269), Harrenhal,
  Darry, the Eyrie, Maidenpool, Riverrun (the siege and surrender, books 259 /
  264 / 270; the show's in season 6, past the stage), Winterfell, Castle Black,
  Meereen, King's Landing, Dragonstone.
- **Named only**: every place the stage names without a scene (Hellholt, Ghaston
  Grey, Starfall and the rest), omitted by the orchestrator's ruling.
