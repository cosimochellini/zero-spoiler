import { describe, expect, it } from 'vitest'

import { fruits } from '~/data/series/one-piece/fruits'
import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { ONE_PIECE_BOOKMARK } from '~/lib/progress/series'
import { gateCases } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { fruitPage } from './fruitPage.server'
import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

/**
 * The fruits with a log, at the gate each opens at (#1894): a snapshot of the
 * filed gates, each at or after the wiki's first use of the power in both
 * media. Gum-Gum: Luffy, chapter 1 / episode 1 (Chapter 1 pp. 49-51 /
 * Episode 1). Flame-Flame: Ace, episode 95 and the first chapter that reaches
 * it, 161 (the wiki's first use is chapter 158 / episode 94). Press-Press:
 * Fujitora, episode 634 and chapter 709 (first use chapter 701 / episode 631;
 * named an admiral at chapter 705 / episode 634).
 */
const LOGGED = [
  { id: 'gum-gum-fruit', episode: 1, chapter: 1 },
  { id: 'flame-flame-fruit', episode: 95, chapter: 161 },
  { id: 'press-press-fruit', episode: 634, chapter: 709 },
]

/** The log a fruit's page sends a reader at this bookmark, if any. */
function logAt(
  id: string,
  bookmark: Bookmark,
  locale: Locale,
): string | undefined {
  const page = fruitPage(id, readerFor(archive, bookmark, locale))
  if (page === undefined) {
    throw new Error(`no fruit ${id}`)
  }

  return page.detail.log
}

describe.each(gateCases(LOGGED, ONE_PIECE_BOOKMARK))(
  '$id in $locale by $unit',
  (row) => {
    it('sends the log at the gate, and no log key one step before', () => {
      const before = fruitPage(
        row.id,
        readerFor(archive, row.before, row.locale),
      )

      expect(before?.detail).not.toHaveProperty('log')
      expect(logAt(row.id, row.reached, row.locale)).toMatch(/\S/u)
    })
  },
)

/** The last bookmark of each unit, where every fruit with a log has one. */
const LAST: Bookmark[] = [
  { mode: 'episode', episode: ONE_PIECE_BOOKMARK.episodeCeiling },
  { mode: 'chapter', chapter: ONE_PIECE_BOOKMARK.chapterCeiling },
]

/** Whether a fruit's page sends a log at the last bookmark of either unit. */
function logged(id: string): boolean {
  return LAST.some((bookmark) => logAt(id, bookmark, 'en') !== undefined)
}

describe('the fruit logs', () => {
  it('are the ones listed above, in the order the story names them', () => {
    expect(fruits.map(({ id }) => id).filter((id) => logged(id))).toStrictEqual(
      LOGGED.map(({ id }) => id),
    )
  })
})
