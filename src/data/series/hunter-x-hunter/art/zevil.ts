import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * One of Gittarackur's round-headed pins, upright with its point at the
 * origin: the shaft with both its edges, and the round head. Both his
 * drawings are these same pins moved, so the only thing that changes at
 * episode 20 is where the pins are.
 */
const SHAFT: Stroke = { d: 'M-1.6 -91 V-10 L0 0 L1.6 -10 V-91' }
const PIN: Stroke[] = [SHAFT, { d: circle(0, -100, 9) }]

/** The pin that wears the tint: the head, the light on it, the shade under it. */
const TINTED_PIN: Stroke[] = [
  SHAFT,
  { d: circle(0, -100, 9), role: 'accent' },
  { d: 'M-5 -102 Q-4 -106 0 -107', role: 'soft' },
  { d: 'M-1.5 -92 L8 -98 M3 -92.6 L8.6 -96', role: 'ambient' },
]

/**
 * Bodoro's gi in its two parts that never change: the crossed collar about
 * the nape and the belt's square knot with its two ends. Both his drawings
 * place these same two, so the only thing the death changes is the body of
 * the robe around them.
 */
const BODORO_GI: { collar: Stroke[]; knot: Stroke[] } = {
  collar: [
    { d: 'M-24 -12 L0 18 L24 -12 M-15 -12 L0 7 L15 -12', role: 'accent' },
  ],
  knot: [
    { d: 'M-7 -5 L6 -4 L5 5 L-6 4 Z' },
    { d: 'M-4 4 L-10 22 M3 5 L10 21', role: 'soft' },
  ],
}

/**
 * Bourbon's turban in 3/4, the cloth wound on the slant round the crown,
 * one turn in tint, the pleat gathered on top and the far side hatched.
 * His death lays this same turban down.
 */
const BOURBON_TURBAN: Stroke[] = [
  { d: 'M24 142 C16 106 40 70 82 68 C124 66 146 104 136 142' },
  { d: 'M24 142 C42 162 118 162 136 142' },
  {
    d: 'M136 128 C120 110 100 94 80 80 M134 108 C120 94 106 82 94 70',
    role: 'soft',
  },
  {
    d: 'M26 126 C44 108 62 92 80 80 M32 146 C46 122 66 104 88 90',
    role: 'accent',
  },
  { d: 'M22 112 C34 96 48 84 64 74', role: 'soft' },
  { d: 'M64 72 C70 60 94 58 100 72 M80 64 L82 76', role: 'soft' },
  { d: 'M124 114 l8 -3 M128 126 l7 -3 M122 140 l9 -3', role: 'ambient' },
]

/**
 * One of Bourbon's snakes coiled on the ground with its neck raised and
 * the head turned out, no eyes drawn: the coil, its inner turn, the neck
 * with both its edges, and the head.
 */
const BOURBON_SNAKE: Stroke[] = [
  { d: ellipse(120, 164, 24, 7.5) },
  { d: ellipse(120, 162.5, 13, 3.6), role: 'soft' },
  { d: 'M105 159 C98 142 105 126 120 120 M113 157 C107 144 111 132 122 127' },
  {
    d: 'M120 120 C124 112 138 110 144 114 C147 118 140 124 132 126 C128 127 124 127 122 127',
    role: 'soft',
  },
]

/**
 * Goz's spear on the slant, butt down to the left: the shaft with its two
 * edges and its shaded side ticked, the socket, and the leaf-shaped head in
 * tint with its rib. His death lays this same spear on the ground.
 */
const GOZ_SPEAR: Stroke[] = [
  { d: 'M34.1 174.9 L110.9 45 M37.9 177.1 L116.9 48.6' },
  { d: 'M34.1 174.9 Q33.5 180 37.9 177.1' },
  { d: 'M110.9 45 L115 38.2 L121 41.8 L116.9 48.6 Z' },
  { d: 'M112.9 41.6 L118.9 45.2', role: 'soft' },
  {
    d: 'M115 38.2 C114 31 115.5 27.5 117.4 25.6 L133.5 14.3 L131 33.8 C129.8 36.5 126 40 121 41.8',
    role: 'accent',
  },
  { d: 'M118 40 L133.5 14.3', role: 'soft' },
  {
    d: 'M44 166 l4 2.4 M58 142 l4 2.4 M72 118 l4 2.4 M86 94 l4 2.4 M100 70 l4 2.4',
    role: 'ambient',
  },
]

/**
 * The upper piece of Agon's two-piece cloak in 3/4, in tint: the cape over
 * the shoulders with its hem turning round to the far side, split down the
 * front a little off centre, its standing collar seen as a ring. His death
 * lays this same cape flat.
 */
const AGON_CAPE: Stroke[] = [
  {
    d: 'M66 46 C50 50 34 60 26 76 C20 88 20 100 24 108 C42 118 66 120 84 116 M92 115 C108 113 122 108 130 102 C134 92 132 80 124 68 C116 56 104 50 96 46',
    role: 'accent',
  },
  { d: `${ellipse(81, 40, 15, 4.5)} M66 40 V46 C72 51 90 51 96 46 V40` },
  {
    d: 'M24 108 C26 114 32 118 40 120 M130 102 C129 107 126 110 121 112 M84 116 L83 52 M92 115 L91 52',
    role: 'soft',
  },
  {
    d: 'M42 72 C44 86 44 98 42 110 M110 66 C112 80 112 92 110 106',
    role: 'soft',
  },
  { d: 'M118 74 l7 -4 M120 86 l7 -4 M121 98 l6 -3', role: 'ambient' },
]

/**
 * Siper's square sunglasses from the front, plain: the two frames, the
 * bridge and the brow of each frame, and the dark lenses hatched. Both her
 * drawings set them small beside the rifle.
 */
const SIPER_LENSES: Stroke[] = [
  {
    d: 'M24 98 C24 94 26 92 30 92 L64 90 C68 90 70 92 70 96 L69 124 C69 128 67 130 63 130 L32 132 C28 132 26 130 26 126 Z M88 95 C88 91 90 89 94 89 L128 87 C132 87 134 89 134 93 L131 120 C131 124 129 126 125 126 L94 128 C90 128 88 126 88 122 Z',
  },
  { d: 'M70 99 C76 93 82 93 88 98 M27 97 L67 95 M91 94 L131 92', role: 'soft' },
  {
    d: 'M34 112 L48 98 M34 124 L60 100 M46 127 L64 110 M98 108 L112 94 M98 120 L124 95 M110 123 L128 106',
    role: 'ambient',
  },
]

/**
 * Siper's sniper rifle side on, muzzle to the right, seen a little from
 * above: the stock with its butt and its lit top face, the receiver, the
 * grip and trigger guard, the barrel, and the scope in tint on its two
 * mounts, its eyepiece and objective drawn as rings. The underside of the
 * stock is hatched. Both her drawings place this same rifle.
 */
const SIPER_RIFLE: Stroke[] = [
  { d: 'M10 98 L48 104 V116 L12 126 Z' },
  { d: 'M14 99 V125 M12 102 L48 107', role: 'soft' },
  { d: 'M48 104 H112 V114 H48' },
  {
    d: 'M64 114 L58 130 H66 L72 114 M74 114 C74 124 84 124 84 114',
    role: 'soft',
  },
  { d: 'M112 106 H152 V111 H112' },
  {
    d: `M60 88 H100 M60 96 H100 ${ellipse(58, 92, 3, 6)} ${ellipse(102, 92, 4, 8)}`,
    role: 'accent',
  },
  { d: 'M68 96 V104 M92 96 V104', role: 'soft' },
  { d: 'M18 122 l4 -6 M27 120 l4 -6 M36 118 l4 -6', role: 'ambient' },
]

/**
 * One of Kenmi's arm braces standing on its wide end: the wrist opening
 * with its rim, the tapering sides, and a band in tint at each end. The
 * second is the same brace lying down.
 */
const KENMI_BRACE: Stroke[] = [
  { d: ellipse(60, 54, 14, 4.5) },
  { d: ellipse(60, 54, 10.5, 3), role: 'soft' },
  { d: 'M46 54 L38 142 M74 54 L82 142' },
  { d: 'M38 142 C42 151 78 151 82 142' },
  {
    d: 'M45.4 62 C50 67.5 70 67.5 74.6 62 M44.5 72 C49 78 71 78 75.5 72 M39 130 C44 137.5 76 137.5 81 130 M38.2 140 C43 147.5 77 147.5 81.8 140',
    role: 'accent',
  },
  { d: 'M68 88 l6 -3 M70 102 l6 -3 M71 116 l6 -3', role: 'ambient' },
]

// Ponzu’s flapped hat falls empty after the ambush.
export const PONZU_HAT: Stroke[] = [
  { d: ellipse(80, 131, 68, 18) },
  { d: 'M12 131 V136 C24 163 136 163 148 136 V131', role: 'soft' },
  { d: 'M43 129 C42 104 49 64 79 60 C108 56 119 93 117 129' },
  {
    d: 'M44 115 C61 124 98 124 116 115 L117 129 C100 140 62 140 43 129 Z',
    role: 'accent',
  },
  { d: 'M55 75 C59 66 68 63 77 64', role: 'soft' },
  { d: 'M108 87 l5 -3 M112 100 l4 -3', role: 'ambient' },
  { d: 'M29 130 L26 150 L43 164 L48 142 M112 142 L118 163 L135 150 L132 130' },
  { d: 'M29 143 L38 155 M122 155 L131 145', role: 'soft' },
  { d: 'M51 145 Q80 152 108 145', role: 'soft' },
]

// Pokkle keeps his folded cap and shoulder-length hair when he takes up Nen.
export const POKKLE_HEAD: Stroke[] = [
  {
    d: 'M34 61 L30 39 L40 32 Q40 17 62 19 Q68 8 88 13 Q112 14 116 35 L127 44 L123 64 Q83 49 34 61 Z',
  },
  { d: 'M31 40 Q81 27 125 46 M44 28 Q90 25 112 37 M58 18 L100 23' },
  {
    d: 'M38 61 L33 97 L45 87 L47 105 L58 94 L55 74 L71 56 M91 56 L105 68 L101 91 L109 105 L117 89 L121 99 L124 64',
  },
  {
    d: 'M57 83 L70 94 L90 92 L102 80 M49 101 Q69 112 108 100 L104 118 L53 117 Z',
  },
  { d: 'M45 73 L56 57 M87 54 L99 76 M65 109 L95 113', role: 'soft' },
]

/** Original objects from the Fourth Phase; references and viewing limits are in the provenance note. */
export const zevilArt = {
  // Khara's headset, its earpiece in tint and the microphone folded forward:
  // she welcomes the applicants aboard in episode 14 / chapter 23.
  'khara': [
    { d: 'M32 106 V79 C32 25 128 25 128 79 V106' },
    { d: 'M40 106 V79 C40 37 120 37 120 79 V106', role: 'soft' },
    { d: 'M32 79 H40 M120 79 H128', role: 'soft' },
    { d: 'M24 100 C18 100 18 140 24 140 H40 V100 Z', role: 'accent' },
    { d: 'M24 100 L32 94 H45 V134 L40 140 M40 100 L45 94', role: 'soft' },
    { d: 'M120 100 H134 V140 H120 Z' },
    { d: 'M134 100 L141 95 V134 L134 140 M120 100 L127 95 H141', role: 'soft' },
    { d: 'M138 110 V127 M138 133 V136', role: 'ambient' },
    { d: 'M126 140 C122 164 105 169 84 163' },
    { d: 'M81 158 H96 V168 H81 Q75 163 81 158 Z' },
    { d: 'M84 160 V166 M89 160 V166', role: 'soft' },
    shadow(80, 184, 57),
  ],
  // Four of Gittarackur's round-headed pins fanned upright, points together,
  // the way they bristle from the disguise, the one in tint lit on top and
  // shaded underneath: the applicant covered in needles at the Final Phase,
  // episode 19 / chapter 33. No face under them.
  'gittarackur': [
    ...moved(PIN, 'translate(80 176) rotate(-34)'),
    ...moved(PIN, 'translate(80 176) rotate(-14)'),
    ...moved(TINTED_PIN, 'translate(80 176) rotate(6)'),
    ...moved(PIN, 'translate(80 176) rotate(26)'),
    shadow(80, 186, 40),
  ],
  // Amori's vertically striped cap with its crown seen from above: Tonpa
  // names the three brothers one by one on his tour in episode 3; the manga
  // names them apart only in chapter 29, where the eldest confronts Killua.
  'amori': [
    {
      d: 'M30 130 C25 101 33 70 50 53 C67 36 96 34 115 54 C133 75 136 104 131 130',
    },
    { d: ellipse(80, 130, 51, 13) },
    { d: 'M29 130 V141 C44 160 116 160 131 141 V130', role: 'accent' },
    {
      d: 'M46 130 C39 105 47 65 61 48 M66 130 C61 97 68 54 76 41',
      role: 'soft',
    },
    {
      d: 'M88 130 C95 96 92 58 87 41 M110 130 C120 100 115 64 104 46',
      role: 'soft',
    },
    { d: 'M33 137 Q80 153 127 137', role: 'soft' },
    { d: 'M117 81 l7 -4 M121 95 l7 -4 M123 109 l7 -4', role: 'ambient' },
    {
      d: 'M46 143 L46 151 M66 147 V155 M89 147 V155 M111 142 V151',
      role: 'soft',
    },
    shadow(80, 179, 55),
  ],
  // Umori's brimmed cap, its projecting brim in tint: Tonpa names him on
  // his tour in episode 3; the manga names him only in chapter 29. No face
  // or lettering.
  'umori': [
    { d: 'M35 123 C32 85 41 52 72 46 C104 40 123 70 125 119' },
    { d: 'M36 110 C63 101 97 103 123 113', role: 'soft' },
    {
      d: 'M35 122 C18 128 7 140 17 147 C43 163 119 159 145 139 C152 132 136 123 125 119',
      role: 'accent',
    },
    { d: 'M17 147 C34 168 123 163 145 139', role: 'soft' },
    { d: 'M36 122 C59 133 96 135 125 119' },
    { d: 'M38 120 C63 111 99 114 122 123', role: 'soft' },
    { d: 'M76 46 C68 66 70 87 73 106', role: 'soft' },
    { d: 'M109 69 l8 -4 M114 82 l7 -4 M116 96 l7 -4', role: 'ambient' },
    { d: 'M34 147 Q78 155 116 145', role: 'soft' },
    shadow(80, 184, 61),
  ],
  // Imori's cap in 3/4, the crown's panels meeting at the button, the band in
  // tint and the visor coming forward with its edge and underside: Tonpa
  // names the youngest brother on his tour in episode 3; the manga names him
  // only in chapter 29.
  'imori': [
    { d: 'M36 126 C33 88 56 60 86 60 C116 60 134 90 130 124' },
    { d: circle(86, 62, 3.5), role: 'soft' },
    {
      d: 'M83 65 C66 78 58 104 60 136 M90 65 C104 80 110 104 110 136',
      role: 'soft',
    },
    {
      d: 'M36 126 C52 142 114 140 130 124 M35 114 C50 128 114 126 131 112 M36 126 L35 114 M130 124 L131 112',
      role: 'accent',
    },
    { d: 'M40 132 C22 144 14 162 34 170 C58 178 96 170 108 137' },
    { d: 'M17 161 C16 173 40 179 62 177', role: 'soft' },
    { d: 'M42 140 C30 150 28 160 40 164 C60 170 90 162 98 142', role: 'soft' },
    { d: 'M116 84 l7 -3 M120 97 l7 -3 M123 110 l6 -3', role: 'ambient' },
    shadow(80, 186, 54),
  ],
  // Ponzu's wide hat and its closed side flaps: episode 17 / chapter 30.
  // The bees stay out until their later revelation.
  'ponzu': [
    ...moved(PONZU_HAT, 'translate(4 -40) scale(0.95)'),
    {
      d: 'M46 96 Q51 133 17 161 L37 157 L31 174 Q58 169 68 143 M114 96 Q113 131 145 161 L124 157 L131 174 Q103 169 93 143',
    },
    {
      d: 'M55 103 L51 133 L64 113 L82 132 L75 111 L104 128 L100 105 M56 131 L67 145 L86 150 L103 132',
    },
    {
      d: 'M47 135 Q42 152 33 155 M111 127 Q115 145 123 151 M57 150 L48 166 M103 149 L115 163',
      role: 'soft',
    },
    shadow(80, 184, 63),
  ],
  // Bourbon's turban, standing, and one of his snakes coiled at its foot
  // with its head raised: Tonpa points him out as a snake charmer in
  // episode 3 and chapter 5, and his snakes guard the cave he hides in on
  // Zevil Island, episode 17 / chapter 30. No cave and no bees.
  'bourbon': [
    ...moved(BOURBON_TURBAN, 'translate(-8 34) scale(0.78)'),
    ...BOURBON_SNAKE,
    shadow(80, 184, 66),
  ],
  // Pokkle's bow and quiver of ordinary arrows: the roll call names him at
  // the end of the Fourth Phase in episode 18, the roster of chapter 23
  // prints his name. No poisoned arrow and no later Nen arrows.
  'pokkle': [
    ...moved(POKKLE_HEAD, 'translate(18 0) scale(0.76)'),
    ...moved(
      [
        { d: 'M40 32 C88 62 88 128 40 168' },
        { d: 'M44 30 C95 66 95 132 44 170', role: 'soft' },
        { d: 'M40 32 L56 100 L40 168', role: 'soft' },
        { d: 'M73 93 L70 115 L75 116 L78 95 Z', role: 'accent' },
        { d: 'M72 101 l4 1 M72 106 l4 1 M71 111 l4 1', role: 'soft' },
        { d: 'M100 99 L127 109 L106 176 Q94 184 83 166 Z' },
        { d: ellipse(113, 104, 14, 6) },
        { d: 'M103 100 L109 53 M113 101 L124 44 M121 104 L139 65' },
        {
          d: 'M106 68 L102 59 L109 53 L113 63 Z M120 60 L117 49 L124 44 L128 55 Z M133 80 L132 70 L139 65 L142 76 Z',
          role: 'soft',
        },
        { d: 'M108 121 L99 161', role: 'soft' },
        {
          d: 'M119 127 l-6 -3 M115 141 l-6 -3 M111 155 l-6 -3',
          role: 'ambient',
        },
      ],
      'translate(29 76) scale(0.59)',
    ),
    shadow(80, 188, 56),
  ],
  // Bodoro's martial-artist gi standing in 3/4 as he wears it, the sleeves
  // open at the cuffs, the collar crossed in tint, the belt knotted at the
  // front and the side turning away hatched: Tonpa names the kung-fu master
  // on his tour in episode 3; the manga names him only at the Final Phase,
  // in chapter 33.
  'bodoro': [
    {
      d: 'M56 58 L38 68 L20 114 L44 122 L48 100 V166 H110 V100 L114 122 L138 114 L120 64 L104 58',
    },
    { d: 'M56 58 C68 50 92 50 104 58', role: 'soft' },
    { d: 'M20 114 C16 124 40 132 44 122 M114 122 C112 132 140 124 138 114' },
    { d: 'M110 166 L122 158 V108 L120 64' },
    { d: 'M48 120 H110 L122 114 M48 130 H110 L122 124' },
    { d: 'M80 88 L96 120 M98 130 L102 166', role: 'soft' },
    { d: 'M112 146 l8 -5 M112 158 l8 -5 M112 106 l8 -5', role: 'ambient' },
    ...moved(BODORO_GI.collar, 'translate(80 70)'),
    ...moved(BODORO_GI.knot, 'translate(76 125)'),
    shadow(84, 184, 56),
  ],
  // Goz's spear, head up, its leaf-shaped blade in tint: the spearman in the
  // roster of chapter 23. Nothing of the trees he fells in chapter 26.
  'goz': [...GOZ_SPEAR, shadow(56, 184, 36)],
  // Agon's two-piece cloak standing in 3/4 as he wears it, the cape over
  // the shoulders in tint with its hem turning away, the long piece below
  // split down the front and falling open a little, its far side hatched:
  // the cloaked applicant in the roster of chapter 23. No sword: he draws
  // it from under the cloak only in chapter 28.
  'agon': [
    ...AGON_CAPE,
    {
      d: 'M32 114 C28 136 24 156 20 176 C36 182 60 184 78 182 M98 182 C112 182 128 178 140 172 C136 152 132 128 128 106',
    },
    { d: 'M84 117 C82 140 80 160 78 182 M92 116 C94 140 96 160 98 182' },
    {
      d: 'M52 122 C50 144 48 162 46 180 M112 118 C115 140 117 158 118 178',
      role: 'soft',
    },
    {
      d: 'M124 124 l8 -4 M126 140 l8 -4 M128 156 l8 -4 M130 170 l7 -4 M82 166 l10 -4 M80 178 l14 -5',
      role: 'ambient',
    },
    shadow(80, 192, 62),
  ],
  // Siper's sniper rifle in 3/4 on the slant, the scope in tint, and her
  // square sunglasses small and standing open beside it: the rifle is her
  // weapon from her first chapter, 22, and the 2011 anime shows her taking
  // aim through its scope in episode 15. She opens on the roster of chapter
  // 23. No needle and no body.
  'siper': [
    ...moved(SIPER_RIFLE, 'translate(4 22) rotate(-26 80 110)'),
    ...moved(SIPER_LENSES, 'translate(122 162) scale(0.4) translate(-80 -110)'),
    shadow(84, 186, 66),
  ],
  // Ryu's broadsword in its scabbard, hung on the slant from the loop of his
  // belt, the crossguard in tint and the far face of the scabbard hatched:
  // the swordsman in the roster of chapter 23.
  'ryu': [
    { d: 'M69 72 V170 L80 184 L91 170 V72 Z', transform: 'rotate(24 80 110)' },
    {
      d: 'M91 72 L96 69 V168 L91 170',
      role: 'soft',
      transform: 'rotate(24 80 110)',
    },
    {
      d: 'M69 82 H91 M69 160 H91',
      role: 'soft',
      transform: 'rotate(24 80 110)',
    },
    {
      d: 'M50 64 C50 61 52 60 55 60 H105 C108 60 110 61 110 64 V68 C110 71 108 72 105 72 H55 C52 72 50 71 50 68 Z',
      role: 'accent',
      transform: 'rotate(24 80 110)',
    },
    { d: 'M75 60 V30 M85 60 V30', transform: 'rotate(24 80 110)' },
    {
      d: 'M75 52 L85 48 M75 44 L85 40 M75 36 L85 32',
      role: 'soft',
      transform: 'rotate(24 80 110)',
    },
    { d: circle(80, 24, 6.5), transform: 'rotate(24 80 110)' },
    {
      d: 'M93 96 l6 -3 M93 116 l6 -3 M93 136 l6 -3',
      role: 'ambient',
      transform: 'rotate(24 80 110)',
    },
    { d: 'M66 94 H94 V106 H66 Z', transform: 'rotate(24 80 110)' },
    {
      d: 'M66 97 C48 94 28 98 10 106 M66 103 C48 100 28 104 10 112 M94 97 C112 92 132 92 152 98 M94 103 C112 98 132 98 152 104',
      role: 'soft',
      transform: 'rotate(24 80 110)',
    },
    shadow(80, 190, 40),
  ],
  // Kyu's sheathed saber on the slant as the hero, the curved scabbard
  // with its top face lit, its chape and mouth fittings and its underside
  // hatched, the hilt wound in bandages in tint with a loose end; under its
  // curve and smaller, his satchel with its flap and buckle: the applicant
  // in the roster of chapter 23.
  'kyu': [
    {
      d: 'M98 136 H134 V164 H98 Z M98 136 L103 131 H139 L134 136 M134 164 L139 159 V131',
    },
    {
      d: 'M98 136 V146 C98 149 100 150 103 150 H129 C132 150 134 149 134 146 V136',
      role: 'soft',
    },
    { d: 'M113 147 h6 v5 h-6 Z', role: 'soft' },
    { d: 'M136 142 l3 -2 M136 152 l3 -2', role: 'ambient' },
    { d: 'M44 144 C76 124 112 88 140 40 M52 152 C84 132 120 96 148 46' },
    { d: 'M48 148 C80 128 116 92 144 43', role: 'soft' },
    { d: 'M140 40 C143 33 152 38 148 46 M134 50 L143 56 M56 138 L64 148' },
    {
      d: 'M70 134 l3 5 M92 116 l3 5 M112 96 l3 5 M128 74 l3 5',
      role: 'ambient',
    },
    {
      d: 'M36 140 C40 134 50 136 52 144 C54 152 46 158 40 154 C35 151 33 145 36 140 Z',
    },
    { d: 'M40 148 L18 168 M44 152 L22 172 M18 168 Q14 174 22 172' },
    {
      d: 'M37 145 L41 156 M32 150 L36 161 M27 155 L31 166 M22 160 L26 170 M18 168 C10 176 14 184 6 192',
      role: 'accent',
    },
    shadow(82, 190, 64),
  ],
  // Shishito's vest standing in 3/4 as he wears it, turned to the right:
  // the near front wide and the far one narrow, the lapels folded back on
  // each side of the opening, the armholes, the badge pinned at the chest in
  // tint with no number on it, and the far side hatched: the applicant in
  // the roster of chapter 23.
  'shishito': [
    {
      d: 'M58 44 L36 54 C40 74 34 92 26 104 V166 H82 L72 46 M102 44 L118 52 C114 72 118 90 126 100 V162 L88 166 L94 46',
    },
    { d: 'M58 44 C66 38 90 38 102 44', role: 'soft' },
    { d: 'M126 100 L134 94 V156 L126 162', role: 'soft' },
    { d: 'M72 46 L60 70 L70 76 L78 104 M94 46 L104 66 L96 72 L90 100' },
    {
      d: 'M38 58 C46 70 48 84 42 96 M116 56 C110 68 108 80 112 92',
      role: 'soft',
    },
    { d: circle(52, 110, 8), role: 'accent' },
    { d: circle(52, 110, 4.5), role: 'soft' },
    { d: 'M30 150 H80 M90 150 H124', role: 'soft' },
    {
      d: 'M128 108 l4 -3 M128 122 l4 -3 M128 136 l4 -3 M128 150 l4 -3 M108 112 l8 -5 M108 126 l8 -5 M108 140 l8 -5',
      role: 'ambient',
    },
    shadow(80, 182, 58),
  ],
  // Kenmi's two arm braces, one standing on its wide end and one lying in
  // front of it, the bands in tint: the applicant in the roster of chapter
  // 23.
  'kenmi': [
    ...KENMI_BRACE,
    ...moved(
      KENMI_BRACE,
      'translate(120 150) rotate(-90) scale(0.75) translate(-60 -98)',
    ),
    shadow(70, 172, 60),
  ],
  // Sommy's long-sleeved shirt seen from behind as he wears it, the dark
  // cloth hatched, and his monkey clinging to its shoulder, seen from behind
  // with no face, holding out the badge it grabs from Leorio's open
  // briefcase, plain and in tint: chapter 25, episode 15. He climbs a tree
  // with the monkey on his back.
  'sommy': [
    {
      d: 'M54 76 C44 80 34 86 28 92 L12 160 L28 164 L40 116 V180 H96 V116 L108 164 L124 160 L108 92 M89 79.4 C86.5 78 84 77 82 76',
    },
    { d: 'M54 76 C62 81 74 81 82 76', role: 'soft' },
    {
      d: 'M12 160 L10 168 L26 172 L28 164 M124 160 L126 168 L110 172 L108 164',
      role: 'soft',
    },
    {
      d: 'M44 132 l8 -5 M44 146 l10 -6 M44 160 l10 -6 M44 174 l10 -6 M30 122 l5 -3 M27 136 l5 -3 M110 68 l4 -3 M110 80 l4 -3',
      role: 'ambient',
    },
    { d: ellipse(102, 74, 12, 16) },
    { d: circle(104, 48, 11) },
    {
      d: 'M93.5 44 C88 42 87 51 93 52 M114.5 44 C120 42 121 51 115 52',
      role: 'soft',
    },
    { d: 'M92 70 C84 78 84 88 90 94' },
    { d: 'M112 66 C122 60 128 50 131 40' },
    {
      d: 'M94 86 C90 92 94 98 100 96 M110 86 C114 92 110 98 104 98',
      role: 'soft',
    },
    { d: 'M106 90 C118 104 122 118 116 132 C112 140 104 136 108 130' },
    { d: circle(136, 32, 9), role: 'accent' },
    { d: circle(136, 32, 5), role: 'soft' },
    shadow(70, 190, 52),
  ],
  // The island seen from the air: two forested halves joined by a strip of
  // land, the cove in the strip in tint, a small islet beside it and the pale
  // water round the shore: the fourth phase's site, episode 14 / chapter 23.
  'zevil-island': [
    {
      d: 'M50 36 C46 54 50 74 64 84 M6 124 C0 150 18 176 48 182 M120 140 C118 160 102 174 82 180 M158 36 C164 56 152 76 130 86',
      role: 'ambient',
    },
    {
      d: 'M70 22 C84 10 112 10 130 18 C148 26 154 42 146 56 C140 70 126 76 112 80 C102 86 98 96 98 106 C112 116 114 134 106 150 C96 168 70 176 46 170 C22 164 10 146 16 126 C20 110 38 102 56 104 C70 100 80 92 80 80 C66 76 58 62 60 46 C60 36 62 28 70 22 Z',
    },
    { d: 'M104 86 C90 82 80 92 84 102 C87 110 96 110 99 106', role: 'accent' },
    {
      d: 'M43 72 C45.4 73.8 40.9 79.9 38.5 78.1 C38.5 81.7 29.5 81.7 29.5 78.1 C27.1 79.9 22.6 73.8 25 72 C22.6 70.2 27.1 64.1 29.5 65.9 C29.5 62.3 38.5 62.3 38.5 65.9 C40.9 64.1 45.4 70.2 43 72',
    },
    {
      d: 'M72 35 C67.7 32.3 72.7 24.3 77 27 C77 21.7 87 21.7 87 27 C91.3 24.3 96.3 32.3 92 35 M94 73 C89.7 70.9 93.7 62.9 98 65 C98 60.7 106 60.7 106 65 C110.3 62.9 114.3 70.9 110 73',
      role: 'soft',
    },
    {
      d: 'M96 31 C91.7 28.3 96.7 20.3 101 23 C101 17.7 111 17.7 111 23 C115.3 20.3 120.3 28.3 116 31 M69 57 C64.7 54.6 69.2 46.6 73.5 49 C73.5 44.2 82.5 44.2 82.5 49 C86.8 46.6 91.3 54.6 87 57',
      role: 'soft',
    },
    {
      d: 'M118 39 C113.7 36.3 118.7 28.3 123 31 C123 25.7 133 25.7 133 31 C137.3 28.3 142.3 36.3 138 39 M30 123 C25.7 120.3 30.7 112.3 35 115 C35 109.7 45 109.7 45 115 C49.3 112.3 54.3 120.3 50 123',
      role: 'soft',
    },
    {
      d: 'M89 53 C84.7 50.1 90.2 42.1 94.5 45 C94.5 39.1 105.5 39.1 105.5 45 C109.8 42.1 115.3 50.1 111 53 M62 163 C57.7 160.3 62.7 152.3 67 155 C67 149.7 77 149.7 77 155 C81.3 152.3 86.3 160.3 82 163',
      role: 'soft',
    },
    {
      d: 'M113 61 C108.7 58.1 114.2 50.1 118.5 53 C118.5 47.1 129.5 47.1 129.5 53 C133.8 50.1 139.3 58.1 135 61',
      role: 'soft',
    },
    {
      d: 'M56 121 C51.7 118.3 56.7 110.3 61 113 C61 107.7 71 107.7 71 113 C75.3 110.3 80.3 118.3 76 121 M34 163 C29.7 160.3 34.7 152.3 39 155 C39 149.7 49 149.7 49 155 C53.3 152.3 58.3 160.3 54 163',
      role: 'soft',
    },
    {
      d: 'M19 143 C14.7 140.6 19.2 132.6 23.5 135 C23.5 130.2 32.5 130.2 32.5 135 C36.8 132.6 41.3 140.6 37 143',
      role: 'soft',
    },
    {
      d: 'M43 143 C38.7 140.1 44.2 132.1 48.5 135 C48.5 129.1 59.5 129.1 59.5 135 C63.8 132.1 69.3 140.1 65 143',
      role: 'soft',
    },
    {
      d: 'M71 141 C66.7 138.1 72.2 130.1 76.5 133 C76.5 127.1 87.5 127.1 87.5 133 C91.8 130.1 97.3 138.1 93 141',
      role: 'soft',
    },
    {
      d: 'M85 121 C80.7 119.1 84.2 111.1 88.5 113 C88.5 109.3 95.5 109.3 95.5 113 C99.8 111.1 103.3 119.1 99 121',
      role: 'soft',
    },
  ],
} satisfies Drawings

/**
 * The same pins with the one in tint drawn up and out of the fan: the
 * disguise coming off. His stages show it each time he is Illumi again.
 */
const GITTARACKUR_UNMASKED: Stroke[] = [
  ...moved(PIN, 'translate(80 176) rotate(-34)'),
  ...moved(PIN, 'translate(80 176) rotate(-14)'),
  ...moved(TINTED_PIN, 'translate(87 112) rotate(6)'),
  ...moved(PIN, 'translate(80 176) rotate(26)'),
  shadow(80, 186, 40),
]

/**
 * The drawings that change with the story. A pin comes out of Gittarackur's
 * disguise at the final phase and again after the election vote, Bodoro's
 * gi is left empty when he dies, and the object of each applicant who dies
 * on Zevil Island is laid down.
 */
export const zevilRedrawn: Redrawings = {
  gittarackur: [
    // The same pins, three still fanned as they bristle from the disguise
    // and the one in tint drawn up and out of them: he takes a needle from
    // his ear and shows Killua his true appearance in episode 20 / chapter
    // 35. No face, only the pins.
    { episode: 20, chapter: 35, value: GITTARACKUR_UNMASKED },
    // The four pins fanned again, his first drawing: he comes to the vote
    // for the next chairman in the Gittarackur disguise, episode 137 /
    // chapter 320.
    { episode: 137, chapter: 320, value: zevilArt.gittarackur },
    // The pin drawn out of the fan again: he next sits with Hisoka in an
    // airship bar as Illumi, episode 139 / chapter 323.
    { episode: 139, chapter: 323, value: GITTARACKUR_UNMASKED },
  ],
  bodoro: [
    // The same gi empty and folded square on the floor, the same collar on
    // top and the same knot on its belt laid across it, the folds layered
    // on the near face and the far face hatched: his death is reported in
    // episode 20 / chapter 36.
    {
      episode: 20,
      chapter: 36,
      value: [
        { d: 'M32 88 H128 L140 134 H20 Z M20 134 V152 H140 V134' },
        { d: 'M22 140 H96 M22 146 H96', role: 'soft' },
        {
          d: 'M106 150 l8 -14 M118 150 l8 -14 M130 150 l8 -14',
          role: 'ambient',
        },
        { d: 'M24.7 116 H135.3 M22.9 123 H137.1' },
        ...moved(BODORO_GI.collar, 'translate(80 98) scale(1 0.6)'),
        ...moved(BODORO_GI.knot, 'translate(80 119.5)'),
        shadow(80, 184, 62),
      ],
    },
  ],
  bourbon: [
    // The same turban fallen on its side on the cave floor, the cloth
    // unwound from it and trailing on the ground, and his snakes loose and
    // spread away from it, no eyes drawn: his body is found in the cave,
    // dead of Ponzu's bees, in episode 17 / chapter 30.
    {
      episode: 17,
      chapter: 30,
      value: [
        ...moved(
          BOURBON_TURBAN,
          'translate(44 136) rotate(-90) scale(0.55) translate(-80 -112)',
        ),
        {
          d: 'M72 126 C88 132 90 158 106 162 C120 166 134 160 148 162 L152 168 M74 146 C82 152 88 168 104 170 C120 172 134 166 148 168',
        },
        { d: 'M90 146 C94 154 98 160 104 162 M126 164 l2 6', role: 'soft' },
        ...moved(
          BOURBON_SNAKE,
          'translate(126 128) scale(0.55) translate(-120 -150)',
        ),
        {
          d: 'M18 186 C26 178 36 192 46 184 C52 180 58 178 64 180 C68 176 76 178 74 182 C72 186 66 185 64 180',
        },
        {
          d: 'M96 190 C104 184 116 196 126 188 C132 184 138 182 144 184 C148 180 156 182 154 186 C152 190 146 189 144 184',
        },
        { d: 'M4 172 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  goz: [
    // The same spear laid flat on the ground beside the stump of a tree he
    // cut through: Gittarackur's needles kill him after the fight with
    // Hisoka in chapter 26. Episode 15 tells the same death.
    {
      episode: 15,
      chapter: 26,
      source: 'chapter',
      value: [
        ...moved(
          GOZ_SPEAR,
          'translate(82 166) rotate(58.9) scale(0.8) translate(-84 -96)',
        ),
        { d: ellipse(46, 108, 20, 6) },
        { d: ellipse(46, 108, 11, 3), role: 'soft' },
        {
          d: 'M26 108 V146 C22 150 18 152 14 152 M66 108 V146 C70 150 74 152 78 152',
        },
        { d: 'M58 118 l6 -4 M58 130 l6 -4 M58 142 l6 -4', role: 'ambient' },
        { d: 'M4 152 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  agon: [
    // The same cape laid flat on the cloak in a heap on the ground, and the
    // sword he drew lying bare in front of it, its hand guard to the left:
    // Hisoka cuts him down in chapter 28. Episode 16 shows the same death.
    {
      episode: 16,
      chapter: 28,
      source: 'chapter',
      value: [
        ...moved(
          AGON_CAPE,
          'translate(84 118) scale(0.9 0.42) translate(-80 -74)',
        ),
        {
          d: 'M18 150 C26 136 44 132 60 136 M108 136 C124 132 140 138 146 150 C120 158 46 158 18 150',
        },
        {
          d: 'M30 150 C40 146 50 140 58 138 M96 153 C104 147 114 142 124 141',
          role: 'soft',
        },
        { d: 'M38 169 L152 166 L38 175' },
        { d: `${circle(11, 172, 3.5)} M15 169.5 H32 M15 174.5 H32` },
        { d: 'M34 160 L36 184' },
        { d: 'M34 163 C24 156 12 160 11 168.5', role: 'soft' },
        { d: 'M4 160 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  siper: [
    // The same rifle laid flat on the ground, and the same sunglasses
    // folded shut beside it, with no one near them: Gittarackur hands Hisoka
    // her badge and reports killing its owner in chapter 26. Episode 15
    // tells it too; neither is drawn here as a body.
    {
      episode: 15,
      chapter: 26,
      source: 'chapter',
      value: [
        ...moved(SIPER_RIFLE, 'translate(0 42)'),
        ...moved(
          [...SIPER_LENSES, { d: 'M30 108 L126 102', role: 'soft' }],
          'translate(128 166) rotate(-6) scale(0.4 0.22) translate(-80 -110)',
        ),
        { d: 'M4 172 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
}
