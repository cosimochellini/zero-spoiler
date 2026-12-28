import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import type { Affiliation, Entity } from '~/data/types'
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
 * Game of Thrones' factions (#2024) and their members' tags (#2026 on),
 * against pins taken from the inventory,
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
 * Every member of every faction, through the last stage tagged (`TAGGED`), as
 * the inventory lists them. Stage 1 (#2026) tags the characters of
 * `records/season-1.ts`; each later stage (#2027 to #2031) adds its rows and
 * raises `TAGGED`. A member whose record opens past `TAGGED` in one medium has
 * no count there yet.
 */
const MEMBERS: Record<string, FactionMember[]> = {
  'nights-watch': [
    ['will', [1, 1], [1, 1]],
    ['gared', [1, 1], [1, 2]],
    ['waymar-royce', [1, 1], [1, 1]],
    ['benjen-stark', [1], [6]],
    ['yoren', [3], [14]],
    ['jeor-mormont', [3], [20]],
    ['alliser-thorne', [3], [20]],
    ['grenn', [3], [20]],
    ['pypar', [3], [20]],
    ['jon-snow', [3], [20]],
    ['aemon', [3], [22]],
    ['rast', [3], [27]],
    ['samwell-tarly', [4], [27]],
    ['stiv', [6, 6], [38, 38]],
    ['wallen', [6, 6], [38, 38]],
    ['dareon', [7], [20]],
    ['halder', [7], [20]],
    ['jaremy-rykker', [7], [22, 61]],
    ['othell-yarwyck', [7], [49]],
    ['othor', [8, 8], [53, 53]],
    ['jafer-flowers', [8, 8], [53, 53]],
    ['donal-noye', [], [20]],
    ['todder', [], [20]],
    ['bowen-marsh', [], [22]],
    ['chett', [], [42]],
  ],
  'house-stark': [
    ['eddard-stark', [1, 9], [2, 66]],
    ['catelyn-stark', [1], [3]],
    ['robb-stark', [1], [2]],
    ['sansa-stark', [1], [5]],
    ['arya-stark', [1], [5]],
    ['bran-stark', [1], [2]],
    ['rickon-stark', [1], [5]],
    ['jon-snow', [1, 3], [2, 20]],
    ['benjen-stark', [1], [6]],
    ['jory-cassel', [1, 5], [2, 36]],
    ['luwin', [1], [7]],
    ['rodrik-cassel', [1], [8]],
    ['mordane', [1, 10], [8, 68]],
    ['mikken', [2], [54]],
    ['old-nan', [3], [15]],
    ['hodor', [4], [25]],
    ['tomard', [7], [23, 50]],
    ['vayon-poole', [8, 8], [17, 52]],
    ['harwin', [], [2]],
    ['hullen', [], [2, 51]],
    ['jeyne-poole', [], [8]],
    ['alyn', [], [13]],
    ['hallis-mollen', [], [15]],
  ],
  'house-baratheon': [
    ['robert-baratheon', [1, 7], [5, 50]],
    ['joffrey-baratheon', [1], [5]],
    ['myrcella-baratheon', [1], [6]],
    ['tommen-baratheon', [1], [6]],
    ['renly-baratheon', [3], [16]],
  ],
  'house-greyjoy': [['theon-greyjoy', [1], [2]]],
  'house-lannister': [
    ['cersei-lannister', [1], [5]],
    ['tyrion-lannister', [1], [5]],
    ['jaime-lannister', [1], [5]],
    ['lancel-lannister', [3], [31]],
    ['sandor-clegane', [4, 8], [5, 58]],
    ['bronn', [6], [41]],
    ['tywin-lannister', [7], [57]],
    ['kevan-lannister', [8], [57]],
  ],
  'house-targaryen': [
    ['daenerys-targaryen', [1], [4]],
    ['viserys-targaryen', [1, 6], [4, 47]],
    ['aemon', [9], [61]],
  ],
  'kingsguard': [
    ['jaime-lannister', [1], [5]],
    ['barristan-selmy', [3, 8], [16, 58]],
    ['meryn-trant', [8], [30]],
    ['sandor-clegane', [8], [58]],
    ['boros-blount', [], [34]],
    ['mandon-moore', [], [52]],
    ['arys-oakheart', [], [58]],
  ],
  'house-tyrell': [['loras-tyrell', [5], [30]]],
  'house-arryn': [
    ['lysa-arryn', [5], [35]],
    ['robin-arryn', [5], [35]],
    ['vardis-egen', [6, 6], [35, 41]],
    ['mord', [6], [39]],
  ],
  'house-tully': [
    ['catelyn-stark', [6], [8]],
    ['lysa-arryn', [6], [35]],
    ['brynden-tully', [], [35]],
    ['edmure-tully', [], [72]],
    ['hoster-tully', [], [72]],
  ],
  'house-frey': [
    ['walder-frey', [9], [60]],
    ['stevron-frey', [9], [60]],
  ],
  'house-bolton': [['roose-bolton', [], [54]]],
  'house-martell': [],
  'city-watch': [['janos-slynt', [4], [28]]],
  'iron-bank': [],
  'sand-snakes': [],
  'faith-militant': [],
  'golden-company': [],
}

/**
 * The last episode and the last chapter of the last stage tagged: stage 1,
 * season 1 and _A Game of Thrones_. The member pins, the texts checked and
 * the counts run to them. The stages land in stage order, each raising the
 * bound to its own last episode and chapter; a stage built on a parallel
 * branch merges its predecessor before it raises it. Stage 6 (#2031) sets
 * `{ episode: 73, chapter: 344 }`, the series' ceilings
 * (`src/lib/progress/series.ts`).
 */
const TAGGED = { chapter: 73, episode: 10 }

/** Whether an affiliation entry is told by `TAGGED`, in a medium that tells it. */
function isTagged({
  chapter = Infinity,
  episode,
  source,
}: Affiliation): boolean {
  return (
    (source !== 'chapter' && episode <= TAGGED.episode)
    || (source !== 'episode' && chapter <= TAGGED.chapter)
  )
}

/** Each faction and its full name, as a text names it ("House Stark"). */
const NAMES = GATES.map(([id]) => ({
  id,
  name: archive.getEntity(id)?.name.en ?? id,
}))

/**
 * The texts told by `TAGGED` that name a faction and tag it not: the
 * direwolves, the liege a bannerman or a ward is sworn to, a servant "in" a
 * house's service, and a recruit not yet sworn (the inventory's "Stage 1
 * tags").
 */
const NAMED_ONLY = [
  'theon-greyjoy: House Greyjoy, ward of House Stark',
  'lady-direwolf: House Stark',
  'nymeria: House Stark',
  'syrio-forel: In House Stark’s service',
  'ghost-direwolf: House Stark',
  'summer-direwolf: House Stark',
  'gendry: Night’s Watch recruits',
  'grey-wind: House Stark',
  'greatjon-umber: House Umber, sworn to House Stark',
  'maege-mormont: House Mormont, sworn to House Stark',
  'galbart-glover: House Glover, sworn to House Stark',
  'shaggydog: House Stark',
  'roose-bolton: House Bolton, sworn to House Stark',
  'rickard-karstark: House Karstark, sworn to House Stark',
  'podrick-payne: House Payne, in House Lannister’s service',
]

/** The factions a text names, and the ones its entry tags, each sorted. */
function namedAndTagged({
  factions = [],
  formerFactions = [],
  value,
}: Affiliation): [named: string[], tagged: string[]] {
  const named = NAMES.filter(({ name }) => value.en.includes(name))

  return [
    named.map(({ id }) => id).toSorted(byString()),
    [...factions, ...formerFactions].toSorted(byString()),
  ]
}

/**
 * A character's texts, at every entry, that carry a tag they do not name, as
 * `id: text`.
 */
function taggedUnnamed(character: Entity): string[] {
  const texts = archive.dossierOf(character)?.affiliation ?? []

  return texts
    .filter((text) => {
      const [named, tagged] = namedAndTagged(text)
      return tagged.some((id) => !named.includes(id))
    })
    .map(({ value }) => `${character.id}: ${value.en}`)
}

/**
 * A character's texts told by `TAGGED` that name a faction they do not tag,
 * as `id: text`.
 */
function namedUntagged(character: Entity): string[] {
  const texts = archive.dossierOf(character)?.affiliation ?? []

  return texts
    .filter((text) => {
      const [named, tagged] = namedAndTagged(text)
      return isTagged(text) && named.some((id) => !tagged.includes(id))
    })
    .map(({ value }) => `${character.id}: ${value.en}`)
}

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
        : changesIn(archive, entity, [unit, TAGGED[unit]]),
      ).toStrictEqual(pinnedIn(members, unit))
    },
  )

  it('are all listed with their members', () => {
    expect(Object.keys(MEMBERS).toSorted(byString())).toStrictEqual(
      GATES.map(([id]) => id).toSorted(byString()),
    )
  })

  // A tag says no more than its text, at every entry, past `TAGGED` too.
  it('tag no faction a text does not name', () => {
    expect(
      archive.characters.flatMap((character) => taggedUnnamed(character)),
    ).toStrictEqual([])
  })

  // A tag lost shows up here: the tables above count only who is tagged.
  it('are tagged on every text told by `TAGGED` that names them', () => {
    expect(
      archive.characters.flatMap((character) => namedUntagged(character)),
    ).toStrictEqual(NAMED_ONLY)
  })

  // Current / former / covered: the covered are members whose records open
  // later, tagged from their first entry.
  it('count their members at the end of the last stage tagged', () => {
    expect(
      countsAt(archive, readerAt('episode', TAGGED.episode)),
    ).toStrictEqual({
      'nights-watch': '14/7/2',
      'house-stark': '13/5/0',
      'house-baratheon': '4/1/0',
      'house-lannister': '7/1/2',
      'house-targaryen': '2/1/0',
      'kingsguard': '3/1/2',
      'house-arryn': '3/1/0',
      'house-greyjoy': '1/0/0',
      'house-tyrell': '1/0/1',
      'house-tully': '2/0/3',
      'house-frey': '2/0/3',
      'city-watch': '1/0/0',
      'house-martell': '0/0/2',
    })
    expect(
      countsAt(archive, readerAt('chapter', TAGGED.chapter)),
    ).toStrictEqual({
      'nights-watch': '17/8/4',
      'house-stark': '16/7/0',
      'house-baratheon': '4/1/1',
      'house-lannister': '7/1/1',
      'house-targaryen': '2/1/0',
      'kingsguard': '6/1/0',
      'house-arryn': '3/1/0',
      'house-greyjoy': '1/0/0',
      'house-tyrell': '1/0/4',
      'house-tully': '5/0/0',
      'house-frey': '2/0/5',
      'house-bolton': '1/0/1',
      'city-watch': '1/0/0',
      'house-martell': '0/0/2',
      'iron-bank': '0/0/0',
    })
  })
})
