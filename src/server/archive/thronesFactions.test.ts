import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import {
  changesIn,
  countsAt,
  FACTION_UNITS,
  type FactionGate,
  type FactionMember,
  gatesIn,
  openAt,
  pinnedIn,
  readerOf,
} from '~/test/factionMembers'
import { loadedSeries } from '~/test/series'

import type { Reader } from './reader.server'

/**
 * Game of Thrones' factions (#2024), against pins taken from the inventory,
 * `docs/content-provenance/game-of-thrones-factions.md`.
 */

const { archive } = loadedSeries('game-of-thrones')

const readerAt = (unit: string, count: number): Reader =>
  readerOf(archive, unit, count)

/** Each faction, and the episode and the chapter that name it. */
const GATES: FactionGate[] = [
  ['nights-watch', 1, 1],
  ['house-stark', 1, 2],
  ['house-baratheon', 1, 2],
  ['house-greyjoy', 1, 2],
  ['house-lannister', 1, 3],
  ['house-targaryen', 1, 4],
  ['kingsguard', 1, 5],
  ['house-tyrell', 5, 4],
  ['house-arryn', 5, 5],
  ['house-tully', 6, 8],
  ['house-frey', 9, 57],
  ['house-bolton', 14, 54],
  ['house-martell', 5, 59],
  ['city-watch', 3, 19],
  ['iron-bank', 23, 21],
  ['sand-snakes', 42, 228],
  ['faith-militant', 44, 254],
  ['golden-company', 33, 239],
]

/**
 * Every member of every faction. None is tagged yet: each stage tags its own
 * (#2026 to #2031) and adds its rows here.
 */
const MEMBERS: Record<string, FactionMember[]> = {
  'nights-watch': [],
  'house-stark': [],
  'house-baratheon': [],
  'house-greyjoy': [],
  'house-lannister': [],
  'house-targaryen': [],
  'kingsguard': [],
  'house-tyrell': [],
  'house-arryn': [],
  'house-tully': [],
  'house-frey': [],
  'house-bolton': [],
  'house-martell': [],
  'city-watch': [],
  'iron-bank': [],
  'sand-snakes': [],
  'faith-militant': [],
  'golden-company': [],
}

/**
 * The last episode and the last chapter the pins cover: the ceilings of the
 * series' form (`src/lib/progress/series.ts`), the show's 73 episodes and the
 * five books' 344 chapters. The archive files seasons 7 and 8 too, so the
 * pins run past stage 6 to the end of each medium.
 */
const LAST = { chapter: 344, episode: 73 }

describe('the factions of Game of Thrones', () => {
  it.each(['episode', 'chapter'])(
    'open where each is named, and not one %s before',
    (unit) => {
      const gates = gatesIn(GATES, unit)

      for (const [id, gate] of gates) {
        expect(openAt(readerAt(unit, gate)), id).toContain(id)
        expect(
          gate === 1 ? [] : openAt(readerAt(unit, gate - 1)),
          id,
        ).not.toContain(id)
      }
      expect(openAt(readerAt(unit, 1000)).toSorted(byString())).toStrictEqual(
        gates.map(([id]) => id).toSorted(byString()),
      )
    },
  )

  it.each(
    Object.entries(MEMBERS).flatMap(([faction, members]) =>
      FACTION_UNITS.map((unit) => ({ faction, members, unit })),
    ),
  )(
    'gain and lose the members of $faction where the $unit tells it, and no other',
    ({ faction, members, unit }) => {
      const entity = archive.getEntity(faction)

      expect(
        entity === undefined ?
          {}
        : changesIn(archive, entity, [unit, LAST[unit]]),
      ).toStrictEqual(pinnedIn(members, unit))
    },
  )

  it('are all listed with their members', () => {
    expect(Object.keys(MEMBERS).toSorted(byString())).toStrictEqual(
      GATES.map(([id]) => id).toSorted(byString()),
    )
  })

  // Current / former / covered.
  it('count no member at the end of each medium', () => {
    const none = Object.fromEntries(GATES.map(([id]) => [id, '0/0/0']))

    expect(countsAt(archive, readerAt('episode', LAST.episode))).toStrictEqual(
      none,
    )
    expect(countsAt(archive, readerAt('chapter', LAST.chapter))).toStrictEqual(
      none,
    )
  })
})
