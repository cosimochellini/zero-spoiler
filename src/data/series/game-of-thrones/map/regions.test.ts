import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { MAP } from '~/components/maps/game-of-thrones'
import { GAME_OF_THRONES_ARCHIVE as ARCHIVE } from '~/data/series/game-of-thrones/archive'

import { thronesRegionsFor, thronesRegionShapesFor } from '.'
import { REGIONS } from './regions'

/**
 * The regions the Game of Thrones place dossiers file places under, written
 * out from the vocabulary in `records/saga.ts` and the labels in
 * `placeWords.ts`, each with how the map draws it. A region the dossiers
 * use that is not listed here fails, and so does one listed with no shape.
 */
const PINS = [
  { id: 'beyond-the-wall', kind: 'land' },
  { id: 'dorne', kind: 'land' },
  { id: 'essos', kind: 'land' },
  { id: 'the-crownlands', kind: 'land' },
  { id: 'the-iron-islands', kind: 'land' },
  { id: 'the-north', kind: 'land' },
  { id: 'the-reach', kind: 'land' },
  { id: 'the-riverlands', kind: 'land' },
  { id: 'the-seas', kind: 'sea' },
  { id: 'the-stormlands', kind: 'land' },
  { id: 'the-vale', kind: 'land' },
  { id: 'the-westerlands', kind: 'land' },
] as const

const PINNED = new Set<string>(PINS.map(({ id }) => id))

/** Every region a filed place's dossier names. */
function filedRegions(): Set<string> {
  const used = new Set<string>()
  for (const place of ARCHIVE.places) {
    const region = ARCHIVE.placeDossierOf(place)?.region
    if (region !== undefined) {
      used.add(region)
    }
  }

  return used
}

describe('Game of Thrones’ map regions', () => {
  it('lists every region a place dossier uses', () => {
    const used = filedRegions()

    expect(used.size).toBeGreaterThan(0)
    expect([...used].filter((region) => !PINNED.has(region))).toStrictEqual([])
  })

  it.each(PINS)('draws $id alone, as $kind', ({ id, kind }) => {
    const [region, ...rest] = thronesRegionShapesFor(new Set([id]))

    expect(rest).toStrictEqual([])
    expect(region).toMatchObject({ id, kind })
    expect(region?.shapes.length).toBeGreaterThan(0)
    expect(region?.label).toBeDefined()
  })

  it('opens each region a dossier uses, and no other word', () => {
    const used = filedRegions()

    expect(thronesRegionsFor([...used, 'yi-ti', 'east-blue'])).toStrictEqual(
      used,
    )
    expect(ARCHIVE.regionsFor(used)).toStrictEqual(used)
    expect(ARCHIVE.regionShapesFor?.(new Set(['the-north']))).toHaveLength(1)
  })

  it('draws every region as polygons inside the box', () => {
    for (const [id, region] of Object.entries(REGIONS)) {
      expect(Object.hasOwn(region.label, 'at'), id).toBe(true)

      for (const shape of region.shapes) {
        // Polygons only: a path's fill would turn with the upright view.
        expect('points' in shape, id).toBe(true)

        const points = 'points' in shape ? shape.points : []

        expect(points.length, id).toBeGreaterThanOrEqual(3)

        for (const { x, y } of [...points, region.label.at]) {
          expect(x, id).toBeGreaterThanOrEqual(0)
          expect(x, id).toBeLessThanOrEqual(MAP.box.width)
          expect(y, id).toBeGreaterThanOrEqual(0)
          expect(y, id).toBeLessThanOrEqual(MAP.box.height)
        }
      }
    }
  })

  it('sends the sea first, so land is drawn over its coast', () => {
    const all = thronesRegionShapesFor(PINNED)

    expect(all.map(({ id }) => id)).toHaveLength(PINS.length)
    expect(all[0]?.id).toBe('the-seas')
  })
})

/** How a module names the geometry: by its alias, or from beside it. */
const MAP_IMPORTS = ["'~/data/series/game-of-thrones/map", "'./map'", "'./map/"]

/** Whether a source file under `src` imports the geometry. */
function importsMap(source: string, file: string): boolean {
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- a file listed in src.
  const text = readFileSync(path.join(source, file), 'utf8')

  return MAP_IMPORTS.some((specifier) => text.includes(specifier))
}

describe('the map geometry’s boundary', () => {
  it('is imported by the series’ server-only archive and nothing else', () => {
    const source = path.resolve(import.meta.dirname, '../../../..')
    const here = path.relative(source, import.meta.dirname)
    const importers = readdirSync(source, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.tsx?$/u.test(file) && !/\.test\.tsx?$/u.test(file))
      .filter((file) => !file.startsWith(here))
      .filter((file) => importsMap(source, file))

    expect(importers).toStrictEqual([
      path.join('data', 'series', 'game-of-thrones', 'archive.ts'),
    ])
  })
})
