import { describe, expect, it } from 'vitest'

import { DRAWINGS } from '~/data/series/game-of-thrones/art'
import { season5 } from '~/data/series/game-of-thrones/records/season-5'
import type { Bookmark } from '~/lib/progress/episode'
import { LOADED_SERIES } from '~/test/series'

import { homePage } from './home.server'
import { readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 5 heading tests require Game of Thrones')
}
const { archive } = series

/** The fifth stage's last episode and chapter (#1834). */
const LAST_EPISODE = 50
const LAST_CHAPTER = 271

/** Whether season 5 files a record yet; its heading opens with the first. */
const filed = season5.entries.length > 0

/** What the home page's frame draws for a reader at this point. */
function frameAt(unit: 'chapter' | 'episode', count: number): unknown {
  const bookmark: Bookmark =
    unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
  return homePage(readerFor(archive, bookmark, 'en')).saga.visual
}

describe('the fifth season’s heading', () => {
  it('heads the season with its own drawing', () => {
    expect(season5.heading).toMatchObject({
      id: 'season-5',
      visual: { art: 'season-5', tint: 'teal' },
    })
  })

  it('draws the landmark in the house style', () => {
    // The archive withholds it until the season files a record (#1835), so
    // the series-wide drawing test does not see it before then.
    const strokes = DRAWINGS['season-5']
    const keys = strokes.map(({ d, transform = '' }) => `${d}|${transform}`)
    const distinct = new Set(keys)

    expect(strokes.length).toBeGreaterThan(3)
    expect(strokes.filter(({ role }) => role === 'accent')).toHaveLength(1)
    expect(distinct.size).toBe(keys.length)
  })

  it('holds the drawing in the archive only once the season files a record', () => {
    expect(archive.drawings['season-5']).toStrictEqual(
      filed ? DRAWINGS['season-5'] : undefined,
    )
  })

  it.each([
    // Each medium's frame turns to season 5 with that medium's first season-5
    // record. King's Landing (#1842) files the first in both: the High
    // Sparrow at episode 43, Gyles Rosby and Falyse Stokeworth at chapter
    // 233.
    { unit: 'episode', count: LAST_EPISODE, season: 'season-5', tint: 'teal' },
    { unit: 'chapter', count: LAST_CHAPTER, season: 'season-5', tint: 'teal' },
  ] as const)(
    'frames a reader at $unit $count in $season',
    ({ unit, count, season, tint }) => {
      expect(frameAt(unit, count)).toStrictEqual({
        strokes: DRAWINGS[season],
        tint,
      })
    },
  )
})
