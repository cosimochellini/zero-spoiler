import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season6 } from '~/data/series/game-of-thrones/records/season-6'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { CharacterStatus } from '~/lib/view/records'
import { recordIn, slotOpen, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { otherAtTheEnd, reader } from '~/test/thrones'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 6 tests require Game of Thrones')
}
const { archive } = series

/**
 * Each season-6 King's Landing record's gate in each medium, as filed
 * (#1945); `source` for one medium, whose other number only orders the
 * record; `opens` for a status other than alive at the gate.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  opens?: CharacterStatus
  source?: Unit
}[] = [
  { id: 'unella', episode: 51, chapter: 326 },
  { id: 'robert-strong', episode: 50, chapter: 337, source: 'chapter' },
]

/**
 * Every role step the group adds after a record's gate, earlier stages'
 * records here, by its English and Italian text; `source` for a step one
 * medium alone tells.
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
    id: 'cersei-lannister',
    en: 'Queen mother, stripped of the regency',
    it: 'Regina madre, privata della reggenza',
    episode: 48,
    chapter: 326,
    source: 'chapter',
  },
  {
    id: 'cersei-lannister',
    en: 'Queen of the Seven Kingdoms, on the Iron Throne',
    it: 'Regina dei Sette Regni, sul Trono di Spade',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'tommen-baratheon',
    en: 'King, allied with the Faith',
    it: 'Re, alleato della Fede',
    episode: 56,
    chapter: 326,
    source: 'episode',
  },
  {
    id: 'mace-tyrell',
    en: 'Hand of the King',
    it: 'Primo Cavaliere del re',
    episode: 48,
    chapter: 326,
    source: 'chapter',
  },
  {
    id: 'qyburn',
    en: 'Hand of the Queen',
    it: 'Primo Cavaliere della regina',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  // #1983: re-pinned from the epilogue to Cersei I, where Ser Kevan's
  // regency ends his governing with Pycelle.
  {
    id: 'harys-swyft',
    en: 'Master of coin',
    it: 'Maestro del conio',
    episode: 48,
    chapter: 326,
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
  // Out of the Faith's cells before her trial, in both media.
  { id: 'margaery-tyrell', episode: 56, chapter: 326, value: 'alive' },
  {
    id: 'high-sparrow',
    episode: 60,
    chapter: 344,
    source: 'episode',
    value: 'deceased',
  },
  {
    id: 'unella',
    episode: 60,
    chapter: 344,
    source: 'episode',
    value: 'captured',
  },
  {
    id: 'osmund-kettleblack',
    episode: 60,
    chapter: 344,
    source: 'chapter',
    value: 'captured',
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The sixth stage's last episode and chapter (#1937). */
const EDGE = { episode: 60, chapter: 344 }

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

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

describe('the sixth season’s King’s Landing cast', () => {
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
      expect(slotOpen(id, reader(unit, gate, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one $unit before it in $locale',
    ({ id, gate, locale, unit }) => {
      expect(slotOpen(id, reader(unit, gate - 1, locale))).toBe(false)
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
      expect(slotOpen(id, otherAtTheEnd(source))).toBe(false)
    },
  )

  it.each(byUnit(RECORDS))(
    'opens $id by $unit by the stage’s edge',
    ({ id, unit }) => {
      expect(slotOpen(id, reader(unit, EDGE[unit]))).toBe(true)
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
  it('keeps Cersei awaiting her trial for a reader of the books at 344', () => {
    // The books end before her trial: no crown, and still the queen mother
    // stripped of the regency.
    const page = JSON.stringify(
      characterPage('cersei-lannister', reader('chapter', EDGE.chapter))
        ?? null,
    )

    expect(page).toContain(
      JSON.stringify('Queen mother, stripped of the regency'),
    )
    expect(
      archive.latestOf(
        reader('chapter', EDGE.chapter),
        character('cersei-lannister'),
        'status',
      ),
    ).toBe('alive')
  })
})

describe('the season’s leads', () => {
  it('lists the King’s Landing leads', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining([
        'cersei-lannister',
        'tommen-baratheon',
        'unella',
      ]),
    )
  })
})

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1946).
    const sharers = Object.entries(DRAWINGS)
      .filter(([other, strokes]) => other !== id && strokes === DRAWINGS[id])
      .map(([other]) => other)

    expect(sharers).toStrictEqual([])
  })

  it.each(byUnit(RECORDS))(
    'keeps $id’s drawing to the end of the $unit',
    ({ id, unit }) => {
      // Unella's capture at 60 is a state of the body, and Robert Strong
      // opens at his last step: neither is redrawn.
      const end =
        unit === 'chapter' ?
          archive.series.chapterCeiling
        : archive.series.episodeCeiling

      expect(REDRAWINGS[id]).toBeUndefined()
      expect(
        drawingOf(recordIn(archive, id), reader(unit, end)).strokes,
      ).toStrictEqual(DRAWINGS[id])
    },
  )
})
