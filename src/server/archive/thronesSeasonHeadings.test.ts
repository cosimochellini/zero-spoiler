import { describe, expect, it } from 'vitest'

import { DRAWINGS } from '~/data/series/game-of-thrones/art'
import { loadedSeries } from '~/test/series'
import { reader } from '~/test/thrones'

import { homePage } from './home.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * Every season with records: its heading's drawing and tint, and the last
 * episode and chapter of its stage, where a reader is still in it. Each
 * season draws its own landmark for the home page's frame (#1601); the
 * archive holds a season's drawing once it files a record (#1740).
 */
const SEASONS = [
  { id: 'season-1', tint: 'ice', episode: 10, chapter: 73 },
  { id: 'season-2', tint: 'red', episode: 20, chapter: 143 },
  { id: 'season-3', tint: 'ocher', episode: 30, chapter: 196 },
  { id: 'season-4', tint: 'wine', episode: 40, chapter: 225 },
  { id: 'season-5', tint: 'teal', episode: 50, chapter: 271 },
  { id: 'season-6', tint: 'vermilion', episode: 60, chapter: 344 },
] as const

describe('the seasons’ headings', () => {
  it('lists every season that files a record', () => {
    expect(
      archive.sagas
        .filter(({ entries }) => entries.length > 0)
        .map(({ heading }) => heading?.id),
    ).toStrictEqual(SEASONS.map(({ id }) => id))
  })

  it.each(SEASONS)('heads $id with its own drawing', ({ id, tint }) => {
    expect(archive.arcs.find((arc) => arc.id === id)).toMatchObject({
      visual: { art: id, tint },
    })
    expect(archive.drawings[id]).toStrictEqual(DRAWINGS[id])
  })

  it.each(
    SEASONS.flatMap((season) =>
      (['episode', 'chapter'] as const).map((unit) => ({ ...season, unit })),
    ),
  )('frames a reader at the last $unit of $id in it', (season) => {
    const { id, tint, unit } = season

    expect(homePage(reader(unit, season[unit])).saga.visual).toStrictEqual({
      strokes: DRAWINGS[id],
      tint,
    })
  })
})
