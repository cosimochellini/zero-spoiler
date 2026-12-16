import { describe, expect, it } from 'vitest'

import { parseCharacterParams } from './characterParams'

describe('parseCharacterParams', () => {
  it('keeps a query as typed', () => {
    expect(parseCharacterParams({ q: ' nami ' })).toStrictEqual({ q: ' nami ' })
  })

  it('leaves out a blank query, one that is not text, and the bookmark', () => {
    expect(parseCharacterParams({})).toStrictEqual({})
    expect(parseCharacterParams({ q: '  ' })).toStrictEqual({})
    expect(
      parseCharacterParams({ q: 123, ep: 650, s: 2, ch: 1044 }),
    ).toStrictEqual({})
  })
})
