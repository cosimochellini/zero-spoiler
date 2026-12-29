import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season5 } from '~/data/series/game-of-thrones/records/season-5'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { CharacterStatus } from '~/lib/view/records'
import { recordIn, sidesOf, slotOpen, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { otherAtTheEnd, reader } from '~/test/thrones'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 5 tests require Game of Thrones')
}
const { archive } = series

/**
 * Each season-5 King's Landing record's gate in each medium, as filed
 * (#1842); `source` for one medium, whose other number only orders the
 * record; `opens` for a status other than alive at the gate.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  opens?: CharacterStatus
  source?: Unit
}[] = [
  { id: 'high-sparrow', episode: 43, chapter: 262 },
  { id: 'osney-kettleblack', episode: 42, chapter: 243, source: 'chapter' },
  { id: 'aurane-waters', episode: 42, chapter: 242, source: 'chapter' },
  // #2506, filed with the Iron Throne's ranks.
  { id: 'paxter-redwyne', episode: 42, chapter: 242, source: 'chapter' },
  { id: 'orton-merryweather', episode: 42, chapter: 243, source: 'chapter' },
  { id: 'harys-swyft', episode: 42, chapter: 243, source: 'chapter' },
  { id: 'gyles-rosby', episode: 41, chapter: 233, source: 'chapter' },
  { id: 'falyse-stokeworth', episode: 43, chapter: 250, source: 'chapter' },
  { id: 'balman-byrch', episode: 43, chapter: 250, source: 'chapter' },
  {
    id: 'blue-bard',
    episode: 46,
    chapter: 265,
    source: 'chapter',
    opens: 'captured',
  },
]

/**
 * Every role step the group adds after a record's gate, new records' and
 * earlier stages' alike, by its English and Italian text; `source` for a step
 * one medium alone tells.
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
    id: 'high-sparrow',
    en: 'High Septon',
    it: 'Alto Septon',
    episode: 44,
    chapter: 262,
  },
  {
    id: 'aurane-waters',
    en: 'Grand admiral',
    it: 'Grande ammiraglio',
    episode: 42,
    chapter: 243,
    source: 'chapter',
  },
  // #2506: Kevan's council, in Cersei I of A Dance with Dragons.
  {
    id: 'paxter-redwyne',
    en: 'Master of ships',
    it: 'Maestro delle navi',
    episode: 48,
    chapter: 326,
    source: 'chapter',
  },
  {
    id: 'aurane-waters',
    en: 'Fled with the royal fleet',
    it: 'Fuggito con la flotta reale',
    episode: 47,
    chapter: 269,
    source: 'chapter',
  },
  {
    id: 'orton-merryweather',
    en: 'Hand of the King',
    it: 'Primo Cavaliere del re',
    episode: 46,
    chapter: 265,
    source: 'chapter',
  },
  {
    id: 'orton-merryweather',
    en: 'Former Hand, fled from court',
    it: 'Ex Primo Cavaliere, fuggito dalla corte',
    episode: 47,
    chapter: 269,
    source: 'chapter',
  },
  {
    id: 'harys-swyft',
    en: 'Master of coin',
    it: 'Maestro del conio',
    episode: 46,
    chapter: 265,
    source: 'chapter',
  },
  {
    id: 'harys-swyft',
    en: 'Governing the realm with Pycelle',
    it: 'Al governo del regno con Pycelle',
    episode: 47,
    chapter: 269,
    source: 'chapter',
  },
  {
    id: 'cersei-lannister',
    en: 'Queen regent for King Tommen',
    it: 'Regina reggente per re Tommen',
    episode: 41,
    chapter: 229,
    source: 'chapter',
  },
  {
    id: 'margaery-tyrell',
    en: 'Queen, wife of King Tommen',
    it: 'Regina, moglie di re Tommen',
    episode: 43,
    chapter: 238,
  },
  {
    id: 'lancel-lannister',
    en: 'Penitent, devoted to the Faith',
    it: 'Penitente, devoto alla Fede',
    episode: 41,
    chapter: 233,
  },
  {
    id: 'lancel-lannister',
    en: 'Sworn to the Faith Militant',
    it: 'Votato al Credo Militante',
    episode: 44,
    chapter: 262,
  },
  {
    id: 'kevan-lannister',
    en: 'Lord Tywin’s brother, gone from court',
    it: 'Fratello di lord Tywin, lontano dalla corte',
    episode: 42,
    chapter: 242,
  },
  {
    id: 'kevan-lannister',
    en: 'Hand of the King',
    it: 'Primo Cavaliere del re',
    episode: 48,
    chapter: 326,
    source: 'episode',
  },
  {
    id: 'qyburn',
    en: 'Master of whisperers',
    it: 'Maestro dei sussurri',
    episode: 42,
    chapter: 243,
  },
  {
    id: 'qyburn',
    en: 'Off the small council, still running the whisperers',
    it: 'Fuori dal concilio ristretto, ancora a capo dei sussurratori',
    episode: 47,
    chapter: 269,
    source: 'chapter',
  },
  {
    id: 'mace-tyrell',
    en: 'Lord of Highgarden and master of coin',
    it: 'Lord di Alto Giardino e maestro del conio',
    episode: 42,
    chapter: 243,
    source: 'episode',
  },
  {
    id: 'osmund-kettleblack',
    en: 'In command of the Kingsguard',
    it: 'Al comando della Guardia reale',
    episode: 42,
    chapter: 253,
    source: 'chapter',
  },
  {
    id: 'taena-merryweather',
    en: 'Queen Cersei’s confidante',
    it: 'Confidente della regina Cersei',
    episode: 42,
    chapter: 242,
    source: 'chapter',
  },
  {
    id: 'taena-merryweather',
    en: 'Fled from court with her husband',
    it: 'Fuggita dalla corte con il marito',
    episode: 47,
    chapter: 269,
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
  { id: 'cersei-lannister', episode: 47, chapter: 269, value: 'captured' },
  // The show's release after the walk; the books' walk keeps its later
  // threshold in A Dance with Dragons (#852).
  { id: 'cersei-lannister', episode: 50, chapter: 337, value: 'alive' },
  { id: 'margaery-tyrell', episode: 46, chapter: 269, value: 'captured' },
  {
    id: 'loras-tyrell',
    episode: 44,
    chapter: 258,
    source: 'episode',
    value: 'captured',
  },
  {
    id: 'osney-kettleblack',
    episode: 47,
    chapter: 269,
    source: 'chapter',
    value: 'captured',
  },
  {
    id: 'gyles-rosby',
    episode: 46,
    chapter: 265,
    source: 'chapter',
    value: 'deceased',
  },
  {
    id: 'falyse-stokeworth',
    episode: 44,
    chapter: 258,
    source: 'chapter',
    value: 'captured',
  },
  {
    id: 'balman-byrch',
    episode: 44,
    chapter: 258,
    source: 'chapter',
    value: 'deceased',
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The fifth stage's last episode and chapter (#1834). */
const EDGE = { episode: 50, chapter: 271 }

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

describe('the fifth season’s King’s Landing cast', () => {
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

describe('Lancel’s Faith Militant', () => {
  // Both media: the show's Faith Militant in "Sons of the Harpy" (44), the
  // books' Warrior's Sons by Cersei VIII (262).
  const PIN = { episode: 44, chapter: 262 }
  // Reworded to keep his birth house (#2030).
  const AFFILIATION = {
    en: 'Faith Militant, born into House Lannister',
    it: 'Credo Militante, nato in Casa Lannister',
  }

  it.each(UNITS.flatMap((unit) => LOCALES.map((locale) => ({ unit, locale }))))(
    'joins it by $unit at its pin, not one before, in $locale',
    ({ unit, locale }) => {
      const record = character('lancel-lannister')
      const joined = (count: number): unknown =>
        archive.latestOf(reader(unit, count, locale), record, 'affiliation')

      expect(joined(PIN[unit] - 1)).not.toStrictEqual(AFFILIATION)
      expect(joined(PIN[unit])).toStrictEqual(AFFILIATION)
      expect(
        shows(
          { id: 'lancel-lannister', unit, count: PIN[unit], locale },
          AFFILIATION[locale],
        ),
      ).toBe(true)
    },
  )
})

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
  it('keeps Cersei held by the Faith for a reader of the books at 271', () => {
    // Her walk and release are A Dance with Dragons' (337), past the stage.
    expect(
      archive.latestOf(
        reader('chapter', EDGE.chapter),
        character('cersei-lannister'),
        'status',
      ),
    ).toBe('captured')
  })
})

describe('the season’s leads', () => {
  it('lists the King’s Landing leads', () => {
    expect(archive.leads['season-5']).toStrictEqual(
      expect.arrayContaining([
        'cersei-lannister',
        'high-sparrow',
        'margaery-tyrell',
      ]),
    )
  })
})

/**
 * Every stage the group's drawing child adds (#1850), with the medium the
 * engine reads it in; `stage` is its index among the record's stages.
 * Gyles's and Balman's deaths are the books' alone, as their records are.
 * Cersei's walk keeps the pair of her release step, so a book reader meets
 * it only in A Dance with Dragons; the season-1 table, which filed her,
 * walks every stage of hers (`thronesSeason1.test.ts`). The High Sparrow's
 * death is the show's alone, drawn by the sixth stage's child (#1946).
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: Unit
  stage?: number
}[] = [
  { id: 'gyles-rosby', episode: 46, chapter: 265, source: 'chapter' },
  { id: 'balman-byrch', episode: 44, chapter: 258, source: 'chapter' },
  { id: 'cersei-lannister', episode: 50, chapter: 337 },
  { id: 'high-sparrow', episode: 60, chapter: 344, source: 'episode' },
]

/** The records with a stage in `STAGES`. */
const STAGED = new Set(STAGES.map(({ id }) => id))

interface StageOfResult {
  previous: unknown
  stage: (typeof REDRAWINGS)[string][number] | undefined
}

/** A record's stage by its index, and the drawing just before it. */
function stageOf(id: keyof typeof DRAWINGS, index: number): StageOfResult {
  const stages = REDRAWINGS[id] ?? []

  return {
    previous: stages[index - 1]?.value ?? DRAWINGS[id],
    stage: stages[index],
  }
}

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1850).
    const sharers = Object.entries(DRAWINGS)
      .filter(([other, strokes]) => other !== id && strokes === DRAWINGS[id])
      .map(([other]) => other)

    expect(sharers).toStrictEqual([])
  })

  it.each(RECORDS.filter(({ id }) => !STAGED.has(id)))(
    'keeps $id’s drawing to the end of the books',
    ({ id }) => {
      const reached = reader('chapter', archive.series.chapterCeiling)

      expect(REDRAWINGS[id]).toBeUndefined()
      expect(drawingOf(recordIn(archive, id), reached).strokes).toStrictEqual(
        DRAWINGS[id],
      )
    },
  )

  it('keeps Cersei’s walk from a book reader at the stage’s edge', () => {
    const cersei = recordIn(archive, 'cersei-lannister')

    expect(
      drawingOf(cersei, reader('chapter', EDGE.chapter)).strokes,
    ).toStrictEqual(DRAWINGS['cersei-lannister'])
  })
})

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({
      ...stage,
      ...side,
      index: stage.stage ?? 0,
    })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, index, before, reached }) => {
    it('at its pin, not one before', () => {
      const owner = recordIn(archive, id)
      const { previous, stage } = stageOf(id, index)

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, before, 'en')).strokes,
      ).toStrictEqual(previous)
      expect(
        drawingOf(owner, readerFor(archive, reached, 'en')).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)

describe.each(
  STAGES.filter(
    ({ id, source }) =>
      source !== undefined && recordIn(archive, id).source !== undefined,
  ),
)('$id’s stage at $episode/$chapter', ({ id }) => {
  it('never reaches a reader of the other medium', () => {
    // A books-only record has no page for a show reader at all.
    expect(
      characterPage(id, reader('episode', archive.series.episodeCeiling)),
    ).toBeUndefined()
  })
})

describe('the High Sparrow’s death', () => {
  it('keeps the bowl whole for a reader of the books at their end', () => {
    // The show's alone: the books leave him alive, so a book reader who has
    // reached the epilogue still sees the first drawing.
    const sparrow = recordIn(archive, 'high-sparrow')

    expect(drawingOf(sparrow, otherAtTheEnd('episode')).strokes).toStrictEqual(
      DRAWINGS['high-sparrow'],
    )
  })
})
