import type { BookmarkSeries, Series } from './series'

/**
 * Harry Potter's form ranges: the seven books (17, 18, 22, 37, 38, 30 and 37
 * chapters, the last one's epilogue counted; 199 in all), the eight films and
 * the show's first season of 8 episodes. The demo is the first story: book 1,
 * film 1 and the two episodes aired by 2026-12-25.
 */
const HARRY_POTTER_BOOKMARK: BookmarkSeries = {
  slug: 'harry-potter',
  cookie: 'zs_harry-potter',
  trialCookie: 'zs_harry-potter_try',
  episodeCeiling: 8,
  chapterCeiling: 199,
  demoLastEpisode: 2,
  demoLastChapter: 17,
  films: { ceiling: 8, demoLast: 1 },
  seasons: [{ number: 1, first: 1, last: 8 }],
  books: [
    { number: 1, first: 1, last: 17 },
    { number: 2, first: 18, last: 35 },
    { number: 3, first: 36, last: 57 },
    { number: 4, first: 58, last: 94 },
    { number: 5, first: 95, last: 132 },
    { number: 6, first: 133, last: 162 },
    { number: 7, first: 163, last: 199 },
  ],
}

/**
 * Harry Potter's public description, filed closed. One wiki with three
 * bookmarks: the books, the films and the show. It files characters, places
 * and the four houses as factions, and none of the other series' features.
 */
export const HARRY_POTTER_SERIES: Series = {
  ...HARRY_POTTER_BOOKMARK,
  name: { en: 'Harry Potter', it: 'Harry Potter' },
  shortName: 'HP',
  theme: 'harry-potter',
  units: ['chapter', 'film', 'season'],
  kinds: ['character', 'faction', 'place'],
  features: {
    arcPages: false,
    bounty: false,
    factionPages: true,
    factions: false,
    filler: false,
    fruits: false,
    nen: false,
    power: false,
    worldMap: false,
  },
}
