import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { FACTION_UNITS, readerOf } from '~/test/factionMembers'
import { loadedSeries } from '~/test/series'

/**
 * The affiliation lines of the Alabasta saga's characters that #2010 adds,
 * moves or rewords: the whole timeline of each, in both media and both
 * languages, so that a step moved by one goes red. Who is in which group is
 * pinned in `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

type Text = [en: string, it: string]
type Step = [episode: number, chapter: number, text: Text]

const BW: Text = ['Baroque Works', 'Baroque Works']
const FRONTIER: Text = [
  'Baroque Works, frontier agent',
  'Baroque Works, agente di frontiera',
]
const EX_FRONTIER: Text = [
  'Former Baroque Works frontier agent',
  'Ex agente di frontiera di Baroque Works',
]
const OFFICER: Text = [
  'Baroque Works, officer agent',
  'Baroque Works, agente ufficiale',
]
const EX_OFFICER: Text = [
  'Former Baroque Works officer agent',
  'Ex agente ufficiale di Baroque Works',
]
const PRISONER: Text = ['Prisoner of Impel Down', 'Prigioniero di Impel Down']
const GUILD: Text = ['Cross Guild', 'Cross Guild']
const UNLUCKIES: Text = [
  'Baroque Works, the Unluckies',
  'Baroque Works, gli Unluckies',
]
const GIANT: Text = [
  'Giant Warrior Pirates, co-captain',
  'Pirati Giganti Guerrieri, co-capitano',
]

const TIMELINES: Record<string, Step[]> = {
  'mr-9': [
    [64, 107, BW],
    [91, 155, FRONTIER],
    [127, 211, EX_FRONTIER],
  ],
  'miss-monday': [
    [64, 114, BW],
    [91, 155, FRONTIER],
    [127, 211, EX_FRONTIER],
  ],
  'igaram': [
    [64, 114, ['Baroque Works, Mr. 8', 'Baroque Works, Mr. Eight']],
    [
      67,
      114,
      [
        'Kingdom of Alabasta, captain of the royal guard',
        'Regno di Alabasta, capitano della guardia reale',
      ],
    ],
  ],
  'nefertari-vivi': [
    [
      67,
      114,
      [
        'Kingdom of Alabasta, princess; once undercover in Baroque Works',
        'Regno di Alabasta, principessa; un tempo infiltrata in Baroque Works',
      ],
    ],
    [
      653,
      722,
      [
        'Kingdom of Alabasta, princess; Nefertari family; once undercover in Baroque Works',
        'Regno di Alabasta, principessa; famiglia Nefertari; un tempo infiltrata in Baroque Works',
      ],
    ],
  ],
  'mr-5': [
    [66, 114, BW],
    [91, 155, OFFICER],
    [127, 211, EX_OFFICER],
  ],
  'miss-valentine': [
    [66, 114, BW],
    [91, 155, OFFICER],
    [127, 211, EX_OFFICER],
  ],
  'miss-goldenweek': [
    [70, 120, BW],
    [91, 155, OFFICER],
    [127, 211, EX_OFFICER],
  ],
  'mr-3': [
    [70, 120, BW],
    [91, 155, OFFICER],
    [127, 211, EX_OFFICER],
    [424, 527, PRISONER],
    [451, 548, EX_OFFICER],
    [512, 593, ['Buggy’s crew', 'Ciurma di Bagy']],
    [1086, 1058, GUILD],
  ],
  'bon-clay': [
    [78, 133, BW],
    [91, 155, OFFICER],
    [127, 211, EX_OFFICER],
    [431, 530, PRISONER],
  ],
  'mr-1': [
    [103, 170, OFFICER],
    [127, 211, EX_OFFICER],
    [434, 533, PRISONER],
    [451, 548, EX_OFFICER],
    [1086, 1058, GUILD],
  ],
  'mr-4': [
    [103, 170, OFFICER],
    [127, 211, EX_OFFICER],
  ],
  'miss-doublefinger': [
    [103, 170, OFFICER],
    [127, 211, EX_OFFICER],
  ],
  'miss-merry-christmas': [
    [103, 170, OFFICER],
    [127, 211, EX_OFFICER],
  ],
  'mr-7': [
    [125, 206, FRONTIER],
    [127, 211, EX_FRONTIER],
  ],
  'miss-fathers-day': [
    [125, 206, FRONTIER],
    [127, 211, EX_FRONTIER],
  ],
  'mr-13': [
    [91, 155, UNLUCKIES],
    [
      127,
      211,
      ['Former Baroque Works messenger', 'Ex messaggero di Baroque Works'],
    ],
  ],
  'miss-friday': [
    [91, 155, UNLUCKIES],
    [
      127,
      211,
      ['Former Baroque Works messenger', 'Ex messaggera di Baroque Works'],
    ],
  ],
  'lassoo': [
    [
      113,
      184,
      ['Baroque Works, Mr. 4’s weapon', 'Baroque Works, arma di Mr. Four'],
    ],
    [
      127,
      211,
      [
        'Mr. 4’s weapon, formerly of Baroque Works',
        'Arma di Mr. Four, un tempo di Baroque Works',
      ],
    ],
  ],
  'karoo': [
    [65, 114, ['Miss Wednesday’s mount', 'Cavalcatura di Miss Wednesday']],
    [67, 114, ['Vivi’s mount', 'Cavalcatura di Bibi']],
    [
      113,
      183,
      [
        'Vivi’s mount; Alabasta’s Super Spot-Billed Duck Squad, captain',
        'Cavalcatura di Bibi; Squadra di anatre combattenti di Alabasta, capitano',
      ],
    ],
  ],
  'matsuge': [
    [97, 162, ['Nami’s and Vivi’s mount', 'Cavalcatura di Nami e Bibi']],
    [
      130,
      217,
      [
        'Alabasta’s Super Spot-Billed Duck Squad',
        'Squadra di anatre combattenti di Alabasta',
      ],
    ],
  ],
  'nefertari-cobra': [
    [93, 160, ['King of Alabasta', 'Re di Alabasta']],
    [
      653,
      722,
      [
        'King of Alabasta; Nefertari family',
        'Re di Alabasta; famiglia Nefertari',
      ],
    ],
  ],
  'dorry': [[71, 118, GIANT]],
  'brogy': [[71, 118, GIANT]],
  'wapol': [
    [79, 133, ['Bliking Pirates, captain', 'Pirati Bliking, capitano']],
    [
      80,
      133,
      [
        'King of Drum, in exile; Bliking Pirates, captain',
        'Re di Drum, in esilio; Pirati Bliking, capitano',
      ],
    ],
    [89, 151, ['Deposed', 'Deposto']],
    [
      778,
      823,
      ['King of the Black Drum Kingdom', 'Re del Regno di Black Drum'],
    ],
  ],
  'dalton': [
    [
      80,
      135,
      [
        'Drum Kingdom, captain of the island’s guard',
        'Regno di Drum, capitano della guardia dell’isola',
      ],
    ],
    [324, 440, ['King of Drum Island', 'Re dell’isola di Drum']],
  ],
  'chess': [
    [
      87,
      147,
      [
        'Bliking Pirates; Drum Kingdom, Wapol’s chief of staff',
        'Pirati Bliking; Regno di Drum, capo di stato maggiore di Wapol',
      ],
    ],
    [
      89,
      151,
      [
        'Former chief of staff of the Drum Kingdom',
        'Ex capo di stato maggiore del Regno di Drum',
      ],
    ],
  ],
  'kuromarimo': [
    [
      87,
      147,
      [
        'Bliking Pirates; Drum Kingdom, Wapol’s magistrate',
        'Pirati Bliking; Regno di Drum, magistrato di Wapol',
      ],
    ],
    [
      89,
      151,
      [
        'Former magistrate of the Drum Kingdom',
        'Ex magistrato del Regno di Drum',
      ],
    ],
  ],
}

const LAST = { chapter: 1172, episode: 1180 }

const CASES = Object.entries(TIMELINES).flatMap(([id, steps]) =>
  FACTION_UNITS.flatMap((unit) =>
    LOCALES.map((locale) => ({ id, locale, steps, unit })),
  ),
)

function entityOf(id: string): Entity {
  const entity = archive.getEntity(id)
  if (entity === undefined) {
    throw new Error(`Missing One Piece record: ${id}`)
  }
  return entity
}

describe('the affiliations of the Alabasta saga’s characters', () => {
  it.each(CASES)(
    'change for $id at each $unit that tells it ($locale)',
    ({ id, locale, steps, unit }) => {
      const entity = entityOf(id)
      const seen: [number, string][] = []
      for (let count = 1; count <= LAST[unit]; count += 1) {
        const line = archive.latestOf(
          readerOf(archive, unit, count),
          entity,
          'affiliation',
        )?.[locale]
        if (line !== undefined && line !== seen.at(-1)?.[1]) {
          seen.push([count, line])
        }
      }

      // Of two steps on one chapter, a chapter reader meets the later alone.
      const told = new Map(
        steps.map(([episode, chapter, [en, italian]]) => [
          unit === 'episode' ? episode : chapter,
          locale === 'en' ? en : italian,
        ]),
      )
      expect(seen).toStrictEqual([...told])
    },
  )
})
