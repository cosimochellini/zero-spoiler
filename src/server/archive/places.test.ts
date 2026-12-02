import { describe, expect, it } from 'vitest'

import { chartPointOf } from '~/data/series/one-piece/chart'
import type { Bookmark } from '~/lib/progress/episode'
import type { MapRegionView } from '~/lib/view/map'
import {
  opHandleOf as handleOf,
  opPeekPort as peekPort,
  opPlacesPage as placesPage,
} from '~/test/archive'
import { loadedSeries, ONE_PIECE_LOADED as ONE_PIECE } from '~/test/series'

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

  it('has no point for a record that is not a place', () => {
    expect(peekPort(handleOf('monkey-d-luffy'), 'en', null)?.chart).toBeNull()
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

type Unit = 'chapter' | 'episode'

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
function sentIds(regions: MapRegionView[] | undefined): string[] {
  return (regions ?? []).map(({ id }) => id).toSorted(byText)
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
      expect(first?.chart, place).toStrictEqual(expect.any(Object))
      expect(region?.name ?? null).toBe(drawnName)
      expect((region?.shapes.length ?? 0) > 0).toBe(drawnName !== null)
    },
  )
})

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
