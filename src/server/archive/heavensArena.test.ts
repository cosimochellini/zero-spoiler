import { describe, expect, it } from 'vitest'

import { heavensArena } from '~/data/series/hunter-x-hunter/records/heavens-arena'
import { LOCALES } from '~/i18n/locales'
import { ownerIds } from '~/test/fixtures'
import {
  bookmarkAt as at,
  gateCases,
  opened,
  recordIds,
  recordIn,
  stageMissedAt,
} from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { homePage } from './home.server'
import { drawingsFor } from './pages.server'
import { factsOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('hunter-x-hunter')
const RECORDS = [
  { id: 'heavens-arena', episode: 27, chapter: 44 },
  { id: 'zushi', episode: 27, chapter: 45 },
  { id: 'wing', episode: 27, chapter: 45 },
  { id: 'gido', episode: 29, chapter: 49 },
  { id: 'kastro', episode: 31, chapter: 52 },
  { id: 'sadaso', episode: 33, chapter: 57 },
  { id: 'riehlvelt', episode: 34, chapter: 59 },
]
const CASES = gateCases(RECORDS, archive.series)

describe('the Heavens Arena records', () => {
  it('files exactly these records', () => {
    expect(recordIds(heavensArena.entries)).toStrictEqual(recordIds(RECORDS))
  })
})

describe.each(CASES)('$id in $locale by $unit', (row) => {
  it('opens the record and drawing at its named scene, never before', () => {
    const before = readerFor(archive, row.before, row.locale)
    const reached = readerFor(archive, row.reached, row.locale)

    expect(opened(row.id, before)).toBe(false)
    expect(opened(row.id, reached)).toBe(true)
  })
})

describe('Kastro’s death', () => {
  const kastro = recordIn(archive, 'kastro')

  it.each(
    LOCALES.flatMap((locale) => [
      { unit: 'episode', opens: 31, death: 32, locale },
      { unit: 'chapter', opens: 52, death: 54, locale },
    ]),
  )(
    'pins it and its drawing together in $unit units ($locale)',
    ({ unit, opens, death, locale }) => {
      const alive = readerFor(archive, at(unit, opens), locale)
      const before = readerFor(archive, at(unit, death - 1), locale)
      const reached = readerFor(archive, at(unit, death), locale)

      expect(archive.latestOf(before, kastro, 'status')).toBe('alive')
      expect(archive.latestOf(reached, kastro, 'status')).toBe('deceased')
      expect(drawingsFor(['kastro'], before)).toStrictEqual(
        drawingsFor(['kastro'], alive),
      )
      expect(drawingsFor(['kastro'], reached)).not.toStrictEqual(
        drawingsFor(['kastro'], before),
      )
    },
  )
})

// Gido's Tornado Top changes his drawing at its pair, never one step
// before, in both media and each locale (#1331).
describe('Gido’s Tornado Top stage', () => {
  it('changes his drawing at episode 30 / chapter 50', () => {
    expect(
      stageMissedAt(archive, 'gido', { episode: 30, chapter: 50 }),
    ).toStrictEqual([])
  })
})

describe('the returning characters at Heavens Arena', () => {
  it.each([
    { unit: 'episode', pupils: 29, floor: 28, tattoo: 32 },
    { unit: 'chapter', pupils: 48, floor: 47, tattoo: 55 },
  ])(
    'pins each new affiliation in $unit units',
    ({ unit, pupils, floor, tattoo }) => {
      const read = (count: number): Reader =>
        readerFor(archive, at(unit, count), 'en')
      const gon = recordIn(archive, 'gon-freecss')
      const killua = recordIn(archive, 'killua')
      const hisoka = recordIn(archive, 'hisoka')

      expect(factsOf(gon, read(pupils - 1)).affiliation).toBe(
        'Hunter Association, Hunter',
      )
      expect(factsOf(gon, read(pupils)).affiliation).toMatch(/Wing’s pupil/u)
      expect(factsOf(killua, read(pupils - 1)).affiliation).toBe(
        'Travelling with Gon',
      )
      expect(factsOf(killua, read(pupils)).affiliation).toMatch(/Wing’s pupil/u)

      expect(factsOf(hisoka, read(floor - 1)).affiliation).toBe(
        'Hunter Association, Hunter',
      )
      expect(factsOf(hisoka, read(floor)).affiliation).toMatch(/200th-floor/u)
      expect(factsOf(hisoka, read(tattoo - 1)).affiliation).not.toMatch(
        /Phantom Troupe/u,
      )
      expect(factsOf(hisoka, read(tattoo)).affiliation).toMatch(
        /fake member of the Phantom Troupe/u,
      )
    },
  )
})

/**
 * Each Nen user's row: absent until the story shows them using Nen, then
 * "not yet known" until Water Divination, chapter 60 and episode 35 (#922).
 */
const NEN = [
  { id: 'zushi', episode: 27, chapter: 46, type: 'manipulator' },
  { id: 'wing', episode: 28, chapter: 46, type: 'enhancer' },
  { id: 'hisoka', episode: 28, chapter: 47, type: 'transmuter' },
  { id: 'gon-freecss', episode: 29, chapter: 48, type: 'enhancer' },
  { id: 'killua', episode: 29, chapter: 48, type: 'transmuter' },
  { id: 'gido', episode: 29, chapter: 49, type: 'enhancer' },
  { id: 'kastro', episode: 31, chapter: 52, type: 'enhancer' },
  { id: 'sadaso', episode: 33, chapter: 57, type: 'unknown' },
  { id: 'riehlvelt', episode: 34, chapter: 59, type: 'unknown' },
]

describe.each(
  NEN.flatMap((row) =>
    ['episode', 'chapter'].map((unit) => ({ ...row, unit })),
  ),
)('$id’s Nen type by $unit', ({ id, unit, type, ...pins }) => {
  const opens = unit === 'chapter' ? pins.chapter : pins.episode
  const reveal = unit === 'chapter' ? 60 : 35
  const nenAt = (count: number): string | undefined =>
    factsOf(recordIn(archive, id), readerFor(archive, at(unit, count), 'en'))
      .nen

  it('has no row until the story shows the character using Nen', () => {
    expect(nenAt(opens - 1)).toBeUndefined()
    expect(nenAt(opens)).toBe('unknown')
  })

  it('tells the type at Water Divination, not an episode or chapter before', () => {
    expect(nenAt(reveal - 1)).toBe('unknown')
    expect(nenAt(reveal)).toBe(type)
  })
})

describe('the home inside the arc', () => {
  it.each(['episode', 'chapter'])(
    'lists the arc’s own stories from its first one, by %s',
    (unit) => {
      // Zushi's and Killua's first stories of the arc: episode 27, chapter 45.
      const first = unit === 'chapter' ? 45 : 27
      const inside = homePage(readerFor(archive, at(unit, first), 'en'))

      expect(inside.saga.id).toBe('heavens-arena-arc')
      expect(inside.before).toBe(false)
      expect(inside.stories.flatMap((story) => ownerIds(story))).toStrictEqual(
        expect.arrayContaining(['zushi', 'killua']),
      )
    },
  )
})

describe('the arc’s leads', () => {
  it('names the cast row of the Heavens Arena arc', () => {
    expect(archive.leads['heavens-arena-arc']).toStrictEqual([
      'gon-freecss',
      'killua',
      'wing',
      'zushi',
      'hisoka',
    ])
  })
})
