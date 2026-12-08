import { describe, expect, it } from 'vitest'

import { season5 } from '~/data/series/game-of-thrones/records/season-5'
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
  throw new Error('Season 5 tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/** Text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each season-5 Meereen record's gate in each medium, as filed (#1847).
 * Hizdahr's book gate is A Dance with Dragons' Daenerys I (274), a later
 * threshold kept (#852).
 */
const RECORDS: {
  chapter: number
  episode: number
  id: string
  source?: Unit
}[] = [{ id: 'hizdahr-zo-loraq', episode: 44, chapter: 274 }]

/** Each new record's opening role and affiliation, in both locales. */
const OPENINGS: { affiliation: Text; id: string; role: Text }[] = [
  {
    id: 'hizdahr-zo-loraq',
    role: { en: 'Nobleman of Meereen', it: 'Nobile di Meereen' },
    affiliation: { en: 'Great Masters', it: 'Grandi Padroni' },
  },
]

/**
 * Every role step the group adds, by its English and Italian text, pinned
 * by hand; `source` for a step one medium alone tells.
 */
const STEPS: (Text & {
  chapter: number
  episode: number
  id: string
  source?: Unit
})[] = [
  {
    id: 'hizdahr-zo-loraq',
    en: 'Queen Daenerys’s betrothed',
    it: 'Promesso sposo della regina Daenerys',
    episode: 45,
    chapter: 302,
  },
  {
    id: 'daenerys-targaryen',
    en: 'Queen ruling Meereen, betrothed to Hizdahr zo Loraq',
    it: 'Regina al governo di Meereen, promessa sposa di Hizdahr zo Loraq',
    episode: 45,
    chapter: 302,
  },
  {
    id: 'daenerys-targaryen',
    en: 'Queen of Meereen, flown out of the city on Drogon’s back',
    it: 'Regina di Meereen, volata via dalla città in groppa a Drogon',
    episode: 49,
    chapter: 324,
  },
  {
    id: 'drogon',
    en: 'Daenerys’s dragon and mount',
    it: 'Drago e cavalcatura di Daenerys',
    episode: 49,
    chapter: 324,
  },
  {
    id: 'grey-worm',
    en: 'Commander of the Unsullied, keeping order in Meereen in the queen’s absence',
    it: 'Comandante degli Immacolati, mantiene l’ordine a Meereen in assenza della regina',
    episode: 50,
    chapter: 327,
    source: 'episode',
  },
  {
    id: 'missandei',
    en: 'Daenerys’s interpreter, helping run Meereen in the queen’s absence',
    it: 'Interprete di Daenerys, aiuta a governare Meereen in assenza della regina',
    episode: 50,
    chapter: 327,
    source: 'episode',
  },
  {
    id: 'daario-naharis',
    en: 'Sellsword captain, gone in search of Daenerys',
    it: 'Capitano mercenario, partito in cerca di Daenerys',
    episode: 50,
    chapter: 327,
    source: 'episode',
  },
]

/**
 * Every status step after a record's gate on the group's records, pinned by
 * hand; Barristan's show death was filed before this stage (#1287) and is
 * checked here at its pin.
 */
const STATUS_STEPS: {
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: CharacterStatus
}[] = [
  {
    id: 'hizdahr-zo-loraq',
    episode: 49,
    chapter: 324,
    source: 'episode',
    value: 'deceased',
  },
  {
    id: 'barristan-selmy',
    episode: 44,
    chapter: 344,
    source: 'episode',
    value: 'deceased',
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The fifth stage's last episode and chapter (#1834). */
const EDGE = { episode: 50, chapter: 271 }

function at(unit: Unit, count: number): Bookmark {
  return unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

/** A reader at this count of this unit, in this locale. */
function reader(unit: Unit, count: number, locale: Locale = 'en'): Reader {
  return readerFor(archive, at(unit, count), locale)
}

/** The other medium. */
function otherOf(unit: Unit): Unit {
  return unit === 'episode' ? 'chapter' : 'episode'
}

/** The last count of a unit. */
function endOf(unit: Unit): number {
  return unit === 'episode' ?
      archive.series.episodeCeiling
    : archive.series.chapterCeiling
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

/** A row's two numbers, one per unit. */
interface CountInOptions {
  chapter: number
  episode: number
}

/** A row's own number in a unit. */
function countIn(row: CountInOptions, unit: Unit): number {
  return unit === 'chapter' ? row.chapter : row.episode
}

/** Each record in each locale and in each unit, at its gate. */
const GATES = byUnit(RECORDS).flatMap((record) =>
  LOCALES.map((locale) => ({
    id: record.id,
    gate: countIn(record, record.unit),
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

/** Where and in what a page is read: its record, unit, count and locale. */
interface Spot {
  count: number
  id: string
  locale: Locale
  unit: Unit
}

/** The whole page of this record at this spot, as JSON. */
function pageAt({ count, id, locale, unit }: Spot): string {
  return JSON.stringify(characterPage(id, reader(unit, count, locale)) ?? null)
}

/** Whether this record's page at this spot names this whole string. */
function shows(spot: Spot, text: string): boolean {
  // A page names a role as a whole string of its own.
  return pageAt(spot).includes(JSON.stringify(text))
}

describe('the fifth season’s Meereen cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season5.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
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

      expect(pageAt({ id, unit, count: gate - 1, locale })).not.toContain(
        strokes,
      )
      expect(pageAt({ id, unit, count: gate, locale })).toContain(strokes)
    },
  )
})

/** Each opening in each unit and each locale. */
const OPENING_ROWS = OPENINGS.flatMap((opening) =>
  byUnit(RECORDS.filter(({ id }) => id === opening.id)).flatMap((record) =>
    LOCALES.map((locale) => ({
      ...opening,
      unit: record.unit,
      gate: countIn(record, record.unit),
      locale,
    })),
  ),
)

describe('the new records at their gates', () => {
  it.each(byUnit(RECORDS))(
    '$id is alive at its $unit gate',
    ({ id, unit, ...record }) => {
      const view = reader(unit, countIn(record, unit))

      expect(archive.latestOf(view, character(id), 'status')).toBe('alive')
    },
  )

  it.each(OPENING_ROWS)(
    '$id opens with its role and affiliation by $unit in $locale',
    ({ id, unit, gate, locale, role, affiliation }) => {
      const spot = { id, unit, count: gate, locale }

      expect(shows(spot, role[locale])).toBe(true)
      expect(
        archive.latestOf(
          reader(unit, gate, locale),
          character(id),
          'affiliation',
        ),
      ).toStrictEqual(affiliation)
    },
  )
})

describe.each(byUnit(STEPS))(
  '$id: “$en” by $unit',
  ({ id, en, it: italian, unit, ...step }) => {
    const pin = countIn(step, unit)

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
  const ONE_MEDIUM = STEPS.filter(({ source }) => source !== undefined)

  it.each(
    ONE_MEDIUM.flatMap((step) =>
      LOCALES.map((locale) => ({ ...step, locale })),
    ),
  )(
    'never shows “$en” on $id to a reader of the other medium in $locale',
    ({ id, en, it: italian, locale, source = 'episode', ...step }) => {
      const other = otherOf(source)
      const text = locale === 'en' ? en : italian

      // At its own ordering number, at the stage's edge and at the end.
      for (const count of [countIn(step, other), EDGE[other], endOf(other)]) {
        expect(shows({ id, unit: other, count, locale }, text)).toBe(false)
      }
    },
  )
})

describe('the status steps one medium alone tells', () => {
  it.each(STATUS_STEPS.filter(({ source }) => source !== undefined))(
    'never makes $id $value for a reader of the other medium',
    ({ id, value, source = 'episode', ...step }) => {
      const other = otherOf(source)

      for (const count of [countIn(step, other), EDGE[other], endOf(other)]) {
        expect(
          archive.latestOf(reader(other, count), character(id), 'status'),
        ).not.toBe(value)
      }
    },
  )
})

describe.each(byUnit(STATUS_STEPS))(
  '$id: $value by $unit',
  ({ id, value, unit, ...step }) => {
    it('at its pin, not one before', () => {
      const pin = countIn(step, unit)
      const status = (count: number): unknown =>
        archive.latestOf(reader(unit, count), character(id), 'status')

      expect(status(pin - 1)).not.toBe(value)
      expect(status(pin)).toBe(value)
    })
  },
)

describe('the stage’s edge', () => {
  it.each(LOCALES)(
    'keeps Hizdahr closed to a reader of the books at 271 and 272, in %s',
    (locale) => {
      // His book gate is A Dance with Dragons' Daenerys I (274).
      for (const count of [EDGE.chapter, EDGE.chapter + 1]) {
        expect(
          opened('hizdahr-zo-loraq', reader('chapter', count, locale)),
        ).toBe(false)
      }
    },
  )

  it.each(LOCALES)(
    'opens Hizdahr for a reader of the show at 50 and 51, in %s',
    (locale) => {
      for (const count of [EDGE.episode, EDGE.episode + 1]) {
        expect(
          opened('hizdahr-zo-loraq', reader('episode', count, locale)),
        ).toBe(true)
      }
    },
  )

  it.each(LOCALES)(
    'tells a reader of the books at 271 and 272 none of the Meereen of A Dance with Dragons, in %s',
    (locale) => {
      const later = STEPS.filter(
        ({ source, chapter }) => source === undefined && chapter > EDGE.chapter,
      )

      for (const count of [EDGE.chapter, EDGE.chapter + 1]) {
        for (const { id, en, it: italian } of later) {
          expect(
            shows(
              { id, unit: 'chapter', count, locale },
              locale === 'en' ? en : italian,
            ),
          ).toBe(false)
        }

        // Daenerys still rules Meereen and Drogon is still her dragon.
        expect(
          shows(
            { id: 'daenerys-targaryen', unit: 'chapter', count, locale },
            locale === 'en' ?
              'Queen ruling Meereen'
            : 'Regina al governo di Meereen',
          ),
        ).toBe(true)
        expect(
          shows(
            { id: 'drogon', unit: 'chapter', count, locale },
            locale === 'en' ? 'Daenerys’s dragon' : 'Drago di Daenerys',
          ),
        ).toBe(true)
      }
    },
  )

  it.each(LOCALES)(
    'shows a reader of the show at 50 and 51 Daenerys flown from Meereen, in %s',
    (locale) => {
      for (const count of [EDGE.episode, EDGE.episode + 1]) {
        expect(
          shows(
            { id: 'daenerys-targaryen', unit: 'episode', count, locale },
            locale === 'en' ?
              'Queen of Meereen, flown out of the city on Drogon’s back'
            : 'Regina di Meereen, volata via dalla città in groppa a Drogon',
          ),
        ).toBe(true)
        expect(
          archive.latestOf(
            reader('episode', count, locale),
            character('hizdahr-zo-loraq'),
            'status',
          ),
        ).toBe('deceased')
      }
    },
  )
})

describe('the season’s leads', () => {
  it('lists the Meereen leads', () => {
    expect(archive.leads['season-5']).toStrictEqual(
      expect.arrayContaining([
        'daenerys-targaryen',
        'hizdahr-zo-loraq',
        'grey-worm',
      ]),
    )
  })
})
