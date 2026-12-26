import { describe, expect, it } from 'vitest'

import { loadedSeries } from '~/test/series'
import { slowLayoutLabels } from '~/test/slowLabelLayout'

import { boxOf } from './chartGeometry'
import { labelsOverlap, layoutLabels } from './chartLabelLayout'
import type { LabelBox, NameSpot } from './chartLabels'

/** The names a layout wrote, those it left out aside. */
function written(labels: (LabelBox | undefined)[]): LabelBox[] {
  return labels.filter((label) => label !== undefined)
}

describe('reached chart label placement', () => {
  it.each(['across', 'down'] as const)(
    'keeps crowded names separate and inside the %s world',
    (orientation) => {
      const spots: NameSpot[] = Array.from({ length: 40 }, (_, index) => ({
        at: { x: 800 + index, y: 400 },
        length: 20,
        side: 'right',
      }))
      const labels = written(layoutLabels(spots, { orientation, scale: 0.4 }))
      const world = boxOf(orientation)

      expect(labels).toHaveLength(spots.length)

      for (const [index, label] of labels.entries()) {
        expect(label.x - label.width / 2).toBeGreaterThanOrEqual(0)
        expect(label.x + label.width / 2).toBeLessThanOrEqual(world.x * 0.4)
        expect(label.y - label.height / 2).toBeGreaterThanOrEqual(0)
        expect(label.y + label.height / 2).toBeLessThanOrEqual(world.y * 0.4)
        expect(
          labels.slice(0, index).some((other) => labelsOverlap(label, other)),
        ).toBe(false)
      }
    },
  )

  it('leaves out a name that would cover another in a stretch alone', () => {
    const spots: NameSpot[] = Array.from({ length: 40 }, (_, index) => ({
      at: { x: 100 + index, y: 100 },
      length: 20,
      side: 'right',
    }))
    const whole = { height: 200, width: 200 }
    const frame = { box: whole, orientation: 'across', scale: 1 } as const
    const labels = layoutLabels(spots, {
      ...frame,
      bounds: { x: 0, y: 0, ...whole },
    })

    // The whole chart zooms, so it writes every name.
    expect(written(layoutLabels(spots, frame))).toHaveLength(spots.length)
    // The page's own name comes first, and is always there.
    expect(labels[0]).toBeDefined()
    expect(labels).toHaveLength(spots.length)
    expect(written(labels).length).toBeLessThan(spots.length)
  })

  it('wraps a long name at the world edge without discarding it', () => {
    const names: NameSpot[] = [
      { at: { x: 1599, y: 1 }, length: 44, side: 'right' },
    ]
    const first = layoutLabels(names, { orientation: 'across', scale: 0.4 })

    expect(first[0]?.width).toBeLessThanOrEqual(144)
    expect(first[0]?.height).toBeGreaterThan(18)
    expect(
      layoutLabels(names, { orientation: 'across', scale: 0.4 }),
    ).toStrictEqual(first)
    expect(
      layoutLabels([], { orientation: 'across', scale: 0.4 }),
    ).toStrictEqual([])
  })

  it('keeps every name inside the bounds it is given', () => {
    const bounds = { x: 400, y: 200, width: 300, height: 150 }
    const spots: NameSpot[] = Array.from({ length: 6 }, (_, index) => ({
      at: { x: 690 - index * 10, y: 210 + index * 20 },
      length: 18,
      side: 'right',
    }))
    const scale = 2
    const labels = written(
      layoutLabels(spots, { bounds, orientation: 'across', scale }),
    )

    expect(labels).toHaveLength(spots.length)

    for (const label of labels) {
      expect(label.x - label.width / 2).toBeGreaterThanOrEqual(bounds.x * scale)
      expect(label.x + label.width / 2).toBeLessThanOrEqual(
        (bounds.x + bounds.width) * scale,
      )
      expect(label.y - label.height / 2).toBeGreaterThanOrEqual(
        bounds.y * scale,
      )
      expect(label.y + label.height / 2).toBeLessThanOrEqual(
        (bounds.y + bounds.height) * scale,
      )
    }
  })
})

/** A seeded run of numbers in [0, 1), the same on every run. */
function randomFrom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state * 16_807) % 2_147_483_647
    return state / 2_147_483_647
  }
}

const SIDES = ['above', 'below', 'left', 'right', null] as const

/** Crowded names, some on a coarse grid, as the random draws them. */
function spotsFrom(random: () => number, count: number): NameSpot[] {
  return Array.from({ length: count }, (_, index) => {
    const coarse = index % 3 === 0
    return {
      at: {
        x: coarse ? 40 * Math.floor(random() * 40) : random() * 1600,
        y: coarse ? 40 * Math.floor(random() * 20) : random() * 800,
      },
      length: 1 + Math.floor(random() * 30),
      side: SIDES[Math.floor(random() * SIDES.length)] ?? null,
    }
  })
}

/** Every place of a series with a point, as the map names them. */
function namedPlaces(slug: string): NameSpot[] {
  const { archive } = loadedSeries(slug)
  const spots: NameSpot[] = []
  for (const place of archive.places) {
    const at = archive.chartPointOf(place.id)
    if (at !== null) {
      spots.push({ at, length: place.name.en.length, side: 'right' })
    }
  }

  return spots
}

// The layout files its boxes in a grid (#1736); where each name lands must
// not move by a pixel from checking every box in turn.
describe('the grid the names are placed with', () => {
  it.each(['across', 'down'] as const)(
    'places every name %s exactly as checking every box does',
    (orientation) => {
      const random = randomFrom(5)
      for (let layout = 0; layout < 8; layout++) {
        const spots = spotsFrom(random, 30 + layout * 12)
        const scale = 0.3 + random() * 2
        const bounds =
          layout % 2 === 0 ?
            undefined
          : { x: 300, y: 150, width: 500 + layout * 40, height: 300 }
        const frame = { bounds, orientation, scale }
        const here = layout % 3 === 0 ? (spots[0] ?? null) : null

        expect(layoutLabels(spots, frame, here)).toStrictEqual(
          slowLayoutLabels(spots, frame, here),
        )
      }
    },
  )

  it.each([
    ['game-of-thrones', 'across', 0.5],
    ['game-of-thrones', 'down', 0.25],
    ['one-piece', 'across', 0.5],
    ['one-piece', 'down', 0.25],
  ] as const)(
    'places %s’s names %s exactly as checking every box does',
    (slug, orientation, scale) => {
      const spots = namedPlaces(slug)
      const frame = { orientation, scale }

      expect(spots.length).toBeGreaterThan(30)
      expect(layoutLabels(spots, frame)).toStrictEqual(
        slowLayoutLabels(spots, frame),
      )
    },
  )
})
