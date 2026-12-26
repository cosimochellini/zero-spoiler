import type { SagaFactionPins } from './factionMembers'

/**
 * What the Whole Cake Island saga's characters add to One Piece's factions
 * (#2420), against pins taken from
 * `docs/content-provenance/one-piece-factions-whole-cake.md`: their own
 * groups, and their part in the groups filed before.
 */
export const WHOLE_CAKE_FACTIONS: SagaFactionPins = {
  gates: [
    ['goa-kingdom', 496, 584],
    ['mokomo-dukedom', 753, 807],
    ['whale-forest-guardians', 754, 805],
    ['inuarashi-musketeers', 758, 808],
    ['charlotte-family', 763, 812],
    ['vinsmoke-family', 763, 812],
    ['germa-66', 765, 815],
    ['underworld-emperors', 830, 861],
    ['sheeps-house', 836, 866],
  ],
  members: {
    'goa-kingdom': [['sterry', [883], [906]]],
    'mokomo-dukedom': [
      ['carrot', [753], [807]],
      ['wanda', [754], [807]],
      ['pedro', [757, 850], [810, 878]],
      ['inuarashi', [758, 1083], [808, 1056]],
      ['shishilian', [758], [808]],
      ['nekomamushi', [761, 1083], [813, 1056]],
    ],
    'whale-forest-guardians': [
      ['pedro', [757, 850], [810, 878]],
      ['nekomamushi', [761, 1083], [813, 1056]],
    ],
    'inuarashi-musketeers': [
      ['inuarashi', [758, 1083], [808, 1056]],
      ['shishilian', [758], [808]],
      ['wanda', [758], [809]],
      ['carrot', [758, 1083], [809, 1056]],
    ],
    'charlotte-family': [
      ['charlotte-linlin', [786], [831]],
      ['charlotte-pudding', [786], [831]],
      ['praline', [790], [830]],
      ['charlotte-brulee', [792], [834]],
      ['charlotte-perospero', [795], [834]],
      ['charlotte-chiffon', [795, 827], [834, 858]],
      ['charlotte-cracker', [796], [835]],
      ['lola', [797], [835]],
      ['charlotte-opera', [806], [843]],
      ['charlotte-mont-dor', [811], [855]],
      ['charlotte-smoothie', [812], [854]],
      ['charlotte-katakuri', [825], [860]],
      ['charlotte-daifuku', [826], [864]],
      ['charlotte-oven', [827], [864]],
      ['charlotte-compote', [831], [861]],
      ['charlotte-nusstorte', [855], [882]],
      ['amande', [859], [885]],
      ['charlotte-flampe', [867], [892]],
    ],
    'vinsmoke-family': [
      ['sanji', [763, 804], [812, 841]],
      ['vinsmoke-reiju', [784], [826]],
      ['vinsmoke-yonji', [784], [826]],
      ['vinsmoke-judge', [793], [837]],
      ['vinsmoke-ichiji', [800], [839]],
      ['vinsmoke-niji', [800], [839]],
      ['vinsmoke-sora', [819, 819], [852, 852]],
    ],
    'germa-66': [
      ['vinsmoke-reiju', [784], [826]],
      ['vinsmoke-yonji', [784], [826]],
      ['vinsmoke-judge', [793], [837]],
      ['vinsmoke-ichiji', [800], [839]],
      ['vinsmoke-niji', [800], [839]],
    ],
    'underworld-emperors': [
      ['stussy', [830], [861]],
      ['morgans', [830], [861]],
      ['lu-feld', [830], [861]],
    ],
    'sheeps-house': [
      ['carmel', [836, 838], [866, 868]],
      ['charlotte-linlin', [836, 837], [866, 867]],
    ],
    'big-mom-pirates': [
      ['randolph', [792], [832]],
      ['prometheus', [806], [843]],
      ['zeus', [806, 865, 998, 1033], [843, 903, 988, 1013]],
      ['napoleon', [816], [853]],
      ['charlotte-nusstorte', [855], [882]],
      ['charlotte-flampe', [867], [892]],
    ],
    'fire-tank-pirates': [
      ['gotti', [783], [825]],
      ['vito', [785], [830]],
      ['charlotte-chiffon', [795], [834]],
    ],
    'beasts-pirates': [['sheepshead', [757], [808]]],
    'world-nobles': [['donquixote-mjosgard', [886, 1120], [907, 1086]]],
    'marines': [
      ['gion', [887], [907]],
      ['tokikake', [887], [907]],
    ],
    'cp0': [['stussy', [841, 1104], [871, 1072]]],
    'giant-warrior-pirates': [
      ['jarul', [836, 836], [866, 866]],
      ['jorul', [836, 836], [866, 866]],
    ],
  },
  redrawn: { 'germa-66': [[784, 826]] },
}
