import { describe, expect, it } from 'vitest'

import { POINTS } from '~/data/series/game-of-thrones/map/points'
import type { SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { placesPage } from './places.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The first episode and chapter, where nearly every place is covered, and
 * a bookmark past the fourth season in each, where every place is open.
 */
const ENDS: Bookmark[] = [
  { mode: 'episode', episode: 1 },
  { mode: 'chapter', chapter: 1 },
  { mode: 'episode', episode: 50 },
  { mode: 'chapter', chapter: 1000 },
]

/** The archive with the map turned on, as #1736 will. */
const withMap: SeriesArchive = {
  ...archive,
  series: {
    ...archive.series,
    features: { ...archive.series.features, worldMap: true },
  },
}

const byText = (a: string, b: string): number => a.localeCompare(b)

describe('Game of Thrones’ map points in the payload', () => {
  it.each(ENDS.map((bookmark) => [JSON.stringify(bookmark), bookmark]))(
    'sends no point while the map is off, at %s',
    (_, bookmark: Bookmark) => {
      const r = readerFor(archive, bookmark, 'en')
      const { open } = placesPage(r)

      expect(archive.series.features.worldMap).toBe(false)
      expect(open.length).toBeGreaterThan(0)

      for (const stop of open) {
        const page = placePage(stop.id, r)
        const detail =
          page !== undefined && 'detail' in page ? page.detail : undefined

        expect(stop.chart, stop.id).toBeNull()
        expect(detail, stop.id).toBeDefined()
        expect(detail?.chart, stop.id).toBeNull()
      }
    },
  )

  it.each(ENDS.map((bookmark) => [JSON.stringify(bookmark), bookmark]))(
    'places only the open places once the map is on, at %s',
    (_, bookmark: Bookmark) => {
      const { covered, open } = placesPage(readerFor(withMap, bookmark, 'en'))

      for (const stop of open) {
        expect(stop.chart, stop.id).toStrictEqual(POINTS[stop.id])
      }
      // A covered place is its handle, its kind and its two thresholds: no
      // point, so where it lies is not in the page.
      for (const entry of covered) {
        expect(Object.keys(entry).toSorted(byText)).toStrictEqual([
          'handle',
          'kind',
          'revealedAtChapter',
          'revealedAtEpisode',
        ])
      }
    },
  )
})
