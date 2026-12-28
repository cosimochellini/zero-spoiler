import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The factions' drawings (#2024). A house is drawn by its sigil, on a heater
 * shield seen a little from the side, its far edge hatched; the show's sigil
 * where it differs from the books'. A sworn body is drawn by the cloak its
 * brothers take: the black, the white and the gold. The other bodies are
 * drawn by the object the story knows them by. Each was drawn by eye from
 * the Game of Thrones Wiki's and the Ice and Fire Wiki's descriptions; no
 * frame was viewed. No face and no lettering.
 */

/** The shield every house's sigil is drawn on, and its shadow. */
const SHIELD: Stroke[] = [
  { d: 'M32 34 Q75 28 118 34 V90 Q118 134 75 160 Q32 134 32 90 Z' },
  { d: 'M118 34 L126 39 V92 Q126 138 80 164 L75 160', role: 'soft' },
  {
    d: 'M121 52 l3 2 M121 72 l3 2 M121 92 l3 2 M118 112 l3 2 M110 132 l3 2',
    role: 'ambient',
  },
  shadow(78, 180, 40),
]

export const FACTION_DRAWINGS = {
  // The black cloak of a sworn brother, its hood up and dark inside, the fur
  // across its shoulders in tint: what the three rangers wear in the
  // prologue, episode 1 / chapter 1. The cloth falls in hatched folds.
  'nights-watch': [
    { d: 'M58 56 Q60 30 80 26 Q100 30 102 56 Q100 70 80 74 Q60 70 58 56 Z' },
    {
      d: 'M66 58 Q68 40 80 38 Q92 40 94 58 Q90 66 80 68 Q70 66 66 58 Z',
      role: 'soft',
    },
    {
      d: 'M70 56 l6 -8 M74 60 l8 -12 M80 62 l8 -12 M86 62 l4 -6',
      role: 'ambient',
    },
    {
      d: 'M58 64 Q46 72 44 84 Q56 80 62 86 Q66 78 72 84 Q76 76 80 84 Q84 76 88 84 Q94 78 98 86 Q104 80 116 84 Q114 72 102 64',
      role: 'accent',
    },
    { d: 'M44 84 L34 150 Q80 160 126 150 L116 84' },
    {
      d: 'M54 92 L48 148 M68 92 L64 152 M92 92 L96 152 M106 92 L112 148',
      role: 'soft',
    },
    {
      d: 'M40 110 l6 -6 M38 126 l7 -7 M37 142 l8 -8 M120 112 l4 -4 M122 128 l4 -4',
      role: 'ambient',
    },
    shadow(80, 170, 48),
  ],
  // The white cloak of a knight of the Kingsguard, open at the front, its
  // two clasps and their chain in tint: what Jaime Lannister wears when the
  // king's party reaches Winterfell, episode 1 / chapter 5.
  'kingsguard': [
    {
      d: 'M68 38 Q80 46 92 38 Q112 40 122 58 Q126 104 132 150 Q106 158 80 152 Q54 158 28 150 Q34 104 38 58 Q48 40 68 38 Z',
    },
    {
      d: `${circle(72, 48, 4)} ${circle(88, 48, 4)} M76 48 H84`,
      role: 'accent',
    },
    { d: 'M74 52 L70 150 M86 52 L90 150' },
    { d: 'M52 64 Q48 110 44 150 M108 64 Q112 110 116 150', role: 'soft' },
    shadow(80, 170, 50),
  ],
  // The direwolf's head in profile, its ears up and its ruff ragged, the
  // sigil Jon reads in the pups the Starks find, episode 1 / chapter 2.
  'house-stark': [
    ...SHIELD,
    {
      d: 'M62 132 Q60 118 56 110 L42 106 Q38 100 44 98 L54 97 L40 90 Q36 84 42 82 Q56 80 66 72 L70 54 L78 68 L86 48 L90 66 Q106 76 106 96 Q106 116 96 132',
      role: 'accent',
    },
    {
      d: 'M96 132 L100 124 L102 130 L106 120 M78 76 Q86 80 90 90',
      role: 'soft',
    },
    { d: 'M54 97 L62 99', role: 'soft' },
  ],
  // The lion standing on its hind legs, its forepaws raised and its tail
  // curled up behind; the mane is the tint. The sigil of the queen's family,
  // whose brothers ride north with the king, episode 1 / chapter 3.
  'house-lannister': [
    ...SHIELD,
    {
      d: 'M58 44 L63 52 L68 43 L70 53 L79 51 L75 59 L83 63 L75 67 L79 75 L69 72 L65 81 L60 73 L51 75 L55 66 L47 62 L55 58 L50 49 Z',
      role: 'accent',
    },
    {
      d: 'M70 76 Q84 82 90 96 Q96 110 90 120 L98 132 L100 142 L90 142 L88 132 L80 124 L74 132 L72 142 L62 142 L64 130 Q66 118 70 110 Q64 100 64 88',
    },
    {
      d: 'M60 80 L50 76 L46 68 L42 72 L46 80 L60 88 M64 94 L52 96 L46 92 L44 98 L52 102 L66 102',
      role: 'soft',
    },
    { d: 'M92 112 Q110 108 108 88 Q106 76 114 70 q4 -2 6 2 q-4 0 -4 4' },
  ],
  // The stag rearing on its hind legs, its antlers spread, the crown above
  // its head in tint: the king's sigil, on his banners from episode 1 /
  // chapter 2.
  'house-baratheon': [
    ...SHIELD,
    { d: 'M50 48 L52 38 L57 44 L62 36 L67 44 L72 38 L74 48 Z', role: 'accent' },
    {
      d: 'M56 54 Q48 46 42 36 M48 46 L40 46 M68 52 Q76 44 80 34 M75 44 L84 44',
    },
    {
      d: 'M56 54 L44 64 L48 70 L60 64 Q62 76 70 86 Q84 94 92 100 Q100 110 96 122 L102 142 L94 142 L90 126 L82 116 L76 128 L74 142 L66 142 L70 124 Q68 104 66 96',
    },
    {
      d: 'M66 86 L54 88 L48 82 M68 96 L56 102 L52 96 M94 104 l8 -6',
      role: 'soft',
    },
  ],
  // The three-headed dragon, its three necks rising from one body in tint,
  // its wings spread low and its tail curled: the sigil Viserys claims the
  // throne under, episode 1 / chapter 4.
  'house-targaryen': [
    ...SHIELD,
    {
      d: 'M70 98 Q56 92 54 76 Q52 64 46 60 L38 62 L42 55 L50 54 M76 96 Q72 78 76 64 Q78 56 74 50 L68 44 L76 42 L82 48 M82 98 Q96 92 98 76 Q100 64 106 60 L114 62 L110 55 L102 54',
      role: 'accent',
    },
    {
      d: 'M68 102 Q52 96 38 104 L44 108 L46 116 L54 110 L58 120 L64 110 L70 112 M84 102 Q100 96 114 104 L108 108 L106 116 L98 110 L94 120 L88 110 L82 112',
    },
    {
      d: 'M68 102 Q64 118 76 124 Q88 118 84 102 M76 124 Q72 136 82 140 Q92 140 90 130',
      role: 'soft',
    },
    { d: 'M46 104 L58 110 M106 104 L94 110', role: 'ambient' },
  ],
  // The kraken, its mantle in tint and its arms hanging and curling below:
  // the sigil of the house of Theon, Eddard's ward, from episode 1 /
  // chapter 2.
  'house-greyjoy': [
    ...SHIELD,
    {
      d: 'M60 76 Q60 50 76 48 Q92 50 92 76 Q92 86 76 88 Q60 86 60 76 Z',
      role: 'accent',
    },
    {
      d: 'M62 84 Q50 100 58 112 Q66 122 54 132 M70 88 Q64 108 72 124 Q78 134 70 142 M82 88 Q88 108 80 124 Q74 134 82 142 M90 84 Q102 100 94 112 Q86 122 98 132',
    },
    { d: 'M64 86 Q42 92 44 112 M88 86 Q110 92 108 112', role: 'soft' },
  ],
  // The trout leaping over the waves of the field, the fish in tint: the
  // sigil of Catelyn's own family, from episode 9 / chapter 8.
  'house-tully': [
    ...SHIELD,
    {
      d: 'M44 112 Q56 70 92 64 Q104 62 110 70 Q104 76 92 78 Q66 84 56 116 Z',
      role: 'accent',
    },
    { d: 'M44 112 L36 120 L48 122 M52 118 L46 128 L58 124', role: 'soft' },
    { d: 'M70 78 L74 70 L80 76 M66 96 L60 100 M84 70 Q86 76 84 78' },
    { d: 'M40 140 q8 -4 16 0 t16 0 t16 0 t16 0', role: 'ambient' },
  ],
  // The falcon flying with its wings raised and its tail fanned, under a
  // crescent moon in tint: the sigil of the Vale's house, from episode 5 /
  // chapter 5.
  'house-arryn': [
    ...SHIELD,
    { d: 'M84 40 A16 16 0 1 0 98 64 A12 12 0 1 1 84 40 Z', role: 'accent' },
    {
      d: 'M76 78 Q70 74 66 78 L62 80 L68 84 Q72 88 72 96 Q60 90 50 74 Q46 66 46 58 Q56 70 64 72 M72 96 Q84 90 96 74 Q100 66 100 58 Q92 70 82 74 Q78 76 76 78',
    },
    {
      d: 'M72 96 Q70 108 72 116 L64 130 L76 124 L88 130 L80 116 Q82 108 80 96',
      role: 'soft',
    },
  ],
  // The rose on its stem, two leaves below, its heart in tint: the sigil of
  // the Reach's house, from episode 5 / chapter 4.
  'house-tyrell': [
    ...SHIELD,
    { d: circle(75, 70, 8), role: 'accent' },
    {
      d: 'M67 70 Q60 58 72 54 Q86 50 88 64 Q92 78 78 84 Q62 88 58 74 Q54 58 66 50',
    },
    { d: 'M58 74 Q50 92 68 98 Q90 102 96 82 Q100 66 88 56', role: 'soft' },
    {
      d: 'M75 100 Q72 122 76 146 M74 118 Q60 112 54 120 Q64 128 74 124 M76 128 Q90 120 96 128 Q86 136 77 132',
    },
  ],
  // The sun and its rays, pierced by a spear in tint: the sigil of the house
  // that rules Dorne, from episode 13 / chapter 94.
  'house-martell': [
    ...SHIELD,
    { d: circle(75, 86, 16) },
    {
      d: 'M75 62 V54 M92 69 L98 63 M99 86 H107 M92 103 L98 109 M75 110 V118 M58 103 L52 109 M51 86 H43 M58 69 L52 63',
      role: 'soft',
    },
    { d: 'M44 136 L106 44 M106 44 L98 46 M106 44 L104 52', role: 'accent' },
  ],
  // The flayed man, hung head down on a cross, the man in tint and no face
  // on him: the sigil of Roose Bolton's house, from episode 14 / chapter 54.
  'house-bolton': [
    ...SHIELD,
    { d: 'M50 52 L100 140 M100 52 L50 140' },
    {
      d: 'M75 104 L75 76 M75 104 L60 128 M75 104 L90 128 M75 80 L56 66 M75 80 L94 66 M75 76 Q70 70 75 64 Q80 70 75 76',
      role: 'accent',
    },
    { d: 'M68 90 H82 M70 96 H80', role: 'soft' },
  ],
  // The two towers and the bridge between them, the bridge in tint: the
  // Twins, the castle that gives Walder Frey's house its sigil, from episode
  // 9 / chapter 60.
  'house-frey': [
    ...SHIELD,
    {
      d: 'M44 140 V64 L40 64 V54 H46 V58 H52 V54 H58 V58 H64 V54 H70 V64 H66 V140',
    },
    {
      d: 'M84 140 V64 H80 V54 H86 V58 H92 V54 H98 V58 H104 V54 H110 V64 H106 V140',
      role: 'soft',
    },
    { d: 'M66 96 Q75 84 84 96 M66 104 H84', role: 'accent' },
    { d: 'M50 80 h10 M90 80 h10 M52 112 v8 M94 112 v8', role: 'ambient' },
  ],
  // The gold cloak of the City Watch, its collar in tint, beside the spear
  // its men carry, from episode 3 / chapter 19. The far side of the cloth is
  // hatched.
  'city-watch': [
    {
      d: 'M56 36 Q72 44 88 36 Q102 40 108 52 Q112 100 118 150 Q96 158 72 152 Q50 158 30 150 Q36 100 40 52 Q46 40 56 36 Z',
    },
    { d: 'M40 52 Q46 60 56 58 Q72 66 88 58 Q100 60 108 52', role: 'accent' },
    {
      d: 'M58 64 Q54 110 50 154 M72 66 Q72 110 70 154 M88 64 Q92 110 96 154',
      role: 'soft',
    },
    { d: 'M130 24 V166 M130 24 L125 34 L130 44 L135 34 Z' },
    {
      d: 'M102 70 l6 -4 M104 90 l7 -5 M106 110 l7 -5 M108 130 l7 -5',
      role: 'ambient',
    },
    shadow(80, 170, 50),
  ],
  // A stack of coins and one more stood on its edge, its rim in tint: the
  // debt the crown owes the bank of Braavos, episode 23 / chapter 243.
  'iron-bank': [
    { d: `${ellipse(70, 140, 34, 10)} M36 140 V150 Q70 166 104 150 V140` },
    {
      d: `${ellipse(70, 126, 34, 10)} M36 126 V136 M104 126 V136`,
      role: 'soft',
    },
    { d: `${ellipse(70, 112, 34, 10)} M36 112 V122 M104 112 V122` },
    {
      d: 'M96 40 a30 34 0 1 0 0.1 0 M96 52 a18 22 0 1 0 0.1 0',
      role: 'accent',
    },
    { d: 'M118 46 a30 34 0 0 1 4 44 Q118 106 96 108' },
    { d: 'M120 56 l4 2 M122 70 l4 1 M120 86 l4 0', role: 'ambient' },
    shadow(72, 170, 42),
  ],
  // The weapons of Oberyn's daughters as the show arms them: Obara's spear,
  // Nymeria's whip in tint and Tyene's dagger, from episode 42 / chapter
  // 228. No snake: the drawing is no pun on the name.
  'sand-snakes': [
    { d: 'M30 156 L120 32 M120 32 L110 34 L116 40 Z M120 32 L118 44' },
    {
      d: 'M44 40 Q70 50 64 80 Q58 110 88 120 Q118 128 112 152',
      role: 'accent',
    },
    { d: 'M38 36 L50 44 M40 46 L48 34', role: 'soft' },
    { d: 'M78 150 L120 108 M116 104 L124 112 M82 146 l-6 6' },
    shadow(80, 170, 46),
  ],
  // The seven-pointed star of the Faith on a shield, the star in tint: the
  // armed orders Cersei offers to restore, episode 44 / chapter 254.
  'faith-militant': [
    ...SHIELD,
    {
      d: 'M75 56 L81.9 75.6 L101.6 68.8 L90.6 86.4 L108.1 97.6 L87.5 100 L89.8 120.6 L75 106 L60.2 120.6 L62.5 100 L41.9 97.6 L59.4 86.4 L48.4 68.8 L68.1 75.6 Z',
      role: 'accent',
    },
    {
      d: 'M75 80 L77.2 85.5 L82.8 83.8 L79.9 88.9 L84.7 92.2 L78.9 93.1 L79.3 99 L75 95 L70.7 99 L71.1 93.1 L65.3 92.2 L70.1 88.9 L67.2 83.8 L72.8 85.5 Z',
      role: 'soft',
    },
    { d: 'M75 56 V80 M75 100 V124', role: 'ambient' },
  ],
  // A gilded skull on a spear, the skull in tint, as the books' company
  // carries its captains': named from episode 64 / chapter 239.
  'golden-company': [
    { d: 'M80 70 V170' },
    {
      d: 'M62 46 Q62 24 80 22 Q98 24 98 46 Q98 58 92 62 V70 H68 V62 Q62 58 62 46 Z',
      role: 'accent',
    },
    { d: `${circle(72, 44, 5)} ${circle(88, 44, 5)}`, role: 'soft' },
    { d: 'M74 62 V70 M80 62 V70 M86 62 V70', role: 'soft' },
    { d: 'M70 170 H90' },
    shadow(80, 176, 24),
  ],
} satisfies Record<string, Stroke[]>
