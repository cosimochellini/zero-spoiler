import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import { type FactionUnit, readerOf } from '~/test/factionMembers'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * The affiliations and roles of the Skypiea saga's characters that #2011
 * adds, moves or rewords: each scene in each medium, and the line before and
 * from it, in Italian and English. Who is in which group is pinned in
 * `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

/** A line in Italian and in English. */
type Line = [italian: string, english: string]

interface Step {
  chapter: number
  /** None where the anime does not tell the step. */
  episode?: number
  from: Line
  id: string
  to: Line
}

const PRIESTS: Line = ['Sacerdoti di Ener', 'Enel’s priests']
const PRIEST: Line = ['Sacerdote di Ener', 'One of Enel’s priests']
const ARMY_PRIEST: Line = ['Guerrieri di Ener, sacerdote', 'God’s Army, priest']
const FORMER_PRIEST: Line = ['Ex sacerdote di Ener', 'Former priest of Enel']
const FALLEN: Line = [
  'Ex sacerdote di Ener, caduto nel Mare Blu',
  'Former priest of Enel, fallen to the Blue Sea',
]
const FALLEN_FROM_THE_ARMY: Line = [
  'Ex sacerdote dei Guerrieri di Ener, caduto nel Mare Blu',
  'Former priest of God’s Army, fallen to the Blue Sea',
]
const COMMANDER: Line = [
  'Guerrieri di Ener, comandante dei guerrieri sacri',
  'God’s Army, commander of the Divine Soldiers',
]
const FORMER_COMMANDER: Line = [
  'Ex comandante dei guerrieri sacri',
  'Former commander of the Divine Soldiers',
]
const SHURAS_MOUNT: Line = [
  'Guerrieri di Ener, cavalcatura di Shura',
  'God’s Army, Shura’s mount',
]
const ARMY_DOG: Line = [
  'Guerrieri di Ener, cane di Ohm',
  'God’s Army, Ohm’s dog',
]
const OHMS_DOG: Line = ['Cane di Ohm', 'Ohm’s dog']
const HEAD: Line = [
  'Dio di Skypiea, a capo dei Guerrieri di Ener',
  'God of Skypiea, head of God’s Army',
]
const GLADIATOR: Line = [
  'Pirati di Bellamy, capitano; gladiatore del Colosseo sotto la bandiera di Do Flamingo',
  'Bellamy Pirates, captain; Colosseum gladiator under Doflamingo’s flag',
]
const RECRUIT: Line = [
  'Pirati di Donquijote; ex capitano dei Pirati di Bellamy',
  'Donquixote Pirates; former captain of the Bellamy Pirates',
]
const FREED_RECRUIT: Line = [
  'Ex membro dei Pirati di Donquijote ed ex capitano dei Pirati di Bellamy',
  'Former member of the Donquixote Pirates and former captain of the Bellamy Pirates',
]
const ALONE: Line = [
  'Per conto suo; ex membro dei Pirati di Donquijote',
  'On his own; former member of the Donquixote Pirates',
]
const DOFLAMINGO: Line = [
  'Pirati di Donquijote, capitano; Flotta dei Sette',
  'Donquixote Pirates, captain; Seven Warlords',
]

const NAMED = { episode: 173, chapter: 264 }
const BEATEN = { episode: 193, chapter: 300 }

const AFFILIATIONS: Step[] = [
  {
    id: 'masira',
    episode: 148,
    chapter: 229,
    from: [
      'Pirati di Masira, capitano; recuperatore di relitti',
      'Masira Pirates, captain; salvager',
    ],
    to: [
      'Pirati di Masira, capitano; Alleanza Saruyama; recuperatore di relitti',
      'Masira Pirates, captain; Saruyama Alliance; salvager',
    ],
  },
  {
    id: 'shoujou',
    episode: 148,
    chapter: 229,
    from: ['Pirati di Orangutan, capitano', 'Shoujou Pirates, captain'],
    to: [
      'Pirati di Orangutan, capitano; Alleanza Saruyama',
      'Shoujou Pirates, captain; Saruyama Alliance',
    ],
  },
  {
    id: 'bellamy',
    episode: 633,
    chapter: 704,
    from: ['Pirati di Bellamy, capitano', 'Bellamy Pirates, captain'],
    to: GLADIATOR,
  },
  { id: 'bellamy', episode: 635, chapter: 706, from: GLADIATOR, to: RECRUIT },
  {
    id: 'bellamy',
    episode: 736,
    chapter: 793,
    from: RECRUIT,
    to: FREED_RECRUIT,
  },
  { id: 'bellamy', episode: 746, chapter: 801, from: FREED_RECRUIT, to: ALONE },
  {
    id: 'bellamy',
    chapter: 915,
    from: ALONE,
    to: ['Tintore; ha lasciato la pirateria', 'Dyer; retired pirate'],
  },
  {
    id: 'donquixote-doflamingo',
    episode: 618,
    chapter: 692,
    from: ['Flotta dei Sette', 'Seven Warlords of the Sea'],
    to: DOFLAMINGO,
  },
  {
    id: 'donquixote-doflamingo',
    episode: 632,
    chapter: 702,
    from: DOFLAMINGO,
    to: [
      'Pirati di Donquijote, capitano; Flotta dei Sette; re di Dressrosa',
      'Donquixote Pirates, captain; Seven Warlords; king of Dressrosa',
    ],
  },
  {
    id: 'enel',
    ...NAMED,
    from: ['Dio di Skypiea', 'God of Skypiea'],
    to: HEAD,
  },
  {
    id: 'enel',
    ...BEATEN,
    from: HEAD,
    to: ['Fuggito sulla luna', 'Fled to the moon'],
  },
  ...['satori', 'shura', 'ohm'].flatMap((id): Step[] => [
    { id, ...NAMED, from: PRIESTS, to: ARMY_PRIEST },
    { id, ...BEATEN, from: ARMY_PRIEST, to: FORMER_PRIEST },
  ]),
  { id: 'gedatsu', episode: 172, chapter: 263, from: PRIESTS, to: FALLEN },
  { id: 'gedatsu', ...NAMED, from: FALLEN, to: FALLEN_FROM_THE_ARMY },
  {
    id: 'gedatsu',
    chapter: 319,
    from: FALLEN_FROM_THE_ARMY,
    to: [
      'Ex sacerdote di Ener, si è stabilito nel Mare Blu',
      'Former priest of Enel, settled on the Blue Sea',
    ],
  },
  {
    id: 'yama',
    ...NAMED,
    from: [
      'Guerrieri sacri di Ener, comandante',
      'Enel’s Divine Soldiers, commander',
    ],
    to: COMMANDER,
  },
  { id: 'yama', ...BEATEN, from: COMMANDER, to: FORMER_COMMANDER },
  {
    id: 'fuza',
    ...NAMED,
    from: [
      'Sacerdoti di Ener, cavalcatura di Shura',
      'Enel’s priests, Shura’s mount',
    ],
    to: SHURAS_MOUNT,
  },
  {
    id: 'fuza',
    ...BEATEN,
    from: SHURAS_MOUNT,
    to: ['Cavalcatura di Shura', 'Shura’s mount'],
  },
  {
    id: 'holy',
    ...NAMED,
    from: ['Sacerdoti di Ener, cane di Ohm', 'Enel’s priests, Ohm’s dog'],
    to: ARMY_DOG,
  },
  { id: 'holy', ...BEATEN, from: ARMY_DOG, to: OHMS_DOG },
]

const FORMER_CAPTAIN: Line = [
  'Ex capitano dei Pirati di Bellamy',
  'Former captain of the Bellamy Pirates',
]

const ROLES: Step[] = [
  {
    id: 'bellamy',
    episode: 635,
    chapter: 706,
    from: ['Capitano dei Pirati di Bellamy', 'Captain of the Bellamy Pirates'],
    to: FORMER_CAPTAIN,
  },
  {
    id: 'bellamy',
    chapter: 915,
    from: FORMER_CAPTAIN,
    to: ['Tintore', 'Dyer'],
  },
  ...['satori', 'shura', 'ohm'].map((id): Step => ({
    id,
    ...BEATEN,
    from: PRIEST,
    to: FORMER_PRIEST,
  })),
  {
    id: 'gedatsu',
    episode: 172,
    chapter: 263,
    from: PRIEST,
    to: FORMER_PRIEST,
  },
  {
    id: 'yama',
    ...BEATEN,
    from: [
      'Comandante dei guerrieri sacri',
      'Commander of the Divine Soldiers',
    ],
    to: FORMER_COMMANDER,
  },
  {
    id: 'holy',
    ...BEATEN,
    from: ['Cane di un sacerdote di Ener', 'Dog of one of Enel’s priests'],
    to: OHMS_DOG,
  },
]

const CASES = [
  ...AFFILIATIONS.map((step) => ({ ...step, field: 'affiliation' as const })),
  ...ROLES.map((step) => ({ ...step, field: 'role' as const })),
].flatMap(({ chapter, episode, ...step }) => {
  const inChapters = { ...step, gate: chapter, unit: 'chapter' as const }
  return episode === undefined ? inChapters : (
      [{ ...step, gate: episode, unit: 'episode' as const }, inChapters]
    )
})

const latest = (
  id: string,
  field: 'affiliation' | 'bounty' | 'role' | 'status',
  [unit, count]: [FactionUnit, number],
): unknown =>
  archive.latestOf(readerOf(archive, unit, count), recordIn(archive, id), field)

const line = ([italian, english]: Line): LocalizedText => ({
  it: italian,
  en: english,
})

describe('the affiliations and roles of the Skypiea saga’s characters', () => {
  it.each(CASES)(
    'change the $field of $id at $unit $gate, not before',
    ({ field, from, gate, id, to, unit }) => {
      expect(latest(id, field, [unit, gate - 1])).toStrictEqual(line(from))
      expect(latest(id, field, [unit, gate])).toStrictEqual(line(to))
    },
  )

  it.each([
    ['satori', 256],
    ['shura', 260],
  ])('have %s among the priests from chapter %i, his first', (id, gate) => {
    expect(latest(id, 'affiliation', ['chapter', gate])).toStrictEqual(
      line(PRIESTS),
    )
  })

  // Two cover stories the anime does not adapt.
  it('keep the anime where its own episodes leave them', () => {
    expect(latest('bellamy', 'affiliation', ['episode', 1180])).toStrictEqual(
      line(ALONE),
    )
    expect(latest('bellamy', 'role', ['episode', 1180])).toStrictEqual(
      line(FORMER_CAPTAIN),
    )
    expect(latest('gedatsu', 'affiliation', ['episode', 1180])).toStrictEqual(
      line(FALLEN_FROM_THE_ARMY),
    )
    expect(latest('gedatsu', 'status', ['episode', 1180])).toBe('unknown')
  })

  it('find Gedatsu alive at chapter 316, for chapter readers alone', () => {
    expect(latest('gedatsu', 'status', ['chapter', 315])).toBe('unknown')
    expect(latest('gedatsu', 'status', ['chapter', 316])).toBe('alive')
  })

  it.each([
    ['episode', 635],
    ['chapter', 706],
  ] as const)('raise Bellamy’s bounty at %s %i', (unit, gate) => {
    expect(latest('bellamy', 'bounty', [unit, gate - 1])).toBe(55_000_000)
    expect(latest('bellamy', 'bounty', [unit, gate])).toBe(195_000_000)
  })
})
