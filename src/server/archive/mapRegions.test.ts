import { describe, expect, it, vi } from 'vitest'

import { filedArchiveOf } from '~/data/series'
import type { Entity, PlaceDossier, SeriesArchive } from '~/data/types'
import type { MapRegionView } from '~/lib/view/map'
import type { PlaceChartView } from '~/lib/view/places'
import { OTHER_SLUG } from '~/test/otherSeries'

import { placePage } from './placePage.server'
import { placesPage } from './places.server'
import { readerFor } from './reader.server'

// Imported inside the factory, which runs before this file's imports do.
vi.mock(import('~/data/series'), async (importOriginal) => {
  const { withOtherSeries } = await import('~/test/otherSeries')
  return withOtherSeries(await importOriginal())
})
vi.mock(import('~/server/copy.server'), async (importOriginal) => {
  const { withOtherCopy } = await import('~/test/otherSeries')
  return withOtherCopy(await importOriginal())
})

const base = await filedArchiveOf('hunter-x-hunter')

/**
 * The pins: each place, the episode and chapter it opens at, and the region
 * it opens on the map. The tower's region opens at episode 3, the lake's at
 * episode 60, in both media alike.
 */
const PINS = [
  { id: 'trick-tower', at: 3, region: 'yorbia' },
  { id: 'lake-mobius', at: 60, region: 'dark-continent' },
] as const

/** The regions' outlines, as a series' own server-only module would hold them. */
const SHAPES: MapRegionView[] = [
  {
    id: 'yorbia',
    kind: 'land',
    shapes: [
      {
        points: [
          { x: 0, y: 0 },
          { x: 90, y: 0 },
          { x: 90, y: 45 },
        ],
      },
    ],
    label: { at: { x: 40, y: 20 } },
  },
  {
    id: 'dark-continent',
    kind: 'land',
    shapes: [{ d: 'M500 300Q520 280 560 310Z' }],
    label: { at: { x: 530, y: 300 } },
  },
]

/** The same outlines as a page sends them unmoved: every piece a path (#2394). */
const SENT: MapRegionView[] = [
  {
    id: 'yorbia',
    kind: 'land',
    shapes: [{ d: 'M0 0L90 0L90 45Z' }],
    label: { at: { x: 40, y: 20 } },
  },
  {
    id: 'dark-continent',
    kind: 'land',
    shapes: [{ d: 'M500 300Q520 280 560 310Z' }],
    label: { at: { x: 530, y: 300 } },
  },
]

function place(id: string, at: number): Entity {
  return {
    id,
    kind: 'place',
    revealedAtEpisode: at,
    revealedAtChapter: at,
    name: { en: id, it: id },
    summary: { en: 'A place.', it: 'Un luogo.' },
    visual: { art: 'hunter-exam-arc', tint: 'yellow' },
  }
}

function dossierOf(region: string): PlaceDossier {
  return {
    form: 'tower',
    region,
    arc: 'hunter-exam-arc',
    landmark: { en: 'No door', it: 'Nessuna porta' },
    log: { en: 'The exam goes down.', it: 'L’esame scende.' },
    filedHere: [],
  }
}

/**
 * A series with a routeless world map whose regions the server sends: each
 * place's region opens itself, and its outline comes from the archive.
 */
function archiveWithServerRegions(): SeriesArchive {
  const [first, ...rest] = base.sagas
  if (first === undefined) {
    throw new Error('The fixture needs a saga')
  }
  const places = PINS.map(({ at, id }) => place(id, at))
  const entities = [...base.entities, ...places]
  const dossiers = new Map<string, PlaceDossier>(
    PINS.map(({ id, region }) => [id, dossierOf(region)]),
  )
  const known = new Set(SHAPES.map(({ id }) => id))

  return {
    ...base,
    series: {
      ...base.series,
      slug: OTHER_SLUG,
      features: { ...base.series.features, worldMap: true },
    },
    entities,
    getEntity: (id) => entities.find((entity) => entity.id === id),
    places,
    getPlace: (id) => places.find((entity) => entity.id === id),
    placeDossierOf: (entity) => dossiers.get(entity.id),
    chartPointOf: () => ({ x: 10, y: 20 }),
    regionsFor: (words) =>
      new Set([...words].filter((word) => known.has(word))),
    regionShapesFor: (opened) => SHAPES.filter(({ id }) => opened.has(id)),
    sagas: [{ ...first, entries: [...first.entries, ...places] }, ...rest],
  }
}

const archive = archiveWithServerRegions()
const [tower, lake] = PINS

describe('a world map whose regions the server sends', () => {
  it.each([
    { mode: 'episode', episode: lake.at - 1 },
    { mode: 'chapter', chapter: lake.at - 1 },
  ] as const)(
    'sends nothing of a region before its first place (%o)',
    (bookmark) => {
      const page = placesPage(readerFor(archive, bookmark, 'en'))
      const sent = JSON.stringify(page)

      expect(page.regions).toStrictEqual([{ ...SENT[0], name: 'Yorbia' }])
      expect(sent).not.toContain(lake.region)
      expect(sent).not.toContain('M500 300')
      expect(sent).not.toContain('Dark Continent')
    },
  )

  it.each([
    { mode: 'episode', episode: lake.at },
    { mode: 'chapter', chapter: lake.at },
  ] as const)('sends a region at its first place’s gate (%o)', (bookmark) => {
    const page = placesPage(readerFor(archive, bookmark, 'it'))

    expect(page.regions).toStrictEqual([
      { ...SENT[0], name: 'Yorbia' },
      { ...SENT[1], name: 'Continente Oscuro' },
    ])
  })

  // Named as on the places page, from the series' own words (#1737).
  it('sends a place’s map the regions its route opens, named, and no other', () => {
    const before = placePage(
      tower.id,
      readerFor(archive, { mode: 'episode', episode: lake.at - 1 }, 'en'),
    )
    const after = placePage(
      tower.id,
      readerFor(archive, { mode: 'episode', episode: lake.at }, 'en'),
    )
    const chartOf = (page: typeof before): null | PlaceChartView =>
      page !== undefined && 'detail' in page ? page.detail.chart : null

    expect(chartOf(before)?.regions).toStrictEqual([
      { ...SENT[0], name: 'Yorbia' },
    ])
    expect(JSON.stringify(before)).not.toContain('M500 300')
    expect(JSON.stringify(before)).not.toContain('Dark Continent')
    expect(chartOf(after)?.regions).toStrictEqual([
      { ...SENT[0], name: 'Yorbia' },
      { ...SENT[1], name: 'Dark Continent' },
    ])
  })
})
