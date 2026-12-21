import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

/** Each status step as value, episode, chapter and the media that tell it. */
function statusOf(owner: string): (number | string)[][] {
  return archive
    .datedOf(recordIn(archive, owner), 'status')
    .map(({ gate, value }) => [
      value,
      gate.revealedAtEpisode,
      gate.revealedAtChapter,
      gate.source ?? 'both',
    ])
}

/**
 * Crocodile's seastone cage in Rain Dinners (#2160): all five fall in at
 * chapter 169, page 7, which episode 106 adapts, and Mr. 3's wax key opens it
 * at chapter 176, in episode 109.
 */
const CAGED = ['monkey-d-luffy', 'roronoa-zoro', 'nami', 'usopp', 'smoker']
const CAUGHT = ['captured', 106, 169, 'both']
const FREED = ['alive', 109, 176, 'both']

describe('the Rain Dinners cage', () => {
  it.each(CAGED)('holds %s from 106/169 to 109/176', (owner) => {
    const steps = statusOf(owner).filter(
      ([, episode]) => Number(episode) >= 100 && Number(episode) <= 115,
    )

    expect(steps).toStrictEqual([CAUGHT, FREED])
  })
})

describe('Luffy in the Udon mine', () => {
  // Kaido has him locked up in a cell in chapter 924, episode 916. He hauls
  // stone at hard labour in chapter 926, whose pages 2-8 are in episode 918.
  // The prisoners take the mine in chapter 949, episode 949 (#2235).
  it('is captured, then imprisoned, until the mine falls', () => {
    const steps = statusOf('monkey-d-luffy').filter(
      ([, episode]) => Number(episode) > 109 && Number(episode) < 1070,
    )

    expect(steps).toStrictEqual([
      ['captured', 916, 924, 'both'],
      ['imprisoned', 918, 926, 'both'],
      ['alive', 949, 949, 'both'],
    ])
  })
})

describe('Zoro at Shells Town', () => {
  // Tied to the post on Helmeppo's month-long terms from his gate, and off it
  // where Luffy brings back his swords: chapter 6, episode 3.
  it('opens imprisoned and is freed at 3/6', () => {
    expect(statusOf('roronoa-zoro').slice(0, 2)).toStrictEqual([
      ['imprisoned', 2, 4, 'both'],
      ['alive', 3, 6, 'both'],
    ])
  })
})

describe('the stories that tell a capture', () => {
  it.each([
    { owner: 'monkey-d-luffy', en: 'The VIP room is a trap', at: [106, 169] },
    { owner: 'monkey-d-luffy', en: 'The first punch at Kaido', at: [916, 924] },
    {
      owner: 'monkey-d-luffy',
      en: 'A dumpling for five blocks',
      at: [918, 926],
    },
    { owner: 'monkey-d-luffy', en: 'Udon falls', at: [949, 949] },
    { owner: 'roronoa-zoro', en: 'Locked in with a Marine', at: [106, 169] },
    { owner: 'nami', en: 'The guest Crocodile is waiting for', at: [106, 169] },
    { owner: 'usopp', en: 'Water, then a cage', at: [106, 169] },
    { owner: 'smoker', en: 'In the cage with the pirates', at: [106, 169] },
    { owner: 'smoker', en: 'Saved by a pirate', at: [109, 176] },
  ])('opens $owner’s “$en” at $at.0/$at.1', ({ at, en, owner }) => {
    const story = archive
      .datedOf(recordIn(archive, owner), 'chronicle')
      .find(({ value }) => value.title.en === en)

    expect(story?.gate).toStrictEqual({
      revealedAtEpisode: at[0],
      revealedAtChapter: at[1],
    })
  })
})
