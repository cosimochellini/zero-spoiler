import { describe, expect, it } from 'vitest'

import { DRAWINGS } from '~/data/series/game-of-thrones/art'
import { season4 } from '~/data/series/game-of-thrones/records/season-4'
import type { Bookmark } from '~/lib/progress/episode'
import { LOADED_SERIES } from '~/test/series'

import { homePage } from './home.server'
import { readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 4 heading tests require Game of Thrones')
}
const { archive } = series

/** The fourth stage's last episode and chapter (#1739). */
const LAST_EPISODE = 40
const LAST_CHAPTER = 225

/** Whether season 4 files a record yet; its heading opens with the first. */
const filed = season4.entries.length > 0

/** What the home page's frame draws for a reader at this point. */
function frameAt(unit: 'chapter' | 'episode', count: number): unknown {
  const bookmark: Bookmark =
    unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
  return homePage(readerFor(archive, bookmark, 'en')).saga.visual
}

describe('the fourth season’s heading', () => {
  it('heads the season with its own drawing', () => {
    expect(season4.heading).toMatchObject({
      id: 'season-4',
      visual: { art: 'season-4', tint: 'wine' },
    })
  })

  it('draws the landmark in the house style', () => {
    // The archive withholds it until the season files a record (#1740), so
    // the series-wide drawing test does not see it before then.
    const strokes = DRAWINGS['season-4']
    const keys = strokes.map(({ d, transform = '' }) => `${d}|${transform}`)
    const distinct = new Set(keys)

    expect(strokes.length).toBeGreaterThan(3)
    expect(strokes.filter(({ role }) => role === 'accent')).toHaveLength(1)
    expect(distinct.size).toBe(keys.length)
  })

  it('holds the drawing in the archive only once the season files a record', () => {
    expect(archive.drawings['season-4']).toStrictEqual(
      filed ? DRAWINGS['season-4'] : undefined,
    )
  })

  it.each([
    // Each medium's frame turns to season 4 with that medium's first season-4
    // record: the filing child that files it moves its row to `season-4` and
    // `wine`, the other row staying until that medium has one too. The
    // books' row moved with Taena Merryweather at chapter 210 (#1747), a
    // record the show does not have; Coldhands, at chapter 200 (#1752), is
    // now their first. The show's is Karl Tanner at episode 34 (#1752), a
    // record the books do not have.
    { unit: 'episode', count: LAST_EPISODE, season: 'season-4', tint: 'wine' },
    { unit: 'chapter', count: LAST_CHAPTER, season: 'season-4', tint: 'wine' },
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
