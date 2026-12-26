import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import type { Reader } from '~/server/archive/reader.server'
import { CORRECT, correctionIn } from '~/test/affiliationLines'
import {
  FACTION_UNITS,
  type FactionUnit,
  readerOf,
} from '~/test/factionMembers'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * The affiliations and roles of the characters that #2015 tags, moves or
 * rewords, each read whole: at every bookmark of both media, the line in
 * Italian and English and the groups it is tagged with. Who is in which group
 * is pinned in `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

/** The last episode and the last chapter the pins cover. */
const LAST = { chapter: 1172, episode: 1180 }

/** A line in Italian and in English. */
type Line = [italian: string, english: string]

/** Where a line opens, what it says, its group or groups and the one medium it has. */
type Step = [
  episode: number,
  chapter: number,
  line: Line,
  group?: string | string[] | undefined,
  source?: FactionUnit,
]

const readers = {
  chapter: Array.from({ length: LAST.chapter }, (_, at) =>
    readerOf(archive, 'chapter', at + 1),
  ),
  episode: Array.from({ length: LAST.episode }, (_, at) =>
    readerOf(archive, 'episode', at + 1),
  ),
}

/** A count where a line changes, what it says there and its groups. */
type Told = [count: number, line: LocalizedText, groups: string[]]

/** A field at one count, none while the record is closed. */
function lineAt(
  reader: Reader,
  id: string,
  field: 'affiliation' | 'role',
): [LocalizedText, string[]] | undefined {
  const record = recordIn(archive, id)
  if (!reader.sees(record)) {
    return
  }
  // A single role carries no date: it opens with the record.
  const line =
    field === 'role' ?
      archive.roleOf(reader, record)
    : archive.latestOf(reader, record, field)

  if (line === undefined) {
    return
  }
  const groups =
    field === 'affiliation' ? reader.archive.factionsOf(reader, record) : []
  return [line, groups ?? []]
}

/** Every change of a field, read count by count. */
function told(
  id: string,
  field: 'affiliation' | 'role',
  unit: FactionUnit,
): Told[] {
  const lines = readers[unit].map((reader) => lineAt(reader, id, field))
  return lines.flatMap((line, at): Told[] =>
    (
      line === undefined
      || JSON.stringify(line) === JSON.stringify(lines[at - 1])
    ) ?
      []
    : [[at + 1, ...line]],
  )
}

/** What one medium should tell: at one count, the last step wins. */
function pinned(steps: Step[], unit: FactionUnit): Told[] {
  const opened: Record<number, Told> = {}
  for (const [episode, chapter, [italian, english], group, source] of steps) {
    const count = unit === 'episode' ? episode : chapter
    if (source === undefined || source === unit) {
      opened[count] = [
        count,
        { it: italian, en: english },
        group === undefined ? [] : [group].flat(),
      ]
    }
  }
  return Object.values(opened)
}

const CARIBOU: Line = [
  'Pirati di Caribou, capitano',
  'Caribou Pirates, captain',
]
const NEW_FISH_MEN: Line = [
  'Nuova Banda degli Uomini-Pesce',
  'New Fish-Man Pirates',
]
const NEW_FISH_MAN_OFFICER: Line = [
  'Nuova Banda degli Uomini-Pesce, ufficiale',
  'New Fish-Man Pirates, officer',
]
const JAILED_OFFICER: Line = [
  'Nuova Banda degli Uomini-Pesce, ufficiale; in prigione nel Palazzo di Ryugu',
  'New Fish-Man Pirates, officer; imprisoned in the Ryugu Palace',
]
const PRINCESS: Line = [
  'Regno di Ryugu, principessa',
  'Ryugu Kingdom, princess',
]
const PRINCE: Line = ['Regno di Ryugu, principe', 'Ryugu Kingdom, prince']
const MINISTER: Line = ['Regno di Ryugu, ministro', 'Ryugu Kingdom, minister']
const ARRESTED: Line = [
  'Sconfitto, in arresto dalla Marina',
  'Defeated, under Marine arrest',
]
const ARRESTED_WHILE_TOLD: Line = [
  'Sconfitto, in arresto dalla Marina; anni prima nei Pirati del Sole',
  'Defeated, under Marine arrest; in the Sun Pirates years before',
]
const ARRESTED_ONCE: Line = [
  'Sconfitto, in arresto dalla Marina; un tempo nei Pirati del Sole',
  'Defeated, under Marine arrest; once of the Sun Pirates',
]
const ARLONG_PIRATES: Line = ['Pirati di Arlong', 'Arlong Pirates']
const ARLONG_OFFICER: Line = [
  'Pirati di Arlong, ufficiale',
  'Arlong Pirates, officer',
]

const AFFILIATIONS: Record<string, Step[]> = {
  'caribou': [
    [519, 602, CARIBOU, 'caribou-pirates'],
    [
      919,
      926,
      [
        'Pirati di Caribou, capitano; prigioniero nella miniera di Udon',
        'Caribou Pirates, captain; prisoner in the Udon mine',
      ],
      'caribou-pirates',
    ],
    [949, 949, CARIBOU, 'caribou-pirates'],
    [
      1153,
      1122,
      [
        'Pirati di Caribou, capitano, preso a bordo dai Pirati di Barbanera',
        'Caribou Pirates, captain, taken aboard by the Blackbeard Pirates',
      ],
      'caribou-pirates',
    ],
  ],
  'coribou': [
    [
      519,
      602,
      [
        'Pirati di Caribou, capitano insieme al fratello',
        'Caribou Pirates, captain alongside his brother',
      ],
      'caribou-pirates',
    ],
  ],
  'hammond': [[527, 610, NEW_FISH_MEN, 'new-fish-man-pirates']],
  'hyouzou': [
    [
      529,
      610,
      [
        'Nuova Banda degli Uomini-Pesce, assassino',
        'New Fish-Man Pirates, assassin',
      ],
      'new-fish-man-pirates',
    ],
    [
      569,
      649,
      [
        'Nuova Banda degli Uomini-Pesce, assassino; in prigione nel Palazzo di Ryugu',
        'New Fish-Man Pirates, assassin; imprisoned in the Ryugu Palace',
      ],
      'new-fish-man-pirates',
    ],
  ],
  'hody-jones': [
    [
      530,
      611,
      [
        'Nuova Banda degli Uomini-Pesce, capitano',
        'New Fish-Man Pirates, captain',
      ],
      'new-fish-man-pirates',
    ],
    [
      569,
      649,
      [
        'Nuova Banda degli Uomini-Pesce, capitano; in prigione nel Palazzo di Ryugu',
        'New Fish-Man Pirates, captain; imprisoned in the Ryugu Palace',
      ],
      'new-fish-man-pirates',
    ],
  ],
  'ikaros-much': [
    [530, 620, NEW_FISH_MEN, 'new-fish-man-pirates'],
    [539, 620, NEW_FISH_MAN_OFFICER, 'new-fish-man-pirates'],
    [569, 649, JAILED_OFFICER, 'new-fish-man-pirates'],
  ],
  'dosun': [
    [538, 620, NEW_FISH_MEN, 'new-fish-man-pirates'],
    [539, 620, NEW_FISH_MAN_OFFICER, 'new-fish-man-pirates'],
    [569, 649, JAILED_OFFICER, 'new-fish-man-pirates'],
  ],
  'zeo': [
    [539, 620, NEW_FISH_MAN_OFFICER, 'new-fish-man-pirates'],
    [569, 649, JAILED_OFFICER, 'new-fish-man-pirates'],
  ],
  'daruma': [
    [539, 620, NEW_FISH_MAN_OFFICER, 'new-fish-man-pirates'],
    [569, 649, JAILED_OFFICER, 'new-fish-man-pirates'],
  ],
  'neptune': [
    [530, 611, ['Regno di Ryugu, re', 'Ryugu Kingdom, king'], 'ryugu-kingdom'],
  ],
  'fukaboshi': [
    [
      529,
      616,
      ['Regno di Ryugu, principe ereditario', 'Ryugu Kingdom, crown prince'],
      'ryugu-kingdom',
    ],
    [
      530,
      620,
      [
        'Regno di Ryugu, principe ereditario; Armata di Nettuno',
        'Ryugu Kingdom, crown prince; Neptune Army',
      ],
      'ryugu-kingdom',
    ],
  ],
  'ryuboshi': [[529, 616, PRINCE, 'ryugu-kingdom']],
  'manboshi': [[529, 616, PRINCE, 'ryugu-kingdom']],
  'shirahoshi': [
    [531, 618, PRINCESS, 'ryugu-kingdom'],
    [
      878,
      903,
      [
        'Regno di Ryugu, principessa, al Consiglio dei Re',
        'Ryugu Kingdom, princess, at the Reverie',
      ],
      'ryugu-kingdom',
    ],
    [957, 956, PRINCESS, 'ryugu-kingdom'],
  ],
  'megalo': [
    [530, 611, ['Regno di Ryugu', 'Ryugu Kingdom'], 'ryugu-kingdom'],
    [
      531,
      620,
      [
        'Regno di Ryugu, animale della principessa',
        'Ryugu Kingdom, the princess’s pet',
      ],
      'ryugu-kingdom',
    ],
    [
      553,
      633,
      [
        'Regno di Ryugu, animale della principessa; un tempo dell’Armata di Nettuno',
        'Ryugu Kingdom, the princess’s pet; formerly the Neptune Army’s',
      ],
      'ryugu-kingdom',
    ],
  ],
  'minister-of-the-right': [
    [532, 613, MINISTER, 'ryugu-kingdom'],
    [
      539,
      620,
      [
        'Regno di Ryugu, ministro; Armata di Nettuno',
        'Ryugu Kingdom, minister; Neptune Army',
      ],
      'ryugu-kingdom',
    ],
  ],
  'minister-of-the-left': [[544, 626, MINISTER, 'ryugu-kingdom']],
  'otohime': [
    [
      540,
      626,
      ['Regno di Ryugu, regina', 'Ryugu Kingdom, queen'],
      'ryugu-kingdom',
    ],
  ],
  'vander-decken-ix': [
    [
      529,
      615,
      ['Olandese Volante, capitano', 'Flying Dutchman, captain'],
      'independent',
    ],
    [
      532,
      615,
      ['Pirati Volanti, capitano', 'Flying Pirates, captain'],
      'flying-pirates',
    ],
    [
      569,
      649,
      [
        'Pirati Volanti, capitano; in prigione nel Palazzo di Ryugu',
        'Flying Pirates, captain; imprisoned in the Ryugu Palace',
      ],
      'flying-pirates',
    ],
  ],
  'ankoro': [
    [
      525,
      606,
      ['Bestia al servizio di un capitano', 'Beast in a captain’s service'],
    ],
    [
      526,
      615,
      [
        'Olandese Volante, bestia di Van Der Decken',
        'Flying Dutchman, Vander Decken’s beast',
      ],
    ],
    [
      532,
      615,
      [
        'Pirati Volanti, bestia di Van Der Decken',
        'Flying Pirates, Vander Decken’s beast',
      ],
      'flying-pirates',
    ],
  ],
  'wadatsumi': [
    [
      526,
      615,
      [
        'Olandese Volante, sottoposto di Van Der Decken',
        'Flying Dutchman, Vander Decken’s underling',
      ],
    ],
    [
      532,
      615,
      [
        'Pirati Volanti, sottoposto di Van Der Decken',
        'Flying Pirates, Vander Decken’s underling',
      ],
      'flying-pirates',
    ],
    [
      569,
      649,
      [
        'Pirati Volanti, sottoposto di Van Der Decken; bandito dall’Isola degli Uomini-Pesce',
        'Flying Pirates, Vander Decken’s underling; banished from Fish-Man Island',
      ],
      'flying-pirates',
    ],
    [790, 830, ['Pirati del Sole', 'Sun Pirates'], 'sun-pirates'],
  ],
  'fisher-tiger': [
    [
      540,
      620,
      ['Pirati del Sole, capitano', 'Sun Pirates, captain'],
      'sun-pirates',
    ],
  ],
  'aladine': [
    [
      543,
      628,
      ['Pirati del Sole, medico', 'Sun Pirates, doctor'],
      'sun-pirates',
    ],
    [
      790,
      830,
      [
        'Pirati del Sole, vicecapitano, sotto Big Mom',
        'Sun Pirates, vice captain, under Big Mom',
      ],
      'sun-pirates',
    ],
    [
      829,
      860,
      ['Pirati del Sole, vicecapitano', 'Sun Pirates, vice captain'],
      'sun-pirates',
    ],
  ],
  'jinbe': [
    [430, 528, ['Flotta dei Sette', 'Seven Warlords of the Sea'], 'warlords'],
    [466, 557, ['Ex membro della Flotta dei Sette', 'Former Warlord']],
    [
      540,
      620,
      [
        'Ex membro della Flotta dei Sette; nei Pirati del Sole dai tempi di Fisher Tiger',
        'Former Warlord; in the Sun Pirates since Fisher Tiger’s day',
      ],
      'sun-pirates',
    ],
    [
      544,
      624,
      [
        'Pirati del Sole, capitano; ex membro della Flotta dei Sette',
        'Sun Pirates, captain; former Warlord',
      ],
      'sun-pirates',
    ],
    [
      874,
      899,
      [
        'Ex capitano dei Pirati del Sole; ex membro della Flotta dei Sette',
        'Former captain of the Sun Pirates; former Warlord',
      ],
    ],
    [
      980,
      976,
      [
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      ['straw-hat-pirates', 'ninja-pirate-mink-samurai-alliance'],
    ],
    [
      1083,
      1056,
      ['Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      'straw-hat-pirates',
    ],
  ],
  'arlong': [
    [
      31,
      71,
      ['Pirati di Arlong, capitano', 'Arlong Pirates, captain'],
      'arlong-pirates',
    ],
    [387, 492, ARRESTED],
    [540, 620, ARRESTED_WHILE_TOLD, 'sun-pirates'],
    [544, 624, ARRESTED_ONCE],
  ],
  'chew': [
    [33, 75, ARLONG_PIRATES, 'arlong-pirates'],
    [34, 75, ARLONG_OFFICER, 'arlong-pirates'],
    [387, 492, ARRESTED],
    [540, 620, ARRESTED_WHILE_TOLD, 'sun-pirates'],
    [544, 624, ARRESTED_ONCE],
  ],
  'kuroobi': [
    [36, 75, ARLONG_OFFICER, 'arlong-pirates'],
    [387, 492, ARRESTED],
    [540, 620, ARRESTED_WHILE_TOLD, 'sun-pirates'],
    [544, 624, ARRESTED_ONCE],
  ],
  'hatchan': [
    [31, 74, ARLONG_PIRATES, 'arlong-pirates'],
    [33, 74, ARLONG_OFFICER, 'arlong-pirates'],
    [
      111,
      183,
      ['Ha lasciato la vita da pirata', 'Left the pirate life'],
      undefined,
      'chapter',
    ],
    [
      386,
      492,
      ['Venditore di takoyaki a Sabaody', 'Takoyaki seller at Sabaody'],
    ],
    [
      540,
      620,
      [
        'Venditore di takoyaki a Sabaody; anni prima nei Pirati del Sole',
        'Takoyaki seller at Sabaody; in the Sun Pirates years before',
      ],
      'sun-pirates',
    ],
    [
      544,
      624,
      [
        'Venditore di takoyaki a Sabaody; un tempo nei Pirati del Sole',
        'Takoyaki seller at Sabaody; once of the Sun Pirates',
      ],
    ],
  ],
  'bobbin': [
    [
      571,
      653,
      ['Pirati di Big Mom, combattente', 'Big Mom Pirates, combatant'],
      'big-mom-pirates',
    ],
  ],
}

const MEMBER: Line = [
  'Membro della Nuova Banda degli Uomini-Pesce',
  'Member of the New Fish-Man Pirates',
]
const OFFICER: Line = [
  'Ufficiale della Nuova Banda degli Uomini-Pesce',
  'Officer of the New Fish-Man Pirates',
]
const OFFICER_IN_PRISON: Line = [
  'Ufficiale della Nuova Banda degli Uomini-Pesce, in prigione',
  'Officer of the New Fish-Man Pirates, imprisoned',
]

const ROLES: Record<string, Step[]> = {
  'hammond': [
    [
      527,
      610,
      [
        'Combattente della Nuova Banda degli Uomini-Pesce',
        'Combatant of the New Fish-Man Pirates',
      ],
    ],
  ],
  'vander-decken-ix': [
    [
      529,
      615,
      ['Capitano dell’Olandese Volante', 'Captain of the Flying Dutchman'],
    ],
    [
      532,
      615,
      ['Capitano dei Pirati Volanti', 'Captain of the Flying Pirates'],
    ],
    [
      569,
      649,
      [
        'Capitano dei Pirati Volanti, in prigione',
        'Captain of the Flying Pirates, imprisoned',
      ],
    ],
  ],
  'hody-jones': [
    [
      530,
      611,
      [
        'Capitano della Nuova Banda degli Uomini-Pesce',
        'Captain of the New Fish-Man Pirates',
      ],
    ],
    [
      569,
      649,
      [
        'Capitano della Nuova Banda degli Uomini-Pesce, in prigione',
        'Captain of the New Fish-Man Pirates, imprisoned',
      ],
    ],
  ],
  'hyouzou': [
    [
      529,
      610,
      [
        'Assassino della Nuova Banda degli Uomini-Pesce',
        'Assassin of the New Fish-Man Pirates',
      ],
    ],
    [
      569,
      649,
      [
        'Assassino della Nuova Banda degli Uomini-Pesce, in prigione',
        'Assassin of the New Fish-Man Pirates, imprisoned',
      ],
    ],
  ],
  'ikaros-much': [
    [530, 620, MEMBER],
    [539, 620, OFFICER],
    [569, 649, OFFICER_IN_PRISON],
  ],
  'dosun': [
    [538, 620, MEMBER],
    [539, 620, OFFICER],
    [569, 649, OFFICER_IN_PRISON],
  ],
  'zeo': [
    [539, 620, OFFICER],
    [569, 649, OFFICER_IN_PRISON],
  ],
  'daruma': [
    [539, 620, OFFICER],
    [569, 649, OFFICER_IN_PRISON],
  ],
  'jinbe': [
    [
      430,
      528,
      ['Uomo-pesce della Flotta dei Sette', 'Fish-man of the Seven Warlords'],
    ],
    [
      466,
      557,
      [
        'Uomo-pesce, ex membro della Flotta dei Sette',
        'Fish-man, former Warlord',
      ],
    ],
    [544, 624, ['Capitano dei Pirati del Sole', 'Captain of the Sun Pirates']],
    [
      874,
      899,
      ['Ex capitano dei Pirati del Sole', 'Former captain of the Sun Pirates'],
    ],
    [980, 976, ['Timoniere', 'Helmsman']],
  ],
}

const CASES = [
  ...Object.entries(AFFILIATIONS).map(([id, steps]) => ({
    field: 'affiliation' as const,
    id,
    steps,
  })),
  ...Object.entries(ROLES).map(([id, steps]) => ({
    field: 'role' as const,
    id,
    steps,
  })),
].flatMap((row) => FACTION_UNITS.map((unit) => ({ ...row, unit })))

describe('the affiliations and roles of the Fish-Man Island saga’s characters', () => {
  it.each(CASES)(
    'tell the $field of $id at every $unit',
    ({ field, id, steps, unit }) => {
      expect(told(id, field, unit)).toStrictEqual(pinned(steps, unit))
    },
  )

  // A step hidden at a tie changes nothing a reader sees, so the numbers are
  // read as they are filed too.
  it.each(Object.entries(AFFILIATIONS))(
    'file the affiliation of %s at its pins',
    (id, steps) => {
      expect(
        archive
          .dossierOf(recordIn(archive, id))
          ?.affiliation.map(({ chapter, episode }) => [episode, chapter]),
      ).toStrictEqual(steps.map(([episode, chapter]) => [episode, chapter]))
    },
  )

  // Jinbe is on his own between the Sun Pirates and the Straw Hats: nothing
  // may say yet where he goes.
  it('say nothing of the Straw Hats in Jinbe’s line before he joins', () => {
    const before = [
      ...told('jinbe', 'affiliation', 'episode').filter(([at]) => at < 980),
      ...told('jinbe', 'affiliation', 'chapter').filter(([at]) => at < 976),
      ...told('jinbe', 'role', 'episode').filter(([at]) => at < 980),
      ...told('jinbe', 'role', 'chapter').filter(([at]) => at < 976),
    ]

    expect(before).not.toHaveLength(0)
    expect(JSON.stringify(before)).not.toMatch(/straw hat|paglia/iu)
  })

  // Whole, so that no fact in them moves unseen. The brand under the Sun
  // Pirates’ mark stays out of theirs.
  it.each<[string, Line]>([
    [
      'caribou-pirates',
      [
        'La ciurma dei fratelli Caribou e Coribou, entrambi capitani. Si presenta a Sabaody tra i pirati che vogliono unirsi ai Cappello di Paglia.',
        'The crew of the brothers Caribou and Coribou, both captains. It turns up at Sabaody among the pirates who want to join the Straw Hats.',
      ],
    ],
    [
      'new-fish-man-pirates',
      [
        'Una ciurma di uomini-pesce. Ferma i Cappello di Paglia all’ingresso dell’Isola degli Uomini-Pesce e dice loro di unirsi o morire.',
        'A crew of fish-men. It stops the Straw Hats at the entrance to Fish-Man Island and tells them to join or die.',
      ],
    ],
    [
      'ryugu-kingdom',
      [
        'Il regno dell’Isola degli Uomini-Pesce. I suoi tre principi vengono di persona alla Baia delle Sirene a cercare chi è entrato illegalmente sull’isola.',
        'The kingdom of Fish-Man Island. Its three princes come to Mermaid Cove in person, looking for whoever entered the island illegally.',
      ],
    ],
    [
      'flying-pirates',
      [
        'La ciurma di Van Der Decken IX, a bordo dell’Olandese Volante. Il gigante Wadatsumi e la rana pescatrice Lucetto servono il capitano.',
        'Vander Decken IX’s crew, aboard the Flying Dutchman. The giant Wadatsumi and the anglerfish Ankoro serve its captain.',
      ],
    ],
    [
      'sun-pirates',
      [
        'La ciurma che Fisher Tiger fonda con gli uomini-pesce che ha liberato a Mary Geoise. Il suo simbolo è un sole.',
        'The crew Fisher Tiger founds with the fish-men he has freed at Mary Geoise. Its symbol is a sun.',
      ],
    ],
  ])('sum up %s as its pages do', (id, [italian, english]) => {
    expect(recordIn(archive, id).summary).toStrictEqual({
      it: italian,
      en: english,
    })
  })

  const story = (id: string, title: string): LocalizedText | undefined =>
    archive
      .datedOf(recordIn(archive, id), 'chronicle')
      .find(({ value }) => value.title.en === title)?.value.body

  // What each corrected text must say, and the mistake that must not come back.
  it.each<{
    never: Line
    of: string
    says: Line
    text: LocalizedText | undefined
  }>([
    {
      of: 'Praline’s summary',
      text: recordIn(archive, 'praline').summary,
      says: ['ventunesima figlia', '21st daughter'],
      never: ['ventinovesima', '29th'],
    },
    {
      of: 'Praline’s log',
      text: archive.dossierOf(recordIn(archive, 'praline'))?.log,
      says: ['ventunesima figlia', '21st daughter'],
      never: ['ventinovesima', '29th'],
    },
    {
      of: 'the kraken that changes sides',
      text: story('surume', 'The kraken changes sides'),
      says: [
        'contro la Nuova Banda degli Uomini-Pesce',
        'New Fish-Man Pirates',
      ],
      never: ['Nuovi Pirati', 'Neptune Army'],
    },
    {
      of: 'the human pirates’ escape',
      text: story('hody-jones', 'With his jaws alone'),
      says: [
        'servire la Nuova Banda degli Uomini-Pesce',
        'New Fish-Man Pirates',
      ],
      never: ['Nuovi Pirati', 'Neptune Army'],
    },
    {
      of: 'the low ranks’ sentence',
      text: story('neptune', 'An old promise'),
      says: [
        'I membri di basso rango della Nuova Banda degli Uomini-Pesce vivranno',
        'The New Fish-Man Pirates of low rank will live',
      ],
      never: ['Nuovi Pirati', 'Neptune Army'],
    },
  ])('tell $of as its pages do', ({ never, says, text }) => {
    expect([
      correctionIn(text?.it, says[0], never[0]),
      correctionIn(text?.en, says[1], never[1]),
    ]).toStrictEqual([CORRECT, CORRECT])
  })

  it('name the crew of Hody Jones one way in Italian', () => {
    const texts = archive.entities.flatMap((entity) => [
      entity,
      archive.dossierOf(entity),
      archive.datedOf(entity, 'chronicle'),
    ])

    expect(JSON.stringify(texts)).toContain('della Nuova Banda degli')
    expect(JSON.stringify(texts)).not.toContain('Nuovi Pirati Uomini-Pesce')
  })
})
