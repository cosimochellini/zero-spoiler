import { describe, expect, it } from 'vitest'

import { POINTS } from '~/data/series/game-of-thrones/map/points'
import { chartPointOf } from '~/data/series/one-piece/chart'
import type { Bookmark } from '~/lib/progress/episode'
import type { MapRegionView } from '~/lib/view/map'
import type { PlaceChartView } from '~/lib/view/places'
import {
  opHandleOf as handleOf,
  opPeekPort as peekPort,
  opPlacesPage as placesPage,
} from '~/test/archive'
import type { Unit } from '~/test/gates'
import { loadedSeries, ONE_PIECE_LOADED as ONE_PIECE } from '~/test/series'

import { type PlacePage, placePage } from './placePage.server'
import { placesPage as gotPlacesPage } from './places.server'
import { readerFor } from './reader.server'

const BOOKMARKS = ONE_PIECE.bookmarks

describe('the sea chart in the places payload', () => {
  it.each(BOOKMARKS.map((bookmark) => [JSON.stringify(bookmark), bookmark]))(
    'places only the open stops at %s',
    (_, bookmark: Bookmark) => {
      const { covered, open } = placesPage(bookmark, 'en')

      for (const port of open) {
        expect(port.chart, port.id).toStrictEqual(chartPointOf(port.id))
      }
      // A covered stop is its handle, its kind and its two thresholds: no
      // point, so where it lies is not in the page.
      for (const entry of covered) {
        expect(
          Object.keys(entry).toSorted((a, b) => a.localeCompare(b)),
        ).toStrictEqual([
          'handle',
          'kind',
          'revealedAtChapter',
          'revealedAtEpisode',
        ])
      }
    },
  )

  it.each(BOOKMARKS.map((bookmark) => [JSON.stringify(bookmark), bookmark]))(
    'sends an open stop for the chart and the index only at %s',
    (_, bookmark: Bookmark) => {
      const { open, sagas } = placesPage(bookmark, 'en')

      // Its sentence, facts and log are its own page's.
      for (const stop of open) {
        expect(
          Object.keys(stop).toSorted((a, b) => a.localeCompare(b)),
        ).toStrictEqual([
          'aliases',
          'chart',
          'folded',
          'form',
          'id',
          'kind',
          'name',
          'revealedAtChapter',
          'revealedAtEpisode',
          'saga',
          'sea',
          'visual',
        ])
      }

      // The sagas of the open stops, and no other, in route order.
      expect(sagas.map(({ number }) => number)).toStrictEqual(
        [...new Set(open.map(({ saga }) => saga))].toSorted((a, b) => a - b),
      )
    },
  )

  it('files each stop under its saga, and names the saga in the locale', () => {
    const { open, sagas } = placesPage({ mode: 'episode', episode: 650 }, 'it')

    expect(open.find(({ id }) => id === 'dressrosa')).toMatchObject({
      sea: 'new-world',
      form: 'island',
      saga: 8,
      name: 'Dressrosa',
    })
    expect(sagas.at(-1)).toStrictEqual({
      number: 8,
      title: 'Saga di Dressrosa',
    })
  })

  it('lifts nothing for a record that is not a place', () => {
    expect(peekPort(handleOf('monkey-d-luffy'), 'en', null)).toBeUndefined()
  })
})

const THRONES = loadedSeries('game-of-thrones').archive

/**
 * The pins: each region of Game of Thrones' map, its name in each locale,
 * and the first place filed under it in each unit, with that place's
 * episode or chapter. A snapshot of the data, each pair checked against the
 * place's own row in the season pin tables (`thronesSeason1.test.ts`,
 * `thronesSeason2Places.test.ts`, `thronesSeason4Places.test.ts`, …). The
 * sea has a name and no outline: it is named and never drawn (owner,
 * 2026-12-02).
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
    region: 'the-seas',
    en: 'The Seas',
    it: 'Mari',
    episode: { place: 'narrow-sea', at: 1 },
    chapter: { place: 'narrow-sea', at: 3 },
    drawn: false,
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

/** The lands the pins open at `at` in a unit, drawn: the sea never is. */
function landsOpenAt(unit: Unit, at: number): string[] {
  return REGION_PINS.filter((pin) => !('drawn' in pin) && pin[unit].at <= at)
    .map(({ region }) => region)
    .toSorted(byText)
}

/** The ids of the regions a page sends, in order. */
function sentIds(regions: MapRegionView[] = []): string[] {
  return regions.map(({ id }) => id).toSorted(byText)
}

const REGION_CASES = REGION_PINS.flatMap((pin) =>
  (['episode', 'chapter'] as const).flatMap((unit) =>
    (['en', 'it'] as const).map((locale) => ({
      // The name a drawn region comes with; the sea is never drawn.
      drawnName: 'drawn' in pin ? null : pin[locale],
      locale,
      pin,
      unit,
      label: `${pin.region} by ${unit} in ${locale}`,
    })),
  ),
)

describe('Game of Thrones’ map in the places payload', () => {
  it('pins every region a place dossier names', () => {
    expect(
      [
        ...new Set(
          THRONES.places.map(
            (place) => THRONES.placeDossierOf(place)?.region ?? place.id,
          ),
        ),
      ].toSorted(byText),
    ).toStrictEqual(REGION_PINS.map(({ region }) => region).toSorted(byText))
  })

  it.each(REGION_CASES)(
    'sends nothing of a region before its first place: $label',
    ({ locale, pin, unit }) => {
      const at = pin[unit].at - 1
      const page = thronesPlacesPage(bookmarkIn(unit, at), locale)
      const sent = JSON.stringify(page)

      expect(sentIds(page.regions)).toStrictEqual(landsOpenAt(unit, at))
      expect(page.words?.regions ?? {}).not.toHaveProperty(pin.region)
      expect(sent).not.toContain(`"${pin[locale]}"`)
      // No open place stands in it, so no point of it is sent.
      expect(page.open.filter(({ sea }) => sea === pin.region)).toStrictEqual(
        [],
      )
      // The pinned place is a filed place of the pinned region, so the check
      // below cannot pass on a misspelt id.
      expect(regionOf(pin[unit].place)).toBe(pin.region)
      expect(page.open.map(({ id }) => id)).not.toContain(pin[unit].place)

      for (const entry of page.covered) {
        expect(Object.keys(entry).toSorted(byText)).toStrictEqual([
          'handle',
          'kind',
          'revealedAtChapter',
          'revealedAtEpisode',
        ])
      }
    },
  )

  it.each(REGION_CASES)(
    'sends a region with its first place, named: $label',
    ({ drawnName, locale, pin, unit }) => {
      const { at, place } = pin[unit]
      const page = thronesPlacesPage(bookmarkIn(unit, at), locale)
      const region = page.regions?.find(({ id }) => id === pin.region)
      const first = page.open.find(({ id }) => id === place)

      expect(sentIds(page.regions)).toStrictEqual(landsOpenAt(unit, at))
      expect(page.words?.regions[pin.region]).toBe(pin[locale])
      expect(first, place).toBeDefined()
      expect(first?.chart, place).toMatchObject({})
      expect(region?.name ?? null).toBe(drawnName)
      expect((region?.shapes.length ?? 0) > 0).toBe(drawnName !== null)
    },
  )
})

/**
 * A place open at the first episode and the first chapter (the pins above):
 * its page carries the map at every bookmark that sets one, so the maps read
 * below are never none.
 */
const ALWAYS_OPEN = 'haunted-forest'

type Locale = 'en' | 'it'

/** Where a place's page is asked for: the bookmark and the locale. */
interface PageAsk {
  bookmark: Bookmark
  locale: Locale
}

/** A covered place's page, as the parts the fog decides. */
interface CoveredPage {
  chart: unknown
  keys: string[]
  /** The words given that the page carries, each as a whole string. */
  leaks: string[]
  open: boolean
}

/** A place's map, as the parts the fog decides. */
interface PageMap {
  /** The place at `here`. */
  here: string | undefined
  /** The words given that the page carries, each as a whole string. */
  leaks: string[]
  /** Each sent region's name, by id; `null` for none. */
  names: Record<string, null | string>
  /** The point of the place at `here`. */
  point: unknown
  route: string[]
  /** How many shapes each sent region has, by id. */
  shapes: Record<string, number>
}

/** A pinned region's name in a locale; `undefined` for no pin. */
function pinnedName(region: string, locale: Locale): string | undefined {
  return REGION_PINS.find((pin) => pin.region === region)?.[locale]
}

describe('Game of Thrones’ map on a place’s page', () => {
  it.each(REGION_CASES)(
    'sends nothing of a region or its first place before it: $label',
    ({ locale, pin, unit }) => {
      const { place } = pin[unit]
      const ask = { bookmark: bookmarkIn(unit, pin[unit].at - 1), locale }
      const name = THRONES.getPlace(place)?.name[locale] ?? place

      // The pinned place is a filed place of the pinned region, so the
      // checks below cannot pass on a misspelt id.
      expect(regionOf(place)).toBe(pin.region)
      // Its own page: the slot's four keys, and no map.
      expect(coveredPageOf(place, ask, [name, pin.region])).toStrictEqual({
        chart: null,
        keys: ['handle', 'kind', 'revealedAtChapter', 'revealedAtEpisode'],
        leaks: [],
        open: false,
      })

      // Every open place's map, each of which sends its own stretch alone:
      // no name, outline or point of the region on any, and between them
      // every land open by then.
      const others = openMapsAt(ask, [pin[locale], pin.region])

      expect(
        [
          ...new Set(others.flatMap(({ names }) => Object.keys(names))),
        ].toSorted(byText),
      ).toStrictEqual(landsOpenAt(unit, pin[unit].at - 1))
      expect(others.flatMap(({ leaks }) => leaks)).toStrictEqual([])
      expect(others.flatMap(({ route }) => route)).not.toContain(place)
      // Set before the first unit, no page has a map.
      expect(others.some(({ here }) => here === ALWAYS_OPEN)).toBe(
        ask.bookmark !== null,
      )
    },
  )

  it.each(REGION_CASES)(
    'draws and names a region with its first place: $label',
    ({ drawnName, locale, pin, unit }) => {
      const { at, place } = pin[unit]
      const map = pageMapOf(place, { bookmark: bookmarkIn(unit, at), locale })
      const lands = landsOpenAt(unit, at)
      const drawn = Object.keys(map.names)

      expect(map.here).toBe(place)
      expect(map.point).toStrictEqual(POINTS[place])
      // Every land drawn is open and named in the locale; the sea is never
      // drawn. Which of the open lands the stretch shows is in
      // `placeFrame.test.ts`.
      expect(drawn.filter((id) => !lands.includes(id))).toStrictEqual([])
      expect(map.names).toStrictEqual(
        Object.fromEntries(drawn.map((id) => [id, pinnedName(id, locale)])),
      )
      expect(map.names[pin.region] ?? null).toBe(drawnName)
      expect((map.shapes[pin.region] ?? 0) > 0).toBe(drawnName !== null)
    },
  )
})

/** A Game of Thrones place's page; `undefined` for a ship or no page. */
function thronesPlacePage(
  id: string,
  { bookmark, locale }: PageAsk,
): PlacePage | undefined {
  const page = placePage(id, readerFor(THRONES, bookmark, locale))
  return page !== undefined && 'detail' in page ? page : undefined
}

/** Which of these words a payload carries as a whole string. */
function leaksIn(payload: unknown, words: string[]): string[] {
  const sent = JSON.stringify(payload)
  return words.filter((word) => sent.includes(JSON.stringify(word)))
}

/** A place's page under fog, as the parts the fog decides. */
function coveredPageOf(id: string, ask: PageAsk, words: string[]): CoveredPage {
  const page = thronesPlacePage(id, ask)
  const slot = page?.detail.slot

  return {
    chart: page?.detail.chart,
    keys:
      slot?.open === false ? Object.keys(slot.covered).toSorted(byText) : [],
    leaks: leaksIn(page, words),
    open: slot?.open ?? true,
  }
}

/** A page with no map, read as an empty one. */
const NO_MAP: PlaceChartView = { fogged: 0, here: -1, route: [] }

/** A place's map, as the parts the fog decides. */
function pageMapOf(id: string, ask: PageAsk, words: string[] = []): PageMap {
  const page = thronesPlacePage(id, ask)
  // No map: no place, no region and no route.
  const chart = page?.detail.chart ?? NO_MAP
  const regions = chart.regions ?? []
  const here = chart.route[chart.here]

  return {
    here: here?.id,
    leaks: leaksIn(page, words),
    names: Object.fromEntries(
      regions.map((region) => [region.id, region.name ?? null]),
    ),
    point: here?.at,
    route: chart.route.map((stop) => stop.id),
    shapes: Object.fromEntries(
      regions.map((region) => [region.id, region.shapes.length]),
    ),
  }
}

/** The map of every place open at an ask; none with no bookmark set. */
function openMapsAt(ask: PageAsk, words: string[]): PageMap[] {
  return ask.bookmark === null ?
      []
    : thronesPlacesPage(ask.bookmark, ask.locale).open.map(({ id }) =>
        pageMapOf(id, ask, words),
      )
}

/** A filed Game of Thrones place's region; `undefined` for no such place. */
function regionOf(id: string): string | undefined {
  const place = THRONES.getPlace(id)
  return place === undefined ? undefined : THRONES.placeDossierOf(place)?.region
}

/** Game of Thrones' places page at a bookmark, in a locale. */
function thronesPlacesPage(
  bookmark: Bookmark,
  locale: 'en' | 'it',
): ReturnType<typeof gotPlacesPage> {
  return gotPlacesPage(readerFor(THRONES, bookmark, locale))
}
