import { describe, expect, it } from 'vitest'

import { season6 } from '~/data/series/game-of-thrones/records/season-6'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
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

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each season-6 Wall record's gate in each medium, as filed (#1947), with
 * its opening role, affiliation and status. Every one is the books' alone;
 * its episode only orders it.
 */
const RECORDS: {
  affiliation: Text
  chapter: number
  episode: number
  id: string
  role: Text
  source?: Unit
  status: string
}[] = [
  {
    id: 'wun-weg-wun-dar-wun',
    episode: 56,
    chapter: 311,
    source: 'chapter',
    role: {
      en: 'Giant brought to Castle Black by Jon Snow',
      it: 'Gigante condotto a Castello Nero da Jon Snow',
    },
    affiliation: { en: 'Wildlings', it: 'Bruti' },
    status: 'alive',
  },
  {
    id: 'leathers',
    episode: 56,
    chapter: 311,
    source: 'chapter',
    role: {
      en: 'Master-at-arms of Castle Black',
      it: 'Maestro d’armi di Castello Nero',
    },
    affiliation: { en: 'Night’s Watch', it: 'Guardiani della notte' },
    status: 'alive',
  },
  {
    id: 'alys-karstark',
    episode: 57,
    chapter: 321,
    source: 'chapter',
    role: {
      en: 'Rickard Karstark’s daughter, wife of Sigorn',
      it: 'Figlia di Rickard Karstark, moglie di Sigorn',
    },
    affiliation: { en: 'House Karstark', it: 'Casa Karstark' },
    status: 'alive',
  },
  {
    id: 'sigorn',
    episode: 57,
    chapter: 321,
    source: 'chapter',
    role: {
      en: 'Magnar of Thenn, husband of Alys Karstark',
      it: 'Magnar di Thenn, marito di Alys Karstark',
    },
    affiliation: { en: 'Wildlings', it: 'Bruti' },
    status: 'alive',
  },
  {
    id: 'patrek-of-kings-mountain',
    episode: 57,
    chapter: 321,
    source: 'chapter',
    role: {
      en: 'Knight in Queen Selyse’s service',
      it: 'Cavaliere al servizio della regina Selyse',
    },
    affiliation: { en: 'Queen’s men', it: 'Uomini della regina' },
    status: 'alive',
  },
  {
    id: 'gerrick-kingsblood',
    episode: 57,
    chapter: 341,
    source: 'chapter',
    role: {
      en: 'Wildling hailed by Queen Selyse as King of the Wildlings',
      it: 'Bruto che la regina Selyse proclama Re dei bruti',
    },
    affiliation: { en: 'Wildlings', it: 'Bruti' },
    status: 'alive',
  },
]

/**
 * Every role step the group adds to an earlier record, by its English and
 * Italian text; `source` for a step one medium alone tells.
 */
const STEPS: (Text & {
  chapter: number
  episode: number
  id: string
  source?: Unit
})[] = [
  {
    id: 'jon-snow',
    en: 'Former Lord Commander of the Night’s Watch',
    it: 'Ex Lord Comandante dei Guardiani della notte',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'jon-snow',
    en: 'King in the North',
    it: 'Re del Nord',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'eddison-tollett',
    en: 'Brother of the Night’s Watch, in command of Castle Black',
    it: 'Confratello dei Guardiani della notte, al comando di Castello Nero',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'eddison-tollett',
    en: 'Acting Lord Commander of the Night’s Watch',
    it: 'Lord Comandante facente funzione dei Guardiani della notte',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'davos-seaworth',
    en: 'Knight in Jon Snow’s service',
    it: 'Cavaliere al servizio di Jon Snow',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'melisandre',
    en: 'Red priestess, banished from the North by Jon Snow',
    it: 'Sacerdotessa rossa, bandita dal Nord da Jon Snow',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'tormund',
    en: 'Wildling chief, marching with Jon Snow',
    it: 'Capo dei bruti, in marcia con Jon Snow',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'val',
    en: 'Dalla’s sister, sent by Jon Snow to find Tormund beyond the Wall',
    it: 'Sorella di Dalla, mandata da Jon Snow a cercare Tormund oltre la Barriera',
    episode: 56,
    chapter: 311,
    source: 'chapter',
  },
  {
    id: 'val',
    en: 'Dalla’s sister, back at Castle Black with Tormund’s people',
    it: 'Sorella di Dalla, tornata a Castello Nero con la gente di Tormund',
    episode: 58,
    chapter: 325,
    source: 'chapter',
  },
  {
    id: 'cotter-pyke',
    // #1984: the text names Hardhome, open in the books from 311.
    en: 'Commander of Eastwatch-by-the-Sea, sailing with the fleet to Hardhome to rescue the free folk',
    it: 'Comandante del Forte Orientale, salpato con la flotta verso Aspra Dimora per salvare i bruti',
    episode: 57,
    chapter: 321,
    source: 'chapter',
  },
  {
    id: 'cotter-pyke',
    en: 'Commander of Eastwatch-by-the-Sea, stranded at Hardhome with the free folk',
    it: 'Comandante del Forte Orientale, bloccato ad Aspra Dimora con i bruti',
    episode: 58,
    chapter: 330,
    source: 'chapter',
  },
]

/**
 * Every status step the group adds, with the value before it; `source` for
 * a step one medium alone tells.
 */
const STATUS_STEPS: {
  before: string
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: string
}[] = [
  // Hanged with the other mutineers in "Oathbreaker", out of the ice cells
  // he is held in from "Home" (#1984).
  {
    id: 'olly',
    before: 'imprisoned',
    value: 'deceased',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  // Jon lets her ride out to find Tormund (Jon VIII).
  {
    id: 'val',
    before: 'captured',
    value: 'alive',
    episode: 56,
    chapter: 311,
    source: 'chapter',
  },
  // Wun Wun kills him at Hardin's Tower (Jon XIII).
  {
    id: 'patrek-of-kings-mountain',
    before: 'alive',
    value: 'deceased',
    episode: 57,
    chapter: 341,
    source: 'chapter',
  },
]

/** Every affiliation step the group adds to an earlier record. */
const AFFILIATION_STEPS: {
  before: Text
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: Text
}[] = [
  // He leaves the Watch in "Oathbreaker" and raises the North.
  {
    id: 'jon-snow',
    before: { en: 'Night’s Watch', it: 'Guardiani della notte' },
    value: { en: 'House Stark', it: 'Casa Stark' },
    episode: 53,
    chapter: 344,
    source: 'episode',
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

/** The other medium. */
function other(source: Unit): Unit {
  return source === 'episode' ? 'chapter' : 'episode'
}

/** The reader of the other medium at its last count. */
function otherAtTheEnd(source: Unit, locale: Locale = 'en'): Reader {
  return source === 'episode' ?
      reader('chapter', archive.series.chapterCeiling, locale)
    : reader('episode', archive.series.episodeCeiling, locale)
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

/** A row pinned in both units. */
interface Pinned {
  chapter: number
  episode: number
}

/** A row's count in its unit. */
function countOf(row: Pinned, unit: Unit): number {
  return unit === 'chapter' ? row.chapter : row.episode
}

/** Each record in each unit that tells it and each locale. */
const RECORD_ROWS = byUnit(RECORDS).flatMap((row) =>
  LOCALES.map((locale) => ({ ...row, locale })),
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

/** This record's whole page for this reader. */
function pageOf(id: string, view: Reader): string {
  return JSON.stringify(characterPage(id, view) ?? null)
}

/** Whether this record's page for this reader names this whole string. */
function shows(id: string, view: Reader, text: string): boolean {
  // A page names a role as a whole string of its own.
  return pageOf(id, view).includes(JSON.stringify(text))
}

describe('the sixth season’s Wall cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season6.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

  // A book-only record's episode never opens it, so only this pins the
  // episode that orders it.
  it.each(RECORDS)(
    'files $id at episode $episode and chapter $chapter',
    ({ id, episode, chapter, source }) => {
      const entry = season6.entries.find((filed) => filed.id === id)

      expect({
        episode: entry?.revealedAtEpisode,
        chapter: entry?.revealedAtChapter,
        source: entry?.source,
      }).toStrictEqual({ episode, chapter, source })
    },
  )

  it.each(RECORD_ROWS)(
    'opens $id at its named scene by $unit in $locale',
    (record) => {
      const gate = countOf(record, record.unit)

      expect(opened(record.id, reader(record.unit, gate, record.locale))).toBe(
        true,
      )
    },
  )

  it.each(RECORD_ROWS)(
    'keeps $id closed one $unit before it in $locale',
    (record) => {
      const gate = countOf(record, record.unit)

      expect(
        opened(record.id, reader(record.unit, gate - 1, record.locale)),
      ).toBe(false)
    },
  )

  it.each(RECORD_ROWS)(
    'draws $id at its gate by $unit in $locale, and not one before',
    ({ id, locale, unit, ...record }) => {
      const gate = countOf(record, unit)
      const strokes = JSON.stringify(
        drawingOf(character(id), reader(unit, gate, locale)).strokes,
      )

      expect(pageOf(id, reader(unit, gate - 1, locale))).not.toContain(strokes)
      expect(pageOf(id, reader(unit, gate, locale))).toContain(strokes)
    },
  )

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      const unit = other(source)

      expect(opened(id, otherAtTheEnd(source))).toBe(false)
      expect(opened(id, reader(unit, EDGE[unit]))).toBe(false)
    },
  )

  it.each(byUnit(RECORDS))(
    'opens $id by $unit at the stage’s edge',
    ({ id, unit }) => {
      expect(opened(id, reader(unit, EDGE[unit]))).toBe(true)
    },
  )
})

describe('the new records at their gates', () => {
  it.each(RECORD_ROWS)(
    '$id opens with its role, affiliation and status by $unit in $locale',
    ({ id, role, affiliation, status, unit, locale, ...record }) => {
      const view = reader(unit, countOf(record, unit), locale)

      expect(shows(id, view, role[locale])).toBe(true)
      expect(
        archive.latestOf(view, character(id), 'affiliation'),
      ).toStrictEqual(affiliation)
      expect(archive.latestOf(view, character(id), 'status')).toBe(status)
    },
  )
})

describe.each(byUnit(STEPS))(
  '$id: “$en” by $unit',
  ({ id, en, it: italian, unit, ...step }) => {
    const pin = countOf(step, unit)

    it.each([
      { locale: 'en' as const, text: en },
      { locale: 'it' as const, text: italian },
    ])('at its pin, not one before, in $locale', ({ locale, text }) => {
      expect(shows(id, reader(unit, pin - 1, locale), text)).toBe(false)
      expect(shows(id, reader(unit, pin, locale), text)).toBe(true)
    })
  },
)

describe('the steps one medium alone tells', () => {
  // A step on a record both media hold never reaches the other medium's
  // reader: not at the number that only orders it, not at the stage's
  // edge, not at that medium's last count.
  // The one-medium records are the test's own pins (RECORDS), not the data.
  const ONE_MEDIUM_RECORDS = new Set(
    RECORDS.filter(({ source }) => source !== undefined).map(({ id }) => id),
  )
  const ONE_MEDIUM = STEPS.filter(
    ({ id, source }) => source !== undefined && !ONE_MEDIUM_RECORDS.has(id),
  ).flatMap((step) => LOCALES.map((locale) => ({ ...step, locale })))

  it.each(ONE_MEDIUM)(
    'never shows “$en” on $id to a reader of the other medium in $locale',
    ({ id, en, it: italian, source = 'episode', locale, ...step }) => {
      const text = locale === 'en' ? en : italian
      const unit = other(source)

      for (const view of [
        reader(unit, countOf(step, unit), locale),
        reader(unit, EDGE[unit], locale),
        otherAtTheEnd(source, locale),
      ]) {
        expect(shows(id, view, text)).toBe(false)
      }
    },
  )

  it.each(STATUS_STEPS.filter(({ source }) => source !== undefined))(
    'never gives $id the status before “$value” to a reader of the other medium',
    ({ id, before, source = 'episode', ...step }) => {
      // The step ends a state that medium alone tells, so the other reader
      // never sees the state it ends.
      const unit = other(source)

      const own = reader(unit, countOf(step, unit))

      expect(archive.latestOf(own, character(id), 'status')).not.toBe(before)
      expect(
        archive.latestOf(otherAtTheEnd(source), character(id), 'status'),
      ).not.toBe(before)
    },
  )

  it.each(
    AFFILIATION_STEPS.filter(({ source }) => source !== undefined).flatMap(
      (step) => LOCALES.map((locale) => ({ ...step, locale })),
    ),
  )(
    'never gives $id its new affiliation to a reader of the other medium in $locale',
    ({ id, value, source = 'episode', locale }) => {
      expect(
        archive.latestOf(
          otherAtTheEnd(source, locale),
          character(id),
          'affiliation',
        ),
      ).not.toStrictEqual(value)
    },
  )
})

describe.each(byUnit(STATUS_STEPS))(
  '$id: status “$value” by $unit',
  ({ id, before, value, unit, ...step }) => {
    const pin = countOf(step, unit)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const status = (count: number): unknown =>
        archive.latestOf(reader(unit, count, locale), character(id), 'status')

      expect(status(pin - 1)).toBe(before)
      expect(status(pin)).toBe(value)
    })
  },
)

describe.each(byUnit(AFFILIATION_STEPS))(
  '$id: affiliation “$value.en” by $unit',
  ({ id, before, value, unit, ...step }) => {
    const pin = countOf(step, unit)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const affiliation = (count: number): unknown =>
        archive.latestOf(
          reader(unit, count, locale),
          character(id),
          'affiliation',
        )

      expect(affiliation(pin - 1)).toStrictEqual(before)
      expect(affiliation(pin)).toStrictEqual(value)
    })
  },
)

describe('the stage’s edge', () => {
  it('leaves Ser Patrek dead for a book reader at the stage’s last chapter', () => {
    expect(
      archive.latestOf(
        reader('chapter', EDGE.chapter),
        character('patrek-of-kings-mountain'),
        'status',
      ),
    ).toBe('deceased')
  })

  it.each([
    { unit: 'episode', text: 'King in the North' },
    { unit: 'chapter', text: 'Lord Commander of the Night’s Watch' },
  ] as const)(
    'holds Jon’s last $unit role at the stage’s edge',
    ({ unit, text }) => {
      expect(shows('jon-snow', reader(unit, EDGE[unit]), text)).toBe(true)
    },
  )
})

describe('the season’s leads', () => {
  it('lists the Wall’s leads in the season-6 row', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining(['jon-snow', 'melisandre', 'alys-karstark']),
    )
  })
})
