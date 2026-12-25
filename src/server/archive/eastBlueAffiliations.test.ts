import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import {
  FACTION_UNITS,
  type FactionUnit,
  readerOf,
} from '~/test/factionMembers'
import { loadedSeries } from '~/test/series'

/**
 * The affiliation lines of the East Blue's characters that #2009 adds, moves
 * or rewords: each scene in each medium, and the English line before and from
 * it. Who is in which group is pinned in `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

type Line = [
  id: string,
  episode: number,
  chapter: number,
  from: string,
  to: string,
]

const ARRESTED = 'Defeated, under Marine arrest'
const OFFICER = 'Arlong Pirates, officer'

const LINES: Line[] = [
  // The anime demotes him in episode 45, the manga on the cover of ch. 168.
  ['fullbody', 45, 168, 'Marines, lieutenant', 'Marines, demoted'],
  ['fullbody', 128, 217, 'Marines, demoted', 'Marines, Hina’s unit'],
  [
    'gold-roger',
    398,
    504,
    'Pirate captain; King of the Pirates',
    'Roger Pirates, captain; King of the Pirates',
  ],
  ['koby', 879, 903, 'Marines, sergeant major', 'Marines, captain'],
  ['koby', 1113, 1080, 'Marines, captain', 'Marines, captain, member of SWORD'],
  ['helmeppo', 68, 83, 'Captain Morgan’s son', 'Marines, chore boy'],
  ['helmeppo', 879, 903, 'Marines, sergeant', 'Marines, lieutenant commander'],
  [
    'helmeppo',
    1114,
    1080,
    'Marines, lieutenant commander',
    'Marines, lieutenant commander, member of SWORD',
  ],
  [
    'nami',
    31,
    71,
    'Thief on her own account',
    'Arlong Pirates, officer and cartographer',
  ],
  [
    'nami',
    37,
    81,
    'Arlong Pirates, officer and cartographer',
    'On her own, against Arlong',
  ],
  [
    'kuro',
    17,
    40,
    'Black Cat Pirates, captain, hidden as a butler',
    'Black Cat Pirates; defeated, fled',
  ],
  [
    'ninjin-piiman-and-tamanegi',
    17,
    40,
    'Usopp Pirates',
    'Usopp Pirates, disbanded',
  ],
  ['gin', 22, 50, 'Pirate', 'Krieg Pirates'],
  ['gin', 27, 59, 'Krieg Pirates', 'Krieg Pirates, battle commander'],
  [
    'don-krieg',
    29,
    67,
    'Krieg Pirates, admiral of a fifty-ship armada',
    'Krieg Pirates, admiral; defeated, fled',
  ],
  ['chew', 387, 492, OFFICER, ARRESTED],
  ['kuroobi', 387, 492, OFFICER, ARRESTED],
  [
    'momoo',
    524,
    605,
    'Arlong Pirates, sea beast',
    'Nobody’s: slipped free of the Caribou Pirates',
  ],
  [
    'buggy',
    752,
    803,
    'Buggy Pirates, captain; Seven Warlords; once an apprentice of the Roger Pirates',
    'Buggy Pirates, captain; Buggy’s Delivery, chairman; Seven Warlords; once an apprentice of the Roger Pirates',
  ],
  [
    'buggy',
    957,
    956,
    'Buggy Pirates, captain; Buggy’s Delivery, chairman; Seven Warlords; once an apprentice of the Roger Pirates',
    'Buggy Pirates, captain; Buggy’s Delivery, chairman; former Warlord; once an apprentice of the Roger Pirates',
  ],
  [
    'buggy',
    1083,
    1056,
    'Buggy Pirates, captain; Buggy’s Delivery, chairman; Emperor; once an apprentice of the Roger Pirates',
    'Buggy Pirates, captain; Buggy’s Delivery, chairman; Cross Guild; Emperor; once an apprentice of the Roger Pirates',
  ],
  [
    'buggy',
    1086,
    1058,
    'Buggy Pirates, captain; Buggy’s Delivery, chairman; Cross Guild; Emperor; once an apprentice of the Roger Pirates',
    'Buggy Pirates, captain; Cross Guild; Emperor; once an apprentice of the Roger Pirates',
  ],
  ...[
    ['alvida', 'Allied with the Buggy Pirates'],
    ['mohji', 'Buggy Pirates, beast tamer'],
    ['cabaji', 'Buggy Pirates, chief of staff'],
    ['richie', 'Buggy Pirates, Mohji’s lion'],
  ].flatMap(([id = '', from = '']): Line[] => [
    [id, 752, 803, from, 'Buggy Pirates; Buggy’s Delivery'],
    [
      id,
      1086,
      1058,
      'Buggy Pirates; Buggy’s Delivery',
      'Cross Guild, with Buggy’s crew',
    ],
  ]),
]

const CASES = LINES.flatMap(([id, episode, chapter, from, to]) =>
  FACTION_UNITS.map((unit) => ({
    from,
    gate: unit === 'episode' ? episode : chapter,
    id,
    to,
    unit,
  })),
)

function entityOf(id: string): Entity {
  const entity = archive.getEntity(id)
  if (entity === undefined) {
    throw new Error(`Missing One Piece record: ${id}`)
  }
  return entity
}

function lineAt(
  id: string,
  unit: FactionUnit,
  count: number,
): string | undefined {
  const reader = readerOf(archive, unit, count)
  return archive.latestOf(reader, entityOf(id), 'affiliation')?.en
}

describe('the affiliations of the East Blue’s characters', () => {
  it.each(CASES)(
    'change for $id at $unit $gate, not before',
    ({ from, gate, id, to, unit }) => {
      expect(lineAt(id, unit, gate - 1)).toBe(from)
      expect(lineAt(id, unit, gate)).toBe(to)
    },
  )

  // A cover alone tells that he left; the anime's steps skip it.
  it('retire Hatchan at chapter 183, for chapter readers alone', () => {
    const seller = 'Takoyaki seller at Sabaody'

    expect(lineAt('hatchan', 'chapter', 182)).toBe(OFFICER)
    expect(lineAt('hatchan', 'chapter', 183)).toBe('Left the pirate life')
    expect(lineAt('hatchan', 'chapter', 491)).toBe('Left the pirate life')
    expect(lineAt('hatchan', 'chapter', 492)).toBe(seller)
    expect(lineAt('hatchan', 'episode', 385)).toBe(OFFICER)
    expect(lineAt('hatchan', 'episode', 386)).toBe(seller)
  })
})
