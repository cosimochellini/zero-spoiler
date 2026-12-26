import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import {
  factionArt,
  factionRedrawn,
} from '~/data/series/one-piece/art/factions'
import { ALABASTA_FACTIONS } from '~/test/alabastaFactions'
import { DRESSROSA_FACTIONS } from '~/test/dressrosaFactions'
import { EAST_BLUE_FACTIONS } from '~/test/eastBlueFactions'
import { EGGHEAD_FACTIONS } from '~/test/eggheadFactions'
import { ELBAF_FACTIONS } from '~/test/elbafFactions'
import {
  changesIn,
  countsAt,
  coveredOn,
  FACTION_UNITS,
  type FactionGate,
  type FactionMember,
  gatesIn,
  joinedMembers,
  openAt,
  pinnedCounts,
  pinnedIn,
  readerOf,
  type SagaFactionPins,
} from '~/test/factionMembers'
import { FISH_MAN_ISLAND_FACTIONS } from '~/test/fishManIslandFactions'
import { bookmarkAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { SKYPIEA_FACTIONS } from '~/test/skypieaFactions'
import { SUMMIT_WAR_FACTIONS } from '~/test/summitWarFactions'
import { THRILLER_BARK_FACTIONS } from '~/test/thrillerBarkFactions'
import { WANO_FACTIONS } from '~/test/wanoFactions'
import { WATER_SEVEN_FACTIONS } from '~/test/waterSevenFactions'
import { WHOLE_CAKE_FACTIONS } from '~/test/wholeCakeFactions'

import { factionBands, factionIndex } from './factions.server'
import { characterPage, drawingsFor } from './pages.server'

/**
 * One Piece's factions and who is in each (#2006), against pins taken from
 * the inventory, `docs/content-provenance/one-piece-factions.md`.
 */

const { archive } = loadedSeries('one-piece')

/** The last episode and the last chapter the pins cover. */
const LAST = { chapter: 1172, episode: 1180 }

/** Each faction, and the episode and the chapter that name it. */
const FIRST_GATES: FactionGate[] = [
  ['red-hair-pirates', 4, 1],
  ['marines', 1, 2],
  ['straw-hat-pirates', 3, 6],
  ['buggy-pirates', 5, 9],
  ['warlords', 31, 69],
  ['world-government', 52, 98],
  ['baroque-works', 64, 107],
  ['alabasta-kingdom', 65, 110],
  ['whitebeard-pirates', 94, 157],
  ['blackbeard-pirates', 151, 234],
  ['galley-la', 230, 324],
  ['cp9', 244, 345],
  ['five-elders', 277, 395],
  ['emperors', 314, 432],
  ['revolutionary-army', 314, 432],
  ['thriller-bark-pirates', 349, 455],
  ['supernovae', 392, 498],
  ['kuja-pirates', 410, 516],
  ['big-mom-pirates', 571, 653],
  ['punk-hazard-laboratory', 584, 659],
  ['donquixote-pirates', 618, 692],
  ['cp0', 635, 705],
  ['tontatta', 641, 711],
  ['beasts-pirates', 739, 795],
  ['straw-hat-grand-fleet', 745, 800],
  ['kozuki-family', 767, 816],
  ['ninja-pirate-mink-samurai-alliance', 772, 820],
  ['nine-red-scabbards', 927, 932],
  ['kurozumi-family', 931, 935],
  ['cross-guild', 1083, 1056],
  ['knights-of-god', 1117, 1083],
]

/** What each saga's characters add, in a table of its own (#2009 to #2019, #2420). */
const SAGAS: SagaFactionPins[] = [
  EAST_BLUE_FACTIONS,
  ALABASTA_FACTIONS,
  SKYPIEA_FACTIONS,
  WATER_SEVEN_FACTIONS,
  THRILLER_BARK_FACTIONS,
  SUMMIT_WAR_FACTIONS,
  FISH_MAN_ISLAND_FACTIONS,
  DRESSROSA_FACTIONS,
  WANO_FACTIONS,
  EGGHEAD_FACTIONS,
  ELBAF_FACTIONS,
  WHOLE_CAKE_FACTIONS,
]

const GATES = [...FIRST_GATES, ...SAGAS.flatMap(({ gates }) => gates)]

/**
 * The members the first inventory lists (#2006). Who joins and leaves is read
 * off the affiliation tags and the seats already filed.
 */
const MEMBERS: Record<string, FactionMember[]> = {
  'red-hair-pirates': [
    ['shanks', [4], [1]],
    ['benn-beckman', [4], [1]],
    ['yasopp', [9], [25]],
  ],
  'marines': [
    ['smoker', [49], [97]],
    ['hina', [128], [217]],
    ['sengoku', [151], [234]],
    ['kuzan', [227, 570], [321, 650]],
    ['monkey-d-garp', [313], [431]],
    ['borsalino', [401], [510]],
    ['momonga', [410], [523]],
    ['lacroix', [464], [555]],
    ['tsuru', [461], [556]],
    ['sakazuki', [463], [556]],
    ['vergo', [599, 624], [673, 698]],
    ['issho', [634], [706]],
    ['maynard', [634], [708]],
    ['bastille', [647], [717]],
    ['donquixote-rosinante', [704, 704], [768, 768]],
    ['ryokugyu', [882], [905]],
    ['x-drake', [392, 392, 957], [498, 498, 956]],
    ['doll', [1090], [1061]],
    ['kujaku', [1113], [1080]],
    ['bluegrass', [1128], [1094]],
  ],
  'straw-hat-pirates': [
    ['monkey-d-luffy', [3], [6]],
    ['roronoa-zoro', [3], [6]],
    ['usopp', [17, 235, 323], [41, 331, 438]],
    ['sanji', [30], [68]],
    ['nami', [44], [95]],
    ['tony-tony-chopper', [90], [152]],
    ['nico-robin', [130, 240, 278], [218, 340, 398]],
    ['franky', [322], [437]],
    ['brook', [381], [489]],
    ['jinbe', [980], [976]],
  ],
  'buggy-pirates': [
    ['buggy', [5], [9]],
    ['alvida', [47], [98]],
    ['mr-3', [512, 1086], [593, 1058]],
  ],
  'warlords': [
    ['dracule-mihawk', [31, 957], [69, 956]],
    ['crocodile', [92, 127], [155, 211]],
    ['bartholomew-kuma', [151, 957], [233, 956]],
    ['donquixote-doflamingo', [151, 746], [233, 801]],
    ['gecko-moria', [349, 490], [455, 581]],
    ['marshall-d-teach', [369, 485], [474, 576]],
    ['boa-hancock', [410, 957], [516, 956]],
    ['jinbe', [430, 466], [528, 557]],
    ['trafalgar-law', [584, 643], [659, 713]],
    ['buggy', [629, 957], [700, 956]],
    ['edward-weevil', [751, 957], [802, 956]],
  ],
  'world-government': [
    ['magellan', [425], [530]],
    ['kong', [511], [594]],
    ['im', [889], [908]],
    ['s-shark', [1095], [1065]],
    ['vegapunk', [1096, 1100], [1066, 1069]],
    ['s-bear', [1098], [1068]],
    ['s-snake', [1099], [1069]],
    ['s-hawk', [1099], [1069]],
  ],
  'baroque-works': [
    ['mr-5', [66, 127], [114, 211]],
    ['miss-valentine', [66, 127], [114, 211]],
    ['mr-3', [70, 127], [120, 211]],
    ['bon-clay', [78, 127], [133, 211]],
    ['crocodile', [92, 127], [155, 211]],
    ['mr-1', [103, 127], [170, 211]],
    ['miss-doublefinger', [103, 127], [170, 211]],
    ['miss-merry-christmas', [103, 127], [170, 211]],
    ['lassoo', [113, 127], [184, 211]],
  ],
  'alabasta-kingdom': [
    ['pell', [100], [167]],
    ['chaka', [100], [167]],
  ],
  'whitebeard-pirates': [
    ['portgas-d-ace', [95, 483], [159, 574]],
    ['edward-newgate', [151, 485], [234, 576]],
    ['marco', [316, 890], [434, 909]],
    ['jozu', [463], [556]],
    ['atmos', [465], [556]],
    ['vista', [462], [561]],
    ['blenheim', [482], [573]],
  ],
  'blackbeard-pirates': [
    ['marshall-d-teach', [151], [234]],
    ['jesus-burgess', [151], [234]],
    ['van-augur', [151], [234]],
    ['doc-q', [151], [234]],
    ['laffitte', [151], [234]],
    ['shiryu', [452], [549]],
    ['catarina-devon', [484], [576]],
    ['vasco-shot', [484], [576]],
    ['san-juan-wolf', [484], [576]],
    ['avalo-pizarro', [484], [576]],
    ['kuzan', [736], [793]],
  ],
  'galley-la': [
    ['rob-lucci', [230, 244], [326, 345]],
    ['kaku', [231, 244], [326, 345]],
    ['kalifa', [231, 244], [327, 345]],
    ['iceburg', [231], [327]],
    ['paulie', [232], [326]],
    ['peepley-lulu', [233], [328]],
    ['tilestone', [238], [337]],
  ],
  'cp9': [
    ['rob-lucci', [244, 746], [345, 801]],
    ['kaku', [244, 886], [345, 907]],
    ['kalifa', [244, 1117], [345, 1083]],
    ['blueno', [244, 1117], [345, 1083]],
    ['spandam', [250, 746], [360, 801]],
    ['nero', [259, 262], [370, 373]],
    ['jabra', [264, 1117], [385, 1083]],
    ['kumadori', [264, 1117], [385, 1083]],
    ['fukurou', [264, 1117], [385, 1083]],
    ['funkfreed', [285], [400]],
  ],
  'five-elders': [
    ['jaygarcia-saturn', [1105, 1155], [1073, 1125]],
    ['marcus-mars', [1120], [1086]],
    ['topman-warcury', [1120], [1086]],
    ['ethanbaron-v-nusjuro', [1120], [1086]],
    ['shepherd-ju-peter', [1120], [1086]],
    ['figarland-garling', [1155], [1125]],
  ],
  'emperors': [
    ['shanks', [314], [432]],
    ['edward-newgate', [314, 485], [432, 576]],
    ['marshall-d-teach', [570], [650]],
    ['kaido', [739, 1080], [795, 1053]],
    ['charlotte-linlin', [786, 1080], [831, 1053]],
    ['monkey-d-luffy', [1080], [1053]],
    ['buggy', [1080], [1053]],
  ],
  'revolutionary-army': [
    ['monkey-d-dragon', [314], [432]],
    ['emporio-ivankov', [441], [539]],
    ['inazuma', [441], [541]],
    ['bartholomew-kuma', [507, 888], [591, 908]],
    ['sabo', [663], [731]],
    ['koala', [663], [731]],
    ['belo-betty', [880], [905]],
    ['morley', [880], [905]],
    ['karasu', [880], [905]],
    ['lindbergh', [880], [905]],
    ['ahiru', [1116], [1082]],
    ['ushiano', [1116], [1082]],
    ['jiron', [1116], [1082]],
    ['gambo', [1116], [1082]],
  ],
  'thriller-bark-pirates': [
    ['perona', [349], [455]],
    ['absalom', [349, 917], [455, 925]],
    ['gecko-moria', [349], [455]],
  ],
  'supernovae': [
    ['monkey-d-luffy', [392], [498]],
    ['roronoa-zoro', [392], [498]],
    ['trafalgar-law', [392], [498]],
    ['eustass-kid', [392], [498]],
    ['killer', [392], [498]],
    ['scratchmen-apoo', [392], [498]],
    ['basil-hawkins', [392], [498]],
    ['x-drake', [392], [498]],
    ['urouge', [392], [498]],
    ['capone-bege', [392], [498]],
    ['jewelry-bonney', [392], [498]],
  ],
  'kuja-pirates': [
    ['boa-hancock', [410], [516]],
    ['boa-sandersonia', [412], [521]],
    ['boa-marigold', [412], [521]],
  ],
  'big-mom-pirates': [
    ['pekoms', [571], [653]],
    ['baron-tamago', [571], [653]],
    ['capone-bege', [756, 843], [807, 872]],
    ['charlotte-pudding', [786], [831]],
    ['charlotte-linlin', [786], [831]],
    ['charlotte-brulee', [792], [834]],
    ['charlotte-perospero', [795], [834]],
    ['charlotte-cracker', [796], [835]],
    ['charlotte-opera', [806], [843]],
    ['charlotte-smoothie', [812], [854]],
    ['charlotte-mont-dor', [811], [855]],
    ['charlotte-katakuri', [825], [860]],
    ['charlotte-compote', [831], [861]],
    ['charlotte-daifuku', [826], [864]],
    ['charlotte-oven', [827], [864]],
    ['streusen', [830], [867]],
    ['amande', [809], [845]],
  ],
  'punk-hazard-laboratory': [
    ['caesar-clown', [588, 623], [663, 697]],
    ['monet', [587, 599], [664, 673]],
  ],
  'donquixote-pirates': [
    ['baby-5', [618, 710], [692, 771]],
    ['buffalo', [618, 736], [692, 793]],
    ['trebol', [629, 736], [700, 793]],
    ['donquixote-doflamingo', [618, 736], [692, 793]],
    ['diamante', [632, 736], [702, 793]],
    ['senor-pink', [635, 736], [711, 793]],
    ['machvise', [635, 736], [711, 793]],
    ['violet', [640, 660], [712, 728]],
    ['jora', [644, 736], [714, 793]],
    ['pica', [652, 736], [722, 793]],
    ['gladius', [653, 736], [723, 793]],
    ['sugar', [663, 736], [731, 793]],
    ['donquixote-rosinante', [704, 704], [768, 768]],
  ],
  'cp0': [
    ['rob-lucci', [746], [801]],
    ['kaku', [886], [907]],
    ['kalifa', [1117], [1083]],
    ['blueno', [1117], [1083]],
    ['jabra', [1117], [1083]],
    ['kumadori', [1117], [1083]],
    ['fukurou', [1117], [1083]],
  ],
  'tontatta': [
    ['leo', [641], [711]],
    ['mansherry', [693], [755]],
  ],
  'beasts-pirates': [
    ['kaido', [739], [795]],
    ['jack', [757], [809]],
    ['basil-hawkins', [894], [911]],
    ['x-drake', [894, 1001], [912, 990]],
    ['page-one', [923], [929, 1148]],
    ['king', [923], [935]],
    ['queen', [930], [935]],
    ['ulti', [982], [980, 1146]],
    ['whos-who', [982], [980]],
    ['black-maria', [982], [980]],
    ['sasaki', [982], [980]],
  ],
  'straw-hat-grand-fleet': [
    ['bartolomeo', [745], [800]],
    ['leo', [745], [800]],
    ['monkey-d-luffy', [1086], [1058]],
  ],
  'kozuki-family': [
    ['momonosuke', [768], [817]],
    ['tama', [1083], [1056]],
    ['kozuki-toki', [963, 963], [966, 966]],
  ],
  'ninja-pirate-mink-samurai-alliance': [
    ['shinobu', [912, 1083], [930, 1056]],
    ['yamato', [1007, 1083], [994, 1056]],
  ],
  'nine-red-scabbards': [
    ['raizo', [930], [935]],
    ['kanjuro', [936, 977], [939, 974]],
  ],
  'kurozumi-family': [
    ['kurozumi-orochi', [931, 1075], [935, 1048]],
    ['kurozumi-higurashi', [970, 974], [969, 972]],
    ['kurozumi-semimaru', [970], [969]],
  ],
  'cross-guild': [
    ['buggy', [1083], [1056]],
    ['dracule-mihawk', [1083], [1056]],
    ['crocodile', [1083], [1056]],
    ['mr-1', [1086], [1058]],
  ],
  'knights-of-god': [
    ['gunko', [1166], [1137]],
    ['shepherd-sommers', [1170], [1143]],
    ['rimoshifu-killingham', [1170], [1143]],
  ],
}

/** Every member of every faction, the sagas' own tables joined in. */
const ALL_MEMBERS = joinedMembers([
  MEMBERS,
  ...SAGAS.map(({ members }) => members),
])

/** Where each faction drawn again first shows its emblem (#2007). */
const REDRAWN = {
  // One stage for each medium.
  'marines': [
    [1, 3],
    [1, 3],
  ],
  'red-hair-pirates': [[1081, 1054]],
  'straw-hat-pirates': [[18, 42]],
  'world-government': [[278, 398]],
  'baroque-works': [[95, 159]],
  'alabasta-kingdom': [[79, 130]],
  'blackbeard-pirates': [[152, 235]],
  'revolutionary-army': [[880, 904]],
  'kozuki-family': [[768, 817]],
  ...Object.fromEntries(
    SAGAS.flatMap(({ redrawn }) => Object.entries(redrawn)),
  ),
}

const DRAWN_AT = Object.fromEntries(
  Object.entries(factionRedrawn).map(([id, stages]) => [
    id,
    stages.map(({ chapter, episode }) => [episode, chapter]),
  ]),
)

describe('the factions of One Piece', () => {
  it('are drawn again where their emblem is first shown', () => {
    expect(DRAWN_AT).toStrictEqual(REDRAWN)
  })

  it.each([
    { unit: 'episode', count: 1, drawn: 'gull' },
    { unit: 'chapter', count: 2, drawn: 'boat' },
    { unit: 'chapter', count: 3, drawn: 'gull' },
  ])('draw the Marines at $unit $count as the $drawn', (point) => {
    const { open } = factionIndex(readerOf(archive, point.unit, point.count))

    expect(
      open.find(({ id }) => id === 'marines')?.visual.strokes,
    ).toStrictEqual(
      point.drawn === 'boat' ?
        factionArt.marines
      : factionRedrawn['marines']?.[0]?.value,
    )
  })

  // Two stages, one for each medium: no reader gets both.
  it.each([
    { unit: 'episode', count: 912, drawn: 'symbol' },
    { unit: 'chapter', count: 917, drawn: 'sack' },
    { unit: 'chapter', count: 920, drawn: 'sack' },
    { unit: 'chapter', count: 921, drawn: 'symbol' },
  ])('draw the Mt. Atama Thieves at $unit $count as the $drawn', (point) => {
    const reader = readerOf(archive, point.unit, point.count)

    expect(
      drawingsFor(['mt-atama-thieves'], reader)['mt-atama-thieves'],
    ).toStrictEqual(
      point.drawn === 'sack' ?
        factionArt['mt-atama-thieves']
      : factionRedrawn['mt-atama-thieves']?.[0]?.value,
    )
  })

  it.each(FACTION_UNITS)(
    'open where each is named, and not one %s before',
    (unit) => {
      const gates = gatesIn(GATES, unit)

      for (const [id, gate] of gates) {
        expect(openAt(readerOf(archive, unit, gate)), id).toContain(id)
        expect(
          gate === 1 ? [] : openAt(readerOf(archive, unit, gate - 1)),
          id,
        ).not.toContain(id)
      }
      expect(
        openAt(readerOf(archive, unit, LAST[unit])).toSorted(byString()),
      ).toStrictEqual(gates.map(([id]) => id).toSorted(byString()))
    },
  )

  it.each(
    Object.entries(ALL_MEMBERS).flatMap(([faction, members]) =>
      FACTION_UNITS.map((unit) => ({ faction, members, unit })),
    ),
  )(
    'gain and lose the members of $faction where the $unit tells it, and no other',
    ({ faction, members, unit }) => {
      const entity = archive.getEntity(faction)

      expect(
        entity === undefined ?
          {}
        : changesIn(archive, entity, [unit, LAST[unit]]),
      ).toStrictEqual(pinnedIn(members, unit))
    },
  )

  // Each opens in two factions at once: the one that opens last covers them.
  it.each([
    {
      id: 'donquixote-rosinante',
      on: 'donquixote-pirates',
      off: 'marines',
      gates: [bookmarkAt('episode', 618), bookmarkAt('chapter', 692)],
      last: [bookmarkAt('episode', 703), bookmarkAt('chapter', 767)],
    },
    {
      id: 'crocodile',
      on: 'baroque-works',
      off: 'warlords',
      gates: [bookmarkAt('episode', 64), bookmarkAt('chapter', 107)],
      last: [bookmarkAt('episode', 91), bookmarkAt('chapter', 154)],
    },
    {
      id: 'kujaku',
      on: 'sword',
      off: 'marines',
      gates: [bookmarkAt('episode', 957), bookmarkAt('chapter', 956)],
      last: [bookmarkAt('episode', 1112), bookmarkAt('chapter', 1079)],
    },
    {
      id: 'boa-sandersonia',
      on: 'kuja-pirates',
      off: 'kuja-tribe',
      gates: [bookmarkAt('episode', 410), bookmarkAt('chapter', 516)],
      last: [bookmarkAt('episode', 411), bookmarkAt('chapter', 520)],
    },
  ])('cover $id on $on, never on $off', ({ gates, id, last, off, on }) => {
    for (const bookmark of [null, ...gates, ...last]) {
      expect(coveredOn(archive, on, bookmark)).toContain(id)
      expect(coveredOn(archive, off, bookmark)).not.toContain(id)
    }
  })

  // Chapter 114 opens Igaram and unmasks him; episode 64 shows only Mr. 8.
  it('cover Igaram as an agent in episodes, as a royal guard in chapters', () => {
    const episode = bookmarkAt('episode', 64)
    const chapter = bookmarkAt('chapter', 113)

    expect(coveredOn(archive, 'baroque-works', chapter)).not.toContain('igaram')
    expect(coveredOn(archive, 'alabasta-kingdom', chapter)).toContain('igaram')
    expect(coveredOn(archive, 'baroque-works', episode)).not.toContain('igaram')
    expect(coveredOn(archive, 'baroque-works', null)).toContain('igaram')
    expect(coveredOn(archive, 'alabasta-kingdom', null)).not.toContain('igaram')
  })

  // Their gate at 385 holds both steps in the manga, and one in the anime.
  it('cover Oimo and Kashi on the giants’ page in chapters alone', () => {
    const id = 'oimo-and-kashi'

    for (const [bookmark, on, off] of [
      [null, 'world-government', 'giant-warrior-pirates'],
      [bookmarkAt('episode', 264), 'world-government', 'giant-warrior-pirates'],
      [bookmarkAt('chapter', 384), 'giant-warrior-pirates', 'world-government'],
    ] as const) {
      expect(coveredOn(archive, on, bookmark)).toContain(id)
      expect(coveredOn(archive, off, bookmark)).not.toContain(id)
    }
  })

  // The last one covered before it opens: its page prints no threshold for it,
  // which would date the next member: Robin, 130 / 218, on the Straw Hats'.
  // Stelly and Kyoshiro are the only ones to come on their pages (#2008).
  it.each([
    { id: 'straw-hat-pirates', unit: 'episode', two: [], one: [3, 129] },
    { id: 'straw-hat-pirates', unit: 'chapter', two: [], one: [6, 217] },
    { id: 'goa-kingdom', unit: 'episode', two: [], one: [496, 882] },
    { id: 'goa-kingdom', unit: 'chapter', two: [], one: [584, 905] },
    { id: 'kyoshiro-family', unit: 'episode', two: [], one: [920, 920] },
    { id: 'kyoshiro-family', unit: 'chapter', two: [], one: [927, 932] },
    { id: 'cp0', unit: 'episode', two: [635, 1067], one: [1068, 1079] },
    { id: 'cp0', unit: 'chapter', two: [705, 1040], one: [1041, 1052] },
  ])(
    'send two covered on $id at $two and never the one at $one ($unit)',
    ({ id, one, two, unit }) => {
      const sent = (count: number): number | undefined =>
        factionBands(id, readerOf(archive, unit, count))?.covered.length
      const covered = (count: number): number =>
        coveredOn(archive, id, bookmarkAt(unit, count)).length

      for (const count of two) {
        expect([covered(count), sent(count)]).toStrictEqual([2, 2])
      }
      for (const count of one) {
        expect([covered(count), sent(count)]).toStrictEqual([1, 0])
      }
    },
  )

  it.each([
    { id: 'five-elders', unit: 'episode', first: 277, last: 1104 },
    { id: 'five-elders', unit: 'chapter', first: 395, last: 1072 },
    { id: 'cp8', unit: 'episode', first: 1108, last: 1134 },
    { id: 'cp8', unit: 'chapter', first: 1068, last: 1100 },
    { id: 'mt-atama-thieves', unit: 'chapter', first: 917, last: 923 },
    { id: 'whale-forest-guardians', unit: 'chapter', first: 805, last: 809 },
  ])(
    'list nobody of $id from $unit $first to $last',
    ({ first, id, last, unit }) => {
      const bandsAt = (count: number): unknown =>
        factionBands(id, readerOf(archive, unit, count))
      const nobody = { covered: [], current: [], former: [] }

      expect(bandsAt(first - 1)).toBeUndefined()
      expect(bandsAt(first)).toStrictEqual(nobody)
      expect(bandsAt(last)).toStrictEqual(nobody)
      expect(bandsAt(last + 1)).not.toMatchObject(nobody)
    },
  )

  it('are all listed with their members', () => {
    expect(Object.keys(ALL_MEMBERS).toSorted(byString())).toStrictEqual(
      GATES.map(([id]) => id).toSorted(byString()),
    )
  })

  it('count their members at the end of each medium', () => {
    for (const unit of FACTION_UNITS) {
      expect(
        countsAt(archive, readerOf(archive, unit, LAST[unit])),
      ).toStrictEqual(pinnedCounts(ALL_MEMBERS, unit))
    }
  })
})

/** The factions a character's own page links at a bookmark (#2008). */
function linksAt(id: string, unit: string, count: number): string[] {
  const { facts } =
    characterPage(id, readerOf(archive, unit, count))?.detail ?? {}
  return facts?.factions?.map((link) => link.id) ?? []
}

describe('a One Piece character’s links to their factions', () => {
  const ALLIED = ['kozuki-family', 'ninja-pirate-mink-samurai-alliance']
  const SWORN = ['kozuki-family', 'nine-red-scabbards']
  const PIRATE = ['straw-hat-pirates']

  it.each([
    // The alliance is made at 772 / 820 and over at 1083 / 1056.
    { id: 'kinemon', unit: 'episode', count: 766, links: [] },
    { id: 'kinemon', unit: 'episode', count: 767, links: ['kozuki-family'] },
    { id: 'kinemon', unit: 'episode', count: 771, links: ['kozuki-family'] },
    { id: 'kinemon', unit: 'episode', count: 772, links: ALLIED },
    { id: 'kinemon', unit: 'episode', count: 1083, links: SWORN },
    { id: 'kinemon', unit: 'chapter', count: 819, links: ['kozuki-family'] },
    { id: 'kinemon', unit: 'chapter', count: 820, links: ALLIED },
    { id: 'kinemon', unit: 'chapter', count: 1056, links: SWORN },
    // The Supernovas are named at 392 / 498.
    { id: 'monkey-d-luffy', unit: 'episode', count: 2, links: [] },
    { id: 'monkey-d-luffy', unit: 'episode', count: 391, links: PIRATE },
    {
      id: 'monkey-d-luffy',
      unit: 'episode',
      count: 392,
      links: [...PIRATE, 'supernovae'],
    },
    { id: 'monkey-d-luffy', unit: 'chapter', count: 497, links: PIRATE },
    {
      id: 'monkey-d-luffy',
      unit: 'chapter',
      count: 498,
      links: [...PIRATE, 'supernovae'],
    },
    // The dead have none: he dies at 1068.
    { id: 'izo', unit: 'episode', count: 1067, links: ALLIED },
    { id: 'izo', unit: 'episode', count: 1068, links: [] },
  ])('link $id at $unit $count to $links', ({ count, id, links, unit }) => {
    expect(linksAt(id, unit, count)).toStrictEqual(links)
  })
})
