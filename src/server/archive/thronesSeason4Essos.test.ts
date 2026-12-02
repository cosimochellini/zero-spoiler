import { describe, expect, it } from 'vitest'

import { season4 } from '~/data/series/game-of-thrones/records/season-4'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { LOADED_SERIES } from '~/test/series'

import { characterPage } from './pages.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 4 tests require Game of Thrones')
}
const { archive } = series

/**
 * Each season-4 Essos and Meereen record's gate in each medium, as filed
 * (#1754), with the status it opens with; `source` for one medium, whose
 * other number only orders the record.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: string
  opensAs: CharacterStatus
  source?: 'chapter' | 'episode'
}[] = [
  {
    id: 'oznak-zo-pahl',
    episode: 33,
    chapter: 201,
    source: 'chapter',
    opensAs: 'deceased',
  },
]

/**
 * Every role or affiliation step the fourth stage's Essos and Meereen group
 * adds to a character an earlier stage filed, by its English text; `source`
 * for a step one medium alone tells.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  {
    id: 'daenerys-targaryen',
    en: 'Queen ruling Meereen',
    episode: 35,
    chapter: 215,
  },
  {
    id: 'jorah-mormont',
    en: 'Knight banished by Daenerys',
    episode: 38,
    chapter: 215,
  },
  {
    id: 'arstan-whitebeard',
    en: 'Ser Barristan Selmy, who came to Daenerys under a false name',
    episode: 21,
    chapter: 201,
    source: 'chapter',
  },
]

/**
 * Barristan's books-only role and affiliation at Daenerys VI. The show's
 * same texts open at episode 23, so only a book reader sees them change here.
 */
const BOOK_SERVICE = {
  id: 'barristan-selmy',
  chapter: 215,
  role: 'Knight in Daenerys’s service',
  affiliation: 'Daenerys Targaryen’s service',
} as const

type Unit = 'chapter' | 'episode'
const UNITS: Unit[] = ['episode', 'chapter']

function at(unit: Unit, count: number): Bookmark {
  return unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

/** A reader at this count of this unit, in this locale. */
function reader(unit: Unit, count: number, locale: Locale = 'en'): Reader {
  return readerFor(archive, at(unit, count), locale)
}

/** The reader of the other medium at its last count. */
function otherAtTheEnd(source: Unit): Reader {
  return source === 'episode' ?
      reader('chapter', archive.series.chapterCeiling)
    : reader('episode', archive.series.episodeCeiling)
}

/** Each record in each locale and in each unit that tells it, at its gate. */
const GATES = RECORDS.flatMap((record) =>
  LOCALES.flatMap((locale) =>
    UNITS.filter((unit) => (record.source ?? unit) === unit).map((unit) => ({
      id: record.id,
      gate: unit === 'chapter' ? record.chapter : record.episode,
      locale,
      unit,
    })),
  ),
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

/** Whether this character's page, for this reader, prints this exact text. */
function prints(id: string, view: Reader, text: string): boolean {
  // A page names a role or an affiliation as a whole string of its own.
  return JSON.stringify(characterPage(id, view) ?? null).includes(
    JSON.stringify(text),
  )
}

describe('the fourth season’s Essos and Meereen cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season4.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

  it.each(GATES)(
    'opens $id at its named scene by $unit in $locale',
    ({ id, gate, locale, unit }) => {
      expect(opened(id, reader(unit, gate, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one $unit before it in $locale',
    ({ id, gate, locale, unit }) => {
      expect(opened(id, reader(unit, gate - 1, locale))).toBe(false)
    },
  )

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(opened(id, otherAtTheEnd(source))).toBe(false)
    },
  )
})

describe('the new records’ status', () => {
  it.each(
    RECORDS.flatMap((record) =>
      UNITS.filter((unit) => (record.source ?? unit) === unit).map((unit) => ({
        ...record,
        unit,
      })),
    ),
  )(
    '$id is $opensAs at its $unit gate',
    ({ id, episode, chapter, opensAs, unit }) => {
      const gate = unit === 'chapter' ? chapter : episode

      expect(
        archive.latestOf(reader(unit, gate), character(id), 'status'),
      ).toBe(opensAs)
    },
  )
})

describe.each(
  STEPS.flatMap((step) =>
    UNITS.filter((unit) => (step.source ?? unit) === unit).map((unit) => ({
      ...step,
      unit,
    })),
  ),
)('$id: “$en” by $unit', ({ id, en, episode, chapter, unit }) => {
  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? chapter : episode

    expect(prints(id, reader(unit, pin - 1), en)).toBe(false)
    expect(prints(id, reader(unit, pin), en)).toBe(true)
  })
})

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” to a reader of the other medium',
    ({ id, en, source = 'episode' }) => {
      expect(prints(id, otherAtTheEnd(source), en)).toBe(false)
    },
  )

  it('keeps Arstan Whitebeard’s squire role up to the chapter before', () => {
    const before = reader('chapter', 200)

    expect(prints('arstan-whitebeard', before, 'Strong Belwas’s squire')).toBe(
      true,
    )
    expect(prints('arstan-whitebeard', before, 'Ser Barristan Selmy')).toBe(
      false,
    )
  })
})

describe('Barristan Selmy’s service in the books', () => {
  const { id, chapter, role, affiliation } = BOOK_SERVICE

  it.each([role, affiliation])(
    'prints “%s” at chapter 215, not one before',
    (text) => {
      expect(prints(id, reader('chapter', chapter - 1), text)).toBe(false)
      expect(prints(id, reader('chapter', chapter), text)).toBe(true)
    },
  )

  it('keeps the show’s earlier steps where they were', () => {
    expect(prints(id, reader('episode', 23), role)).toBe(true)
  })
})

describe('the season’s leads', () => {
  it('lists the Essos and Meereen leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining(['daenerys-targaryen', 'jorah-mormont']),
    )
  })
})
