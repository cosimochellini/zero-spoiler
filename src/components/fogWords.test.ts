import { describe, expect, it } from 'vitest'

import {
  GAME_OF_THRONES_SERIES,
  ONE_PIECE_BOOKMARK,
  ONE_PIECE_SERIES,
} from '~/lib/progress/series'
import { translatorOf } from '~/server/copy.server'

import { fogRun } from './fogWords'

const en = translatorOf(ONE_PIECE_SERIES, 'en')
const it_ = translatorOf(ONE_PIECE_SERIES, 'it')

describe('fogRun', () => {
  it('counts the run and names its next three distinct thresholds, nearest first', () => {
    expect(
      fogRun(en, {
        count: 108,
        mode: 'episode',
        series: ONE_PIECE_BOOKMARK,
        thresholds: [18, 9, 5, 9, 45, 5],
      }),
    ).toBe('108 more entries later in the story · next at episodes 5, 9, 18')
  })

  it('names no film for an entry no film tells', () => {
    const run = { count: 2, mode: 'film', series: null } as const

    expect(fogRun(en, { ...run, thresholds: [Infinity, 2] })).toBe(
      '2 more entries later in the story · next at film 2',
    )
    expect(fogRun(en, { ...run, thresholds: [Infinity] })).toBe(
      '2 more entries later in the story',
    )
  })

  it('says one entry and one threshold in the singular', () => {
    expect(
      fogRun(en, {
        count: 1,
        mode: 'chapter',
        series: ONE_PIECE_BOOKMARK,
        thresholds: [218],
      }),
    ).toBe('1 more entry later in the story · next at chapter 218')
    expect(
      fogRun(en, {
        count: 3,
        mode: 'episode',
        series: ONE_PIECE_BOOKMARK,
        thresholds: [151, 151, 151],
      }),
    ).toBe('3 more entries later in the story · next at episode 151')
  })

  it('says a season reader’s thresholds as codes', () => {
    // Episodes 129 and 130 are S04E37 and S04E38, as covered rows say them.
    expect(
      fogRun(en, {
        count: 2,
        mode: 'season',
        series: ONE_PIECE_BOOKMARK,
        thresholds: [129, 130],
      }),
    ).toBe('2 more entries later in the story · next at S04E37, S04E38')
  })

  it('says a chapter of a series with books as its book and chapter', () => {
    // Chapter 74 is the first of book 2.
    expect(
      fogRun(en, {
        count: 2,
        mode: 'chapter',
        series: GAME_OF_THRONES_SERIES,
        thresholds: [5, 74],
      }),
    ).toBe(
      '2 more entries later in the story · next at book 1, chapter 5; book 2, chapter 1',
    )
  })

  it('says the count alone with no threshold to name', () => {
    expect(
      fogRun(en, { count: 2, mode: 'episode', series: null, thresholds: [] }),
    ).toBe('2 more entries later in the story')
  })

  it('speaks Italian', () => {
    expect(
      fogRun(it_, {
        count: 108,
        mode: 'episode',
        series: ONE_PIECE_BOOKMARK,
        thresholds: [5, 9, 18],
      }),
    ).toBe(
      'Altre 108 voci più avanti nella storia · le prossime agli episodi 5, 9, 18',
    )
    expect(
      fogRun(it_, { count: 1, mode: 'episode', series: null, thresholds: [5] }),
    ).toBe('Un’altra voce più avanti nella storia · la prossima all’episodio 5')
    expect(
      fogRun(it_, {
        count: 1,
        mode: 'chapter',
        series: GAME_OF_THRONES_SERIES,
        thresholds: [74],
      }),
    ).toBe(
      'Un’altra voce più avanti nella storia · la prossima al libro 2, capitolo 1',
    )
  })
})
