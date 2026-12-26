import type { SagaFactionPins } from './factionMembers'

/**
 * What the Water Seven saga's characters add to One Piece's factions (#2012),
 * against pins taken from
 * `docs/content-provenance/one-piece-factions-water-seven.md`: their own
 * groups, and their part in the groups filed before.
 */
export const WATER_SEVEN_FACTIONS: SagaFactionPins = {
  gates: [
    ['foxy-pirates', 208, 307],
    ['franky-family', 231, 325],
    ['toms-workers', 248, 357],
    ['scholars-of-ohara', 275, 392],
  ],
  members: {
    'foxy-pirates': [
      ['foxy', [208], [307]],
      ['porche', [208], [315]],
      ['hamburg', [208], [315]],
      ['itomimizu', [209], [307]],
      ['pickles', [210], [309]],
      ['big-pan', [210], [315]],
    ],
    // Two covers of the manga, which the anime does not adapt, end three.
    'franky-family': [
      ['franky', [235, 322], [329, 437]],
      ['sodom-and-gomorrah', [264], [383]],
      ['kiwi-and-mozu', [265], [377, 654]],
      ['zambai', [266], [378, 657]],
    ],
    'toms-workers': [
      ['tom', [248, 267], [357, 379]],
      ['iceburg', [248, 250], [357, 358]],
      ['franky', [248, 250], [357, 358]],
      ['kokoro', [248, 250], [357, 358]],
      ['yokozuna', [248, 250], [357, 358]],
    ],
    'scholars-of-ohara': [
      ['clover', [275, 278], [392, 397]],
      ['nico-robin', [275, 278], [392, 398]],
      ['nico-olvia', [276, 278], [393, 398]],
    ],
    'galley-la': [['zambai', [], [657]]],
    'world-government': [
      ['corgi', [234], [331]],
      ['jerry', [253], [362]],
      ['wanze', [258], [369]],
      ['oimo-and-kashi', [265, 271], [385, 385]],
      ['baskerville', [267], [380]],
    ],
    'giant-warrior-pirates': [['oimo-and-kashi', [271], [385]]],
    'marines': [
      ['t-bone', [261, 1116], [371, 1082]],
      ['jaguar-d-saul', [277, 277], [396, 396]],
    ],
    'whitebeard-pirates': [['thatch', [325, 325], [440, 440]]],
    'cp9': [
      ['hattori', [244, 746], [345, 801]],
      ['spandine', [276, 276], [394, 394]],
    ],
    'cp0': [
      ['spandam', [746], [801]],
      ['hattori', [746], [801]],
    ],
  },
  redrawn: { 'foxy-pirates': [[219, 318]] },
}
