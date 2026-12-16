import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

/** The status steps Mr. 3's wax trap adds (#2144): value, episode, chapter. */
const CAUGHT = [
  { owner: 'brogy', caught: ['captured', 73, 120] },
  { owner: 'nefertari-vivi', caught: ['captured', 73, 120] },
  { owner: 'roronoa-zoro', caught: ['captured', 74, 121] },
  { owner: 'nami', caught: ['captured', 74, 121] },
]

describe('the Little Garden wax trap', () => {
  it.each(CAUGHT)(
    'holds $owner from $caught.1/$caught.2 and frees them at 76/126',
    ({ caught, owner }) => {
      const steps = archive
        .datedOf(recordIn(archive, owner), 'status')
        .map(({ gate, value }) => [
          value,
          gate.revealedAtEpisode,
          gate.revealedAtChapter,
        ])
      const at = steps.findIndex(([value]) => value === 'captured')

      expect(steps.slice(at, at + 2)).toStrictEqual([
        caught,
        ['alive', 76, 126],
      ])
    },
  )
})
