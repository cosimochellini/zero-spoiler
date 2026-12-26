import type { FactionMember, SagaFactionPins } from './factionMembers'

/** The captains and crews who drink the cups with Luffy on one day. */
const IN_THE_FLEET = [
  'sai',
  'boo',
  'cavendish',
  'suleiman',
  'gambia',
  'ideo',
  'abdullah',
  'jeet',
  'blue-gilly',
  'orlumbus',
  'wicca',
  'hajrudin',
  'baby-5',
].map((id): FactionMember => [id, [745], [800]])

/**
 * What the Dressrosa saga's characters add to One Piece's factions (#2016),
 * against pins taken from
 * `docs/content-provenance/one-piece-factions-dressrosa.md`: their own
 * groups, and their part in the groups filed before.
 */
export const DRESSROSA_FACTIONS: SagaFactionPins = {
  gates: [
    ['dressrosa-kingdom', 632, 702],
    ['funk-brothers', 633, 704],
    ['chinjao-family', 633, 708],
    ['prodence-kingdom', 633, 704],
    ['beautiful-pirates', 634, 704],
    ['barto-club', 634, 705],
    ['happo-navy', 645, 715],
    ['riku-family', 658, 726],
    ['yonta-maria-grand-fleet', 665, 733],
    ['barrels-pirates', 704, 767],
    ['xxx-gym-alliance', 744, 799],
    ['new-giant-warrior-pirates', 1159, 896],
  ],
  members: {
    'dressrosa-kingdom': [
      ['donquixote-doflamingo', [632, 735], [702, 792]],
      ['tank-lepanto', [636], [707]],
      ['riku-doldo-iii', [740], [796]],
      ['rebecca', [740, 742], [796, 797]],
      ['violet', [740], [796]],
    ],
    'funk-brothers': [
      ['kelly-funk', [633], [704]],
      ['bobby-funk', [633], [704]],
    ],
    'chinjao-family': [
      ['sai', [633], [708]],
      ['boo', [633], [708]],
      ['don-chinjao', [633], [708]],
      // The wedding is on a cover, which the anime does not adapt.
      ['baby-5', [], [881]],
    ],
    'prodence-kingdom': [
      ['dagama', [633], [704]],
      ['elizabello-ii', [633], [708]],
    ],
    'beautiful-pirates': [
      ['cavendish', [634], [704]],
      ['suleiman', [744], [799]],
    ],
    'barto-club': [
      ['gambia', [634], [705]],
      ['bartolomeo', [636], [706]],
    ],
    'happo-navy': [
      ['sai', [645], [715]],
      ['boo', [645], [715]],
      ['baby-5', [745], [800]],
      ['don-chinjao', [645, 645], [715, 715]],
    ],
    'riku-family': [
      ['rebecca', [658], [726]],
      ['riku-doldo-iii', [659], [727]],
      ['violet', [660], [728]],
      // Dead when her family is told.
      ['scarlett', [667, 667], [742, 742]],
      ['kyros', [675], [742]],
    ],
    'yonta-maria-grand-fleet': [['orlumbus', [665], [733]]],
    // The chapters name the crew where he dies.
    'barrels-pirates': [
      ['diez-barrels', [704, 706], [767, 767]],
      ['x-drake', [706, 706], [767, 767]],
    ],
    'xxx-gym-alliance': [
      ['ideo', [744], [799]],
      ['abdullah', [744], [799]],
      ['jeet', [744], [799]],
      ['blue-gilly', [744], [799]],
    ],
    'new-giant-warrior-pirates': [
      ['hajrudin', [1159], [896]],
      // On a cover; the anime's episode does not name her with the crew.
      ['gerd', [1161], [901]],
      ['road', [1159], [1129]],
      ['goldberg', [1161], [1131]],
      ['stansen', [1165], [1135]],
    ],
    'straw-hat-grand-fleet': IN_THE_FLEET,
    'donquixote-pirates': [
      ['dellinger', [635, 736], [711, 793]],
      ['lao-g', [635, 736], [711, 793]],
      ['kyuin', [692, 736], [755, 793]],
      ['monet', [618, 620], [692, 694]],
      ['vergo', [618, 624], [692, 698]],
      // The boy of the flashback, from its first scene to its last.
      ['trafalgar-law', [700, 706], [761, 767]],
    ],
    'punk-hazard-laboratory': [
      ['brownbeard', [589, 600], [664, 674]],
      ['smiley', [594, 602], [673, 676]],
    ],
    'world-nobles': [['donquixote-homing', [702, 702], [763, 763]]],
    'tontatta': [['wicca', [641], [711]]],
    'revolutionary-army': [['hack', [679], [744]]],
    'kozuki-family': [
      ['kinemon', [767], [816]],
      ['kanjuro', [768, 977], [817, 974]],
    ],
    'nine-red-scabbards': [['kinemon', [927], [932]]],
    'kurozumi-family': [['kanjuro', [977, 1055], [974, 1030]]],
    'buggys-delivery': [
      ['hajrudin', [752, 752], [803, 803]],
      ['gerd', [1161, 1161], [901, 901]],
      ['road', [1159, 1159], [1129, 1129]],
      ['goldberg', [1161, 1161], [1131, 1131]],
      ['stansen', [1165, 1165], [1135, 1135]],
    ],
    'marines': [['diez-barrels', [704, 704], [765, 765]]],
  },
  redrawn: {
    'barto-club': [[650, 720]],
    'riku-family': [[740, 796]],
    'yonta-maria-grand-fleet': [[745, 800]],
    // On a cover: the anime's episode only orders it.
    'new-giant-warrior-pirates': [[1159, 919]],
  },
}
