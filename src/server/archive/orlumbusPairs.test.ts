import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// His record opens at 636/712, before either medium tells of his fleet, his
// rank or his home.
const FACTS = [
  { field: 'role', shows: 'Colosseum fighter', episode: 636, chapter: 712 },
  {
    field: 'role',
    shows: 'Yonta Maria Grand Fleet admiral',
    episode: 665,
    chapter: 733,
  },
  {
    field: 'affiliation',
    shows: 'Colosseum fighter',
    episode: 636,
    chapter: 712,
  },
  {
    field: 'affiliation',
    shows: 'Yonta Maria Grand Fleet, admiral',
    episode: 665,
    chapter: 733,
  },
  { field: 'origin', shows: 'Standing Kingdom', episode: 885, chapter: 904 },
  {
    field: 'affiliation',
    shows: 'Yonta Maria Grand Fleet, admiral; Straw Hat Grand Fleet',
    episode: 745,
    chapter: 800,
  },
] as const

describe('the facts of Orlumbus', () => {
  it.each(['role', 'affiliation', 'origin'] as const)(
    'lists every step of his %s here',
    (field) => {
      expect(
        archive.datedOf(recordIn(archive, 'orlumbus'), field),
      ).toHaveLength(FACTS.filter((fact) => fact.field === field).length)
    },
  )

  it.each(FACTS)(
    'opens his $field “$shows” at $episode/$chapter',
    ({ field, shows, episode, chapter }) => {
      const first = archive
        .datedOf(recordIn(archive, 'orlumbus'), field)
        .find(({ value }) => JSON.stringify(value).includes(`"${shows}"`))

      expect(first?.gate).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )
})
