import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import {
  factionArt,
  factionRedrawn,
} from '~/data/series/one-piece/art/factions'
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

import { factionBands, factionIndex } from './factions.server'
import { entityForHandle } from './handle.server'

/**
 * One Piece's factions and who is in each (#2006), against pins taken from
 * the inventory, `docs/content-provenance/one-piece-factions.md`.
 */

const { archive } = loadedSeries('one-piece')

/** The last episode and the last chapter the pins cover. */
const LAST = { chapter: 1172, episode: 1180 }

/** Each faction, and the episode and the chapter that name it. */
const GATES: FactionGate[] = [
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

/**
 * Every member of every faction, as the inventory lists them. Who joins and
 * leaves is read off the affiliation tags and the seats already filed.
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
    ['x-drake', [957], [956]],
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
    ['buggy', [5, 1083], [9, 1056]],
    ['alvida', [47], [98]],
    ['mr-3', [512], [593]],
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
    ['kong', [889], [908]],
    ['im', [889], [908]],
    ['s-shark', [1095], [1065]],
    ['vegapunk', [1096, 1142], [1066, 1108]],
    ['s-bear', [1098], [1068]],
    ['s-snake', [1099], [1069]],
    ['s-hawk', [1099], [1069]],
  ],
  'baroque-works': [
    ['mr-5', [66], [114]],
    ['miss-valentine', [66], [114]],
    ['mr-3', [70, 424], [120, 527]],
    ['bon-clay', [78, 431], [133, 530]],
    ['crocodile', [92, 127], [155, 211]],
    ['mr-1', [103, 434], [170, 533]],
    ['miss-doublefinger', [103], [170]],
    ['miss-merry-christmas', [103], [170]],
    ['lassoo', [113], [184]],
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
    ['vista', [], [561]],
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
    ['gecko-moria', [349, 490], [455, 581]],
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
    ['capone-bege', [762, 843], [812, 872]],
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
    ['amande', [849], [877]],
  ],
  'punk-hazard-laboratory': [
    ['caesar-clown', [588, 623], [663, 697]],
    ['monet', [587, 599], [664, 673]],
  ],
  'donquixote-pirates': [
    ['baby-5', [618, 710], [692, 771]],
    ['buffalo', [618], [692]],
    ['trebol', [629], [700]],
    ['donquixote-doflamingo', [632, 746], [702, 801]],
    ['diamante', [632], [702]],
    ['senor-pink', [635], [711]],
    ['machvise', [635], [711]],
    ['viola', [640, 660], [712, 728]],
    ['jora', [644], [714]],
    ['pica', [652], [722]],
    ['gladius', [653], [723]],
    ['sugar', [663], [731]],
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
    ['page-one', [923], [929]],
    ['king', [923], [935]],
    ['queen', [930], [935]],
    ['ulti', [982], [980]],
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
    ['shinobu', [912], [930]],
    ['yamato', [1007], [994]],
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
    ['manmayer-gunko', [1166], [1137]],
    ['shepherd-sommers', [1170], [1143]],
    ['rimoshifu-killingham', [1170], [1143]],
  ],
}

/** Current / former / covered members at the end of the anime. */
const COUNTS = {
  'red-hair-pirates': '3/0/0',
  'marines': '17/3/0',
  'straw-hat-pirates': '10/0/0',
  'buggy-pirates': '2/1/0',
  'warlords': '0/11/0',
  'world-government': '7/1/0',
  'baroque-works': '5/4/0',
  'alabasta-kingdom': '2/0/0',
  'whitebeard-pirates': '3/3/0',
  'blackbeard-pirates': '11/0/0',
  'galley-la': '4/3/0',
  'cp9': '1/9/0',
  'five-elders': '5/1/0',
  'emperors': '4/3/0',
  'revolutionary-army': '13/1/0',
  'thriller-bark-pirates': '1/2/0',
  'supernovae': '11/0/0',
  'kuja-pirates': '3/0/0',
  'big-mom-pirates': '16/1/0',
  'punk-hazard-laboratory': '0/2/0',
  'donquixote-pirates': '9/4/0',
  'cp0': '7/0/0',
  'tontatta': '2/0/0',
  'beasts-pirates': '10/1/0',
  'straw-hat-grand-fleet': '3/0/0',
  'kozuki-family': '2/1/0',
  'ninja-pirate-mink-samurai-alliance': '2/0/0',
  'nine-red-scabbards': '1/1/0',
  'kurozumi-family': '1/2/0',
  'cross-guild': '4/0/0',
  'knights-of-god': '3/0/0',
}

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
}

const DRAWN_AT = Object.fromEntries(
  Object.entries(factionRedrawn).map(([id, stages]) => [
    id,
    stages.map(({ chapter, episode }) => [episode, chapter]),
  ]),
)

/** Rosinante on the Marines' page and on the Donquixote Pirates', if there. */
function rosinanteAt(unit: string, count: number): (string | undefined)[][] {
  const reader = readerOf(archive, unit, count)
  return ['marines', 'donquixote-pirates'].map((faction) => {
    const { covered = [], former = [] } = factionBands(faction, reader) ?? {}
    return [
      ...covered.map(({ handle }) => entityForHandle(handle, reader.archive)),
      ...former,
    ]
      .map((member) => member?.id)
      .filter((id) => id === 'donquixote-rosinante')
  })
}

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
        : changesIn(archive, entity, [unit, LAST[unit]]),
      ).toStrictEqual(pinnedIn(members, unit))
    },
  )

  // His record opens in both, so neither page says a thing before it does.
  it.each([
    { unit: 'episode', at: 704 },
    { unit: 'chapter', at: 768 },
  ])(
    'say nothing of Rosinante, in two of them, before $unit $at',
    ({ unit, at }) => {
      expect(rosinanteAt(unit, at - 1)).toStrictEqual([[], []])
      expect(rosinanteAt(unit, at)).toStrictEqual([
        ['donquixote-rosinante'],
        ['donquixote-rosinante'],
      ])
    },
  )

  it('are all listed with their members', () => {
    expect(Object.keys(MEMBERS).toSorted(byString())).toStrictEqual(
      GATES.map(([id]) => id).toSorted(byString()),
    )
  })

  it('count their members at the end of each medium', () => {
    expect(
      countsAt(archive, readerOf(archive, 'episode', LAST.episode)),
    ).toStrictEqual(COUNTS)
    // Chapter 561 names Vista; no episode the archive cites does.
    expect(
      countsAt(archive, readerOf(archive, 'chapter', LAST.chapter)),
    ).toStrictEqual({ ...COUNTS, 'whitebeard-pirates': '4/3/0' })
  })
})
