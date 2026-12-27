import * as stylex from '@stylexjs/stylex'
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import { GAME_OF_THRONES_SERIES, ONE_PIECE_SERIES } from '~/lib/progress/series'
import type { PlaceChartView } from '~/lib/view/places'
import { placePage } from '~/server/archive/placePage.server'
import { placesPage } from '~/server/archive/places.server'
import { readerFor } from '~/server/archive/reader.server'
import { PLACE_MAP } from '~/styles/tokens.stylex'
import { renderWithProviders } from '~/test/providers'
import { loadedSeries } from '~/test/series'

import { MAP } from './maps/one-piece'
import { PlaceMap } from './PlaceMap'
import { stretchOf } from './placeMapStretch'
import { styles as chart } from './SeaChart.styles'

/**
 * The names on a One Piece place's map on a phone (#2408): none on another,
 * and the page's own always there. Read from what the map draws, not from the
 * rule that leaves a name out.
 */

/** The map's width, inside its border, on screens of 320 and 390 px. */
const SMALL = 286
const PHONE = 356
/** The same at 200% text, whose margins are wider. */
const SMALL_LARGE = 254
const PHONE_LARGE = 324
/** The maps the server assumes: `ASSUMED_PHONE`, and a phone's at 200% text. */
const ASSUMED = 375
const ASSUMED_LARGE = 254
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
      'fish-man-island': 1,
      'impel-down': 3,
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
      'impel-down': 3,
      'loguetown': 5,
      'marineford': 3,
      'mary-geoise': 1,
    },
  },
}

/** Pixels in a rem at 100% text. */
const REM = 16
/** A letter's width on average, a name's padding and its line, in pixels. */
const LETTER = 6.6
const PAD = 10
const LINE = 17

/**
 * The least names all the maps together write on a 390 px screen at 200% text, at the
 * last episode or chapter. Fewer is a map that reads worse.
 */
const WRITTEN_LARGE = { en: 132, it: 127 }

/** A drawing's size, in pixels. */
interface Size {
  height: number
  width: number
}

/** A name as the map draws it: its middle and its size, in pixels. */
interface Drawn extends Size {
  id: string
  x: number
  y: number
}

/** The series with a world map: one with a route, one without. */
const SERIES = {
  'game-of-thrones': GAME_OF_THRONES_SERIES,
  'one-piece': ONE_PIECE_SERIES,
}
type Mapped = keyof typeof SERIES

/** Every place with a map there, by id, as its page sends it: none under fog. */
function mapsAt(
  { bookmark, locale }: Ask,
  slug: Mapped = 'one-piece',
): [string, PlaceChartView][] {
  const reader = readerFor(loadedSeries(slug).archive, bookmark, locale)

  return placesPage(reader).open.flatMap(
    ({ id }): [string, PlaceChartView][] => {
      const page = placePage(id, reader)
      const map =
        page !== undefined && 'detail' in page ? page.detail.chart : null

      return map === null ? [] : [[id, map]]
    },
  )
}

/** The whole world's size round a map this wide. */
function worldOf(map: PlaceChartView, width: number): Size {
  const { crop } = stretchOf(map, { regions: [], world: MAP })
  const scale = width / crop.width

  return { height: MAP.box.height * scale, width: MAP.box.width * scale }
}

/**
 * The names a map this wide writes, once the browser has measured it, with
 * the reader's text `text` times its usual size.
 */
function namesOn(map: PlaceChartView, width: number, text = 1): Drawn[] {
  const world = worldOf(map, width)
  document.documentElement.style.fontSize = `${String(REM * text)}px`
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

  return drawnIn(map, world, text)
}

/** Every name drawn, read back in pixels. */
function drawnIn(map: PlaceChartView, world: Size, text: number): Drawn[] {
  const { container, unmount } = renderWithProviders(
    <PlaceMap
      label="map"
      map={map}
    />,
  )
  const names = Array.from(
    container.querySelectorAll<HTMLElement>('[data-chart-name]'),
    (name): Drawn => {
      const read = (part: string, unit: string): number => {
        const value = name.style.getPropertyValue(`--x-${part}`)

        expect(value.endsWith(unit), value).toBe(true)

        return Number(value.slice(0, -unit.length))
      }
      const box = read('width', 'rem') * REM * text
      const letters = ((name.textContent.length * LETTER + PAD) * text) / box

      return {
        height: Math.ceil(letters - 0.001) * LINE * text,
        id: name.dataset['chartName'] ?? '',
        width: box,
        x: (read('left', '%') / 100) * world.width,
        y: (read('top', '%') / 100) * world.height,
      }
    },
  )
  unmount()

  return names
}

/** The rules the map is held to: StyleX gives one rule one class. */
const rules = stylex.create({
  frame: { containerType: 'inline-size' },
  large: { display: { [PLACE_MAP.narrow]: 'none', default: 'block' } },
  usual: { display: { [PLACE_MAP.narrow]: 'block', default: 'none' } },
})

/** The classes one of those rules gives. */
function namesOf(rule: stylex.StyleXStyles): string {
  return stylex.props(rule).className ?? ''
}

/** The names that lie on another by more than a pixel at 100% text, in pairs. */
function covered(names: Drawn[], text = 1): string[] {
  return names.flatMap((a, index) =>
    names
      .slice(index + 1)
      .filter(
        (b) =>
          Math.abs(a.x - b.x) < (a.width + b.width) / 2 - text
          && Math.abs(a.y - b.y) < (a.height + b.height) / 2 - text,
      )
      .map((b) => `${a.id} on ${b.id}`),
  )
}

/** The points the own dot is read at: at the middle ones the fog has dots too. */
const POINTS: { at: string; bookmark: Bookmark; slug: Mapped }[] = [
  ...BOOKMARKS.map((ask) => ({ ...ask, slug: 'one-piece' as const })),
  {
    at: 'episode 73',
    bookmark: { mode: 'episode', episode: 73 },
    slug: 'game-of-thrones',
  },
  {
    at: 'chapter 344',
    bookmark: { mode: 'chapter', chapter: 344 },
    slug: 'game-of-thrones',
  },
]

// Nothing on the map has a level of its own, so the last drawn is on top.
describe('the page’s own dot on a place’s map', { timeout: 60_000 }, () => {
  it.each(POINTS)(
    'is drawn over every other, in $slug at $at',
    ({ bookmark, slug }) => {
      const maps = mapsAt({ bookmark, locale: 'en' }, slug)

      expect(maps.length).toBeGreaterThan(20)

      const own = namesOf(chart.dotHere)
      for (const [id, map] of maps) {
        const { container, unmount } = renderWithProviders(
          <PlaceMap
            label="map"
            map={map}
          />,
          { path: `/${slug}/en/places/${id}`, series: SERIES[slug] },
        )
        const dots = [
          ...container.querySelectorAll(':scope [role="img"] > div > span'),
        ]

        expect(dots.length, id).toBeGreaterThanOrEqual(map.route.length)
        expect(dots.at(-1), id).toHaveClass(own)
        expect(
          container.querySelectorAll(`.${own.replaceAll(' ', '.')}`),
          id,
        ).toHaveLength(1)

        unmount()
      }
    },
  )
})

describe(
  'the names on a One Piece place’s map on a phone',
  { timeout: 60_000 },
  () => {
    afterEach(() => {
      vi.unstubAllGlobals()
      document.documentElement.style.removeProperty('font-size')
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

    it.each(ASKS)('cover no other at 200% text, at $at in $locale', (ask) => {
      for (const [id, map] of mapsAt(ask)) {
        for (const width of [SMALL_LARGE, PHONE_LARGE]) {
          const names = namesOn(map, width, 2)

          expect(names[0]?.id, id).toBe(id)
          expect(
            covered(names, 2),
            `${id} at ${String(width)}px`,
          ).toStrictEqual([])
        }
      }
    })

    it.each(ASKS.slice(0, LAST))(
      'are still written at 200% text, at $at in $locale',
      (ask) => {
        const names = mapsAt(ask).flatMap(([, map]) =>
          namesOn(map, PHONE_LARGE, 2),
        )

        expect(names.length).toBeGreaterThanOrEqual(WRITTEN_LARGE[ask.locale])
      },
    )

    // CSS shows one of the two, by the room the text has.
    it.each(ASKS)(
      'are laid out for both text sizes unmeasured, at $at in $locale',
      (ask) => {
        vi.stubGlobal('ResizeObserver', undefined)
        for (const [id, map] of mapsAt(ask)) {
          const usual = drawnIn(map, worldOf(map, ASSUMED), 1)
          const both = drawnIn(map, worldOf(map, ASSUMED_LARGE), 2)
          const large = usual.findLastIndex((name) => name.id === id)

          expect(usual[0]?.id, id).toBe(id)
          expect(large, id).toBeGreaterThan(0)
          expect(covered(usual.slice(0, large)), id).toStrictEqual([])
          expect(covered(both.slice(large), 2), `${id} at 200%`).toStrictEqual(
            [],
          )
        }
      },
    )

    // jsdom applies no container query, so the classes say which one shows.
    it('shows the usual layout where the map is wide enough, else the large', () => {
      vi.stubGlobal('ResizeObserver', undefined)
      expect.assertions(3)

      const maps = mapsAt({ ...BOOKMARKS[0], locale: 'en' })
      for (const [id, map] of maps.slice(0, 1)) {
        const { container } = renderWithProviders(
          <PlaceMap
            label="map"
            map={map}
          />,
        )
        const [usual, large] = [
          ...container.querySelectorAll<HTMLElement>('[data-chart-name]'),
        ]
          .filter((name) => name.dataset['chartName'] === id)
          .map((name) => name.parentElement)

        expect(usual).toHaveClass(namesOf(rules.usual))
        expect(large).toHaveClass(namesOf(rules.large))
        expect(container.querySelector('[role="img"]')).toHaveClass(
          namesOf(rules.frame),
        )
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
  },
)
