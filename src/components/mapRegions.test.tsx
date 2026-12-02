import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { Orientation } from '~/components/chartGeometry'
import { drawnRegionsOf, type MapWorld } from '~/components/mapWorld'
import { SeaWorld } from '~/components/SeaChartDrawing'
import { modelOf } from '~/components/seaChartModel'
import type { MapRegionView } from '~/lib/view/map'
import { at, stop } from '~/test/fixtures'

/** A routeless world, 400×200, whose regions the server sends. */
const WORLD: MapWorld = {
  box: { width: 400, height: 200 },
  fogEnd: { x: 390, y: 100 },
  openingOf: () => ({ x: 0, y: 0, width: 400, height: 200 }),
  sagaSpotOf: (points) => points[0] ?? { x: 0, y: 0 },
  sagaTints: ['azure'],
}

const SENT: MapRegionView[] = [
  {
    id: 'north',
    kind: 'land',
    shapes: [
      {
        points: [
          { x: 0, y: 0 },
          { x: 100, y: 0 },
          { x: 100, y: 50 },
        ],
      },
    ],
    label: { at: { x: 50, y: 20 } },
    name: 'The North',
  },
  { id: 'sea', kind: 'sea', shapes: [{ d: 'M200 100L300 100L300 150Z' }] },
]

/** The region paths a world draws in this orientation. */
function regionPaths(orientation: Orientation): Element[] {
  const { container } = render(
    <svg>
      <SeaWorld
        id="w"
        orientation={orientation}
        regions={SENT}
        world={WORLD}
      />
    </svg>,
  )

  return [...container.querySelectorAll(':scope g > path')]
}

describe('a world whose regions the server sends', () => {
  it('draws the regions the page sent, and those alone', () => {
    expect(drawnRegionsOf(WORLD, ['north', 'south'], { sent: SENT })).toBe(SENT)
    expect(drawnRegionsOf(WORLD, ['north'], {})).toStrictEqual([])
  })

  it('draws a polygon and a path, each turned with the map upright', () => {
    const [polygon, path] = regionPaths('across')

    expect(polygon?.getAttribute('d')).toBe('M0 0L100 0L100 50Z')
    expect(path?.getAttribute('d')).toBe('M200 100L300 100L300 150Z')
    expect(path?.getAttribute('transform')).toBeNull()

    const [upright, turned] = regionPaths('down')

    expect(upright?.getAttribute('d')).toBe('M0 600L0 450L50 450Z')
    expect(turned?.getAttribute('transform')).toBe('matrix(0 -1.5 1 0 0 600)')
  })

  it('draws no leg and no fog tail without a route', () => {
    const model = modelOf(
      {
        bookmark: { mode: 'episode', episode: 9 },
        covered: [],
        open: [stop({ id: 'winterfell', ...at(1), chart: { x: 60, y: 30 } })],
        regions: SENT,
        sagas: [],
        ships: [],
      },
      { fog: String, stage: String, title: 'title' },
      WORLD,
    )

    expect(model.regions).toBe(SENT)
    expect(model.legs).toStrictEqual([])
    expect(model.tail).toStrictEqual([])
  })
})
