import type { SagaFactionPins } from './factionMembers'

/**
 * What the Egghead saga's characters add to One Piece's factions (#2018),
 * against pins taken from
 * `docs/content-provenance/one-piece-factions-egghead.md`: their own groups,
 * and their part in the groups filed before.
 */
export const EGGHEAD_FACTIONS: SagaFactionPins = {
  gates: [
    ['sorbet-kingdom', 888, 908],
    ['ssg', 1096, 957],
    ['cp8', 1108, 1068],
    ['neo-mads', null, 1078],
  ],
  members: {
    'sorbet-kingdom': [
      ['clapp', [1129, 1129], [1095, 1095]],
      ['ginny', [1130, 1131], [1096, 1097]],
      ['bartholomew-kuma', [888, 888, 1130, 1133], [908, 908, 1096, 1099]],
      ['bekori', [1131, 1133], [1097, 1099]],
      ['jewelry-bonney', [1132, 1135], [1098, 1101]],
      ['conney', [1133], [1099]],
      ['bulldog', [1133], [1099]],
    ],
    'ssg': [
      ['vegapunk', [1096, 1142], [1066, 1108]],
      ['shaka', [1096, 1155], [1066, 1125]],
      ['lilith', [1096, 1155], [1066, 1124]],
      ['edison', [1096, 1155], [1066, 1125]],
      ['pythagoras', [1096, 1155], [1066, 1125]],
      ['atlas', [1096, 1155], [1066, 1125]],
      ['york', [1096], [1066]],
      ['s-shark', [1096], [1066]],
      ['s-bear', [1098], [1068]],
      ['s-snake', [1099], [1069]],
      ['s-hawk', [1099], [1069]],
    ],
    'cp8': [['alpha', [1135], [1101]]],
    'neo-mads': [
      ['vinsmoke-judge', [], [1078]],
      ['caesar-clown', [], [1078]],
    ],
    'marines': [
      ['hibari', [1090], [1061]],
      ['prince-grus', [1090], [1061]],
      ['pomsky', [1128], [1108]],
      ['red-king', [1141], [1107]],
      ['hound', [1142], [1108]],
      ['guillotine', [1142], [1108]],
      ['tosa', [1142], [1108]],
      ['urban', [1142], [1108]],
    ],
    'world-government': [['york', [1123], [1089]]],
    'world-nobles': [
      ['jaygarcia-saturn', [1105, 1155], [1073, 1125]],
      ['marcus-mars', [1120], [1086]],
      ['topman-warcury', [1120], [1086]],
      ['ethanbaron-v-nusjuro', [1120], [1086]],
      ['shepherd-ju-peter', [1120], [1086]],
      ['figarland-garling', [1120], [1086]],
    ],
    'knights-of-god': [['figarland-garling', [1120, 1155], [1086, 1125]]],
    'revolutionary-army': [['ginny', [1131, 1132], [1097, 1098]]],
  },
  redrawn: { 'sorbet-kingdom': [[1129, 1095]] },
}
