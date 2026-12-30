import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 7 of the show: the seventh stage (#2548), episodes 61 to 67. It is
 * the first stage past the books, so every record and step it files is the
 * show's alone (`source: 'episode'`), and its chapter, 344, the books' last
 * site chapter, only orders it (#852). It gets no chronicles (owner,
 * 2026-12-16, #2075), so it has no `season-7.chronicle.ts`. No records filed
 * yet; each cast group's filing child (#2552) adds its new characters here.
 * A character an earlier season filed keeps its dossier and its new dated
 * steps in the module that filed it.
 *
 * The heading opens with the season's first record, at episode 61, the
 * season's first in the show's table, so its summary names only the season,
 * as the earlier seasons' do. Its `visual.art` names the season's own
 * drawing in `../art/seasons.ts`, which the home page's frame draws (#1601);
 * the archive keeps it out until the season files its first record.
 *
 * The child that files the season's first record also (#2549):
 * - adds season 7 to `SEASONS` and `OPENINGS` (61 and 344) in
 *   `src/server/archive/thronesSeasonHeadings.test.ts`. Its `SEASONS` row has
 *   no chapter, so `SEASONS.flatMap` skips the chapter case for it and
 *   chapter 344 stays season 6's. It drops that file's "before its first
 *   record" block;
 * - adds season 7 to `arcs.test.ts`, `seasonPages.test.ts` and
 *   `seasonTiles.test.ts` in `src/server/archive`; in the last, the real
 *   season replaces the made-up seventh one;
 * - adds 7 to the seasons `src/server/seo/sitemap.test.ts` pins (`[1..6]`);
 * - drops `season-7` from the `unfiled Game of Thrones seasons` test in
 *   `src/data/series/index.test.ts`;
 * - corrects "seasons 7 or 8, which have no page" in `currentOf`'s comment
 *   in `src/server/archive/arcs.server.ts`;
 * - deletes this paragraph.
 */
export const season7: ThronesSaga = {
  name: { it: 'Stagione 7', en: 'Season 7' },
  heading: {
    id: 'season-7',
    summary: {
      it: 'La settima stagione della serie.',
      en: 'The show’s seventh season.',
    },
    visual: { art: 'season-7', tint: 'wine' },
  },
  dossiers: {},
  entries: [],
}

/**
 * The log entry of every season-7 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_6_PLACES` has season 6's. Empty until the
 * stage's places are filed (#2551).
 */
export const SEASON_7_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
