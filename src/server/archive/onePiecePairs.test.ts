import { describe, expect, it } from 'vitest'

import { stageMissedAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

describe('the drawing of Kalifa with her bubbles', () => {
  // Chapter 407 first shows them and chapter 408 names the soap, both in
  // episode 293 (#2306).
  it('waits for 293/408', () => {
    expect(
      stageMissedAt(archive, 'kalifa', { episode: 293, chapter: 408 }),
    ).toStrictEqual([])
  })
})
