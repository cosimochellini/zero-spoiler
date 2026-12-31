import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season4 } from '~/data/series/game-of-thrones/records/season-4'
import { season7 } from '~/data/series/game-of-thrones/records/season-7'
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
  throw new Error('Named corpse tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * The two named corpses of season 7 (#2601; owner, 2026-12-30: a corpse
 * named on screen counts as a character), by their show gates, with the
 * module that files each, its opening role, affiliation and status
 * (`opens`). Both are the show's alone: chapter 344 only orders them.
 * Weyland is named over his body at the Citadel in "Dragonstone" (61);
 * Sally is named by her father in "Breaker of Chains" (33).
 */
const RECORDS: {
  affiliation: Text
  episode: number
  id: keyof typeof DRAWINGS
  module: { entries: { id: string }[] }
  opens: CharacterStatus
  role: Text
}[] = [
  {
    id: 'weyland',
    module: season7,
    episode: 61,
    opens: 'deceased',
    role: { en: 'Maester of the Citadel', it: 'Maestro della Cittadella' },
    affiliation: { en: 'The Citadel', it: 'Cittadella' },
  },
  {
    id: 'sally',
    module: season4,
    episode: 33,
    opens: 'alive',
    role: { en: 'A farmer’s daughter', it: 'Figlia di un contadino' },
    affiliation: { en: 'No house', it: 'Nessuna casata' },
  },
]

/**
 * Each death after a gate, pinned to the episode that tells it: the
 * Brotherhood find Sally and her father dead in their house in
 * "Dragonstone" (61).
 */
const DEATHS = [{ id: 'sally', gate: 33, death: 61 }]

/** The chapter that only orders every show-only record past the books. */
const ORDER = 344

/** The seventh stage's last episode (#2548). */
const EDGE = 67

/** A reader at this count of this unit, in this locale. */
function reader(unit: Unit, count: number, locale: Locale = 'en'): Reader {
  const bookmark: Bookmark =
    unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }

  return readerFor(archive, bookmark, locale)
}

/** Each record in each locale. */
const GATES = RECORDS.flatMap((record) =>
  LOCALES.map((locale) => ({ ...record, locale })),
)

/** Each death in each locale. */
const DEATHS_BY_LOCALE = DEATHS.flatMap((death) =>
  LOCALES.map((locale) => ({ ...death, locale })),
)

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

describe('the named corpses of season 7', () => {
  it.each(RECORDS)('files $id in its season’s module', ({ id, module }) => {
    expect(module.entries.map((entry) => entry.id)).toContain(id)
  })

  it.each(RECORDS)('files $id as the show’s alone', ({ id }) => {
    const record = character(id)

    expect(record.source).toBe('episode')
    expect(record.revealedAtChapter).toBe(ORDER)
  })

  it.each(GATES)(
    'opens $id at its named scene, episode $episode, in $locale',
    ({ id, episode, locale }) => {
      expect(opened(id, reader('episode', episode, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one episode before it in $locale',
    ({ id, episode, locale }) => {
      expect(opened(id, reader('episode', episode - 1, locale))).toBe(false)
    },
  )

  it.each(GATES)(
    'draws $id at its gate in $locale, and not one episode before',
    ({ id, episode, locale }) => {
      const strokes = JSON.stringify(
        drawingOf(character(id), reader('episode', episode, locale)).strokes,
      )
      const page = (count: number): string =>
        JSON.stringify(
          characterPage(id, reader('episode', count, locale)) ?? null,
        )

      expect(page(episode - 1)).not.toContain(strokes)
      expect(page(episode)).toContain(strokes)
    },
  )

  it.each(RECORDS)('never opens $id to a reader of the books', ({ id }) => {
    expect(opened(id, reader('chapter', ORDER))).toBe(false)
    expect(opened(id, reader('chapter', archive.series.chapterCeiling))).toBe(
      false,
    )
  })

  it.each(RECORDS)('opens $id by the stage’s edge', ({ id }) => {
    expect(opened(id, reader('episode', EDGE))).toBe(true)
  })
})

/** A dated step, as a timeline files it. */
interface WhenOfOptions {
  chapter?: number | undefined
  episode: number
  source?: undefined | Unit
}

/** When a step is told: episode, chapter and medium. */
interface WhenOfResult {
  at: number
  chapter: number | undefined
  source: undefined | Unit
}

/** When each step of a timeline is told. */
function whenOf(
  timeline: undefined | WhenOfOptions[],
): undefined | WhenOfResult[] {
  return timeline?.map(({ episode, chapter, source }) => ({
    at: episode,
    chapter,
    source,
  }))
}

/** Whether this record's page for this reader names this whole string. */
function shows(id: string, view: Reader, text: string): boolean {
  // A page names a role or a status as a whole string of its own.
  return JSON.stringify(characterPage(id, view) ?? null).includes(
    JSON.stringify(text),
  )
}

describe('the named corpses’ steps', () => {
  it.each(GATES)(
    '$id is $opens at its gate in $locale',
    ({ id, episode, opens, locale }) => {
      expect(
        archive.latestOf(
          reader('episode', episode, locale),
          character(id),
          'status',
        ),
      ).toBe(opens)
    },
  )

  it.each(GATES)(
    '$id opens with its role and affiliation in $locale, not one episode before',
    ({ id, episode, locale, role, affiliation }) => {
      const view = reader('episode', episode, locale)

      expect(shows(id, view, role[locale])).toBe(true)
      expect(
        shows(id, reader('episode', episode - 1, locale), role[locale]),
      ).toBe(false)
      expect(
        archive.latestOf(view, character(id), 'affiliation'),
      ).toStrictEqual(affiliation)
    },
  )

  // Each affiliation opens with its record: one step, at its gate, the
  // show's alone.
  it.each(RECORDS)('files $id’s affiliation at its gate', ({ id, episode }) => {
    const dossier = archive.dossierOf(character(id))
    const gate = { at: episode, chapter: ORDER, source: 'episode' }

    expect(whenOf(dossier?.affiliation)).toStrictEqual([gate])
  })

  it('files Weyland’s status once, deceased at his gate', () => {
    const dossier = archive.dossierOf(character('weyland'))

    expect(whenOf(dossier?.status)).toStrictEqual([
      { at: 61, chapter: ORDER, source: 'episode' },
    ])
  })

  it.each(DEATHS)(
    'files $id’s status at $gate and the death at $death',
    ({ id, gate, death }) => {
      const dossier = archive.dossierOf(character(id))

      expect(whenOf(dossier?.status)).toStrictEqual([
        { at: gate, chapter: ORDER, source: 'episode' },
        { at: death, chapter: ORDER, source: 'episode' },
      ])
    },
  )

  it.each(DEATHS_BY_LOCALE)(
    'keeps $id alive one episode before the death and deceased at it, in $locale',
    ({ id, death, locale }) => {
      const status = (count: number): string | undefined =>
        archive.latestOf(
          reader('episode', count, locale),
          character(id),
          'status',
        )

      expect([status(death - 1), status(death)]).toStrictEqual([
        'alive',
        'deceased',
      ])
    },
  )
})

describe('the named corpses’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#2565,
    // #2568).
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== id && strokes === DRAWINGS[id])
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  // Weyland opens dead, so his first drawing is his last (#2565).
  it('keeps Weyland’s first drawing to the stage’s edge', () => {
    expect(REDRAWINGS['weyland']).toBeUndefined()
    expect(
      drawingOf(character('weyland'), reader('episode', EDGE)).strokes,
    ).toStrictEqual(DRAWINGS.weyland)
  })

  // Sally's pot goes cold in "Dragonstone" (61), where the Brotherhood
  // find her, her one stage, the show's alone (#2568).
  const STAGES: { death: number; gate: number; id: keyof typeof DRAWINGS }[] = [
    { id: 'sally', gate: 33, death: 61 },
  ]

  it.each(STAGES)(
    'files $id’s one drawing stage at $death, the show’s alone',
    ({ id, death }) => {
      expect(
        REDRAWINGS[id]?.map(({ episode, chapter, source }) => ({
          episode,
          chapter,
          source,
        })),
      ).toStrictEqual([{ episode: death, chapter: ORDER, source: 'episode' }])
    },
  )

  it.each(STAGES)(
    'changes $id’s drawing at $death, not one episode before',
    ({ id, gate, death }) => {
      const strokes = (count: number): unknown =>
        drawingOf(character(id), reader('episode', count)).strokes

      expect(strokes(gate)).toStrictEqual(DRAWINGS[id])
      expect(strokes(death - 1)).toStrictEqual(DRAWINGS[id])
      expect(strokes(death)).toStrictEqual(REDRAWINGS[id]?.[0]?.value)
      expect(strokes(death)).not.toStrictEqual(DRAWINGS[id])
    },
  )

  it.each(STAGES)(
    'keeps $id’s first drawing for a reader of the books, whom its show-only source closes it to',
    ({ id }) => {
      expect(
        drawingOf(
          character(id),
          reader('chapter', archive.series.chapterCeiling),
        ).strokes,
      ).toStrictEqual(DRAWINGS[id])
    },
  )
})
