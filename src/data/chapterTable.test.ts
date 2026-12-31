import { describe, expect, it, vi } from 'vitest'

import {
  type ChapterTable,
  chapterTable,
  type TableSource,
  vouches,
} from './chapterTable'
import type { Entity } from './types'

// Every table a series builds goes through here, so the test reads each one's
// real source: the same inputs `chapter-table.ts` and `sagaArchive` pass.
vi.mock(import('./chapterTable'), async (importOriginal) => {
  const real = await importOriginal()
  return {
    ...real,
    chapterTable: vi.fn<typeof real.chapterTable>(real.chapterTable),
  }
})

/** What a table answers, read off by `answers`. */
type Lookups = Pick<ChapterTable, 'chapterAtEpisode' | 'episodeAtChapter'>

/** Every answer a table gives, from a step below its range to a step past. */
interface Answers {
  chapterAt: number[]
  episodeAt: number[]
}

/**
 * The table as it was built before #2215, one pass over every pair per
 * chapter and one search over the chapters per episode: the reference the
 * sweep must match exactly.
 */
function reference({
  anchors,
  chapterCeiling,
  episodeCeiling,
  records,
}: TableSource): Lookups {
  const vouched = records.filter((entity) => vouches(entity))
  const episodeAt = Array.from({ length: chapterCeiling + 1 }, (_, chapter) => {
    let latestReached = 0
    let firstUnreached = Infinity
    for (const [episode, anchored] of anchors) {
      if (anchored > chapter) {
        firstUnreached = Math.min(firstUnreached, episode)
      }
    }
    for (const entity of vouched) {
      if (entity.revealedAtChapter <= chapter) {
        latestReached = Math.max(latestReached, entity.revealedAtEpisode)
      } else {
        firstUnreached = Math.min(firstUnreached, entity.revealedAtEpisode)
      }
    }

    return Math.max(0, Math.min(latestReached, firstUnreached - 1))
  })
  const chapterAt = Array.from({ length: episodeCeiling + 1 }, (_, episode) => {
    const chapter = episodeAt.findIndex(
      (reached, at) => at >= 1 && reached >= episode,
    )

    return chapter === -1 ? chapterCeiling + 1 : chapter
  })

  return {
    chapterAtEpisode: (episode) =>
      chapterAt[Math.max(episode, 0)] ?? chapterCeiling + 1,
    episodeAtChapter: (chapter) =>
      episodeAt[Math.min(Math.max(chapter, 0), chapterCeiling)] ?? 0,
  }
}

/** Every answer a table gives for this source. */
function answers(
  table: Lookups,
  { chapterCeiling, episodeCeiling }: TableSource,
): Answers {
  return {
    chapterAt: Array.from({ length: episodeCeiling + 3 }, (_, at) =>
      table.chapterAtEpisode(at - 1),
    ),
    episodeAt: Array.from({ length: chapterCeiling + 3 }, (_, at) =>
      table.episodeAtChapter(at - 1),
    ),
  }
}

/** A record of a fixture series, filed at one episode and one chapter. */
function record(
  revealedAtEpisode: number,
  revealedAtChapter: number,
  extra: Pick<Entity, 'source' | 'unanchored' | 'untold'> = {},
): Entity {
  const text = { en: 'x', it: 'x' }

  return {
    id: [revealedAtEpisode, revealedAtChapter].join('-'),
    kind: 'character',
    name: text,
    revealedAtChapter,
    revealedAtEpisode,
    summary: text,
    visual: { art: 'x', tint: 'yellow' },
    ...extra,
  }
}

describe('chapterTable', () => {
  it.each([
    ['one-piece', async () => import('./series/one-piece/chapter-table')],
    ['hunter-x-hunter', async () => import('./series/hunter-x-hunter/archive')],
    ['game-of-thrones', async () => import('./series/game-of-thrones/archive')],
  ])("answers as one pass per chapter did on %s's source", async (_, load) => {
    const built = vi.mocked(chapterTable)
    const before = built.mock.calls.length
    await load()
    const sources = built.mock.calls.slice(before).map(([source]) => source)

    expect(sources).toHaveLength(1)
    for (const source of sources) {
      expect(source.records.length).toBeGreaterThan(100)
      expect(source.anchors.length).toBeGreaterThan(10)
      expect(answers(chapterTable(source), source)).toStrictEqual(
        answers(reference(source), source),
      )
    }
  })

  it.each<[string, TableSource]>([
    [
      'no records',
      { anchors: [], chapterCeiling: 5, episodeCeiling: 5, records: [] },
    ],
    [
      'a zero ceiling',
      {
        anchors: [[1, 0]],
        chapterCeiling: 0,
        episodeCeiling: 0,
        records: [record(1, 0)],
      },
    ],
    [
      'an anime that reorders the manga',
      {
        anchors: [[2, 3]],
        chapterCeiling: 6,
        episodeCeiling: 6,
        records: [record(4, 1), record(2, 3), record(5, 4)],
      },
    ],
    [
      'a chapter between two chapters',
      {
        anchors: [[2, 1.5]],
        chapterCeiling: 4,
        episodeCeiling: 4,
        records: [record(1, 1), record(3, 2.5)],
      },
    ],
    [
      'pairs that do not vouch, past the ceilings or at chapter 0',
      {
        anchors: [
          [9, 50],
          [3, 0],
          [2, -3],
          [Infinity, 2],
        ],
        chapterCeiling: 8,
        episodeCeiling: 6,
        records: [
          record(2, 1, { source: 'episode' }),
          record(3, 2, { unanchored: true }),
          record(20, 3),
          record(4, 9),
          record(1, 0),
          record(7, -1),
          record(5, Infinity),
          record(6, 2.5),
        ],
      },
    ],
  ])('answers as one pass per chapter did on %s', (_, source) => {
    expect(answers(chapterTable(source), source)).toStrictEqual(
      answers(reference(source), source),
    )
  })

  it('keeps the one source an entry or its record is untold by, and refuses two', () => {
    const { gateOf } = chapterTable({
      anchors: [],
      chapterCeiling: 5,
      episodeCeiling: 5,
      records: [],
    })
    const plain = record(1, 1)
    const unshown = record(1, 1, { untold: 'episode' })
    const entry = { chapter: 2, episode: 2, value: null }

    expect(gateOf(entry, plain).untold).toBeUndefined()
    expect(gateOf(entry, unshown).untold).toBe('episode')
    expect(gateOf({ ...entry, untold: 'chapter' }, plain).untold).toBe(
      'chapter',
    )
    expect(() => gateOf({ ...entry, untold: 'chapter' }, unshown)).toThrow(
      'untold by two different sources',
    )
  })

  it('refuses an entry the show has not told that gives no chapter', () => {
    const { gateOf } = chapterTable({
      anchors: [],
      chapterCeiling: 5,
      episodeCeiling: 5,
      records: [],
    })
    const entry = { episode: 2, untold: 'episode' as const, value: null }

    expect(() => gateOf(entry, record(1, 1))).toThrow('needs its own chapter')
    expect(() =>
      gateOf({ episode: 2, value: null }, record(1, 1, { untold: 'episode' })),
    ).toThrow('needs its own chapter')
    expect(
      gateOf({ ...entry, chapter: 3 }, record(1, 1)).revealedAtChapter,
    ).toBe(3)
  })

  it('answers as one pass per chapter did on random sources', () => {
    // A fixed Lehmer generator (MINSTD), exact in doubles, so a failure
    // replays.
    let seed = 2215
    const next = (below: number): number => {
      seed = (seed * 48_271) % 2_147_483_647
      return seed % below
    }
    for (let run = 0; run < 300; run += 1) {
      const chapterCeiling = next(30)
      const episodeCeiling = next(30)
      const pair = (): [number, number] => [next(40), next(40)]
      const source: TableSource = {
        anchors: Array.from({ length: next(6) }, pair),
        chapterCeiling,
        episodeCeiling,
        records: Array.from({ length: next(12) }, () => {
          const [episode, chapter] = pair()
          return record(episode, chapter, {
            ...(next(5) === 0 && { source: 'chapter' }),
            ...(next(7) === 0 && { unanchored: true }),
          })
        }),
      }

      expect(answers(chapterTable(source), source)).toStrictEqual(
        answers(reference(source), source),
      )
    }
  })
})
