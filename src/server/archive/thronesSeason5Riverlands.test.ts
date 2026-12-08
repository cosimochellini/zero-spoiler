import { describe, expect, it } from 'vitest'

import { season5 } from '~/data/series/game-of-thrones/records/season-5'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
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

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each season-5 Riverlands and Iron Islands record's gate in each medium, as
 * filed (#1849), with its opening role, affiliation and status; `source` for
 * one medium, whose other number only orders the record.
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
  // The show's threshold is a later one, past the stage, kept (#852).
  {
    id: 'euron-greyjoy',
    episode: 55,
    chapter: 244,
    role: { en: 'Ironborn captain', it: 'Capitano degli uomini di ferro' },
    affiliation: { en: 'House Greyjoy', it: 'Casa Greyjoy' },
    status: 'alive',
  },
  {
    id: 'hyle-hunt',
    episode: 42,
    chapter: 240,
    source: 'chapter',
    role: {
      en: 'Knight in Lord Randyll Tarly’s service',
      it: 'Cavaliere al servizio di lord Randyll Tarly',
    },
    affiliation: {
      en: 'House Hunt, in House Tarly’s service',
      it: 'Casa Hunt, al servizio di Casa Tarly',
    },
    status: 'alive',
  },
  {
    id: 'nimble-dick',
    episode: 42,
    chapter: 240,
    source: 'chapter',
    role: {
      en: 'Guide hired by Brienne of Tarth',
      it: 'Guida assoldata da Brienne di Tarth',
    },
    affiliation: { en: 'No house', it: 'Nessuna casata' },
    status: 'alive',
  },
  {
    id: 'genna-lannister',
    episode: 57,
    chapter: 259,
    source: 'chapter',
    role: {
      en: 'Tywin Lannister’s sister, Emmon Frey’s wife',
      it: 'Sorella di Tywin Lannister, moglie di Emmon Frey',
    },
    affiliation: { en: 'House Lannister', it: 'Casa Lannister' },
    status: 'alive',
  },
  {
    id: 'emmon-frey',
    episode: 57,
    chapter: 259,
    source: 'chapter',
    role: {
      en: 'Lord Walder Frey’s son, named Lord of Riverrun',
      it: 'Figlio di lord Walder Frey, nominato lord di Delta delle Acque',
    },
    affiliation: { en: 'House Frey', it: 'Casa Frey' },
    status: 'alive',
  },
  {
    id: 'daven-lannister',
    episode: 57,
    chapter: 259,
    source: 'chapter',
    role: {
      en: 'Lannister commander at the siege of Riverrun',
      it: 'Comandante dei Lannister all’assedio di Delta delle Acque',
    },
    affiliation: { en: 'House Lannister', it: 'Casa Lannister' },
    status: 'alive',
  },
]

/**
 * Earlier records one medium alone tells, by hand: their steps can only
 * repeat that medium, so the other-medium checks below leave them out.
 */
const ONE_MEDIUM_RETURNING = new Set(['jeyne-westerling', 'victarion-greyjoy'])

/**
 * Every role step the group adds after a record's gate, by its English and
 * Italian text; `source` for a step one medium alone tells.
 */
const STEPS: (Text & {
  chapter: number
  episode: number
  id: string
  source?: Unit
})[] = [
  {
    id: 'hyle-hunt',
    en: 'Knight sent by Lord Randyll Tarly to follow Brienne of Tarth',
    it: 'Cavaliere mandato da lord Randyll Tarly a seguire Brienne di Tarth',
    episode: 43,
    chapter: 246,
    source: 'chapter',
  },
  {
    id: 'hyle-hunt',
    en: 'Knight no longer in Lord Randyll Tarly’s service, riding with Brienne of Tarth',
    it: 'Cavaliere non più al servizio di lord Randyll Tarly, in viaggio con Brienne di Tarth',
    episode: 57,
    chapter: 251,
    source: 'chapter',
  },
  {
    id: 'euron-greyjoy',
    en: 'King of the Iron Islands',
    it: 'Re delle Isole di Ferro',
    episode: 55,
    chapter: 245,
    source: 'chapter',
  },
  {
    id: 'emmon-frey',
    en: 'Lord of Riverrun',
    it: 'Lord di Delta delle Acque',
    episode: 58,
    chapter: 270,
    source: 'chapter',
  },
  {
    id: 'daven-lannister',
    en: 'Lannister commander in the riverlands',
    it: 'Comandante dei Lannister nelle Terre dei Fiumi',
    episode: 58,
    chapter: 270,
    source: 'chapter',
  },
  {
    id: 'catelyn-stark',
    en: 'With the outlaws of the Brotherhood Without Banners',
    it: 'Con i fuorilegge della Fratellanza senza vessilli',
    episode: 30,
    chapter: 225,
    source: 'chapter',
  },
  {
    id: 'catelyn-stark',
    en: 'Called Lady Stoneheart, leader of the Brotherhood Without Banners',
    it: 'Chiamata Lady Stoneheart, a capo della Fratellanza senza vessilli',
    episode: 58,
    chapter: 268,
    source: 'chapter',
  },
  {
    id: 'jaime-lannister',
    en: 'Lord Commander of the Kingsguard, sent to end the siege of Riverrun',
    it: 'Lord Comandante della Guardia reale, mandato a porre fine all’assedio di Delta delle Acque',
    episode: 42,
    chapter: 253,
    source: 'chapter',
  },
  {
    id: 'jaime-lannister',
    en: 'Lord Commander of the Kingsguard, at Riverrun after its surrender',
    it: 'Lord Comandante della Guardia reale, a Delta delle Acque dopo la resa del castello',
    episode: 58,
    chapter: 270,
    source: 'chapter',
  },
  {
    id: 'edmure-tully',
    en: 'Son of Lord Hoster Tully, a prisoner of the Freys',
    it: 'Figlio di lord Hoster Tully, prigioniero dei Frey',
    episode: 30,
    chapter: 197,
  },
  {
    id: 'edmure-tully',
    en: 'Son of Lord Hoster Tully, Jaime Lannister’s prisoner',
    it: 'Figlio di lord Hoster Tully, prigioniero di Jaime Lannister',
    episode: 58,
    chapter: 264,
    source: 'chapter',
  },
  {
    id: 'edmure-tully',
    en: 'Son of Lord Hoster Tully, sent as a prisoner to Casterly Rock',
    it: 'Figlio di lord Hoster Tully, mandato prigioniero a Castel Granito',
    episode: 58,
    chapter: 270,
    source: 'chapter',
  },
  {
    id: 'brynden-tully',
    en: 'Knight of House Tully, holding Riverrun against a siege',
    it: 'Cavaliere di Casa Tully, asserragliato a Delta delle Acque sotto assedio',
    episode: 57,
    chapter: 259,
  },
  {
    id: 'brynden-tully',
    en: 'Knight of House Tully, escaped from Riverrun',
    it: 'Cavaliere di Casa Tully, fuggito da Delta delle Acque',
    episode: 58,
    chapter: 270,
    source: 'chapter',
  },
  {
    id: 'addam-marbrand',
    en: 'Knight riding with Jaime Lannister in the riverlands',
    it: 'Cavaliere al seguito di Jaime Lannister nelle Terre dei Fiumi',
    episode: 42,
    chapter: 253,
    source: 'chapter',
  },
  {
    id: 'asha-greyjoy',
    en: 'Ironborn captain, claimant to her father’s throne',
    it: 'Capitana degli uomini di ferro, pretendente al trono del padre',
    episode: 43,
    chapter: 237,
    source: 'chapter',
  },
  {
    id: 'asha-greyjoy',
    en: 'Ironborn captain, passed over at the kingsmoot',
    it: 'Capitana degli uomini di ferro, sconfitta all’acclamazione di re',
    episode: 55,
    chapter: 245,
    source: 'chapter',
  },
  {
    id: 'asha-greyjoy',
    en: 'Ironborn captain, fled from the Iron Islands',
    it: 'Capitana degli uomini di ferro, fuggita dalle Isole di Ferro',
    episode: 55,
    chapter: 255,
    source: 'chapter',
  },
  {
    id: 'victarion-greyjoy',
    en: 'Lord Captain of the Iron Fleet, sent by King Euron to Slaver’s Bay',
    it: 'Lord Capitano della Flotta di Ferro, mandato da re Euron nella Baia degli Schiavisti',
    episode: 55,
    chapter: 255,
    source: 'chapter',
  },
  {
    id: 'jeyne-westerling',
    en: 'Robb Stark’s widow',
    it: 'Vedova di Robb Stark',
    episode: 29,
    chapter: 195,
    source: 'chapter',
  },
  {
    id: 'jeyne-westerling',
    en: 'Robb Stark’s widow, sent west under guard',
    it: 'Vedova di Robb Stark, mandata a ovest sotto scorta',
    episode: 58,
    chapter: 270,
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
  // Brienne VIII: the outlaws sentence the three to hang; the chapter ends
  // with the hanging under way, so no fate is filed.
  {
    id: 'brienne-of-tarth',
    before: 'alive',
    value: 'captured',
    episode: 58,
    chapter: 268,
    source: 'chapter',
  },
  {
    id: 'podrick-payne',
    before: 'alive',
    value: 'captured',
    episode: 58,
    chapter: 268,
    source: 'chapter',
  },
  {
    id: 'hyle-hunt',
    before: 'alive',
    value: 'captured',
    episode: 58,
    chapter: 268,
    source: 'chapter',
  },
  // Brienne IV: Shagwell kills him at the Whispers.
  {
    id: 'nimble-dick',
    before: 'alive',
    value: 'deceased',
    episode: 43,
    chapter: 246,
    source: 'chapter',
  },
  // Jaime VII: sent west under guard.
  {
    id: 'jeyne-westerling',
    before: 'alive',
    value: 'captured',
    episode: 58,
    chapter: 270,
    source: 'chapter',
  },
]

/**
 * Every affiliation step the group adds to an earlier record, and what the
 * other medium's reader keeps seeing instead.
 */
const AFFILIATION_STEPS: {
  before: Text
  chapter: number
  episode: number
  id: string
  other: Text
  source?: Unit
  value: Text
}[] = [
  // A Storm of Swords' epilogue: with the outlaws who hang Merrett Frey.
  {
    id: 'catelyn-stark',
    before: { en: 'House Stark', it: 'Casa Stark' },
    value: {
      en: 'Brotherhood Without Banners',
      it: 'Fratellanza senza vessilli',
    },
    other: { en: 'House Stark', it: 'Casa Stark' },
    episode: 30,
    chapter: 225,
    source: 'chapter',
  },
  // Brienne V: Hyle has left Lord Tarly's service.
  {
    id: 'hyle-hunt',
    before: {
      en: 'House Hunt, in House Tarly’s service',
      it: 'Casa Hunt, al servizio di Casa Tarly',
    },
    value: { en: 'House Hunt', it: 'Casa Hunt' },
    other: { en: 'House Hunt', it: 'Casa Hunt' },
    episode: 57,
    chapter: 251,
    source: 'chapter',
  },
  // The Red Wedding ends Robb's host, which the books alone gave him.
  {
    id: 'brynden-tully',
    before: {
      en: 'House Tully, Robb Stark’s host',
      it: 'Casa Tully, esercito di Robb Stark',
    },
    value: { en: 'House Tully', it: 'Casa Tully' },
    other: { en: 'House Tully', it: 'Casa Tully' },
    episode: 29,
    chapter: 195,
    source: 'chapter',
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The fifth stage's last episode and chapter (#1834). */
const EDGE = { episode: 50, chapter: 271 }

/** The first episode and chapter of the next stage. */
const NEXT = { episode: 51, chapter: 272 }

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

/** Each record's gate in a unit, against the stage's edge in it. */
function withinStage(row: Pinned, unit: Unit): boolean {
  return countOf(row, unit) <= EDGE[unit]
}

describe('the fifth season’s Riverlands and Iron Islands cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season5.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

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

  it.each(byUnit(RECORDS).filter((row) => withinStage(row, row.unit)))(
    'opens $id by $unit at the stage’s edge and the next stage’s start',
    ({ id, unit }) => {
      expect(opened(id, reader(unit, EDGE[unit]))).toBe(true)
      expect(opened(id, reader(unit, NEXT[unit]))).toBe(true)
    },
  )

  it('keeps Euron closed to a show reader at the stage’s edge and after it', () => {
    // His show threshold is season 6's (#852): nothing of it reaches the
    // stage.
    expect(opened('euron-greyjoy', reader('episode', EDGE.episode))).toBe(false)
    expect(opened('euron-greyjoy', reader('episode', NEXT.episode))).toBe(false)
  })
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
  // The one-medium records are the test's own pins (RECORDS and
  // ONE_MEDIUM_RETURNING), not the data.
  const ONE_MEDIUM_RECORDS = new Set(
    RECORDS.filter(({ source }) => source !== undefined).map(({ id }) => id),
  )
  const ONE_MEDIUM = STEPS.filter(
    ({ id, source }) =>
      source !== undefined
      && !ONE_MEDIUM_RECORDS.has(id)
      && !ONE_MEDIUM_RETURNING.has(id),
  ).flatMap((step) => LOCALES.map((locale) => ({ ...step, locale })))

  it('checks a step on every two-medium record the group steps by one medium', () => {
    expect(
      [...new Set(ONE_MEDIUM.map(({ id }) => id))].toSorted(byText),
    ).toStrictEqual([
      'addam-marbrand',
      'asha-greyjoy',
      'brynden-tully',
      'catelyn-stark',
      'edmure-tully',
      'euron-greyjoy',
      'jaime-lannister',
    ])
  })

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
    'never gives $id the status “$value” to a reader of the other medium',
    ({ id, value, source = 'episode', ...step }) => {
      const unit = other(source)

      for (const view of [
        reader(unit, countOf(step, unit)),
        reader(unit, EDGE[unit]),
        otherAtTheEnd(source),
      ]) {
        expect(archive.latestOf(view, character(id), 'status')).not.toBe(value)
      }
    },
  )

  it.each(
    AFFILIATION_STEPS.filter(
      ({ id, source }) => source !== undefined && !ONE_MEDIUM_RECORDS.has(id),
    ).flatMap((step) => LOCALES.map((locale) => ({ ...step, locale }))),
  )(
    'keeps $id’s affiliation as the other medium tells it in $locale',
    ({ id, other: kept, source = 'episode', locale }) => {
      expect(
        archive.latestOf(
          otherAtTheEnd(source, locale),
          character(id),
          'affiliation',
        ),
      ).toStrictEqual(kept)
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
  it.each([
    {
      id: 'brienne-of-tarth',
      text: 'Waiting near Winterfell for a signal from Sansa Stark',
    },
    { id: 'podrick-payne', text: 'Travelling with Brienne of Tarth' },
    {
      id: 'edmure-tully',
      text: 'Son of Lord Hoster Tully, a prisoner of the Freys',
    },
    { id: 'brynden-tully', text: 'Knight of House Tully' },
    { id: 'jaime-lannister', text: 'Lord Commander of the Kingsguard' },
    { id: 'asha-greyjoy', text: 'Ironborn captain' },
  ])('holds $id’s show role at episode 50 and 51', ({ id, text }) => {
    expect(shows(id, reader('episode', EDGE.episode), text)).toBe(true)
    expect(shows(id, reader('episode', NEXT.episode), text)).toBe(true)
  })

  it.each([
    {
      id: 'catelyn-stark',
      text: 'Called Lady Stoneheart, leader of the Brotherhood Without Banners',
    },
    {
      id: 'jaime-lannister',
      text: 'Lord Commander of the Kingsguard, at Riverrun after its surrender',
    },
    { id: 'euron-greyjoy', text: 'King of the Iron Islands' },
    {
      id: 'asha-greyjoy',
      text: 'Ironborn captain, fled from the Iron Islands',
    },
    {
      id: 'brienne-of-tarth',
      text: 'Sent by Jaime Lannister to find Sansa Stark',
    },
  ])('holds $id’s book role at chapter 271 and 272', ({ id, text }) => {
    expect(shows(id, reader('chapter', EDGE.chapter), text)).toBe(true)
    expect(shows(id, reader('chapter', NEXT.chapter), text)).toBe(true)
  })

  it.each(LOCALES)(
    'keeps the name Lady Stoneheart off Catelyn’s page before chapter 268 and for every show reader (%s)',
    (locale) => {
      const catelyn = 'catelyn-stark'

      expect(pageOf(catelyn, reader('chapter', 267, locale))).not.toContain(
        'Stoneheart',
      )
      expect(pageOf(catelyn, reader('chapter', 268, locale))).toContain(
        'Stoneheart',
      )
      expect(
        pageOf(catelyn, reader('episode', EDGE.episode, locale)),
      ).not.toContain('Stoneheart')
      expect(pageOf(catelyn, otherAtTheEnd('chapter', locale))).not.toContain(
        'Stoneheart',
      )
    },
  )

  it.each(['brienne-of-tarth', 'podrick-payne', 'hyle-hunt'])(
    'keeps %s captured, not dead, for a book reader at chapter 271',
    (id) => {
      expect(
        archive.latestOf(
          reader('chapter', EDGE.chapter),
          character(id),
          'status',
        ),
      ).toBe('captured')
    },
  )

  it('keeps Brienne and Podrick alive for a show reader at episode 50', () => {
    for (const id of ['brienne-of-tarth', 'podrick-payne']) {
      expect(
        archive.latestOf(
          reader('episode', EDGE.episode),
          character(id),
          'status',
        ),
      ).toBe('alive')
    }
  })
})

describe('the season’s leads', () => {
  it('lists the Riverlands and Iron Islands leads in the season-5 row', () => {
    expect(archive.leads['season-5']).toStrictEqual(
      expect.arrayContaining([
        'brienne-of-tarth',
        'jaime-lannister',
        'euron-greyjoy',
      ]),
    )
  })
})
