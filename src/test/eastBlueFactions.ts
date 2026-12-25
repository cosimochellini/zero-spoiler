import type { SagaFactionPins } from './factionMembers'

/**
 * What the East Blue's characters add to One Piece's factions (#2009), against
 * pins taken from `docs/content-provenance/one-piece-factions-east-blue.md`:
 * their own groups, and their part in the groups filed before.
 */
export const EAST_BLUE_FACTIONS: SagaFactionPins = {
  gates: [
    ['alvida-pirates', 1, 2],
    ['usopp-pirates', 9, 23],
    ['black-cat-pirates', 10, 26],
    ['krieg-pirates', 22, 50],
    ['arlong-pirates', 31, 71],
    ['roger-pirates', 398, 504],
    ['buggys-delivery', 752, 803],
    ['sword', 957, 956],
  ],
  members: {
    'alvida-pirates': [
      ['alvida', [1, 47], [2, 98]],
      ['koby', [1, 3], [2, 7]],
    ],
    'usopp-pirates': [
      ['usopp', [9, 17], [23, 41]],
      ['ninjin-piiman-and-tamanegi', [9, 17], [23, 41]],
    ],
    'black-cat-pirates': [
      ['jango', [10, 128], [26, 172]],
      ['kuro', [12, 17], [28, 40]],
      ['buchi', [13], [32]],
      ['sham', [13], [32]],
    ],
    'krieg-pirates': [
      ['don-krieg', [22], [50]],
      ['gin', [22], [50]],
      ['pearl', [25], [58]],
    ],
    'arlong-pirates': [
      ['arlong', [31, 387], [71, 492]],
      ['nami', [31, 37], [71, 81]],
      ['hatchan', [31, 386], [74, 491]],
      ['chew', [33, 387], [75, 492]],
      ['kuroobi', [36, 387], [75, 492]],
      ['momoo', [38, 524], [82, 604]],
    ],
    'roger-pirates': [['gold-roger', [398, 398], [504, 504]]],
    'buggys-delivery': [
      ['buggy', [752, 1083], [803, 1056]],
      ['alvida', [752, 1086], [803, 1058]],
      ['mohji', [752, 1086], [803, 1058]],
      ['cabaji', [752, 1086], [803, 1058]],
      ['richie', [752, 1086], [803, 1058]],
    ],
    'sword': [
      ['x-drake', [957], [956]],
      ['koby', [1113], [1080]],
      ['kujaku', [1113], [1080]],
      ['helmeppo', [1114], [1080]],
      ['hibari', [1114], [1080]],
      ['prince-grus', [1114], [1080]],
    ],
    'red-hair-pirates': [['lucky-roux', [4], [1]]],
    'marines': [
      ['morgan', [2, 3], [4, 7]],
      ['koby', [3], [7]],
      ['fullbody', [20], [43]],
      ['bell-mere', [35, 35], [78, 78]],
      ['nezumi', [36], [84]],
      ['tashigi', [49], [99]],
      ['helmeppo', [68], [83]],
      ['jango', [128], [172]],
      ['hibari', [1090], [1061]],
      ['prince-grus', [1090], [1061]],
    ],
    'buggy-pirates': [
      ['mohji', [6], [21]],
      ['richie', [6], [21]],
      ['cabaji', [7], [21]],
    ],
    'cross-guild': [
      ['alvida', [1086], [1058]],
      ['mohji', [1086], [1058]],
      ['cabaji', [1086], [1058]],
      ['richie', [1086], [1058]],
    ],
  },
  redrawn: { 'black-cat-pirates': [[12, 28]], 'roger-pirates': [[966, 966]] },
}
