import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season4 } from '~/data/series/game-of-thrones/records/season-4'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { recordIn, sidesOf } from '~/test/gates'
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
 * Each season-4 King's Landing record's gate in each medium, as filed
 * (#1747); `source` for one medium, whose other number only orders the
 * record.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: 'chapter' | 'episode'
}[] = [
  { id: 'taena-merryweather', episode: 36, chapter: 210, source: 'chapter' },
]

/**
 * Every role step the fourth stage's King's Landing group adds to a
 * character an earlier stage filed, by its English text; `source` for a
 * step one medium alone tells.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  {
    id: 'tyrion-lannister',
    en: 'Accused of the king’s murder',
    episode: 32,
    chapter: 204,
  },
  {
    id: 'tyrion-lannister',
    en: 'Condemned for the king’s murder',
    episode: 38,
    chapter: 214,
  },
  { id: 'tyrion-lannister', en: 'Fugitive', episode: 40, chapter: 221 },
  {
    id: 'tommen-baratheon',
    en: 'King of the Seven Kingdoms',
    episode: 35,
    chapter: 216,
  },
  {
    id: 'margaery-tyrell',
    en: 'Widow of King Joffrey',
    episode: 32,
    chapter: 204,
  },
  {
    id: 'margaery-tyrell',
    en: 'Betrothed to King Tommen',
    episode: 35,
    chapter: 216,
  },
  {
    id: 'bronn',
    en: 'Knight betrothed to a noblewoman',
    episode: 37,
    chapter: 210,
    source: 'episode',
  },
  {
    id: 'bronn',
    en: 'Knight betrothed to Lollys Stokeworth',
    episode: 37,
    chapter: 210,
    source: 'chapter',
  },
]

/** Every status step the group adds to an earlier character. */
const STATUS_STEPS: {
  chapter: number
  episode: number
  id: string
  value: CharacterStatus
}[] = [
  { id: 'tyrion-lannister', episode: 32, chapter: 204, value: 'imprisoned' },
  { id: 'tyrion-lannister', episode: 40, chapter: 221, value: 'alive' },
]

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

describe('the fourth season’s King’s Landing cast', () => {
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
  it('lists the King’s Landing leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining([
        'tyrion-lannister',
        'cersei-lannister',
        'tywin-lannister',
      ]),
    )
  })
})

/**
 * Every stage of the drawings of the records the King's Landing group
 * redraws (#1755), with the medium the engine reads it in; `stage` is its
 * index among the record's stages. Tommen's crown is the stage's own; the
 * season-1 table, which filed him, walks every stage of his
 * (`thronesSeason1.test.ts`).
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: 'chapter' | 'episode'
  stage?: number
}[] = [{ id: 'tommen-baratheon', episode: 35, chapter: 216 }]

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
    const reached = reader('chapter', archive.series.chapterCeiling)
    // A drawing no other record shares: not the placeholder bust (#1755).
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
