import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 8 of the show: the eighth and last stage (#2631), episodes 68 to
 * 73. Like season 7 it is past the books, so every record and step it files
 * is the show's alone (`source: 'episode'`), and its chapter, 344, the
 * books' last site chapter, only orders it (#852). It gets no chronicles
 * (owner, 2026-12-16, #2075), so it has no `season-8.chronicle.ts`. No
 * records filed yet; each cast group's filing child (#2636) adds its new
 * characters here. A character an earlier season filed keeps its dossier
 * and its new dated steps in the module that filed it.
 *
 * The heading opens with the season's first record, at episode 68, the
 * season's first in the show's table, so its summary names only the season,
 * as the earlier seasons' do. Its `visual.art` names the season's own
 * drawing in `../art/seasons.ts`, which the home page's frame draws (#1601);
 * the archive keeps it out until the season files its first record. Every
 * record is the show's, so the heading is too: a book reader never meets
 * it, and chapter 344 stays season 6's.
 *
 * The child that files the season's first record also (#2632):
 * - adds season 8 to `SEASONS` (73, no chapter) and `OPENINGS` (68 and 344)
 *   in `src/server/archive/thronesSeasonHeadings.test.ts`, and drops that
 *   file's "before its first record" block;
 * - adds season 8 to `arcs.test.ts`, `seasonPages.test.ts` and
 *   `seasonTiles.test.ts` in `src/server/archive`;
 * - adds 8 to the seasons `src/server/seo/sitemap.test.ts` pins;
 * - drops `season-8` from the `unfiled Game of Thrones seasons` test in
 *   `src/data/series/index.test.ts`;
 * - corrects "season 8, which has no page" in `currentOf`'s comment in
 *   `src/server/archive/arcs.server.ts`;
 * - deletes this paragraph.
 */
export const season8: ThronesSaga = {
  name: { it: 'Stagione 8', en: 'Season 8' },
  heading: {
    id: 'season-8',
    summary: {
      it: 'L’ottava stagione della serie.',
      en: 'The show’s eighth season.',
    },
    visual: { art: 'season-8', tint: 'ice' },
  },
  dossiers: {},
  entries: [],
}

/**
 * The log entry of every season-8 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_7_PLACES` has season 7's. Empty: season 8
 * shows no unfiled place that passes the naming rule (#2635). Last Hearth,
 * filed as named only, takes its first visit (68) in `season-3.ts`; every
 * other place the season shows is filed and visited earlier, inside a filed
 * place, a road, or never named on screen (the Sunset Sea). The inventory is
 * `docs/content-provenance/game-of-thrones-season-8-places.md`.
 */
export const SEASON_8_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
