import { describe, expect, it } from 'vitest'

import { POINTS } from '~/data/series/game-of-thrones/map/points'
import {
  season6,
  SEASON_6_PLACES,
} from '~/data/series/game-of-thrones/records/season-6'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, opened, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { placesPage } from './places.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * Each place of the sixth stage (#1941), as
 * `game-of-thrones-season-6-places.md` lists it: a place a scene of the
 * stage is set in for the first time, at the chapter whose scene is set
 * there. Season 6 names no new place it visits, so each is the books'
 * alone, and its episode only orders it.
 */
const PLACES: {
  chapter: number
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  { id: 'ghoyan-drohe', episode: 52, chapter: 280, source: 'chapter' },
  { id: 'sisterton', episode: 52, chapter: 281, source: 'chapter' },
  { id: 'chroyane', episode: 53, chapter: 290, source: 'chapter' },
  { id: 'selhorys', episode: 54, chapter: 294, source: 'chapter' },
  { id: 'volon-therys', episode: 54, chapter: 296, source: 'chapter' },
  { id: 'raventree-hall', episode: 58, chapter: 320, source: 'chapter' },
  { id: 'pennytree', episode: 58, chapter: 320, source: 'chapter' },
  { id: 'isle-of-cedars', episode: 57, chapter: 328, source: 'chapter' },
  { id: 'griffins-roost', episode: 59, chapter: 333, source: 'chapter' },
]

/** The bookmark of the other medium at the stage's last count. */
function otherBookmark(source: 'chapter' | 'episode'): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: 344 }
    : { mode: 'episode', episode: 60 }
}

/** The bookmark of the other medium at its last count. */
function otherCeiling(source: 'chapter' | 'episode'): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: 344 }
    : { mode: 'episode', episode: 73 }
}

/** The reader of the other medium at the stage's last count. */
function otherAtTheEnd(source: 'chapter' | 'episode'): Reader {
  return readerFor(archive, otherBookmark(source), 'en')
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

/** The ids of season 6's places. */
const filedPlaces = season6.entries
  .filter(({ kind }) => kind === 'place')
  .map(({ id }) => id)

const GATES = gateCases(PLACES, archive.series)

describe('the sixth stage’s places', () => {
  it('files exactly these places in season 6, each with a dossier', () => {
    expect(filedPlaces.toSorted(byText)).toStrictEqual(
      PLACES.map(({ id }) => id).toSorted(byText),
    )

    for (const { id } of PLACES) {
      expect(SEASON_6_PLACES[id], id).toBeDefined()
    }
  })

  it.each(PLACES)(
    'files $id at episode $episode and chapter $chapter',
    ({ chapter, episode, id, source }) => {
      // A one-medium place's other number only orders it, so no bookmark of
      // that medium shows it: the pin is on the record itself.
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
