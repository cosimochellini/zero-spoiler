import { afterEach, describe, expect, it, vi } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import type { PlaceChartView } from '~/lib/view/places'
import { placePage } from '~/server/archive/placePage.server'
import { placesPage } from '~/server/archive/places.server'
import { readerFor } from '~/server/archive/reader.server'
import { renderWithProviders } from '~/test/providers'
import { loadedSeries } from '~/test/series'

import { MAP } from './maps/one-piece'
import { PlaceMap } from './PlaceMap'
import { stretchOf } from './placeMapStretch'

/**
 * The names on a One Piece place's map on a phone (#2408): none on another,
 * and the page's own always there. Read from what the map draws, not from the
 * rule that leaves a name out.
 */

const { archive } = loadedSeries('one-piece')

/** The map's width, inside its border, on screens of 320 and 390 px. */
const SMALL = 286
const PHONE = 356
/** A map with room for every name. */
const HUGE = 10_000

interface Ask {
  bookmark: Bookmark
  locale: 'en' | 'it'
}

const BOOKMARKS = [
  { at: 'the last episode', bookmark: { mode: 'episode', episode: 1300 } },
  { at: 'the last chapter', bookmark: { mode: 'chapter', chapter: 1300 } },
  { at: 'episode 500', bookmark: { mode: 'episode', episode: 500 } },
  { at: 'chapter 600', bookmark: { mode: 'chapter', chapter: 600 } },
] as const
const ASKS = BOOKMARKS.flatMap((ask) =>
  (['en', 'it'] as const).map((locale) => ({ ...ask, locale })),
)

/** How many of those are at the last episode or chapter. */
const LAST = 4

/** The places whose names covered each other at 390 px, at the last point. */
const CROWDED = [
  'fish-man-island',
  'impel-down',
  'loguetown',
  'marineford',
  'sabaody-archipelago',
]
/** Those that did in Italian alone, whose names are longer. */
const CROWDED_IN_ITALIAN = [
  'amazon-lily',
  'cacao-island',
  'florian-triangle',
  'kuri',
  'mary-geoise',
  'punk-hazard',
]

/** A letter's width on average, a name's padding and its line, in pixels. */
const LETTER = 6.6
const PAD = 10
const LINE = 17

/** A name as the map draws it: its middle and its size, in pixels. */
interface Drawn {
  height: number
  id: string
  width: number
  x: number
  y: number
}

/** A place's map as its page sends it; `null` under fog. */
function mapOf(id: string, { bookmark, locale }: Ask): null | PlaceChartView {
  const page = placePage(id, readerFor(archive, bookmark, locale))

  return page !== undefined && 'detail' in page ? page.detail.chart : null
}

/** Every place with a map there, by id. */
function mapsAt(ask: Ask): [string, PlaceChartView][] {
  const { open } = placesPage(readerFor(archive, ask.bookmark, ask.locale))

  return open.flatMap(({ id }): [string, PlaceChartView][] => {
    const map = mapOf(id, ask)
    return map === null ? [] : [[id, map]]
  })
}

/** The names a map this wide writes, once the browser has measured it. */
function namesOn(map: PlaceChartView, width: number): Drawn[] {
  const { crop } = stretchOf(map, { regions: [], world: MAP })
  const scale = width / crop.width
  const world = { height: MAP.box.height * scale, width: MAP.box.width * scale }
  vi.stubGlobal(
    'ResizeObserver',
    class {
      disconnect = vi.fn<() => void>()
      observe: () => void
      constructor(measured: (entries: unknown[]) => void) {
        this.observe = () => {
          measured([{ contentRect: world }])
        }
      }
    },
  )
  const { container, unmount } = renderWithProviders(
    <PlaceMap
      label="map"
      map={map}
    />,
  )
  const names = Array.from(
    container.querySelectorAll<HTMLElement>('[data-chart-name]'),
    (name): Drawn => {
      const read = (part: string): number =>
        Number(name.style.getPropertyValue(`--x-${part}`).replace(/%|px/u, ''))
      const box = read('width')
      const letters = (name.textContent.length * LETTER + PAD) / box

      return {
        height: Math.ceil(letters - 0.001) * LINE,
        id: name.dataset['chartName'] ?? '',
        width: box,
        x: (read('left') / 100) * world.width,
        y: (read('top') / 100) * world.height,
      }
    },
  )
  unmount()

  return names
}

/** The names that lie on another one, in pairs. */
function covered(names: Drawn[]): string[] {
  return names.flatMap((a, index) =>
    names
      .slice(index + 1)
      .filter(
        (b) =>
          Math.abs(a.x - b.x) < (a.width + b.width) / 2
          && Math.abs(a.y - b.y) < (a.height + b.height) / 2,
      )
      .map((b) => `${a.id} on ${b.id}`),
  )
}

describe(
  'the names on a One Piece place’s map on a phone',
  { timeout: 60_000 },
  () => {
    afterEach(() => {
      vi.unstubAllGlobals()
    })

    it.each(ASKS)('cover no other name, at $at in $locale', (ask) => {
      const maps = mapsAt(ask)

      expect(maps.length).toBeGreaterThan(20)

      for (const [id, map] of maps) {
        for (const width of [SMALL, PHONE]) {
          const names = namesOn(map, width)

          expect(names[0]?.id, id).toBe(id)
          expect(covered(names), `${id} at ${String(width)}px`).toStrictEqual(
            [],
          )
        }
      }
    })

    // Every other page has room at 390 px, and keeps every name there.
    it.each(ASKS.slice(0, LAST))(
      'are all there but on the crowded places, at $at in $locale',
      (ask) => {
        const short = mapsAt(ask)
          .filter(
            ([, map]) => namesOn(map, PHONE).length < namesOn(map, HUGE).length,
          )
          .map(([id]) => id)

        expect(new Set(short)).toStrictEqual(
          new Set(
            [CROWDED, ask.locale === 'it' ? CROWDED_IN_ITALIAN : []].flat(),
          ),
        )
      },
    )

    it('are chosen from the open places alone, whatever lies under fog', () => {
      const ask: Ask = {
        bookmark: { mode: 'episode', episode: 1300 },
        locale: 'en',
      }
      for (const id of CROWDED) {
        const map = mapOf(id, ask)
        if (map === null) {
          throw new Error(`${id} has no map`)
        }

        expect(namesOn({ ...map, fogged: 9 }, PHONE)).toStrictEqual(
          namesOn({ ...map, fogged: 0 }, PHONE),
        )
      }
    })
  },
)
