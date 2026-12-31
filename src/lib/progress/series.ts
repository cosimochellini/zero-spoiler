import { isLocale, type Locale } from '~/i18n/locales'
import type { EntityKind } from '~/lib/view/records'
import type { SeriesTheme } from '~/styles/themes'

import type { Bookmark, BookmarkMode } from './episode'
import { mediumOf } from './spoiler'

/** One season's inclusive absolute episode range. */
export interface Season {
  first: number
  number: number
  /** Null while airing; the series' episode ceiling is the limit. */
  last: null | number
}

/**
 * One book's inclusive absolute chapter range. A book is finished when it is
 * filed, so its last chapter is always known.
 */
export interface Book {
  first: number
  last: number
  number: number
}

/** Public bookmark metadata, without any archive records or drawings. */
export interface BookmarkSeries {
  /**
   * The books its chapters are grouped in, for a series read as book and
   * chapter. A chapter bookmark still holds the absolute chapter; the books
   * only change how it is asked for and said. Absent, chapters are counted
   * from the first.
   */
  books?: Book[]
  chapterCeiling: number
  cookie: string
  /**
   * The demo span: the last chapter and episode the onboarding dial covers.
   * A reader with no bookmark is sent this much and nothing past it, and a
   * trial point past it is ignored.
   */
  demoLastChapter: number
  demoLastEpisode: number
  episodeCeiling: number
  /**
   * How many films it has, and the last one the demo covers, for a series
   * read by film as well. Absent, a film bookmark is no bookmark of it.
   */
  films?: { ceiling: number; demoLast: number }
  seasons: Season[]
  slug: string
  trialCookie: string
}

/** Public identity and the units and pages a series supports. */
export interface Series extends BookmarkSeries {
  features: {
    /**
     * Whether it gives each arc a page and lists them (#1997): the
     * `/arcs` index and `/arcs/{id}`. Open for One Piece (#2000) and
     * Hunter x Hunter (#2001). `'show'` for Game of Thrones' seasons, the
     * show's alone (#2002): a reader of the books gets none (`readsPage`).
     */
    arcPages: 'show' | boolean
    bounty: boolean
    /**
     * Whether it opens the pages of its groups (#2005): the `/factions`
     * index and `/factions/{id}`, and a character's links to them. Apart
     * from filing them: a series lists `faction` in its `kinds` with its
     * first faction record, and opens the pages when all are ready.
     */
    factionPages: boolean
    /** Whether its fruit album groups the fruits by faction (One Piece's). */
    factions: boolean
    filler: boolean
    fruits: boolean
    /** Whether its characters file a dated Nen type (Hunter x Hunter's). */
    nen: boolean
    /** Whether it has the page of who holds the world's seats of power. */
    power: boolean
    /**
     * Whether its places pages draw the series' own world map (One Piece's
     * sea chart, Game of Thrones' Westeros and Essos, #1732). Without it the
     * index, grouped by region, is the places page, and a place's page has
     * no map; the server sends no point to draw.
     */
    worldMap: boolean
  }
  kinds: EntityKind[]
  name: Record<Locale, string>
  /**
   * The name the bar prints after the wordmark, at every width, the same in
   * every locale; the link carries the full `name` for assistive tech, and
   * every other place (the hub, titles, metadata) prints `name` (owner,
   * 2026-11-21, #1442).
   */
  shortName: string
  /** The colours of its pages; a page with no series keeps the site's own. */
  theme: SeriesTheme
  units: BookmarkMode[]
}

/** One Piece's form ranges and Wikipedia season split (September 2026). */
export const ONE_PIECE_BOOKMARK: BookmarkSeries = {
  slug: 'one-piece',
  // Name of the cookie holding the reader's bookmark.
  cookie: 'zs_one-piece',
  // A trial point the onboarding sets for one browser session, so a visitor
  // can open a page at the dial's point without saving it. It carries no
  // Max-Age and ends with the session.
  trialCookie: 'zs_one-piece_try',
  // The ranges the dialog accepts. They are form ranges, not a claim about
  // how much has come out: raise one when the archive needs to file something
  // above it. Anything larger is a typo, and a typo that sets the bookmark to
  // 99999 would quietly reveal the whole site.
  episodeCeiling: 1300,
  chapterCeiling: 1300,
  // The last episode and chapter of the Water Seven saga, through Enies Lobby:
  // the stretch the onboarding dial covers (owner, 2026-11-28). The data
  // tests hold both against the first arc of the saga after it.
  demoLastEpisode: 336,
  demoLastChapter: 441,
  seasons: [
    { number: 1, first: 1, last: 61 },
    { number: 2, first: 62, last: 77 },
    { number: 3, first: 78, last: 92 },
    { number: 4, first: 93, last: 130 },
    { number: 5, first: 131, last: 143 },
    { number: 6, first: 144, last: 195 },
    { number: 7, first: 196, last: 228 },
    { number: 8, first: 229, last: 263 },
    { number: 9, first: 264, last: 336 },
    { number: 10, first: 337, last: 381 },
    { number: 11, first: 382, last: 407 },
    { number: 12, first: 408, last: 421 },
    { number: 13, first: 422, last: 456 },
    { number: 14, first: 457, last: 516 },
    { number: 15, first: 517, last: 578 },
    { number: 16, first: 579, last: 628 },
    { number: 17, first: 629, last: 746 },
    { number: 18, first: 747, last: 782 },
    { number: 19, first: 783, last: 891 },
    { number: 20, first: 892, last: 1088 },
    { number: 21, first: 1089, last: 1155 },
    { number: 22, first: 1156, last: null },
  ],
}

/** One Piece's public description, reusing the bookmark limits and table. */
export const ONE_PIECE_SERIES: Series = {
  ...ONE_PIECE_BOOKMARK,
  name: { en: 'One Piece', it: 'One Piece' },
  shortName: 'OP',
  theme: 'one-piece',
  units: ['episode', 'season', 'chapter'],
  kinds: ['arc', 'character', 'faction', 'fruit', 'place', 'ship'],
  features: {
    arcPages: true,
    bounty: true,
    factionPages: true,
    factions: true,
    filler: true,
    fruits: true,
    nen: false,
    power: true,
    worldMap: true,
  },
}

/**
 * Hunter x Hunter's form ranges, from the 2011 anime (148 episodes, finished)
 * and the manga. The chapter ceiling sits a little above chapter 420, the
 * latest published (7 September 2026, Weekly Shōnen Jump No. 41, as the
 * English Hunter x Hunter Wiki lists it): a form range, raised when new
 * chapters come out. The demo is the Hunter Exam, Zoldyck Family included:
 * episodes 1–26 of 2011 and chapters 1–43 (owner, 2026-10-24).
 *
 * The seasons are Netflix Italia's split of the 2011 anime, read from the
 * public title page (netflix.com/it/title/70300472) on 24 October 2026: six
 * seasons, starting at episodes 1, 27, 39, 59, 76 and 137. Crunchyroll splits
 * it differently; the Italian catalogue is the one a reader here counts in
 * (owner, 2026-10-24).
 */
const HUNTER_X_HUNTER_BOOKMARK: BookmarkSeries = {
  slug: 'hunter-x-hunter',
  cookie: 'zs_hunter-x-hunter',
  trialCookie: 'zs_hunter-x-hunter_try',
  episodeCeiling: 148,
  chapterCeiling: 430,
  demoLastEpisode: 26,
  demoLastChapter: 43,
  seasons: [
    { number: 1, first: 1, last: 26 },
    { number: 2, first: 27, last: 38 },
    { number: 3, first: 39, last: 58 },
    { number: 4, first: 59, last: 75 },
    { number: 5, first: 76, last: 136 },
    { number: 6, first: 137, last: 148 },
  ],
}

/**
 * Hunter x Hunter's public description. No bounty, no devil fruits, no fruit
 * album by faction and no filler guide: those are One Piece's (owner,
 * 2026-10-23). Its own feature is the Nen type, a
 * dated field of the character (#922). It has the ranks page (#1441), which
 * opened before its first body was filed (owner, 2026-11-21, #1442).
 */
export const HUNTER_X_HUNTER_SERIES: Series = {
  ...HUNTER_X_HUNTER_BOOKMARK,
  name: { en: 'Hunter x Hunter', it: 'Hunter x Hunter' },
  shortName: 'HxH',
  theme: 'hunter-x-hunter',
  units: ['episode', 'season', 'chapter'],
  kinds: ['ability', 'arc', 'character', 'faction', 'place'],
  features: {
    arcPages: true,
    bounty: false,
    factionPages: true,
    factions: false,
    filler: false,
    fruits: false,
    nen: true,
    power: true,
    // No map for now (owner, 2026-12-01, #1732, #1733): its places page is
    // the index alone.
    worldMap: false,
  },
}

/**
 * Game of Thrones' form ranges: the HBO show (8 seasons, 73 episodes) and
 * the five books in publication order, prologues and epilogues counted as
 * chapters (73, 70, 82, 46 and 73; 344 in all). The demo is season 1 and *A
 * Game of Thrones*, the first stage (owner, 2026-10-26).
 */
const GAME_OF_THRONES_BOOKMARK: BookmarkSeries = {
  slug: 'game-of-thrones',
  cookie: 'zs_game-of-thrones',
  trialCookie: 'zs_game-of-thrones_try',
  episodeCeiling: 73,
  chapterCeiling: 344,
  demoLastEpisode: 10,
  demoLastChapter: 73,
  seasons: [
    { number: 1, first: 1, last: 10 },
    { number: 2, first: 11, last: 20 },
    { number: 3, first: 21, last: 30 },
    { number: 4, first: 31, last: 40 },
    { number: 5, first: 41, last: 50 },
    { number: 6, first: 51, last: 60 },
    { number: 7, first: 61, last: 67 },
    { number: 8, first: 68, last: 73 },
  ],
  books: [
    { number: 1, first: 1, last: 73 },
    { number: 2, first: 74, last: 143 },
    { number: 3, first: 144, last: 225 },
    { number: 4, first: 226, last: 271 },
    { number: 5, first: 272, last: 344 },
  ],
}

/**
 * Game of Thrones' public description, filed in #849 and open since #856.
 * It files characters, places and its houses as factions (#2024), whose
 * pages are open (#2032), and no arcs. Of One Piece's features it has
 * the world map (#1732, on since #1736), with no route and no ship, the
 * arc pages, one per season for the show's reader (#2002), and the ranks
 * page (#2505).
 */
export const GAME_OF_THRONES_SERIES: Series = {
  ...GAME_OF_THRONES_BOOKMARK,
  name: { en: 'Game of Thrones', it: 'Il Trono di Spade' },
  shortName: 'GoT',
  theme: 'game-of-thrones',
  units: ['episode', 'season', 'chapter'],
  kinds: ['character', 'faction', 'place'],
  features: {
    arcPages: 'show',
    bounty: false,
    factionPages: true,
    factions: false,
    filler: false,
    fruits: false,
    nen: false,
    // The ranks page (#2072, epic #2504): its bodies are filed by #2506
    // to #2509, one module each (#2505).
    power: true,
    worldMap: true,
  },
}

/** A page under `/{series}/{locale}/` that only some series have. */
export type SeriesPage =
  | 'abilities'
  | 'arcs'
  | 'characters'
  | 'factions'
  | 'filler'
  | 'fruits'
  | 'places'
  | 'ranks'

/** What decides each of those pages: a kind the series files, or a feature. */
const PAGES: Record<SeriesPage, (series: Series) => boolean> = {
  // Hunter x Hunter's Nen abilities, once it files the kind (#924).
  abilities: (series) => series.kinds.includes('ability'),
  // An arc's page and their index, once the series opens them (#1997).
  arcs: (series) => series.features.arcPages !== false,
  characters: (series) => series.kinds.includes('character'),
  places: (series) =>
    series.kinds.includes('place') || series.kinds.includes('ship'),
  // A faction's page and their index, once the series opens them (#2005).
  factions: (series) => series.features.factionPages,
  fruits: (series) => series.features.fruits,
  filler: (series) => series.features.filler,
  ranks: (series) => series.features.power,
}

/**
 * Whether the series declares the page: the one answer its routes (404),
 * the bar (a link) and the sitemap (an address) all read.
 */
export function hasPage(series: Series, page: SeriesPage): boolean {
  return PAGES[page](series)
}

/**
 * Whether a reader at `bookmark` gets the page: the one answer the links to
 * it (the bar, the home, a record's debut) read. A series whose arc pages
 * are the show's (Game of Thrones' seasons, #2002) has none for a reader of
 * the books, whose copy files no season page, so the route is their 404.
 */
export function readsPage(
  series: Series,
  page: SeriesPage,
  bookmark: Bookmark,
): boolean {
  const showOnly = page === 'arcs' && series.features.arcPages === 'show'
  return (
    hasPage(series, page)
    && (!showOnly || bookmark === null || mediumOf(bookmark.mode) === 'episode')
  )
}

function isSeriesPage(page: string): page is SeriesPage {
  return Object.hasOwn(PAGES, page)
}

/**
 * Only an archive index, a record, a region's page, the filler guide or
 * the ranks page carries a bookmark.
 */
function isContentPage(page: string | undefined, rest: string[]): boolean {
  if (page === undefined) {
    return true
  }
  if (!isSeriesPage(page)) {
    return false
  }
  if (page === 'filler' || page === 'ranks') {
    return rest.length === 0
  }
  return isRegionPage(page, rest) || (rest.length <= 1 && rest[0] !== '')
}

/**
 * Whether a content address (one `isContentPage` accepts) is a page the
 * series declares: its home always is.
 */
function declaresPath(series: Series, pathname: string): boolean {
  const page = pathname.split('/', PAGE_SEGMENT + 1)[PAGE_SEGMENT]
  return page === undefined || !isSeriesPage(page) || hasPage(series, page)
}

/** `/{series}/{locale}/{page}`: the page is the split's fourth part. */
const PAGE_SEGMENT = 3

/** `/{series}` or `/{series}/{locale}/…`, split; a trailing slash dropped. */
function seriesParts(pathname: string): string[] {
  return pathname.replace(/\/$/u, '').split('/').slice(1)
}

/**
 * The series slug of an address under a series, before registry validation:
 * `/{series}` or anything under `/{series}/{locale}`, an address no route
 * matches included. The series shell renders there too, around the not-found
 * page, so the bookmark provider needs the same series the shell reads
 * (#1374).
 */
export function seriesSlugFromPath(pathname: string): null | string {
  const [slug, locale] = seriesParts(pathname)
  if (slug === undefined || slug === '' || isLocale(slug)) {
    return null
  }
  return locale === undefined || isLocale(locale) ? slug : null
}

/**
 * The series whose bookmark a link parameter on this address sets: the one
 * in the path, when the registry knows it and declares the page. On any
 * other page the parameter sets nothing, so no bookmark is written on the
 * way to a 404.
 * @param pathname The address the link names.
 * @param describe The registry's lookup of a series' public description.
 */
export function linkedSeries(
  pathname: string,
  describe: (slug: string) => null | Series,
): null | Series {
  const slug = seriesSlugFromPath(pathname)
  const [page, ...rest] = seriesParts(pathname).slice(PAGE_SEGMENT - 1)
  const series =
    slug === null || !isContentPage(page, rest) ? null : describe(slug)
  return (
      series !== null
        && declaresPath(series, pathname)
        && (!isRegionPage(page, rest) || series.features.worldMap)
    ) ?
      series
    : null
}

/** `regions/{region}` under the places page. */
const REGION_PATH = ['regions', 'region'] as const

/**
 * `places/regions/{region}`: a region's own page (#1921), which a series
 * with a world map may give. One whose map gives none answers it 404, as it
 * does a place id it does not file.
 */
function isRegionPage(page: string | undefined, rest: string[]): boolean {
  return (
    page === 'places'
    && rest.length === REGION_PATH.length
    && rest[0] === REGION_PATH[0]
    && rest[1] !== ''
  )
}
