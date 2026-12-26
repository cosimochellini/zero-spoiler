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
 * Every affiliation step, from the first to the last, of the 16 characters to
 * whom #2012 gives more than one, and the role steps of Paulie, Kiwi and Mozu,
 * and Zambai alone: the scene in each medium and the line it tells, in Italian
 * and English. Who is in which group is pinned in `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

/** No episode where the anime does not tell the step. */
type Stage = [
  episode: null | number,
  chapter: number,
  italian: string,
  english: string,
]
type Field = 'affiliation' | 'role'

const STRAW_HATS = [
  'Pirati di Cappello di Paglia',
  'Straw Hat Pirates',
] as const
const ICEBURG = [
  'Galley-La Company, presidente e sindaco di Water Seven; un tempo allievo di Tom',
  'Galley-La Company, president and mayor of Water Seven; once Tom’s apprentice',
] as const
const KOKORO = [
  'Stazione Shift, capostazione del treno del mare; un tempo segretaria di Tom’s Workers',
  'Shift Station, station master of the sea train; once secretary of Tom’s Workers',
] as const
const YOKOZUNA = [
  'Un tempo animale domestico di Tom’s Workers',
  'Once the pet of Tom’s Workers',
] as const
const FRANKY = [
  'Franky Family, capo; un tempo allievo di Tom',
  'Franky Family, boss; once Tom’s apprentice',
] as const

// The flashback of Tom’s yard tells a line at 248 / 357, and the step that
// ends it at 250 / 358 tells the same one.
const TIMELINES: [id: string, field: Field, stages: Stage[]][] = [
  [
    'yokozuna',
    'affiliation',
    [
      [248, 357, ...YOKOZUNA],
      [250, 358, ...YOKOZUNA],
    ],
  ],
  [
    'iceburg',
    'affiliation',
    [
      [
        231,
        327,
        'Galley-La Company, presidente e sindaco di Water Seven',
        'Galley-La Company, president and mayor of Water Seven',
      ],
      [248, 357, ...ICEBURG],
      [250, 358, ...ICEBURG],
    ],
  ],
  [
    'kokoro',
    'affiliation',
    [
      [
        229,
        323,
        'Stazione Shift, capostazione del treno del mare',
        'Shift Station, station master of the sea train',
      ],
      [248, 357, ...KOKORO],
      [250, 358, ...KOKORO],
    ],
  ],
  [
    'franky',
    'affiliation',
    [
      [235, 329, 'Franky Family, capo', 'Franky Family, boss'],
      [248, 357, ...FRANKY],
      [250, 358, ...FRANKY],
      [322, 437, ...STRAW_HATS],
    ],
  ],
  [
    'nico-robin',
    'affiliation',
    [
      [
        130,
        218,
        'Pirati di Cappello di Paglia; un tempo vicepresidente di Baroque Works',
        'Straw Hat Pirates; once vice-president of Baroque Works',
      ],
      [
        240,
        340,
        'Ha lasciato i Pirati di Cappello di Paglia',
        'Left the Straw Hat Pirates',
      ],
      [
        275,
        392,
        'Ha lasciato i Pirati di Cappello di Paglia; un tempo studiosa di Ohara',
        'Left the Straw Hat Pirates; once a scholar of Ohara',
      ],
      [278, 398, ...STRAW_HATS],
    ],
  ],
  [
    'paulie',
    'affiliation',
    [
      [
        232,
        326,
        'Galley-La Company, caposquadra del Dock 1',
        'Galley-La Company, foreman of Dock One',
      ],
      [
        null,
        488,
        'Galley-La Company, vicepresidente',
        'Galley-La Company, vice president',
      ],
    ],
  ],
  [
    'paulie',
    'role',
    [
      [232, 326, 'Caposquadra del Dock 1', 'Foreman of Dock One'],
      [
        null,
        488,
        'Vicepresidente della Galley-La',
        'Vice president of Galley-La',
      ],
    ],
  ],
  [
    'kiwi-and-mozu',
    'affiliation',
    [
      [265, 377, 'Franky Family', 'Franky Family'],
      [
        null,
        654,
        'Vecchio bar di Blueno, bariste; ex membri della Franky Family',
        'Blueno’s old bar, barkeepers; former members of the Franky Family',
      ],
    ],
  ],
  [
    'kiwi-and-mozu',
    'role',
    [
      [265, 377, 'Sorelle della Franky Family', 'Sisters of the Franky Family'],
      [null, 654, 'Bariste', 'Barkeepers'],
    ],
  ],
  [
    'zambai',
    'affiliation',
    [
      [266, 378, 'Franky Family', 'Franky Family'],
      [
        null,
        657,
        'Galley-La Company; ex membro della Franky Family',
        'Galley-La Company; former member of the Franky Family',
      ],
    ],
  ],
  [
    'zambai',
    'role',
    [
      [
        266,
        378,
        'Smantellatore della Franky Family',
        'Franky Family dismantler',
      ],
      [null, 657, 'Smantellatore della Galley-La', 'Galley-La dismantler'],
    ],
  ],
  [
    'hattori',
    'affiliation',
    [
      [232, 327, 'Rob Lucci, piccione', 'Rob Lucci, pigeon'],
      [
        244,
        345,
        'Cipher Pol 9, piccione di Rob Lucci',
        'Cipher Pol 9, Rob Lucci’s pigeon',
      ],
      [
        746,
        801,
        'Cipher Pol 0, piccione di Rob Lucci',
        'Cipher Pol 0, Rob Lucci’s pigeon',
      ],
    ],
  ],
  [
    'corgi',
    'affiliation',
    [
      [234, 331, 'Governo Mondiale, funzionario', 'World Government, official'],
      [
        253,
        362,
        'Governo Mondiale, capo della sicurezza sul treno del mare',
        'World Government, head of security aboard the sea train',
      ],
    ],
  ],
  // His record opens at chapter 360, where both of its first steps stand.
  [
    'spandam',
    'affiliation',
    [
      [249, 360, 'Cipher Pol N. 5', 'Cipher Pol No. 5'],
      [250, 360, 'Cipher Pol 9, capo', 'Cipher Pol 9, chief'],
      [746, 801, 'Cipher Pol 0', 'Cipher Pol 0'],
    ],
  ],
  [
    'nero',
    'affiliation',
    [
      [259, 370, 'Cipher Pol 9', 'Cipher Pol 9'],
      [
        262,
        373,
        'Ex agente del Cipher Pol 9, espulso',
        'Former Cipher Pol 9 agent, expelled',
      ],
    ],
  ],
  [
    't-bone',
    'affiliation',
    [
      [261, 371, 'Marina, capitano', 'Marines, captain'],
      [1116, 1082, 'Marina, viceammiraglio', 'Marines, vice admiral'],
    ],
  ],
  // Their record opens at chapter 385, where both of its steps stand.
  [
    'oimo-and-kashi',
    'affiliation',
    [
      [
        265,
        385,
        'Enies Lobby, guardiani del cancello per il Governo Mondiale',
        'Enies Lobby, gatekeepers under the World Government',
      ],
      [
        271,
        385,
        'Pirati Giganti Guerrieri, liberati',
        'Giant Warrior Pirates, freed',
      ],
    ],
  ],
  [
    'spandine',
    'affiliation',
    [
      [
        276,
        394,
        'Cipher Pol 9, capo vent’anni prima',
        'Cipher Pol 9, chief twenty years earlier',
      ],
      [
        301,
        419,
        'Cipher Pol 9, ex capo; padre di Spandam',
        'Cipher Pol 9, former chief; Spandam’s father',
      ],
    ],
  ],
  [
    'monkey-d-garp',
    'affiliation',
    [
      [313, 431, 'Marina, viceammiraglio', 'Marines, vice admiral'],
      [
        1156,
        1126,
        'Marina, viceammiraglio, catturato dai Pirati di Barbanera',
        'Marines, vice admiral, captured by the Blackbeard Pirates',
      ],
    ],
  ],
]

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

describe('the affiliations and roles of the Water Seven saga’s characters', () => {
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
})
