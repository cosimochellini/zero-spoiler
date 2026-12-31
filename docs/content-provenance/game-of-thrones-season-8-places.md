# Game of Thrones, season 8 places: research notes

Research for the places of the eighth and last stage (#2635): season 8 of the
show (episodes 68–73), past the books. Each place's pages are under its key in
`game-of-thrones.json`, and every Game of Thrones Wiki page read is pinned in
`sources.json`. No text is copied from the sources, and no transcript was read.

## Rules

The stage-7 rules (`game-of-thrones-season-7-places.md`), with the epic's
(#2631):

- **What is filed.** A place season 8 visits for the first time. Roads and camps
  are not filed; rooms, buildings and gates inside a filed place fold into it;
  regions stay regions. Places filed in earlier stages are not filed again.
- **Gates.** A place opens at its first explicit naming signal inside the stage,
  even before the visit (`filing-records` §2): a name said aloud or a caption. A
  vision, a map or an unnamed visit does not count.
- **Show only.** Every record and step is `source: 'episode'`; chapter 344, the
  books' last site chapter, only orders it (#852). The books never reach the
  stage, so no place both media name can be filed as named only (#1035).
- **Earlier places.** A place filed earlier gains only the steps it needs: its
  first visit, when season 8 is the first to show it, as a `visits` entry in the
  module that filed it. A place takes one visit at chapter 344 only
  (`archive.test.ts`: visits are distinct in both units and after the place's
  own chapter).
- **Scope.** Every text stays true through episode 73.
- **Map.** Each new place gets a point in `map/points.ts` inside its region.
- **Not viewed.** The episodes were not viewed. Facts follow the Game of Thrones
  Wiki's season 8 episode and Appearances pages and its place pages.

The candidates are the Locations and Mentions of the six season 8 Appearances
pages, and the synopsis of each episode page.

## Places visited (0)

Season 8 files no new place. Every place it shows is filed and visited earlier,
filed as named only (Last Hearth, below), inside a filed place, or never named
on screen. `SEASON_8_PLACES` stays empty, so no record opens the season, no
point is added to the map, no drawing is made, and no region gets its first
place: `regionPage.test.ts`, `sitemap.test.ts` and the region outlines are
unchanged. The first-record checklist in `records/season-8.ts` stays for the
first cast group that files a character (#2636).

## First visits to earlier places (1)

| Place         | Module        | Episode | Chapter | Source  | Scene                                                                                            |
| ------------- | ------------- | ------- | ------- | ------- | ------------------------------------------------------------------------------------------------ |
| `last-hearth` | `season-3.ts` | 68      | 344     | episode | "Winterfell": Tormund, Beric and Edd find the castle abandoned, and Ned Umber's body in its hall |

Last Hearth was filed in stage 3 as named only (show 26, books 151). The
episode's notes say it is mentioned from season 1 and first seen on screen in
"Winterfell" (68); its page's appearance list has it only on a map ("Kill the
Boy") before that. The overrun castle is already a drawing stage at 68 (#1667),
so the visit adds no drawing. The note is in the past tense and says only what
68 shows: the castle empty, blood and no bodies, Edd's garrison met there, Ned
Umber's corpse in the spiral, and Beric burning it when it rises.

## Out, with the reason

- **Never named on screen**: the Sunset Sea (73), where Arya sails. She asks
  "What's west of Westeros?", and the sea's page cites only a map guide for the
  name, in season 6 (Arya's wish to sail west) as in season 8.
- **Roads**: the Goldroad (on a map at 71, and under Mentions at 73), and the
  Kingsroad (71, the Hound and Arya ride south on it).
- **Inside filed places**: in Winterfell, the great hall, the crypts, the
  godswood and the library (68–71); the inn of the winter town (71); in
  Dragonstone, the Chamber of the Painted Table (72); in the Red Keep, the
  throne room (68, 73), Maegor's Holdfast (72, 73), the cellar under it (72),
  the White Sword Tower (73); the streets of King's Landing (72, 73).
- **Filed, and visited earlier**: Winterfell, the winter town, King's Landing
  and the Red Keep, Dragonstone, the Narrow Sea, Blackwater Bay, the Wall and
  Castle Black, the Haunted Forest beyond it, and the Dragonpit (73, the Great
  Council; its summit at 67 was its first visit, and its gate at 61 / 344 leaves
  no chapter for a visit). These are returns, so no `visits` entry.
- **Named only, already filed** (under Mentions on the six Appearances pages):
  Eastwatch-by-the-Sea, Castle Black, the Wall, Castle Stokeworth, Deepwood
  Motte, the Citadel, Naath, the Fist of the First Men, the Trident, Storm's
  End, the Dreadfort, Harrenhal, the Eyrie, White Harbor, Moat Cailin, Riverrun,
  Highgarden, Oldtown, Meereen, Pentos, Astapor, Lannisport, Qarth, the Summer
  Isles, Bitterbridge, Flea Bottom, Pennytree, the Kingswood, the Whispering
  Wood, Casterly Rock and Volantis.
- **Named only, not filed**: Castle Cerwyn, the Red Mountains, Starfall, the
  Jade Sea, Brightwater Keep, Harvest Hall, Blackhaven and Bronzegate (named,
  never visited in season 8), the Mud Gate (inside King's Landing) and the Plaza
  of Pride (inside Astapor). Castle Cerwyn, the Dreadfort, Harrenhal, the
  Goldroad, the Eyrie and Moat Cailin are marked as seen on a map at 71, which
  is no naming. The books do not reach the stage, so a place one medium names
  stays out, as in every earlier stage.
- **Regions and lands**: the North, the Crownlands, the Gift, beyond the Wall,
  the Reach, the Vale of Arryn, the Iron Islands, Dorne, the Stormlands,
  Slaver's Bay, Essos and Westeros.

## Open points

### Steps not filed

- **Drawing stages**: the season's destroyed and damaged places already have
  theirs, filed by #1236 and #1667: Last Hearth overrun (68), Winterfell
  breached (70), King's Landing burned and the Red Keep ruined (72). No new
  stage is needed.
- **Last Hearth's landmark** ("a hall with lit windows and smoke from its
  chimney") describes the first drawing and is not dated, so it still reads so
  after the overrun at 68. A landmark has no timeline; the same holds for every
  place with a drawing stage (Winterfell's direwolf banner after 20), so it is
  left as it is (owner check).
