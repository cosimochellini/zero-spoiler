import type { SagaFactionPins } from './factionMembers'

/**
 * What the Elbaph saga's characters add to One Piece's factions (#2019),
 * against pins taken from
 * `docs/content-provenance/one-piece-factions-elbaf.md`: their own groups, and
 * their part in the groups filed before. A pair of chapters with no episode is
 * a past tie the God Valley flashback shows from inside.
 */
export const ELBAF_FACTIONS: SagaFactionPins = {
  gates: [
    ['elbaph-royal-family', 1160, 1130],
    ['walrus-school', 1164, 1134],
    ['figarland-family', 1167, 1138],
    ['davy-family', null, 1159],
  ],
  members: {
    'elbaph-royal-family': [
      ['loki', [1160], [1130]],
      ['hajrudin', [1160], [1130]],
      ['harald', [1167, 1167], [1137, 1137]],
    ],
    'walrus-school': [
      ['jaguar-d-saul', [1164], [1134]],
      ['ange', [1164], [1134]],
      ['ripley', [1164], [1134]],
      ['kiba', [1172], [1142]],
      ['wolf-elbaph', [1172], [1142]],
      ['blade', [1172], [1142]],
    ],
    'figarland-family': [
      ['figarland-garling', [1167], [1138]],
      ['figarland-shamrock', [1167], [1138]],
      ['shanks', [1168], [1138]],
    ],
    'davy-family': [
      ['rocks-d-xebec', [], [1159, 1159]],
      ['marshall-d-teach', [], [1159]],
    ],
    'straw-hat-grand-fleet': [
      ['gerd', [1161], [901]],
      ['road', [1159], [1129]],
      ['goldberg', [1161], [1131]],
      ['stansen', [1165], [1135]],
    ],
    'knights-of-god': [
      ['figarland-shamrock', [1167], [1137]],
      ['harald', [], [1168, 1168]],
    ],
    'world-nobles': [
      ['figarland-shamrock', [1167], [1137]],
      ['gunko', [], [1137]],
      ['shepherd-sommers', [], [1143]],
      ['rimoshifu-killingham', [], [1143]],
    ],
    'rocks-pirates': [
      ['shiki', [958, 958], [962, 962, 1155, 1165]],
      ['bakkin', [1105, 1105], [1073, 1073, 1155, 1165]],
      ['charlotte-linlin', [958, 958], [957, 957, 1156, 1165]],
      ['kaido', [958, 958], [957, 957, 1156, 1165]],
      ['streusen', [], [1096, 1096, 1156, 1165]],
      ['nyon', [], [1096, 1096, 1157, 1165]],
    ],
    'roger-pirates': [
      ['scopper-gaban', [1169, 1169], [1139, 1139, 1156, 1167]],
    ],
    'kuja-pirates': [
      ['shakky', [1088, 1088], [1059, 1059, 1156, 1157]],
      // Captain, and out within the chapter.
      ['nyon', [], [1156, 1156]],
    ],
    'kuja-tribe': [['shakky', [1088], [1059]]],
    'marines': [['monkey-d-dragon', [1131, 1131], [1097, 1097, 1159, 1166]]],
    'giant-warrior-pirates': [['kiba', [1172, 1172], [1142, 1142]]],
  },
  redrawn: {},
}
