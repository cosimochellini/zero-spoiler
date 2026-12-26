import type { SagaFactionPins } from './factionMembers'

/**
 * What the Alabasta saga's characters add to One Piece's factions (#2010),
 * against pins taken from
 * `docs/content-provenance/one-piece-factions-alabasta.md`: their own groups,
 * and their part in the groups filed before.
 */
export const ALABASTA_FACTIONS: SagaFactionPins = {
  gates: [
    ['giant-warrior-pirates', 71, 118],
    ['bliking-pirates', 79, 133],
    ['drum-kingdom', 80, 133],
    ['alabasta-rebel-army', 100, 164],
    ['super-spot-billed-duck-squad', 113, 183],
    ['nefertari-family', 653, 722],
    ['black-drum-kingdom', 778, 823],
  ],
  members: {
    'baroque-works': [
      ['mr-9', [64, 127], [107, 211]],
      ['igaram', [64, 67], [114, 114]],
      ['miss-monday', [64, 127], [114, 211]],
      ['miss-goldenweek', [70, 127], [120, 211]],
      ['mr-11', [79, 95], [130, 159]],
      ['mr-13', [91, 127], [155, 211]],
      ['miss-friday', [91, 127], [155, 211]],
      ['mr-4', [103, 127], [170, 211]],
      ['mr-7', [125, 127], [206, 211]],
      ['miss-fathers-day', [125, 127], [206, 211]],
      // Told as already gone when their records open.
      ['nefertari-vivi', [67, 67], [114, 114]],
      ['nico-robin', [130, 130], [218, 218]],
    ],
    'alabasta-kingdom': [
      ['igaram', [67], [114]],
      ['nefertari-vivi', [67], [114]],
      ['nefertari-cobra', [93, 1081], [160, 1054]],
      ['karoo', [113], [183]],
      ['tsumegeri-guards', [120, 120], [196, 196]],
      ['terracotta', [128], [213]],
      ['matsuge', [130], [217]],
    ],
    'cross-guild': [['mr-3', [1086], [1058]]],
    'giant-warrior-pirates': [
      ['dorry', [71], [118]],
      ['brogy', [71], [118]],
    ],
    'bliking-pirates': [
      ['wapol', [79, 89], [133, 151]],
      ['chess', [87, 89], [147, 151]],
      ['kuromarimo', [87, 89], [147, 151]],
    ],
    'drum-kingdom': [
      ['wapol', [80, 89], [133, 151]],
      ['dalton', [80], [135]],
      ['chess', [87, 89], [147, 151]],
      ['kuromarimo', [87, 89], [147, 151]],
    ],
    'alabasta-rebel-army': [['kohza', [100, 127], [164, 211]]],
    'super-spot-billed-duck-squad': [
      ['karoo', [113], [183]],
      ['matsuge', [130], [217]],
    ],
    'nefertari-family': [
      ['nefertari-vivi', [653], [722]],
      ['nefertari-cobra', [653, 1081], [722, 1054]],
    ],
    'black-drum-kingdom': [['wapol', [778], [823]]],
  },
  redrawn: {},
}
