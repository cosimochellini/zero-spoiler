import { describe, expect, it } from 'vitest'

import { THRONES_MAP as MAP } from '~/components/maps/game-of-thrones'
import { GAME_OF_THRONES_ARCHIVE as ARCHIVE } from '~/data/series/game-of-thrones/archive'
import type { Entity } from '~/data/types'
import type { MapPoint } from '~/lib/view/map'
import { inside } from '~/test/polygons'

import { POINTS, thronesPointOf } from './points'
import { REGIONS } from './regions'

/** The sea, which is never drawn (owner, 2026-12-02). */
const SEA = 'the-seas'

/** A place's point, which every place has. */
function pointAt(id: string): MapPoint {
  const point = thronesPointOf(id)
  if (point === null) {
    throw new Error(`no point on the map for ${id}`)
  }

  return point
}

/** The region a place's dossier files it under. */
function regionOf(place: Entity): string {
  const region = ARCHIVE.placeDossierOf(place)?.region
  if (region === undefined) {
    throw new Error(`${place.id} has no dossier`)
  }

  return region
}

/** Every land whose polygons hold this point. */
function landsAt(point: MapPoint): string[] {
  return Object.entries(REGIONS)
    .filter(([, { shapes }]) =>
      shapes.some((shape) => 'points' in shape && inside(point, shape.points)),
    )
    .map(([id]) => id)
}

const byText = (a: string, b: string): number => a.localeCompare(b)

describe('Game of Thrones’ map points', () => {
  it('gives every place a point, and nothing else one', () => {
    expect(Object.keys(POINTS).toSorted(byText)).toStrictEqual(
      ARCHIVE.places.map((place) => place.id).toSorted(byText),
    )
    expect(thronesPointOf('jon-snow')).toBeNull()
  })

  it('reads each point through the archive', () => {
    for (const place of ARCHIVE.places) {
      expect(ARCHIVE.chartPointOf(place.id), place.id).toStrictEqual(
        POINTS[place.id],
      )
    }
  })

  it('puts every point inside the box', () => {
    for (const place of ARCHIVE.places) {
      const { x, y } = pointAt(place.id)

      expect(x, place.id).toBeGreaterThanOrEqual(0)
      expect(x, place.id).toBeLessThanOrEqual(MAP.box.width)
      expect(y, place.id).toBeGreaterThanOrEqual(0)
      expect(y, place.id).toBeLessThanOrEqual(MAP.box.height)
    }
  })

  it.each(
    ARCHIVE.places
      .filter((place) => regionOf(place) !== SEA)
      .map((place) => [place.id, regionOf(place)]),
  )('puts %s inside %s, and no other land', (id, region) => {
    expect(landsAt(pointAt(id))).toStrictEqual([region])
  })

  it.each(
    ARCHIVE.places
      .filter((place) => regionOf(place) === SEA)
      .map((place) => place.id),
  )('puts %s in open water, off every land', (id) => {
    expect(landsAt(pointAt(id))).toStrictEqual([])
  })
})
