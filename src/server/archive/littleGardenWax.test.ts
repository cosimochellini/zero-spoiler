import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

/**
 * The status steps Mr. 3's wax trap adds (#2144), as value, episode, chapter
 * and the media that tell it. No episode 76 summary shows Brogy free, so the
 * anime frees him at 77, where he mourns Dorry.
 */
const CAUGHT = [
  {
    owner: 'brogy',
    caught: ['captured', 73, 120, 'both'],
    freed: ['alive', 77, 126, 'both'],
  },
  {
    owner: 'nefertari-vivi',
    caught: ['captured', 73, 120, 'both'],
    freed: ['alive', 76, 126, 'both'],
  },
  {
    owner: 'roronoa-zoro',
    caught: ['captured', 74, 121, 'both'],
    freed: ['alive', 76, 126, 'both'],
  },
  {
    owner: 'nami',
    caught: ['captured', 74, 121, 'both'],
    freed: ['alive', 76, 126, 'both'],
  },
]

describe('the Little Garden wax trap', () => {
  it.each(CAUGHT)(
    'holds $owner from $caught.1/$caught.2 to $freed.1/$freed.2',
    ({ caught, freed, owner }) => {
      const steps = archive
        .datedOf(recordIn(archive, owner), 'status')
        .map(({ gate, value }) => [
          value,
          gate.revealedAtEpisode,
          gate.revealedAtChapter,
          gate.source ?? 'both',
        ])
      const at = steps.findIndex(([value]) => value === 'captured')

      expect(steps.slice(at, at + 2)).toStrictEqual([caught, freed])
    },
  )
})

describe('the Little Garden wax trap’s stories', () => {
  // Brogy's is the manga's alone: no episode 76 summary shows him free.
  it.each([
    {
      owner: 'nefertari-vivi',
      en: 'Caught by Mr. 5',
      gate: { revealedAtEpisode: 73, revealedAtChapter: 120 },
    },
    {
      owner: 'nami',
      en: 'On the candle stand',
      gate: { revealedAtEpisode: 74, revealedAtChapter: 121 },
    },
    {
      owner: 'brogy',
      en: 'Free of the wax',
      gate: {
        revealedAtEpisode: 76,
        revealedAtChapter: 126,
        source: 'chapter',
      },
    },
  ])('opens $owner’s “$en”', ({ en, gate, owner }) => {
    const story = archive
      .datedOf(recordIn(archive, owner), 'chronicle')
      .find(({ value }) => value.title.en === en)

    expect(story?.gate).toStrictEqual(gate)
  })
})
