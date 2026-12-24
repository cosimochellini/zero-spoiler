import { describe, expect, it } from 'vitest'

import { THRONES_MAP } from '~/components/maps/game-of-thrones'
import { stretchOf } from '~/components/placeMapStretch'
import { POINTS } from '~/data/series/game-of-thrones/map/points'
import { REGIONS } from '~/data/series/game-of-thrones/map/regions'
import type { Bookmark } from '~/lib/progress/episode'
import type { MapPoint, MapRect, MapRegionView } from '~/lib/view/map'
import type { PlaceChartView, RouteStopView } from '~/lib/view/places'
import { inside } from '~/test/polygons'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { placesPage } from './places.server'
import { readerFor } from './reader.server'

/**
 * A Game of Thrones place's page sends the part of the map its frame shows
 * and no more (#2394). Held here against the whole map, built from the
 * series' own points and outlines and the places page's open places: what
 * the page sent before it was framed.
 */

const { archive } = loadedSeries('game-of-thrones')

/** Early, midway and past every place, in each medium. */
const ASKS: { at: string; bookmark: Bookmark }[] = [
  { at: 'episode 1', bookmark: { mode: 'episode', episode: 1 } },
  { at: 'episode 10', bookmark: { mode: 'episode', episode: 10 } },
  { at: 'episode 35', bookmark: { mode: 'episode', episode: 35 } },
  { at: 'episode 73', bookmark: { mode: 'episode', episode: 73 } },
  { at: 'chapter 1', bookmark: { mode: 'chapter', chapter: 1 } },
  { at: 'chapter 73', bookmark: { mode: 'chapter', chapter: 73 } },
  { at: 'chapter 200', bookmark: { mode: 'chapter', chapter: 200 } },
  { at: 'chapter 344', bookmark: { mode: 'chapter', chapter: 344 } },
]

/** An outline as the page draws it. */
function lineOf(points: MapPoint[]): string {
  return `M${points.map(({ x, y }) => [x, y].join(' ')).join('L')}Z`
}

/** A region's outlines, as the series files them. */
function outlinesOf(id: string): MapPoint[][] {
  const region = Object.entries(REGIONS).find(([word]) => word === id)?.[1]

  return (region?.shapes ?? []).flatMap((shape) =>
    'points' in shape ? [shape.points] : [],
  )
}

/** The map a place's page sends at a bookmark. */
function chartAt(id: string, bookmark: Bookmark): PlaceChartView {
  const page = placePage(id, readerFor(archive, bookmark, 'en'))
  if (page === undefined || !('detail' in page) || page.detail.chart === null) {
    throw new Error(`${id} has no map`)
  }

  return page.detail.chart
}

/** The whole map at a bookmark: every open place, and every open land. */
interface WholeMap {
  regions: MapRegionView[]
  route: RouteStopView[]
}

function wholeMapAt(bookmark: Bookmark): WholeMap {
  const { open, words } = placesPage(readerFor(archive, bookmark, 'en'))
  const lands = new Set(open.map(({ sea }) => sea))
  const regions: MapRegionView[] = []
  for (const [id, { kind, label }] of Object.entries(REGIONS)) {
    if (label !== undefined && lands.has(id)) {
      regions.push({
        id,
        kind,
        label,
        name: words?.regions[id] ?? '',
        shapes: outlinesOf(id).map((points) => ({ d: lineOf(points) })),
      })
    }
  }

  return {
    regions,
    route: open.map(({ id, name, saga, sea }) => ({
      at: POINTS[id] ?? { x: 0, y: 0 },
      id,
      name,
      saga,
      sea,
      ship: null,
    })),
  }
}

/** A map's frame, as the browser works it out. */
function frameOf(chart: PlaceChartView): MapRect {
  return stretchOf(chart, { regions: chart.regions ?? [], world: THRONES_MAP })
    .crop
}

/**
 * How far past the frame a dot still shows its edge: its radius (6 px) over
 * the narrowest map a screen draws (240 px), in the frame's own width.
 */
const DOT = 6 / 240

/** A stretch widened by a dot on every side. */
function seenIn({ height, width, x, y }: MapRect): MapRect {
  const dot = width * DOT
  return {
    x: x - dot,
    y: y - dot,
    width: width + 2 * dot,
    height: height + 2 * dot,
  }
}

/** Whether a point is in a stretch. */
function within({ x, y }: MapPoint, box: MapRect): boolean {
  return (
    x >= box.x
    && x <= box.x + box.width
    && y >= box.y
    && y <= box.y + box.height
  )
}

/** How many steps a frame is sampled in, each way. */
const STEPS = 24

/** Points spread over a stretch, its edges included. */
function gridOf({ height, width, x, y }: MapRect): MapPoint[] {
  const steps = Array.from({ length: STEPS + 1 }, (_, step) => step / STEPS)
  return steps.flatMap((across) =>
    steps.map((down) => ({ x: x + width * across, y: y + height * down })),
  )
}

/** Whether any of a region's ground or coast shows in a stretch. */
function showsIn(id: string, box: MapRect): boolean {
  const grid = gridOf(box)
  return outlinesOf(id).some(
    (points) =>
      points.some((point) => within(point, box))
      || grid.some((point) => inside(point, points)),
  )
}

/** What of the whole map a page's own map gets wrong, by id. */
interface Wrong {
  /** Shown in the frame, and not sent. */
  missing: string[]
  /** Sent, and not as the whole map has it, or not in it at all. */
  unknown: string[]
}

function wrongWith(chart: PlaceChartView, whole: WholeMap): Wrong {
  const box = seenIn(frameOf(chart))
  const { regions = [], route } = chart
  const sent = new Set(route.map(({ id }) => id))
  for (const { id } of regions) {
    sent.add(id)
  }
  const known = new Set(whole.route.map((stop) => stable(stop)))
  for (const region of whole.regions) {
    known.add(stable(region))
  }

  return {
    missing: [
      ...whole.route.filter(({ at }) => within(at, box)),
      ...whole.regions.filter(({ id }) => showsIn(id, box)),
    ]
      .map(({ id }) => id)
      .filter((id) => !sent.has(id)),
    unknown: [...route, ...regions]
      .filter((entry) => !known.has(stable(entry)))
      .map(({ id }) => id),
  }
}

/** An entry as text, its keys in order. */
function stable(entry: object): string {
  return JSON.stringify(
    Object.entries(entry).toSorted(([a], [b]) => a.localeCompare(b)),
  )
}

describe(
  'the map on a Game of Thrones place’s page',
  { timeout: 30_000 },
  () => {
    it.each(ASKS)(
      'sends all its frame shows and nothing the whole map lacks, at $at',
      ({ bookmark }) => {
        const whole = wholeMapAt(bookmark)

        expect(whole.route.length).toBeGreaterThan(0)

        for (const { id } of whole.route) {
          const chart = chartAt(id, bookmark)

          expect(chart.route[chart.here]?.id, id).toBe(id)
          expect(wrongWith(chart, whole), id).toStrictEqual({
            missing: [],
            unknown: [],
          })
          // Framed as the whole map was, so nothing in it has moved.
          expect(frameOf(chart), id).toStrictEqual(
            frameOf({
              fogged: chart.fogged,
              here: whole.route.findIndex((stop) => stop.id === id),
              regions: whole.regions,
              route: whole.route,
            }),
          )
        }
      },
    )

    // Room for more places round each, not for the whole map again, which was
    // over 30 kB of each page's data (#2394).
    it.each([
      {
        id: 'winterfell',
        bookmark: { mode: 'episode', episode: 73 },
        most: 8000,
      },
      {
        id: 'winterfell',
        bookmark: { mode: 'chapter', chapter: 344 },
        most: 8000,
      },
      {
        id: 'pennytree',
        bookmark: { mode: 'chapter', chapter: 344 },
        most: 17_000,
      },
    ] as const)(
      'keeps $id light in $bookmark.mode',
      ({ bookmark, id, most }) => {
        expect(JSON.stringify(chartAt(id, bookmark)).length).toBeLessThan(most)
      },
    )
  },
)
