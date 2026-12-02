import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season4 } from '~/data/series/game-of-thrones/records/season-4'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { drawnIn, recordIn, sidesOf, unlisted } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 4 tests require Game of Thrones')
}
const { archive } = series

/**
 * Each season-4 Eyrie record's gate in each medium, as filed (#1749);
 * `source` for one medium, whose other number only orders the record.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: 'chapter' | 'episode'
}[] = [
  { id: 'oswell-kettleblack', episode: 35, chapter: 212, source: 'chapter' },
]

/**
 * Every role step the fourth stage's Eyrie group adds to a character an
 * earlier stage filed, by its English text; `source` for a step one medium
 * alone tells.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  {
    id: 'sansa-stark',
    en: 'Fugitive under Petyr Baelish’s protection',
    episode: 33,
    chapter: 205,
  },
  {
    id: 'sansa-stark',
    en: 'Hidden in the Vale as Alayne, Petyr Baelish’s niece',
    episode: 35,
    chapter: 212,
    source: 'episode',
  },
  {
    id: 'sansa-stark',
    en: 'Hidden in the Vale as Alayne Stone, Petyr Baelish’s bastard daughter',
    episode: 35,
    chapter: 212,
    source: 'chapter',
  },
  {
    id: 'lysa-arryn',
    en: 'Lady of the Eyrie, wife of Petyr Baelish',
    episode: 35,
    chapter: 212,
  },
  {
    id: 'petyr-baelish',
    en: 'Lord of Harrenhal and husband of Lysa Arryn',
    episode: 35,
    chapter: 212,
  },
  {
    id: 'petyr-baelish',
    en: 'Lord of Harrenhal and widower of Lysa Arryn',
    episode: 37,
    chapter: 224,
  },
  {
    id: 'marillion',
    en: 'Singer accused of Lady Lysa’s death',
    episode: 37,
    chapter: 224,
    source: 'chapter',
  },
]

/** Every status step the group adds to an earlier character. */
const STATUS_STEPS: {
  chapter: number
  episode: number
  id: string
  value: CharacterStatus
}[] = [{ id: 'sansa-stark', episode: 33, chapter: 205, value: 'alive' }]

type Unit = 'chapter' | 'episode'
const UNITS: Unit[] = ['episode', 'chapter']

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

/** Each record in each locale and in each unit that tells it, at its gate. */
const GATES = RECORDS.flatMap((record) =>
  LOCALES.flatMap((locale) =>
    UNITS.filter((unit) => (record.source ?? unit) === unit).map((unit) => ({
      id: record.id,
      gate: unit === 'chapter' ? record.chapter : record.episode,
      locale,
      unit,
    })),
  ),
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

describe('the fourth season’s Eyrie cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season4.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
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

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(opened(id, otherAtTheEnd(source))).toBe(false)
    },
  )
})

describe('the new records’ status', () => {
  it.each(
    RECORDS.flatMap((record) =>
      UNITS.filter((unit) => (record.source ?? unit) === unit).map((unit) => ({
        ...record,
        unit,
      })),
    ),
  )('$id is alive at its $unit gate', ({ id, episode, chapter, unit }) => {
    const gate = unit === 'chapter' ? chapter : episode

    expect(archive.latestOf(reader(unit, gate), character(id), 'status')).toBe(
      'alive',
    )
  })
})

describe.each(
  STEPS.flatMap((step) =>
    UNITS.filter((unit) => (step.source ?? unit) === unit).map((unit) => ({
      ...step,
      unit,
    })),
  ),
)('$id: “$en” by $unit', ({ id, en, episode, chapter, unit }) => {
  // A page names a role as a whole string of its own.
  const shown = (count: number): boolean =>
    JSON.stringify(characterPage(id, reader(unit, count)) ?? null).includes(
      JSON.stringify(en),
    )

  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? chapter : episode

    expect(shown(pin - 1)).toBe(false)
    expect(shown(pin)).toBe(true)
  })
})

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” to a reader of the other medium',
    ({ id, en, source = 'episode' }) => {
      const page = JSON.stringify(
        characterPage(id, otherAtTheEnd(source)) ?? null,
      )

      expect(page).not.toContain(JSON.stringify(en))
    },
  )
})

describe.each(
  STATUS_STEPS.flatMap((step) => UNITS.map((unit) => ({ ...step, unit }))),
)('$id: $value by $unit', ({ id, value, episode, chapter, unit }) => {
  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? chapter : episode
    const status = (count: number): unknown =>
      archive.latestOf(reader(unit, count), character(id), 'status')

    expect(status(pin - 1)).not.toBe(value)
    expect(status(pin)).toBe(value)
  })
})

describe('the season’s leads', () => {
  it('lists the Eyrie leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining(['sansa-stark', 'petyr-baelish']),
    )
  })
})

/**
 * Every stage of the drawings of the records the Eyrie group redraws
 * (#1757), with the medium the engine reads it in; `stage` is its index
 * among the record's stages. The fourth stage adds none to them: Lysa's
 * fall (37/224) and Petyr's Arryn badge (38/224) were drawn before it, and
 * the season-1 table, which filed both, walks them too
 * (`thronesSeason1.test.ts`).
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: 'chapter' | 'episode'
  stage?: number
}[] = [
  { id: 'lysa-arryn', episode: 37, chapter: 224 },
  { id: 'petyr-baelish', episode: 38, chapter: 224 },
  {
    id: 'petyr-baelish',
    episode: 67,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
]

/** The drawings the table's stages are read against. */
const ART = { drawings: DRAWINGS, redrawings: REDRAWINGS }

describe('the table of stages', () => {
  it('lists every stage of each record it redraws', () => {
    expect(unlisted(STAGES, REDRAWINGS)).toStrictEqual([])
  })
})

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    const reached = reader('chapter', archive.series.chapterCeiling)
    // A drawing no other record shares: not the placeholder bust (#1757).
    const sharers = Object.entries(DRAWINGS)
      .filter(([other, strokes]) => other !== id && strokes === DRAWINGS[id])
      .map(([other]) => other)

    expect(sharers).toStrictEqual([])
    expect(drawingOf(recordIn(archive, id), reached).strokes).toStrictEqual(
      DRAWINGS[id],
    )
    expect(REDRAWINGS[id]).toBeUndefined()
  })
})

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, unit, stage: index = 0, ...side }) => {
    const stage = REDRAWINGS[id]?.[index]
    // The drawing just before is the last earlier stage this unit reads.
    const previous = drawnIn(STAGES, ART, { id, unit, below: index })

    it('at its pin, not one before', () => {
      const owner = recordIn(archive, id)

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, side.before, 'en')).strokes,
      ).toStrictEqual(previous)
      expect(
        drawingOf(owner, readerFor(archive, side.reached, 'en')).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)
