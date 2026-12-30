import { describe, expect, it } from 'vitest'

import type { DRAWINGS } from '~/data/series/game-of-thrones/art'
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
  throw new Error('Season 7 tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/**
 * Each season-7 record of the war in the south, by its show gate, as filed
 * (#2570). Every one is the show's alone: chapter 344 only orders it.
 * `opens` is the status at the gate.
 */
const RECORDS: {
  episode: number
  id: keyof typeof DRAWINGS
  opens: CharacterStatus
}[] = [{ id: 'dickon-tarly', episode: 62, opens: 'alive' }]

/** The chapter that only orders every season-7 record (#852, #2548). */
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

describe('the seventh season’s war in the south', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season7.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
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

describe('the new records’ status', () => {
  it.each(RECORDS)('$id is $opens at its gate', ({ id, episode, opens }) => {
    expect(
      archive.latestOf(reader('episode', episode), character(id), 'status'),
    ).toBe(opens)
  })

  // Each record's affiliation opens with it: one step, at its gate, the
  // show's alone.
  it.each(RECORDS)('files $id’s affiliation at its gate', ({ id, episode }) => {
    const dossier = archive.dossierOf(character(id))
    const gate = { at: episode, chapter: ORDER, source: 'episode' }

    expect(whenOf(dossier?.affiliation)).toStrictEqual([gate])
  })

  // Each death after a gate, pinned to the episode that tells it: Dickon
  // refuses to bend the knee and Drogon burns him in "Eastwatch" (65).
  const DEATHS = [{ id: 'dickon-tarly', gate: 62, death: 65 }]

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

  it.each(DEATHS)(
    'keeps $id alive one episode before the death and deceased at it',
    ({ id, death }) => {
      const status = (count: number): string | undefined =>
        archive.latestOf(reader('episode', count), character(id), 'status')

      expect([status(death - 1), status(death)]).toStrictEqual([
        'alive',
        'deceased',
      ])
    },
  )
})

describe('the season’s leads', () => {
  it('lists the leads of the war in the south', () => {
    expect(archive.leads['season-7']).toStrictEqual(
      expect.arrayContaining([
        'asha-greyjoy',
        'ellaria-sand',
        'olenna-tyrell',
        'randyll-tarly',
      ]),
    )
  })
})
