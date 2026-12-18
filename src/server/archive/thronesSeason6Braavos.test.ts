import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season6 } from '~/data/series/game-of-thrones/records/season-6'
import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { sidesOf, slotOpen, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { otherAtTheEnd, reader } from '~/test/thrones'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 6 tests require Game of Thrones')
}
const { archive } = series

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each season-6 Braavos record's gate in each medium, as filed (#1953), with
 * its opening role, affiliation and status. Lady Crane is the show's alone;
 * chapter 344 only orders her.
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
    id: 'lady-crane',
    episode: 55,
    chapter: 344,
    source: 'episode',
    role: {
      en: 'Actress in a company of players in Braavos',
      it: 'Attrice di una compagnia teatrale di Braavos',
    },
    affiliation: { en: 'No house', it: 'Nessuna casata' },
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
  // Her sight given back: "Oathbreaker" and The Blind Girl.
  {
    id: 'arya-stark',
    en: 'Training in the temple in Braavos, her sight given back',
    it: 'In addestramento nel tempio di Braavos, con la vista restituita',
    episode: 53,
    chapter: 317,
  },
  // The Ugly Little Girl; "The Dance of Dragons" only orders it.
  {
    id: 'arya-stark',
    en: 'Acolyte of the temple in Braavos',
    it: 'Accolita del tempio di Braavos',
    episode: 49,
    chapter: 336,
    source: 'chapter',
  },
  {
    id: 'arya-stark',
    en: 'Sent by the temple in Braavos to kill an actress',
    it: 'Mandata dal tempio di Braavos a uccidere un’attrice',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'arya-stark',
    en: 'Gone from the temple in Braavos after sparing the actress',
    it: 'Fuggita dal tempio di Braavos dopo aver risparmiato l’attrice',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'arya-stark',
    en: 'Arya Stark once more, bound for home',
    it: 'Di nuovo Arya Stark, diretta a casa',
    episode: 58,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'arya-stark',
    en: 'Back in Westeros, avenging her family',
    it: 'Tornata a Westeros per vendicare la sua famiglia',
    episode: 60,
    chapter: 344,
    source: 'episode',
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
  // The waif kills her in "No One".
  {
    id: 'lady-crane',
    before: 'alive',
    value: 'deceased',
    episode: 58,
    chapter: 344,
    source: 'episode',
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The sixth stage's last episode and chapter (#1937). */
const EDGE = { episode: 60, chapter: 344 }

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

describe('the sixth season’s Braavos cast', () => {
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

  it.each(byUnit(RECORDS))(
    'opens $id by $unit at the stage’s edge',
    ({ id, unit }) => {
      expect(slotOpen(id, reader(unit, EDGE[unit]))).toBe(true)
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

describe('the stage’s edge', () => {
  it.each([
    { unit: 'episode', text: 'Back in Westeros, avenging her family' },
    { unit: 'chapter', text: 'Acolyte of the temple in Braavos' },
  ] as const)(
    'holds Arya’s last $unit role at the stage’s edge',
    ({ unit, text }) => {
      expect(shows('arya-stark', reader(unit, EDGE[unit]), text)).toBe(true)
    },
  )

  it('leaves Lady Crane dead for a show reader at the stage’s last episode', () => {
    expect(
      archive.latestOf(
        reader('episode', EDGE.episode),
        character('lady-crane'),
        'status',
      ),
    ).toBe('deceased')
  })
})

describe('the season’s leads', () => {
  it('lists the Braavos leads in the season-6 row', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining(['arya-stark', 'waif', 'lady-crane']),
    )
  })
})

describe('Lady Crane’s drawing', () => {
  it('draws her with her own drawing', () => {
    // A drawing no other record shares: not the placeholder bust (#1954).
    const own = DRAWINGS['lady-crane']
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== 'lady-crane' && strokes === own)
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  it('gives her the one stage this test pins, and no other', () => {
    expect(REDRAWINGS['lady-crane']).toHaveLength(1)
  })
})

/**
 * Lady Crane's death, drawn by #1954 and pinned by hand: the waif kills her
 * in "No One" (episode 58), the show's alone, as her record is; chapter 344
 * only orders it. Before it a reader sees her first drawing.
 */
const CRANE_DEATH = {
  id: 'lady-crane',
  episode: 58,
  chapter: 344,
  source: 'episode',
} as const

describe.each(
  sidesOf(CRANE_DEATH, archive.series).map((side) => ({
    ...CRANE_DEATH,
    ...side,
  })),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, before, reached }) => {
    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const owner = character(id)
      const stage = REDRAWINGS[id]?.[0]

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The engine reads the stage in the record's own medium.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, before, locale)).strokes,
      ).toStrictEqual(DRAWINGS[id])
      expect(
        drawingOf(owner, readerFor(archive, reached, locale)).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)
