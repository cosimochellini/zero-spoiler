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

/**
 * How many names each crowded map leaves out at the last episode or chapter,
 * by the map's width. Every other map writes them all.
 */
const LOST = {
  en: {
    [SMALL]: {
      'amazon-lily': 3,
      'cacao-island': 1,
      'dressrosa': 1,
      'enies-lobby': 1,
      'fish-man-district': 1,
      'fish-man-island': 4,
      'florian-triangle': 3,
      'green-bit': 1,
      'impel-down': 7,
      'kuri': 3,
      'loguetown': 8,
      'marineford': 7,
      'mary-geoise': 3,
      'punk-hazard': 1,
      'sabaody-archipelago': 4,
      'thriller-bark': 1,
      'twin-cape': 2,
    },
    [PHONE]: {
      'fish-man-island': 3,
      'impel-down': 5,
      'loguetown': 4,
      'marineford': 3,
      'sabaody-archipelago': 1,
    },
  },
  it: {
    [SMALL]: {
      'amazon-lily': 2,
      'cacao-island': 1,
      'dressrosa': 1,
      'enies-lobby': 1,
      'fish-man-district': 2,
      'fish-man-island': 5,
      'florian-triangle': 5,
      'green-bit': 1,
      'impel-down': 7,
      'jaya': 1,
      'kuri': 3,
      'loguetown': 9,
      'marineford': 6,
      'mary-geoise': 2,
      'punk-hazard': 1,
      'sabaody-archipelago': 4,
      'thriller-bark': 3,
      'twin-cape': 4,
      'whole-cake-island': 1,
    },
    [PHONE]: {
      'fish-man-island': 1,
      'florian-triangle': 1,
      'impel-down': 5,
      'loguetown': 5,
      'marineford': 3,
      'mary-geoise': 1,
    },
  },
}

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

/** The names that lie on another one by more than a pixel, in pairs. */
function covered(names: Drawn[]): string[] {
  return names.flatMap((a, index) =>
    names
      .slice(index + 1)
      .filter(
        (b) =>
          Math.abs(a.x - b.x) < (a.width + b.width) / 2 - 1
          && Math.abs(a.y - b.y) < (a.height + b.height) / 2 - 1,
      )
      .map((b) => `${a.id} on ${b.id}`),
  )
}

/** A dot on a map this wide, in pixels, as the names are. */
interface Dot {
  id: string
  x: number
  y: number
}

/** How far a dot is from a name's box. */
function farFrom(name: Drawn, dot: Dot): number {
  return Math.hypot(
    Math.max(0, Math.abs(dot.x - name.x) - name.width / 2),
    Math.max(0, Math.abs(dot.y - name.y) - name.height / 2),
  )
}

/**
 * The names right over or under a dot left unnamed, and off their own. The
 * page's own and the stops next to it are named all the same.
 */
function misread(map: PlaceChartView, width: number): string[] {
  const names = namesOn(map, width)
  const scale = width / stretchOf(map, { regions: [], world: MAP }).crop.width
  const shown = new Set(namesOn(map, HUGE).map(({ id }) => id))
  const dots = map.route
    .filter(({ id }) => shown.has(id))
    .map(({ at, id }): Dot => ({ id, x: at.x * scale, y: at.y * scale }))
  const bare = dots.filter((dot) => names.every(({ id }) => id !== dot.id))

  const beside = new Set(
    map.route
      .slice(Math.max(map.here - 1, 0), map.here + 2)
      .map(({ id }) => id),
  )

  return names.flatMap((name) => {
    if (beside.has(name.id)) {
      return []
    }
    const own = dots.find(({ id }) => id === name.id)
    const far = own === undefined ? 0 : farFrom(name, own)

    return bare
      .filter(
        (dot) =>
          far > 12
          && farFrom(name, dot) < Math.min(far, 24)
          && Math.abs(dot.x - name.x) <= 20,
      )
      .map((dot) => `${name.id} by ${dot.id} on ${String(map.here)}`)
  })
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

    // More left out is a map that reads worse; none is a name on another.
    it.each(ASKS.slice(0, LAST))(
      'are left out only as often as listed, at $at in $locale',
      (ask) => {
        const lost: Record<number, Record<string, number>> = {
          [PHONE]: {},
          [SMALL]: {},
        }
        for (const [id, map] of mapsAt(ask)) {
          const all = namesOn(map, HUGE).length
          for (const [width, maps] of Object.entries(lost)) {
            const out = all - namesOn(map, Number(width)).length
            if (out > 0) {
              maps[id] = out
            }
          }
        }

        expect(lost).toStrictEqual(LOST[ask.locale])
      },
    )

    it.each(ASKS)(
      'always give the stops next to the page’s own, at $at in $locale',
      (ask) => {
        for (const [id, map] of mapsAt(ask)) {
          const shown = new Set(namesOn(map, HUGE).map((name) => name.id))
          const beside = [map.route[map.here - 1], map.route[map.here + 1]]
            .map((stop) => stop?.id ?? '')
            .filter((stop) => shown.has(stop))
          const missingAt = (width: number): string[] => {
            const names = new Set(namesOn(map, width).map((name) => name.id))
            return beside.filter((stop) => !names.has(stop))
          }

          expect(missingAt(SMALL), `${id} at 320px`).toStrictEqual([])
          expect(missingAt(PHONE), `${id} at 390px`).toStrictEqual([])
        }
      },
    )

    it.each(ASKS)(
      'do not read as the name of a dot left unnamed, at $at in $locale',
      (ask) => {
        const found = mapsAt(ask).flatMap(([, map]) => misread(map, PHONE))

        expect(found).toStrictEqual([])
      },
    )
  },
)
