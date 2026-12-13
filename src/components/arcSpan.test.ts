import { describe, expect, it } from 'vitest'

import { ONE_PIECE_BOOKMARK, ONE_PIECE_SERIES } from '~/lib/progress/series'
import { translatorOf } from '~/server/copy.server'

import { spanWords } from './arcSpan'

const en = translatorOf(ONE_PIECE_SERIES, 'en')
const it_ = translatorOf(ONE_PIECE_SERIES, 'it')
const series = ONE_PIECE_BOOKMARK

describe('spanWords', () => {
  it('prints a closed span as a range in the reader’s unit', () => {
    const enies = { first: 264, last: 312 }

    expect(spanWords(en, enies, { mode: 'episode', series })).toStrictEqual({
      label: 'Episodes',
      value: '264–312',
    })
    expect(spanWords(it_, enies, { mode: 'chapter', series })).toStrictEqual({
      label: 'Capitoli',
      value: '264–312',
    })
  })

  it('prints a season reader’s span in season codes', () => {
    // Episode 264 is the 1st of season 9 (Enies Lobby, 264–336).
    expect(
      spanWords(en, { first: 264, last: 312 }, { mode: 'season', series }),
    ).toStrictEqual({ label: 'Episodes', value: 'S09E01–S09E49' })
  })

  it('prints the last arc a unit tells as open-ended', () => {
    expect(
      spanWords(en, { first: 1156 }, { mode: 'chapter', series }),
    ).toStrictEqual({ label: 'From chapter', value: '1156' })
  })
})
