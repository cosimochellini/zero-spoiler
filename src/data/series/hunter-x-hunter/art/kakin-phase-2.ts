import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * A head and shoulders from behind tipped onto the floor, head to the
 * left: how a guard or servant drawn from behind lies once killed.
 */
export const FALLEN =
  'translate(80 136) rotate(-90) scale(0.7) translate(-80 -116)'

/**
 * A record's object made small and set at the foot of the box, so what
 * the story shows beside it (a Guardian Spirit Beast, an ability) fits
 * above it.
 */
export const BESIDE_THE_BEAST =
  'translate(80 196) scale(0.56) translate(-80 -196)'

/** The back of a head, down to the nape, under its hair. */
export const SKULL = 'M58 106 C54 74 64 56 80 56 C96 56 106 74 102 106'

/**
 * The back of a head seen a little from its left, down to the nape: the
 * near side fuller, the far side turning away.
 */
export const TURNED_SKULL = 'M50 104 C44 70 58 46 80 46 C102 46 112 66 108 104'

/** The near ear of the same head, from behind. */
export const TURNED_EAR = 'M49 78 C40 74 36 90 47 96'

/**
 * The neck and shoulders under the same head: the near shoulder wider, the
 * far one hatched where it turns away.
 */
export const TURNED_BACK: Stroke[] = [
  { d: 'M58 104 L58 122 M98 108 L100 124' },
  { d: 'M16 180 C18 146 36 128 58 122 M138 180 C138 150 124 132 100 124' },
  { d: 'M118 148 l8 -6 M124 162 l8 -6 M128 176 l7 -5', role: 'ambient' },
]

/** The same neck and shoulders standing, with the shadow they throw. */
export const TURNED_BODY: Stroke[] = [...TURNED_BACK, shadow(78, 188, 58)]

/** A suit's collar round the back of the same neck. */
export const TURNED_COLLAR = 'M58 122 Q78 132 100 124'

/** The collar of a servant's robe round the back of the same neck. */
export const ROBE_COLLAR =
  'M56 122 C64 134 94 134 102 124 L98 116 C90 126 68 126 60 116 Z'

/** The pinion, Halkenburg's mark, in tint: a quill with its barbs. */
export const PINION: Stroke = {
  d: 'M68 148 C72 136 82 124 94 116 M74 136 l-5 -5 M79 130 l-4 -6 M85 124 l-2 -6 M77 136 l6 2 M83 129 l6 1 M89 123 l5 0',
  role: 'accent',
}

/**
 * The back of a left hand held up in 3/4, fingers together, the thumb's
 * side of the hand turning away and hatched, and the pinion marked on it in
 * tint: the mark Halkenburg's guards find on the backs of their hands.
 */
export const PINION_HAND: Stroke[] = [
  {
    d: 'M62 172 C58 152 56 132 56 112 V74 Q56 68 61.5 68 Q67 68 67 74 M67 74 V56 Q67 50 73 50 Q79 50 79 56 M79 56 V48 Q79 42 85 42 Q91 42 91 48 V56 Q91 50 97 50 Q103 50 103 56 V104',
  },
  {
    d: 'M103 56 Q108 56 108 62 V108 C116 108 124 102 128 96 Q132 90 136 94 Q139 98 134 106 C126 122 114 140 104 152 L100 172',
  },
  PINION,
  { d: 'M67 74 V100 M79 56 V98 M91 56 V98', role: 'soft' },
  {
    d: 'M58 106 q4 -3 9 0 M68 104 q5 -3 10 0 M80 102 q5 -3 10 0 M92 104 q5 -3 10 0',
    role: 'soft',
  },
  { d: 'M103 70 l5 -4 M103 84 l5 -4 M103 98 l5 -4', role: 'ambient' },
]

/**
 * Longhi's head from behind and a little to her left: the fair hair combed
 * back to the tie at her nape, in tint, and the long ponytail falling from
 * it over her shoulder blade, down the back of her black suit.
 */
const LONGHI: Stroke[] = [
  { d: TURNED_SKULL },
  {
    d: 'M58 62 C68 76 74 88 76 96 M80 48 C80 70 82 84 84 96 M104 64 C98 78 94 88 90 96',
    role: 'soft',
  },
  { d: 'M74 96 Q83 102 92 96 M74 103 Q83 109 92 103', role: 'accent' },
  {
    d: 'M76 106 C70 128 62 150 58 172 M90 106 C90 130 82 154 70 176 M58 172 L62 182 L70 176',
  },
  { d: 'M83 110 C80 132 74 152 64 174', role: 'soft' },
  { d: 'M104 70 l5 -4 M106 84 l5 -4 M104 98 l5 -4', role: 'ambient' },
  { d: TURNED_COLLAR, role: 'soft' },
  ...TURNED_BODY,
]

/**
 * Furykov's head from behind and a little to his left: the short fair hair,
 * its outline in tint, the dark beard along his jaw just showing below the
 * ear, over the collar of his Kakin army zipper jacket.
 */
const FURYKOV: Stroke[] = [
  { d: 'M50 94 C44 62 58 44 80 44 C102 44 112 64 108 98', role: 'accent' },
  {
    d: 'M50 94 L56 99 L62 96 L68 101 L74 98 L80 102 L86 99 L92 102 L98 99 L104 101 L108 98',
    role: 'soft',
  },
  {
    d: 'M60 62 l4 -5 M70 54 l4 -5 M82 52 l4 -5 M94 56 l4 -5 M64 78 l4 -5 M78 72 l4 -5 M92 74 l4 -5',
    role: 'soft',
  },
  { d: 'M50 76 C41 72 37 88 48 94' },
  { d: 'M48 94 C44 106 48 116 58 120' },
  { d: 'M47 100 l4 -3 M48 108 l5 -3 M52 115 l5 -3', role: 'ambient' },
  { d: 'M104 72 l5 -4 M106 86 l5 -4', role: 'ambient' },
  { d: 'M56 114 C66 126 92 128 102 116 M56 122 C66 134 92 136 102 124' },
  ...TURNED_BODY,
]

/**
 * Vincent's knife lying in 3/4: the blade with its two faces, the guard,
 * and the grip in tint.
 */
const VINCENT_KNIFE: Stroke[] = [
  { d: 'M10 150 L80 124 L84 136 L20 156 Q8 158 10 150 Z' },
  { d: 'M14 152 L82 130', role: 'soft' },
  { d: 'M78 118 L86 115 L92 137 L84 140 Z M86 115 L90 113 L96 135 L92 137' },
  {
    d: 'M90 121 L116 112 Q124 110 125 116 Q126 122 118 124 L94 132',
    role: 'accent',
  },
  { d: 'M100 120 l2 6 M108 117 l2 6', role: 'soft' },
]

/**
 * The stoppered vial of poison Vincent shows to frame the attendant he
 * killed, standing.
 */
const VINCENT_VIAL: Stroke[] = [
  { d: `${ellipse(138, 98, 7, 2.5)} M131 98 V106 Q138 110 145 106 V98` },
  { d: 'M133 107 V138 Q138 148 143 138 V107' },
  { d: 'M133 124 Q138 127 143 124', role: 'soft' },
  { d: 'M140 128 l3 -2 M140 136 l3 -2', role: 'ambient' },
]

/**
 * Kurapika's white tape line across the floor of the Nen class, its two
 * edges, broken where Myuhan's shoe stands on it.
 */
const MYUHAN_TAPE: Stroke = {
  d: 'M4 150 L44 147 M140 140 L156 139 M4 160 L40 157 M144 149 L156 148',
  role: 'soft',
}

/**
 * Myuhan's shoe in 3/4, toe to the right: the opening, the laces, the sole
 * and heel under it, the side turning away hatched, and the seam of the toe
 * in tint.
 */
const MYUHAN_SHOE: Stroke[] = [
  {
    d: 'M46 140 V124 C46 116 50 110 58 110 L84 114 C100 118 122 124 134 130 C144 135 146 146 136 148 L60 146 C52 146 46 144 46 140 Z',
  },
  {
    d: 'M44 140 C44 150 50 154 58 154 L136 156 C146 156 150 150 146 144 M46 148 V158 H62 V154',
    role: 'soft',
  },
  { d: 'M50 116 C56 108 78 110 86 118 C76 122 58 122 50 116 Z', role: 'soft' },
  { d: 'M116 124 C112 132 114 142 120 147', role: 'accent' },
  { d: 'M90 118 l3 6 M96 120 l3 6 M102 122 l3 6', role: 'soft' },
  {
    d: 'M54 140 l10 -8 M66 144 l14 -12 M80 146 l14 -12 M94 146 l12 -10',
    role: 'ambient',
  },
]

/** The roll of tape Kurapika drops, lying on the floor. */
const MYUHAN_ROLL: Stroke[] = [
  { d: `${ellipse(28, 176, 14, 6)} ${ellipse(28, 176, 6, 3)}` },
  { d: 'M14 176 V182 C14 188 42 188 42 182 V176', role: 'soft' },
]

/**
 * Sayird's medium-length fair hair from behind and a little to his left,
 * its outline in tint, parted on the near side and falling over his ears
 * to the collar of his black suit, where the ends turn out. The turn of the
 * ends is a convention.
 */
const SAYIRD: Stroke[] = [
  {
    d: 'M54 112 C44 72 56 46 80 46 C104 46 116 72 106 114 C110 120 114 120 118 116 M54 112 C48 120 40 120 34 114 C42 116 46 116 50 118 L58 114 L66 120 L74 115 L82 121 L90 115 L98 120 L104 116 L106 114',
    role: 'accent',
  },
  {
    d: 'M70 48 C62 64 60 88 62 112 M70 48 C76 66 80 90 82 116 M70 48 C88 56 98 80 98 114',
    role: 'soft',
  },
  { d: 'M106 72 l5 -4 M108 86 l5 -4 M108 100 l5 -4', role: 'ambient' },
  { d: 'M60 118 V124 M100 118 V124' },
  { d: TURNED_COLLAR, role: 'soft' },
  ...TURNED_BACK.slice(1),
  shadow(78, 188, 58),
]

/**
 * The miniature of a Guardian Spirit Beast sitting on Sayird's far
 * shoulder: the plump body, the large ears, the stubby arms, the heart on
 * its belly and the mouse-like tail. Its face is not drawn.
 */
const SAYIRD_BEAST: Stroke[] = [
  {
    d: 'M114 128 C108 114 112 98 124 96 C136 98 140 114 134 128 C130 132 118 132 114 128 Z',
  },
  { d: 'M116 102 C110 90 118 86 120 97 M132 102 C138 90 130 86 128 97' },
  {
    d: 'M121 114 C120 110 124 110 124 113 C124 110 128 110 127 114 L124 118 Z M114 118 C110 118 109 122 112 123 M134 118 C138 118 139 122 136 123',
    role: 'soft',
  },
  { d: 'M134 126 C144 128 150 120 146 112', role: 'soft' },
]

/** The sheet and pen Longhi makes of aura, chapter 401. */
export const MOONLIGHT_ACT: Stroke[] = [
  { d: 'M26 30 L108 16 L124 88 L42 102 Z' },
  { d: 'M42 102 L44 108 L126 94 L124 88', role: 'soft' },
  { d: 'M56 84 L112 74', role: 'soft' },
  { d: 'M120 30 L146 92 L142 98 L138 88 L114 34 Z M138 88 L142 98' },
  {
    d: 'M16 24 q-6 8 0 16 M134 14 q8 4 8 14 M150 62 q6 8 2 16 M30 112 q8 6 16 4',
    role: 'ambient',
  },
]

/** The tree on Furykov’s laptop, chapter 415. */
export const COMBO_MASTER: Stroke[] = [
  { d: 'M34 20 L126 20 L122 92 L38 92 Z' },
  { d: 'M30 96 H130 L126 102 H34 Z', role: 'soft' },
  {
    d: 'M80 82 V62 M80 70 l-8 -6 M80 66 l8 -6 M80 82 l-8 6 M80 82 l8 6 M80 64 C64 64 56 54 60 46 C58 36 70 30 80 32 C90 30 102 36 100 46 C104 54 96 64 80 64',
    role: 'accent',
  },
  { d: 'M110 30 l8 -6 M112 50 l8 -6 M112 70 l8 -6', role: 'ambient' },
]

export const KAKIN_PHASE_2_DRAWINGS = {
  // The Black Whale 1 at sea among small boats, as Kakin presents it in
  // chapter 342: a black hull shaped like a whale, hatched, its toothed bow in
  // tint, the decks in the opening on its back and a fin in the water. The
  // whale's eye is left out.
  'black-whale': [
    { d: 'M-4 46 H164', role: 'ambient' },
    {
      d: 'M4 45 C-1.9 45 -1.1 37.4 6.6 38.2 C7.4 29.7 20.2 28.9 21.8 37.4 C27.8 34 32.1 39.1 30.4 40.8 C34.6 40.8 34.6 45 31.2 45 Z M122 45 C116.1 45 116.9 37.4 124.6 38.2 C125.4 29.7 138.2 28.9 139.9 37.4 C145.8 34 150.1 39.1 148.4 40.8 C152.6 40.8 152.6 45 149.2 45 Z',
      role: 'soft',
    },
    { d: 'M80 64 V50 H88 V42 H96 V64 M96 52 H106 V66 M92 42 V32' },
    {
      d: 'M4 138 C0 116 6 96 24 82 C44 66 78 60 106 68 C132 76 150 98 157 126 C158 134 156 138 152 142 H10 C6 142 5 140 4 138 Z',
    },
    { d: 'M56 76 C66 67 106 68 116 79 C106 88 66 86 56 76 Z' },
    {
      d: 'M68 78 V71 H76 V80 M82 81 V70 H92 V82 M98 81 V73 H106 V80',
      role: 'soft',
    },
    {
      d: 'M3 122 C7 109 14 105 22 107 C36 111 48 122 66 126 C64 134 60 138 54 142 M3 128 C20 124 40 128 63 134 M14 107 V141 M23 107.500 V141 M32 111 V141 M41 116 V141 M50 121 V141',
      role: 'accent',
    },
    {
      d: 'M30 100 l16 -15 M38 104 l22 -20 M46 110 l24 -22 M56 114 l26 -24 M66 118 l30 -28 M76 122 l34 -32 M84 128 l38 -35 M92 134 l38 -35 M104 137 l32 -30 M118 138 l24 -23 M132 138 l15 -14',
      role: 'ambient',
    },
    { d: 'M108 144 L122 156 H138 L130 144' },
    {
      d: 'M-2 150 Q8 145 18 150 Q28 155 38 150 Q48 145 58 150 Q68 155 78 150 Q88 145 98 150 M142 150 Q152 145 162 150',
      role: 'ambient',
    },
    { d: 'M20 170 H34 L31 175 H23 Z M27 170 V162 L32 168', role: 'soft' },
    { d: 'M112 176 H126 L123 181 H115 Z M119 176 V168 L124 174', role: 'soft' },
    { d: 'M66 184 H80 L77 189 H69 Z M73 184 V176 L78 182', role: 'soft' },
    {
      d: 'M-4 164 Q4 160 12 164 M42 168 Q52 163 62 168 M134 166 Q144 161 156 166 M86 174 Q94 170 102 174 M34 186 Q42 182 50 186',
      role: 'ambient',
    },
  ],

  // Tokarine's dark bob from behind and a little to her left, the top dyed
  // lighter in tint, the two locks pointing out to the sides and the earring
  // under the near one: the transport Hunter of chapter 359.
  'tokarine': [
    { d: 'M48 104 C42 68 58 44 80 44 C104 44 114 66 110 104 Z' },
    { d: 'M58 62 C66 46 98 46 106 62 C96 70 68 70 58 62 Z', role: 'accent' },
    { d: 'M48 102 L30 112 M110 102 L122 106' },
    { d: circle(44, 114, 4), role: 'soft' },
    {
      d: 'M56 82 l8 -6 M54 96 l12 -9 M62 104 l14 -11 M80 104 l14 -11 M96 102 l12 -9 M100 86 l8 -6',
      role: 'ambient',
    },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Vincent's knife and the stoppered vial of poison standing beside it: he
  // kills an attendant with the knife and shows the vial to frame her,
  // chapter 363.
  'vincent': [...VINCENT_KNIFE, ...VINCENT_VIAL, shadow(80, 166, 64)],

  // Barrigen's shirt collar and tie under his black suit, a white snake
  // coiled round the collar: the snakes that drain his blood in the Nen
  // class where he is named, chapter 370. The tie is in tint.
  'barrigen': [
    { d: 'M44 64 L68 56 L80 78 L92 56 L116 64 L124 160 H36 Z' },
    { d: 'M68 56 L72 72 L80 78 L88 72 L92 56', role: 'soft' },
    {
      d: 'M76 78 H84 L83 86 H77 Z M77 86 L71 144 L80 154 L89 144 L83 86',
      role: 'accent',
    },
    { d: 'M64 60 C60 44 100 44 96 60 C94 70 66 70 64 60' },
    {
      d: 'M96 60 C104 66 110 62 112 54 M64 60 C58 70 56 82 60 90',
      role: 'soft',
    },
    {
      d: 'M44 90 l10 -6 M42 106 l12 -7 M40 122 l14 -8 M106 90 l10 6 M106 106 l12 7 M106 122 l14 8',
      role: 'ambient',
    },
    shadow(80, 170, 50),
  ],

  // The chest of Belerainte's black suit in 3/4, the capital H on its top
  // left in tint, the lapels and collar, the far side hatched: the Hunter
  // guard who tells Kurapika's class he already uses Nen, chapter 370.
  'belerainte': [
    {
      d: 'M58 40 L30 54 C22 90 20 140 22 184 M96 38 L136 56 C144 96 146 140 146 184',
    },
    { d: 'M58 40 Q76 32 96 38', role: 'soft' },
    {
      d: 'M58 40 L48 62 L58 70 L50 82 L76 150 M96 38 L104 60 L94 70 L104 84 L76 150',
    },
    {
      d: 'M108 94 L110 120 M126 92 L128 118 M109 107 L127 105',
      role: 'accent',
    },
    { d: 'M48 62 L58 70 M104 60 L94 70', role: 'soft' },
    {
      d: 'M28 80 l10 -7 M26 100 l12 -8 M24 120 l14 -9 M24 140 l14 -9 M24 160 l14 -9',
      role: 'ambient',
    },
  ],

  // Danjin's shaved head from behind and a little to his left, the tall
  // cylindrical tuft on top in tint, the mutton chop down his jaw below the
  // ear, over the collar of his black suit: Tserriednich's guard, named at
  // the Nen class in chapter 369.
  'danjin': [
    { d: TURNED_SKULL },
    { d: `M74 50 V32 M90 50 V32 ${ellipse(82, 32, 8, 3)}`, role: 'accent' },
    { d: TURNED_EAR },
    { d: 'M47 96 C44 108 48 116 56 120 M53 96 C52 106 54 112 58 116' },
    { d: 'M48 104 l4 -3 M50 112 l5 -3', role: 'ambient' },
    { d: 'M104 66 l5 -4 M106 80 l5 -4 M106 94 l5 -4', role: 'ambient' },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Furykov's short fair hair from behind, the dark beard along his jaw just
  // showing, over the collar of his Kakin army zipper jacket: one of
  // Benjamin's soldiers, chapter 363.
  'furykov': FURYKOV,

  // Illardia's ear-length fair hair from behind and a little to her left,
  // parted in the middle, over the collar of her maid's robe in tint:
  // Fugetsu's maid at the class, chapter 369.
  'illardia': [
    { d: 'M48 94 C42 64 58 44 80 44 C102 44 114 64 110 96' },
    { d: 'M82 44 C80 50 80 56 81 60', role: 'soft' },
    {
      d: 'M48 94 Q53 88 58 94 Q63 88 68 94 M98 96 Q102 90 106 96 Q108 92 110 96',
      role: 'soft',
    },
    {
      d: 'M60 58 C56 72 58 84 58 94 M100 60 C102 72 100 84 100 96',
      role: 'soft',
    },
    { d: 'M58 94 C60 100 60 104 58 108 M98 96 C98 102 98 106 98 110' },
    { d: 'M104 70 l5 -4 M106 84 l5 -4', role: 'ambient' },
    { d: ROBE_COLLAR, role: 'accent' },
    ...TURNED_BODY,
  ],

  // Ladiolus's dark hair from behind and a little to her left, gathered in
  // two buns at the nape, the buns in tint, over the collar of her maid's
  // robe: Fugetsu's other maid at the class, chapter 369.
  'ladiolus': [
    { d: TURNED_SKULL },
    {
      d: `${circle(70, 108, 9)} M76.9 102.3 A8 8 0 1 1 78.3 111.6`,
      role: 'accent',
    },
    { d: 'M64 104 Q70 101 76 104', role: 'soft' },
    { d: 'M56 62 C62 76 66 88 68 99', role: 'soft' },
    {
      d: 'M54 78 l8 -6 M52 92 l10 -8 M68 66 l12 -10 M70 82 l8 -6 M92 62 l10 -8 M96 76 l10 -8 M98 90 l8 -6',
      role: 'ambient',
    },
    { d: ROBE_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Loberry's hand pointing out of the sleeve of her maid's robe, in 3/4,
  // the cuff in tint: she points at a doll nobody else in the class can
  // see, chapter 370.
  'loberry': [
    { d: 'M55 100 L5 155 M81 124 L31 179' },
    {
      d: ellipse(68, 112, 18, 7),
      role: 'accent',
      transform: 'rotate(42 68 112)',
    },
    {
      d: 'M66 104 C78 98 92 94 102 96 L136 92 Q142 92 142 97 Q142 102 136 102 L106 104 C110 106 110 112 104 113 C108 116 107 121 101 121 C104 125 101 129 95 128 L76 124',
    },
    {
      d: 'M80 112 C88 110 96 112 100 116 M102 96 C100 100 102 103 106 104',
      role: 'soft',
    },
    { d: 'M30 132 C36 142 38 152 36 162', role: 'soft' },
    {
      d: 'M44 154 l8 -8 M36 164 l8 -8 M54 142 l8 -8 M62 132 l6 -6',
      role: 'ambient',
    },
  ],

  // Longhi's long fair ponytail from behind, the tie that holds it in tint,
  // down the back of her black suit: Tubeppa's guard at the class, chapter
  // 369.
  'longhi': LONGHI,

  // A letter folded in three, lying in 3/4 with its top fold lifted, that
  // fold in tint: Maor and Longhi agree that a letter is the way to deal
  // with the teacher in secret, chapter 369. The wiki shows no letter, so
  // it is drawn plain, with no seal and nothing written on it.
  'maor': [
    {
      d: 'M35 124 L46 136 L126 116 L115 104 M46 136 L56 148 L136 128 L126 116',
    },
    { d: 'M35 124 L115 104', role: 'accent' },
    { d: 'M35 124 L28 98 L108 78 L115 104' },
    { d: 'M46 136 L126 116', role: 'soft' },
    shadow(84, 162, 56),
  ],

  // Mushaho's head from behind and a little to his left, so the broad,
  // protruding forehead and the prominent chin show in its outline past the
  // ear, the short fair hair in tint, over the collar of his black suit:
  // Salé-salé's guard at the class, chapter 369.
  'mushaho': [
    {
      d: 'M52 48 C42 50 38 60 42 70 C44 74 46 76 48 78 M47 96 C42 104 40 110 44 114 C48 118 54 118 58 116',
    },
    {
      d: 'M52 48 C58 36 72 32 86 34 C104 38 112 60 108 104 M52 48 C56 58 56 70 52 78 M54 98 C70 104 92 106 108 104',
      role: 'accent',
    },
    {
      d: 'M64 46 l4 -4 M78 40 l4 -4 M92 42 l4 -4 M68 60 l4 -4 M84 54 l4 -4 M74 74 l4 -4',
      role: 'soft',
    },
    { d: 'M100 66 l6 -5 M102 80 l6 -5 M100 94 l6 -5', role: 'ambient' },
    { d: TURNED_EAR },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Myuhan's shoe planted across Kurapika's white tape line, the seam of
  // its toe in tint, and the roll of tape Kurapika drops beside it: he steps
  // over the line on purpose to provoke the teacher, chapter 370.
  'myuhan': [MYUHAN_TAPE, ...MYUHAN_SHOE, ...MYUHAN_ROLL, shadow(96, 168, 48)],

  // Satobi's short fair hair from behind and a little to his left, styled
  // into a point at either side above the ears, the points in tint, the far
  // one smaller, over the collar of his black suit: Luzurus's guard at the class,
  // chapter 369.
  'satobi': [
    { d: TURNED_SKULL },
    { d: 'M53 54 L30 54 L48 70 M104 56 L120 56 L108 70', role: 'accent' },
    { d: TURNED_EAR },
    { d: 'M62 54 C68 66 70 80 68 98 M90 50 C94 64 94 82 92 100', role: 'soft' },
    { d: 'M103 80 l6 -5 M102 96 l6 -5', role: 'ambient' },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Shedule's left hand held up, the pinion on its back in tint, and his
  // glasses folded on the table beside it, the far lens hatched: he looks at
  // the mark in chapter 369.
  'shedule': [
    ...moved(PINION_HAND, 'translate(-20 14) scale(0.86)'),
    { d: `${ellipse(118, 166, 12, 7)} ${ellipse(142, 162, 9, 6)}` },
    {
      d: 'M130 165 Q131 160 133 162 M106 164 L102 156 L146 150 L152 156',
      role: 'soft',
    },
    { d: 'M136 164 l4 -3', role: 'ambient' },
    shadow(96, 182, 60),
  ],

  // Tenftory's head from behind and a little to his left: the light Mohawk
  // standing up down the middle in tint, its crest a line of its own, the
  // dark hair at the sides hatched and the arm of his glasses over the near
  // ear: Zhang Lei's guard at the class, chapter 369.
  'tenftory': [
    { d: TURNED_SKULL },
    { d: 'M76 104 C72 82 72 60 84 40 C92 58 94 82 92 104', role: 'accent' },
    { d: 'M84 46 C82 64 82 84 84 104', role: 'soft' },
    {
      d: 'M56 70 l10 -8 M54 86 l14 -11 M58 98 l14 -11 M96 76 l8 -6 M96 92 l10 -8',
      role: 'ambient',
    },
    { d: TURNED_EAR },
    { d: 'M30 74 L48 78 C54 80 54 88 50 94', role: 'soft' },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // The back of Yuhirai's hand reaching up out of the sleeve of his black
  // suit, the same pinion on it in tint, the sleeve's opening an ellipse at
  // the wrist and the sleeve hatched: he calls the mark the resolve
  // Halkenburg always espoused, chapter 369.
  'yuhirai': [
    ...moved(
      PINION_HAND,
      'translate(-16 -32) rotate(60 80 172) translate(80 172) scale(0.8) translate(-80 -172)',
    ),
    { d: ellipse(64, 140, 17, 6), transform: 'rotate(60 64 140)' },
    { d: 'M72 154 L4 194 M56 126 L0 158' },
    {
      d: 'M12 176 l-4 -8 M24 168 l-4 -8 M36 162 l-4 -8 M48 154 l-4 -8',
      role: 'ambient',
    },
  ],

  // Yuri's dark bob from behind and a little to her left, hatched, its cut
  // line seen in perspective, over the collar of her servant's robe in
  // tint: Kacho's maid at the class, chapter 370.
  'yuri': [
    {
      d: 'M46 102 C40 70 56 44 80 44 C104 44 116 66 112 100 M46 102 Q78 114 112 100',
    },
    {
      d: 'M54 70 l12 -9 M52 86 l20 -15 M54 100 l26 -20 M74 106 l26 -20 M94 104 l16 -12 M70 58 l12 -9',
      role: 'ambient',
    },
    { d: ROBE_COLLAR, role: 'accent' },
    ...TURNED_BODY,
  ],

  // Slakka's spiky hair from behind and a little to his left, the spikes
  // fanning out from the crown, fair at the top in tint and dark at the
  // sides, hatched, over the collar of his black suit: Zhang Lei's guard,
  // sent to Woble's quarters in chapter 366.
  'slakka': [
    { d: 'M50 104 C46 90 46 82 50 76 M106 66 C110 78 110 90 108 104' },
    {
      d: 'M50 76 L30 66 L52 62 L36 42 L60 52 L54 28 L70 46 L76 22 L84 44 L96 26 L94 48 L110 38 L102 56 L118 54 L106 66',
      role: 'accent',
    },
    { d: 'M52 72 C66 64 92 60 104 66', role: 'soft' },
    {
      d: 'M54 86 l8 -6 M52 98 l12 -9 M64 102 l10 -8 M98 82 l8 -6 M98 96 l10 -8 M70 80 l8 -6 M84 78 l8 -6',
      role: 'ambient',
    },
    { d: TURNED_EAR },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Woody's head and shoulders from behind, fallen to the bathroom floor,
  // the messy light hair on top of his head in tint, the collar of his black
  // suit: the guard found there with all his blood drained, chapter 359. He
  // is already dead when his record opens, so there is no death stage.
  'woody': [
    ...moved(
      [
        { d: TURNED_SKULL },
        {
          d: 'M54 66 Q50 54 60 56 Q58 42 70 48 Q72 36 82 44 Q90 34 94 48 Q106 44 102 58 Q110 60 106 70',
          role: 'accent',
        },
        {
          d: 'M64 58 l4 8 M78 50 l0 9 M90 52 l-3 8 M98 62 l-4 6',
          role: 'soft',
        },
        { d: TURNED_EAR },
        { d: 'M104 80 l5 -4 M106 94 l5 -4', role: 'ambient' },
        { d: TURNED_COLLAR, role: 'soft' },
        ...TURNED_BACK,
      ],
      FALLEN,
    ),
    { d: 'M4 180 H156', role: 'ambient', dashed: true },
    shadow(80, 186, 50),
  ],

  // Sayird's medium-length fair hair from behind, in tint, falling to the
  // collar of his black suit, and the miniature Guardian Spirit Beast that
  // stays on his shoulder asking whether he is free, chapter 360. It drives
  // him to stab three people.
  'sayird': [...SAYIRD, ...moved(SAYIRD_BEAST, 'translate(12 8)')],

  // Sevanti from the front, the two locks crossing on her forehead and
  // falling either side of her face in tint, the rest of her elaborate hair
  // round them, over her long robes, the far side hatched: the Seventh Queen,
  // chapter 360. No face is drawn.
  'sevanti-hui-guo-rou': [
    {
      d: 'M50 98 C38 62 52 26 80 26 C108 26 122 62 110 98 C106 106 102 110 98 114 M50 98 C54 106 58 110 62 114',
    },
    {
      d: 'M60 40 C72 48 90 60 96 74 C100 86 100 100 98 116 M100 40 C88 48 70 60 64 74 C60 86 60 100 62 116',
      role: 'accent',
    },
    {
      d: 'M66 74 C66 100 72 114 80 116 C88 114 94 100 94 74 M54 50 C48 66 50 82 54 96 M106 50 C112 66 110 82 106 96',
      role: 'soft',
    },
    { d: 'M72 116 V134 M88 116 V134' },
    {
      d: 'M14 190 C16 156 38 138 68 134 L80 150 L92 134 C122 138 144 156 146 190',
    },
    {
      d: 'M68 134 Q80 140 92 134 M50 150 C52 166 52 180 50 190 M110 150 C108 166 108 180 110 190',
      role: 'soft',
    },
    { d: 'M126 156 l8 -6 M132 170 l8 -6 M136 184 l8 -6', role: 'ambient' },
  ],

  // Kurton's short spiky hair from behind and a little to his left, the
  // spikes close round his head in tint, over the collar of his black suit:
  // the Hunter guard Sayird stabs, named in chapter 361. He is already dead
  // when his record opens, so there is no death stage.
  'kurton': [
    { d: TURNED_SKULL },
    {
      d: 'M51 84 L46 76 L52 72 L48 62 L56 60 L54 50 L62 50 L64 40 L71 44 L76 34 L81 42 L88 34 L91 43 L98 38 L99 48 L106 46 L104 56 L111 58 L106 66 L112 72',
      role: 'accent',
    },
    { d: TURNED_EAR },
    { d: 'M104 80 l5 -4 M106 94 l5 -4', role: 'ambient' },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],
} satisfies Drawings

/** The Kakin records of phase 2 whose drawing changes in chapters 340–420 (#1154, #1156, #1158). */
export const kakinPhase2Redrawn: Redrawings = {
  sayird: [
    // The same hair and suit with the beast gone: it crawls out of his ear
    // and escapes into a vent once Kurapika's chain drains his aura, chapter
    // 361. In its place a small insect inside the open lines of a ball of
    // aura: Little Eye, his ability, which Bill describes and Stealth
    // Dolphin names in the same chapter (#2162). Bill says only "an insect",
    // so no kind is drawn. Arrested by the royal army in that chapter, he
    // keeps the drawing.
    {
      episode: 148,
      chapter: 361,
      source: 'chapter',
      value: [
        ...SAYIRD,
        {
          d: `${ellipse(130, 120, 5, 8)} ${circle(130, 108, 3.5)} M127 105 Q122 98 118 98 M133 105 Q138 98 142 98`,
        },
        {
          d: 'M125 116 L117 112 M125 120 L116 122 M125 124 L118 130 M135 116 L143 112 M135 120 L144 122 M135 124 L142 130',
          role: 'soft',
        },
        { d: circle(130, 116, 22), role: 'ambient' },
      ],
    },
  ],
  longhi: [
    // A sheet and a pen made of aura over the same ponytail made small, a
    // line left for the signature and open lines of aura round them: Moonlight
    // Act, the contract ability she shows Kurapika behind closed doors,
    // chapter 401. Nothing is written on the sheet.
    {
      episode: 148,
      chapter: 401,
      source: 'chapter',
      value: [...moved(LONGHI, BESIDE_THE_BEAST), ...MOONLIGHT_ACT],
    },
  ],
  furykov: [
    // An open laptop seen from behind, the great tree on the back of its
    // screen in tint, over the same head made small, its hair now soft:
    // Combo Master, which he conjures in the flashback of chapter 415. The
    // tree is the Kakin tree the wiki names; its drawing is a frame check.
    {
      episode: 148,
      chapter: 415,
      source: 'chapter',
      value: [...moved(softened(FURYKOV), BESIDE_THE_BEAST), ...COMBO_MASTER],
    },
  ],
  vincent: [
    // The same knife dropped on the floor at a sharp angle, the vial still
    // standing stoppered beside it: caught by Kurapika and Bill, he uses the
    // suicide pill hidden in one of his molars, chapter 364. The vial was
    // only his frame-up, so it stays shut.
    {
      episode: 148,
      chapter: 364,
      source: 'chapter',
      value: [
        ...moved(VINCENT_KNIFE, 'rotate(-14 96 140) matrix(-1 0 0 1 164 8)'),
        ...moved(VINCENT_VIAL, 'translate(-112 14)'),
        { d: 'M4 158 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  myuhan: [
    // The same shoe tipped over, sole up, beside the tape line and the roll,
    // and no one in it: Silent Majority kills him in the toilet during the
    // Nen class, chapter 376.
    {
      episode: 148,
      chapter: 376,
      source: 'chapter',
      value: [
        MYUHAN_TAPE,
        ...moved(MYUHAN_SHOE, 'translate(10 30) matrix(1 0 0 -1 0 270)'),
        ...MYUHAN_ROLL,
      ],
    },
  ],
}
