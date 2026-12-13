import { describe, expect, it } from 'vitest'

import type { DRAWINGS } from '~/data/series/game-of-thrones/art'
import { season6 } from '~/data/series/game-of-thrones/records/season-6'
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
  throw new Error('Season 6 tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/**
 * Each season-6 record beyond the Wall, by its gate in each medium, as filed
 * (#1951); `source` for one medium, whose other number only orders the
 * record; `opens` for a status other than alive at the gate.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  opens?: CharacterStatus
  source?: Unit
}[] = [{ id: 'night-king', episode: 55, chapter: 344, source: 'episode' }]

/**
 * Every role step the group adds to earlier stages' records, by its English
 * and Italian text; `source` for a step one medium alone tells.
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
    id: 'bran-stark',
    en: 'Pupil of the greenseer in the cave beyond the Wall',
    it: 'Allievo del veggente verde nella grotta oltre la Barriera',
    episode: 52,
    chapter: 306,
  },
  {
    id: 'bran-stark',
    en: 'Fleeing the cave with Meera Reed, beyond the Wall',
    it: 'In fuga dalla grotta con Meera Reed, oltre la Barriera',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'bran-stark',
    en: 'The new Three-Eyed Raven, beyond the Wall',
    it: 'Il nuovo Corvo con tre occhi, oltre la Barriera',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'benjen-stark',
    en: 'Former ranger, saved by the children of the forest beyond the Wall',
    it: 'Ex ranger, salvato dai figli della foresta oltre la Barriera',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'coldhands',
    en: 'Guide to Bran Stark and his companions beyond the Wall',
    it: 'Guida di Bran Stark e dei suoi compagni oltre la Barriera',
    episode: 34,
    chapter: 276,
    source: 'chapter',
  },
  {
    id: 'coldhands',
    en: 'Rider in black, left outside the cave beyond the Wall',
    it: 'Cavaliere vestito di nero, rimasto fuori dalla grotta oltre la Barriera',
    episode: 56,
    chapter: 285,
    source: 'chapter',
  },
]

/** Every status step the group adds after a record's gate. */
const STATUS_STEPS: {
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: CharacterStatus
}[] = [
  {
    id: 'three-eyed-crow',
    episode: 55,
    chapter: 344,
    source: 'episode',
    value: 'deceased',
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The sixth stage's last episode and chapter (#1937). */
const EDGE = { episode: 60, chapter: 344 }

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

/** A row with its medium named. */
type ByUnitResult<T> = T & { unit: Unit }

/** Each row in each unit that tells it. */
function byUnit<T extends { source?: Unit }>(rows: T[]): ByUnitResult<T>[] {
  return rows.flatMap((row) =>
    UNITS.filter((unit) => (row.source ?? unit) === unit).map((unit) => ({
      ...row,
      unit,
    })),
  )
}

/** Each record in each locale and in each unit that tells it, at its gate. */
const GATES = byUnit(RECORDS).flatMap((record) =>
  LOCALES.map((locale) => ({
    id: record.id,
    gate: record.unit === 'chapter' ? record.chapter : record.episode,
    locale,
    unit: record.unit,
  })),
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

describe('the sixth season’s cast beyond the Wall', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season6.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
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

  it.each(GATES)(
    'draws $id at its gate by $unit in $locale, and not one before',
    ({ id, gate, locale, unit }) => {
      const strokes = JSON.stringify(
        drawingOf(character(id), reader(unit, gate, locale)).strokes,
      )
      const page = (count: number): string =>
        JSON.stringify(characterPage(id, reader(unit, count, locale)) ?? null)

      expect(page(gate - 1)).not.toContain(strokes)
      expect(page(gate)).toContain(strokes)
    },
  )

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(opened(id, otherAtTheEnd(source))).toBe(false)
    },
  )

  it.each(byUnit(RECORDS))(
    'opens $id by $unit by the stage’s edge',
    ({ id, unit }) => {
      expect(opened(id, reader(unit, EDGE[unit]))).toBe(true)
    },
  )
})

describe('the new records’ status', () => {
  it.each(byUnit(RECORDS))(
    '$id has its opening status at its $unit gate',
    ({ id, episode, chapter, unit, opens = 'alive' }) => {
      const gate = unit === 'chapter' ? chapter : episode

      expect(
        archive.latestOf(reader(unit, gate), character(id), 'status'),
      ).toBe(opens)
    },
  )
})

/** Where and in what a page is read: its record, unit, count and locale. */
interface Spot {
  count: number
  id: string
  locale: Locale
  unit: Unit
}

/** Whether this record's page at this count names this whole string. */
function shows({ count, id, locale, unit }: Spot, text: string): boolean {
  // A page names a role as a whole string of its own.
  return JSON.stringify(
    characterPage(id, reader(unit, count, locale)) ?? null,
  ).includes(JSON.stringify(text))
}

describe.each(byUnit(STEPS))(
  '$id: “$en” by $unit',
  ({ id, en, it: italian, episode, chapter, unit }) => {
    const pin = unit === 'chapter' ? chapter : episode

    it.each([
      { locale: 'en' as const, text: en },
      { locale: 'it' as const, text: italian },
    ])('at its pin, not one before, in $locale', ({ locale, text }) => {
      expect(shows({ id, unit, count: pin - 1, locale }, text)).toBe(false)
      expect(shows({ id, unit, count: pin, locale }, text)).toBe(true)
    })
  },
)

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” on $id to a reader of the other medium',
    ({ id, en, source = 'episode' }) => {
      const page = JSON.stringify(
        characterPage(id, otherAtTheEnd(source)) ?? null,
      )

      expect(page).not.toContain(JSON.stringify(en))
    },
  )
})

describe('the status steps one medium alone tells', () => {
  it.each(STATUS_STEPS.filter(({ source }) => source !== undefined))(
    'never makes $id $value for a reader of the other medium',
    ({ id, value, source = 'episode' }) => {
      const other: Unit = source === 'episode' ? 'chapter' : 'episode'
      const end = other === 'chapter' ? EDGE.chapter : EDGE.episode

      expect(
        archive.latestOf(reader(other, end), character(id), 'status'),
      ).not.toBe(value)
    },
  )
})

describe.each(byUnit(STATUS_STEPS))(
  '$id: $value by $unit',
  ({ id, value, episode, chapter, unit }) => {
    it('at its pin, not one before', () => {
      const pin = unit === 'chapter' ? chapter : episode
      const status = (count: number): unknown =>
        archive.latestOf(reader(unit, count), character(id), 'status')

      expect(status(pin - 1)).not.toBe(value)
      expect(status(pin)).toBe(value)
    })
  },
)

describe('the stage’s edge', () => {
  it('keeps Bran a pupil in the cave for a reader of the books at 344', () => {
    // The books end with Bran still in the cave: the show's flight and its
    // new raven never reach a reader of the books.
    const page = JSON.stringify(
      characterPage('bran-stark', reader('chapter', EDGE.chapter)) ?? null,
    )

    expect(page).toContain(
      JSON.stringify('Pupil of the greenseer in the cave beyond the Wall'),
    )
    expect(
      archive.latestOf(
        reader('chapter', EDGE.chapter),
        character('three-eyed-crow'),
        'status',
      ),
    ).toBe('alive')
  })
})

describe('the season’s leads', () => {
  it('lists the leads beyond the Wall', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining(['bran-stark', 'night-king']),
    )
  })
})
