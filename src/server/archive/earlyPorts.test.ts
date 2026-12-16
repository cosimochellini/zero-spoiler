import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/one-piece/art'
import { gateCases, opened, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

/**
 * The ports of the four early arcs that had none (#2085), each at the
 * episode and chapter that first name it.
 */
const PLACES = [
  { id: 'cocoyasi-village', episode: 32, chapter: 71 },
  { id: 'loguetown', episode: 45, chapter: 96 },
  { id: 'twin-cape', episode: 62, chapter: 105 },
  { id: 'long-ring-long-land', episode: 207, chapter: 305 },
]

/** The origins that now link one of them, each at its own pin. */
const ORIGINS = [
  { owner: 'nami', place: 'cocoyasi-village', episode: 32, chapter: 77 },
  { owner: 'nojiko', place: 'cocoyasi-village', episode: 32, chapter: 77 },
  { owner: 'genzo', place: 'cocoyasi-village', episode: 32, chapter: 77 },
  { owner: 'bell-mere', place: 'cocoyasi-village', episode: 34, chapter: 78 },
  { owner: 'gold-roger', place: 'loguetown', episode: 49, chapter: 99 },
  { owner: 'tonjit', place: 'long-ring-long-land', episode: 208, chapter: 315 },
]

const GATES = gateCases(PLACES, archive.series)

describe('the ports of the early arcs', () => {
  it.each(PLACES)(
    'files $id at episode $episode and chapter $chapter',
    ({ chapter, episode, id }) => {
      expect(recordIn(archive, id)).toMatchObject({
        kind: 'place',
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )

  it.each(GATES)(
    'opens $id at its gate by $unit in $locale',
    ({ id, locale, reached }) => {
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one $unit before it in $locale',
    ({ before, id, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
    },
  )

  it.each(ORIGINS)(
    'links $owner’s origin to $place at $episode and $chapter',
    ({ chapter, episode, owner, place }) => {
      const origin = archive.dossierOf(recordIn(archive, owner))?.origin ?? []

      expect(origin.filter((entry) => entry.place === place)).toStrictEqual([
        expect.objectContaining({ chapter, episode, place }),
      ])
    },
  )

  it('breaks Loguetown’s scaffold at 52 and stands it again at 777', () => {
    expect(
      (REDRAWINGS['loguetown'] ?? []).map(({ chapter, episode }) => [
        episode,
        chapter,
      ]),
    ).toStrictEqual([
      [52, 99],
      [777, 823],
    ])
  })

  it('draws the broken scaffold at 52 and the first drawing again at 777', () => {
    const [broken, rebuilt] = REDRAWINGS['loguetown'] ?? []

    expect(broken?.value).not.toBe(DRAWINGS.loguetown)
    expect(broken?.value).not.toBe(DRAWINGS['loguetown-arc'])
    expect(JSON.stringify(broken?.value)).toContain('M92 2 L78 36')
    expect(rebuilt?.value).toBe(DRAWINGS.loguetown)
  })

  it('links Aladine back to Praline from her own gate', () => {
    const timeline =
      archive.dossierOf(recordIn(archive, 'aladine'))?.relationships ?? []
    const names = (entry: (typeof timeline)[number]): string[] =>
      entry.value.map(({ character }) => character)
    const first = timeline.find((entry) => names(entry).includes('praline'))

    expect(first).toMatchObject({ episode: 790, chapter: 830 })
  })
})
