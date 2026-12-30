import { describe, expect, it } from 'vitest'

import { openingOf } from '~/components/maps/one-piece/layout'
import { tailLine } from '~/components/maps/one-piece/route'
import { at, stop } from '~/test/fixtures'

import { DEFAULT_BOX, type Point, type Rect } from './chartGeometry'
import { spacedAlong } from './chartRoute'
import { viewsOf } from './chartView'
import { pointOf } from './seaChartNames'

const eastBlue = [
  stop({ id: 'foosha', ...at(1), chart: { x: 900, y: 95 } }),
  stop({ id: 'shells-town', ...at(2), chart: { x: 930, y: 185 } }),
  stop({ id: 'syrup-village', ...at(9), chart: { x: 1210, y: 70 } }),
  stop({ id: 'baratie', ...at(20), chart: { x: 1360, y: 175 } }),
]

/** Whether a point lies inside a window. */
function inside(view: Rect, point: Point): boolean {
  return (
    point.x >= view.x
    && point.x <= view.x + view.width
    && point.y >= view.y
    && point.y <= view.y + view.height
  )
}

describe('the window the chart opens on', () => {
  it('frames a Blue on its stops and the first dots under fog (#1380)', () => {
    const points = eastBlue.map((port) => pointOf(port))
    const here = eastBlue.at(-1) ?? null
    const tail = spacedAlong(tailLine(points.at(-1) ?? points[0]!), 10)
    const view = openingOf(eastBlue, here, tail)

    expect(
      [...points, ...tail.slice(0, 3)].every((point) => inside(view, point)),
    ).toBe(true)
    // Narrower than the window round the reader's own stop, the old opening.
    expect(view.width).toBeLessThan(
      viewsOf(DEFAULT_BOX).openingView(points, points.at(-1) ?? null).width,
    )
  })

  it('opens on the Grand Line as before, with no fog dots in it', () => {
    const grandLine = [
      stop({ id: 'whisky-peak', ...at(64), chart: { x: 1520, y: 365 } }),
      stop({ id: 'enies-lobby', ...at(264), chart: { x: 1010, y: 414 } }),
    ].map((port) => ({ ...port, saga: 2 }))
    const here = grandLine.at(-1) ?? null
    const from = pointOf(here!)
    // Far dots: three of them reach the New World's end.
    const tail = spacedAlong(tailLine(from), 3)
    const view = openingOf(grandLine, here, tail)

    expect(view).toStrictEqual(openingOf(grandLine, here, []))
  })
})
