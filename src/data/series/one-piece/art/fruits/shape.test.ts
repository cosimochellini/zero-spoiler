import { describe, expect, it } from 'vitest'

import { type BodyFamily, sideOf, widthAt } from './shape'

/** The width at `y` read off a side made fresh, the way `widthAt` reads it. */
function freshWidth(family: BodyFamily, y: number): number {
  const side = sideOf(family)
  let width = 0

  for (const [index, [x1, y1]] of side.entries()) {
    const [x0, y0] = side[index - 1] ?? [x1, y1]

    if (y0 !== y1 && (y0 - y) * (y1 - y) <= 0) {
      width = Math.max(width, x0 + ((x1 - x0) * (y - y0)) / (y1 - y0))
    }
  }

  return width
}

/**
 * Each family's width halfway down, written out so that a side cached under
 * the wrong family fails: no two families share it.
 */
const HALFWAY: Record<BodyFamily, number> = {
  gourd: 0.659935,
  heart: 0.608394,
  oblong: 0.774117,
  pear: 0.600489,
  round: 0.888132,
}

describe('the width of a fruit body', () => {
  const families: BodyFamily[] = ['gourd', 'heart', 'oblong', 'pear', 'round']

  it.each(families)('matches a fresh side of %s at every height', (family) => {
    for (const y of [-1, -0.5, 0, 0.5, 0.99]) {
      expect(widthAt(family, y)).toBe(freshWidth(family, y))
    }
  })

  it.each(families)('is 0 above and below %s', (family) => {
    expect(widthAt(family, -1.01)).toBe(0)
    expect(widthAt(family, 1.01)).toBe(0)
  })

  it.each(families)('is pinned halfway down %s', (family) => {
    expect(widthAt(family, 0.5)).toBeCloseTo(HALFWAY[family], 6)
  })
})
