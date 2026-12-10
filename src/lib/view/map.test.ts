import { describe, expect, it } from 'vitest'

import { cropAround, WORLD_BOX } from './map'

const a = { x: 1300, y: 100 }
const b = { x: 1200, y: 400 }
const c = { x: 1100, y: 420 }

describe('the stretch a place’s page frames', () => {
  it('holds every point with sea around it, in the chart’s proportions', () => {
    const crop = cropAround([a, b, c])

    expect(crop.width / crop.height).toBeCloseTo(1.5)

    for (const point of [a, b, c]) {
      expect(point.x).toBeGreaterThan(crop.x)
      expect(point.x).toBeLessThan(crop.x + crop.width)
      expect(point.y).toBeGreaterThan(crop.y)
      expect(point.y).toBeLessThan(crop.y + crop.height)
    }
  })

  it('is never smaller than room for a stop either side', () => {
    expect(cropAround([{ x: 800, y: 400 }])).toStrictEqual({
      x: 620,
      y: 280,
      width: 360,
      height: 240,
    })
  })

  it('stays inside the chart at its edges', () => {
    const corner = cropAround([{ x: 1590, y: 790 }])
    const wide = cropAround([
      { x: 0, y: 0 },
      { x: WORLD_BOX.width, y: WORLD_BOX.height },
    ])

    expect(corner.x + corner.width).toBe(WORLD_BOX.width)
    expect(corner.y + corner.height).toBe(WORLD_BOX.height)
    expect(wide).toStrictEqual({
      x: 0,
      y: 0,
      width: WORLD_BOX.width,
      height: WORLD_BOX.height,
    })
  })
})
