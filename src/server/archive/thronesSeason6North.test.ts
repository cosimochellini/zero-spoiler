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
 * Each season-6 Winterfell and North record's gate in each medium, as filed
 * (#1949), with its opening role, affiliation and status. Each is one
 * medium's alone; its other number only orders it.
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
    id: 'wolkan',
    episode: 51,
    chapter: 344,
    source: 'episode',
    role: {
      en: 'Maester in House Bolton’s service',
      it: 'Maestro al servizio di Casa Bolton',
    },
    affiliation: { en: 'House Bolton', it: 'Casa Bolton' },
    status: 'alive',
  },
  {
    id: 'harald-karstark',
    episode: 53,
    chapter: 344,
    source: 'episode',
    role: {
      en: 'Lord of Karhold, sworn to the Boltons',
      it: 'Lord di Karhold, alleato dei Bolton',
    },
    affiliation: { en: 'House Karstark', it: 'Casa Karstark' },
    status: 'alive',
  },
  {
    id: 'lyanna-mormont',
    episode: 57,
    chapter: 344,
    source: 'episode',
    role: { en: 'Lady of Bear Island', it: 'Lady dell’Isola dell’Orso' },
    affiliation: { en: 'House Mormont', it: 'Casa Mormont' },
    status: 'alive',
  },
  {
    id: 'wylla-manderly',
    episode: 60,
    chapter: 301,
    source: 'chapter',
    role: {
      en: 'Granddaughter of Lord Wyman Manderly',
      it: 'Nipote di lord Wyman Manderly',
    },
    affiliation: { en: 'House Manderly', it: 'Casa Manderly' },
    status: 'alive',
  },
  {
    id: 'barbrey-dustin',
    episode: 55,
    chapter: 304,
    source: 'chapter',
    role: {
      en: 'Lady of Barrowton, widow of Lord Dustin',
      it: 'Lady di Città delle Tombe, vedova di lord Dustin',
    },
    affiliation: { en: 'House Dustin', it: 'Casa Dustin' },
    status: 'alive',
  },
  {
    id: 'arnolf-karstark',
    episode: 52,
    chapter: 284,
    source: 'chapter',
    role: { en: 'Castellan of Karhold', it: 'Castellano di Karhold' },
    affiliation: { en: 'House Karstark', it: 'Casa Karstark' },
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
    id: 'sansa-stark',
    en: 'Fled from Winterfell, under Brienne of Tarth’s protection',
    it: 'Fuggita da Grande Inverno, sotto la protezione di Brienne di Tarth',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'sansa-stark',
    en: 'With Jon Snow at Castle Black, set on taking back Winterfell',
    it: 'Con Jon Snow a Castello Nero, decisa a riprendersi Grande Inverno',
    episode: 54,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'sansa-stark',
    en: 'Back at Winterfell after the Boltons’ defeat',
    it: 'Tornata a Grande Inverno dopo la sconfitta dei Bolton',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'brienne-of-tarth',
    en: 'Sworn sword of Sansa Stark',
    it: 'Spada giurata di Sansa Stark',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'brienne-of-tarth',
    en: 'Sworn sword of Sansa Stark, sent to Riverrun',
    it: 'Spada giurata di Sansa Stark, mandata a Delta delle Acque',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'ramsay-snow',
    en: 'Lord Bolton, master of Winterfell',
    it: 'Lord Bolton, signore di Grande Inverno',
    episode: 52,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'ramsay-snow',
    en: 'Lord Bolton, defeated at Winterfell',
    it: 'Lord Bolton, sconfitto a Grande Inverno',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'osha',
    en: 'Prisoner at Winterfell with Rickon Stark',
    it: 'Prigioniera a Grande Inverno con Rickon Stark',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'theon-greyjoy',
    en: 'Escaped from Winterfell, brought to Stannis Baratheon’s camp',
    it: 'Fuggito da Grande Inverno, portato al campo di Stannis Baratheon',
    episode: 54,
    chapter: 334,
    source: 'chapter',
  },
  {
    id: 'jeyne-poole',
    en: 'Passed off as Arya Stark and promised to Ramsay Bolton',
    it: 'Fatta passare per Arya Stark e promessa a Ramsay Bolton',
    episode: 53,
    chapter: 292,
    source: 'chapter',
  },
  {
    id: 'jeyne-poole',
    en: 'Ramsay Bolton’s wife under the name of Arya Stark',
    it: 'Moglie di Ramsay Bolton con il nome di Arya Stark',
    episode: 60,
    chapter: 309,
    source: 'chapter',
  },
  {
    id: 'jeyne-poole',
    en: 'Leapt from the walls of Winterfell with Theon Greyjoy',
    it: 'Saltata dalle mura di Grande Inverno con Theon Greyjoy',
    episode: 51,
    chapter: 323,
    source: 'chapter',
  },
  {
    id: 'jeyne-poole',
    en: 'Brought with Theon Greyjoy to Stannis Baratheon’s camp',
    it: 'Portata con Theon Greyjoy al campo di Stannis Baratheon',
    episode: 54,
    chapter: 334,
    source: 'chapter',
  },
  {
    id: 'robett-glover',
    en: 'Member of House Glover, in Lord Wyman Manderly’s secret counsels at White Harbor',
    it: 'Membro di Casa Glover, in segreto con lord Wyman Manderly a Porto Bianco',
    episode: 60,
    chapter: 301,
    source: 'chapter',
  },
  {
    id: 'davos-seaworth',
    en: 'Hand of King Stannis, sent by Lord Wyman Manderly to find Rickon Stark',
    it: 'Primo Cavaliere di re Stannis, mandato da lord Wyman Manderly a cercare Rickon Stark',
    episode: 60,
    chapter: 301,
    source: 'chapter',
  },
  {
    id: 'wyman-manderly',
    en: 'Lord of White Harbor, pledged to King Tommen',
    it: 'Lord di Porto Bianco, fedele a re Tommen',
    episode: 60,
    chapter: 291,
    source: 'chapter',
  },
  {
    id: 'wyman-manderly',
    en: 'Lord of White Harbor, secretly working against the Freys and the Boltons',
    it: 'Lord di Porto Bianco, in segreto contro i Frey e i Bolton',
    episode: 60,
    chapter: 301,
    source: 'chapter',
  },
  {
    id: 'asha-greyjoy',
    en: 'Ironborn captain, Stannis Baratheon’s captive',
    it: 'Capitana degli uomini di ferro, prigioniera di Stannis Baratheon',
    episode: 57,
    chapter: 314,
    source: 'chapter',
  },
  {
    id: 'harald-karstark',
    en: 'Lord of Karhold, fallen fighting for the Boltons',
    it: 'Lord di Karhold, caduto combattendo per i Bolton',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'arnolf-karstark',
    en: 'Castellan of Karhold, secretly allied with the Boltons against Stannis Baratheon',
    it: 'Castellano di Karhold, in segreto alleato dei Bolton contro Stannis Baratheon',
    episode: 55,
    chapter: 304,
    source: 'chapter',
  },
  {
    id: 'arnolf-karstark',
    en: 'Castellan of Karhold, in Stannis Baratheon’s camp and secretly allied with the Boltons',
    it: 'Castellano di Karhold, al campo di Stannis Baratheon e in segreto alleato dei Bolton',
    episode: 54,
    chapter: 334,
    source: 'chapter',
  },
  {
    id: 'stannis-baratheon',
    en: 'Claimant to the Iron Throne, snowbound short of Winterfell',
    it: 'Pretendente al Trono di Spade, bloccato dalla neve prima di Grande Inverno',
    episode: 54,
    chapter: 334,
    source: 'chapter',
  },
]

/**
 * Every status step the group adds, with the value before it; `source` for
 * a step one medium alone tells, and `other` for the status a reader of the
 * other medium has at the number that only orders it.
 */
const STATUS_STEPS: {
  before: string
  chapter: number
  episode: number
  id: string
  other?: string
  source?: Unit
  value: string
}[] = [
  // Ramsay has her and her son killed in "Home".
  {
    id: 'walda-frey',
    before: 'alive',
    value: 'deceased',
    episode: 52,
    chapter: 344,
    source: 'episode',
    other: 'alive',
  },
  // The Smalljon hands both to Ramsay in "Oathbreaker".
  {
    id: 'rickon-stark',
    before: 'alive',
    value: 'captured',
    episode: 53,
    chapter: 344,
    source: 'episode',
    other: 'alive',
  },
  {
    id: 'osha',
    before: 'alive',
    value: 'captured',
    episode: 53,
    chapter: 344,
    source: 'episode',
    other: 'alive',
  },
  // He falls in "Battle of the Bastards", the show's alone.
  {
    id: 'harald-karstark',
    before: 'alive',
    value: 'deceased',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  // Brienne saves him in "The Red Woman"; the books leave him in the leap.
  {
    id: 'theon-greyjoy',
    before: 'captured',
    value: 'alive',
    episode: 51,
    chapter: 323,
    source: 'episode',
    other: 'captured',
  },
  // Out of Ramsay's hands at Stannis's camp (The Sacrifice).
  {
    id: 'theon-greyjoy',
    before: 'captured',
    value: 'alive',
    episode: 54,
    chapter: 334,
    source: 'chapter',
  },
  {
    id: 'jeyne-poole',
    before: 'captured',
    value: 'alive',
    episode: 54,
    chapter: 334,
    source: 'chapter',
  },
  // The Wolf's Den (Davos III) and out of it (Davos IV).
  {
    id: 'davos-seaworth',
    before: 'alive',
    value: 'imprisoned',
    episode: 57,
    chapter: 291,
    source: 'chapter',
    other: 'alive',
  },
  {
    id: 'davos-seaworth',
    before: 'imprisoned',
    value: 'alive',
    episode: 60,
    chapter: 301,
    source: 'chapter',
  },
  // Chained in Stannis's baggage train (The King's Prize).
  {
    id: 'asha-greyjoy',
    before: 'alive',
    value: 'captured',
    episode: 57,
    chapter: 314,
    source: 'chapter',
    other: 'alive',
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

/** This record's status for this reader. */
function statusOf(id: string, view: Reader): unknown {
  return archive.latestOf(view, character(id), 'status')
}

describe('the sixth season’s Winterfell and North cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season6.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

  // A one-medium record's other number never opens it, so only this pins
  // the number that orders it.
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
  // A step never reaches the other medium's reader: not at the number that
  // only orders it, not at the stage's edge, not at that medium's last
  // count.
  const ONE_MEDIUM = STEPS.filter(({ source }) => source !== undefined).flatMap(
    (step) => LOCALES.map((locale) => ({ ...step, locale })),
  )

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

  it.each(
    STATUS_STEPS.filter(
      ({ other: status, source }) =>
        source !== undefined && status !== undefined,
    ),
  )(
    'leaves $id as the other medium has it at the number ordering “$value”',
    ({ id, other: status, source = 'episode', ...step }) => {
      const unit = other(source)
      const view = reader(unit, countOf(step, unit))

      expect(statusOf(id, view)).toBe(status)
    },
  )
})

describe.each(byUnit(STATUS_STEPS))(
  '$id: status “$value” by $unit',
  ({ id, before, value, unit, ...step }) => {
    const pin = countOf(step, unit)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      expect(statusOf(id, reader(unit, pin - 1, locale))).toBe(before)
      expect(statusOf(id, reader(unit, pin, locale))).toBe(value)
    })
  },
)

describe('the stage’s edge', () => {
  it.each([
    {
      id: 'sansa-stark',
      unit: 'episode',
      text: 'Back at Winterfell after the Boltons’ defeat',
    },
    {
      id: 'wyman-manderly',
      unit: 'chapter',
      text: 'Lord of White Harbor, secretly working against the Freys and the Boltons',
    },
    {
      id: 'stannis-baratheon',
      unit: 'chapter',
      text: 'Claimant to the Iron Throne, snowbound short of Winterfell',
    },
  ] as const)('holds $id’s last $unit role', ({ id, unit, text }) => {
    expect(shows(id, reader(unit, EDGE[unit]), text)).toBe(true)
  })

  it('keeps Walda alive for a book reader at the stage’s last chapter', () => {
    expect(statusOf('walda-frey', reader('chapter', EDGE.chapter))).toBe(
      'alive',
    )
  })
})

describe('the season’s leads', () => {
  it('lists the group’s leads in the season-6 row', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining([
        'sansa-stark',
        'ramsay-snow',
        'lyanna-mormont',
        'barbrey-dustin',
      ]),
    )
  })
})
