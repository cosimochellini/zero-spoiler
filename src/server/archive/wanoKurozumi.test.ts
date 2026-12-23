import { describe, expect, it } from 'vitest'

import { opened, recordIn, sidesOf, stageMissedAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

/**
 * Orochi's two backers are seen at episode 965 and chapter 965, unnamed; both
 * media name them, and show both powers, at episode 970 and chapter 969
 * (p. 2-4). #2234.
 */
const NAMED = { chapter: 969, episode: 970 }

/** Kaido says he killed Higurashi: ch 972 p. 16, ep 974. */
const KILLED = { chapter: 972, episode: 974 }

const HIGURASHI = 'kurozumi-higurashi'

/** Each dated fact the two open with, in English where it is text. */
const FACTS = [
  {
    id: HIGURASHI,
    status: 'alive',
    affiliation: 'Kurozumi family, elder',
    fruit: 'clone-clone-fruit',
  },
  {
    id: 'kurozumi-semimaru',
    status: 'alive',
    affiliation: 'Kurozumi family',
    fruit: 'barrier-barrier-fruit',
  },
]

const FACTS_BY_SIDE = FACTS.flatMap((facts) =>
  sidesOf(NAMED, archive.series).map((side) => ({ ...facts, ...side })),
)

describe('Orochi’s two backers', () => {
  it.each(FACTS_BY_SIDE)(
    'opens $id with every first fact at $unit $gate, not before',
    ({ affiliation, before, fruit, id, reached, status }) => {
      const owner = recordIn(archive, id)
      const early = readerFor(archive, before, 'en')
      const reader = readerFor(archive, reached, 'en')

      expect(opened(id, early)).toBe(false)
      expect(opened(id, reader)).toBe(true)
      expect(archive.latestOf(reader, owner, 'status')).toBe(status)
      expect(archive.latestOf(reader, owner, 'affiliation')?.en).toBe(
        affiliation,
      )
      expect(archive.latestOf(reader, owner, 'origin')?.en).toBe('Wano Country')
      expect(archive.latestOf(reader, owner, 'devilFruit')).toStrictEqual([
        fruit,
      ])
    },
  )

  it.each(sidesOf(KILLED, archive.series))(
    'tells Higurashi’s death from $unit $gate, not before',
    ({ before, reached }) => {
      const owner = recordIn(archive, HIGURASHI)
      const statusAt = (at: typeof before): unknown =>
        archive.latestOf(readerFor(archive, at, 'en'), owner, 'status')

      expect(statusAt(before)).toBe('alive')
      expect(statusAt(reached)).toBe('deceased')
    },
  )

  it('puts her candles out where her death is told', () => {
    expect(stageMissedAt(archive, HIGURASHI, KILLED)).toStrictEqual([])
  })
})
