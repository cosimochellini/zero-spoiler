# Game of Thrones, season 6 places: research notes

Research for the places of the sixth stage (#1941): season 6 of the show
(episodes 51–60) and the whole of _A Dance with Dragons_, prologue to epilogue
(site chapters 272–344; site = 272 + the chapter, the prologue 272, the epilogue
344). Each place's pages are under its key in `game-of-thrones.json`, and every
Game of Thrones Wiki and Ice and Fire Wiki page read is pinned in
`sources.json`. A Wiki of Ice and Fire's chapter pages were read from the shared
cache (`.gate/firecrawl/`), unpinned. No text is copied from the sources.

## Rules

The stage-5 rules (`game-of-thrones-season-5-places.md`), with the issue's
scope:

- **What is filed.** A place a scene of the stage is set in for the first time,
  in either medium. Places only named stay out (#1941), and so does a place a
  medium visits without naming it. Roads and camps are not filed; rooms,
  buildings and gates inside a filed place fold into it; regions stay regions.
  Places filed in earlier stages are not filed again.
- **Gates.** A place opens in each medium at its first explicit naming signal
  inside the stage: a name said aloud or a caption, and for places a POV
  character's close-third narration (the 2026-11-13 rule). A chapter page's
  "Mentions" row is not a naming signal; a book naming needs the chapter's Place
  row or its synopsis. Each gate below takes the chapter whose scene is set
  there, and lists any lower point as an owner check.
- **One medium.** A place only one medium names in the stage is a `source`
  record; its other number, the season-6 episode that adapts its chapter or the
  stage's episode at the same point, only orders it.
- **Earlier places.** Visits, sacks and drawing stages on places filed in stages
  1 to 5 are not this issue's: #1939 checks the earlier records against the
  stage (below, "Handed on").
- **Scope.** Nothing past episode 60 is told as reached.
- **Map.** Each new place gets a point in `map/points.ts` inside its region; no
  outline changes and no new region.
- **Not viewed.** Neither the episodes nor the books were viewed. Show facts
  follow the Game of Thrones Wiki's season 6 episode and Appearances pages; book
  gates follow A Wiki of Ice and Fire's chapter pages (the Place row and the
  synopsis). No fan transcript was used.

The candidates come from the Place row of every chapter from the prologue to the
epilogue, read with each chapter's synopsis, crossed with the Locations of every
season 6 Appearances page.

## Places visited (9)

| Place            | Episode | Chapter | Source  | Naming                                                  |
| ---------------- | ------- | ------- | ------- | ------------------------------------------------------- |
| `ghoyan-drohe`   | 52      | 280     | chapter | Tyrion III, the ride to the Little Rhoyne at the town   |
| `sisterton`      | 52      | 281     | chapter | Davos I, before Lord Borrell in his castle at Sisterton |
| `chroyane`       | 53      | 290     | chapter | Tyrion V, the Sorrows and the ruins of Chroyane         |
| `selhorys`       | 54      | 294     | chapter | Tyrion VI, the boat docked at Selhorys                  |
| `volon-therys`   | 54      | 296     | chapter | The Lost Lord, the Golden Company's camp at the town    |
| `raventree-hall` | 58      | 320     | chapter | Jaime I, the siege and the parley inside                |
| `pennytree`      | 58      | 320     | chapter | Jaime I, the ride to the village, where Brienne waits   |
| `isle-of-cedars` | 57      | 328     | chapter | The Iron Suitor, the fleet anchored off the island      |
| `griffins-roost` | 59      | 333     | chapter | The Griffin Reborn, the Golden Company takes the castle |

All nine are the books' alone: no season 6 Appearances page (Locations or
Mentions) and no season 6 episode page names any of them in a line. "Blood of My
Blood" (56) has the Blackwoods rising, the house and not the castle. The
episodes that order them: 52 adapts Tyrion II, 57 The Iron Suitor, 58 Jaime I's
meeting with Brienne; the others take the stage's episode at the same point.

Each has its own drawing (grade B: true, on style, flat), `filedHere: []` for
the cast groups (#1940) to fill, and a point on the map.

## Map points (9)

| Place            | Region         | x   | y   |
| ---------------- | -------------- | --- | --- |
| `ghoyan-drohe`   | essos          | 590 | 470 |
| `chroyane`       | essos          | 614 | 562 |
| `selhorys`       | essos          | 628 | 640 |
| `volon-therys`   | essos          | 622 | 676 |
| `isle-of-cedars` | essos          | 925 | 699 |
| `sisterton`      | the-vale       | 326 | 352 |
| `raventree-hall` | the-riverlands | 172 | 436 |
| `pennytree`      | the-riverlands | 182 | 447 |
| `griffins-roost` | the-stormlands | 354 | 660 |

Each point is placed by eye from the wikis' descriptions, inside its region's
polygon (`points.test.ts`). The four Rhoyne towns run down the river from the
Little Rhoyne to Volantis, around the Rhoyne's own point. The Isle of Cedars
stands on the map's own island. The map draws no island for the Three Sisters,
so Sisterton stands on the Vale's shore of the Bite (owner check). No region
gains its first place, in either medium.

## Open points

### Gates (owner checks)

- **Narration, not a quote**: every gate rests on the chapter's Place row and
  synopsis, the POV's narration: Ghoyan Drohe 280, Sisterton 281, Chroyane 290,
  Selhorys 294, Volon Therys 296, Raventree Hall and Pennytree 320, the Isle of
  Cedars 328, Griffin's Roost 333.
- **Lower points**: Ghoyan Drohe 277 (Tyrion II: the Place row names the road
  toward it, and the Mentions list it); Selhorys and Volon Therys 290 (Tyrion V,
  Mentions only); the Isle of Cedars 288 (Daenerys III, Mentions only);
  Griffin's Roost 290 (Mentions only) and 296 (The Lost Lord, whose synopsis
  names it only as the lord's former seat). Each gate takes the later chapter
  whose scene is set there.

### Omitted

- **Visited in the show, never named on screen**: the Tower of Joy (53, 60; the
  Game of Thrones Wiki takes the name from _Making Game of Thrones_, and Bran's
  line in season 7 says only "a tower in Dorne"); the three-eyed raven's cave
  (52 on; a descriptor, as in stage 4); Runestone (54; the name is confirmed
  only through _House of the Dragon_, as in stage 5); Sea Dragon Point (55, the
  kingsmoot; a viewer's guide map only). Pending.
- **Inside filed places**: the Temple of the Dosh Khaleen and the Godsway (Vaes
  Dothrak), the Great Pyramid (Meereen), the Hall of Faces (the House of Black
  and White), the black cells, the throne room and the Tower of the Hand (the
  Red Keep and King's Landing), the Hightower (Oldtown), the Long Bridge
  (Volantis), Breakwater (Sisterton), the Wolf's Den and the New Castle (White
  Harbor), Barrow Hall (Barrowton), the Great Pit of Daznak (Meereen), the
  Bridge of Dream and the Sorrows (Chroyane).
- **The ship, not the place**: the Summer Sea (Tyrion VIII, Tyrion IX, aboard
  the _Selaesori Qhoran_; the stage-3 precedent).
- **Named like a filed place**: Dragonstone, the hill in the Dothraki sea where
  Daenerys stays with Drogon (Daenerys X, 343), which she names for the island;
  a record of its own would share the island's name (owner check).
- **Camps, roads and unnamed places**: the Valyrian road (Tyrion II), the
  Windblown's camp near Astapor (The Windblown), the Yunkish camp outside
  Meereen (Tyrion X–XII), the crofters' village in the wolfswood (The King's
  Prize, The Sacrifice), the abandoned village of the prologue, the
  Brotherhood's and Brother Ray's settlements in the show (57).
- **Named but only passed**: the ruins of Ny Sar, named in Tyrion IV's synopsis
  (286) as the boat goes by; no scene is set there, so the story never visits it
  (owner check).
- **Regions and lands**: Slaver's Bay, the Gulf of Grief, the Dothraki sea's
  hills, Cape Wrath, the Three Sisters and Sweetsister (their town is filed),
  the Bite, the Velvet Hills.

### Handed on (#1939)

Earlier places the stage reaches again, which the stage-5 issue filed as dated
steps and this issue leaves to the check of the earlier records:

- first visits in one medium: Volantis in the books (The Merchant's Man, 278),
  White Harbor (Davos II, 287), the Dreadfort (Reek I, 284) and Barrowton (Reek
  III, 304) in the books; Horn Hill (56), Bear Island (57), Oldtown and the
  Citadel (60) in the show;
- places taken, sacked or destroyed: Moat Cailin (Reek II, 292, the books'
  taking), Winterfell (59, the show), the Great Sept of Baelor (60, the show),
  which also asks a drawing stage;
- #1985 filed the North's: White Harbor (53 / 287), Moat Cailin (53 / 292) and
  Barrowton (55 / 304) in the books, Bear Island (57) and Winterfell (59) in the
  show; the Dreadfort's visit was already at 30 / 284;
- #1991 filed the Reach's, the show's alone: Horn Hill (56 / 344), Oldtown and
  the Citadel (60 / 271);
- Hardhome's book side: the books name it in Jon's chapters of _A Dance with
  Dragons_, and its record is the show's alone (`source: 'episode'`).
