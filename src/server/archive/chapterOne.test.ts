import { describe, expect, it } from 'vitest'

import { chapterOne } from '~/data/series/hunter-x-hunter/records/chapter-one'
import { LOCALES } from '~/i18n/locales'
import { opened, recordIds, stageMissedAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { characterPage, shelvesPage } from './pages.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('hunter-x-hunter')
const IDS = ['kite', 'kon']
const CASES = LOCALES.flatMap((locale) => IDS.map((id) => ({ id, locale })))

describe('Chapter one’s records', () => {
  it('files exactly these records', () => {
    expect(recordIds(chapterOne.entries)).toStrictEqual(
      recordIds(IDS.map((id) => ({ id }))),
    )
  })
})

function shelfContaining(id: string, reader: Reader): unknown {
  return shelvesPage(reader).find((candidate) =>
    candidate.open.some((character) => character.id === id),
  )?.arc
}

describe.each(CASES)('$id in $locale', ({ id, locale }) => {
  it('uses the reader’s source to choose the heading and opens its pinned facts', () => {
    const manga = readerFor(archive, { mode: 'chapter', chapter: 1 }, locale)
    const anime = readerFor(archive, { mode: 'episode', episode: 76 }, locale)
    for (const [reader, arc] of [
      [manga, 'hunter-exam-arc'],
      [anime, 'chimera-ant-arc'],
    ] as const) {
      expect(shelfContaining(id, reader)).toMatchObject({
        open: true,
        record: { id: arc },
      })

      expect(opened(id, reader)).toBe(true)
      expect(characterPage(id, reader)?.detail.log).not.toBeNull()
    }
  })

  it('keeps the record and its drawing covered at episode 75 and without progress', () => {
    for (const bookmark of [null, { mode: 'episode', episode: 75 }] as const) {
      const reader = readerFor(archive, bookmark, locale)

      expect(opened(id, reader)).toBe(false)
      expect(characterPage(id, reader)?.detail.log).toBeNull()
    }
  })
})

/** A dated entry, as far as `waitsForGing` reads it. */
interface GingEntry {
  source?: string
  value: unknown
}

/** A relationship's target, as far as `waitsForGing` reads it. */
interface RelationTarget {
  character?: string
}

/**
 * Kite's manga selection waits for Ging's record (chapter 66); being
 * unanchored, it vouches for no pair either. Anime readers have Ging already.
 */
function waitsForGing(field: string, { source, value }: GingEntry): boolean {
  return (
    field === 'relationships'
    && source === 'chapter'
    && Array.isArray(value)
    && value.some(
      (relation: RelationTarget) => relation.character === 'ging-freecss',
    )
  )
}

const CHRONICLE_CHAPTERS: Record<number, number> = {
  76: 1,
  77: 186,
  80: 190,
  82: 194,
  83: 196,
  85: 199,
  95: 222,
  136: 316,
  147: 337,
}

/** Kite's later stages: Crazy Slots, his death and his return (#1325). */
const STAGE_CHAPTERS: Record<number, number> = { 82: 193, 85: 199, 136: 316 }

/**
 * Kite's Nen (#2095): the anime shows Crazy Slots at episode 76, the manga
 * his aura at chapter 192 and Crazy Slots at 193; Silent Waltz at 83/196.
 */
const NEN_CHAPTERS: Partial<Record<string, Record<number, number>>> = {
  nen: { 76: 192 },
  ability: { 76: 193, 83: 196 },
}

/** The pinned chapter of a Nen entry or a drawing stage at this episode. */
function laterChapter(field: string, episode: number): number | undefined {
  return NEN_CHAPTERS[field]?.[episode] ?? STAGE_CHAPTERS[episode]
}

/** A dated entry with the episode it is filed at. */
interface EpisodeEntry extends GingEntry {
  episode: number
}

function expectedChapter(
  field: Parameters<typeof waitsForGing>[0],
  entry: EpisodeEntry,
): number {
  // Chimera Ant: the survey at 77/186, and Kite's death and the Neferpitou
  // row at 85/199 (#1020, #1021).
  if (field === 'affiliation' && entry.episode === 77) {
    return 186
  }
  if (field === 'role' && entry.episode === 93) {
    return 217
  }
  return (
    laterChapter(field, entry.episode) ?? (waitsForGing(field, entry) ? 66 : 1)
  )
}

describe('chapter-one pins', () => {
  it.each(IDS)(
    'pins every %s fact and excludes the reordered conversion anchor',
    (id) => {
      const record = archive.getCharacter(id)
      const timelines = archive.timelines.filter(
        (timeline) => timeline.owner.id === id,
      )

      expect(record?.unanchored).toBe(true)
      expect(record?.revealedAtChapter).toBe(1)
      expect(record?.revealedAtEpisode).toBe(76)
      expect(timelines.length).toBeGreaterThan(0)

      for (const { field, timeline } of timelines) {
        for (const entry of timeline) {
          expect(entry.chapter).toBe(
            field === 'chronicle' ?
              CHRONICLE_CHAPTERS[entry.episode]
            : expectedChapter(field, entry),
          )
        }
      }
    },
  )

  it('does not advance chapter one into the later anime', () => {
    expect(archive.chapterAtEpisode(76)).toBeGreaterThan(43)
  })
})

describe('a reordered character beside a source-only arc', () => {
  const first = archive.arcs.find(({ id }) => id === 'hunter-exam-arc')
  const character = archive.getCharacter('kite')
  if (first === undefined || character === undefined) {
    throw new Error('Missing chapter-one shelf fixture')
  }

  it('chooses an earlier heading the manga actually tells', () => {
    const unavailable = {
      ...first,
      id: 'anime-only-bridge',
      source: 'episode' as const,
    }
    const future = { ...first, id: 'future-heading', revealedAtChapter: 50 }
    const fixture = {
      ...archive,
      arcs: [first, unavailable, future],
      characters: [character],
      bookSections: [{ arc: future, characters: [character] }],
    }
    const reader = readerFor(fixture, { mode: 'chapter', chapter: 1 }, 'en')

    expect(reader.archive.bookSections).toStrictEqual([
      { arc: first, characters: [character] },
    ])
  })
})

// Crazy Slots' carbine, then the return, which both media show: each changes
// the drawing at its pair, never one step before (#1325).
describe('Kite’s later stages', () => {
  it.each([
    { episode: 82, chapter: 193 },
    { episode: 136, chapter: 316 },
  ])('changes Kite’s drawing at $episode / $chapter', (stage) => {
    expect(stageMissedAt(archive, 'kite', stage)).toStrictEqual([])
  })
})
