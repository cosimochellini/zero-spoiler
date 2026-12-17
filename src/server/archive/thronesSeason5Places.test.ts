import { describe, expect, it } from 'vitest'

import { POINTS } from '~/data/series/game-of-thrones/map/points'
import {
  season5,
  SEASON_5_PLACES,
} from '~/data/series/game-of-thrones/records/season-5'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, opened, recordIn, sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { placesPage } from './places.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * Each place of the fifth stage (#1838), as
 * `game-of-thrones-season-5-places.md` lists it: a place a scene of the
 * stage is set in for the first time, or one both media name and neither
 * visits, at its first naming in each medium inside the stage; `source`
 * for a place only one medium names, whose other number only orders it.
 */
const PLACES: {
  chapter: number
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  { id: 'house-of-black-and-white', episode: 42, chapter: 232 },
  { id: 'water-gardens', episode: 42, chapter: 228 },
  // #1984: the books' side opens at Jon VIII of A Dance with Dragons, where
  // Jon names it to his officers.
  { id: 'hardhome', episode: 48, chapter: 311 },
  { id: 'castle-stokeworth', episode: 42, chapter: 250, source: 'episode' },
  { id: 'pebbleton', episode: 41, chapter: 227, source: 'chapter' },
  { id: 'hammerhorn', episode: 41, chapter: 227, source: 'chapter' },
  { id: 'old-wyk', episode: 41, chapter: 227, source: 'chapter' },
  { id: 'ten-towers', episode: 42, chapter: 237, source: 'chapter' },
  { id: 'duskendale', episode: 43, chapter: 230, source: 'chapter' },
  { id: 'the-whispers', episode: 43, chapter: 240, source: 'chapter' },
  { id: 'shandystone', episode: 42, chapter: 247, source: 'chapter' },
  { id: 'greenblood', episode: 42, chapter: 247, source: 'chapter' },
  { id: 'hayford', episode: 42, chapter: 253, source: 'chapter' },
  { id: 'sows-horn', episode: 42, chapter: 253, source: 'chapter' },
  { id: 'shield-islands', episode: 44, chapter: 255, source: 'chapter' },
  { id: 'quiet-isle', episode: 43, chapter: 251, source: 'chapter' },
  // Named in both media, visited in neither (#1035, #1476).
  { id: 'rhoyne', episode: 45, chapter: 247 },
]

/**
 * Each dated step the stage adds, a first visit, on a
 * place filed earlier or on one of this stage's places named before its
 * visit, at the episode and chapter that show it; `source` for one medium.
 */
const VISITS: {
  chapter: number
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  { id: 'braavos', episode: 42, chapter: 232 },
  // #1989: ordered at Tyrion VI, before the books' own visit at 299.
  { id: 'volantis', episode: 43, chapter: 294, source: 'episode' },
  { id: 'valyria', episode: 45, chapter: 290, source: 'episode' },
  { id: 'the-citadel', episode: 50, chapter: 271, source: 'chapter' },
  { id: 'oldtown', episode: 41, chapter: 226, source: 'chapter' },
  { id: 'sunspear', episode: 42, chapter: 228, source: 'chapter' },
  { id: 'old-wyk', episode: 42, chapter: 245, source: 'chapter' },
  { id: 'duskendale', episode: 44, chapter: 235, source: 'chapter' },
  { id: 'the-whispers', episode: 44, chapter: 246, source: 'chapter' },
  { id: 'quiet-isle', episode: 44, chapter: 257, source: 'chapter' },
]

/** The bookmark of the other medium at the stage's last count. */
function otherBookmark(source: 'chapter' | 'episode'): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: 271 }
    : { mode: 'episode', episode: 50 }
}

/**
 * The bookmark of the other medium at its last count, past every ordering
 * number a one-medium row carries (a Dance chapter orders a show visit).
 */
function otherCeiling(source: 'chapter' | 'episode'): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: 344 }
    : { mode: 'episode', episode: 73 }
}

/** The reader of the other medium at the stage's last count. */
function otherAtTheEnd(source: 'chapter' | 'episode'): Reader {
  return readerFor(archive, otherBookmark(source), 'en')
}

/** The pairs of the visits a place's page sends to this reader. */
function visitsAt(id: string, bookmark: Bookmark): string[] {
  const page = placePage(id, readerFor(archive, bookmark, 'en'))
  if (page === undefined || !('detail' in page)) {
    return []
  }

  return page.detail.visits.map(
    (visit) =>
      `${String(visit.revealedAtEpisode)}/${String(visit.revealedAtChapter)}`,
  )
}

/** The point the places page sends for this place, or `undefined`. */
function pointOn(id: string, reader: Reader): unknown {
  const { covered, open } = placesPage(reader)
  const stop = open.find((each) => each.id === id)
  if (stop !== undefined) {
    return stop.chart
  }

  // A covered place carries no point at all.
  expect(JSON.stringify(covered)).not.toContain(JSON.stringify(POINTS[id]))

  return undefined
}

const byText = (a: string, b: string): number => a.localeCompare(b)

/** The ids of season 5's places. */
const filedPlaces = season5.entries
  .filter(({ kind }) => kind === 'place')
  .map(({ id }) => id)

const GATES = gateCases(PLACES, archive.series)

describe('the fifth stage’s places', () => {
  it('files exactly these places in season 5, each with a dossier', () => {
    expect(filedPlaces.toSorted(byText)).toStrictEqual(
      PLACES.map(({ id }) => id).toSorted(byText),
    )

    for (const { id } of PLACES) {
      expect(SEASON_5_PLACES[id], id).toBeDefined()
    }
  })

  it.each(GATES)(
    'opens $id at its gate by $unit in $locale',
    ({ id, locale, reached }) => {
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one $unit before it in $locale',
    ({ before, id, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
    },
  )

  it.each(GATES)(
    'draws $id at its gate by $unit in $locale, and not one before',
    ({ before, id, locale, reached }) => {
      const strokes = JSON.stringify(
        drawingOf(recordIn(archive, id), readerFor(archive, reached, locale))
          .strokes,
      )
      const page = (bookmark: Bookmark | null): string =>
        JSON.stringify(
          placePage(id, readerFor(archive, bookmark, locale)) ?? null,
        )

      expect(page(before)).not.toContain(strokes)
      expect(page(reached)).toContain(strokes)
    },
  )

  it.each(GATES)(
    'puts $id on the map at its gate by $unit in $locale, and not one before',
    ({ before, id, locale, reached }) => {
      expect(pointOn(id, readerFor(archive, before, locale))).toBeUndefined()
      expect(pointOn(id, readerFor(archive, reached, locale))).toStrictEqual(
        POINTS[id],
      )
    },
  )

  it.each(PLACES.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id, or its point, to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(opened(id, otherAtTheEnd(source))).toBe(false)
      expect(pointOn(id, otherAtTheEnd(source))).toBeUndefined()

      const atCeiling = readerFor(archive, otherCeiling(source), 'en')

      expect(opened(id, atCeiling)).toBe(false)
    },
  )
})

describe.each(
  VISITS.flatMap((visit) =>
    sidesOf(visit, archive.series).map((side) => ({ ...visit, ...side })),
  ),
)('the visit to $id by $unit', ({ before, chapter, episode, id, reached }) => {
  it('shows at its pin, not one before', () => {
    const pair = `${String(episode)}/${String(chapter)}`

    expect(visitsAt(id, before)).not.toContain(pair)
    expect(visitsAt(id, reached)).toContain(pair)
  })
})

describe('the visits one medium alone tells', () => {
  it.each(VISITS.filter(({ source }) => source !== undefined))(
    'never shows the visit to $id to a reader of the other medium',
    ({ chapter, episode, id, source = 'episode' }) => {
      const pair = `${String(episode)}/${String(chapter)}`

      expect(visitsAt(id, otherBookmark(source))).not.toContain(pair)
      expect(visitsAt(id, otherCeiling(source))).not.toContain(pair)
    },
  )
})
