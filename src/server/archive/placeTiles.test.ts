import { describe, expect, it } from 'vitest'

import type { SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { RecordView } from '~/lib/view/records'
import { LOADED_SERIES, loadedSeries } from '~/test/series'

import { drawingsFor } from './pages.server'
import { placePage } from './placePage.server'
import { drawingOf } from './project.server'
import { pageReader, type Reader, readerFor } from './reader.server'

/**
 * A place page leaves the drawings past the eighth tile of each list for
 * `loadDrawings` (#2385), and only where that call answers with the very
 * drawing the page would have carried.
 */

/** How many tiles of a list carry their drawings, typed and not read. */
const INLINE = 8

/**
 * One bookmark in ten of the sweep's: a Game of Thrones page draws its map
 * each time, and all four hundred took over 30 seconds in CI.
 */
const EVERY = 10

/** An open tile, and where it stands in its list, covered ones counted. */
interface Tile {
  at: number
  record: RecordView
}

/** The open tiles of a place page's two lists. */
function tilesOn(id: string, r: Reader): Tile[] {
  const page = placePage(id, r)
  if (page === undefined || !('detail' in page) || !page.detail.slot.open) {
    return []
  }
  const { natives, slot } = page.detail
  const met = slot.record.dossier?.filedHere ?? []

  // A covered tile keeps its place in the count and has no drawing to check.
  return [met.map((tile) => (tile.open ? tile.record : null)), natives].flatMap(
    (list) =>
      list.flatMap((record, at) => (record === null ? [] : { at, record })),
  )
}

/** The tile, when its drawing or the call that would answer it is wrong. */
function mistakesOn(
  { at, record }: Tile,
  archive: SeriesArchive,
  r: Reader,
): string[] {
  const entity = archive.getEntity(record.id)
  if (entity === undefined) {
    return [`${record.id} is not on file`]
  }
  // The archive hands out one array per drawing, so the same drawing is the
  // same array: no need to compare thousands of paths.
  const whole = drawingOf(entity, r).strokes
  const { deferred, strokes } = record.visual
  const same =
    at < INLINE ?
      deferred === undefined && strokes === whole
    : deferred === true && strokes.length === 0
  const answered = drawingsFor([record.id], r)[record.id] === whole

  return same && answered ? [] : [`${record.id} at ${String(at)}`]
}

/** An open tile, and the place whose page it is on. */
interface PlacedTile extends Tile {
  place: string
}

/** What a bookmark's place pages leave for later, and the tiles in error. */
interface CheckedPages {
  left: number
  mistakes: string[]
}

/** Every tile open on a place page of a series, for the reader of each. */
function everyTile(
  archive: SeriesArchive,
  readerOf: (id: string) => Reader,
): PlacedTile[] {
  return archive.places.flatMap(({ id }) =>
    tilesOn(id, readerOf(id)).map((tile) => ({ ...tile, place: id })),
  )
}

/** The place pages of a series at a bookmark, every tile checked. */
function checkedAt(archive: SeriesArchive, bookmark: Bookmark): CheckedPages {
  const r = readerFor(archive, bookmark, 'en')
  const tiles = everyTile(archive, () => r)

  return {
    left: tiles.filter(({ at }) => at >= INLINE).length,
    mistakes: tiles.flatMap((tile) => mistakesOn(tile, archive, r)),
  }
}

describe('the drawings of a place page’s tiles', () => {
  it.each(LOADED_SERIES)(
    'leaves those past the eighth of a list to a call that answers them: $slug',
    ({ archive, bookmarks }) => {
      const checked = bookmarks
        .filter((bookmark, at) => bookmark !== null && at % EVERY === 0)
        .map((bookmark) => checkedAt(archive, bookmark))

      expect(checked.flatMap(({ mistakes }) => mistakes)).toStrictEqual([])
      expect(checked.some(({ left }) => left > 0)).toBe(true)
    },
  )

  // With no bookmark the page stands at the place's first appearance and
  // `loadDrawings` at the demo's end, so nothing may be left for it.
  it.each([
    { slug: 'one-piece', place: 'elbaf-island' },
    { slug: 'hunter-x-hunter', place: 'swardani-city' },
  ])(
    'carries every drawing with no bookmark: $slug, $place among them',
    ({ slug, place }) => {
      const { archive } = loadedSeries(slug)
      const open = everyTile(archive, (id) =>
        pageReader(archive, null, { id, locale: 'en' }),
      )

      expect(
        open.some((tile) => tile.place === place && tile.at >= INLINE),
      ).toBe(true)

      for (const { place: on, record } of open) {
        expect(record.visual, `${record.id} on ${on}`).not.toHaveProperty(
          'deferred',
        )
        expect(record.visual.strokes.length, record.id).toBeGreaterThan(0)
      }
    },
  )

  it('draws Eddard Stark at Winterfell alive with no bookmark, not as the demo ends', () => {
    const { archive } = loadedSeries('game-of-thrones')
    const id = 'winterfell'
    const shown = tilesOn(id, pageReader(archive, null, { id, locale: 'en' }))
    const eddard = shown.find(({ record }) => record.id === 'eddard-stark')
    const atDemoEnd = drawingsFor(
      ['eddard-stark'],
      pageReader(archive, null, { locale: 'en' }),
    )['eddard-stark']

    expect(eddard?.record.visual.strokes).toStrictEqual(
      archive.drawings['eddard-stark'],
    )
    expect(eddard?.record.visual.strokes).not.toStrictEqual(atDemoEnd)
  })
})
