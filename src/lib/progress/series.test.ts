import { describe, expect, it } from 'vitest'

import { reveal } from '~/data/reveal'

import { ceilingOf, draftOf, gradeDraft, stepperOf } from './draft'
import { absoluteEpisodeOf, episodeValue, parseBookmark } from './episode'
import {
  bookmarkFromCookies,
  parseTrial,
  trialForRequest,
} from './requestBookmark'
import {
  getSeason,
  locateEpisode,
  resolveEpisode,
  seasonLength,
} from './seasons'
import {
  type BookmarkSeries,
  GAME_OF_THRONES_SERIES,
  HUNTER_X_HUNTER_SERIES,
  linkedSeries,
  ONE_PIECE_BOOKMARK,
  ONE_PIECE_SERIES,
  type Series,
  seriesSlugFromPath,
} from './series'

const OTHER: BookmarkSeries = {
  slug: 'test-series',
  cookie: 'zs_test-series',
  trialCookie: 'zs_test-series_try',
  episodeCeiling: 12,
  chapterCeiling: 20,
  demoLastEpisode: 3,
  demoLastChapter: 5,
  seasons: [
    { number: 1, first: 1, last: 4 },
    { number: 2, first: 5, last: null },
  ],
}

const SEASON_DRAFT = { mode: 'season', group: '2', number: '3' } as const

describe('the series candidate in a route', () => {
  it.each([
    '/one-piece',
    '/one-piece/en',
    '/one-piece/it/characters/nami',
    '/one-piece/en/fruits/gum-gum',
    '/one-piece/it/places',
    '/one-piece/en/filler',
    '/one-piece/it/ranks',
  ])('reads the slug of %s', (path) => {
    expect(seriesSlugFromPath(path)).toBe('one-piece')
  })

  // The series shell renders around the not-found page of these (#1374).
  it.each([
    '/one-piece/en/nope',
    '/one-piece/en/legal',
    '/one-piece/it/privacy',
    '/one-piece/en/characters/nami/extra',
    '/one-piece/en/ranks/anything',
    // The ranks page's old address, which only redirects (#1194).
    '/one-piece/it/power',
  ])('reads the slug of %s, an address no page answers', (path) => {
    expect(seriesSlugFromPath(path)).toBe('one-piece')
  })

  it('leaves registration checks to the registry', () => {
    expect(seriesSlugFromPath('/other-series/en')).toBe('other-series')
  })

  it.each([
    '/',
    '/en',
    '/it/',
    '/en/legal',
    '/it/privacy',
    '/en/characters',
    '/one-piece/fr',
    '/one-piece/fr/characters',
    '//en',
  ])('reads no series from %s', (path) => {
    expect(seriesSlugFromPath(path)).toBeNull()
  })
})

/** A registry of the three filed series, all open. */
function filed(slug: string): null | Series {
  return (
    [GAME_OF_THRONES_SERIES, HUNTER_X_HUNTER_SERIES, ONE_PIECE_SERIES].find(
      (series) => series.slug === slug,
    ) ?? null
  )
}

describe('the series a link parameter sets the bookmark of', () => {
  it.each([
    '/hunter-x-hunter/en',
    '/hunter-x-hunter/en/',
    '/hunter-x-hunter/it/characters/gon-freecss',
    '/hunter-x-hunter/en/places',
    '/hunter-x-hunter/en/abilities',
    '/hunter-x-hunter/en/abilities/any-ability',
    '/hunter-x-hunter/it/ranks',
    // Its arc pages, open since #2001: Kakin's too, which only a chapter
    // reader has.
    '/hunter-x-hunter/en/arcs',
    '/hunter-x-hunter/it/arcs/kakin-arc',
  ])('is Hunter x Hunter on %s, a page it declares', (path) => {
    expect(linkedSeries(path, filed)).toBe(HUNTER_X_HUNTER_SERIES)
  })

  // Its seasons' pages, open since #2002, and its ranks page (#2505).
  it.each([
    '/game-of-thrones/en/arcs',
    '/game-of-thrones/it/arcs/season-2',
    '/game-of-thrones/it/ranks',
  ])('is Game of Thrones on %s, a page it declares', (path) => {
    expect(linkedSeries(path, filed)).toBe(GAME_OF_THRONES_SERIES)
  })

  it.each([
    '/hunter-x-hunter/en/fruits',
    '/hunter-x-hunter/en/fruits/gum-gum',
    '/hunter-x-hunter/it/filler',
    '/one-piece/en/abilities',
    '/missing/en/characters',
    '/en/legal',
    // No bookmark is written on the way to a 404.
    '/one-piece/en/nope',
    '/one-piece/en/legal',
    '/one-piece/en/characters/nami/extra',
    '/one-piece/en/ranks/anything',
    '/one-piece/it/power',
    '/one-piece/fr',
    '/one-piece/en/places/regions/east-blue/extra',
    '/hunter-x-hunter/en/places/regions/yorbia',
  ])('is none on %s', (path) => {
    expect(linkedSeries(path, filed)).toBeNull()
  })

  it.each([
    '/one-piece/en/fruits',
    '/one-piece/en/filler',
    '/one-piece/it/ranks',
    // A region's page, on a series with a world map (#1921): its route
    // answers 404 where the map gives regions no page, as for a junk id.
    '/one-piece/en/places/regions/east-blue',
    // Its arc pages, open since #2000.
    '/one-piece/en/arcs',
    '/one-piece/en/arcs/enies-lobby-arc',
  ])('is One Piece on %s', (path) => {
    expect(linkedSeries(path, filed)).toBe(ONE_PIECE_SERIES)
  })
})

describe('the arc pages a series declares (#1997)', () => {
  /** One Piece, as it reads once it opens its arc pages. */
  const opened: Series = {
    ...ONE_PIECE_SERIES,
    features: { ...ONE_PIECE_SERIES.features, arcPages: true },
  }

  it.each(['/one-piece/en/arcs', '/one-piece/it/arcs/enies-lobby-arc'])(
    'carries the bookmark on %s once the series declares them',
    (path) => {
      expect(linkedSeries(path, () => opened)).toBe(opened)
    },
  )

  it('carries none under an arc page', () => {
    expect(
      linkedSeries('/one-piece/en/arcs/enies-lobby-arc/extra', () => opened),
    ).toBeNull()
  })
})

describe('the faction pages a series opens (#2005)', () => {
  const shut: Series = {
    ...HUNTER_X_HUNTER_SERIES,
    features: { ...HUNTER_X_HUNTER_SERIES.features, factionPages: false },
  }

  it.each([
    '/hunter-x-hunter/en/factions',
    '/hunter-x-hunter/it/factions/phantom-troupe',
  ])(
    'carry the bookmark once the series opens them, and not before: %s',
    (path) => {
      expect(linkedSeries(path, filed)).toBe(HUNTER_X_HUNTER_SERIES)
      expect(linkedSeries(path, () => shut)).toBeNull()
      expect(
        linkedSeries('/hunter-x-hunter/en/factions/ten-dons/extra', filed),
      ).toBeNull()
    },
  )
})

describe('bookmark rules from the series description', () => {
  it('validates episode, chapter and season counts against their own limits', () => {
    expect(parseBookmark('12', OTHER)).toStrictEqual({
      mode: 'episode',
      episode: 12,
    })
    expect(parseBookmark('13', OTHER)).toBeNull()
    expect(parseBookmark('c20', OTHER)).toStrictEqual({
      mode: 'chapter',
      chapter: 20,
    })
    expect(parseBookmark('c21', OTHER)).toBeNull()
    expect(parseBookmark('s2e8', OTHER)).toStrictEqual({
      mode: 'season',
      season: 2,
      episode: 8,
    })
    expect(parseBookmark('s2e9', OTHER)).toBeNull()
    expect(parseBookmark('s3e1', OTHER)).toBeNull()
    expect(parseBookmark('s1e5', OTHER)).toBeNull()
  })

  it('resolves and prints season positions with that series table', () => {
    expect(resolveEpisode(2, 3, OTHER)).toBe(7)
    expect(
      absoluteEpisodeOf({ mode: 'season', season: 2, episode: 3 }, OTHER),
    ).toBe(7)
    expect(locateEpisode(7, OTHER)).toStrictEqual({ season: 2, episode: 3 })
    expect(locateEpisode(13, OTHER)).toBeNull()
    expect(episodeValue(7, 'season', OTHER)).toBe('S02E03')
    expect(getSeason(3, OTHER)).toBeUndefined()
    expect(seasonLength({ number: 2, first: 5, last: null }, OTHER)).toBe(8)
    expect(seasonLength({ number: 2, first: 5, last: 100 }, OTHER)).toBe(8)
  })

  it('keeps form grading, hints and steppers on the same ranges', () => {
    expect(gradeDraft(SEASON_DRAFT, OTHER).bookmark).toStrictEqual({
      mode: 'season',
      season: 2,
      episode: 3,
    })
    expect(ceilingOf(SEASON_DRAFT, OTHER)).toBe(8)
    expect(stepperOf({ ...SEASON_DRAFT, number: '8' }, OTHER).stepped(1)).toBe(
      '8',
    )
    expect(gradeDraft({ ...SEASON_DRAFT, number: '9' }, OTHER).problem).toBe(
      'range',
    )
    expect(ceilingOf({ mode: 'episode', group: '', number: '' }, OTHER)).toBe(
      12,
    )
    expect(ceilingOf({ mode: 'chapter', group: '', number: '' }, OTHER)).toBe(
      20,
    )
  })

  it('offers no season bookmark for a series without seasons', () => {
    const withoutSeasons = { ...OTHER, seasons: [] }

    expect(parseBookmark('s1e1', withoutSeasons)).toBeNull()
    expect(gradeDraft(SEASON_DRAFT, withoutSeasons).problem).toBe('season')
    expect(resolveEpisode(1, 1, withoutSeasons)).toBeNull()
  })

  it('asks a series with books for the book, and stores the absolute chapter', () => {
    const withBooks: BookmarkSeries = {
      ...OTHER,
      books: [
        { number: 1, first: 1, last: 8 },
        { number: 2, first: 9, last: 20 },
      ],
    }
    const draft = { mode: 'chapter', group: '2', number: '3' } as const

    expect(gradeDraft(draft, withBooks).bookmark).toStrictEqual({
      mode: 'chapter',
      chapter: 11,
    })
    expect(ceilingOf(draft, withBooks)).toBe(12)
    expect(gradeDraft({ ...draft, number: '13' }, withBooks).problem).toBe(
      'range',
    )
    expect(gradeDraft({ ...draft, group: '' }, withBooks).problem).toBe('book')
    expect(draftOf({ mode: 'chapter', chapter: 11 }, withBooks)).toStrictEqual(
      draft,
    )
    expect(draftOf({ mode: 'chapter', chapter: 9 }, OTHER)).toStrictEqual({
      mode: 'chapter',
      group: '',
      number: '9',
    })
    // The cookie keeps its one grammar.
    expect(parseBookmark('c11', withBooks)).toStrictEqual({
      mode: 'chapter',
      chapter: 11,
    })
  })
})

describe('isolated series cookies', () => {
  it('never reads another series saved or trial bookmark', () => {
    const jar = new Map([
      [ONE_PIECE_BOOKMARK.cookie, '650'],
      [ONE_PIECE_BOOKMARK.trialCookie, '12'],
    ])

    expect(bookmarkFromCookies(jar, OTHER)).toBeNull()
    expect(
      reveal(bookmarkFromCookies(jar, OTHER), OTHER).sees({
        revealedAtEpisode: 1,
        revealedAtChapter: 1,
      }),
    ).toBe(false)

    jar.set(OTHER.cookie, 's2e3')

    expect(bookmarkFromCookies(jar, ONE_PIECE_BOOKMARK)).toStrictEqual({
      mode: 'episode',
      episode: 650,
    })
    expect(
      reveal(bookmarkFromCookies(jar, OTHER), OTHER).sees({
        revealedAtEpisode: 8,
        revealedAtChapter: 8,
      }),
    ).toBe(false)
    expect(
      reveal(bookmarkFromCookies(jar, OTHER), OTHER).sees({
        revealedAtEpisode: 7,
        revealedAtChapter: 7,
      }),
    ).toBe(true)
  })

  it('uses each series demo bounds and retains saved-over-trial precedence', () => {
    expect(parseTrial('3', OTHER)).toStrictEqual({
      mode: 'episode',
      episode: 3,
    })
    expect(parseTrial('4', OTHER)).toBeNull()
    expect(parseTrial('c5', OTHER)).toStrictEqual({
      mode: 'chapter',
      chapter: 5,
    })
    expect(parseTrial('c6', OTHER)).toBeNull()
    expect(parseTrial('s1e1', OTHER)).toBeNull()
    expect(trialForRequest('10', '3', OTHER)).toBeNull()
    expect(trialForRequest(undefined, '3', OTHER)).not.toBeNull()
  })
})
