import type { SagaFactionPins } from './factionMembers'

/**
 * What the Fish-Man Island saga's characters add to One Piece's factions
 * (#2015), against pins taken from
 * `docs/content-provenance/one-piece-factions-fish-man-island.md`: their own
 * groups, and their part in the groups filed before.
 */
export const FISH_MAN_ISLAND_FACTIONS: SagaFactionPins = {
  gates: [
    ['caribou-pirates', 519, 602],
    ['new-fish-man-pirates', 527, 610],
    ['ryugu-kingdom', 529, 611],
    ['flying-pirates', 532, 615],
    ['sun-pirates', 540, 620],
  ],
  members: {
    'caribou-pirates': [
      ['caribou', [519], [602]],
      ['coribou', [519], [602]],
    ],
    'new-fish-man-pirates': [
      ['hammond', [527], [610]],
      ['hyouzou', [529], [610]],
      ['hody-jones', [530], [611]],
      ['ikaros-much', [530], [620]],
      ['dosun', [538], [620]],
      ['zeo', [539], [620]],
      ['daruma', [539], [620]],
    ],
    // The queen is dead when she is told.
    'ryugu-kingdom': [
      ['fukaboshi', [529], [616]],
      ['ryuboshi', [529], [616]],
      ['manboshi', [529], [616]],
      ['neptune', [530], [611]],
      ['megalo', [530], [611]],
      ['shirahoshi', [531], [618]],
      ['minister-of-the-right', [532], [613]],
      ['otohime', [540, 540], [626, 626]],
      ['minister-of-the-left', [544], [626]],
    ],
    'flying-pirates': [
      ['vander-decken-ix', [532], [615]],
      ['ankoro', [532], [615]],
      ['wadatsumi', [532, 790], [615, 830]],
    ],
    // Fisher Tiger is dead when he is told.
    'sun-pirates': [
      ['fisher-tiger', [540, 540], [620, 620]],
      ['jinbe', [540, 874], [620, 899]],
      ['arlong', [540, 544], [620, 624]],
      ['hatchan', [540, 544], [620, 624]],
      ['chew', [540, 544], [620, 624]],
      ['kuroobi', [540, 544], [620, 624]],
      ['aladine', [543], [628]],
      ['wadatsumi', [790], [830]],
      ['praline', [790], [830]],
    ],
    'big-mom-pirates': [['bobbin', [571], [653]]],
  },
  redrawn: {},
}
