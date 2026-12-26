import type { SagaFactionPins } from './factionMembers'

/**
 * What the Skypiea saga's characters add to One Piece's factions (#2011),
 * against pins taken from
 * `docs/content-provenance/one-piece-factions-skypiea.md`: their own groups,
 * and their part in the groups filed before.
 */
export const SKYPIEA_FACTIONS: SagaFactionPins = {
  gates: [
    ['masira-pirates', 144, 222],
    ['bellamy-pirates', 146, 224],
    ['shoujou-pirates', 147, 226],
    ['saruyama-alliance', 148, 229],
    ['white-berets', 156, 242],
    ['shandia', 163, 249],
    ['gods-army', 173, 264],
  ],
  members: {
    'masira-pirates': [['masira', [144], [222]]],
    'bellamy-pirates': [
      ['bellamy', [146, 635], [224, 706]],
      ['sarquiss', [146], [224]],
    ],
    'shoujou-pirates': [['shoujou', [147], [226]]],
    'saruyama-alliance': [
      ['montblanc-cricket', [148], [229]],
      ['masira', [148], [229]],
      ['shoujou', [148], [229]],
    ],
    'white-berets': [['mckinley', [156], [242]]],
    'shandia': [
      ['wyper', [163], [249]],
      ['aisa', [163], [250]],
      ['kamakiri', [163], [280]],
      ['braham', [164], [280]],
      ['genbo', [164], [280]],
      ['laki', [165], [280]],
      ['shandia-chief', [181], [275]],
      ['mousse', [187, 187], [288, 288]],
      ['kalgara', [187, 187], [292, 292]],
      ['seto', [187, 187], [292, 292]],
    ],
    'gods-army': [
      ['enel', [173, 193], [264, 300]],
      ['satori', [173, 193], [264, 300]],
      ['shura', [173, 193], [264, 300]],
      ['ohm', [173, 193], [264, 300]],
      ['yama', [173, 193], [264, 300]],
      ['fuza', [173, 193], [264, 300]],
      ['holy', [173, 193], [264, 300]],
      // He has fallen before the army is named.
      ['gedatsu', [173, 173], [264, 264]],
    ],
    'red-hair-pirates': [['rockstar', [151], [234]]],
    'donquixote-pirates': [['bellamy', [635, 746], [706, 801]]],
    'whitebeard-pirates': [
      // Told as over when his record opens.
      ['marshall-d-teach', [151, 151], [234, 234]],
    ],
    'world-nobles': [['donquixote-doflamingo', [654, 654], [723, 723]]],
  },
  redrawn: {},
}
