import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { MAP } from '~/components/maps/game-of-thrones'
import { GAME_OF_THRONES_ARCHIVE as ARCHIVE } from '~/data/series/game-of-thrones/archive'
import type { MapPoint } from '~/lib/view/map'

import { thronesRegionsFor, thronesRegionShapesFor } from '.'
import { REGIONS } from './regions'

/**
 * The lands the Game of Thrones place dossiers file places under, written
 * out from the vocabulary in `records/saga.ts` and the labels in
 * `placeWords.ts`. Each is drawn.
 */
const LANDS = [
  'beyond-the-wall',
  'dorne',
  'essos',
  'the-crownlands',
  'the-iron-islands',
  'the-north',
  'the-reach',
  'the-riverlands',
  'the-stormlands',
  'the-vale',
  'the-westerlands',
] as const

/** The sea, which is never drawn (owner, 2026-12-02). */
const SEA = 'the-seas'

/**
 * Every pair of lands that meet, each pair's border one run of points: the
 * North and the land beyond the Wall, the Riverlands and their four
 * neighbours, and so on south to Dorne.
 */
const NEIGHBOURS = [
  'beyond-the-wall|the-north',
  'dorne|the-reach',
  'dorne|the-stormlands',
  'the-crownlands|the-reach',
  'the-crownlands|the-riverlands',
  'the-crownlands|the-stormlands',
  'the-crownlands|the-vale',
  'the-north|the-riverlands',
  'the-reach|the-riverlands',
  'the-reach|the-stormlands',
  'the-reach|the-westerlands',
  'the-riverlands|the-vale',
  'the-riverlands|the-westerlands',
]

const PINNED = new Set<string>([...LANDS, SEA])

type Edge = [MapPoint, MapPoint]

/** A named polygon's edges. */
interface Polygon {
  edges: Edge[]
  name: string
}

const byText = (a: string, b: string): number => a.localeCompare(b)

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

/** Every polygon of a region, as runs of points. */
function polygonsOf(id: keyof typeof REGIONS): MapPoint[][] {
  const polygons: MapPoint[][] = []
  const { shapes } = REGIONS[id]
  for (const shape of shapes) {
    if ('points' in shape) {
      polygons.push(shape.points)
    }
  }

  return polygons
}

/** A polygon's edges, the last closing back to its first point. */
function edgesOf(points: MapPoint[]): Edge[] {
  return points.map((point, at) => [
    point,
    points[(at + 1) % points.length] ?? point,
  ])
}

const keyOf = ({ x, y }: MapPoint): string => `${String(x)} ${String(y)}`

/** An edge's key, either way round. */
function edgeKey([a, b]: Edge): string {
  return [keyOf(a), keyOf(b)].toSorted(byText).join('|')
}

/** Which way `c` turns from the line through `a` and `b`. */
function turn(a: MapPoint, b: MapPoint, c: MapPoint): number {
  return Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x))
}

/** Whether two edges cross at a point inside both, sharing no corner. */
function crosses([p1, p2]: Edge, [q1, q2]: Edge): boolean {
  const corners = new Set([p1, p2, q1, q2].map((point) => keyOf(point)))
  if (corners.size < 4) {
    return false
  }
  const [a, b, c, d] = [
    turn(p1, p2, q1),
    turn(p1, p2, q2),
    turn(q1, q2, p1),
    turn(q1, q2, p2),
  ]

  return a * b * c * d !== 0 && a !== b && c !== d
}

/** Whether a point lies inside a polygon (even-odd). */
function inside({ x, y }: MapPoint, points: MapPoint[]): boolean {
  let within = false
  for (const [a, b] of edgesOf(points)) {
    if (
      a.y > y !== b.y > y
      && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x
    ) {
      within = !within
    }
  }

  return within
}

/** Every land polygon, named by its region and place in it. */
function landPolygons(): Polygon[] {
  const polygons: Polygon[] = []
  for (const id of LANDS) {
    for (const [at, points] of polygonsOf(id).entries()) {
      polygons.push({ edges: edgesOf(points), name: `${id}[${String(at)}]` })
    }
  }

  return polygons
}

/** Whether an edge of one polygon crosses another, or another of its own. */
function meets(first: Polygon, second: Polygon): boolean {
  for (const [index, edge] of first.edges.entries()) {
    const others =
      first === second ? second.edges.slice(index + 1) : second.edges
    if (others.some((other) => crosses(edge, other))) {
      return true
    }
  }

  return false
}

/** Every pair of land polygons that cross, a polygon with itself included. */
function crossings(): string[] {
  const polygons = landPolygons()
  const found: string[] = []
  for (const [index, first] of polygons.entries()) {
    for (const second of polygons.slice(index)) {
      if (meets(first, second)) {
        found.push(`${first.name} × ${second.name}`)
      }
    }
  }

  return found
}

/** A land's edges, by key. */
function edgeKeysOf(id: keyof typeof REGIONS): Set<string> {
  const keys = new Set<string>()
  for (const points of polygonsOf(id)) {
    for (const edge of edgesOf(points)) {
      keys.add(edgeKey(edge))
    }
  }

  return keys
}

/** The edges each pair of lands shares, by `a|b`. */
function borders(): Map<string, string[]> {
  const keys = new Map(LANDS.map((id) => [id, edgeKeysOf(id)]))
  const found = new Map<string, string[]>()
  for (const [index, first] of LANDS.entries()) {
    const own = [...(keys.get(first) ?? [])]
    const later = LANDS.slice(index + 1)
    for (const second of later) {
      const theirs = keys.get(second) ?? new Set<string>()
      const shared = own.filter((edge) => theirs.has(edge))
      if (shared.length > 0) {
        found.set(`${first}|${second}`, shared)
      }
    }
  }

  return found
}

/** Whether a point lies outside the world's box. */
function isOutside({ x, y }: MapPoint): boolean {
  return x < 0 || x > MAP.box.width || y < 0 || y > MAP.box.height
}

/**
 * Whether any of these points lies strictly inside a land's polygons: off
 * its corners, which a shared border puts on both sides.
 */
function enters(points: MapPoint[], land: keyof typeof REGIONS): boolean {
  const polygons = polygonsOf(land)
  const corners = new Set(polygons.flat().map((point) => keyOf(point)))

  return points.some(
    (point) =>
      !corners.has(keyOf(point))
      && polygons.some((polygon) => inside(point, polygon)),
  )
}

/**
 * Every land with a corner or its label inside another land, as
 * `land in other`: one land overlapping or holding another.
 */
function overlaps(): string[] {
  const found: string[] = []
  for (const first of LANDS) {
    const label = REGIONS[first].label?.at
    const points = [
      ...polygonsOf(first).flat(),
      ...(label === undefined ? [] : [label]),
    ]
    const others = LANDS.filter((other) => other !== first)
    for (const second of others) {
      if (enters(points, second)) {
        found.push(`${first} in ${second}`)
      }
    }
  }

  return found
}

/** Whether these edges make one unbroken run: a path with two ends. */
function isOneRun(edges: string[]): boolean {
  const degree = new Map<string, number>()
  const corners = edges.flatMap((edge) => edge.split('|'))
  for (const corner of corners) {
    degree.set(corner, (degree.get(corner) ?? 0) + 1)
  }
  const counts = [...degree].map(([, count]) => count)

  return (
    degree.size === edges.length + 1
    && counts.every((count) => count <= 2)
    && counts.filter((count) => count === 1).length === 2
  )
}

describe('Game of Thrones’ map regions', () => {
  it('lists every region a place dossier uses', () => {
    const used = filedRegions()

    expect(used.size).toBeGreaterThan(0)
    expect([...used].filter((region) => !PINNED.has(region))).toStrictEqual([])
    expect(Object.keys(REGIONS).toSorted(byText)).toStrictEqual(
      [...PINNED].toSorted(byText),
    )
  })

  it.each(LANDS)('draws %s alone, its label inside it', (id) => {
    const [region, ...rest] = thronesRegionShapesFor(new Set([id]))
    const at = region?.label?.at ?? { x: -1, y: -1 }

    expect(rest).toStrictEqual([])
    expect(region).toMatchObject({ id, kind: 'land' })
    expect(region?.shapes.length).toBeGreaterThan(0)
    expect(polygonsOf(id).some((points) => inside(at, points))).toBe(true)
  })

  it('never draws the sea: no shape, and nothing sent', () => {
    const sent = thronesRegionShapesFor(PINNED).map(({ id }) => id)

    expect(REGIONS[SEA]).toStrictEqual({ kind: 'sea', shapes: [] })
    expect(thronesRegionShapesFor(new Set([SEA]))).toStrictEqual([])
    expect(sent.toSorted(byText)).toStrictEqual([...LANDS])
  })

  it('opens each region a dossier uses, and no other word', () => {
    const used = filedRegions()

    expect(thronesRegionsFor([...used, 'yi-ti', 'east-blue'])).toStrictEqual(
      used,
    )
    expect(ARCHIVE.regionsFor(used)).toStrictEqual(used)
    expect(ARCHIVE.regionShapesFor?.(new Set(['the-north']))).toHaveLength(1)
  })

  it('draws every land as polygons inside the box', () => {
    for (const id of LANDS) {
      // Polygons only: a path's fill would turn with the upright view.
      expect(polygonsOf(id), id).toHaveLength(REGIONS[id].shapes.length)

      for (const points of polygonsOf(id)) {
        expect(points.length, id).toBeGreaterThanOrEqual(3)
        expect(
          points.filter((point) => isOutside(point)),
          id,
        ).toStrictEqual([])
      }
    }
  })

  it('has no land overlapping or holding another', () => {
    expect(overlaps()).toStrictEqual([])
  })

  it('has no polygon crossing itself or another', () => {
    expect(crossings()).toStrictEqual([])
  })

  it('shares each border between neighbours as one run of points', () => {
    const shared = borders()

    expect([...shared].map(([pair]) => pair).toSorted(byText)).toStrictEqual(
      NEIGHBOURS,
    )

    for (const [pair, edges] of shared) {
      expect(isOneRun(edges), pair).toBe(true)
    }
  })
})

/** Where the geometry lives, under `src`. */
const GEOMETRY = path.join('data', 'series', 'game-of-thrones', 'map')

/** Every quoted path a module names: an import or an export's specifier. */
const SPECIFIER = /'(?<single>[.~][^'\n]*)'|"(?<double>[.~][^"\n]*)"/gu

/** Where a specifier in the module at `file` points, under `source`. */
function targetOf(specifier: string, file: string, source: string): string {
  const folder = path.dirname(path.join(source, file))
  const absolute =
    specifier.startsWith('~/') ?
      path.join(source, specifier.slice(2))
    : path.resolve(folder, specifier)

  return path.relative(source, absolute)
}

/**
 * Whether a module's text, at this path under `src`, imports or re-exports
 * the geometry, by its alias or by a relative path, in either quotes.
 */
function namesGeometry(text: string, file: string, source: string): boolean {
  for (const { groups } of text.matchAll(SPECIFIER)) {
    const target = targetOf(
      groups?.['single'] ?? groups?.['double'] ?? '',
      file,
      source,
    )
    if (target === GEOMETRY || target.startsWith(`${GEOMETRY}${path.sep}`)) {
      return true
    }
  }

  return false
}

/** A source file's text. */
function readSource(source: string, file: string): string {
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- a file listed in src.
  return readFileSync(path.join(source, file), 'utf8')
}

describe('the map geometry’s boundary', () => {
  it('is imported by the series’ server-only archive and nothing else', () => {
    const source = path.resolve(import.meta.dirname, '../../../..')
    const importers = readdirSync(source, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.tsx?$/u.test(file) && !/\.test\.tsx?$/u.test(file))
      .filter((file) => !file.startsWith(GEOMETRY))
      .filter((file) => namesGeometry(readSource(source, file), file, source))

    expect(importers).toStrictEqual([
      path.join('data', 'series', 'game-of-thrones', 'archive.ts'),
    ])
  })

  it.each([
    [
      "import { REGIONS } from '~/data/series/game-of-thrones/map/regions'",
      'components/x.ts',
    ],
    ['export * from "../game-of-thrones/map"', 'data/series/other/x.ts'],
    [
      "import { thronesRegionsFor } from '../map'",
      'data/series/game-of-thrones/elsewhere/x.ts',
    ],
    [
      'import type { RegionDrawing } from "~/data/series/game-of-thrones/map/index"',
      'lib/x.ts',
    ],
  ])('finds the geometry named as %s', (line, file) => {
    expect(namesGeometry(line, file, '/src')).toBe(true)
  })

  it('leaves alone a path that only looks like it', () => {
    expect(
      namesGeometry(
        "import { MAP } from '~/components/maps/game-of-thrones'",
        'routes/x.ts',
        '/src',
      ),
    ).toBe(false)
  })
})
