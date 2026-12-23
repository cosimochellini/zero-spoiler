import { describe, expect, it } from 'vitest'

import { bookmarkAt, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('hunter-x-hunter')

type Unit = 'chapter' | 'episode'
type OpenPage = Extract<
  NonNullable<ReturnType<typeof placePage>>,
  { detail: unknown }
>

function detailAt(
  place: string,
  unit: Unit,
  count: number,
): OpenPage['detail'] {
  const page = placePage(
    place,
    readerFor(archive, bookmarkAt(unit, count), 'en'),
  )
  if (page === undefined || !('detail' in page) || !page.detail.slot.open) {
    throw new Error(`Expected open place: ${place}`)
  }
  return page.detail
}

/** The chapters of the visits a place's page sends at a bookmark. */
function visitsAt(place: string, unit: Unit, count: number): number[] {
  return detailAt(place, unit, count).visits.map(
    (visit) => visit.revealedAtChapter,
  )
}

/** The ids of the characters a place's page shows open at a bookmark. */
function metAt(place: string, unit: Unit, count: number): string[] {
  const { slot } = detailAt(place, unit, count)
  const filed = slot.open ? (slot.record.dossier?.filedHere ?? []) : []

  return filed.map((tile) => (tile.open ? tile.record.id : 'covered'))
}

// Every later return, typed here and not read from the data.
const BOTH = [
  { place: 'whale-island', episode: 37, chapter: 64 },
  { place: 'dolle-harbor', episode: 65, chapter: 146 },
  { place: 'kukuroo-mountain', episode: 138, chapter: 321 },
  { place: 'southernpiece-auction-house', episode: 59, chapter: 121 },
  { place: 'southernpiece-auction-house', episode: 60, chapter: 125 },
  { place: 'lingon-airport', episode: 60, chapter: 124 },
]

const MANGA_ALONE = [
  { place: 'whale-island', chapter: 345 },
  { place: 'dolle-harbor', chapter: 185 },
  { place: 'heavens-arena', chapter: 351 },
  { place: 'southernpiece-auction-house', chapter: 187 },
  { place: 'kakin-empire', chapter: 358 },
]

// Read from the dossier: Kakin's page never opens for an anime reader, so the
// page alone cannot tell the medium of its visit.
function sourceOf(place: string, chapter: number): string | undefined {
  const dossier = archive.placeDossierOf(recordIn(archive, place))
  return dossier?.visits?.find((visit) => visit.chapter === chapter)?.source
}

const LAST_EPISODE = 148

describe('the later visits of the Hunter x Hunter places', () => {
  it.each(BOTH)(
    'opens $place’s visit at $episode / $chapter and not before',
    ({ place, episode, chapter }) => {
      expect(visitsAt(place, 'episode', episode - 1)).not.toContain(chapter)
      expect(visitsAt(place, 'episode', episode)).toContain(chapter)
      expect(visitsAt(place, 'chapter', chapter - 1)).not.toContain(chapter)
      expect(visitsAt(place, 'chapter', chapter)).toContain(chapter)
    },
  )

  it.each(MANGA_ALONE)(
    'opens $place’s visit at chapter $chapter for a manga reader alone',
    ({ place, chapter }) => {
      expect(visitsAt(place, 'chapter', chapter - 1)).not.toContain(chapter)
      expect(visitsAt(place, 'chapter', chapter)).toContain(chapter)

      expect(sourceOf(place, chapter)).toBe('chapter')
    },
  )
})

describe('an anime reader at the last episode', () => {
  it.each(MANGA_ALONE.filter(({ place }) => place !== 'kakin-empire'))(
    'gets no visit of chapter $chapter on $place',
    ({ place, chapter }) => {
      expect(visitsAt(place, 'episode', LAST_EPISODE)).not.toContain(chapter)
    },
  )
})

describe('the characters met at the Hunter x Hunter places', () => {
  it.each([
    // First seen in the tunnel, named at the final exam.
    { place: 'zaban-city', id: 'gittarackur', unit: 'chapter', at: 33 },
    { place: 'zaban-city', id: 'gittarackur', unit: 'episode', at: 19 },
    // Seen at the arena, named in Yorknew.
    { place: 'heavens-arena', id: 'machi', unit: 'chapter', at: 71 },
    { place: 'heavens-arena', id: 'machi', unit: 'episode', at: 41 },
    { place: 'yorknew-city', id: 'chrollo', unit: 'chapter', at: 71 },
    { place: 'yorknew-city', id: 'chrollo', unit: 'episode', at: 54 },
    { place: 'antokiba', id: 'genthru', unit: 'chapter', at: 144 },
    { place: 'chimera-ant-nest', id: 'colt', unit: 'chapter', at: 214 },
    { place: 'chimera-ant-nest', id: 'colt', unit: 'episode', at: 92 },
    { place: 'kakin-empire', id: 'gantai', unit: 'chapter', at: 383 },
    { place: 'black-whale', id: 'morena', unit: 'chapter', at: 378 },
  ] as const)('opens $id on $place at $unit $at', ({ place, id, unit, at }) => {
    expect(metAt(place, unit, at - 1)).not.toContain(id)
    expect(metAt(place, unit, at)).toContain(id)
  })

  it('does not file Illumi where only his disguise is seen', () => {
    expect(metAt('zaban-city', 'chapter', 400)).not.toContain('illumi')
  })
})
