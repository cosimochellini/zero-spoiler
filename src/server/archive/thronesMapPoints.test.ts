import { describe, expect, it } from 'vitest'

import { POINTS } from '~/data/series/game-of-thrones/map/points'
import type { SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { PlaceDetail } from '~/lib/view/places'
import type { Unit } from '~/test/gates'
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

/** The archive with the map turned off, as it was before #1736. */
const withoutMap: SeriesArchive = {
  ...archive,
  series: {
    ...archive.series,
    features: { ...archive.series.features, worldMap: false },
  },
}

const byText = (a: string, b: string): number => a.localeCompare(b)

/** A place's page as its detail: `undefined` for a ship or no page. */
function detailOf(id: string, bookmark: Bookmark): PlaceDetail | undefined {
  const page = placePage(id, readerFor(archive, bookmark, 'en'))
  return page !== undefined && 'detail' in page ? page.detail : undefined
}

describe('Game of Thrones’ map points in the payload', () => {
  it('draws the map', () => {
    expect(archive.series.features.worldMap).toBe(true)
  })

  it.each(ENDS.map((bookmark) => [JSON.stringify(bookmark), bookmark]))(
    'sends no point while the map is off, at %s',
    (_, bookmark: Bookmark) => {
      const r = readerFor(withoutMap, bookmark, 'en')
      const { open } = placesPage(r)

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
    'places only the open places, at %s',
    (_, bookmark: Bookmark) => {
      const { covered, open } = placesPage(readerFor(archive, bookmark, 'en'))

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

/**
 * The pins for a place's page: a place both media have, and one of each
 * medium alone, with the episode and chapter it opens at
 * (`thronesSeason1.test.ts`). A one-medium place has no gate in the other
 * medium: its reader never reaches it.
 */
const PAGE_PINS = [
  { id: 'the-trident', episode: 5, chapter: 3 },
  { id: 'darry', episode: null, chapter: 17 },
  { id: 'kingswood', episode: 6, chapter: null },
] as const

/** A place one medium alone has, by the medium whose reader never meets it. */
const NEVER_IN = { episode: 'darry', chapter: 'kingswood' } as const

/** The last episode and chapter, past every place. */
const LAST = { episode: 73, chapter: 344 } as const

/** A bookmark `at` in a unit; nothing set before its first. */
function bookmarkIn(unit: Unit, at: number): Bookmark {
  if (at < 1) {
    return null
  }
  return unit === 'episode' ?
      { mode: 'episode', episode: at }
    : { mode: 'chapter', chapter: at }
}

/** One place's page in one unit, at its gate there: `null` for none. */
interface PinCase {
  at: null | number
  id: string
  unit: Unit
}

/** One place's page in one unit it opens in, at its gate there. */
interface PageCase extends PinCase {
  at: number
}

const PAGE_CASES = PAGE_PINS.flatMap((pin) =>
  (['episode', 'chapter'] as const)
    .map((unit): PinCase => ({ at: pin[unit], id: pin.id, unit }))
    .filter((row): row is PageCase => row.at !== null),
)

/** A place's route at a bookmark: whose it is, and any stop not seen. */
interface RouteAt {
  here: string | undefined
  route: string[]
  unseen: string[]
}

/** The route a place's map carries at a bookmark, against the open places. */
function routeAt(id: string, bookmark: Bookmark): RouteAt {
  const chart = detailOf(id, bookmark)?.chart
  const seen = new Set(
    placesPage(readerFor(archive, bookmark, 'en')).open.map((stop) => stop.id),
  )
  const route = chart?.route.map((stop) => stop.id) ?? []

  return {
    here: chart === null || chart === undefined ? undefined : route[chart.here],
    route,
    unseen: route.filter((stop) => !seen.has(stop)),
  }
}

describe('Game of Thrones’ map on a place’s page', () => {
  it.each(PAGE_CASES)(
    'sends no route under fog, the route seen from the gate: $id by $unit',
    ({ at, id, unit }) => {
      const before = detailOf(id, bookmarkIn(unit, at - 1))

      expect(before?.slot.open).toBe(false)
      expect(before?.chart).toBeNull()
      expect(JSON.stringify(before)).not.toContain('"route"')

      for (const bookmark of [
        bookmarkIn(unit, at),
        bookmarkIn(unit, LAST[unit]),
      ]) {
        const { here, route, unseen } = routeAt(id, bookmark)

        expect(here).toBe(id)
        expect(unseen).toStrictEqual([])
        expect(route).not.toContain(NEVER_IN[unit])
      }
    },
  )

  it.each([
    { id: 'darry', unit: 'episode' },
    { id: 'kingswood', unit: 'chapter' },
  ] as const)(
    'has no page, so no route, for a place the other medium alone has: $id by $unit',
    ({ id, unit }) => {
      const page = placePage(
        id,
        readerFor(archive, bookmarkIn(unit, LAST[unit]), 'en'),
      )

      expect(page).toBeUndefined()
    },
  )
})
