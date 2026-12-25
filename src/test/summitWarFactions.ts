import type { SagaFactionPins } from './factionMembers'

/**
 * What the Summit War saga's characters add to One Piece's factions (#2014),
 * against pins taken from
 * `docs/content-provenance/one-piece-factions-summit-war.md`: their own
 * groups, and their part in the groups filed before.
 */
export const SUMMIT_WAR_FACTIONS: SagaFactionPins = {
  gates: [
    ['rosy-life-riders', 391, 497],
    ['heart-pirates', 392, 498],
    ['kid-pirates', 392, 498],
    ['on-air-pirates', 392, 498],
    ['hawkins-pirates', 392, 498],
    ['drake-pirates', 392, 498],
    ['fallen-monk-pirates', 392, 498],
    ['fire-tank-pirates', 392, 498],
    ['bonney-pirates', 392, 498],
    ['world-nobles', 394, 501],
    ['kuja-tribe', 409, 515],
    ['spade-pirates', 460, 551],
    ['maelstrom-spider-pirates', 481, 572],
    ['dadan-family', 493, 582],
    ['bluejam-pirates', 495, 584],
  ],
  members: {
    'rosy-life-riders': [['duval', [391], [497]]],
    'heart-pirates': [
      ['trafalgar-law', [392], [498]],
      ['bepo', [392], [498]],
      ['jean-bart', [399], [505]],
    ],
    'kid-pirates': [
      ['eustass-kid', [392], [498]],
      ['killer', [392], [498]],
    ],
    'on-air-pirates': [['scratchmen-apoo', [392], [498]]],
    'hawkins-pirates': [['basil-hawkins', [392], [498]]],
    'drake-pirates': [['x-drake', [392, 957], [498, 956]]],
    'fallen-monk-pirates': [['urouge', [392], [498]]],
    'fire-tank-pirates': [['capone-bege', [392], [498]]],
    'bonney-pirates': [['jewelry-bonney', [392], [498]]],
    'world-nobles': [
      ['rosward', [394], [501]],
      ['shalria', [394], [501]],
      ['saint-charloss', [396], [502]],
    ],
    'kuja-tribe': [
      ['sweet-pea', [409], [515]],
      ['aphelandra', [409], [515]],
      ['marguerite', [409], [518]],
      ['boa-hancock', [410], [516]],
      ['kikyo', [410], [516]],
      ['boa-sandersonia', [412], [521]],
      ['boa-marigold', [412], [521]],
      ['nyon', [412], [522]],
    ],
    'spade-pirates': [['portgas-d-ace', [460, 461], [551, 552]]],
    'maelstrom-spider-pirates': [['squard', [481], [572]]],
    'dadan-family': [
      ['curly-dadan', [493], [582]],
      ['dogra', [503], [588]],
    ],
    'bluejam-pirates': [
      ['bluejam', [495], [584]],
      ['porchemy', [495, 495], [584, 584]],
    ],
    'marines': [['sentomaru', [521, 1100], [601, 1069]]],
    'world-government': [
      ['domino', [422], [526]],
      ['hannyabal', [425], [530]],
      ['saldeath', [431], [530]],
      ['sadi', [432], [531]],
      ['minotaurus', [433], [532]],
    ],
    'kuja-pirates': [
      ['bacura', [412], [518]],
      ['salome', [484], [575]],
      ['marguerite', [517], [598]],
      ['sweet-pea', [518], [599]],
      ['aphelandra', [518], [599]],
      // Aboard in the anime alone.
      ['kikyo', [518], []],
    ],
    'roger-pirates': [['silvers-rayleigh', [398, 400], [504, 506]]],
    'beasts-pirates': [['scratchmen-apoo', [774], [821]]],
  },
  redrawn: {},
}
