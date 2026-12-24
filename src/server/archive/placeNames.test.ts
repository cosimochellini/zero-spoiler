import { describe, expect, it } from 'vitest'

import { THRONES_MAP } from '~/components/maps/game-of-thrones'
import { stretchOf } from '~/components/placeMapStretch'
import type { Bookmark } from '~/lib/progress/episode'
import type { MapPoint, MapRect } from '~/lib/view/map'
import type { PlaceChartView, PlaceNamesView } from '~/lib/view/places'
import { loadedSeries } from '~/test/series'

import { sizeOf, widthOf } from './mapBoxes.server'
import { placePage } from './placePage.server'
import { NARROW, WIDE } from './placeRoom.server'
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

/**
 * The maps that write the page's own name alone, at a 16 px root: screens of
 * 240, 280, 320, 360 and 390 px and wide ones (453 px) with the text doubled,
 * then 240 and 280 px ones without. Each less the page's margins, its border.
 */
const NARROW_MAPS = [87, 107, 127, 147, 162, 226, 206, 246]
/** A line of a place's name, with its padding. */
const LINE = 17.6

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

/** A name or a dot: a point of the map, its middle off it, and its size. */
interface Mark {
  at: MapPoint
  height: number
  width: number
  x: number
  y: number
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
  names: PlaceNamesView
}

function drawnAt(id: string, bookmark: Bookmark, locale: 'en' | 'it'): Drawn {
  const page = placePage(id, readerFor(archive, bookmark, locale))
  const chart =
    page !== undefined && 'detail' in page ? page.detail.chart : null
  if (chart?.names === undefined) {
    throw new Error(`${id} has no map with names`)
  }
  const { crop } = stretchOf(chart, {
    regions: chart.regions ?? [],
    world: THRONES_MAP,
  })

  return { chart, crop, names: chart.names }
}

/** The boxes on a map this wide: every name written there, and every dot. */
interface Boxes {
  dots: Box[]
  names: Box[]
  regions: Box[]
}

function boxesOf({ chart, crop, names }: Drawn, width: number): Boxes {
  const shows = (wide: true | undefined): boolean =>
    wide === undefined || width >= WIDE
  const boxed = (what: string, mark: Mark): Box => ({
    ...boxOf(mark, crop, width),
    what,
  })
  const stops = new Map(chart.route.map((stop) => [stop.id, stop]))
  const words = new Map(chart.regions?.map(({ id, name }) => [id, name]))
  const own = chart.route[chart.here]
  const { at = own?.at ?? { x: 0, y: 0 }, lines, x, y } = names.own

  return {
    dots: chart.route.map((stop) =>
      boxed(
        `the dot of ${stop.id}`,
        dotOf(stop.at, stop === own ? OWN_DOT : DOT),
      ),
    ),
    names: [
      boxed('its own name', { ...sizeOf(lines), at, x, y }),
      ...names.places
        .filter(({ wide }) => shows(wide))
        .map(({ id, x: across, y: down }) => {
          const { at: point, name } = stops.get(id) ?? { at, name: '' }
          return boxed(id, { ...sizeOf([name]), at: point, x: across, y: down })
        }),
    ],
    // 7.2 px a letter in the regions' mono face, with its padding.
    regions: names.regions
      .filter(({ wide }) => shows(wide))
      .map(({ at: point, id }) =>
        boxed(id, {
          at: point,
          height: 14,
          width: (words.get(id)?.length ?? 0) * 7.2 + 8,
          x: 0,
          y: 0,
        }),
      ),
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

    // The page carries them, so they are checked as sent: each is one of the
    // open places or regions, by its id, and the words sent are theirs.
    it.each(ASKS)(
      'are of open places and open regions alone, at $bookmark.mode $at in $locale',
      ({ bookmark, locale }) => {
        const { open, words } = placesPage(readerFor(archive, bookmark, locale))
        const known = new Map(open.map(({ id, name }) => [id, name]))

        for (const { id } of open) {
          const { chart, names } = drawnAt(id, bookmark, locale)
          const stops = new Map(chart.route.map((stop) => [stop.id, stop.name]))
          const lands = new Map(chart.regions?.map((land) => [land.id, land]))

          expect(names.own.lines.join(' '), id).toBe(known.get(id))
          for (const place of names.places) {
            expect(place.id).not.toBe(id)
            expect(stops.get(place.id), id).toBe(known.get(place.id))
            expect(known.has(place.id), `${place.id} on ${id}`).toBe(true)
          }
          for (const land of names.regions) {
            expect(lands.get(land.id)?.name, id).toBeDefined()
            expect(lands.get(land.id)?.name, id).toBe(words?.regions[land.id])
          }
        }
      },
    )

    // Alone on one line along the edge, its letters smaller where it is wider
    // than the map.
    it.each(ASKS)(
      'leave the page’s own dot clear on every narrower map, at $bookmark.mode $at in $locale',
      ({ bookmark, locale }) => {
        const { open } = placesPage(readerFor(archive, bookmark, locale))

        for (const { id } of open) {
          const drawn = drawnAt(id, bookmark, locale)
          const { edge, width: full } = drawn.names.own

          expect(full, id).toBe(widthOf(drawn.names.own.lines.join(' ')))

          for (const width of NARROW_MAPS) {
            const text = Math.min(full, width)
            const height = (width * drawn.crop.height) / drawn.crop.width
            const top = edge === 'top' ? 0 : height - LINE
            const name = {
              bottom: top + LINE,
              left: (width - text) / 2,
              right: (width + text) / 2,
              top,
              what: id,
            }
            const { dots } = boxesOf(drawn, width)
            const dot = dots[drawn.chart.here]

            expect(
              dot !== undefined && overlap(dot, name),
              `${id} at ${String(width)}px`,
            ).toBe(false)
          }
        }
      },
    )

    it('name the nearest places, and more on a wider map', () => {
      const { names } = drawnAt(
        'winterfell',
        { mode: 'chapter', chapter: 344 },
        'en',
      )
      const narrow = names.places.filter(({ wide }) => wide === undefined)

      expect(names.own.at).toBeUndefined()
      expect(names.regions.map(({ id }) => id)).toStrictEqual(['the-north'])
      expect(narrow.map(({ id }) => id)).toContain('winter-town')
      expect(names.places.length).toBeGreaterThan(narrow.length)
    })

    it.each(MEASURED)('leave $name the room it takes', ({ name, width }) => {
      expect(widthOf(name)).toBeGreaterThanOrEqual(width)
    })
  },
)
