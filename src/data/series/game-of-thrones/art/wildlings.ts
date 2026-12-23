import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

/** A chopping block, the end of a log in 3/4, its rings and bark. */
const BLOCK: Stroke[] = [
  { d: ellipse(80, 118, 40, 10) },
  { d: 'M40 118 V142 Q80 158 120 142 V118' },
  { d: `${ellipse(80, 118, 26, 6)} ${ellipse(80, 118, 12, 3)}`, role: 'soft' },
  { d: 'M50 130 V146 M64 132 V150 M100 132 V150', role: 'soft' },
  { d: 'M106 134 l5 -4 M112 140 l5 -4', role: 'ambient' },
]

/** A throwing axe, the haft and the iron head, laid along the origin. */
const AXE: Stroke[] = [
  { d: 'M0 -3 H70 V3 H0 Z' },
  { d: 'M10 -3 L13 3 M18 -3 L21 3', role: 'soft' },
  { d: 'M62 -3 L66 -22 Q82 -16 86 0 Q82 16 66 22 L62 3', role: 'accent' },
  { d: 'M70 -10 l4 3 M70 8 l4 -3', role: 'ambient' },
]

/**
 * Craster: an axe struck into a chopping block. In "The North Remembers"
 * (episode 11) he asks for the axe an officer of the Watch is holding,
 * the Lord Commander has it handed over, and Craster tries it by cutting
 * into the wood at his feet; the books' ranging reaches his keep in Jon
 * III (chapter 97). The accent is the axe's iron head.
 */
const CRASTER_AXE: Stroke[] = [
  ...BLOCK,
  ...moved(AXE, 'translate(26 52) rotate(28)'),
  shadow(80, 158, 50),
]

/**
 * A thimble in 3/4, the dome dimpled, the rim rolled and the far side
 * hatched.
 */
const THIMBLE: Stroke[] = [
  { d: 'M20 124 L31 50 C35 13 96 17 99 50 L109 124' },
  { d: ellipse(64.5, 124, 44.5, 14), role: 'accent' },
  { d: ellipse(64.5, 124, 36, 8), role: 'soft' },
  { d: 'M22 105 Q65 83 107 105 M28 65 Q65 48 101 65' },
  {
    d: dots([
      [44, 47],
      [57, 41],
      [70, 41],
      [83, 47],
      [38, 73],
      [51, 69],
      [64, 67],
      [77, 69],
      [90, 73],
      [36, 87],
      [49, 83],
      [62, 81],
      [75, 82],
      [88, 86],
    ]),
  },
  { d: 'M88 38 l5 -3 M90 49 l6 -4 M95 81 l5 -3 M95 93 l6 -4', role: 'ambient' },
]

/**
 * Gilly: Sam's mother's thimble, which he gives her to keep until he comes
 * back for her in "What Is Dead May Never Die" (episode 13), with a needle
 * and its thread beside it. The books have no thimble, and the show is the
 * reference. The accent is the rolled rim.
 */
const GILLY_THIMBLE: Stroke[] = [
  ...THIMBLE,
  { d: 'M105 150 L137 63 C143 51 152 58 147 68 Z' },
  { d: 'M141 63 L137 74', role: 'soft' },
  { d: 'M142 62 C105 24 110 112 139 98 C162 87 154 136 122 149' },
  shadow(70, 160, 50),
]

/**
 * A red-haired archer seen from behind with no face: the tangle of curls,
 * a fur collar over her shoulders, her bow across her back and the
 * fletchings of her arrows over her shoulder.
 */
const ARCHER_BACK: Stroke[] = [
  {
    d: 'M49 85 C29 74 53 60 41 52 Q31 37 50 32 Q54 15 69 21 Q87 8 96 24 Q117 22 111 45 Q122 51 108 66 Q111 81 93 86 Q88 99 75 90 Q56 102 49 85 M59 32 C42 52 72 49 56 70 Q52 80 66 84 M83 27 C103 42 73 56 91 69 Q98 74 91 78',
    role: 'accent',
  },
  { d: 'M73 33 Q64 48 73 54 Q83 63 71 80 M105 44 Q93 53 101 60', role: 'soft' },
  {
    d: 'M44 84 L27 92 L32 97 L15 108 L21 111 L10 146 M106 86 L129 95 L123 102 L143 107 L138 112 L150 146',
  },
  { d: 'M22 107 L48 118 L43 110 L66 117 M104 114 L121 108 L118 117 L137 113' },
  { d: 'M30 148 Q92 144 131 49 Q114 139 30 148 Z' },
  { d: 'M30 148 L131 49', role: 'soft' },
  { d: 'M114 81 L128 24 M119 83 L145 38 M124 87 L151 62' },
  {
    d: 'M119 32 L125 44 L135 33 M135 43 L135 56 L150 49 M140 62 L139 72 L152 72',
    role: 'soft',
  },
  { d: 'M121 132 l11 -7 M117 144 l18 -10 M24 130 l10 -6', role: 'ambient' },
]

/**
 * Ygritte: a red-haired spearwife from behind, her bow and arrows on her
 * back, for the wildling lookout Jon cannot put to death in "The Old Gods
 * and the New" (episode 16) and in Jon VI (chapter 125). The wildlings call
 * hair like hers kissed by fire. The accent is her red hair.
 */
const YGRITTE: Stroke[] = [...ARCHER_BACK, shadow(80, 154, 54)]

/**
 * A shirt of bones laced on leather, standing, in 3/4: a great bone across
 * the shoulders, rows of small bones down the front, the far side hatched.
 */
const BONE_SHIRT: Stroke[] = [
  {
    d: 'M58 52 Q80 62 102 52 L120 62 Q112 80 114 100 Q112 122 106 146 Q80 152 54 146 Q48 122 46 100 Q48 80 40 62 Z',
  },
  {
    d: 'M54 76 q2 -4 5 0 h18 q3 -4 5 0 M80 78 q2 -4 5 0 h16 q3 -4 5 0 M52 94 q2 -4 5 0 h18 q3 -4 5 0 M82 96 q2 -4 5 0 h18 q3 -4 5 0 M52 112 q2 -4 5 0 h18 q3 -4 5 0 M82 114 q2 -4 5 0 h18 q3 -4 5 0 M54 130 q2 -4 5 0 h18 q3 -4 5 0 M82 132 q2 -4 5 0 h16 q3 -4 5 0',
  },
  { d: 'M80 62 V148', role: 'soft' },
  {
    d: 'M100 84 l5 -3 M102 102 l5 -3 M102 120 l5 -3 M100 138 l5 -3',
    role: 'ambient',
  },
]

/** The great bone across the shoulders, knobbed at both ends. */
const SHOULDER_BONE =
  'M40 58 q-6 -6 0 -10 q4 -2 6 4 Q80 66 114 52 q2 -6 6 -4 q6 4 0 10 q2 6 -4 6 q-2 -2 -2 -2 Q80 74 46 60 q0 0 -2 2 q-6 0 -4 -6'

/**
 * Lord of Bones: his armour of bones, the shirt that gives him the Watch's
 * name for him, Rattleshirt, when his band overtakes Jon and Qhorin in Jon
 * VIII (chapter 142). The record is the books'; the show's Lord of Bones
 * wears bones as well. The accent is the great bone across the shoulders.
 */
const LORD_OF_BONES: Stroke[] = [
  ...BONE_SHIRT,
  { d: SHOULDER_BONE, role: 'accent' },
  shadow(80, 154, 40),
]

/**
 * A lute standing on its foot, in 3/4: the pear-shaped soundboard, the
 * rounded back of its bowl on the far side, hatched, the frets of the neck
 * and the pegbox bent back. The accent is the rose, the sound hole.
 */
const LUTE: Stroke[] = [
  { d: 'M65 68 C11 96 20 154 75 154 C130 154 137 98 85 68 Z' },
  { d: 'M85 68 C145 89 146 152 83 154' },
  { d: 'M63 77 Q28 100 44 131 M86 77 Q118 102 105 130', role: 'soft' },
  { d: `${circle(75, 105, 18)} ${circle(75, 105, 11)}`, role: 'accent' },
  { d: 'M65 68 L68 32 H82 L85 68' },
  { d: 'M68 32 L47 15 L58 9 L82 32' },
  {
    d: 'M68 42 H82 M67 52 H83 M66 60 H84 M53 20 L44 25 M59 26 L51 31 M65 31 L59 36',
    role: 'soft',
  },
  { d: 'M53 132 H97 V138 H53 Z' },
  { d: 'M71 132 L73 34 M79 132 L77 34', role: 'soft' },
  {
    d: 'M116 96 l5 -4 M120 108 l7 -5 M121 120 l8 -5 M118 133 l7 -5',
    role: 'ambient',
  },
]

/**
 * Mance Rayder: his lute. In Jon I of A Storm of Swords (chapter 151) Jon
 * takes the Magnar of Thenn for the king, but the king is the grey-haired
 * man playing the lute and singing "The Dornishman's Wife" (A Wiki of Ice
 * and Fire). The show gives him no object of his own, and leaves out the
 * black cloak patched with red silk the books give him, so the lute stands
 * in for both media. The accent is the rose.
 */
const MANCE_LUTE: Stroke[] = [...LUTE, shadow(80, 156, 40)]

/** An eagle perched side on, no eye: hooked beak, folded wing, talons. */
const EAGLE: Stroke[] = [
  {
    d: 'M58 46 Q66 34 78 38 Q86 42 86 54 Q106 64 110 98 L124 134 L108 132 L100 116 Q90 120 82 116 L86 108 Q66 104 62 80 Q60 68 62 62 L54 58',
  },
  { d: 'M60 45 Q46 42 42 54 Q44 60 48 58 Q48 52 56 54', role: 'soft' },
  {
    d: 'M76 62 Q100 70 106 100 L116 128 M84 72 Q98 86 102 106 M92 72 Q102 84 106 98',
    role: 'accent',
  },
  {
    d: 'M70 104 Q68 112 72 116 L70 122 M82 116 L84 122 M64 124 l6 -2 l6 3 M80 124 l5 -3 l6 3',
    role: 'soft',
  },
  { d: 'M66 72 q4 4 8 2 M64 84 q4 4 8 2 M68 96 q4 4 8 2', role: 'soft' },
]

/** A dead branch, a snag at each end. */
const BRANCH: Stroke[] = [
  { d: 'M18 126 Q70 120 144 128 M120 126 L134 106 M40 124 l-10 -12' },
  { d: 'M54 128 l4 -3 M98 129 l4 -3', role: 'ambient' },
]

/**
 * Orell: his eagle perched on a dead branch. He scouts the Fist of the
 * First Men through it in "Dark Wings, Dark Words" (episode 22); in the
 * books it is "the eagle that was once Orell" from Jon II (chapter 159).
 * The accent is the folded wing.
 */
const ORELL_EAGLE: Stroke[] = [...EAGLE, ...BRANCH, shadow(80, 156, 50)]

/**
 * The branch empty, one feather fallen under it: Orell's stages, the eagle
 * gone. The feather is the accent.
 */
const EMPTY_BRANCH: Stroke[] = [
  ...BRANCH,
  { d: 'M52 152 Q80 142 110 146', role: 'accent' },
  {
    d: 'M60 149 l-2 -6 M68 147 l-1 -7 M76 145 l0 -7 M84 144 l1 -7 M92 144 l2 -6 M100 145 l2 -5 M62 149 l1 5 M72 146 l2 5 M82 144 l2 5 M92 144 l2 5',
    role: 'soft',
  },
]

/**
 * Tormund: a climbing pick struck into the face of the Wall's ice, a loop
 * of cord at the foot of its haft. Leading one of the ropes up the Wall in
 * "The Climb" (episode 26), his pick breaks off a piece of ice under Jon
 * (Game of Thrones Wiki, Tormund). The books' Tormund stays with Mance's
 * host, and the show is the reference. The ice's layers are soft and its
 * face hatched; the accent is the pick's point.
 */
const TORMUND_PICK: Stroke[] = [
  { d: 'M39 13 L31 39 L39 62 M36 84 L46 112 L35 147' },
  { d: 'M8 28 L31 39 L20 60 M14 132 L46 112' },
  { d: 'M39 13 L11 48 M39 62 L20 67 M35 147 L21 129', role: 'soft' },
  {
    d: 'M16 51 l8 -5 M29 54 l6 -4 M27 108 l11 -7 M34 115 l9 -6',
    role: 'ambient',
  },
  { d: 'M86 63 Q116 90 144 128 L132 140 Q110 107 70 69' },
  { d: 'M65 49 L95 18 L115 34 L80 69 Z' },
  { d: 'M65 49 Q34 55 28 93 Q45 71 80 69 Z', role: 'accent' },
  {
    d: 'M88 25 L107 42 M80 33 L99 50 M103 89 L96 98 M112 98 L104 107 M121 107 L112 116 M130 116 L121 125',
    role: 'soft',
  },
  { d: 'M136 136 C169 167 91 169 111 139 Q118 131 136 136' },
  { d: 'M28 93 L11 88 M28 93 L22 109', role: 'soft' },
  shadow(90, 169, 55),
]

/**
 * A two-handed greatsword in its leather sheath, laid on the slant: the
 * pommel, the wrapped grip, the crossguard, the sheath with its two
 * mounts, its far side hatched, and the slack strap between them.
 */
const GREATSWORD: Stroke[] = [
  { d: circle(40, 26, 5) },
  { d: 'M37 31 L54 56 L60 52 L43 27' },
  { d: 'M40 36 l6 -4 M44 42 l6 -4 M48 48 l6 -4', role: 'soft' },
  { d: 'M42 64 L70 44 L73 48 L45 68 Z', role: 'accent' },
  { d: 'M54 62 L118 150 Q124 156 128 150 L66 54 Z' },
  { d: 'M60 58 L122 148', role: 'soft' },
  { d: 'M70 74 l12 -8 M96 110 l12 -8' },
  { d: 'M76 70 Q78 116 102 106', role: 'soft' },
  {
    d: 'M100 94 l5 -3 M108 106 l5 -3 M116 118 l5 -3 M124 130 l5 -3',
    role: 'ambient',
  },
]

/**
 * Styr: the two-handed greatsword he slings across his back in a leather
 * sheath, as Jon sees him in Mance's tent in Jon I (chapter 151; A Wiki of
 * Ice and Fire, Styr). The record is the books'. The accent is the
 * crossguard.
 */
const STYR_SWORD: Stroke[] = [...GREATSWORD, shadow(92, 156, 44)]

/** An iron brazier on three legs, a ring at each side, its far side hatched. */
const BRAZIER: Stroke[] = [
  { d: ellipse(80, 100, 36, 9) },
  { d: 'M44 100 Q48 122 80 124 Q112 122 116 100' },
  { d: 'M58 120 Q50 136 46 150 M102 120 Q110 136 114 150 M80 124 V150' },
  { d: `${circle(40, 106, 5)} ${circle(120, 106, 5)}`, role: 'soft' },
  { d: 'M100 108 l6 -4 M96 116 l6 -4', role: 'ambient' },
]

/** The coals in the brazier's bowl. */
const COALS = dots([
  [62, 100],
  [72, 102],
  [82, 99],
  [92, 102],
  [100, 99],
  [76, 96],
  [88, 96],
])

/**
 * Dalla: the brazier she cooks a brace of hens at in Mance's tent, in Jon
 * I (chapter 151): Mance calls her "the good woman at the brazier" (A Wiki
 * of Ice and Fire, Dalla and Jarl). The spit the hens turn on is drawn by
 * eye. The record is the books'. The accent is the fire.
 */
const DALLA_BRAZIER: Stroke[] = [
  ...BRAZIER,
  { d: COALS, role: 'soft' },
  {
    d: 'M64 92 q-4 -10 2 -16 q2 6 6 4 q2 8 -2 12 M80 90 q-6 -14 2 -22 q3 8 7 5 q3 10 -3 17 M96 92 q-4 -10 2 -16 q2 6 6 4 q2 8 -2 12',
    role: 'accent',
  },
  { d: 'M24 60 H136 M24 56 V64 M136 56 V64' },
  {
    d: 'M46 60 Q46 48 60 48 Q74 48 74 60 Q74 70 60 70 Q46 70 46 60 Z M86 60 Q86 48 100 48 Q114 48 114 60 Q114 70 100 70 Q86 70 86 60 Z',
  },
  {
    d: 'M66 50 L74 40 M70 52 L79 44 M106 50 L114 40 M110 52 L119 44',
    role: 'soft',
  },
  shadow(80, 154, 42),
]

/**
 * Val: her long hair seen from behind, falling past her shoulders in a
 * braid, no face. Jon meets her in Mance's tent in Jon I (chapter 151), a
 * beautiful young woman with blonde hair; in Jon X (chapter 217) it
 * reaches her waist (A Wiki of Ice and Fire, Val). The record is the
 * books'. The accent is the braid.
 */
const VAL_BRAID: Stroke[] = [
  { d: 'M64 54 Q64 30 80 30 Q96 30 96 54 L98 96 M64 54 L62 96' },
  { d: 'M80 30 V70 M72 34 Q68 52 69 90 M88 34 Q92 52 91 90', role: 'soft' },
  {
    d: 'M74 76 q6 4 12 0 q-6 8 -12 8 q6 4 12 0 q-6 8 -12 8 q6 4 12 0 q-6 8 -12 8 q6 4 12 0 q-6 8 -12 8 q6 4 12 0 q-4 6 -6 10 q-2 -4 -6 -10',
    role: 'accent',
  },
  { d: 'M62 82 Q40 84 34 112 L28 150 M98 82 Q120 84 126 112 L132 150' },
  { d: 'M48 104 Q50 128 46 150 M112 104 Q110 128 114 150', role: 'soft' },
  { d: 'M116 112 l6 -4 M118 126 l6 -4 M120 140 l6 -4', role: 'ambient' },
  shadow(80, 154, 54),
]

/** Two iron climbing spikes, each with a ring at its head. */
const SPIKES: Stroke[] = [
  { d: 'M116 146 L140 110 M126 148 L148 116' },
  { d: `${circle(141, 107, 3)} ${circle(149, 113, 3)}`, role: 'soft' },
]

/**
 * Jarl: a coil of climbing rope, its loose end the accent, and the iron
 * spikes beside it. He leads his band of raiders up the Wall near
 * Greyguard in Jon IV (chapter 174), his eleven men in teams of four (A
 * Wiki of Ice and Fire, Jarl). The spikes follow that chapter page's
 * picture of a wildling climbing the Wall on them. The record is the
 * books'.
 */
const JARL_ROPE: Stroke[] = [
  { d: `${ellipse(68, 130, 38, 12)} ${ellipse(68, 124, 32, 9)}` },
  { d: `${ellipse(68, 118, 26, 7)} ${ellipse(68, 113, 18, 5)}`, role: 'soft' },
  { d: 'M86 113 Q112 104 118 80 Q122 62 108 56', role: 'accent' },
  ...SPIKES,
  { d: 'M90 136 l5 -3 M96 130 l5 -3', role: 'ambient' },
  shadow(84, 148, 56),
]

/**
 * Mag the Mighty: the mammoth he rides, side on, its tusks the accent, its
 * pelt hanging in `soft` strands and its far flank hatched. He leads the
 * giants into Mance's camp on their mammoths in Jon II (chapter 159), where
 * Tormund names him (A Wiki of Ice and Fire, Mag Mar Tun Doh Weg, citing
 * Chapter 15), and rides one up to the gate of Castle Black in "The
 * Watchers on the Wall" (episode 39; Game of Thrones Wiki, Mag Mar Tun Doh
 * Weg, GOT409). The drawing is the giant as the books open him, alive.
 */
const MAMMOTH: Stroke[] = [
  {
    d: 'M20 100 Q20 76 36 66 Q52 56 74 58 Q86 44 104 46 Q122 48 128 66 Q132 80 126 92 Q122 100 120 108 L118 150 H106 L104 124 Q82 130 56 126 L52 150 H40 L38 122 Q22 116 20 100 Z',
  },
  { d: 'M126 90 Q134 112 130 132 Q128 144 136 148' },
  { d: 'M118 102 Q122 136 146 132 Q160 128 158 106', role: 'accent' },
  { d: 'M112 106 Q114 128 130 130', role: 'soft' },
  {
    d: 'M26 112 l-2 10 M34 118 l-1 10 M46 122 l0 10 M68 128 l0 10 M80 128 l0 10 M98 126 l1 10',
    role: 'soft',
  },
  { d: 'M60 126 L62 150 H54 M94 126 L92 150 H84', role: 'soft' },
  {
    d: 'M38 74 l6 -4 M36 90 l6 -4 M40 106 l6 -4 M56 70 l6 -4',
    role: 'ambient',
  },
  shadow(78, 156, 56),
]

/**
 * The arch of ice over the tunnel under the Wall, its blocks `soft` and
 * the ice on either side hatched: the gate Mag goes into and never comes
 * out of. Both his stages draw it, each with its own iron gate.
 */
const GATE_ARCH: Stroke[] = [
  { d: 'M20 150 V70 Q20 26 80 26 Q140 26 140 70 V150' },
  { d: 'M30 150 V72 Q30 36 80 36 Q130 36 130 72 V150', role: 'soft' },
  {
    d: 'M20 56 H30 M20 96 H30 M20 132 H30 M130 56 H140 M130 96 H140 M130 132 H140 M44 28 L48 37 M116 28 L112 37',
    role: 'soft',
  },
  {
    d: 'M12 64 l6 -4 M12 88 l6 -4 M12 112 l6 -4 M142 64 l6 -4 M142 88 l6 -4 M142 112 l6 -4',
    role: 'ambient',
  },
  { d: 'M6 150 H154', role: 'ambient', dashed: true },
]

/**
 * The show's: the iron gate shut and whole in the arch, its middle bar
 * the accent. Grenn and his five hold it, and the giant dies against it,
 * in "The Watchers on the Wall".
 */
const SHUT_GATE: Stroke[] = [
  ...GATE_ARCH,
  { d: 'M44 50 V150 M62 40 V150 M98 40 V150 M116 50 V150' },
  { d: 'M80 37 V150', role: 'accent' },
  { d: 'M32 76 H128 M31 112 H129' },
]

/**
 * The books': the iron gate wrenched, its two middle bars bent apart (the
 * accent) and the crossbars torn between them, a snapped chain hanging.
 * Mag "wrench[es] the bars and chains of the iron gate" before Donal Noye
 * kills him in Jon VIII (A Wiki of Ice and Fire, Mag Mar Tun Doh Weg).
 */
const WRENCHED_GATE: Stroke[] = [
  ...GATE_ARCH,
  { d: 'M44 50 V150 M98 40 V150 M116 50 V150' },
  {
    d: 'M62 40 Q61 62 52 84 Q44 102 54 124 Q62 140 62 150 M80 37 Q81 62 90 84 Q97 102 88 124 Q80 140 80 150',
    role: 'accent',
  },
  { d: 'M32 76 H54 M31 112 H47 M89 76 H128 M94 112 H129' },
  {
    d: `${ellipse(104, 82, 2.5, 4)} ${ellipse(104, 89, 4, 2.5)} ${ellipse(104, 96, 2.5, 4)} M102 101 L105 105`,
    role: 'soft',
  },
]

/**
 * Wun Weg Wun Dar Wun: his oaken maul stood on its stone head, the haft
 * bound into the stone with thongs, for the giant Jon finds in the
 * weirwood grove in Jon VII of A Dance with Dragons (chapter 307) and
 * names in Jon VIII (chapter 311), his gate. A Wiki of Ice and Fire (Wun
 * Weg Wun Dar Wun, citing Chapter 35) gives the maul a six-foot oaken haft
 * and a stone head the size of a loaf of bread. The binding, the knots and
 * the stone's shape are drawn by eye. The accent is the stone head; its far
 * side is hatched. The record is the books'.
 */
const GIANT_MAUL: Stroke[] = [
  { d: 'M77 112 L90 28 Q95 21 101 29 L88 114' },
  { d: 'M87 48 q3 4 0 8 M83 76 q3 4 0 8', role: 'soft' },
  { d: 'M76 104 L90 107 M77 98 L91 101 M78 92 L92 95', role: 'soft' },
  { d: 'M44 148 Q40 124 58 116 H100 Q116 120 114 148 Z', role: 'accent' },
  { d: 'M58 116 Q66 106 80 106 H110 Q124 108 126 124 V138 Q124 146 114 148' },
  { d: 'M100 116 Q110 112 116 110', role: 'soft' },
  { d: 'M117 124 l5 -3 M117 132 l5 -3 M117 140 l5 -3', role: 'ambient' },
  { d: 'M20 150 H140', role: 'ambient', dashed: true },
  shadow(84, 156, 46),
]

/**
 * Sigorn: his bronze sword stood on its point in a bank of snow, a leaf of
 * a blade under a plain bar guard, for the new Magnar of Thenn, Styr's son,
 * who wields a bronze sword in Jon X of A Dance with Dragons (chapter 321),
 * his gate (A Wiki of Ice and Fire, Sigorn, citing Chapter 49). The blade's
 * leaf shape, the guard and the pommel are drawn by eye. The accent is the
 * blade; its far half is hatched. The record is the books'.
 */
const BRONZE_SWORD: Stroke[] = [
  { d: circle(80, 26, 6) },
  { d: 'M76 32 H84 V54 H76 Z' },
  { d: 'M76 38 L84 41 M76 44 L84 47 M76 50 L84 53', role: 'soft' },
  { d: 'M62 54 H98 V60 H62 Z' },
  {
    d: 'M75 60 Q64 92 72 120 L76 134 M85 60 Q96 92 88 120 L84 134',
    role: 'accent',
  },
  { d: 'M80 62 V132', role: 'soft' },
  {
    d: 'M88 76 l4 -3 M90 90 l4 -3 M90 104 l4 -3 M88 118 l4 -3',
    role: 'ambient',
  },
  { d: 'M22 146 Q46 130 70 134 Q80 136 90 134 Q114 130 138 146' },
  { d: 'M30 152 Q60 146 80 150 Q104 146 130 152', role: 'soft' },
  { d: 'M24 146 H136', role: 'ambient', dashed: true },
  shadow(80, 158, 44),
]

/**
 * Gerrick Kingsblood: the ermine half-cape over a velvet doublet, hung from
 * a peg, the clothes that were Stannis's and that Queen Selyse has him
 * dressed in when she hails him King of the Wildlings in Jon XIII of A
 * Dance with Dragons (chapter 341), his gate (A Wiki of Ice and Fire,
 * Gerrick Kingsblood: green velvets and an ermine half-cape, citing Chapter
 * 69). The cut, the clasp, the buttons and the ermine's tails are drawn by
 * eye. The accent is the green velvet doublet; the ermine half-cape over
 * it is plain ink. The record is the books'.
 */
const ERMINE_HALF_CAPE: Stroke[] = [
  { d: circle(80, 26, 3) },
  { d: 'M72 40 L80 29 L88 40', role: 'soft' },
  {
    d: 'M60 50 L44 56 L34 112 L44 114 L50 80 V148 H110 V80 L116 114 L126 112 L116 56 L100 50',
    role: 'accent',
  },
  { d: 'M64 42 Q80 50 96 42 Q122 50 126 86 Q80 98 34 86 Q38 50 64 42 Z' },
  { d: 'M64 42 Q62 50 66 54 Q80 58 94 54 Q98 50 96 42' },
  { d: `${ellipse(80, 56, 3, 2.5)} M78 58 L72 66 M82 58 L88 66`, role: 'soft' },
  {
    d: 'M50 64 v6 M70 66 v6 M92 66 v6 M110 64 v6 M44 78 v6 M60 80 v6 M100 80 v6 M116 78 v6',
    role: 'soft',
  },
  {
    d: dots([
      [80, 104],
      [80, 116],
      [80, 128],
      [80, 140],
    ]),
    role: 'soft',
  },
  { d: 'M104 100 l4 -3 M104 116 l4 -3 M104 132 l4 -3', role: 'ambient' },
  shadow(80, 156, 40),
]

/**
 * The wildlings of the second season (#1474), the third (#1646), the
 * fourth stage's Mag the Mighty (#1760) and the sixth stage's Wun Weg Wun
 * Dar Wun, Sigorn and Gerrick Kingsblood (#1948), keyed by record id.
 */
export const WILDLING_DRAWINGS = {
  'craster': CRASTER_AXE,
  'gilly': GILLY_THIMBLE,
  'ygritte': YGRITTE,
  'lord-of-bones': LORD_OF_BONES,
  'mance-rayder': MANCE_LUTE,
  'tormund': TORMUND_PICK,
  'orell': ORELL_EAGLE,
  'styr': STYR_SWORD,
  'dalla': DALLA_BRAZIER,
  'val': VAL_BRAID,
  'jarl': JARL_ROPE,
  'mag-the-mighty': MAMMOTH,
  'wun-weg-wun-dar-wun': GIANT_MAUL,
  'sigorn': BRONZE_SWORD,
  'gerrick-kingsblood': ERMINE_HALF_CAPE,
} satisfies Drawings

/** The wildlings drawn again later in the story. */
export const wildlingsRedrawn: Redrawings = {
  'craster': [
    // The block empty and the axe fallen on the ground beside it: the
    // mutineers kill him in his hall in "And Now His Watch Is Ended"
    // (episode 24) and in Samwell II of A Storm of Swords (chapter 177),
    // the night they kill the Lord Commander.
    {
      episode: 24,
      chapter: 177,
      value: [
        ...moved(BLOCK, 'translate(-20 0)'),
        ...moved(AXE, 'translate(70 150) rotate(-6)'),
        { d: 'M14 152 H146', role: 'ambient', dashed: true },
      ],
    },
  ],
  'ygritte': [
    // The same archer laid down on her side in the snow, her hair still
    // the accent: she dies in Jon's arms in the attack on Castle Black, in
    // "The Watchers on the Wall" (episode 39) and in Jon VII of A Storm of
    // Swords (chapter 199).
    {
      episode: 39,
      chapter: 199,
      value: [
        ...moved(
          ARCHER_BACK,
          'translate(80 89) rotate(-83) scale(0.78) translate(-80 -82)',
        ),
        { d: 'M10 152 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'lord-of-bones': [
    // The shirt of bones fallen flat on the ground: Melisandre tells that
    // the man burned at Castle Black as Mance Rayder was Rattleshirt under
    // a glamour, in Melisandre I of A Dance with Dragons (chapter 303). The
    // record is the books', and "The Wars to Come" (episode 41), where the
    // show burns Mance, orders it.
    {
      episode: 41,
      chapter: 303,
      value: [
        ...moved(
          [...BONE_SHIRT, { d: SHOULDER_BONE, role: 'accent' }],
          'rotate(-90 80 100) translate(-48 0)',
        ),
        { d: 'M10 152 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'mance-rayder': [
    // The lute laid on its side on the ground: Stannis has him burned at
    // Castle Black and Jon ends it with an arrow, in "The Wars to Come"
    // (episode 41). The books burn him in Jon III of A Dance with Dragons
    // (chapter 282), where Jon's archers give him a quick death.
    {
      episode: 41,
      chapter: 282,
      value: [
        ...moved(
          LUTE,
          'translate(80 106) rotate(-90) scale(0.88) translate(-80 -81)',
        ),
        shadow(80, 156, 62),
      ],
    },
    // The lute stood up again beside a shirt of bones: Melisandre tells
    // Jon that the man burned was Rattleshirt under a glamour, and that
    // the Lord of Bones at her side is Mance, in Melisandre I of A Dance
    // with Dragons (chapter 303). The books' alone: the show's Mance stays
    // dead, and episode 41 orders it.
    {
      episode: 41,
      chapter: 303,
      source: 'chapter',
      value: [
        ...moved(
          softened([...BONE_SHIRT, { d: SHOULDER_BONE, role: 'accent' }]),
          'translate(-25 14) scale(0.89)',
        ),
        ...moved(LUTE, 'translate(69 40) scale(0.68)'),
        shadow(80, 156, 60),
      ],
    },
  ],
  'orell': [
    // The branch empty and a feather under it: Jon kills him at
    // Queenscrown in "The Rains of Castamere" (episode 29), and Orell
    // passes into his eagle as he dies. The show's alone: the books open
    // on him dead (chapter 151), so there the first drawing's eagle is
    // what he left.
    { episode: 29, chapter: 151, source: 'episode', value: EMPTY_BRANCH },
    // The same empty branch: the eagle Orell lives on in bursts into
    // flames in the battle beneath the Wall, in Jon X (chapter 217). The
    // books' alone; "The Children" (episode 40), the show's battle beneath
    // the Wall, orders it.
    { episode: 40, chapter: 217, source: 'chapter', value: EMPTY_BRANCH },
  ],
  'styr': [
    // The sheathed greatsword fallen flat on the ground: he dies with his
    // Thenns when the stair at Castle Black comes down on them, in Jon VII
    // (chapter 199). The record is the books', and "The Watchers on the
    // Wall" (episode 39), the show's attack on Castle Black, orders it.
    {
      episode: 39,
      chapter: 199,
      value: [
        ...moved(
          GREATSWORD,
          'translate(80 138) rotate(-56) scale(0.8) translate(-82 -90)',
        ),
        shadow(80, 156, 64),
      ],
    },
  ],
  'dalla': [
    // The brazier cold, its coals dead, the spit fallen on the ground and
    // the hens gone: she dies giving birth to Mance's son in the battle
    // beneath the Wall, which Samwell IV (chapter 219) tells. The record
    // is the books', and "The Children" (episode 40), the show's battle,
    // orders it.
    {
      episode: 40,
      chapter: 219,
      value: [
        ...BRAZIER,
        { d: COALS, role: 'ambient' },
        { d: 'M30 152 L132 140 M30 148 V156 M132 136 V144', role: 'accent' },
        shadow(80, 154, 42),
      ],
    },
  ],
  'jarl': [
    // The rope lying slack along the ground and the spikes fallen flat:
    // he falls to his death in the climb, in Jon IV (chapter 174). The
    // record is the books', and "The Climb" (episode 26) orders it.
    {
      episode: 26,
      chapter: 174,
      value: [
        {
          d: 'M14 140 Q30 128 48 136 T84 134 T118 136 Q134 138 146 130',
          role: 'accent',
        },
        {
          d: `${ellipse(40, 138, 14, 4)} ${ellipse(42, 134, 10, 3)}`,
          role: 'soft',
        },
        ...moved(SPIKES, 'translate(-14 12) rotate(48 128 128)'),
        { d: 'M10 152 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  // #1760: the fourth stage's Wall and beyond cast.
  'mag-the-mighty': [
    // The show kills him in "The Watchers on the Wall" (episode 39) and
    // names him only in "The Children" (episode 40), his gate, where Mance
    // asks after the giant who went into the gate and never came out. The
    // show opens him dead, so its stage sits at his gate (#1683); the books
    // kill him in the tunnel on Donal Noye's sword in Jon VIII (chapter
    // 208), after he wrenches the iron gate, and that stage is theirs
    // (#1779).
    { episode: 40, chapter: 208, source: 'episode', value: SHUT_GATE },
    { episode: 40, chapter: 208, source: 'chapter', value: WRENCHED_GATE },
  ],
}
