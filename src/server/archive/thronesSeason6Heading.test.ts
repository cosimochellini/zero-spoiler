import { describe, expect, it } from 'vitest'

import type { Stroke } from '~/data/art/stroke'
import { DRAWINGS } from '~/data/series/game-of-thrones/art'
import { season6 } from '~/data/series/game-of-thrones/records/season-6'
import type { Bookmark } from '~/lib/progress/episode'
import { LOADED_SERIES } from '~/test/series'

import { homePage } from './home.server'
import { readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 6 heading tests require Game of Thrones')
}
const { archive } = series

/** The sixth stage's last episode and chapter (#1937). */
const LAST_EPISODE = 60
const LAST_CHAPTER = 344

/** Whether season 6 files a record yet; its heading opens with the first. */
const filed = season6.entries.length > 0

/** What the home page's frame draws for a reader at this point. */
function frameAt(unit: 'chapter' | 'episode', count: number): unknown {
  const bookmark: Bookmark =
    unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
  return homePage(readerFor(archive, bookmark, 'en')).saga.visual
}

describe('the sixth season’s heading', () => {
  it('heads the season with its own drawing', () => {
    expect(season6.heading).toMatchObject({
      id: 'season-6',
      visual: { art: 'season-6', tint: 'vermilion' },
    })
  })

  it('draws the landmark in the house style', () => {
    // The archive withholds it until the season files a record (#1938), so
    // the series-wide drawing test does not see it before then.
    const strokes: Stroke[] = DRAWINGS['season-6']
    const keys = strokes.map(({ d, transform = '' }) => `${d}|${transform}`)
    const distinct = new Set(keys)

    expect(strokes.length).toBeGreaterThan(3)
    expect(strokes.filter(({ role }) => role === 'accent')).toHaveLength(1)
    expect(distinct.size).toBe(keys.length)
  })

  it('holds the drawing in the archive only once the season files a record', () => {
    expect(archive.drawings['season-6']).toStrictEqual(
      filed ? DRAWINGS['season-6'] : undefined,
    )
  })

  it.each([
    // Each medium's frame turns to season 6 with that medium's first season-6
    // record: the filing child that files it moves its row to `season-6` and
    // `vermilion`, the other row staying until that medium has one too.
    // The books' first is a place (#1941); the show's is King's Landing's
    // Unella at episode 51 (#1945). The Wall's records (#1947) are the
    // books' alone and later in both, so they turn neither row; nor do
    // Winterfell and the North's (#1949): Wolkan opens at 51 with Unella,
    // and the rest later.
    {
      unit: 'episode',
      count: LAST_EPISODE,
      season: 'season-6',
      tint: 'vermilion',
    },
    {
      unit: 'chapter',
      count: LAST_CHAPTER,
      season: 'season-6',
      tint: 'vermilion',
    },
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
