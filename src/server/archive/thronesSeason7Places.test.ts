import { describe, expect, it } from 'vitest'

import { POINTS } from '~/data/series/game-of-thrones/map/points'
import {
  season7,
  SEASON_7_PLACES,
} from '~/data/series/game-of-thrones/records/season-7'
import type { Entity } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, opened, recordIn, sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { placesPage } from './places.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * Each place of the seventh stage (#2551), as
 * `game-of-thrones-season-7-places.md` lists it: a place season 7 first
 * visits, at the first episode that says its name aloud. Season 7 is the
 * show's alone, so each is `source: 'episode'`, and chapter 344 only orders
 * it.
 */
const PLACES: {
  chapter: number
  episode: number
  id: string
  source: 'episode'
}[] = [
  // "Dragonstone": a Lannister soldier on the road says he found the
  // Dragonpit a ruin. The summit there is episode 67.
  { id: 'dragonpit', episode: 61, chapter: 344, source: 'episode' },
]

/**
 * The first visits season 7 makes to places filed earlier, each the show's
 * alone and ordered at chapter 344, in the module that filed the place.
 */
const VISITS: {
  chapter: number
  episode: number
  id: string
  source: 'episode'
}[] = [
  { id: 'casterly-rock', episode: 63, chapter: 344, source: 'episode' },
  { id: 'highgarden', episode: 63, chapter: 344, source: 'episode' },
  { id: 'eastwatch', episode: 65, chapter: 344, source: 'episode' },
]

/** A visit's row: its place, its pair and its source. */
interface VisitRow {
  chapter: number
  episode: number
  id: string
  source: string | undefined
}

/** Two rows by their place. */
const byId = (a: VisitRow, b: VisitRow): number => a.id.localeCompare(b.id)

/** One place's visits dated in season 7's episodes, as rows. */
function season7VisitsOf(place: Entity): VisitRow[] {
  return (archive.placeDossierOf(place)?.visits ?? [])
    .filter(({ episode }) => episode >= 61 && episode <= 67)
    .map(({ chapter, episode, source }) => ({
      chapter,
      episode,
      id: place.id,
      source,
    }))
}

/** Every place visit the archive dates in episodes 61 to 67. */
function visitsInSeason7(): VisitRow[] {
  return archive.places.flatMap((place) => season7VisitsOf(place))
}

/** A book reader at the last chapter, past every one of the books. */
const BOOKS: NonNullable<Bookmark> = { mode: 'chapter', chapter: 344 }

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

/** The ids of season 7's places. */
const filedPlaces = season7.entries
  .filter(({ kind }) => kind === 'place')
  .map(({ id }) => id)

const GATES = gateCases(PLACES, archive.series)

describe('the seventh stage’s places', () => {
  it('files exactly these places in season 7, each with a dossier', () => {
    expect(filedPlaces.toSorted(byText)).toStrictEqual(
      PLACES.map(({ id }) => id).toSorted(byText),
    )
    expect(Object.keys(SEASON_7_PLACES).toSorted(byText)).toStrictEqual(
      PLACES.map(({ id }) => id).toSorted(byText),
    )
  })

  it.each(PLACES)(
    'files $id at episode $episode and chapter $chapter, the show’s alone',
    ({ chapter, episode, id, source }) => {
      // The chapter only orders a show-only place, so no book reader sees
      // it open: the pin is on the record itself.
      expect(recordIn(archive, id)).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
        source,
      })
    },
  )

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

  it.each(PLACES)(
    'keeps $id open, and on the map, at the season’s last episode',
    ({ id }) => {
      const last = readerFor(archive, { mode: 'episode', episode: 67 }, 'en')

      expect(opened(id, last)).toBe(true)
      expect(pointOn(id, last)).toStrictEqual(POINTS[id])
    },
  )

  it.each(PLACES)(
    'never opens $id, or its point, to a book reader',
    ({ id }) => {
      const books = readerFor(archive, BOOKS, 'en')

      expect(opened(id, books)).toBe(false)
      expect(pointOn(id, books)).toBeUndefined()
      expect(JSON.stringify(placePage(id, books) ?? null)).not.toContain(
        'Dragonpit',
      )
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

describe('the visits season 7 alone tells', () => {
  it('are every place visit dated in episodes 61 to 67, and no other', () => {
    expect(visitsInSeason7().toSorted(byId)).toStrictEqual(
      VISITS.toSorted(byId),
    )
  })

  it.each(VISITS)(
    'never shows the visit to $id to a book reader',
    ({ chapter, episode, id }) => {
      expect(visitsAt(id, BOOKS)).not.toContain(
        `${String(episode)}/${String(chapter)}`,
      )
    },
  )
})
