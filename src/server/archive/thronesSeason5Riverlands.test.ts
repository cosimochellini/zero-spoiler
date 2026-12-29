import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season5 } from '~/data/series/game-of-thrones/records/season-5'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Stroke } from '~/lib/view/records'
import { sidesOf, slotOpen, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { otherAtTheEnd, reader } from '~/test/thrones'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 5 tests require Game of Thrones')
}
const { archive } = series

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
    role: {
      en: 'Ironborn captain, who has taken his brother Balon’s throne',
      it: 'Capitano degli uomini di ferro, salito sul trono del fratello Balon',
    },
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
  // #2524: Jaime kills him in "The Bells", the show's alone; the books
  // leave him alive, so chapter 344 only orders it.
  {
    id: 'euron-greyjoy',
    before: 'alive',
    value: 'deceased',
    episode: 72,
    chapter: 344,
    source: 'episode',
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
    // Her birth house since 6 / 8 (#2026).
    before: {
      en: 'House Stark, born into House Tully',
      it: 'Casa Stark, nata in Casa Tully',
    },
    // The birth house stays (#2029).
    value: {
      en: 'Brotherhood Without Banners, born into House Tully',
      it: 'Fratellanza senza vessilli, nata in Casa Tully',
    },
    other: {
      en: 'House Stark, born into House Tully',
      it: 'Casa Stark, nata in Casa Tully',
    },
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

/** The other medium. */
function other(source: Unit): Unit {
  return source === 'episode' ? 'chapter' : 'episode'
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

      expect(
        slotOpen(record.id, reader(record.unit, gate, record.locale)),
      ).toBe(true)
    },
  )

  it.each(RECORD_ROWS)(
    'keeps $id closed one $unit before it in $locale',
    (record) => {
      const gate = countOf(record, record.unit)

      expect(
        slotOpen(record.id, reader(record.unit, gate - 1, record.locale)),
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

      expect(slotOpen(id, otherAtTheEnd(source))).toBe(false)
      expect(slotOpen(id, reader(unit, EDGE[unit]))).toBe(false)
    },
  )

  it.each(byUnit(RECORDS).filter((row) => withinStage(row, row.unit)))(
    'opens $id by $unit at the stage’s edge and the next stage’s start',
    ({ id, unit }) => {
      expect(slotOpen(id, reader(unit, EDGE[unit]))).toBe(true)
      expect(slotOpen(id, reader(unit, NEXT[unit]))).toBe(true)
    },
  )

  it('keeps Euron closed to a show reader at the stage’s edge and after it', () => {
    // His show threshold is season 6's (#852): nothing of it reaches the
    // stage.
    expect(slotOpen('euron-greyjoy', reader('episode', EDGE.episode))).toBe(
      false,
    )
    expect(slotOpen('euron-greyjoy', reader('episode', NEXT.episode))).toBe(
      false,
    )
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

/** Euron's status for a reader at this count. */
function euronStatus(unit: Unit, count: number): unknown {
  return archive.latestOf(
    reader(unit, count),
    character('euron-greyjoy'),
    'status',
  )
}

describe('the stage’s edge', () => {
  it('holds brienne-of-tarth’s show role at episode 50, until the next stage’s first step', () => {
    // Season 6 swears her to Sansa in its first episode (#1949), so episode
    // 51 shows that step instead.
    const text = 'Waiting near Winterfell for a signal from Sansa Stark'

    expect(
      shows('brienne-of-tarth', reader('episode', EDGE.episode), text),
    ).toBe(true)
    expect(
      shows('brienne-of-tarth', reader('episode', NEXT.episode), text),
    ).toBe(false)
  })

  it.each([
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

  it('kills Euron in the show at episode 72 and keeps him alive in the books', () => {
    expect(euronStatus('episode', 71)).toBe('alive')
    expect(euronStatus('episode', 72)).toBe('deceased')
    expect(euronStatus('episode', 73)).toBe('deceased')
    expect(euronStatus('chapter', 344)).toBe('alive')
  })

  it.each(LOCALES)(
    'wrecks Euron’s ship at his show death and keeps his sails in the books, in %s',
    (locale) => {
      const euron = character('euron-greyjoy')
      const drawn = (unit: Unit, count: number): Stroke[] =>
        drawingOf(euron, reader(unit, count, locale)).strokes
      const [crowned, wrecked] = REDRAWINGS['euron-greyjoy'] ?? []

      expect(wrecked?.episode).toBe(72)
      expect(wrecked?.source).toBe('episode')
      expect(drawn('episode', 71)).toStrictEqual(crowned?.value)
      expect(drawn('episode', 72)).toStrictEqual(wrecked?.value)
      expect(drawn('episode', 73)).toStrictEqual(wrecked?.value)
      expect(drawn('chapter', 344)).toStrictEqual(DRAWINGS['euron-greyjoy'])
    },
  )

  it('keeps Brienne and Podrick alive for a show reader at episode 50', () => {
    expect(
      archive.latestOf(
        reader('episode', EDGE.episode),
        character('brienne-of-tarth'),
        'status',
      ),
    ).toBe('alive')
    expect(
      archive.latestOf(
        reader('episode', EDGE.episode),
        character('podrick-payne'),
        'status',
      ),
    ).toBe('alive')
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

/** Whether the drawings are keyed by this record id. */
function isArtId(id: string): id is keyof typeof DRAWINGS {
  return Object.hasOwn(DRAWINGS, id)
}

/** A record id the drawings are keyed by, or the table is wrong. */
function artId(id: string): keyof typeof DRAWINGS {
  if (!isArtId(id)) {
    throw new Error(`${id} has no drawing`)
  }
  return id
}

/** A drawing's one accent stroke, or the drawing is wrong. */
function accentOf(strokes: Stroke[]): Stroke {
  const accent = strokes.find(({ role }) => role === 'accent')
  if (accent === undefined) {
    throw new Error('A drawing with no accent')
  }
  return accent
}

/** The reader at the end of this medium, who has reached all of it. */
function atTheEnd(unit: Unit, locale: Locale = 'en'): Reader {
  return unit === 'chapter' ?
      reader('chapter', archive.series.chapterCeiling, locale)
    : reader('episode', archive.series.episodeCeiling, locale)
}

/**
 * The group's drawings as written by hand (#1857), so a test can tell each
 * from the others, and a stage from the drawing before it, without reading
 * either from the art module: each look's stroke count and its accent.
 */
const LOOKS = {
  // Euron's ship under a full sail, the sail in the accent, on the sea.
  'sails': {
    strokes: 12,
    accent: { d: 'M50 40 L126 30 Q140 68 124 106 L62 114 Q44 80 50 40 Z' },
  },
  // The Hunt deer, slung on its pole by its four legs, on a shield, its
  // head hanging in profile (#1874).
  'slung deer': {
    strokes: 9,
    accent: {
      d: 'M58 110 Q56 114 58 118 L64 132 Q67 136 70 132 L70 116 Q70 110 66 110 Z M60 114 Q50 112 46 118 Q52 120 59 118',
    },
  },

  // Nimble Dick's doublet, the torn patch of the badge in the accent.
  'torn doublet': {
    strokes: 8,
    accent: {
      d: 'M88 74 L94 72 L100 75 L99 81 L101 87 L94 86 L88 88 L89 81 Z',
    },
  },
  // His grave beneath the weirwood, the two gold dragons in the accent.
  'grave': {
    strokes: 7,
    accent: {
      d: 'M56 121 a8 3.5 0 1 0 16 0 a8 3.5 0 1 0 -16 0 M76 122 a7 7 0 1 1 0.1 0',
    },
  },
  // Genna's lion standard, the lion's mane in the accent.
  'lion standard': {
    strokes: 10,
    accent: {
      d: 'M58 60 A6.5 6.5 0 0 1 69.9 63.5 A6.5 6.5 0 0 1 78 72.9 A6.5 6.5 0 0 1 79.8 85.1 A6.5 6.5 0 0 1 74.6 96.4 A6.5 6.5 0 0 1 64.2 103.1 A6.5 6.5 0 0 1 51.8 103.1 A6.5 6.5 0 0 1 41.4 96.4 A6.5 6.5 0 0 1 36.2 85.1 A6.5 6.5 0 0 1 38 72.9 A6.5 6.5 0 0 1 46.1 63.5 A6.5 6.5 0 0 1 58 60 Z',
      transform: 'translate(80 74) scale(0.45) translate(-90 -102)',
    },
  },
  // Emmon's decree, the royal seal on its ribbons in the accent.
  'decree': {
    strokes: 8,
    accent: { d: 'M79 150 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M88 141 V159' },
  },
  // Daven's gilded ringmail on his fox-fur cloak, the mail's hem in the accent.
  'mail on fur': {
    strokes: 8,
    accent: {
      d: 'M55 132 L78 135.5 M82 135.5 L105.5 132 M29.4 79.6 L35.4 95.5 M130.6 79.6 L124.6 95.5',
    },
  },
}

type Look = keyof typeof LOOKS

/** Whether these strokes are this look, by its pinned facts. */
function looksLike(strokes: Stroke[], look: Look): boolean {
  const { d, transform } = accentOf(strokes)
  const pinned = LOOKS[look]

  return (
    strokes.length === pinned.strokes
    && d === pinned.accent.d
    && transform
      === ('transform' in pinned.accent ? pinned.accent.transform : undefined)
  )
}

/** Each new record's first drawing, by the look it shows. */
const FIRST_LOOKS: { id: keyof typeof DRAWINGS; look: Look }[] = [
  { id: 'euron-greyjoy', look: 'sails' },
  { id: 'hyle-hunt', look: 'slung deer' },
  { id: 'nimble-dick', look: 'torn doublet' },
  { id: 'genna-lannister', look: 'lion standard' },
  { id: 'emmon-frey', look: 'decree' },
  { id: 'daven-lannister', look: 'mail on fur' },
]

describe('the new records’ drawings', () => {
  it('draws every new record of the group', () => {
    expect(FIRST_LOOKS.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      RECORDS.map(({ id }) => artId(id)).toSorted(byText),
    )
  })

  it.each(FIRST_LOOKS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1857).
    const own = DRAWINGS[id]
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== id && strokes === own)
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  it.each(FIRST_LOOKS)('draws $id as the $look', ({ id, look }) => {
    expect(looksLike(DRAWINGS[id], look)).toBe(true)
  })

  it.each(
    byUnit(
      RECORDS.filter(({ id }) => id !== 'nimble-dick').flatMap((record) =>
        LOCALES.map((locale) => ({ ...record, locale })),
      ),
    ).filter(({ id, unit }) => id !== 'euron-greyjoy' || unit === 'chapter'),
  )(
    'keeps $id’s first drawing by $unit to the end of that medium in $locale',
    ({ id, unit, locale }) => {
      // No stage: the group's steps on these records are roles and a
      // captivity (#1755). Euron's show crown at 55 is a stage since the
      // sixth stage's drawing audit (#1981), so only his book side is here.
      expect(
        drawingOf(character(id), atTheEnd(unit, locale)).strokes,
      ).toStrictEqual(DRAWINGS[artId(id)])
    },
  )
})

/**
 * Every stage the group's drawing child adds (#1857), pinned by hand, with
 * the medium the engine reads it in, its index among the record's stages,
 * the look it shows and the look it follows (`was`). Nimble Dick dies at
 * the Whispers in Brienne IV (chapter 246); the record is the books', and
 * episode 43 only orders it, as it orders his status step.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  index: number
  look: Look
  source: Unit
  was: Look
}[] = [
  {
    id: 'nimble-dick',
    episode: 43,
    chapter: 246,
    source: 'chapter',
    index: 0,
    was: 'torn doublet',
    look: 'grave',
  },
]

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, index, was, look, ...side }) => {
    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const owner = character(id)
      const stage = REDRAWINGS[id]?.[index]
      const drawnBefore = drawingOf(
        owner,
        readerFor(archive, side.before, locale),
      ).strokes
      const drawnAt = drawingOf(
        owner,
        readerFor(archive, side.reached, locale),
      ).strokes

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(drawnBefore).toStrictEqual(DRAWINGS[id])
      expect(drawnAt).toStrictEqual(stage?.value)
      // Told apart by hand: the look before and the look at the pin.
      expect(looksLike(drawnBefore, was)).toBe(true)
      expect(looksLike(drawnAt, look)).toBe(true)
      expect(looksLike(drawnAt, was)).toBe(false)
    })
  },
)

/**
 * The stages of the group's records, by episode and chapter, written by
 * hand: Nimble Dick's one, and the earlier records' stages as they stand,
 * so a stage added or dropped on any of them fails here. No other step of
 * the group changes a look in this stage (#1857):
 * - Catelyn's return is drawn at 225, the noose of the books' epilogue;
 *   her name and lead of the outlaws at 268 are a role;
 * - the captures of Brienne, Podrick, Hyle, Edmure and Jeyne are states of
 *   the body (#1755);
 * - Jaime's, Brynden's, Emmon's, Daven's, Addam's, Asha's and Victarion's
 *   new roles touch no object, and no page read crowns Euron at the
 *   books' kingsmoot (the show's crown is a stage since #1981);
 * - the deaths of Rorge, Biter, Beric and Ryman Frey are drawn already.
 */
const GROUP_STAGES: Record<string, [number, number][]> = {
  // The show's driftwood crown at his gate, added by #1981, and his ship
  // wrecked at his show death (#2524).
  'euron-greyjoy': [
    [55, 245],
    [72, 344],
  ],
  'hyle-hunt': [],
  'nimble-dick': [[43, 246]],
  'genna-lannister': [],
  'emmon-frey': [],
  'daven-lannister': [],
  'catelyn-stark': [
    [29, 195],
    [30, 225],
  ],
  'brienne-of-tarth': [
    [15, 107],
    [26, 181],
    [31, 216],
    [34, 216],
  ],
  'podrick-payne': [[34, 235]],
  'jaime-lannister': [
    [31, 253],
    [56, 344],
    [72, 344],
  ],
  'edmure-tully': [],
  'brynden-tully': [[58, 264]],
  'jeyne-westerling': [],
  'addam-marbrand': [],
  'ryman-frey': [[58, 270]],
  'beric-dondarrion': [
    [25, 178],
    [70, 268],
  ],
  'thoros-of-myr': [
    [25, 178],
    [66, 344],
  ],
  'lem': [[57, 268]],
  'rorge': [[37, 263]],
  'biter': [[37, 268]],
  'sandor-clegane': [
    [40, 218],
    [57, 344],
    [72, 344],
  ],
  'asha-greyjoy': [],
  'victarion-greyjoy': [],
  'aeron-greyjoy': [],
  'balon-greyjoy': [[52, 189]],
}

describe('the group’s stages', () => {
  it.each(Object.entries(GROUP_STAGES))(
    'gives %s exactly the stages this test lists',
    (id, stages) => {
      expect(
        (REDRAWINGS[id] ?? []).map(({ episode, chapter }) => [
          episode,
          chapter,
        ]),
      ).toStrictEqual(stages)
    },
  )

  it.each(LOCALES)(
    'keeps Catelyn’s noose of chapter 225 when the outlaws name her at 268, in %s',
    (locale) => {
      // Her return as Lady Stoneheart is drawn at 225 (owner, 2026-11-15);
      // the name at 268 changes no look.
      const catelyn = character('catelyn-stark')
      const noose = REDRAWINGS['catelyn-stark']?.[1]

      expect(noose?.chapter).toBe(225)

      for (const count of [267, 268, EDGE.chapter]) {
        expect(
          drawingOf(catelyn, reader('chapter', count, locale)).strokes,
        ).toStrictEqual(noose?.value)
      }
    },
  )

  it.each(LOCALES)(
    'keeps Nimble Dick’s grave to the end of the books, in %s',
    (locale) => {
      const drawn = drawingOf(
        character('nimble-dick'),
        atTheEnd('chapter', locale),
      )

      expect(looksLike(drawn.strokes, 'grave')).toBe(true)
    },
  )
})
