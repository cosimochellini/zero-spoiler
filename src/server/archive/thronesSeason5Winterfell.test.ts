import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season5 } from '~/data/series/game-of-thrones/records/season-5'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { circle } from '~/lib/svg/primitives'
import { recordIn, sidesOf } from '~/test/gates'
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
 * Each season-5 Winterfell record's gate in each medium, as filed (#1846);
 * `source` for one medium, whose other number only orders the record.
 * Walda's book gate is A Dance with Dragons' Reek III, a later threshold
 * kept (#852).
 */
const RECORDS: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: Unit
}[] = [
  { id: 'walda-frey', episode: 45, chapter: 304 },
  { id: 'lothor-brune', episode: 41, chapter: 236, source: 'chapter' },
]

/** Each new record's opening role and affiliation, in both locales. */
const OPENINGS: { affiliation: Text; id: string; role: Text }[] = [
  {
    id: 'walda-frey',
    role: { en: 'Roose Bolton’s wife', it: 'Moglie di Roose Bolton' },
    affiliation: { en: 'House Bolton', it: 'Casa Bolton' },
  },
  {
    id: 'lothor-brune',
    role: {
      en: 'Knight in Petyr Baelish’s service',
      it: 'Cavaliere al servizio di Petyr Baelish',
    },
    affiliation: {
      en: 'In Petyr Baelish’s service',
      it: 'Al servizio di Petyr Baelish',
    },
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
    id: 'sansa-stark',
    en: 'Hidden in the Vale as Alayne Stone, meant by Petyr Baelish for Harrold Hardyng',
    it: 'Nascosta nella Valle come Alayne Stone, destinata da Petyr Baelish a Harrold Hardyng',
    episode: 41,
    chapter: 267,
    source: 'chapter',
  },
  {
    id: 'sansa-stark',
    en: 'Brought to Winterfell to marry Ramsay Bolton',
    it: 'Portata a Grande Inverno per sposare Ramsay Bolton',
    episode: 43,
    chapter: 292,
    source: 'episode',
  },
  {
    id: 'sansa-stark',
    en: 'Ramsay Bolton’s wife',
    it: 'Moglie di Ramsay Bolton',
    episode: 46,
    chapter: 309,
    source: 'episode',
  },
  {
    id: 'sansa-stark',
    en: 'Leapt from the walls of Winterfell with Theon Greyjoy',
    it: 'Saltata dalle mura di Grande Inverno con Theon Greyjoy',
    episode: 50,
    chapter: 323,
    source: 'episode',
  },
  {
    id: 'theon-greyjoy',
    en: 'Ramsay’s servant at Winterfell',
    it: 'Servo di Ramsay a Grande Inverno',
    episode: 43,
    chapter: 309,
  },
  {
    id: 'theon-greyjoy',
    en: 'Leapt from the walls of Winterfell with Ramsay’s wife',
    it: 'Saltato dalle mura di Grande Inverno con la moglie di Ramsay',
    episode: 50,
    chapter: 323,
  },
  {
    id: 'ramsay-snow',
    en: 'Ramsay Bolton, Sansa Stark’s husband',
    it: 'Ramsay Bolton, marito di Sansa Stark',
    episode: 46,
    chapter: 309,
    source: 'episode',
  },
  {
    id: 'petyr-baelish',
    en: 'Lord Protector of the Vale and Lord of Harrenhal',
    it: 'Lord Protettore della Valle e lord di Harrenhal',
    episode: 41,
    chapter: 236,
    source: 'chapter',
  },
  {
    id: 'robin-arryn',
    en: 'Lord of the Eyrie, Lord Yohn Royce’s ward',
    it: 'Lord del Nido dell’Aquila, pupillo di lord Yohn Royce',
    episode: 41,
    chapter: 267,
    source: 'episode',
  },
  {
    id: 'yohn-royce',
    en: 'Lord of Runestone, one of the Lords Declarant',
    it: 'Lord di Runestone, uno dei lord dichiaranti',
    episode: 43,
    chapter: 249,
    source: 'chapter',
  },
  {
    id: 'anya-waynwood',
    en: 'Lady of Ironoaks, one of the Lords Declarant',
    it: 'Lady di Ironoaks, una dei lord dichiaranti',
    episode: 43,
    chapter: 249,
    source: 'chapter',
  },
  {
    id: 'lyn-corbray',
    en: 'Knight of the Vale, sided with the Lords Declarant',
    it: 'Cavaliere della Valle, schierato con i lord dichiaranti',
    episode: 43,
    chapter: 249,
    source: 'chapter',
  },
  {
    id: 'nestor-royce',
    en: 'High Steward of the Vale and Lord of the Gates of the Moon',
    it: 'Alto attendente della Valle e lord delle Porte della Luna',
    episode: 41,
    chapter: 236,
    source: 'chapter',
  },
  {
    id: 'marillion',
    en: 'Singer who confessed to Lady Lysa’s death',
    it: 'Cantastorie che ha confessato la morte di lady Lysa',
    episode: 41,
    chapter: 236,
    source: 'chapter',
  },
  {
    id: 'stannis-baratheon',
    en: 'Claimant to the Iron Throne, marching on Winterfell',
    it: 'Pretendente al Trono di Spade, in marcia su Grande Inverno',
    episode: 45,
    chapter: 314,
  },
  {
    id: 'stannis-baratheon',
    en: 'Claimant to the Iron Throne, defeated by the Boltons before Winterfell',
    it: 'Pretendente al Trono di Spade, sconfitto dai Bolton davanti a Grande Inverno',
    episode: 50,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'brienne-of-tarth',
    en: 'Following Sansa Stark into the North',
    it: 'Sulle tracce di Sansa Stark nel Nord',
    episode: 43,
    chapter: 246,
    source: 'episode',
  },
  {
    id: 'brienne-of-tarth',
    en: 'Waiting near Winterfell for a signal from Sansa Stark',
    it: 'In attesa, vicino a Grande Inverno, di un segnale di Sansa Stark',
    episode: 45,
    chapter: 309,
    source: 'episode',
  },
]

/** Every status step the group adds, pinned by hand. */
const STATUSES: {
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: string
}[] = [
  {
    id: 'marillion',
    episode: 41,
    chapter: 236,
    source: 'chapter',
    value: 'imprisoned',
  },
  {
    id: 'marillion',
    episode: 43,
    chapter: 249,
    source: 'chapter',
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

/** Each record in each locale and in each unit that tells it, at its gate. */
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

describe('the fifth season’s Winterfell cast', () => {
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

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      const other = otherOf(source)
      const view = reader(other, endOf(other))

      expect(opened(id, view)).toBe(false)
    },
  )
})

describe('the stage’s edge', () => {
  it.each(LOCALES)(
    'keeps Walda closed to a reader of the books at 271 and 272, in %s',
    (locale) => {
      // Her book gate is A Dance with Dragons' Reek III (304), past the
      // stage.
      expect(
        opened('walda-frey', reader('chapter', EDGE.chapter, locale)),
      ).toBe(false)
      expect(
        opened('walda-frey', reader('chapter', EDGE.chapter + 1, locale)),
      ).toBe(false)
    },
  )

  it.each(LOCALES)(
    'opens Lothor and Walda by the stage’s edge in their media, in %s',
    (locale) => {
      expect(
        opened('lothor-brune', reader('chapter', EDGE.chapter, locale)),
      ).toBe(true)
      expect(
        opened('walda-frey', reader('episode', EDGE.episode, locale)),
      ).toBe(true)
    },
  )

  it.each(LOCALES)(
    'tells a reader of the books at 271 none of the Winterfell of A Dance with Dragons, in %s',
    (locale) => {
      const edge = (id: string): Spot => ({
        id,
        unit: 'chapter',
        count: EDGE.chapter,
        locale,
      })
      const shared = STEPS.filter(
        ({ source, chapter }) => source === undefined && chapter > EDGE.chapter,
      )

      for (const { id, en, it: italian } of shared) {
        expect(shows(edge(id), locale === 'en' ? en : italian)).toBe(false)
      }

      // Theon is still Ramsay's prisoner at the Dreadfort, and Sansa still
      // hidden in the Vale.
      expect(
        shows(
          edge('theon-greyjoy'),
          locale === 'en' ?
            'Ramsay Snow’s prisoner at the Dreadfort'
          : 'Prigioniero di Ramsay Snow a Forte Terrore',
        ),
      ).toBe(true)
      expect(
        shows(
          edge('sansa-stark'),
          locale === 'en' ?
            'Hidden in the Vale as Alayne Stone, meant by Petyr Baelish for Harrold Hardyng'
          : 'Nascosta nella Valle come Alayne Stone, destinata da Petyr Baelish a Harrold Hardyng',
        ),
      ).toBe(true)
    },
  )
})

/** Each opening in each unit its record is told in and each locale. */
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
    ({ id, role, affiliation, gate, unit, locale }) => {
      expect(shows({ id, unit, count: gate, locale }, role[locale])).toBe(true)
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

describe.each(byUnit(STATUSES))(
  '$id: $value by $unit',
  ({ id, value, unit, ...step }) => {
    const pin = countIn(step, unit)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const status = (count: number): unknown =>
        archive.latestOf(reader(unit, count, locale), character(id), 'status')

      expect(status(pin - 1)).not.toBe(value)
      expect(status(pin)).toBe(value)
    })
  },
)

describe('the steps one medium alone tells', () => {
  // Read at the step's own number in the other medium and at that medium's
  // end: each step is filed in order in both units, so a step that lost
  // its `source` would be the latest one reached at its own number.
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” on $id to a reader of the other medium',
    ({ id, en, it: italian, source = 'episode', ...step }) => {
      const other = otherOf(source)

      for (const locale of LOCALES) {
        const text = locale === 'en' ? en : italian

        const atStep = countIn(step, other)

        expect(shows({ id, unit: other, count: atStep, locale }, text)).toBe(
          false,
        )
        expect(
          shows({ id, unit: other, count: endOf(other), locale }, text),
        ).toBe(false)
      }
    },
  )

  it.each(STATUSES.filter(({ source }) => source !== undefined))(
    'never gives $id $value to a reader of the other medium',
    ({ id, value, source = 'episode', ...step }) => {
      const other = otherOf(source)

      const atStep = reader(other, countIn(step, other))
      const atEnd = reader(other, endOf(other))

      expect(archive.latestOf(atStep, character(id), 'status')).not.toBe(value)
      expect(archive.latestOf(atEnd, character(id), 'status')).not.toBe(value)
    },
  )
})

describe('the season’s leads', () => {
  it('lists the Winterfell leads', () => {
    expect(archive.leads['season-5']).toStrictEqual(
      expect.arrayContaining(['sansa-stark', 'ramsay-snow', 'theon-greyjoy']),
    )
  })
})

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1854).
    const sharers = Object.entries(DRAWINGS)
      .filter(([other, strokes]) => other !== id && strokes === DRAWINGS[id])
      .map(([other]) => other)

    expect(sharers).toStrictEqual([])
  })

  // No step of the two changes how they look within the stage (#1854).
  it.each(byUnit(RECORDS))(
    'keeps $id’s first drawing by $unit to the end of that medium',
    ({ id, unit }) => {
      const view = reader(unit, endOf(unit))

      expect(REDRAWINGS[id]).toBeUndefined()
      expect(drawingOf(character(id), view).strokes).toStrictEqual(DRAWINGS[id])
    },
  )
})

/**
 * The stages the group's drawing child adds (#1854), by hand: `stage` is
 * the index among the record's stages, `previous` the drawing a reader of
 * that unit sees just before it (read from the art module), and `strokes`
 * and `accent` facts of the stage pinned by hand: how many strokes it has
 * and the path of its one accent stroke. Marillion's end in the sky cells
 * is the books' alone, so the show never draws it; it keeps the rose, now
 * laid flat with the lute.
 */
const STAGES: {
  accent: string
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  previous: Partial<Record<Unit, unknown>>
  source?: Unit
  stage: number
  strokes: number
}[] = [
  {
    id: 'marillion',
    episode: 43,
    chapter: 249,
    source: 'chapter',
    stage: 0,
    previous: { chapter: DRAWINGS.marillion },
    // The lute's body, its two snapped strings, its bridge and back, and
    // the ground; the accent is the rose.
    strokes: 10,
    accent: circle(54, 122, 7),
  },
]

describe('the table of stages', () => {
  it('lists every stage of the records it redraws', () => {
    const redrawn = new Set(STAGES.map((row) => row.id))

    for (const id of redrawn) {
      expect(REDRAWINGS[id]?.length).toBe(
        STAGES.filter((row) => row.id === id).length,
      )
    }
  })
})

describe.each(
  STAGES.flatMap((row) =>
    sidesOf(row, archive.series).flatMap((side) =>
      LOCALES.map((locale) => ({ ...row, ...side, locale })),
    ),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter in $locale',
  ({
    id,
    episode,
    chapter,
    source,
    stage: index,
    previous,
    unit,
    locale,
    ...side
  }) => {
    it('at its pin, not one before', () => {
      const owner = recordIn(archive, id)
      const stage = REDRAWINGS[id]?.[index]
      const before = previous[unit]

      expect(stage?.value).not.toStrictEqual(before)

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(before).toBeDefined()
      expect(
        drawingOf(owner, readerFor(archive, side.before, locale)).strokes,
      ).toStrictEqual(before)
      expect(
        drawingOf(owner, readerFor(archive, side.reached, locale)).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)

describe('the stages’ looks, pinned by hand', () => {
  it.each(STAGES)(
    'draws $id’s stage $stage in $strokes strokes around its accent',
    ({ id, stage: index, strokes, accent }) => {
      const value = REDRAWINGS[id]?.[index]?.value ?? []
      const accents = value.filter(({ role }) => role === 'accent')

      expect(value).toHaveLength(strokes)
      expect(accents.map(({ d }) => d)).toStrictEqual([accent])
    },
  )
})

describe('Marillion’s end', () => {
  it.each([EDGE.episode, endOf('episode')])(
    'never reaches a reader of the show, at episode %i',
    (count) => {
      const drawn = drawingOf(character('marillion'), reader('episode', count))

      expect(drawn.strokes).toStrictEqual(DRAWINGS.marillion)
    },
  )

  it.each(LOCALES)(
    'is drawn for a reader of the books at the stage’s edge, in %s',
    (locale) => {
      const drawn = drawingOf(
        character('marillion'),
        reader('chapter', EDGE.chapter, locale),
      )

      expect(drawn.strokes).toStrictEqual(REDRAWINGS['marillion']?.[0]?.value)
      expect(drawn.strokes).not.toStrictEqual(DRAWINGS.marillion)
    },
  )
})
