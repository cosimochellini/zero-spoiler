import { describe, expect, it } from 'vitest'

import { THRONES_MAP } from '~/components/maps/game-of-thrones'
import { type Mark, sizeOf } from '~/components/placeMapBoxes'
import { fitNames, type MapNames, NARROW, WIDE } from '~/components/placeMapFit'
import { stretchOf } from '~/components/placeMapStretch'
import { REGIONS } from '~/data/series/game-of-thrones/map/regions'
import type { Bookmark } from '~/lib/progress/episode'
import type { MapPoint, MapRect } from '~/lib/view/map'
import type { PlaceChartView } from '~/lib/view/places'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { placesPage } from './places.server'
import { readerFor } from './reader.server'

/**
 * The names on every Game of Thrones place's map (#2402): none over another
 * or over a dot, at any width the map is drawn at. Measured here box by box
 * at each width, not with the rule that chose them.
 */

const { archive } = loadedSeries('game-of-thrones')

const BOOKMARKS = [
  { mode: 'episode', episode: 36 },
  { mode: 'episode', episode: 73 },
  { mode: 'chapter', chapter: 172 },
  { mode: 'chapter', chapter: 344 },
] as const
const ASKS = BOOKMARKS.flatMap((bookmark) =>
  (['en', 'it'] as const).map((locale) => ({
    at: bookmark.mode === 'episode' ? bookmark.episode : bookmark.chapter,
    bookmark,
    locale,
  })),
)

/** The widths a map is drawn at, from the narrowest that names others up. */
const WIDTHS = [NARROW, 288, 320, 358, 400, 439, WIDE, 467, 560, 736, 868, 1200]

/** Names as Chrome sets them on the built page, in pixels at a 16 px root. */
const MEASURED = [
  { name: 'Winterfell', width: 62.3 },
  { name: 'Mummer’s Ford', width: 96.8 },
  { name: 'the Mountains of the Moon', width: 162.5 },
  { name: 'the Guildhall of the Alchemists', width: 183.4 },
  { name: 'Palazzo dell’Ordine degli Alchimisti', width: 207.8 },
]

/** A dot's radius, and the page's own with its ring, in pixels. */
const DOT = 6
const OWN_DOT = 10

interface Box {
  bottom: number
  left: number
  right: number
  top: number
  what: string
}

/** A name or a dot as it stands on a map this wide. */
function boxOf(mark: Mark, crop: MapRect, width: number): Omit<Box, 'what'> {
  const scale = width / crop.width
  const x = (mark.at.x - crop.x) * scale + mark.x
  const y = (mark.at.y - crop.y) * scale + mark.y

  return {
    bottom: y + mark.height / 2,
    left: x - mark.width / 2,
    right: x + mark.width / 2,
    top: y - mark.height / 2,
  }
}

function dotOf(at: MapPoint, radius: number): Mark {
  return { at, height: 2 * radius, width: 2 * radius, x: 0, y: 0 }
}

function overlap(a: Box, b: Box): boolean {
  return (
    a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
  )
}

/** A place's map, as its page sends it and names it. */
interface Drawn {
  chart: PlaceChartView
  crop: MapRect
  names: MapNames
}

function drawnAt(id: string, bookmark: Bookmark, locale: 'en' | 'it'): Drawn {
  const page = placePage(id, readerFor(archive, bookmark, locale))
  const chart =
    page !== undefined && 'detail' in page ? page.detail.chart : null
  const own = chart?.route[chart.here]
  if (chart === null || own === undefined) {
    throw new Error(`${id} has no map`)
  }
  const regions = chart.regions ?? []
  const { crop } = stretchOf(chart, { regions, world: THRONES_MAP })

  return { chart, crop, names: fitNames(chart, { crop, own, regions }) }
}

/** The boxes on a map this wide: every name written there, and every dot. */
interface Boxes {
  dots: Box[]
  names: Box[]
  regions: Box[]
}

function boxesOf({ chart, crop, names }: Drawn, width: number): Boxes {
  const shown = (list: MapNames['places']): Box[] =>
    list
      .filter(({ wide }) => !wide || width >= WIDE)
      .map(({ id, mark }) => ({ ...boxOf(mark, crop, width), what: id }))
  const own = { ...boxOf(names.own.mark, crop, width), what: names.own.id }

  return {
    dots: chart.route.map(({ at, id }, index) => ({
      ...boxOf(dotOf(at, index === chart.here ? OWN_DOT : DOT), crop, width),
      what: `the dot of ${id}`,
    })),
    names: [own, ...shown(names.places)],
    regions: shown(names.regions),
  }
}

/** Whether a name leaves a map this large. */
function isPast(
  { bottom, left, right, top }: Box,
  { height, width }: Pick<MapRect, 'height' | 'width'>,
): boolean {
  return left < 0 || top < 0 || right > width || bottom > height
}

/** Every name of a map that covers what it must not, or leaves the frame. */
function faultsAt(drawn: Drawn, width: number): string[] {
  const { dots, names, regions } = boxesOf(drawn, width)
  const height = (width * drawn.crop.height) / drawn.crop.width
  const ownDot = dots[drawn.chart.here]
  const words = [...names, ...regions]
  const faults: string[] = []
  for (const [index, name] of words.entries()) {
    const under = [
      ...words.slice(index + 1),
      // A region's name may run under a dot, but not under the page's own.
      ...(regions.includes(name) ? [] : dots),
      ...(ownDot === undefined ? [] : [ownDot]),
    ].filter((other) => overlap(name, other))
    faults.push(...under.map(({ what }) => `${name.what} on ${what}`))
    if (isPast(name, { height, width })) {
      faults.push(`${name.what} past the edge`)
    }
  }

  return faults
}

describe(
  'the names on a Game of Thrones place’s map',
  { timeout: 60_000 },
  () => {
    it.each(ASKS)(
      'cover no name and no dot at any width, at $bookmark.mode $at in $locale',
      ({ bookmark, locale }) => {
        const { open } = placesPage(readerFor(archive, bookmark, locale))

        expect(open.length).toBeGreaterThan(0)

        for (const { id, name } of open) {
          const drawn = drawnAt(id, bookmark, locale)

          expect(drawn.names.own.lines.join(' '), id).toBe(name)

          for (const width of WIDTHS) {
            expect(
              faultsAt(drawn, width),
              `${id} at ${String(width)}px`,
            ).toStrictEqual([])
          }
        }
      },
    )

    it.each(ASKS)(
      'are of open places and open regions alone, at $bookmark.mode $at in $locale',
      ({ bookmark, locale }) => {
        const { open, words } = placesPage(readerFor(archive, bookmark, locale))
        const known = new Set(open.map(({ id, name }) => `${id} ${name}`))
        for (const id of Object.keys(REGIONS)) {
          known.add(`${id} ${words?.regions[id] ?? 'unnamed'}`)
        }

        for (const { id } of open) {
          const { places, regions } = drawnAt(id, bookmark, locale).names
          const unknown = [...places, ...regions]
            .map((name) => `${name.id} ${name.lines.join(' ')}`)
            .filter((name) => !known.has(name))

          expect(unknown, id).toStrictEqual([])
        }
      },
    )

    // A phone 320 px wide with its text doubled: the page's own name alone.
    it.each(ASKS)(
      'leave the page’s own dot clear on the narrowest map, at $bookmark.mode $at in $locale',
      ({ bookmark, locale }) => {
        const { open } = placesPage(readerFor(archive, bookmark, locale))
        const width = 128
        const line = 15.6

        for (const { id, name } of open) {
          const { chart, crop, names } = drawnAt(id, bookmark, locale)
          const at = chart.route[chart.here]?.at ?? { x: 0, y: 0 }
          const dot = boxOf(dotOf(at, OWN_DOT), crop, width)
          const text = sizeOf([name]).width
          const band = Math.ceil(text / width) * line
          const height = (width * crop.height) / crop.width
          const top = names.own.edge === 'top' ? 0 : height - band
          const own = {
            bottom: top + band,
            left: (width - text) / 2,
            right: (width + text) / 2,
            top,
            what: id,
          }

          expect(overlap({ ...dot, what: 'its dot' }, own), id).toBe(false)
        }
      },
    )

    it('name the nearest places, and more on a wider map', () => {
      const { names } = drawnAt(
        'winterfell',
        { mode: 'chapter', chapter: 344 },
        'en',
      )
      const narrow = names.places.filter(({ wide }) => !wide)

      expect(names.own.led).toBe(false)
      expect(names.regions.map(({ id }) => id)).toStrictEqual(['the-north'])
      expect(narrow.map(({ id }) => id)).toContain('winter-town')
      expect(names.places.length).toBeGreaterThan(narrow.length)
    })

    it.each(MEASURED)('leave $name the room it takes', ({ name, width }) => {
      expect(sizeOf([name]).width).toBeGreaterThanOrEqual(width)
    })
  },
)
