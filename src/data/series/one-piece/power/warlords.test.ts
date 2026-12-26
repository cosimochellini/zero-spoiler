import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import type { BodyView } from '~/lib/view/power'
import { powerPage } from '~/server/archive/power.server'
import { factsOf } from '~/server/archive/project.server'
import { readerFor } from '~/server/archive/reader.server'
import { opReaderFor } from '~/test/archive'
import { recordIn, sidesOf } from '~/test/gates'
import { edges, type Steps, U, V } from '~/test/power'
import { ONE_PIECE_LOADED } from '~/test/series'

const { series } = ONE_PIECE_LOADED.archive

/** The Warlords at a bookmark, if the reader has met them. */
function warlordsAt(bookmark: Bookmark): BodyView | undefined {
  const page = powerPage(readerFor(ONE_PIECE_LOADED.archive, bookmark, 'en'))

  return page.bodies.find(({ id }) => id === 'warlords')
}

/** The Warlords' seats at a bookmark: holder ids, `vacant` or `unknown`. */
function seatsAt(bookmark: Bookmark): string[] | undefined {
  return warlordsAt(bookmark)?.seats.map((seat) =>
    seat.state === 'held' ? seat.holder.id : seat.state,
  )
}

/**
 * Every change, in the same order in both media: the chapter and episode
 * that tell it, and the seats from there on. A change named before its
 * holder's record opens is listed at the record's gate, with the seat
 * fogged until then (the rows that change nothing check that wait).
 */
const STEPS: [number, number, string[]][] = [
  [69, 31, ['dracule-mihawk', U, U, U, U, U, U]],
  // Crocodile is named a Warlord at ch. 113 / ep 67, his record opens later.
  [113, 67, ['dracule-mihawk', U, U, U, U, U, U]],
  [155, 92, ['dracule-mihawk', U, 'crocodile', U, U, U, U]],
  [211, 127, ['dracule-mihawk', U, V, U, U, U, U]],
  [
    233,
    151,
    ['dracule-mihawk', U, V, 'bartholomew-kuma', 'donquixote-doflamingo', U, U],
  ],
  // Moria is revealed a Warlord at ch. 448 / ep 343, his record opens later.
  [
    448,
    343,
    ['dracule-mihawk', U, V, 'bartholomew-kuma', 'donquixote-doflamingo', U, U],
  ],
  [
    455,
    349,
    [
      'dracule-mihawk',
      U,
      V,
      'bartholomew-kuma',
      'donquixote-doflamingo',
      'gecko-moria',
      U,
    ],
  ],
  [
    474,
    369,
    [
      'dracule-mihawk',
      U,
      'marshall-d-teach',
      'bartholomew-kuma',
      'donquixote-doflamingo',
      'gecko-moria',
      U,
    ],
  ],
  [
    516,
    410,
    [
      'dracule-mihawk',
      U,
      'marshall-d-teach',
      'bartholomew-kuma',
      'donquixote-doflamingo',
      'gecko-moria',
      'boa-hancock',
    ],
  ],
  [
    528,
    430,
    [
      'dracule-mihawk',
      'jinbe',
      'marshall-d-teach',
      'bartholomew-kuma',
      'donquixote-doflamingo',
      'gecko-moria',
      'boa-hancock',
    ],
  ],
  [
    557,
    466,
    [
      'dracule-mihawk',
      V,
      'marshall-d-teach',
      'bartholomew-kuma',
      'donquixote-doflamingo',
      'gecko-moria',
      'boa-hancock',
    ],
  ],
  [
    576,
    485,
    [
      'dracule-mihawk',
      V,
      V,
      'bartholomew-kuma',
      'donquixote-doflamingo',
      'gecko-moria',
      'boa-hancock',
    ],
  ],
  [
    581,
    490,
    [
      'dracule-mihawk',
      V,
      V,
      'bartholomew-kuma',
      'donquixote-doflamingo',
      V,
      'boa-hancock',
    ],
  ],
  [
    659,
    584,
    [
      'dracule-mihawk',
      'trafalgar-law',
      V,
      'bartholomew-kuma',
      'donquixote-doflamingo',
      V,
      'boa-hancock',
    ],
  ],
  [
    699,
    628,
    [
      'dracule-mihawk',
      'trafalgar-law',
      V,
      'bartholomew-kuma',
      V,
      V,
      'boa-hancock',
    ],
  ],
  // A Warlord not yet named holds the last free seat: fogged, not vacant.
  [
    700,
    629,
    [
      'dracule-mihawk',
      'trafalgar-law',
      'buggy',
      'bartholomew-kuma',
      V,
      U,
      'boa-hancock',
    ],
  ],
  [
    711,
    642,
    [
      'dracule-mihawk',
      'trafalgar-law',
      'buggy',
      'bartholomew-kuma',
      'donquixote-doflamingo',
      U,
      'boa-hancock',
    ],
  ],
  [
    713,
    643,
    [
      'dracule-mihawk',
      V,
      'buggy',
      'bartholomew-kuma',
      'donquixote-doflamingo',
      U,
      'boa-hancock',
    ],
  ],
  [
    801,
    746,
    ['dracule-mihawk', V, 'buggy', 'bartholomew-kuma', V, U, 'boa-hancock'],
  ],
  [
    802,
    751,
    [
      'dracule-mihawk',
      V,
      'buggy',
      'bartholomew-kuma',
      V,
      'edward-weevil',
      'boa-hancock',
    ],
  ],
]

const CHAPTERS: Steps = STEPS.map(([chapter, , seats]) => [chapter, seats])
const EPISODES: Steps = STEPS.map(([, episode, seats]) => [episode, seats])

describe('the Seven Warlords', () => {
  it.each(edges(CHAPTERS))(
    'seat at chapter $at what the manga has told',
    ({ at, before, seats }) => {
      expect(seatsAt({ mode: 'chapter', chapter: at - 1 })).toStrictEqual(
        before,
      )
      expect(seatsAt({ mode: 'chapter', chapter: at })).toStrictEqual(seats)
    },
  )

  it.each(edges(EPISODES))(
    'seat at episode $at what the anime has told',
    ({ at, before, seats }) => {
      expect(seatsAt({ mode: 'episode', episode: at - 1 })).toStrictEqual(
        before,
      )
      expect(seatsAt({ mode: 'episode', episode: at })).toStrictEqual(seats)
    },
  )

  it.each(sidesOf({ chapter: 956, episode: 957 }, series))(
    'ends at $unit $gate with the seats as they stood',
    ({ before, reached }) => {
      expect(warlordsAt(before)?.ended).toBe(false)
      expect(warlordsAt(reached)?.ended).toBe(true)
      expect(seatsAt(reached)).toStrictEqual(STEPS.at(-1)?.[2])
    },
  )

  it('titles every seat in Italian too', () => {
    const page = powerPage(
      readerFor(
        ONE_PIECE_LOADED.archive,
        { mode: 'chapter', chapter: 69 },
        'it',
      ),
    )
    const body = page.bodies.find(({ id }) => id === 'warlords')

    expect(body?.name).toBe('Flotta dei Sette')
    expect(body?.seats[0]?.title).toBe('Membro della Flotta dei Sette')
  })
})

/** A character's affiliation at a bookmark, as an English reader sees it. */
function affiliationAt(id: string, bookmark: Bookmark): unknown {
  return factsOf(
    recordIn(ONE_PIECE_LOADED.archive, id),
    opReaderFor(bookmark, 'en'),
  ).affiliation
}

/**
 * The character pages' affiliations moved to match the seats: each step,
 * as chapter and episode, with the text just before and from there on.
 */
const MOVES = [
  {
    id: 'crocodile',
    chapter: 211,
    episode: 127,
    before: 'Seven Warlords; Baroque Works, head',
    after: 'Former Warlord, under arrest',
  },
  {
    id: 'marshall-d-teach',
    chapter: 474,
    episode: 369,
    before: 'Blackbeard Pirates, captain; formerly of the Whitebeard Pirates',
    after:
      'Blackbeard Pirates, captain; Seven Warlords; formerly of the Whitebeard Pirates',
  },
  {
    id: 'gecko-moria',
    chapter: 581,
    episode: 490,
    before: 'Thriller Bark Pirates, captain; Seven Warlords of the Sea',
    after: 'Thriller Bark Pirates, captain; former Warlord',
  },
  {
    id: 'trafalgar-law',
    chapter: 713,
    episode: 643,
    before: 'Seven Warlords; Heart Pirates, captain',
    after: 'Former Warlord; Heart Pirates',
  },
  {
    id: 'donquixote-doflamingo',
    chapter: 801,
    episode: 746,
    before:
      'Seven Warlords; once captain of the Donquixote Pirates, king of Dressrosa and World Noble, under arrest',
    after:
      'Former Warlord; once captain of the Donquixote Pirates, king of Dressrosa and World Noble, under arrest',
  },
]

describe('the Warlords’ character pages', () => {
  it.each(MOVES)(
    'move $id’s affiliation at chapter $chapter and episode $episode',
    (move) => {
      for (const side of sidesOf(move, series)) {
        expect(affiliationAt(move.id, side.before)).toBe(move.before)
        expect(affiliationAt(move.id, side.reached)).toBe(move.after)
      }
    },
  )
})
