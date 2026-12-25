import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import {
  FACTION_UNITS,
  type FactionUnit,
  readerOf,
} from '~/test/factionMembers'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * Every affiliation step, from the first to the last, of the characters whose
 * line or group #2014 dates or corrects, and the role steps that go with one:
 * the scene in each medium and the line it tells, in Italian and English. Who
 * is in which group is pinned in `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

/** Null in the medium that does not tell the step. */
type Stage = [
  episode: null | number,
  chapter: null | number,
  italian: string,
  english: string,
]
type Field = 'affiliation' | 'role'

const TIMELINES: [id: string, field: Field, stages: Stage[]][] = [
  [
    'trafalgar-law',
    'affiliation',
    [
      [392, 498, 'Pirati Heart, capitano', 'Heart Pirates, captain'],
      [
        584,
        659,
        'Flotta dei Sette; Pirati Heart, capitano',
        'Seven Warlords; Heart Pirates, captain',
      ],
      [
        643,
        713,
        'Ex membro della Flotta dei Sette; Pirati Heart',
        'Former Warlord; Heart Pirates',
      ],
    ],
  ],
  [
    'boa-hancock',
    'affiliation',
    [
      [
        410,
        516,
        'Flotta dei Sette; Pirate Kuja, capitana; Tribù Kuja',
        'Seven Warlords; Kuja Pirates, captain; Kuja tribe',
      ],
      [
        957,
        956,
        'Ex membro della Flotta dei Sette; Pirate Kuja; Tribù Kuja',
        'Former Warlord; Kuja Pirates; Kuja tribe',
      ],
    ],
  ],
  [
    'jinbe',
    'affiliation',
    [
      [430, 528, 'Flotta dei Sette', 'Seven Warlords of the Sea'],
      [466, 557, 'Ex membro della Flotta dei Sette', 'Former Warlord'],
      [980, 976, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'silvers-rayleigh',
    'affiliation',
    [
      [
        398,
        504,
        'Artigiano del rivestimento a Sabaody; un tempo secondo dei Pirati di Roger',
        'Coating craftsman of Sabaody; once first mate of the Roger Pirates',
      ],
      [
        400,
        506,
        'Artigiano del rivestimento a Sabaody; un tempo secondo dei Pirati di Roger',
        'Coating craftsman of Sabaody; once first mate of the Roger Pirates',
      ],
    ],
  ],
  [
    'crocus',
    'affiliation',
    [
      [
        62,
        105,
        'Guardiano del faro dei Promontori Gemelli',
        'Keeper of the Twin Cape lighthouse',
      ],
      [
        400,
        506,
        'Guardiano del faro dei Promontori Gemelli; un tempo medico di bordo dei Pirati di Roger',
        'Keeper of the Twin Cape lighthouse; once ship’s doctor of the Roger Pirates',
      ],
    ],
  ],
  [
    'scratchmen-apoo',
    'affiliation',
    [
      [392, 498, 'Pirati On-Air, capitano', 'On Air Pirates, captain'],
      [
        774,
        821,
        'Pirati delle Cento Bestie; Pirati On-Air, capitano',
        'Beasts Pirates; On Air Pirates, captain',
      ],
    ],
  ],
  [
    'basil-hawkins',
    'affiliation',
    [
      [392, 498, 'Pirati di Hawkins, capitano', 'Hawkins Pirates, captain'],
      [
        894,
        911,
        'Pirati delle Cento Bestie, headliner; Pirati di Hawkins, capitano',
        'Beasts Pirates, headliner; Hawkins Pirates, captain',
      ],
    ],
  ],
  [
    'x-drake',
    'affiliation',
    [
      [
        392,
        498,
        'Pirati di Drake, capitano, ex marine',
        'Drake Pirates, captain, former Marine',
      ],
      [
        401,
        508,
        'Pirati di Drake, capitano, ex contrammiraglio della Marina',
        'Drake Pirates, captain, former Marine rear admiral',
      ],
      [
        894,
        912,
        'Pirati delle Cento Bestie, headliner; Pirati di Drake, capitano',
        'Beasts Pirates, headliner; Drake Pirates, captain',
      ],
      [
        923,
        929,
        'Pirati delle Cento Bestie, Tobiroppo; Pirati di Drake, capitano',
        'Beasts Pirates, Tobiroppo; Drake Pirates, captain',
      ],
      [957, 956, 'Marina, capitano dello SWORD', 'Marines, SWORD captain'],
    ],
  ],
  [
    'capone-bege',
    'affiliation',
    [
      [392, 498, 'Pirati Firetank, capitano', 'Fire Tank Pirates, captain'],
      [
        756,
        807,
        'Pirati di Big Mom, membro; Pirati Firetank, capitano',
        'Big Mom Pirates, member; Fire Tank Pirates, captain',
      ],
      [
        826,
        857,
        'Pirati di Big Mom, combattente; Pirati Firetank, capitano',
        'Big Mom Pirates, combatant; Fire Tank Pirates, captain',
      ],
      [843, 872, 'Pirati Firetank, in fuga', 'Fire Tank Pirates, on the run'],
    ],
  ],
  [
    'jewelry-bonney',
    'affiliation',
    [
      [392, 498, 'Pirati di Bonney, capitana', 'Bonney Pirates, captain'],
      [
        1090,
        1061,
        'Pirati di Bonney, su Egghead',
        'Bonney Pirates, on Egghead',
      ],
    ],
  ],
  [
    'sentomaru',
    'affiliation',
    [
      [
        403,
        511,
        'Guardia del corpo del dottor Vegapunk',
        'Dr. Vegapunk’s bodyguard',
      ],
      [
        521,
        601,
        'Marina, guardia del corpo del dottor Vegapunk',
        'Marines, Dr. Vegapunk’s bodyguard',
      ],
      [
        1100,
        1069,
        'Al comando dei serafini a Egghead, dalla parte del dottor Vegapunk',
        'In command of the Seraphim at Egghead, on Dr. Vegapunk’s side',
      ],
    ],
  ],
  [
    'marguerite',
    'affiliation',
    [
      [409, 518, 'Tribù Kuja, guerriera', 'Kuja tribe, warrior'],
      [517, 598, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe'],
    ],
  ],
  [
    'sweet-pea',
    'affiliation',
    [
      [409, 515, 'Tribù Kuja, guerriera', 'Kuja tribe, warrior'],
      [518, 599, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe'],
    ],
  ],
  [
    'aphelandra',
    'affiliation',
    [
      [409, 515, 'Tribù Kuja, guerriera', 'Kuja tribe, warrior'],
      [518, 599, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe'],
    ],
  ],
  [
    'boa-sandersonia',
    'affiliation',
    [[412, 521, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe']],
  ],
  [
    'boa-marigold',
    'affiliation',
    [[412, 521, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe']],
  ],
  [
    'kikyo',
    'affiliation',
    [
      [410, 516, 'Tribù Kuja, guerriera', 'Kuja tribe, warrior'],
      [518, null, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe'],
    ],
  ],
  [
    'magellan',
    'affiliation',
    [
      [425, 530, 'Impel Down, direttore', 'Impel Down, chief warden'],
      [null, 665, 'Impel Down, vicedirettore', 'Impel Down, vice chief warden'],
    ],
  ],
  [
    'hannyabal',
    'affiliation',
    [
      [425, 530, 'Impel Down, vicedirettore', 'Impel Down, vice chief warden'],
      [null, 661, 'Impel Down, direttore', 'Impel Down, chief warden'],
    ],
  ],
  [
    'domino',
    'affiliation',
    [
      [
        422,
        526,
        'Impel Down, vicecapo dei secondini',
        'Impel Down, vice head jailer',
      ],
      [null, 661, 'Impel Down, capo dei secondini', 'Impel Down, head jailer'],
    ],
  ],
  [
    'vista',
    'affiliation',
    [
      [
        462,
        561,
        'Pirati di Barbabianca, comandante di divisione',
        'Whitebeard Pirates, division commander',
      ],
      [
        470,
        561,
        'Pirati di Barbabianca, comandante della quinta divisione',
        'Whitebeard Pirates, fifth division commander',
      ],
    ],
  ],
  [
    'blenheim',
    'affiliation',
    [
      [
        482,
        573,
        'Pirati di Barbabianca, comandante di divisione',
        'Whitebeard Pirates, division commander',
      ],
      [
        517,
        598,
        'Pirati di Barbabianca, superstite',
        'Whitebeard Pirates, remnant',
      ],
    ],
  ],
  [
    'squard',
    'affiliation',
    [
      [
        462,
        558,
        'Pirati di Squardo, capitano; alleato di Barbabianca',
        'Squard Pirates, captain; Whitebeard’s ally',
      ],
      [
        481,
        572,
        'Pirati dell’Aracnovortice, capitano; alleato di Barbabianca',
        'Maelstrom Spider Pirates, captain; Whitebeard’s ally',
      ],
    ],
  ],
  [
    'sabo',
    'affiliation',
    [
      [
        497,
        585,
        'Famiglia Dadan, fratello giurato di Rufy e Ace',
        'Dadan Family, sworn brother of Luffy and Ace',
      ],
      [
        500,
        585,
        'Fratello giurato di Rufy e Ace',
        'Sworn brother of Luffy and Ace',
      ],
      [663, 731, 'Armata Rivoluzionaria', 'Revolutionary Army'],
      [
        679,
        744,
        'Armata Rivoluzionaria, capo di stato maggiore',
        'Revolutionary Army, chief of staff',
      ],
    ],
  ],
  [
    'portgas-d-ace',
    'affiliation',
    [
      [
        95,
        159,
        'Pirati di Barbabianca, comandante della seconda divisione',
        'Whitebeard Pirates, second division commander',
      ],
      [
        460,
        551,
        'Pirati di Barbabianca, comandante della seconda divisione; un tempo capitano dei Pirati di Picche',
        'Whitebeard Pirates, second division commander; once captain of the Spade Pirates',
      ],
      [
        461,
        552,
        'Pirati di Barbabianca, comandante della seconda divisione; un tempo capitano dei Pirati di Picche',
        'Whitebeard Pirates, second division commander; once captain of the Spade Pirates',
      ],
    ],
  ],
  [
    'little-oars-jr',
    'affiliation',
    [
      [
        466,
        560,
        'Ciurma alleata di Barbabianca, capitano',
        'Crew allied to Whitebeard, captain',
      ],
    ],
  ],
  [
    'x-drake',
    'role',
    [
      [
        392,
        498,
        'Capitano dei Pirati di Drake',
        'Captain of the Drake Pirates',
      ],
      [957, 956, 'Capitano dello SWORD della Marina', 'Marine SWORD captain'],
    ],
  ],
  [
    'marguerite',
    'role',
    [
      [409, 518, 'Guerriera kuja', 'Kuja warrior'],
      [517, 598, 'Pirata kuja', 'Kuja pirate'],
    ],
  ],
  [
    'sweet-pea',
    'role',
    [
      [409, 515, 'Guerriera kuja', 'Kuja warrior'],
      [518, 599, 'Pirata kuja', 'Kuja pirate'],
    ],
  ],
  [
    'aphelandra',
    'role',
    [
      [409, 515, 'Guerriera kuja', 'Kuja warrior'],
      [518, 599, 'Pirata kuja', 'Kuja pirate'],
    ],
  ],
  [
    'kikyo',
    'role',
    [
      [410, 516, 'Guerriera kuja', 'Kuja warrior'],
      [518, null, 'Pirata kuja', 'Kuja pirate'],
    ],
  ],
  [
    'magellan',
    'role',
    [
      [425, 530, 'Direttore di Impel Down', 'Chief warden of Impel Down'],
      [
        null,
        665,
        'Vicedirettore di Impel Down',
        'Vice chief warden of Impel Down',
      ],
    ],
  ],
  [
    'hannyabal',
    'role',
    [
      [
        425,
        530,
        'Vicedirettore di Impel Down',
        'Vice chief warden of Impel Down',
      ],
      [null, 661, 'Direttore di Impel Down', 'Chief warden of Impel Down'],
    ],
  ],
  [
    'domino',
    'role',
    [
      [
        422,
        526,
        'Vicecapo dei secondini di Impel Down',
        'Vice head jailer of Impel Down',
      ],
      [
        null,
        661,
        'Capo dei secondini di Impel Down',
        'Head jailer of Impel Down',
      ],
    ],
  ],
]

/**
 * The Italian names #2014 corrects in the prose: whose texts, the phrase they
 * must hold and the one that must not come back.
 */
const CORRECTED = [
  ['duval', 'Capo dei Bellavita Riders', 'Vita Rosa'],
  ['scratchmen-apoo', 'Capitano dei Pirati On-Air', 'Pirati On Air'],
  ['urouge', 'Capitano dei Pirati Monaci Corrotti', 'Monaco Decaduto'],
  ['capone-bege', 'Capitano dei Pirati Firetank', 'Pirati Fire Tank'],
  ['capone-bege', 'nel nascondiglio dei Pirati Firetank', 'Pirati Fire Tank'],
  ['capone-bege', 'i Pirati Firetank scappano', 'Pirati Fire Tank'],
  ['gotti', 'Sicario dei Pirati Firetank', 'Pirati Fire Tank'],
  ['gotti', 'Un enorme pirata dei Firetank', 'dei Fire Tank'],
  ['gotti', 'Naviga con i Pirati Firetank', 'Pirati Fire Tank'],
  ['gotti', 'intima al pirata dei Firetank', 'dei Fire Tank'],
  ['gotti', 'gli altri Pirati Firetank', 'Pirati Fire Tank'],
  ['charlotte-chiffon', 'capo dei Firetank', 'dei Fire Tank'],
  ['charlotte-chiffon', 'Pirati Firetank, moglie di Bege', 'Pirati Fire Tank'],
  ['vito', 'Pirata dei Firetank', 'dei Fire Tank'],
  ['little-oars-jr', 'Capitano alleato di Barbabianca', 'Pirati Little'],
  ['little-oars-jr', 'Captain allied to Whitebeard', 'Little Pirates'],
  ['squard', '"it":"Aracnovortice"', 'Ragno di Mare'],
  ['squard', 'Squardo, l’Aracnovortice', 'Ragno di Mare'],
  ['squard', 'i Pirati dell’Aracnovortice, pronto', 'Ragno di Mare'],
] as const

interface ToldLine {
  gate: number
  text: LocalizedText
}

/** The last bookmark of each medium. */
const END = { episode: 1180, chapter: 1172 }

/** The stages one medium tells, the last of those that share a gate. */
function told(stages: Stage[], unit: FactionUnit): ToldLine[] {
  const lines = new Map<number, LocalizedText>()

  for (const [episode, chapter, italian, english] of stages) {
    const gate = unit === 'episode' ? episode : chapter

    if (gate !== null) {
      lines.set(gate, { it: italian, en: english })
    }
  }

  return [...lines].map(([gate, text]) => ({ gate, text }))
}

const CASES = TIMELINES.flatMap(([id, field, stages]) =>
  FACTION_UNITS.flatMap((unit) =>
    told(stages, unit).map(({ gate, text }, index, all) => ({
      before: all.at(index - 1)?.text,
      field,
      first: index === 0,
      gate,
      id,
      text,
      unit,
      until: (all.at(index + 1)?.gate ?? END[unit] + 1) - 1,
    })),
  ),
)

describe('the affiliations and roles of the Summit War saga’s characters', () => {
  it.each(CASES)(
    'tell the $field of $id from $unit $gate to $until, not before',
    ({ before, field, first, gate, id, text, unit, until }) => {
      const at = (count: number): unknown =>
        archive.latestOf(
          readerOf(archive, unit, count),
          recordIn(archive, id),
          field,
        )

      expect(at(gate - 1)).toStrictEqual(first ? undefined : before)
      expect(at(gate)).toStrictEqual(text)
      expect(at(until)).toStrictEqual(text)
    },
  )

  it.each(CORRECTED)('call %s’s group “%s”', (id, said, gone) => {
    const record = recordIn(archive, id)
    const texts = JSON.stringify([record.summary, archive.dossierOf(record)])

    expect(texts).toContain(said)
    expect(texts).not.toContain(gone)
  })
})
