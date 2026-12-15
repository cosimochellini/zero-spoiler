import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import type { MapPoint, MapRect } from '~/lib/view/map'
import type { Unit } from '~/test/gates'
import { loadedSeries, ONE_PIECE_LOADED } from '~/test/series'

import { placesPage } from './places.server'
import { readerFor } from './reader.server'
import { type RegionPage, regionPage } from './regionPage.server'

const THRONES = loadedSeries('game-of-thrones').archive

/**
 * The pins: each region of Game of Thrones' map that has a page, its name in
 * each locale, and the first place filed under it in each unit, with that
 * place's episode or chapter. The same snapshot as `REGION_PINS` in
 * `places.test.ts`, each pair checked against the place's own row in the
 * season pin tables (`thronesSeason1.test.ts`, …). The sea is named and
 * never drawn, so it has no page (`NO_PAGE`).
 */
const REGION_PINS = [
  {
    region: 'beyond-the-wall',
    en: 'Beyond the Wall',
    it: 'Oltre la Barriera',
    episode: { place: 'haunted-forest', at: 1 },
    chapter: { place: 'haunted-forest', at: 1 },
  },
  {
    region: 'the-north',
    en: 'The North',
    it: 'Il Nord',
    episode: { place: 'winterfell', at: 1 },
    chapter: { place: 'winterfell', at: 2 },
  },
  {
    region: 'the-westerlands',
    en: 'The Westerlands',
    it: 'Terre dell’Ovest',
    episode: { place: 'casterly-rock', at: 1 },
    chapter: { place: 'casterly-rock', at: 3 },
  },
  {
    region: 'essos',
    en: 'Essos',
    it: 'Essos',
    episode: { place: 'pentos', at: 1 },
    chapter: { place: 'valyria', at: 3 },
  },
  {
    region: 'the-crownlands',
    en: 'The Crownlands',
    it: 'Terre della Corona',
    episode: { place: 'kings-landing', at: 1 },
    chapter: { place: 'dragonstone', at: 4 },
  },
  {
    region: 'the-riverlands',
    en: 'The Riverlands',
    it: 'Terre dei Fiumi',
    episode: { place: 'inn-at-the-crossroads', at: 2 },
    chapter: { place: 'the-trident', at: 3 },
  },
  {
    region: 'the-reach',
    en: 'The Reach',
    it: 'Altopiano',
    episode: { place: 'the-citadel', at: 3 },
    chapter: { place: 'the-citadel', at: 22 },
  },
  {
    region: 'the-vale',
    en: 'The Vale',
    it: 'La Valle',
    episode: { place: 'the-fingers', at: 4 },
    chapter: { place: 'the-fingers', at: 14 },
  },
  {
    region: 'the-iron-islands',
    en: 'The Iron Islands',
    it: 'Isole di Ferro',
    episode: { place: 'pyke', at: 4 },
    chapter: { place: 'pyke', at: 25 },
  },
  {
    region: 'the-stormlands',
    en: 'The Stormlands',
    it: 'Terre della Tempesta',
    episode: { place: 'tarth', at: 13 },
    chapter: { place: 'tarth', at: 96 },
  },
  {
    region: 'dorne',
    en: 'Dorne',
    it: 'Dorne',
    episode: { place: 'sunspear', at: 31 },
    chapter: { place: 'sunspear', at: 197 },
  },
] as const

/** The region words that have no page whatever the bookmark: the sea. */
const NO_PAGE = ['the-seas'] as const

/** The series' name in each locale, which a page's title carries. */
const SERIES_NAME = { en: 'Game of Thrones', it: 'Il Trono di Spade' } as const

/** A word no region has. */
const JUNK = 'no-such-region'

/** The last episode and chapter, past every place. */
const LAST = { episode: 73, chapter: 344 } as const

/**
 * A place one medium alone has, its region, and the gate in the medium that
 * has it (`PAGE_PINS` in `thronesMapPoints.test.ts`).
 */
const ONE_MEDIUM = [
  { place: 'darry', region: 'the-riverlands', in: 'chapter', at: 17 },
  { place: 'kingswood', region: 'the-crownlands', in: 'episode', at: 6 },
] as const

type Locale = 'en' | 'it'

const OTHER: Record<Unit, Unit> = { chapter: 'episode', episode: 'chapter' }

const byText = (a: string, b: string): number => a.localeCompare(b)

/** A bookmark `at` in a unit; nothing set before its first. */
function bookmarkIn(unit: Unit, at: number): Bookmark {
  if (at < 1) {
    return null
  }
  return unit === 'episode' ?
      { mode: 'episode', episode: at }
    : { mode: 'chapter', chapter: at }
}

/** A Game of Thrones region's page at a bookmark, in a locale. */
function pageOf(
  region: string,
  bookmark: Bookmark,
  locale: Locale,
): ReturnType<typeof regionPage> {
  return regionPage(region, readerFor(THRONES, bookmark, locale))
}

/** The ids of the places the places page has open under a region. */
function openIn(region: string, bookmark: Bookmark, locale: Locale): string[] {
  return placesPage(readerFor(THRONES, bookmark, locale))
    .open.filter(({ sea }) => sea === region)
    .map(({ id }) => id)
}

/** A region's page that the reader has reached; it fails the test if not. */
function openedPage(
  region: string,
  bookmark: Bookmark,
  locale: Locale,
): RegionPage {
  const page = pageOf(region, bookmark, locale)
  if (page === null) {
    throw new Error(`${region} has no page at ${JSON.stringify(bookmark)}`)
  }

  return page
}

/** Whether a point, or a rectangle's corners, lie inside a rectangle. */
function isInside(inner: MapPoint | MapRect, outer: MapRect): boolean {
  const width = 'width' in inner ? inner.width : 0
  const height = 'height' in inner ? inner.height : 0

  return (
    inner.x >= outer.x
    && inner.y >= outer.y
    && inner.x + width <= outer.x + outer.width
    && inner.y + height <= outer.y + outer.height
  )
}

const CASES = REGION_PINS.flatMap((pin) =>
  (['episode', 'chapter'] as const).flatMap((unit) =>
    (['en', 'it'] as const).map((locale) => ({
      label: `${pin.region} by ${unit} in ${locale}`,
      locale,
      pin,
      unit,
    })),
  ),
)

describe('a Game of Thrones region’s page', () => {
  it('pins every region a place dossier names', () => {
    expect(
      [
        ...new Set(
          THRONES.places.map(
            (place) => THRONES.placeDossierOf(place)?.region ?? place.id,
          ),
        ),
      ].toSorted(byText),
    ).toStrictEqual(
      [...REGION_PINS.map(({ region }) => region), ...NO_PAGE].toSorted(byText),
    )
  })

  it.each(CASES)(
    'answers as a word no region has before its first place: $label',
    ({ locale, pin, unit }) => {
      const before = bookmarkIn(unit, pin[unit].at - 1)
      const page = pageOf(pin.region, before, locale)

      expect(page).toBeNull()
      expect(JSON.stringify(page)).toBe(
        JSON.stringify(pageOf(JUNK, before, locale)),
      )
      expect(openIn(pin.region, before, locale)).not.toContain(pin[unit].place)
    },
  )

  it.each(CASES)(
    'opens with its first place, named, and its reached places only: $label',
    ({ locale, pin, unit }) => {
      const bookmark = bookmarkIn(unit, pin[unit].at)
      const { head, region } = openedPage(pin.region, bookmark, locale)
      const open = region.open.map(({ id }) => id)

      expect(region.region.id).toBe(pin.region)
      expect(region.region.name).toBe(pin[locale])
      expect(head.title).toBe(
        `${pin[locale]} | ${SERIES_NAME[locale]} | Zero Spoiler`,
      )
      expect(open).toContain(pin[unit].place)
      // Exactly the places the places page has open under it, in its order.
      expect(open).toStrictEqual(openIn(pin.region, bookmark, locale))
      expect(region.open.every(({ sea }) => sea === pin.region)).toBe(true)
      // One region only: no other region's word, outline or name.
      expect(Object.keys(region.words?.regions ?? {})).toStrictEqual([
        pin.region,
      ])
    },
  )

  it.each(REGION_PINS)(
    'frames the region and its places inside the world: $region',
    ({ region }) => {
      const bookmark = bookmarkIn('episode', LAST.episode)
      const {
        crop,
        open,
        region: drawn,
      } = openedPage(region, bookmark, 'en').region
      const points = [
        ...(drawn.label === undefined ? [] : [drawn.label.at]),
        ...open.map(({ chart }) => chart ?? { x: -1, y: -1 }),
      ]

      expect(isInside(crop, { x: 0, y: 0, width: 1600, height: 800 })).toBe(
        true,
      )
      expect(points).toHaveLength(open.length + 1)
      expect(points.filter((point) => !isInside(point, crop))).toStrictEqual([])
    },
  )

  it.each(
    NO_PAGE.flatMap((region) =>
      (['episode', 'chapter'] as const).map((unit) => ({ region, unit })),
    ),
  )(
    'has no page for a region with no outline: $region by $unit',
    ({ region, unit }) => {
      const bookmark = bookmarkIn(unit, LAST[unit])

      expect(openIn(region, bookmark, 'en').length).toBeGreaterThan(0)
      expect(pageOf(region, bookmark, 'en')).toBeNull()
    },
  )

  it.each(ONE_MEDIUM)(
    'lists $place for its own medium’s reader and never for the other’s',
    ({ at, in: unit, place, region }) => {
      const own = pageOf(region, bookmarkIn(unit, at), 'en')
      const before = pageOf(region, bookmarkIn(unit, at - 1), 'en')
      const other = pageOf(
        region,
        bookmarkIn(OTHER[unit], LAST[OTHER[unit]]),
        'en',
      )

      expect(own?.region.open.map(({ id }) => id)).toContain(place)
      expect(before?.region.open.map(({ id }) => id)).not.toContain(place)
      expect(other?.region.open.map(({ id }) => id)).not.toContain(place)
      expect(JSON.stringify(other)).not.toContain(`"${place}"`)
    },
  )

  it('answers nothing on a series whose map draws its own regions', () => {
    const { archive } = ONE_PIECE_LOADED
    const r = readerFor(archive, { mode: 'episode', episode: 1000 }, 'en')

    expect(regionPage('east-blue', r)).toBeNull()
    expect(regionPage(JUNK, r)).toBeNull()
  })
})
