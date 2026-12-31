import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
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
  throw new Error('Season 8 King’s Landing tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * The eighth stage's King's Landing records (#2647), season 8's first, by
 * their show gates, with each one's opening role, affiliation and status
 * (`opens`). Both are the show's alone: chapter 344 only orders them.
 * Eddie is named in Craya's speech in "Winterfell" (68); Alanna, a corpse
 * named on screen (#2601), by her husband in "The Bells" (72).
 */
const RECORDS: {
  affiliation: Text
  episode: number
  id: keyof typeof DRAWINGS
  opens: CharacterStatus
  role: Text
}[] = [
  {
    id: 'eddie',
    episode: 68,
    opens: 'alive',
    role: { en: 'Lannister soldier', it: 'Soldato dei Lannister' },
    affiliation: { en: 'House Lannister', it: 'Casa Lannister' },
  },
  {
    id: 'alanna',
    episode: 72,
    opens: 'deceased',
    role: {
      en: 'Commoner of King’s Landing',
      it: 'Popolana di Approdo del Re',
    },
    affiliation: { en: 'No house', it: 'Nessuna casata' },
  },
]

/** The chapter that only orders every show-only record past the books. */
const ORDER = 344

/** The eighth stage's last episode, the show's (#2631). */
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

describe('the eighth stage’s King’s Landing records', () => {
  it.each(RECORDS)('files $id in season 8’s module', ({ id }) => {
    expect(season8.entries.map((entry) => entry.id)).toContain(id)
  })

  it.each(RECORDS)('files $id as the show’s alone', ({ id }) => {
    const record = character(id)

    expect(record.source).toBe('episode')
    expect(record.revealedAtChapter).toBe(ORDER)
  })

  it.each(GATES)(
    'opens $id at its naming, episode $episode, in $locale',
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

  it.each(RECORDS)('opens $id to the show’s last episode', ({ id }) => {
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

/** Whether this record's page for this reader names this whole string. */
function shows(id: string, view: Reader, text: string): boolean {
  // A page names a role or a status as a whole string of its own.
  return JSON.stringify(characterPage(id, view) ?? null).includes(
    JSON.stringify(text),
  )
}

describe('the King’s Landing records’ steps', () => {
  it.each(GATES)(
    '$id is $opens at its gate in $locale',
    ({ id, episode, opens, locale }) => {
      expect(
        archive.latestOf(
          reader('episode', episode, locale),
          character(id),
          'status',
        ),
      ).toBe(opens)
    },
  )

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

  // Each status and affiliation opens with its record: one step, at its
  // gate, the show's alone, true to the stage's edge.
  it.each(RECORDS)(
    'files $id’s status and affiliation once, at its gate',
    ({ id, episode }) => {
      const dossier = archive.dossierOf(character(id))
      const gate = { at: episode, chapter: ORDER, source: 'episode' }

      expect(whenOf(dossier?.status)).toStrictEqual([gate])
      expect(whenOf(dossier?.affiliation)).toStrictEqual([gate])
    },
  )

  it.each(RECORDS)(
    'keeps $id $opens to the show’s last episode',
    ({ id, opens }) => {
      expect(
        archive.latestOf(reader('episode', EDGE), character(id), 'status'),
      ).toBe(opens)
    },
  )
})

describe('the season’s leads', () => {
  it('lists every cast group’s leads, King’s Landing’s last', () => {
    expect(archive.leads['season-8']).toStrictEqual([
      'jon-snow',
      'daenerys-targaryen',
      'jaime-lannister',
      'brienne-of-tarth',
      'arya-stark',
      'night-king',
      'cersei-lannister',
      'euron-greyjoy',
    ])
  })
})

describe('the King’s Landing records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== id && strokes === DRAWINGS[id])
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  // Neither changes after its gate: Eddie lives to the end, and Alanna
  // opens dead, so her first drawing is her last.
  it.each(RECORDS)('keeps $id’s first drawing to the edge', ({ id }) => {
    expect(REDRAWINGS[id]).toBeUndefined()
    expect(
      drawingOf(character(id), reader('episode', EDGE)).strokes,
    ).toStrictEqual(DRAWINGS[id])
  })
})
