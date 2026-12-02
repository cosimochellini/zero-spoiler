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

type Unit = 'chapter' | 'episode'
const UNITS: Unit[] = ['episode', 'chapter']

/**
 * Each season-4 Dreadfort record's gate in each medium and its status there,
 * as filed (#1753); `source` for one medium, whose other number only orders
 * the record. The book gates sit in A Dance with Dragons, past the stage
 * (#852).
 */
const RECORDS: {
  chapter: number
  episode: number
  id: string
  source?: Unit
  status: CharacterStatus
}[] = [
  {
    id: 'tansy',
    episode: 32,
    chapter: 284,
    source: 'episode',
    status: 'deceased',
  },
  { id: 'walda-frey', episode: 32, chapter: 304, status: 'alive' },
  { id: 'ralf-kenning', episode: 38, chapter: 292, status: 'deceased' },
]

/**
 * Every role step the group adds to a character an earlier stage filed, by
 * its text in each locale; `source` for a step one medium alone tells, whose
 * other number only orders it.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  it: string
  source?: Unit
}[] = [
  {
    id: 'ramsay-snow',
    en: 'Ramsay Bolton, Roose Bolton’s legitimised son',
    it: 'Ramsay Bolton, figlio legittimato di Roose Bolton',
    episode: 38,
    chapter: 216,
  },
  // The books tell it past the stage, in A Dance with Dragons (#852).
  {
    id: 'theon-greyjoy',
    en: 'Ramsay’s envoy to the ironborn at Moat Cailin',
    it: 'Inviato di Ramsay agli uomini di ferro di Moat Cailin',
    episode: 38,
    chapter: 292,
  },
  {
    id: 'myranda',
    en: 'Ramsay Snow’s lover',
    it: 'Amante di Ramsay Snow',
    episode: 32,
    chapter: 284,
    source: 'episode',
  },
]

/** Every affiliation step the group adds, each the show's alone. */
const AFFILIATION_STEPS = [
  { id: 'myranda', en: 'House Bolton', episode: 32, before: 'No allegiance' },
]

/** The name Theon's captor gives him, the group's one epithet. */
const REEK = { id: 'theon-greyjoy', episode: 30, chapter: 284 }

/** The fourth stage's last chapter (#1739). */
const LAST_CHAPTER = 225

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
      status: record.status,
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

describe('the fourth season’s Dreadfort cast', () => {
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

  it.each(RECORDS.filter(({ chapter }) => chapter > LAST_CHAPTER))(
    'keeps $id from a reader at the stage’s last chapter',
    ({ id }) => {
      expect(opened(id, reader('chapter', LAST_CHAPTER))).toBe(false)
    },
  )

  it.each(GATES.filter(({ locale }) => locale === 'en'))(
    '$id is $status at its $unit gate',
    ({ id, gate, status, unit }) => {
      expect(
        archive.latestOf(reader(unit, gate), character(id), 'status'),
      ).toBe(status)
    },
  )
})

describe.each(
  STEPS.flatMap((step) =>
    UNITS.filter((unit) => (step.source ?? unit) === unit).flatMap((unit) =>
      LOCALES.map((locale) => ({ ...step, unit, locale })),
    ),
  ),
)('$id: “$en” by $unit in $locale', (step) => {
  const { id, episode, chapter, unit, locale } = step
  // A page names a step's text as a whole string of its own.
  const shown = (count: number): boolean =>
    JSON.stringify(
      characterPage(id, reader(unit, count, locale)) ?? null,
    ).includes(JSON.stringify(step[locale]))

  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? chapter : episode

    expect(shown(pin - 1)).toBe(false)
    expect(shown(pin)).toBe(true)
  })
})

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” to a reader of the other medium',
    ({ id, en, source = 'episode' }) => {
      const page = JSON.stringify(
        characterPage(id, otherAtTheEnd(source)) ?? null,
      )

      expect(page).not.toContain(JSON.stringify(en))
    },
  )
})

describe.each(AFFILIATION_STEPS)(
  '$id: $en by episode',
  ({ id, en, episode, before }) => {
    const affiliation = (count: number): unknown =>
      archive.latestOf(reader('episode', count), character(id), 'affiliation')

    it('at its pin, not one before', () => {
      expect(affiliation(episode - 1)).toMatchObject({ en: before })
      expect(affiliation(episode)).toMatchObject({ en })
    })
  },
)

describe('the steps the books tell past the stage', () => {
  it.each(STEPS.filter(({ chapter }) => chapter > LAST_CHAPTER))(
    'keeps “$en” from a reader at the stage’s last chapter',
    ({ id, en }) => {
      const page = JSON.stringify(
        characterPage(id, reader('chapter', LAST_CHAPTER)) ?? null,
      )

      expect(page).not.toContain(JSON.stringify(en))
    },
  )
})

describe.each(UNITS)('Theon’s name Reek by %s', (unit) => {
  const epithet = (count: number): unknown =>
    archive.latestOf(reader(unit, count), character(REEK.id), 'epithet')

  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? REEK.chapter : REEK.episode

    expect(epithet(pin - 1)).toBeUndefined()
    expect(epithet(pin)).toStrictEqual({ it: 'Reek', en: 'Reek' })
  })
})

describe('the name Reek in the books', () => {
  it('stays hidden from a reader at the stage’s last chapter', () => {
    expect(
      archive.latestOf(
        reader('chapter', LAST_CHAPTER),
        character(REEK.id),
        'epithet',
      ),
    ).toBeUndefined()
  })
})

describe('the season’s leads', () => {
  it('lists the Dreadfort leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining(['ramsay-snow', 'theon-greyjoy']),
    )
  })
})
