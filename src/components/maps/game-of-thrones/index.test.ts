import { describe, expect, it } from 'vitest'

import { stop } from '~/test/fixtures'

import { THRONES_MAP as MAP } from '.'

describe('Game of Thrones’ world', () => {
  it('holds its box alone: no region, no decor, no route', () => {
    expect(MAP.box).toStrictEqual({ width: 1600, height: 800 })
    expect(MAP).not.toHaveProperty('regions')
    expect(MAP).not.toHaveProperty('decor')
    expect(MAP).not.toHaveProperty('route')
  })

  it('opens on the whole box before any place is reached', () => {
    expect(MAP.openingOf([], null, [])).toStrictEqual({
      x: 0,
      y: 0,
      width: 1600,
      height: 800,
    })
  })

  it('opens on the reader’s season, round its places’ middle', () => {
    const first = stop({ chart: { x: 700, y: 300 }, saga: 1 })
    const second = stop({ chart: { x: 900, y: 460 }, saga: 1 })
    const later = stop({ chart: { x: 1500, y: 600 }, saga: 2 })
    const view = MAP.openingOf([first, second, later], second, [])

    expect(view.x + view.width / 2).toBe(800)
    expect(view.width).toBeLessThan(1600)
    expect(view.x + view.width).toBeLessThan(1500)
  })

  it('names a season over the middle of its places', () => {
    expect(
      MAP.sagaSpotOf(
        [
          { x: 100, y: 300 },
          { x: 300, y: 200 },
        ],
        1,
      ),
    ).toStrictEqual({ x: 200, y: 166 })
  })
})
