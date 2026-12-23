import { describe, expect, it } from 'vitest'

import type { Entity, LocalizedText } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, opened, recordIn, sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The earlier Wall records' waiting pins written in the sixth stage (#1984,
 * the inventory's section 2): each step at the episode and chapter that tell
 * it, by hand from the wikis, never read from the archive; `source` for one
 * medium alone. A book step's episode is the stage's episode at the same
 * point, as #1947 orders its own: it only orders the step.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  it: string
  source?: Unit
}[] = [
  // Jon VI of A Dance with Dragons: sent ranging with Dywen.
  {
    id: 'alliser-thorne',
    en: 'Brother of the Night’s Watch, sent ranging beyond the Wall by Jon Snow',
    it: 'Confratello dei Guardiani della notte, mandato da Jon Snow in ricognizione oltre la Barriera',
    episode: 54,
    chapter: 300,
    source: 'chapter',
  },
  // Melisandre I: the glamour lifted.
  {
    id: 'mance-rayder',
    en: 'Former King-Beyond-the-Wall, disguised as the Lord of Bones',
    it: 'Ex Re oltre la Barriera, sotto le sembianze del Lord delle Ossa',
    episode: 55,
    chapter: 303,
    source: 'chapter',
  },
  // Jon VII: gone from Castle Black, as Jon recalls.
  {
    id: 'mance-rayder',
    en: 'Former King-Beyond-the-Wall, gone south with six spearwives',
    it: 'Ex Re oltre la Barriera, partito verso sud con sei mogli di lancia',
    episode: 55,
    chapter: 307,
    source: 'chapter',
  },
  // Jon XI: the terms at Castle Black.
  {
    id: 'tormund',
    en: 'Wildling chief, allied with Jon Snow to bring his people south of the Wall',
    it: 'Capo dei bruti, alleato di Jon Snow per portare la sua gente a sud della Barriera',
    episode: 58,
    chapter: 325,
    source: 'chapter',
  },
  // "Mother's Mercy" and Jon XIII: among the brothers who stab Jon.
  {
    id: 'bowen-marsh',
    en: 'Head of the stewards of the Night’s Watch, among the mutineers against Jon Snow',
    it: 'Capo degli attendenti dei Guardiani della notte, tra gli ammutinati contro Jon Snow',
    episode: 50,
    chapter: 341,
  },
  // Jon VIII: the title of Queen's Hand, in Cotter Pyke's letters (#1973).
  {
    id: 'axell-florent',
    en: 'Hand of Queen Selyse',
    it: 'Primo Cavaliere della regina Selyse',
    episode: 56,
    chapter: 311,
    source: 'chapter',
  },
]

/**
 * The mutineers held in the ice cells in "Home", the show's alone, between
 * the mutiny and the hanging in "Oathbreaker".
 */
const HELD = ['alliser-thorne', 'othell-yarwyck', 'bowen-marsh', 'olly']

/** Hardhome opens in each medium at its own naming: 48 and Jon VIII. */
const HARDHOME = { id: 'hardhome', episode: 48, chapter: 311 }

/** The other medium's last count, past every number that orders a row. */
function otherCeiling(source: Unit): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: archive.series.chapterCeiling }
    : { mode: 'episode', episode: archive.series.episodeCeiling }
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** The role a reader at this bookmark sees on this record. */
function roleAt(id: string, bookmark: Bookmark): LocalizedText | undefined {
  const value = archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    'role',
  )
  return typeof value === 'object' ? value : undefined
}

/** The status a reader at this bookmark sees on this record. */
function statusAt(id: string, bookmark: Bookmark): unknown {
  return archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    'status',
  )
}

/** Hardhome's drawing a reader at this bookmark is sent. */
function hardhomeStrokes(bookmark: Bookmark): string {
  return JSON.stringify(
    drawingOf(
      recordIn(archive, HARDHOME.id),
      readerFor(archive, bookmark, 'en'),
    ).strokes,
  )
}

describe.each(
  STEPS.flatMap((step) =>
    sidesOf(step, archive.series).map((side) => ({ ...step, ...side })),
  ),
)('$id: role “$en” by $unit', ({ before, en, id, it: italian, reached }) => {
  it('at its pin, not one before', () => {
    expect(roleAt(id, before)?.en).not.toBe(en)
    expect(roleAt(id, reached)).toStrictEqual({ en, it: italian })
  })
})

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never gives $id “$en” in the other medium',
    ({ en, id, source = 'episode' }) => {
      expect(roleAt(id, otherCeiling(source))?.en).not.toBe(en)
    },
  )
})

describe.each(HELD)('%s in the ice cells', (id) => {
  // Captured, not imprisoned: held without a sentence (#1973).
  it('is captured from "Home", not one episode before', () => {
    expect(statusAt(id, { mode: 'episode', episode: 51 })).toBe('alive')
    expect(statusAt(id, { mode: 'episode', episode: 52 })).toBe('captured')
    expect(statusAt(id, { mode: 'episode', episode: 53 })).toBe('deceased')
  })

  // Pinned by hand: Jon XIII (341), which "Home" lists, orders the step.
  it('files the capture at chapter 341', () => {
    const steps = archive.dossierOf(recordIn(archive, id))?.status ?? []

    expect(steps.find(({ value }) => value === 'captured')).toMatchObject({
      episode: 52,
      chapter: 341,
      source: 'episode',
    })
  })

  it('is never captured for a reader of the books', () => {
    expect(statusAt(id, otherCeiling('episode'))).not.toBe('captured')
  })
})

describe('Hardhome in both media', () => {
  it.each(gateCases([HARDHOME], archive.series))(
    'opens by $unit in $locale at its gate, not one before',
    ({ before, locale, reached }) => {
      expect(opened(HARDHOME.id, readerFor(archive, before, locale))).toBe(
        false,
      )
      expect(opened(HARDHOME.id, readerFor(archive, reached, locale))).toBe(
        true,
      )
    },
  )

  it('tells a reader of the books what Jon VIII tells', () => {
    const page = placePage(
      HARDHOME.id,
      readerFor(archive, { mode: 'chapter', chapter: 311 }, 'en'),
    )
    const text = JSON.stringify(page)

    expect(text).toContain('The free folk who flee the dead make for it.')
    expect(text).not.toContain('Jon Snow')
    expect(text).not.toContain('army of the dead')
  })

  it('draws the overrun village for a viewer from 48, never for a reader', () => {
    const atGate = { mode: 'chapter', chapter: 311 } as const
    const lastChapter = otherCeiling('episode')
    const viewer = { mode: 'episode', episode: 48 } as const

    // The books never show it overrun: a reader keeps the first drawing.
    expect(hardhomeStrokes(lastChapter)).toBe(hardhomeStrokes(atGate))
    expect(hardhomeStrokes(viewer)).not.toBe(hardhomeStrokes(atGate))
  })
})
