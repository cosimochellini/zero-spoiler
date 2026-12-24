import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import { bookmarkAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { factionIndex, factionMembers } from './factions.server'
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

/**
 * A member and the counts where they change side in each medium: they join,
 * leave, and may join and leave again. None in a medium that never has them.
 * The same count twice is someone first met as they leave.
 */
type Member = [id: string, episodes: number[], chapters: number[]]

/**
 * Every member of every faction, as the inventory lists them: its rows were
 * checked against the wiki, person by person, before they were pinned here.
 */
const MEMBERS: Record<string, Member[]> = {
  'phantom-troupe': [
    ['hisoka', [32, 72], [55, 119]],
    ['machi', [41], [71]],
    ['shizuku', [42], [72]],
    ['uvogin', [43, 47], [74, 84]],
    ['feitan', [43], [74]],
    ['franklin', [44], [76]],
    ['nobunaga', [45], [77]],
    ['phinks', [45], [78]],
    ['shalnark', [46], [79, 357]],
    ['pakunoda', [49, 58], [90, 119]],
    ['kortopi', [53], [100, 357]],
    ['chrollo', [54], [71]],
    ['bonolenov', [55], [108]],
    ['kalluto', [72], [170]],
    ['illumi', [], [377]],
  ],
  'hunter-association': [
    ['satotz', [6], [12]],
    ['menchi', [6], [12]],
    ['buhara', [6], [12]],
    ['netero', [6, 126], [12, 298]],
    ['lippo', [8], [17]],
    ['togari', [10, 10], []],
    ['khara', [14], [23]],
    ['gon-freecss', [21], [37]],
    ['leorio-paradinight', [21], [37]],
    ['kurapika', [21], [37]],
    ['hisoka', [21], [37]],
    ['hanzo', [21], [37]],
    ['pokkle', [21], [37, 198]],
    ['illumi', [21], [37]],
    ['ging-freecss', [37], [66]],
    ['biscuit-krueger', [63], [138]],
    ['killua', [66], [148]],
    ['morel-mackernasey', [86], [199]],
    ['knov', [86], [200]],
    ['beans', [137], [319]],
    ['botobai-gigante', [137], [319]],
    ['cheadle-yorkshire', [137], [319]],
    ['cluck', [137], [320]],
    ['ginta', [137], [320]],
    ['kanzai', [137], [320]],
    ['pyon', [137], [320]],
    ['gel', [137], [321]],
    ['pariston-hill', [137], [321]],
    ['saiyu', [137], [321]],
    ['mizaistom-nana', [137], [326]],
    ['saccho-kobayakawa', [137], [326]],
    ['bushidora-ambitious', [141, 143], [326, 329]],
    ['cutie-beauty', [141], [326]],
    ['ickshonpe-katocha', [141], [326]],
    ['linne-horsdoeuvre', [141], [326]],
    ['loupe-highland', [141], [326]],
    ['sanbica-norton', [141], [326]],
    ['teradein-neutral', [141, 143], [326, 330]],
    ['jeitsari', [], [121]],
    ['tokarine', [], [359]],
    ['sayird', [], [360]],
    ['bill', [], [360]],
    ['kurton', [], [361, 361]],
    ['belerainte', [], [370]],
    ['giuliano', [], [372]],
    ['theta', [], [374]],
    ['keeney', [], [381, 383]],
    ['ridge', [], [383]],
    ['salkov', [], [386]],
    ['scairt', [], [389]],
  ],
  'zoldyck-family': [
    ['killua', [22], [39]],
    ['illumi', [22], [39]],
    ['milluki', [23], [42]],
    ['canary', [24], [42]],
    ['zeno', [24], [42]],
    ['kalluto', [24], [42]],
    ['silva', [24], [95]],
    ['gotoh', [25, 142], [43, 327]],
    ['alluka-zoldyck', [138], [321]],
    ['mitsuba', [138, 138], [322, 322]],
    ['kasuga', [138, 138], [322, 322]],
    ['yasuha', [139], [323]],
    ['tsubone', [140], [324]],
    ['amane', [140], [324]],
    ['hishita', [143], [329]],
    ['zigg-zoldyck', [], [344]],
  ],
  'nostrade-family': [
    ['kurapika', [41], [71]],
    ['melody', [41], [71]],
    ['basho', [41], [71]],
    ['baise', [41, 43], [71, 73]],
    ['squala', [41, 56], [71, 112]],
    ['shachmono-tocino', [41, 43], [71, 73]],
    ['dalzollene', [41, 45], [71, 78]],
    ['neon-nostrade', [41], [71]],
    ['ivlenkov', [42, 43], [72, 73]],
    ['linssen', [42], [72]],
    ['light-nostrade', [46], [79]],
    ['eliza', [56], [112]],
  ],
  'shadow-beasts': [
    ['worm', [43, 45], [75, 89]],
    ['rabid-dog', [43, 44], [75, 76]],
    ['porcupine', [44, 45], [76, 76]],
    ['leech', [44, 44], [76, 76]],
    ['owl', [45], [77]],
  ],
  'chimera-ants': [
    ['chimera-ant-queen', [77, 92], [187, 215]],
    ['cheetu', [79, 92, 100, 117], [192, 216, 235, 278]],
    ['rammot', [79, 94], [192, 219]],
    ['yunju', [79, 82], [193, 193]],
    ['zazan', [84, 97], [189, 229]],
    ['neferpitou', [84, 131], [198, 307]],
    ['shaiapouf', [86, 135], [202, 314]],
    ['menthuthuyoupi', [86, 133], [202, 310]],
    ['colt', [92], [214]],
    ['meruem', [92, 135], [215, 318]],
    ['pell', [96, 96], []],
    ['meleoron', [98, 102], [241, 242]],
    ['flutter', [100, 110], [235, 262]],
    ['welfin', [104, 136], [246, 315]],
    ['bloster', [104, 136], [246, 315]],
    ['hagya', [106, 107], [192, 254]],
    ['peggy', [], [189, 213]],
    ['pike', [], [190, 228]],
    ['baro', [], [195, 195]],
    ['baital', [], [205]],
    ['bihorn', [], [227]],
    ['remora', [], [238]],
    ['ikalgo', [], [238, 241]],
  ],
  'zodiacs': [
    ['ging-freecss', [137], [319, 340]],
    ['botobai-gigante', [137], [319]],
    ['cheadle-yorkshire', [137], [319]],
    ['cluck', [137], [320]],
    ['ginta', [137], [320]],
    ['kanzai', [137], [320]],
    ['pyon', [137], [320]],
    ['gel', [137], [321]],
    ['pariston-hill', [137], [321, 340]],
    ['saiyu', [137], [321]],
    ['mizaistom-nana', [137], [326]],
    ['saccho-kobayakawa', [137], [326]],
    ['leorio-paradinight', [], [343]],
    ['kurapika', [], [343]],
  ],
  'xi-yu-family': [
    ['hinrigh', [], [378]],
    ['onior', [], [378]],
    ['zakuro-custard', [], [390]],
    ['lynch-fullbokko', [], [390, 405]],
    ['misha-hao', [], [392, 392]],
    ['connelly', [], [393]],
    ['tassi', [], [394, 394]],
  ],
  'heil-ly-family': [
    ['luini', [], [378, 393]],
    ['morena', [], [378]],
    ['cashew', [], [379]],
    ['tevelares', [], [391]],
    ['quorolle', [], [391]],
    ['padaille', [], [391, 391]],
    ['daemon', [], [393]],
    ['gelato', [], [393]],
    ['perigord', [], [393]],
    ['bille', [], [393]],
    ['voconte', [], [393]],
    ['matvere', [], [393]],
    ['terebellum', [], [394]],
    ['chiffon-toto', [], [394]],
    ['montblanc-toto', [], [394]],
    ['sodom', [], [394]],
    ['yokotani', [], [394]],
    ['borksen', [], [410]],
  ],
  'cha-r-family': [
    ['sun-bin', [], [377]],
    ['brocco-li', [], [378]],
    ['ken-i-wang', [], [379]],
    ['ittoku', [], [379]],
    ['tsudonke', [], [380]],
    ['tajao', [], [384]],
  ],
  // No Don is named, so none is a member.
  'ten-dons': [],
}

/** Who is on a faction's page, and whether as a current member. */
function sidesAt(faction: Entity, r: Reader): [id: string, isIn: boolean][] {
  if (!r.sees(faction)) {
    return []
  }
  const { current, former } = factionMembers(faction, r)

  return [
    ...current.map(({ id }): [string, boolean] => [id, true]),
    ...former.map(({ id }): [string, boolean] => [id, false]),
  ]
}

/** The counts where each member changes side, read count by count. */
function changesIn(
  faction: Entity,
  unit: (typeof UNITS)[number],
): Record<string, number[]> {
  const changes: Record<string, number[]> = {}
  for (let count = 1; count <= LAST[unit]; count += 1) {
    const sides = sidesAt(faction, readerAt(unit, count))
    for (const [id, isIn] of sides) {
      const told = (changes[id] ??= [])
      const wasIn = told.length % 2 === 1
      if (!isIn && told.length === 0) {
        told.push(count, count)
      } else if (isIn !== wasIn) {
        told.push(count)
      }
    }
  }
  return changes
}

/** The last episode and the last chapter the pins cover. */
const LAST = { chapter: 420, episode: 148 }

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

  it.each(
    Object.entries(MEMBERS).flatMap(([faction, members]) =>
      UNITS.map((unit) => ({ faction, members, unit })),
    ),
  )(
    'gain and lose the members of $faction where the $unit tells it, and no other',
    ({ faction, members, unit }) => {
      const pinned = members
        .map(([id, episodes, chapters]): [string, number[]] => [
          id,
          unit === 'episode' ? episodes : chapters,
        ])
        .filter(([, counts]) => counts.length > 0)

      const entity = archive.getEntity(faction)

      expect(entity === undefined ? {} : changesIn(entity, unit)).toStrictEqual(
        Object.fromEntries(pinned),
      )
    },
  )

  it('are all listed with their members', () => {
    expect(Object.keys(MEMBERS).toSorted(byString())).toStrictEqual(
      GATES.map(([id]) => id).toSorted(byString()),
    )
  })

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
})
