import { describe, expect, it } from 'vitest'

import type { DRAWINGS } from '~/data/series/game-of-thrones/art'
import { season8 } from '~/data/series/game-of-thrones/records/season-8'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { LOADED_SERIES } from '~/test/series'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 8 tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each season-8 record of the aftermath, by its show gate, as filed (#2655),
 * with its opening role, affiliation and status (`opens`). Every one is the
 * show's alone: chapter 344 only orders it. Ebrose opens at "The Iron Throne"
 * (73), where Sam names him at the small council; he was seen, unnamed, from
 * "Dragonstone" (61).
 */
const RECORDS: {
  affiliation: Text
  episode: number
  id: keyof typeof DRAWINGS
  opens: CharacterStatus
  role: Text
}[] = [
  {
    id: 'ebrose',
    episode: 73,
    opens: 'alive',
    role: {
      en: 'Archmaester of the Citadel',
      it: 'Arcimaestro della Cittadella',
    },
    affiliation: { en: 'The Citadel', it: 'Cittadella' },
  },
]

/**
 * Every season-8 character, across the cast groups (#2636): King's Landing
 * (#2647), the road south and the fall (#2651) and the aftermath (#2655).
 * Winterfell before the battle (#2639) and the Long Night (#2643) file
 * none. A group that files a character adds it here.
 */
const SEASON_8_CHARACTERS = ['alanna', 'ebrose', 'eddie', 'martha']

/** The chapter that only orders every season-8 record (#852, #2631). */
const ORDER = 344

/** The eighth stage's last episode, the show's last (#2631). */
const EDGE = 73

/** A reader at this count of this unit, in this locale. */
function reader(unit: Unit, count: number, locale: Locale = 'en'): Reader {
  const bookmark: Bookmark =
    unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }

  return readerFor(archive, bookmark, locale)
}

/** Each record in each locale. */
const GATES = RECORDS.flatMap((record) =>
  LOCALES.map((locale) => ({ ...record, locale })),
)

const byText = (a: string, b: string): number => a.localeCompare(b)

function opened(id: string, view: Reader): boolean {
  const page = characterPage(id, view)
  return page !== undefined && 'detail' in page && page.detail.slot.open
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

describe('the eighth season’s aftermath', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season8.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

  it('files no season-8 character a group has not listed', () => {
    expect(
      season8.entries
        .filter(({ kind }) => kind === 'character')
        .map(({ id }) => id)
        .toSorted(byText),
    ).toStrictEqual(SEASON_8_CHARACTERS)
  })

  it.each(RECORDS)('files $id as the show’s alone', ({ id }) => {
    const record = character(id)

    expect(record.source).toBe('episode')
    expect(record.revealedAtChapter).toBe(ORDER)
  })

  it.each(GATES)(
    'opens $id at its named scene, episode $episode, in $locale',
    ({ id, episode, locale }) => {
      expect(opened(id, reader('episode', episode, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one episode before it in $locale',
    ({ id, episode, locale }) => {
      expect(opened(id, reader('episode', episode - 1, locale))).toBe(false)
    },
  )

  it.each(GATES)(
    'draws $id at its gate in $locale, and not one episode before',
    ({ id, episode, locale }) => {
      const strokes = JSON.stringify(
        drawingOf(character(id), reader('episode', episode, locale)).strokes,
      )
      const page = (count: number): string =>
        JSON.stringify(
          characterPage(id, reader('episode', count, locale)) ?? null,
        )

      expect(page(episode - 1)).not.toContain(strokes)
      expect(page(episode)).toContain(strokes)
    },
  )

  it.each(RECORDS)('never opens $id to a reader of the books', ({ id }) => {
    expect(opened(id, reader('chapter', ORDER))).toBe(false)
    expect(opened(id, reader('chapter', archive.series.chapterCeiling))).toBe(
      false,
    )
  })

  it.each(RECORDS)('keeps $id open to the stage’s edge', ({ id }) => {
    expect(opened(id, reader('episode', EDGE))).toBe(true)
  })
})

/** A dated step, as a timeline files it. */
interface WhenOfOptions {
  chapter?: number | undefined
  episode: number
  source?: undefined | Unit
}

/** When a step is told: episode, chapter and medium. */
interface WhenOfResult {
  at: number
  chapter: number | undefined
  source: undefined | Unit
}

/** When each step of a timeline is told. */
function whenOf(
  timeline: undefined | WhenOfOptions[],
): undefined | WhenOfResult[] {
  return timeline?.map(({ episode, chapter, source }) => ({
    at: episode,
    chapter,
    source,
  }))
}

describe('the new records’ status', () => {
  it.each(RECORDS)('$id is $opens at its gate', ({ id, episode, opens }) => {
    expect(
      archive.latestOf(reader('episode', episode), character(id), 'status'),
    ).toBe(opens)
  })

  // Each record's status and affiliation open with it, at its gate, the
  // show's alone, and change nowhere after it.
  it.each(RECORDS)(
    'files $id’s status and affiliation once, at its gate',
    ({ id, episode }) => {
      const dossier = archive.dossierOf(character(id))
      const gate = [{ at: episode, chapter: ORDER, source: 'episode' }]

      expect(whenOf(dossier?.status)).toStrictEqual(gate)
      expect(whenOf(dossier?.affiliation)).toStrictEqual(gate)
    },
  )
})

/** Whether this record's page for this reader names this whole string. */
function shows(id: string, view: Reader, text: string): boolean {
  // A page names a role as a whole string of its own.
  return JSON.stringify(characterPage(id, view) ?? null).includes(
    JSON.stringify(text),
  )
}

describe('the new records at their gates', () => {
  it.each(GATES)(
    '$id opens with its role and affiliation in $locale, not one episode before',
    ({ id, episode, locale, role, affiliation }) => {
      const view = reader('episode', episode, locale)

      expect(shows(id, view, role[locale])).toBe(true)
      expect(
        shows(id, reader('episode', episode - 1, locale), role[locale]),
      ).toBe(false)
      expect(
        archive.latestOf(view, character(id), 'affiliation'),
      ).toStrictEqual(affiliation)
    },
  )
})

describe('the season’s leads', () => {
  it('lists the leads of the aftermath', () => {
    // Jon, Daenerys and Arya, whose scenes the episode also tells, are the
    // earlier groups' leads (#2639, #2643).
    expect(archive.leads['season-8']).toStrictEqual(
      expect.arrayContaining(['bran-stark', 'tyrion-lannister', 'sansa-stark']),
    )
  })
})
