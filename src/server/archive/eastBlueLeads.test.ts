import { describe, expect, it } from 'vitest'

import {
  chapterAtEpisode,
  episodeAtChapter,
} from '~/data/series/one-piece/chapter-table'
import type { Bookmark } from '~/lib/progress/episode'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

/**
 * The dated steps the East Blue leads' chronicles moved or corrected (#2128),
 * each with the gate its pin opens it at.
 */
const STEPS = [
  { owner: 'don-krieg', en: 'Defeated, fled', episode: 29, chapter: 67 },
  { owner: 'helmeppo', en: 'Marines, sergeant', episode: 314, chapter: 432 },
]

describe('the East Blue leads’ dated steps', () => {
  it.each(STEPS)(
    'opens $owner’s “$en” at episode $episode and chapter $chapter',
    ({ chapter, en, episode, owner }) => {
      const step = archive
        .datedOf(recordIn(archive, owner), 'affiliation')
        .find((entry) => entry.value.en === en)

      expect(step?.gate).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )

  it('catches Hatchan at 386/491 and frees him at 388/493', () => {
    expect(
      archive
        .datedOf(recordIn(archive, 'hatchan'), 'status')
        .map(({ gate, value }) => [
          value,
          gate.revealedAtEpisode,
          gate.revealedAtChapter,
        ]),
    ).toStrictEqual([
      ['alive', 31, 74],
      ['captured', 386, 491],
      ['alive', 388, 493],
    ])
  })

  it('tells Helmeppo’s Reverie rescue no earlier than both ranks it names', () => {
    const story = archive
      .datedOf(recordIn(archive, 'helmeppo'), 'chronicle')
      .find(({ value }) => value.title.en === 'Lieutenant commander')
    const rank = (owner: string, en: string): number | undefined =>
      archive
        .datedOf(recordIn(archive, owner), 'affiliation')
        .find((entry) => entry.value.en === en)?.gate.revealedAtChapter

    expect(story?.gate.revealedAtChapter).toBeGreaterThanOrEqual(
      Math.max(
        rank('helmeppo', 'Marines, lieutenant commander') ?? Infinity,
        rank('koby', 'Marines, captain') ?? Infinity,
      ),
    )
  })

  it('moves episode 14 to chapter 34 and chapter 33 back to episode 13', () => {
    // Kaya’s 14/34 story is the only pin here that moves the table.
    expect([chapterAtEpisode(14), episodeAtChapter(33)]).toStrictEqual([34, 13])
  })
})

function at(unit: 'chapter' | 'episode', count: number): Bookmark {
  return unit === 'episode' ?
      { mode: 'episode', episode: count }
    : { mode: 'chapter', chapter: count }
}

describe('the East Blue dossier facts checked in #2151', () => {
  it.each([
    ['episode', 23],
    ['chapter', 47],
  ] as const)('calls Zeff Red Leg from %s %i, not before', (unit, gate) => {
    const epithet = (count: number): string | undefined =>
      archive.latestOf(
        readerFor(archive, at(unit, count), 'en'),
        recordIn(archive, 'zeff'),
        'epithet',
      )?.en

    expect(epithet(gate - 1)).toBeUndefined()
    expect(epithet(gate)).toBe('Red Leg')
  })

  it('tells Koby’s trip to headquarters at episode 68 and chapter 113', () => {
    const story = archive
      .datedOf(recordIn(archive, 'koby'), 'chronicle')
      .find(({ value }) => value.title.en === 'Taken under his wing')

    expect(story?.gate).toMatchObject({
      revealedAtEpisode: 68,
      revealedAtChapter: 113,
    })
  })

  it('tells Jango’s enlistment at chapter 172 (manga only) and 128/214', () => {
    const gates = archive
      .datedOf(recordIn(archive, 'jango'), 'chronicle')
      .filter(({ gate }) => gate.revealedAtEpisode === 128)
      .map(({ gate }) => gate)

    expect(gates).toStrictEqual([
      { revealedAtEpisode: 128, revealedAtChapter: 172, source: 'chapter' },
      { revealedAtEpisode: 128, revealedAtChapter: 214 },
    ])
  })
})
