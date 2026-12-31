import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import type { Affiliation, Entity } from '~/data/types'
import type { FactionBands } from '~/lib/view/factions'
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

import { factionBands } from './factions.server'
import { powerPage } from './power.server'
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
    ['benjen-stark', [1, 66], [6]],
    ['yoren', [3, 13], [14, 93]],
    ['jeor-mormont', [3, 24], [20, 177]],
    ['alliser-thorne', [3, 53], [20]],
    ['grenn', [3, 39], [20]],
    ['pypar', [3, 39], [20]],
    // Stage 8 (#2659): sent back to the Watch, the show's alone.
    ['jon-snow', [3, 50, 52, 53, 73], [20]],
    ['aemon', [3, 47], [22, 261]],
    ['rast', [3, 24], [27, 199]],
    // Stage 8 (#2659): Grand Maester, the show's alone.
    ['samwell-tarly', [4, 73], [27]],
    ['stiv', [6, 6], [38, 38]],
    ['wallen', [6, 6], [38, 38]],
    ['dareon', [7], [20, 252]],
    ['halder', [7], [20]],
    ['jaremy-rykker', [7], [22, 61]],
    ['othell-yarwyck', [37, 53], [49]],
    ['othor', [8, 8], [53, 53]],
    ['jafer-flowers', [8, 8], [53, 53]],
    ['donal-noye', [], [20, 208]],
    ['todder', [30], [20]],
    ['bowen-marsh', [41, 53], [22]],
    ['chett', [], [42, 190]],
    // Stage 2 (#2027).
    ['qhorin-halfhand', [15, 20], [117, 142]],
    ['eddison-tollett', [20, 70], [87]],
    ['thoren-smallwood', [], [80, 162]],
    ['jarman-buckwell', [], [87]],
    ['mallador-locke', [], [87]],
    ['stonesnake', [], [125]],
    ['ebben', [], [127, 142]],
    ['dalbridge', [], [127]],
    // Stage 3 (#2028).
    ['small-paul', [], [144, 162]],
    ['dirk', [], [144, 177]],
    ['ollo-lophand', [], [144, 177]],
    ['clubfoot-karl', [], [144, 177]],
    // Stage 4 (#2029).
    ['janos-slynt', [31, 43], [213, 279]],
    ['karl-tanner', [34, 34], []],
    ['cotter-pyke', [], [222]],
    // Stage 5 (#2030).
    ['denys-mallister', [42], []],
    ['olly', [43, 53], []],
    // Stage 6 (#2031).
    ['leathers', [], [311]],
    // #2508: the books' First Ranger, dead at 303.
    ['jack-bulwer', [], [300, 303]],
  ],
  'house-stark': [
    ['eddard-stark', [1, 9], [2, 66]],
    ['catelyn-stark', [1, 29], [3, 195]],
    ['robb-stark', [1, 29], [2, 195]],
    ['sansa-stark', [1], [5]],
    ['arya-stark', [1], [5]],
    ['bran-stark', [1], [2]],
    ['rickon-stark', [1, 59], [5]],
    // Stage 8 (#2659): leaves for the Watch again, the show's alone.
    ['jon-snow', [1, 3, 53, 73], [2, 20]],
    ['benjen-stark', [1, 66], [6]],
    ['jory-cassel', [1, 5], [2, 36]],
    ['luwin', [1, 20], [7, 143]],
    ['rodrik-cassel', [1, 16], [8, 140]],
    ['mordane', [1, 10], [8, 68]],
    ['mikken', [2], [54, 120]],
    ['old-nan', [3], [15]],
    ['hodor', [4, 55], [25]],
    ['tomard', [7], [23, 50]],
    ['vayon-poole', [8, 8], [17, 52]],
    ['harwin', [], [2, 161]],
    ['hullen', [], [2, 51]],
    ['jeyne-poole', [], [8]],
    ['alyn', [], [13, 178]],
    ['hallis-mollen', [], [15]],
    // Stage 2 (#2027).
    ['osha', [16, 54], [124]],
    ['farlen', [], [124, 130]],
    // Stage 7 (#2573): met dead, the show's alone.
    ['lyanna-stark', [67, 67], []],
  ],
  'house-baratheon': [
    ['robert-baratheon', [1, 7], [5, 50]],
    ['joffrey-baratheon', [1, 32], [5, 204]],
    ['myrcella-baratheon', [1, 50], [6]],
    ['tommen-baratheon', [1, 60], [6]],
    ['renly-baratheon', [3, 15], [16, 107]],
    // Stage 2 (#2027).
    ['stannis-baratheon', [11, 50], [74]],
    ['cressen', [11, 11], [74, 74]],
    ['selyse-baratheon', [25, 50], [74]],
    ['shireen-baratheon', [25, 49], [74]],
    ['cortnay-penrose', [], [116, 118]],
    // Stage 3 (#2028).
    ['edric-storm', [], [180]],
    // Stage 8 (#2659): legitimized, the show's alone.
    ['gendry', [71], []],
  ],
  'house-greyjoy': [
    ['theon-greyjoy', [1, 70], [2]],
    // Stage 2 (#2027).
    ['balon-greyjoy', [12, 52], [85, 189]],
    ['asha-greyjoy', [12], [98]],
    ['dagmer', [15, 30], [111]],
    ['aeron-greyjoy', [55], [85]],
    ['victarion-greyjoy', [], [98]],
    ['wex-pyke', [], [98]],
    ['black-lorren', [], [124, 143]],
    // Stage 5 (#2030).
    ['euron-greyjoy', [55, 72], [244]],
  ],
  'house-lannister': [
    ['cersei-lannister', [1, 72], [5]],
    ['tyrion-lannister', [1], [5]],
    ['jaime-lannister', [1, 72], [5]],
    ['lancel-lannister', [3, 60], [31]],
    ['sandor-clegane', [4, 8], [5, 58]],
    // Stage 8 (#2659): King Bran's service at 73, the show's alone.
    ['bronn', [6, 73], [41, 262]],
    ['tywin-lannister', [7, 40], [57, 221]],
    ['kevan-lannister', [8, 60], [57, 344]],
    // Stage 2 (#2027).
    ['alton-lannister', [11, 17], []],
    // Stage 3 (#2028).
    ['willem-lannister', [23, 25], [164, 164]],
    ['martyn-lannister', [23, 25], []],
    // Stage 5 (#2030).
    ['genna-lannister', [], [259]],
    ['daven-lannister', [], [259]],
    // Stage 8 (#2659), the show's alone.
    ['eddie', [68], []],
  ],
  'house-targaryen': [
    ['daenerys-targaryen', [1, 73], [4]],
    ['viserys-targaryen', [1, 6], [4, 47]],
    ['aemon', [9, 47], [61, 261]],
    // Stage 7 (#2573): met dead, the show's alone.
    ['rhaegar-targaryen', [67, 67], []],
  ],
  'kingsguard': [
    ['jaime-lannister', [1, 56], [5]],
    ['barristan-selmy', [3, 8], [16, 58]],
    ['meryn-trant', [8, 50], [30]],
    ['sandor-clegane', [8, 19], [58, 136]],
    // Stage 8 (#2660): out of King Bran's guard, the show's alone.
    ['boros-blount', [19, 73], [34, 123, 156]],
    ['mandon-moore', [19, 19], [52, 141]],
    ['arys-oakheart', [], [58, 247]],
    // Stage 2 (#2027).
    ['balon-swann', [], [123]],
    ['osmund-kettleblack', [], [123]],
    // Stage 2, corrected in #2029: named to the Kingsguard, books only.
    ['loras-tyrell', [], [139]],
    // Stage 6 (#2031).
    ['robert-strong', [], [337]],
    ['gregor-clegane', [58, 72], []],
    // Stage 8 (#2659), the show's alone.
    ['brienne-of-tarth', [73], []],
    ['podrick-payne', [73], []],
    // Filed with the ranks page's Kingsguard (#2507), books only: on the
    // drawbridge in Sansa II of A Clash of Kings, killed in the riot.
    ['preston-greenfield', [], [92, 115]],
  ],
  'house-tyrell': [
    ['loras-tyrell', [5, 60], [30]],
    // Stage 2 (#2027).
    ['margaery-tyrell', [13, 60], [96]],
    ['garlan-tyrell', [], [139]],
    ['mace-tyrell', [32, 60], [139]],
    // Stage 3 (#2028).
    ['olenna-tyrell', [22, 63], [150]],
    ['megga-tyrell', [], [150]],
    ['alla-tyrell', [], [150]],
    ['elinor-tyrell', [], [150]],
  ],
  'house-arryn': [
    ['lysa-arryn', [5, 37], [35, 224]],
    ['robin-arryn', [5], [35]],
    ['vardis-egen', [6, 6], [35, 41]],
    ['mord', [6], [39]],
  ],
  'house-tully': [
    ['catelyn-stark', [6, 29], [8, 195, 225]],
    ['lysa-arryn', [6, 37], [35, 224]],
    ['brynden-tully', [23, 58], [35]],
    ['edmure-tully', [23], [72]],
    ['hoster-tully', [23, 23], [72, 179]],
  ],
  'house-frey': [
    ['walder-frey', [9, 60], [60]],
    ['stevron-frey', [9], [60, 109]],
    // Stage 2 (#2027).
    ['cleos-frey', [], [81, 165]],
    ['big-walder-frey', [], [90]],
    ['little-walder-frey', [], [90, 323]],
    // Stage 3 (#2028).
    ['roslin-frey', [26], [179]],
    ['lothar-frey', [60, 60], [179]],
    ['walder-rivers', [60, 60], [179]],
    ['ryman-frey', [], [193, 270]],
    ['aegon-frey', [], [195, 195]],
    // Stage 5 (#2030).
    ['walda-frey', [45, 52], [304]],
    ['emmon-frey', [], [259]],
  ],
  'house-bolton': [
    ['roose-bolton', [14, 52], [54]],
    // Stage 2 (#2027).
    ['ramsay-snow', [30, 59], [140]],
    // Stage 3 (#2028).
    ['steelshanks-walton', [], [181]],
    // Stage 4 (#2029).
    ['myranda', [32, 50], []],
    // Stage 5 (#2030).
    ['walda-frey', [45, 52], [304]],
    // Stage 6 (#2031).
    ['wolkan', [51, 59], []],
  ],
  'house-martell': [
    // Stage 3 (#2028).
    ['oberyn-martell', [31, 38], [182, 214]],
    ['ellaria-sand', [32, 53], [182]],
    // Stage 5 (#2030).
    ['doran-martell', [44, 51], [228]],
    ['obara-sand', [44, 53], [228]],
    ['areo-hotah', [46, 51], [228]],
    ['trystane-martell', [46, 51], []],
    ['nymeria-sand', [], [228]],
    ['tyene-sand', [], [228]],
    ['arianne-martell', [], [228]],
    // Stage 6 (#2031).
    ['quentyn-martell', [], [278, 342]],
  ],
  'city-watch': [
    ['janos-slynt', [4, 12], [28, 82]],
    // Stage 2 (#2027).
    ['jacelyn-bywater', [], [82, 148]],
    ['bronn', [12, 20], []],
  ],
  'iron-bank': [],
  'sand-snakes': [
    // Stage 5 (#2030); her death in "Stormborn" (episode 62) ends it, the
    // show's alone (#2550).
    ['obara-sand', [44, 62], [228]],
    ['nymeria-sand', [], [228]],
    // Her show side opens at "The Queen's Justice" (63), where Cersei
    // poisons her and she is filed dead (#2599).
    ['tyene-sand', [63, 63], [228]],
  ],
  'faith-militant': [
    // Stage 5 (#2030).
    ['lancel-lannister', [44, 60], [262]],
  ],
  'golden-company': [
    // Stage 6 (#2031).
    ['harry-strickland', [], [333]],
  ],
}

/**
 * The last episode and the last chapter tagged: the series' ceilings
 * (`src/lib/progress/series.ts`), set by stage 6 (#2031), the last. The
 * affiliation entries dated past episode 60 (#2550) carry the tags of the
 * entry before them, and season 7's factions child (#2573) tags its new
 * records: the bound only lets the member pins, the texts checked and the
 * counts run to the end of the show.
 */
const TAGGED = { chapter: 344, episode: 73 }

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
 * direwolves and the dragons, the liege a bannerman or a ward is sworn to,
 * an ally, a servant "in" a house's service, and a recruit not yet sworn (the
 * inventory's "Stage 1 tags", "Stage 2 tags" and "Stage 3 tags").
 */
const NAMED_ONLY = [
  'theon-greyjoy: House Greyjoy, ward of House Stark',
  'lady-direwolf: House Stark',
  'nymeria: House Stark',
  // Stage 5 (#2030): a supporter, as an ally, is not tagged.
  'varys: Supporter of House Targaryen',
  // Stage 6 (#2031): his books entry at 60 / 344.
  'varys: Supporter of House Targaryen',
  'syrio-forel: In House Stark’s service',
  'ghost-direwolf: House Stark',
  'summer-direwolf: House Stark',
  'gendry: Night’s Watch recruits',
  'grey-wind: House Stark',
  'greatjon-umber: House Umber, sworn to House Stark',
  'maege-mormont: House Mormont, sworn to House Stark',
  'galbart-glover: House Glover, sworn to House Stark',
  // Stage 3 (#2028): an ally, as a bannerman's liege, is not tagged.
  'walder-frey: House Frey, allied with House Lannister',
  'shaggydog: House Stark',
  'roose-bolton: House Bolton, sworn to House Stark',
  'roose-bolton: House Bolton, allied with House Lannister',
  'rickard-karstark: House Karstark, sworn to House Stark',
  'podrick-payne: House Payne, in House Lannister’s service',
  // Stage 2 (#2027): Daenerys's dragons, no more members than the direwolves.
  'drogon: House Targaryen',
  'rhaegal: House Targaryen',
  'viserion: House Targaryen',
  'doran-martell: House Martell, supporter of House Targaryen',
  // Stage 6 (#2031): a claimant's guard is not the realm's Kingsguard, and a
  // claim told as his own account is no membership.
  'duck: Prince Aegon’s Kingsguard',
  'young-griff: House Targaryen, by his own account',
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
      'nights-watch': '6/23/0',
      'house-stark': '6/14/0',
      'house-baratheon': '1/9/0',
      'house-lannister': '2/10/0',
      'house-targaryen': '0/4/0',
      'kingsguard': '2/7/0',
      'house-arryn': '2/2/0',
      'house-greyjoy': '2/4/0',
      'house-tyrell': '0/4/0',
      'house-tully': '1/4/0',
      'house-frey': '2/4/0',
      'house-bolton': '0/5/0',
      'city-watch': '0/2/0',
      'house-martell': '0/6/0',
      'iron-bank': '0/0/0',
      'golden-company': '0/0/0',
      'sand-snakes': '0/2/0',
      'faith-militant': '0/1/0',
    })
    expect(
      countsAt(archive, readerAt('chapter', TAGGED.chapter)),
    ).toStrictEqual({
      'nights-watch': '17/24/0',
      'house-stark': '10/15/0',
      'house-baratheon': '6/5/0',
      'house-lannister': '6/5/0',
      'house-targaryen': '1/2/0',
      'kingsguard': '7/5/0',
      'house-arryn': '2/2/0',
      'house-greyjoy': '7/2/0',
      'house-tyrell': '8/0/0',
      'house-tully': '3/2/0',
      'house-frey': '7/5/0',
      'house-bolton': '4/0/0',
      'city-watch': '0/2/0',
      'house-martell': '7/2/0',
      'iron-bank': '0/0/0',
      'golden-company': '1/0/0',
      'sand-snakes': '3/0/0',
      'faith-militant': '1/0/0',
    })
  })
})

/** The bands a faction's page sends at a count, `undefined` under fog. */
const bandsAt = (
  id: string,
  unit: string,
  count: number,
): FactionBands | undefined => factionBands(id, readerAt(unit, count))

/**
 * The factions whose page links the ranks page where that page does not list
 * them, or does not link it where it does, at one reader.
 */
function linkFaults(r: Reader): string[] {
  const listed = new Set(powerPage(r).bodies.map(({ id }) => id))

  const wrong = GATES.filter(([id]) => {
    const bands = factionBands(id, r)

    return (bands?.ranks === true) !== (bands !== undefined && listed.has(id))
  })

  return wrong.map(([id]) => `${id} links the ranks page wrongly`)
}

describe('the faction pages of Game of Thrones (#2032)', () => {
  // A page opens at its gate in each medium, and is under fog one before.
  it.each(
    GATES.flatMap(([id, episode, chapter]) => [
      { id, unit: 'episode', gate: episode ?? 0 },
      { id, unit: 'chapter', gate: chapter },
    ]),
  )('open $id at $unit $gate', ({ gate, id, unit }) => {
    expect(bandsAt(id, unit, gate - 1)).toBeUndefined()
    expect(bandsAt(id, unit, gate)).toBeDefined()
  })

  // A page links the ranks page exactly where that page lists the faction's
  // body (#2505), at every count: none until #2506 to #2509 file a body.
  it.each(FACTION_UNITS)(
    'link the ranks page only where it lists them (%s)',
    (unit) => {
      const last = unit === 'episode' ? TAGGED.episode : TAGGED.chapter
      for (let count = 1; count <= last; count += 1) {
        const faults = linkFaults(readerAt(unit, count))

        expect(faults, String(count)).toStrictEqual([])
      }
    },
  )

  // The Iron Bank lists nobody, so its page says so; the Golden Company
  // lists nobody to a reader of the show.
  it.each([
    { id: 'iron-bank', unit: 'episode', count: TAGGED.episode },
    { id: 'iron-bank', unit: 'chapter', count: TAGGED.chapter },
    { id: 'golden-company', unit: 'episode', count: TAGGED.episode },
  ])('list nobody on $id at $unit $count', ({ count, id, unit }) => {
    expect(bandsAt(id, unit, count)).toStrictEqual({
      covered: [],
      current: [],
      former: [],
    })
  })
})
