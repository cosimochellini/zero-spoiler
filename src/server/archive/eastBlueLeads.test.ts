import { describe, expect, it } from 'vitest'

import {
  chapterAtEpisode,
  episodeAtChapter,
} from '~/data/series/one-piece/chapter-table'
import type { LocalizedText } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { Gated } from '~/lib/progress/spoiler'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

/**
 * The dated steps the East Blue leads' chronicles moved or corrected (#2128),
 * each with the gate its pin opens it at.
 */
const STEPS = [
  {
    owner: 'don-krieg',
    en: 'Krieg Pirates, admiral; defeated, fled',
    episode: 29,
    chapter: 67,
  },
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

  it('catches Hatchan at 386/492 and frees him at 388/493', () => {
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
      ['captured', 386, 492],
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

/** The gate of one chronicle story, found by its English title. */
function storyGate(owner: string, title: string): Gated | undefined {
  return archive
    .datedOf(recordIn(archive, owner), 'chronicle')
    .find(({ value }) => value.title.en === title)?.gate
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

  it('tells Koby’s trip to headquarters at 68/113, in both media', () => {
    expect(storyGate('koby', 'Taken under his wing')).toStrictEqual({
      revealedAtEpisode: 68,
      revealedAtChapter: 113,
    })
  })

  it.each([
    {
      title: 'From the gallows to the Marines',
      gate: {
        revealedAtEpisode: 128,
        revealedAtChapter: 172,
        source: 'chapter',
      },
    },
    {
      title: 'In Marine uniform',
      gate: { revealedAtEpisode: 128, revealedAtChapter: 214 },
    },
  ])('tells Jango’s “$title” at its pin and source', ({ gate, title }) => {
    expect(storyGate('jango', title)).toStrictEqual(gate)
  })
})

describe('the pin moved by the #2270 re-check', () => {
  // The boys leave Usopp to face the strangers in chapter 23 (Chapter_23);
  // without the pin, episode 9 would give 25.
  it('tells Ninjin, Piiman and Tamanegi’s first story at 9/23', () => {
    expect(
      storyGate('ninjin-piiman-and-tamanegi', 'The pirates are coming'),
    ).toStrictEqual({ revealedAtEpisode: 9, revealedAtChapter: 23 })
  })
})

/** The stories under one English title that a reader has reached. */
function told(
  owner: string,
  title: string,
  bookmark: Bookmark,
): LocalizedText[] {
  return archive
    .reachedOf(
      readerFor(archive, bookmark, 'en'),
      recordIn(archive, owner),
      'chronicle',
    )
    .filter(({ value }) => value.title.en === title)
    .map(({ value }) => value.body)
}

/** What each reached story of the rock tells, English then Italian. */
const rock = (bookmark: Bookmark): string[][] =>
  told('sanji', 'The rock, and Zeff’s leg', bookmark).map(
    ({ en, it: italian }) =>
      [
        en.includes('cut it off with a chain') ? 'chain' : '',
        en.includes('his own leg and eating it') ? 'eaten' : '',
        italian.includes('tranciarsela con una catena') ? 'chain' : '',
        italian.includes('tagliandosi una gamba e mangiandola') ? 'eaten' : '',
      ].filter((way) => way !== ''),
  )

describe('the stories #2009 pins or tells once a medium', () => {
  it.each([
    {
      owner: 'charlotte-linlin',
      title: 'No memory, a craving for oshiruko',
      ep: 946,
      ch: 947,
    },
    { owner: 'helmeppo', title: 'Lieutenant commander', ep: 879, ch: 903 },
  ])('tells $owner’s “$title” at $ep / $ch', ({ ch, ep, owner, title }) => {
    expect(told(owner, title, at('episode', ep - 1))).toHaveLength(0)
    expect(told(owner, title, at('episode', ep))).toHaveLength(1)
    expect(told(owner, title, at('chapter', ch - 1))).toHaveLength(0)
    expect(told(owner, title, at('chapter', ch))).toHaveLength(1)
  })

  it('tells how Zeff loses his leg as each medium does', () => {
    expect(rock(at('episode', 25))).toStrictEqual([])
    expect(rock(at('episode', 26))).toStrictEqual([['chain', 'chain']])
    expect(rock(at('chapter', 57))).toStrictEqual([])
    expect(rock(at('chapter', 58))).toStrictEqual([['eaten', 'eaten']])
    expect(rock(null)).toStrictEqual([])
  })
})
