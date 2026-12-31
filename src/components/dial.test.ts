import { describe, expect, it } from 'vitest'

import {
  GAME_OF_THRONES_SERIES,
  HUNTER_X_HUNTER_SERIES,
  ONE_PIECE_BOOKMARK,
} from '~/lib/progress/series'

import {
  dialBookmark,
  dialLast,
  dialSees,
  dialStart,
  latestStep,
  switchUnit,
} from './dial'

// Episodes 1–4 reach chapters 2, 5, 7 and 7.
const CHAPTER_AT = [2, 5, 7, 7]

describe('the onboarding dial', () => {
  it("stops at the end of the series' own demo span", () => {
    expect(dialLast('episode', ONE_PIECE_BOOKMARK)).toBe(336)
    expect(dialLast('chapter', ONE_PIECE_BOOKMARK)).toBe(441)
    expect(dialLast('episode', HUNTER_X_HUNTER_SERIES)).toBe(26)
    expect(dialLast('chapter', HUNTER_X_HUNTER_SERIES)).toBe(43)
  })

  it('starts at the trial point, or at the first episode', () => {
    expect(dialStart(null)).toStrictEqual({ mode: 'episode', value: 1 })
    expect(dialStart({ mode: 'chapter', chapter: 40 })).toStrictEqual({
      mode: 'chapter',
      value: 40,
    })
    expect(dialBookmark({ mode: 'episode', value: 12 })).toStrictEqual({
      mode: 'episode',
      episode: 12,
    })
  })

  it('restarts the GoT dial when switching between reordered storylines', () => {
    const chapters = [38, 42]
    expect(
      switchUnit({ mode: 'episode', value: 1 }, 'chapter', {
        chapterAt: chapters,
        series: GAME_OF_THRONES_SERIES,
      }),
    ).toStrictEqual({ mode: 'chapter', value: 1 })
    expect(
      switchUnit({ mode: 'chapter', value: 42 }, 'episode', {
        chapterAt: chapters,
        series: GAME_OF_THRONES_SERIES,
      }),
    ).toStrictEqual({ mode: 'episode', value: 1 })
  })

  it('switches units without moving the story forward', () => {
    expect(
      switchUnit({ mode: 'episode', value: 3 }, 'chapter', {
        chapterAt: CHAPTER_AT,
        series: ONE_PIECE_BOOKMARK,
      }),
    ).toStrictEqual({ mode: 'chapter', value: 7 })
    expect(
      switchUnit({ mode: 'chapter', value: 6 }, 'episode', {
        chapterAt: CHAPTER_AT,
        series: ONE_PIECE_BOOKMARK,
      }),
    ).toStrictEqual({ mode: 'episode', value: 2 })
    expect(
      switchUnit({ mode: 'chapter', value: 1 }, 'episode', {
        chapterAt: CHAPTER_AT,
        series: ONE_PIECE_BOOKMARK,
      }),
    ).toStrictEqual({ mode: 'episode', value: 1 })
    // Episodes 3 and 4 both reach chapter 7: a round trip from 3 stays at 3.
    expect(
      switchUnit({ mode: 'chapter', value: 7 }, 'episode', {
        chapterAt: CHAPTER_AT,
        series: ONE_PIECE_BOOKMARK,
      }),
    ).toStrictEqual({ mode: 'episode', value: 3 })
  })

  it('reads the latest step it has reached, in its own unit', () => {
    const crew = { revealedAtEpisode: 3, revealedAtChapter: 6, value: 'crew' }
    const steps = [
      { revealedAtEpisode: 2, revealedAtChapter: 3, value: 'hunter' },
      crew,
    ]

    expect(latestStep(steps, { mode: 'episode', value: 1 })).toBeUndefined()
    expect(latestStep(steps, { mode: 'episode', value: 2 })).toBe('hunter')
    expect(latestStep(steps, { mode: 'chapter', value: 5 })).toBe('hunter')
    expect(latestStep(steps, { mode: 'chapter', value: 6 })).toBe('crew')
    expect(dialSees({ mode: 'episode', value: 3 }, crew)).toBe(true)
  })
})
