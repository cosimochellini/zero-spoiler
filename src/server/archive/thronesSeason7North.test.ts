import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season7 } from '~/data/series/game-of-thrones/records/season-7'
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
  throw new Error('Season 7 tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each season-7 record of Winterfell and the North, by its show gate, as
 * filed (#2561), with its opening role, affiliation and status (`opens`).
 * Every one is the show's alone: chapter 344 only orders it.
 */
const RECORDS: {
  affiliation: Text
  episode: number
  id: keyof typeof DRAWINGS
  opens: CharacterStatus
  role: Text
}[] = [
  {
    id: 'ned-umber',
    episode: 61,
    opens: 'alive',
    role: { en: 'Lord of Last Hearth', it: 'Lord dell’Ultimo Focolare' },
    affiliation: { en: 'House Umber', it: 'Casa Umber' },
  },
  {
    id: 'lyanna-stark',
    episode: 67,
    opens: 'deceased',
    role: {
      en: 'Eddard Stark’s sister, wife of Rhaegar Targaryen',
      it: 'Sorella di Eddard Stark, sposa di Rhaegar Targaryen',
    },
    affiliation: { en: 'House Stark', it: 'Casa Stark' },
  },
  {
    id: 'rhaegar-targaryen',
    episode: 67,
    opens: 'deceased',
    role: { en: 'Prince of House Targaryen', it: 'Principe di Casa Targaryen' },
    affiliation: { en: 'House Targaryen', it: 'Casa Targaryen' },
  },
]

/** The chapter that only orders every season-7 record (#852, #2548). */
const ORDER = 344

/** The seventh stage's last episode (#2548). */
const EDGE = 67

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

describe('the seventh season’s Winterfell and North cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season7.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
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

  it.each(RECORDS)('opens $id by the stage’s edge', ({ id }) => {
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

/** The records whose deaths season 8 files after the stage's edge (#2633). */
const DIE_LATER = new Set<string>(['ned-umber'])

/**
 * The steps of a timeline that count for this stage: those told by the
 * stage's edge for a record season 8 kills, every step for the rest.
 */
function byEdge(
  id: string,
  steps: undefined | WhenOfResult[],
): undefined | WhenOfResult[] {
  return DIE_LATER.has(id) ? steps?.filter(({ at }) => at <= EDGE) : steps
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

  // Each record's status and affiliation open with it: one step each, at
  // its gate, the show's alone, and none after it by the stage's edge. Ned
  // Umber's death is season 8's (#2633).
  it.each(RECORDS)(
    'files $id’s status and affiliation at its gate',
    ({ id, episode }) => {
      const dossier = archive.dossierOf(character(id))
      const gate = { at: episode, chapter: ORDER, source: 'episode' }

      expect([
        byEdge(id, whenOf(dossier?.status)),
        byEdge(id, whenOf(dossier?.affiliation)),
      ]).toStrictEqual([[gate], [gate]])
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

describe('the names said before a record opens', () => {
  // Lyanna Mormont's record no longer drops "Lyanna": the word is in two
  // characters' names now, so it says neither (#2561).
  it('drops no short name of Lyanna Mormont', () => {
    expect(character('lyanna-mormont').shortNames).toBeUndefined()
  })

  it('keeps Ned Umber’s "Ned" for Eddard Stark', () => {
    expect(character('ned-umber').shortNames?.drop).toStrictEqual(['Ned'])
  })

  it.each([
    { id: 'lyanna-stark', said: 1 },
    { id: 'rhaegar-targaryen', said: 1 },
  ])('lets texts say $id’s name from episode $said', ({ id, said }) => {
    expect(character(id).nameSaidAt).toBe(said)
  })
})

describe('the season’s leads', () => {
  it('lists the leads of Winterfell and the North', () => {
    expect(archive.leads['season-7']).toStrictEqual(
      expect.arrayContaining([
        'sansa-stark',
        'arya-stark',
        'bran-stark',
        'petyr-baelish',
      ]),
    )
  })
})

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#2562).
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== id && strokes === DRAWINGS[id])
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  // None of them changes how they look by the stage's edge: Ned Umber's
  // death is season 8's (#2562, #2633).
  it.each(RECORDS)(
    'keeps $id’s first drawing to the stage’s edge',
    ({ id }) => {
      expect(
        (DIE_LATER.has(id) ?
          REDRAWINGS[id]?.filter(({ episode }) => episode <= EDGE)
        : REDRAWINGS[id]) ?? [],
      ).toStrictEqual([])
      expect(
        drawingOf(character(id), reader('episode', EDGE)).strokes,
      ).toStrictEqual(DRAWINGS[id])
    },
  )
})
