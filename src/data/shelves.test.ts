import { describe, expect, it } from 'vitest'

import { toldIn } from './reveal'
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

  it('is untold by the source that has told none of its records', () => {
    // The unshown records' episode only orders them, so it opens nothing.
    const unshown = ENTRIES.map((entry) => ({
      ...entry,
      revealedAtFilm: 2,
      untold: 'episode' as const,
    }))
    const [heading = character('none', 0, 0)] = headingsOf([
      { ...sagaOf(), entries: unshown },
    ])

    expect(heading).toMatchObject({ revealedAtFilm: 2, untold: 'episode' })
    expect(toldIn(heading, 'episode')).toBe(false)
    expect(toldIn(heading, 'chapter')).toBe(true)
    expect(toldIn(heading, 'film')).toBe(true)
  })

  it('is told by both when one record is', () => {
    const [first, ...rest] = ENTRIES.map((entry) => ({
      ...entry,
      untold: 'episode' as const,
    }))
    const shown = character('shown', 50, 260)
    const entries = first === undefined ? [] : [first, ...rest, shown]
    const [heading] = headingsOf([{ ...sagaOf(), entries }])

    expect(heading).toMatchObject({ revealedAtEpisode: 50 })
    expect(heading).not.toHaveProperty('untold')
  })
})
