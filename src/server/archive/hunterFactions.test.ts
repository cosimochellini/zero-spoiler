import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
import { bookmarkAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { factionIndex, factionMembers } from './factions.server'
import { powerPage } from './power.server'
import { type Reader, readerFor } from './reader.server'

/**
 * Hunter x Hunter's factions and who is in each (#2020), against pins taken
 * from the inventory, `docs/content-provenance/hunter-x-hunter-factions.md`.
 * The pages are not open yet (#2022), so the readers behind them are asked.
 */

const { archive } = loadedSeries('hunter-x-hunter')

const readerAt = (unit: string, count: number): Reader =>
  readerFor(archive, bookmarkAt(unit, count), 'en')

/** Each faction, and the episode and the chapter that name it. */
const GATES: [id: string, episode: null | number, chapter: number][] = [
  ['phantom-troupe', 1, 2],
  ['hunter-association', 6, 12],
  ['zoldyck-family', 22, 39],
  ['nostrade-family', 41, 71],
  ['ten-dons', 43, 74],
  ['shadow-beasts', 43, 74],
  ['chimera-ants', 77, 187],
  ['zodiacs', 136, 318],
  ['xi-yu-family', null, 371],
  ['heil-ly-family', null, 371],
  ['cha-r-family', null, 371],
]

/** The gates of one medium, the factions it never names left out. */
const gatesIn = (unit: string): [id: string, gate: number][] =>
  GATES.flatMap(([id, episode, chapter]) => {
    const gate = unit === 'chapter' ? chapter : episode
    return gate === null ? [] : [[id, gate]]
  })

/** The factions a reader finds open on the index. */
const openAt = (r: Reader): string[] => factionIndex(r).open.map(({ id }) => id)

type Standing = 'absent' | 'current' | 'former'

/** Where a member stands in a faction the reader has reached. */
function standingAt(faction: string, member: string, r: Reader): Standing {
  const entity = archive.getEntity(faction)
  if (entity === undefined) {
    throw new Error(`${faction} is not filed`)
  }
  const { current, former } = factionMembers(entity, r)
  if (current.some(({ id }) => id === member)) {
    return 'current'
  }
  return former.some(({ id }) => id === member) ? 'former' : 'absent'
}

/** Every faction's current and former members at the end of a medium. */
const membersAt = (r: Reader): Record<string, string> =>
  Object.fromEntries(
    archive.entities
      .filter((entity) => entity.kind === 'faction' && r.sees(entity))
      .map((faction) => {
        const { covered, current, former } = factionMembers(faction, r)
        return [
          faction.id,
          [current, former, covered].map((list) => list.length).join('/'),
        ]
      }),
  )

const UNITS = ['episode', 'chapter'] as const

/** A member's steps: from each count on, where they stand. */
type Steps = [from: number, standing: Standing][]

const JOINS_AND_LEAVES: [
  faction: string,
  member: string,
  steps: { chapter?: Steps; episode?: Steps },
][] = [
  // A fake member, so no tag: his seat alone, until he shows the tattoo.
  [
    'phantom-troupe',
    'hisoka',
    {
      episode: [
        [32, 'current'],
        [72, 'former'],
      ],
      chapter: [
        [55, 'current'],
        [119, 'former'],
      ],
    },
  ],
  [
    'phantom-troupe',
    'kalluto',
    { episode: [[72, 'current']], chapter: [[170, 'current']] },
  ],
  ['phantom-troupe', 'illumi', { chapter: [[377, 'current']] }],
  [
    'phantom-troupe',
    'uvogin',
    {
      episode: [
        [43, 'current'],
        [47, 'former'],
      ],
      chapter: [
        [74, 'current'],
        [84, 'former'],
      ],
    },
  ],
  // An examiner before the Association is named.
  [
    'hunter-association',
    'satotz',
    { episode: [[6, 'current']], chapter: [[12, 'current']] },
  ],
  [
    'hunter-association',
    'menchi',
    { episode: [[6, 'current']], chapter: [[12, 'current']] },
  ],
  [
    'hunter-association',
    'gon-freecss',
    { episode: [[21, 'current']], chapter: [[37, 'current']] },
  ],
  [
    'hunter-association',
    'killua',
    { episode: [[66, 'current']], chapter: [[148, 'current']] },
  ],
  ['hunter-association', 'bill', { chapter: [[360, 'current']] }],
  // By their seats: their texts name the family for neither.
  [
    'zoldyck-family',
    'killua',
    { episode: [[22, 'current']], chapter: [[39, 'current']] },
  ],
  [
    'zoldyck-family',
    'gotoh',
    {
      episode: [
        [25, 'current'],
        [142, 'former'],
      ],
      chapter: [
        [43, 'current'],
        [327, 'former'],
      ],
    },
  ],
  [
    'nostrade-family',
    'kurapika',
    { episode: [[41, 'current']], chapter: [[71, 'current']] },
  ],
  [
    'nostrade-family',
    'melody',
    { episode: [[41, 'current']], chapter: [[71, 'current']] },
  ],
  [
    'nostrade-family',
    'eliza',
    { episode: [[56, 'current']], chapter: [[112, 'current']] },
  ],
  [
    'shadow-beasts',
    'worm',
    {
      episode: [
        [43, 'current'],
        [45, 'former'],
      ],
      chapter: [
        [75, 'current'],
        [89, 'former'],
      ],
    },
  ],
  // Leaves the nest, comes back into the King's service, dies.
  [
    'chimera-ants',
    'cheetu',
    {
      episode: [
        [79, 'current'],
        [92, 'former'],
        [100, 'current'],
        [117, 'former'],
      ],
      chapter: [
        [192, 'current'],
        [216, 'former'],
        [235, 'current'],
        [278, 'former'],
      ],
    },
  ],
  [
    'chimera-ants',
    'meleoron',
    {
      episode: [
        [98, 'current'],
        [102, 'former'],
      ],
      chapter: [
        [241, 'current'],
        [242, 'former'],
      ],
    },
  ],
  // The anime first meets him as he leaves.
  [
    'chimera-ants',
    'ikalgo',
    {
      chapter: [
        [238, 'current'],
        [241, 'former'],
      ],
    },
  ],
  [
    'zodiacs',
    'ging-freecss',
    {
      episode: [[137, 'current']],
      chapter: [
        [319, 'current'],
        [340, 'former'],
      ],
    },
  ],
  ['zodiacs', 'kurapika', { chapter: [[343, 'current']] }],
  ['zodiacs', 'leorio-paradinight', { chapter: [[343, 'current']] }],
  ['xi-yu-family', 'hinrigh', { chapter: [[378, 'current']] }],
  // Asked at 407, in only when the conditions are told.
  ['heil-ly-family', 'borksen', { chapter: [[410, 'current']] }],
  ['cha-r-family', 'sun-bin', { chapter: [[377, 'current']] }],
]

/** The two sides of every step, and the end of a medium that tells none. */
const CASES = JOINS_AND_LEAVES.flatMap(([faction, member, told]) =>
  UNITS.flatMap((unit) => {
    const steps: Steps = told[unit] ?? [[148, 'absent']]
    return steps.flatMap(([from, standing], at) => [
      {
        faction,
        member,
        unit,
        count: from - 1,
        standing: steps[at - 1]?.[1] ?? 'absent',
      },
      { faction, member, unit, count: from, standing },
    ])
  }),
)

/** The people whose texts come near a faction without naming it as theirs. */
const LEFT_OUT: [faction: string, member: string][] = [
  ['zoldyck-family', 'zebro'],
  ['zoldyck-family', 'mike'],
  ['zoldyck-family', 'seaquant'],
  ['zoldyck-family', 'nanika'],
  // Illumi's disguise: he would count twice.
  ['hunter-association', 'gittarackur'],
  // His son poses as Gotoh; his text names no family.
  ['zoldyck-family', 'kiriko'],
  ['hunter-association', 'masta'],
  ['hunter-association', 'tonpa'],
  ['hunter-association', 'knuckle-bine'],
  ['chimera-ants', 'kite'],
  ['chimera-ants', 'gyro'],
  ['ten-dons', 'zeno'],
  ['ten-dons', 'owl'],
]

/** What an affiliation says when it names a faction, without "family". */
const SPOKEN = GATES.map(([id]) => ({
  id,
  word: (archive.getEntity(id)?.name.en ?? '').replace(/s$| family$/iu, ''),
}))

/** Entries that name a faction and tag it not: no member, or one no more. */
const NAMED_ONLY = [
  'gon-freecss: Hunter Association, Hunter; must beat two opponents Netero has sent before joining the fight against the Chimera Ants',
  'hisoka: Hunter Association, Hunter; fake member of the Phantom Troupe',
  'hisoka: Hunter Association, Hunter; hunting the Phantom Troupe',
  'killua: Hunter Association, Hunter; must beat, with Gon, two opponents Netero has sent before joining the fight against the Chimera Ants',
  'netero: Hunter Association; leads the team sent to exterminate the Chimera Ants',
  'netero: Hunter Association; leads the team sent to exterminate the Chimera Ants; has gone to see an old acquaintance',
  'netero: Hunter Association; leads the team sent to exterminate the Chimera Ants; will face the King himself',
  'gittarackur: Hunter Association, Hunter; Illumi, Killua’s older brother',
  'zebro: Zoldyck estate, gatekeeper',
  'mike: Zoldyck estate, guard dog',
  'seaquant: Zoldyck estate, groundskeeper',
  'zeno: Zoldyck family; hired by the Ten Dons',
  'silva: Zoldyck family; hired by the Ten Dons',
  'ging-freecss: Hunter Association; leaves the Zodiacs',
  'gyro: Chimera Ant who left the Queen',
  'ikalgo: Has left the Chimera Ants to save Killua',
  'ikalgo: Has left the Chimera Ants; follows Killua to the Hunters',
  'muna: Visitor to the Zoldyck estate',
]

describe('the factions of Hunter x Hunter', () => {
  it.each(['episode', 'chapter'])(
    'open where each is named, and not one %s before',
    (unit) => {
      const gates = gatesIn(unit)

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

  it.each(CASES)(
    '$faction has $member $standing at $unit $count',
    ({ count, faction, member, standing, unit }) => {
      expect(standingAt(faction, member, readerAt(unit, count))).toBe(standing)
    },
  )

  // A seat can hide a lost tag from the lists above, so the texts are read too.
  it('are tagged on every text that names them, and on no other', () => {
    const faults: string[] = []
    for (const character of archive.characters) {
      const texts = archive.dossierOf(character)?.affiliation ?? []
      for (const { factions = [], value } of texts) {
        const named = SPOKEN.filter(({ word }) => value.en.includes(word))
        const ids = named.map(({ id }) => id).toSorted(byString())
        if (ids.join(' ') !== factions.toSorted(byString()).join(' ')) {
          faults.push(`${character.id}: ${value.en}`)
        }
      }
    }

    expect(faults).toStrictEqual(NAMED_ONLY)
  })

  it('leave out whoever their texts do not name as theirs', () => {
    expect(
      LEFT_OUT.filter(
        ([faction, member]) =>
          archive.getEntity(member) === undefined
          || standingAt(faction, member, readerAt('chapter', 420)) !== 'absent',
      ),
    ).toStrictEqual([])
  })

  // Current / former / covered.
  it('count their members at the end of each medium', () => {
    expect(membersAt(readerAt('episode', 148))).toStrictEqual({
      'phantom-troupe': '11/3/0',
      'hunter-association': '34/4/0',
      'zoldyck-family': '12/3/0',
      'nostrade-family': '7/5/0',
      'ten-dons': '0/0/0',
      'shadow-beasts': '1/4/0',
      'chimera-ants': '1/15/0',
      'zodiacs': '12/0/0',
    })
    expect(membersAt(readerAt('chapter', 420))).toStrictEqual({
      'phantom-troupe': '10/5/0',
      'hunter-association': '43/6/0',
      'zoldyck-family': '13/3/0',
      'nostrade-family': '7/5/0',
      'ten-dons': '0/0/0',
      'shadow-beasts': '1/4/0',
      'chimera-ants': '4/18/0',
      'zodiacs': '12/2/0',
      'xi-yu-family': '4/3/0',
      'heil-ly-family': '16/2/0',
      'cha-r-family': '6/0/0',
    })
  })

  // The ranks page and the record open together, so neither prints a name the
  // other still holds back.
  it.each(LOCALES)('agree with the bodies of the ranks page (%s)', (locale) => {
    for (const unit of ['episode', 'chapter']) {
      for (const [id, gate] of gatesIn(unit)) {
        const r = readerFor(archive, bookmarkAt(unit, gate), locale)
        const body = powerPage(r).bodies.find((listed) => listed.id === id)

        expect(body?.name ?? r.archive.getEntity(id)?.name[locale]).toBe(
          r.archive.getEntity(id)?.name[locale],
        )
      }
    }
  })
})
