import { describe, expect, it } from 'vitest'

import {
  dialBookmark,
  dialLast,
  dialSees,
  dialStart,
  dialUnits,
  switchUnit,
} from '~/components/dial'
import { reveal, revealAt, toldIn } from '~/data/reveal'
import { aroundGates } from '~/data/sweep'

import { draftOf, gradeDraft } from './draft'
import { type Bookmark, parseBookmark, serialiseBookmark } from './episode'
import { bookmarkFromSearch, linkRedirect } from './linkBookmark'
import { parseTrial } from './requestBookmark'
import {
  type BookmarkSeries,
  GAME_OF_THRONES_SERIES,
  ONE_PIECE_BOOKMARK,
  readsPage,
} from './series'
import { type Gated, thresholdIn } from './spoiler'

/** A series read by book, by film and by show. */
const FILMED: BookmarkSeries = {
  slug: 'filmed',
  cookie: 'zs_filmed',
  trialCookie: 'zs_filmed_try',
  episodeCeiling: 8,
  chapterCeiling: 17,
  demoLastEpisode: 2,
  demoLastChapter: 17,
  films: { ceiling: 8, demoLast: 1 },
  seasons: [{ number: 1, first: 1, last: 8 }],
  books: [{ number: 1, first: 1, last: 17 }],
}

const film = (count: number): Bookmark => ({ mode: 'film', film: count })

/** The bookmark a link's query names. */
const from = (query: string, series = FILMED): Bookmark =>
  bookmarkFromSearch(new URLSearchParams(query), series)

/** Told by all three; by the books and the films; by the books and the show. */
const ALL: Gated = {
  revealedAtChapter: 4,
  revealedAtEpisode: 1,
  revealedAtFilm: 2,
}
const NOT_YET_SHOWN: Gated = { ...ALL, untold: 'episode' }
const NOT_FILMED: Gated = { revealedAtChapter: 4, revealedAtEpisode: 1 }

/** The film bookmarks a sweep of two records asks. */
const filmsSwept = (series: BookmarkSeries): Bookmark[] =>
  aroundGates([ALL, NOT_FILMED], series).filter(
    (bookmark) => bookmark?.mode === 'film',
  )

describe('a film bookmark', () => {
  it.each(['f1', 'f8'])('reads %s back as it was written', (raw) => {
    const bookmark = parseBookmark(raw, FILMED)
    const count = Number(raw.slice(1))

    expect(bookmark).toStrictEqual(film(count))
    expect(bookmark === null ? null : serialiseBookmark(bookmark)).toBe(raw)
  })

  it.each(['f0', 'f9', 'f', 'f1e1', 'F1', 'f01x'])('refuses %s', (raw) => {
    expect(parseBookmark(raw, FILMED)).toBeNull()
  })

  it('is no bookmark of a series without films', () => {
    expect(parseBookmark('f1', ONE_PIECE_BOOKMARK)).toBeNull()
    expect(from('film=1', ONE_PIECE_BOOKMARK)).toBeNull()
  })

  it('is set by a link that names a film alone', () => {
    expect(from('film=3')).toStrictEqual(film(3))
    expect(from('film=3&ep=1')).toBeNull()
    expect(from('film=3&ch=1')).toBeNull()
    expect(from('film=3&film=4')).toBeNull()
  })

  it('turns such a link into the cookie and drops it from the address', () => {
    const response = linkRedirect(
      new Request('https://zero-spoiler.test/filmed/en?film=3&x=1'),
      FILMED,
    )

    expect(response?.headers.get('Set-Cookie')).toMatch(/^zs_filmed=f3;/u)
    expect(response?.headers.get('Location')).toBe('/filmed/en?x=1')
  })

  it('is a trial only inside the demo', () => {
    expect(parseTrial('f1', FILMED)).toStrictEqual(film(1))
    expect(parseTrial('f2', FILMED)).toBeNull()
  })

  it('is drafted and graded as its number', () => {
    const draft = draftOf(film(3), FILMED)

    expect(draft).toStrictEqual({ mode: 'film', group: '', number: '3' })
    expect(gradeDraft(draft, FILMED).bookmark).toStrictEqual(film(3))
    expect(gradeDraft({ ...draft, number: '9' }, FILMED).problem).toBe('range')
  })

  it('leaves no unit the picker does not offer in the draft', () => {
    expect(draftOf(null, FILMED).mode).toBe('chapter')
    expect(draftOf({ mode: 'episode', episode: 2 }, FILMED)).toStrictEqual({
      mode: 'season',
      group: '1',
      number: '2',
    })
  })
})

describe('what a film viewer sees', () => {
  it('opens a record after its film, not one before', () => {
    expect(reveal(film(1), FILMED).sees(ALL)).toBe(false)
    expect(reveal(film(2), FILMED).sees(ALL)).toBe(true)
  })

  it('is never told of a record with no film', () => {
    const at = reveal(film(8), FILMED)

    expect(at.has(NOT_FILMED)).toBe(false)
    expect(at.sees(NOT_FILMED)).toBe(false)
    expect(at.has({ ...ALL, source: 'chapter' })).toBe(false)
    expect(thresholdIn(NOT_FILMED, 'film')).toBe(Infinity)
  })

  it('sweeps both sides of each film gate, and none without films', () => {
    expect(filmsSwept(FILMED)).toStrictEqual([film(1), film(2)])
    expect(filmsSwept(ONE_PIECE_BOOKMARK)).toStrictEqual([])
  })
})

describe('a record the show has not told yet', () => {
  it('is there for books and films, and for nobody else', () => {
    expect(toldIn(NOT_YET_SHOWN, 'chapter')).toBe(true)
    expect(toldIn(NOT_YET_SHOWN, 'film')).toBe(true)
    expect(toldIn(NOT_YET_SHOWN, 'episode')).toBe(false)
    expect(toldIn(NOT_YET_SHOWN, null)).toBe(false)
  })

  it('stays hidden at the last episode', () => {
    const last = reveal({ mode: 'episode', episode: 8 }, FILMED)

    expect(last.sees(NOT_YET_SHOWN)).toBe(false)
    expect(last.sees(ALL)).toBe(true)
  })
})

describe('a page with no bookmark on a series with films', () => {
  it('shows only what all three media have reached', () => {
    const point = {
      revealedAtChapter: 17,
      revealedAtEpisode: 2,
      revealedAtFilm: 1,
    }
    const { sees } = revealAt(point, FILMED)

    expect(sees({ ...ALL, revealedAtFilm: 1 })).toBe(true)
    expect(sees(ALL)).toBe(false)
    expect(sees(NOT_FILMED)).toBe(false)
  })
})

describe('what films share with no other medium', () => {
  it('starts the dial over instead of converting a point', () => {
    expect(
      switchUnit({ mode: 'episode', value: 2 }, 'chapter', {
        chapterAt: [5, 9],
        series: FILMED,
      }),
    ).toStrictEqual({ mode: 'chapter', value: 1 })
  })

  it('is a unit of the dial, and only on a series with films', () => {
    expect(dialUnits(FILMED)).toStrictEqual(['episode', 'chapter', 'film'])
    expect(dialUnits(ONE_PIECE_BOOKMARK)).toStrictEqual(['episode', 'chapter'])
    expect(dialLast('film', FILMED)).toBe(1)

    const point = switchUnit({ mode: 'chapter', value: 9 }, 'film', {
      chapterAt: [5, 9],
      series: FILMED,
    })

    expect(point).toStrictEqual({ mode: 'film', value: 1 })
    expect(dialBookmark(point)).toStrictEqual(film(1))
    expect(dialStart(film(1))).toStrictEqual(point)
    expect(dialSees(point, { ...ALL, revealedAtFilm: 1 })).toBe(true)
    expect(dialSees(point, ALL)).toBe(false)
    expect(dialSees(point, NOT_FILMED)).toBe(false)
  })

  it('has none of the pages of the show alone', () => {
    expect(readsPage(GAME_OF_THRONES_SERIES, 'arcs', film(1))).toBe(false)
    expect(readsPage(GAME_OF_THRONES_SERIES, 'arcs', null)).toBe(true)
  })
})
