import { describe, expect, it } from 'vitest'

import { headingsOf } from './shelves'
import type { Entity, Saga } from './types'

/** A character first met at this episode and chapter. */
function character(
  id: string,
  revealedAtEpisode: number,
  revealedAtChapter: number,
): Entity {
  return {
    id,
    kind: 'character',
    name: { en: id, it: id },
    summary: { en: id, it: id },
    visual: { art: id, tint: 'orange' },
    revealedAtEpisode,
    revealedAtChapter,
  }
}

const ENTRIES = [character('first', 42, 230), character('later', 45, 226)]

/** An arc-less saga filing `ENTRIES`, headed by `stretch`. */
function sagaOf(headingEpisode?: number): Saga {
  return {
    dossiers: {},
    entries: ENTRIES,
    heading: {
      id: 'stretch',
      summary: { en: 'Stretch', it: 'Tratto' },
      visual: { art: 'stretch', tint: 'teal' },
    },
    ...(headingEpisode !== undefined && { headingEpisode }),
    name: { en: 'Stretch', it: 'Tratto' },
  }
}

describe('an arc-less saga’s heading', () => {
  it('opens at its earliest record in each unit when it names no episode', () => {
    const [heading] = headingsOf([sagaOf()])

    expect(heading).toMatchObject({
      id: 'stretch',
      kind: 'arc',
      revealedAtEpisode: 42,
      revealedAtChapter: 226,
    })
  })

  it('opens at the episode it names, its chapter still its earliest record’s', () => {
    // A season that starts the episode before its first record (#2065).
    const [heading] = headingsOf([sagaOf(41)])

    expect(heading).toMatchObject({
      revealedAtEpisode: 41,
      revealedAtChapter: 226,
    })
  })
})
