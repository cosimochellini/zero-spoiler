import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Dated facts of the Punk Hazard and Dressrosa records whose pair was wrong
// (#2242), each pinned to the episode and chapter that tell it.
const FACTS = [
  {
    owner: 'bellamy',
    field: 'affiliation',
    shows: 'Colosseum gladiator under Doflamingo’s flag',
    episode: 633,
    chapter: 704,
  },
] as const

describe('the Punk Hazard and Dressrosa facts', () => {
  it.each(FACTS)(
    'opens $owner’s $field “$shows” at $episode/$chapter',
    ({ owner, field, shows, episode, chapter }) => {
      const pairs = archive
        .datedOf(recordIn(archive, owner), field)
        .filter(({ value }) => JSON.stringify(value).includes(`"${shows}"`))
        .map(({ gate }) => [gate.revealedAtEpisode, gate.revealedAtChapter])

      expect(pairs).toStrictEqual([[episode, chapter]])
    },
  )
})
