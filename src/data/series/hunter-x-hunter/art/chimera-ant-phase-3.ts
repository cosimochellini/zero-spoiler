import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * Komugi's gungi board in 3/4: its top, its thickness and the hatched
 * near-right edge. Both her drawings keep it.
 */
const KOMUGI_BOARD: Stroke[] = [
  { d: 'M12 114 L92 90 L150 118 L70 142 Z' },
  { d: 'M12 114 V124 L70 152 L150 128 V118 M70 142 V152' },
  {
    d: 'M80 148 l5 -6 M96 143.5 l5 -6 M112 139 l5 -6 M128 134.5 l5 -6 M142 130.5 l4 -5',
    role: 'ambient',
  },
]

/** The two single pieces on Komugi's board, which both drawings keep. */
const KOMUGI_PIECES: Stroke[] = [
  {
    d: 'M104.8 123.8 L97.7 120.6 L87.8 120.6 L80.7 123.8 L80.7 128.2 L87.8 131.4 L97.7 131.4 L104.8 128.2 Z M80.7 128.2 V134.2 L87.8 137.4 H97.7 L104.8 134.2 V128.2 M87.8 131.4 V137.4 M97.7 131.4 V137.4',
    role: 'soft',
  },
  {
    d: 'M130.3 104.8 L123.2 101.6 L113.3 101.6 L106.2 104.8 L106.2 109.2 L113.3 112.4 L123.2 112.4 L130.3 109.2 Z M106.2 109.2 V115.2 L113.3 118.4 H123.2 L130.3 115.2 V109.2 M113.3 112.4 V118.4 M123.2 112.4 V118.4',
    role: 'soft',
  },
]

/**
 * Welfin's blue shirt from behind, a little turned, its sleeves, the folds
 * down the back and the far side hatched; his hair covers the collar and the
 * tops of the shoulders. All three of his drawings keep it.
 */
const WELFIN_SHIRT: Stroke[] = [
  {
    d: 'M55 32 L32 13 Q25 35 48 48 L40 50 L20 67 L30 74 L46 68 M99 26 L119 11 Q121 27 104 40',
  },
  {
    d: 'M38 24 L49 37 M106 28 L112 21 M21 66 L27 65 L28 70 M32 69 L38 67',
    role: 'soft',
  },

  {
    d: 'M43 73 Q31 78 28 82 L16 102 L32 110 L42 86 L44 170 H110 L112 88 L118 106 L132 100 L122 62 Q118 59 114 57',
  },
  { d: 'M16 102 Q22 108 32 110 M118 106 Q126 104 132 100', role: 'soft' },
  { d: 'M66 116 Q70 140 64 166 M90 112 Q88 140 94 166', role: 'soft' },
  {
    d: 'M100 116 l8 -5 M100 132 l9 -6 M100 148 l9 -6 M100 164 l8 -5 M120 74 l5 -3 M124 88 l5 -3',
    role: 'ambient',
  },
]
/** His long blond hair, the crown of his head and the locks over the collar. */
const WELFIN_HAIR: Stroke[] = [
  {
    d: 'M49 50 L57 32 L48 28 L68 16 L65 9 L92 17 L89 10 L107 33 L100 31 Q108 57 128 68 L119 70 L132 83 L107 77 L114 91 L97 84 L91 96 L78 85 L65 93 L67 80 L48 87 L54 74 L37 78 L53 57 Z',
    role: 'accent',
  },
  {
    d: 'M73 24 Q50 52 63 64 M81 21 Q85 55 71 72 M90 25 Q94 61 108 71 M88 48 L90 79',
    role: 'soft',
  },
]
/**
 * Missileman on his back: the launcher, its shrunken head drawn as a knob,
 * and its four limbs, each holding a missile, the tips in tint.
 */
const WELFIN_MISSILEMAN: Stroke[] = [
  { d: `${ellipse(80, 130, 15, 19)} ${circle(80, 106, 5)}` },
  { d: 'M68 124 Q80 129 92 124 M69 140 Q80 145 91 140', role: 'soft' },
  {
    d: 'M66 122 L53 110 M94 122 L107 110 M66 140 L51 150 M94 140 L109 150',
    role: 'soft',
  },
  {
    d: 'M47 114 V104 M53 114 V104 M47 114 H53 M107 114 V104 M113 114 V104 M107 114 H113 M45 156 V146 M51 156 V146 M45 156 H51 M109 156 V146 M115 156 V146 M109 156 H115',
  },
  {
    d: 'M47 104 L50 98 L53 104 M107 104 L110 98 L113 104 M45 146 L48 140 L51 146 M109 146 L112 140 L115 146',
    role: 'accent',
  },
]
const WELFIN_SHADOW = shadow(74, 184, 50)

/**
 * Flutter's wings folded together and lying flat: the fore wing, the hind
 * wing under it and their veins. His death draws all three; Ikalgo's
 * disguise in his body draws the two outlines alone, so they stay open at
 * tile size over the rifle.
 */
const FLUTTER_FORE_WING =
  'M20 140 C40 128 96 124 140 130 C146 134 142 138 134 138 C96 140 48 142 20 140 Z'
const FLUTTER_HIND_WING =
  'M20 140 C42 136 96 136 136 144 C142 148 136 152 128 151 C94 150 48 146 20 140 Z'
const FLUTTER_WING_VEINS: Stroke = {
  d: 'M22 139 C50 132 96 128 132 132 M22 141 C50 141 96 142 130 147 M56 132 L54 138 M84 129 L82 136 M64 141 L62 146 M96 143 L94 148',
  role: 'soft',
}

/**
 * Flutter's back: his two pairs of transparent wings spread over the Korean
 * collar and the baggy shoulders of his loose top, the fore pair in tint, the
 * veins soft and the far side of the top hatched. Both his living drawings
 * keep it.
 */
const FLUTTER_BACK: Stroke[] = [
  {
    d: 'M68 60 C52 62 36 70 28 84 C20 102 20 128 24 152 L40 154 C42 136 44 120 46 108 V166 H114 V108 C116 120 118 136 120 154 L136 152 C140 128 140 102 132 84 C124 70 108 62 92 60',
  },
  { d: 'M68 62 V54 Q80 50 92 54 V62 Q80 58 68 62 Z' },
  {
    d: 'M58 68 Q54 90 58 112 M102 68 Q106 90 102 112 M30 120 Q34 136 32 150 M130 120 Q126 136 128 150',
    role: 'soft',
  },
  {
    d: 'M120 98 l8 -5 M122 114 l9 -6 M124 130 l9 -6 M104 142 l8 -5 M104 158 l8 -5',
    role: 'ambient',
  },
  {
    d: 'M74 84 C60 64 34 48 10 46 C4 52 14 60 30 66 C46 72 62 80 74 90 M86 84 C100 64 126 48 150 46 C156 52 146 60 130 66 C114 72 98 80 86 90',
    role: 'accent',
  },
  {
    d: 'M74 94 C58 98 32 108 14 122 C10 130 26 130 40 124 C54 116 66 106 74 100 M86 94 C102 98 128 108 146 122 C150 130 134 130 120 124 C106 116 94 106 86 100',
  },
  {
    d: 'M73 87 C54 66 32 54 12 49 M50 64 L46 71 M32 55 L28 62 M87 87 C106 66 128 54 148 49 M110 64 L114 71 M128 55 L132 62 M73 97 C54 104 34 114 16 124 M50 106 L48 115 M87 97 C106 104 126 114 144 124 M110 106 L112 115',
    role: 'soft',
  },
]
/** Three of his Satellite Dragonflies flying out over him. */
const FLUTTER_DRAGONFLIES: Stroke = {
  d: 'M14 30 l14 -7 M19 27.5 q-4 -6 -8 -3 M19 27.5 q2 -7 6 -6 M98 24 l14 -7 M103 21.5 q-4 -6 -8 -3 M103 21.5 q2 -7 6 -6 M120 36 l14 -7 M125 33.5 q-4 -6 -8 -3 M125 33.5 q2 -7 6 -6',
  role: 'ambient',
}
const FLUTTER_SHADOW = shadow(80, 182, 50)

/**
 * The branch Meleoron's tail hangs in front of, with its leafy twig and
 * the hatching under it; the tail's upper half with its rings. His drawings
 * keep them.
 */
const MELEORON_BRANCH: Stroke[] = [
  {
    d: 'M2 92 Q34 88 63 81.5 M81.5 78 Q118 70 158 62 M2 104 Q36 100 65 93 M82.5 90 Q122 82 158 74',
  },
  {
    d: 'M126 70 C134 58 144 50 154 44 M144 50 C146 40 156 38 156 44 C154 50 148 52 144 50 Z M136 58 C134 48 140 42 146 44 C146 52 140 56 136 58 Z',
    role: 'soft',
  },
  {
    d: 'M20 101 l5 -4 M40 99 l5 -4 M96 89 l5 -4 M114 86 l5 -4 M144 78 l5 -4 M78 20 l5 -3 M79 44 l5 -3 M81 68 l5 -3',
    role: 'ambient',
  },
  {
    d: 'M26 96 Q32 98 38 96 M104 82 Q110 83 116 80 M61 30 Q67 33 75 30 M62 56 Q69 59 77 56 M65 84 Q72 87 81 82',
    role: 'soft',
  },
]

// The gathered hood and drawstrings above Meleoron’s coiled tail.
const MELEORON_HOOD: Stroke[] = [
  {
    d: 'M29 91 Q17 82 32 70 L43 30 Q47 14 67 10 L91 13 Q107 17 111 36 L122 73 Q135 84 120 94 L94 84 Q75 93 51 84 Z',
  },
  { d: 'M42 72 Q50 36 73 33 Q99 35 107 75 Q71 91 42 72 Z' },
  {
    d: 'M49 53 L62 48 L80 50 L97 45 M59 51 Q55 64 68 70 L88 66 L95 49 M53 81 L43 103 M92 83 L99 98',
  },
  {
    d: 'M46 35 L55 25 M61 18 L76 21 M101 31 L109 63 M37 78 L46 82 M101 80 L115 83',
    role: 'soft',
  },
]
const MELEORON_TAIL = 'M60 4 C60 34 62 64 66 96 M76 4 C76 34 78 62 82 92'
const MELEORON_SHADOW = shadow(84, 180, 32)
/**
 * The tail fading out, its lower half broken open lines and the curl gone,
 * the half still seen in tint: his Perfect Plan stage and the ability's
 * drawing keep it.
 */
const MELEORON_FADING: Stroke[] = [
  ...MELEORON_BRANCH,
  { d: MELEORON_TAIL, role: 'accent' },
  {
    d: 'M66 96 L67.5 101 M70 107 L72 112 M82 92 L84.5 97 M88 104 L90 110 M93 117 L94 122',
    role: 'ambient',
  },
]

/**
 * Ikalgo's air rifle, the Fleadom, aimed up and to the right: barrel,
 * muzzle, sight, trigger guard and stock, the stock's far side hatched.
 * His first drawing and his disguise in Flutter's body both draw it.
 */
const IKALGO_RIFLE: Stroke[] = [
  { d: 'M70.1 87.8 L124.9 46 M74.3 93.3 L129.1 51.5' },
  { d: 'M124.9 46 A1.6 3 -37.3 1 1 129.1 51.5 A1.6 3 -37.3 1 1 124.9 46' },
  { d: 'M114 54.4 L110.5 49.8 L114.1 47 L117.6 51.6', role: 'soft' },
  { d: 'M74.3 93.3 L78.5 98.8 L111.4 73.7 Q115 70.9 110.8 65.4' },
  {
    d: 'M70.1 87.8 L50.8 96.7 L6.5 133.4 L23.9 156.3 C34.9 147.9 44.5 137.7 49 128.5 Q55.4 117.9 64.1 114.1 L78.5 98.8',
  },
  {
    d: 'M65.2 111.8 Q73.3 118.6 79.9 112.1 Q82.2 107.5 75.5 102.5 M69.8 108.3 L74.2 112.2',
    role: 'soft',
  },
  {
    d: 'M16.9 135.6 Q31.1 127.7 42.5 116.1 M24.3 141.6 Q34.8 136.4 42.6 127.6 M85.5 89.1 L103.8 75.1',
    role: 'soft',
  },
  {
    d: 'M24.6 145.7 L31 146.6 M31.9 140.1 L38.3 141 M39.2 134.5 L45.6 135.4 M85.2 84.9 L91.7 85.8 M96.2 76.6 L102.7 77.4',
    role: 'ambient',
  },
]
/** The octopus tentacle wound twice round the stock, and its suckers. */
const IKALGO_TENTACLE: Stroke[] = [
  {
    d: 'M147.1 143.3 C115.9 144 85.4 138.3 60 120.1 M149.7 124 C118 127.9 89 124 69.6 109.9 M60 120.1 L38 106.5 M69.6 109.9 L48.3 97.2 M51.1 131.2 L27.8 115.8 M59.6 123.3 L36.2 107.9 M36.2 107.9 C25.3 97.4 4.7 104.5 4.8 116 C4.9 127.5 17.7 129.2 19.1 119.5 C18.1 114.5 13 115.4 14 120.5 M27.8 115.8 C21.7 111.7 14.9 114 14 120.5',
    role: 'accent',
  },
  {
    d: 'M145.2 133.2 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0 M125.9 130.6 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0 M105.1 126.2 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0',
    role: 'soft',
  },
]
/** The bullet-shaped flea leaving the muzzle, with its motion lines. */
const IKALGO_FLEA: Stroke[] = [
  {
    d: 'M138 40.4 Q140 31.6 152.6 29.2 Q147 40.7 138 40.4 Z M143.8 40.3 L145.4 46.3 M148.3 36.8 L152.7 40.7',
    role: 'soft',
  },
  { d: 'M128.8 35.8 L117.8 44.2 M139.9 50.5 L132.6 56', role: 'ambient' },
]
const IKALGO_GROUND: Stroke[] = [
  { d: 'M4 166 H156', role: 'ambient', dashed: true },
  shadow(72, 176, 54),
]

export const CHIMERA_ANT_PHASE_3_DRAWINGS = {
  // A street of plain apartment blocks with a steel pylon at the corner and an
  // army tank in the road, its turret in tint: the city where Killua tells the
  // residents to flee and one shouts back at him, chapter 235 and episode 100.
  'luonton-city': [
    { d: 'M54 124 L54 44 L94 44 L94 123.6 M-4 124 V78 H20 V124' },
    {
      d: 'M54 44 L63 39.1 L103 39.1 L103 112.5 M94 44 L103 39.1',
      role: 'soft',
    },
    {
      d: 'M60 54 h6 M71 54 h6 M82 54 h6 M60 65 h6 M71 65 h6 M82 65 h6 M60 76 h6 M71 76 h6 M82 76 h6 M60 87 h6 M71 87 h6 M82 87 h6 M60 98 h6 M71 98 h6 M82 98 h6 M60 109 h6 M71 109 h6 M82 109 h6',
      role: 'soft',
    },
    { d: 'M110 112.5 L110 60 L146 60 L146 124' },
    { d: 'M110 60 L119 55 H155 V119 L146 124 M146 60 L155 55', role: 'soft' },
    {
      d: 'M116 70 L122 70 M126 70 L132 70 M136 70 L142 70 M116 81 L122 81 M126 81 L132 81 M136 81 L142 81 M116 92 L122 92 M126 92 L132 92 M136 92 L142 92 M116 103 L122 103 M126 103 L132 103 M136 103 L142 103 M126 114 L132 114 M136 114 L142 114',
      role: 'soft',
    },
    {
      d: 'M-4 78 L4 73.6 H28 V119.6 L20 124 M20 78 L28 73.6 M104 112 V108 H116 V112',
      role: 'soft',
    },
    {
      d: 'M2 88 h6 M12 88 h6 M2 99 h6 M12 99 h6 M2 110 h6 M12 110 h6',
      role: 'soft',
    },
    {
      d: 'M-2 124 L93.9 124 M127.4 124 L162 124 M126 118 l6 6 M132 132 l8 8 M142 132 l8 8',
      role: 'ambient',
    },
    {
      d: 'M22 150 L36 12 M58 150 L42 12 M36 12 H42 M39 12 V2 M26 40 H52 M22 64 H56',
    },
    {
      d: 'M34 32 L46 50 M44 32 L32 50 M31 58 L51 84 M47 58 L29 84 M28 90 L55 118 M51 90 L26 118 M25 122 L58 148 M55 122 L22 148',
      role: 'soft',
    },
    { d: 'M66 146 L72 128 H146 L156 146 Z M66 146 C64 164 158 164 156 146' },
    {
      d: 'M73.8 149 C73.8 146.7 75.7 144.8 78 144.8 C80.3 144.8 82.2 146.7 82.2 149 C82.2 151.3 80.3 153.2 78 153.2 C75.7 153.2 73.8 151.3 73.8 149 Z M87.8 152 C87.8 149.7 89.7 147.8 92 147.8 C94.3 147.8 96.2 149.7 96.2 152 C96.2 154.3 94.3 156.2 92 156.2 C89.7 156.2 87.8 154.3 87.8 152 Z M101.8 152 C101.8 149.7 103.7 147.8 106 147.8 C108.3 147.8 110.2 149.7 110.2 152 C110.2 154.3 108.3 156.2 106 156.2 C103.7 156.2 101.8 154.3 101.8 152 Z M115.8 152 C115.8 149.7 117.7 147.8 120 147.8 C122.3 147.8 124.2 149.7 124.2 152 C124.2 154.3 122.3 156.2 120 156.2 C117.7 156.2 115.8 154.3 115.8 152 Z M129.8 152 C129.8 149.7 131.7 147.8 134 147.8 C136.3 147.8 138.2 149.7 138.2 152 C138.2 154.3 136.3 156.2 134 156.2 C131.7 156.2 129.8 154.3 129.8 152 Z M141.8 149 C141.8 146.7 143.7 144.8 146 144.8 C148.3 144.8 150.2 146.7 150.2 149 C150.2 151.3 148.3 153.2 146 153.2 C143.7 153.2 141.8 151.3 141.8 149 Z',
      role: 'soft',
    },
    {
      d: 'M92 128 L98 112 H122 L130 128 Z M97 116 L62 108 M96 120 L62 112 M62 106 V114',
      role: 'accent',
    },
    { d: 'M10 164 H162', role: 'ambient' },
    shadow(100, 172, 48),
  ],
  // A gungi board in 3/4 with three pieces stacked on one square, the
  // top one in tint, two single pieces on the board, the grid soft and
  // the board's edge hatched: the game Komugi plays against the King,
  // episode 103, before she tells him her name in chapter 257. No
  // lettering on the pieces.
  'komugi': [
    // Komugi’s star-shaped tufts and two low bunches over the gungi board.
    {
      d: 'M47 58 L28 48 L48 46 L33 27 L58 37 L53 15 L72 29 L81 7 L88 28 L108 12 L103 36 L128 24 L112 46 L133 49 L112 58 L102 72 L101 55 L88 62 L80 47 L72 62 L58 54 L56 73 Z',
    },
    {
      d: 'M45 58 C26 47 20 60 6 54 Q6 85 21 86 L20 94 Q40 93 48 70 Z M115 58 C134 47 140 60 154 54 Q154 85 139 86 L140 94 Q120 93 112 70 Z',
    },
    {
      d: 'M21 59 Q18 75 29 85 M34 58 Q29 69 39 78 M139 59 Q142 75 131 85 M126 58 Q131 69 121 78 M60 40 Q80 51 100 40',
      role: 'soft',
    },

    ...KOMUGI_BOARD,
    {
      d: 'M32 108 L79.4 130.9 M52 102 L70.4 110.9 M106.1 128.1 L110 130 M97.1 108.1 L104.9 111.9 M122 120.2 L130 124 M26.5 121 L70.5 107.8 M97.1 99.8 L106.5 97 M41 128 L73.8 118.2 M97 111.2 L105 108.8 M55.5 135 L79.5 127.8 M102.5 120.9 L109.9 118.7 M131.5 112.2 L135.5 111',
      role: 'soft',
    },
    {
      d: 'M71.7 108.2 V114.2 L78.8 117.4 H88.7 L95.8 114.2 V108.2 M78.8 111.4 V117.4 M88.7 111.4 V117.4 M71.7 102.2 V108.2 L78.8 111.4 H88.7 L95.8 108.2 V102.2 M78.8 105.4 V111.4 M88.7 105.4 V111.4',
    },
    {
      d: 'M95.8 91.8 L88.7 88.6 L78.8 88.6 L71.7 91.8 L71.7 96.2 L78.8 99.4 L88.7 99.4 L95.8 96.2 Z M71.7 96.2 V102.2 L78.8 105.4 H88.7 L95.8 102.2 V96.2 M78.8 99.4 V105.4 M88.7 99.4 V105.4',
      role: 'accent',
    },
    ...KOMUGI_PIECES,
    shadow(80, 166, 62),
  ],
  // Remora's tail, a lizard's ending in a fish's forked fin, curving up
  // toward the viewer so its underside shows as a second face, hatched,
  // the fin in tint with its rays soft, and beside it on the ground the
  // round badge he pins to Killua's back in chapter 238 and episode 101,
  // in 3/4. No lettering on the badge.
  'remora': [
    {
      d: 'M4 112 C34 100 62 96 88 84 C104 76 114 64 118 52 M6 140 C40 140 74 130 100 112 C112 102 120 90 124 72',
    },
    { d: 'M5 128 C40 124 70 116 94 100 C108 90 116 78 120 64', role: 'soft' },
    {
      d: 'M118 52 C122 38 130 24 144 14 C140 32 136 46 132 60 C142 66 152 72 158 84 C146 84 132 80 124 72',
      role: 'accent',
    },
    { d: 'M124 58 L138 26 M128 68 L150 80', role: 'soft' },
    { d: 'M36 104 Q38 114 36 126 M64 97 Q66 106 64 118', role: 'soft' },
    {
      d: 'M20 138 l4 -8 M40 136 l4 -8 M60 130 l4 -8 M80 122 l4 -8 M98 110 l4 -7 M110 98 l4 -6',
      role: 'ambient',
    },
    { d: `${ellipse(110, 156, 14, 6)} ${ellipse(110, 156, 8, 3.4)}` },
    { d: 'M96 156 V160 C96 166 124 166 124 160 V156', role: 'soft' },
    { d: 'M4 170 H156', role: 'ambient', dashed: true },
    shadow(80, 180, 60),
  ],
  // A television in 3/4 on its legs, the screen showing a reporter's
  // microphone held out for the interview, the microphone in tint and the
  // side hatched: the news report where the officer Tsukuma tells of the
  // lobster-like monster, chapter 224. No face on the screen.
  'tsukuma': [
    { d: 'M20 54 H112 V136 H20 Z' },
    { d: 'M20 54 L48 44 H140 L112 54 M140 44 V126 L112 136' },
    {
      d: 'M34 64 H86 Q94 64 94 72 V118 Q94 126 86 126 H34 Q26 126 26 118 V72 Q26 64 34 64 Z',
    },
    { d: circle(56, 88, 9), role: 'accent' },
    {
      d: 'M50 82 L62 94 M48 88 L56 96 M56 80 L64 88 M50 94 L62 82',
      role: 'soft',
    },
    { d: 'M61 95 L76 112 M55 99 L70 116 L76 112' },
    { d: 'M73 115 Q78 124 94 120', role: 'soft' },
    { d: `${circle(104, 76, 3)} ${circle(104, 90, 3)}`, role: 'soft' },
    { d: 'M100 104 h8 M100 110 h8 M100 116 h8', role: 'soft' },
    { d: 'M32 74 Q30 86 32 96', role: 'soft' },
    { d: 'M78 44 L62 20 M86 44 L106 16', role: 'soft' },
    {
      d: 'M118 64 l16 -6 M118 80 l16 -6 M118 96 l16 -6 M118 112 l16 -6',
      role: 'ambient',
    },
    { d: 'M30 136 L26 150 M104 136 L108 150 M134 128 V142' },
    { d: 'M4 150 H156', role: 'ambient', dashed: true },
    shadow(80, 158, 56),
  ],
  // Pell's shell in 3/4, round as a ladybug's and parted where it opens,
  // in tint, its far side hatched, his round head under it and the four
  // spiked arms reaching forward, and the joystick that steers him small
  // on the ground beside: Shalnark crushes both in episode 96, so this
  // drawing stays.
  'pell': [
    {
      d: 'M24 112 C24 60 120 50 136 100 C132 120 44 132 24 112 Z',
      role: 'accent',
    },
    { d: 'M86 57 Q70 90 76 125 M24 112 C46 102 110 96 136 100', role: 'soft' },
    {
      d: 'M104 66 l8 -5 M114 78 l9 -6 M120 92 l10 -6 M110 104 l9 -6',
      role: 'ambient',
    },
    { d: ellipse(58, 128, 12, 6) },
    {
      d: 'M40 122 L22 138 L10 130 M22 138 l-3 6 M16 134 l-4 4 M10 130 l-6 -2 M50 130 L40 150 L26 154 M40 150 l2 6 M33 152 l0 6 M26 154 l-6 2',
    },
    {
      d: 'M98 122 L114 142 L128 140 M114 142 l0 6 M121 141 l2 6 M128 140 l6 -2 M120 114 L138 124 L148 116 M138 124 l4 5 M143 120 l5 3 M148 116 l2 -6',
    },
    { d: 'M68 132 L64 150 M88 130 L92 150', role: 'soft' },
    {
      d: 'M122 172 L136 166 L150 172 L136 178 Z M122 172 V175 L136 181 L150 175 V172 M136 178 V181',
      role: 'soft',
    },
    { d: `M136 172 V160 ${circle(136, 158, 2.5)}`, role: 'soft' },
    { d: 'M4 158 H156', role: 'ambient', dashed: true },
    shadow(80, 166, 52),
  ],
  // Flutter's two pairs of transparent wings spread from his back over the
  // Korean collar and the baggy shoulders of his loose top, seen from
  // behind, the fore pair in tint, the veins soft and the far side of the
  // top hatched: the Ant who watches Killua from high above in chapter 235
  // and episode 100. No face, and no dragonflies, which are his Nen.
  'flutter': [...FLUTTER_BACK, FLUTTER_SHADOW],
  // A bull's two horns on the poll of his head in 3/4, thick at the base
  // with their rings soft, the near horn's tip in tint and the far horn,
  // turning away, hatched beneath, a few curls of hair between them: the
  // bull-like Ant whose super strength Pike names in chapter 227. No face.
  'bihorn': [
    { d: 'M50 118 C26 116 12 98 14 74 M62 102 C42 98 30 86 24 70' },
    {
      d: 'M14 74 C13 62 13 52 16 42 Q17 45 19 46 C20 54 21 62 24 70',
      role: 'accent',
    },
    {
      d: 'M50 118 Q46 108 62 102 M41 114 Q37 102 53 98 M33 108 Q29 96 45 92',
      role: 'soft',
    },
    {
      d: 'M108 104 C126 102 136 84 132 52 Q131 54 129 56 C124 78 114 92 100 96',
    },
    { d: 'M100 96 Q104 100 108 104 M112 101 Q108 95 106 94', role: 'soft' },
    {
      d: 'M118 101 l5 -5 M126 94 l5 -5 M131 82 l4 -4 M20 100 l6 -4 M28 110 l6 -4',
      role: 'ambient',
    },
    {
      d: 'M62 102 C74 94 90 94 100 96 M50 118 C64 130 100 128 114 112 C116 108 112 104 108 104',
    },
    {
      d: 'M66 106 C62 96 70 92 76 96 M80 104 C78 92 88 88 92 94 M70 116 C68 108 74 104 80 108 M88 114 C90 106 98 104 100 110',
      role: 'soft',
    },
    { d: 'M92 126 l6 -4 M102 122 l6 -4', role: 'ambient' },
    shadow(70, 150, 50),
  ],
  // The city at night: thin towers with pointed tops over domed halls, the lit
  // arches of the largest in tint: the city Knuckle names as the place to
  // meet, chapter 243 and episode 102.
  'mandai-city': [
    {
      d: 'M112 22 h0.01 M60 30 h0.01 M144 14 h0.01 M88 16 h0.01 M40 44 h0.01 M124 50 h0.01',
      role: 'ambient',
    },
    {
      d: 'M23 122.5 L23 58 M37 58 L37 150 M20 58 L40 58 M24 58 L24 49 L36 49 L36 58 M24 49 L30 32 L36 49 M20 80 L40 80 L40 84 L20 84 L20 80',
    },
    { d: 'M30 63 v11 M30 90 v10 M30 110 v10', role: 'soft' },
    {
      d: 'M128 106.5 L128 74 M140 74 L140 150 M125 74 L143 74 M129 74 L129 65 L139 65 L139 74 M129 65 L134 48 L139 65 M125 96 L143 96 L143 100 L125 100 L125 96',
    },
    { d: 'M134 79 L134 90 M134 106 L134 111.3', role: 'soft' },
    {
      d: 'M98 150 L98 48 M110 48 L110 111.3 M95 48 L113 48 M99 48 L99 39 L109 39 L109 48 M99 39 L104 22 L109 39 M95 70 L113 70 L113 74 L95 74 L95 70',
    },
    { d: 'M104 53 v11 M104 80 v10 M104 100 v10', role: 'soft' },
    { d: 'M45 150 V100 C45 71.7 87 71.7 87 100 V150 M43 100 H89' },
    {
      d: 'M66 86 V74 M140 150 V128 H160 V150 M0 150 V122 H26 V150 M-2 122 H28',
    },
    {
      d: 'M50 150 V126 C50 118 60 118 60 126 V150 M61.5 150 V126 C61.5 118 71.5 118 71.5 126 V150 M73 150 V126 C73 118 82 118 82 126 V150',
      role: 'accent',
    },
    { d: 'M47 108 H85 M5 130 v6 M12 130 v6 M19 130 v6', role: 'soft' },
    { d: 'M107 150 V120 C107 99.8 137 99.8 137 120 V150 M105 120 H139' },
    { d: 'M112 128 v8 M118 128 v8 M125 128 v8 M132 128 v8', role: 'soft' },
    {
      d: 'M70 92 l8 -3 M80 98 l5 -3 M107 60 l3 -2 M107 76 l3 -2 M107 90 l3 -2 M33 70 l4 -2 M33 92 l4 -2 M33 106 l4 -2',
      role: 'ambient',
    },
    { d: 'M-2 150 H162', role: 'ambient' },
    shadow(80, 159, 66),
  ],
  // The capital's great avenue at night, running between long blocks to a
  // columned hall under the hills, the street lamps in tint: Peijin, where the
  // country's people are gathered, chapter 243, and where Gon asks Pitou to
  // come with him, episode 116.
  'peijin': [
    {
      d: 'M6.9 53.1 C22.7 44.3 37.7 41.5 54 48 C74 34 98 36 116 46 C131.5 40.8 145.5 43.1 158 50.2',
      role: 'ambient',
    },
    {
      d: 'M44 98 L44 64 L66.5 64 M93.5 64 L116 64 L116 98 M40 64 L66.5 64 M93.5 64 L120 64 L120 60 L93.5 60 M66.5 60 L40 60 L40 64',
    },
    { d: 'M52 70 V98 M60 70 V98 M100 70 V98 M108 70 V98', role: 'soft' },
    { d: 'M66 98 V54 H94 V98 M62 54 L80 40 L98 54 Z M80 40 V26' },
    { d: 'M72 62 V88 M80 62 V88 M88 62 V88', role: 'soft' },
    { d: 'M-4 46 L36 70 V104' },
    {
      d: 'M-4 66 L36 80 M-4 86 L36 89 M-4 106 L36 97 M12 56 V124 M25 64 V112',
      role: 'soft',
    },
    { d: 'M164 46 L124 70 V104' },
    {
      d: 'M164 66 L124 80 M164 86 L124 89 M164 106 L124 97 M148 56 V124 M135 64 V112',
      role: 'soft',
    },
    {
      d: 'M160 58 l-8 6 M160 78 l-8 5 M160 98 l-8 3 M144 72 l-6 5',
      role: 'ambient',
    },
    { d: 'M36 98 H124 M66 98 L4 176 M94 98 L156 176' },
    { d: 'M80 104 V110 M80 118 V127 M80 138 V151 M80 164 V180', role: 'soft' },
    {
      d: 'M62 104 V88 M60 85 C60 83.9 60.9 83 62 83 C63.1 83 64 83.9 64 85 C64 86.1 63.1 87 62 87 C60.9 87 60 86.1 60 85 Z M46 124 V96 M43 92.5 C43 90.8 44.3 89.5 46 89.5 C47.7 89.5 49 90.8 49 92.5 C49 94.2 47.7 95.5 46 95.5 C44.3 95.5 43 94.2 43 92.5 Z M24 152 V110 M20 105.5 C20 103.3 21.8 101.5 24 101.5 C26.2 101.5 28 103.3 28 105.5 C28 107.7 26.2 109.5 24 109.5 C21.8 109.5 20 107.7 20 105.5 Z M98 104 V88 M96 85 C96 83.9 96.9 83 98 83 C99.1 83 100 83.9 100 85 C100 86.1 99.1 87 98 87 C96.9 87 96 86.1 96 85 Z M114 124 V96 M111 92.5 C111 90.8 112.3 89.5 114 89.5 C115.7 89.5 117 90.8 117 92.5 C117 94.2 115.7 95.5 114 95.5 C112.3 95.5 111 94.2 111 92.5 Z M136 152 V110 M132 105.5 C132 103.3 133.8 101.5 136 101.5 C138.2 101.5 140 103.3 140 105.5 C140 107.7 138.2 109.5 136 109.5 C133.8 109.5 132 107.7 132 105.5 Z',
      role: 'accent',
    },
  ],
  // Heaps of things left behind, with an upright tyre in tint, a beam, a box
  // and an old set in them, birds over them, and the steeple of one of the
  // city's churches behind: the dump the Troupe walk through on the way back,
  // chapter 224 and episode 96.
  'meteor-city': [
    {
      d: 'M16 34 q5 -5 8 0 q4 -5 8 0 M36 24 q4 -4 7 0 q4 -4 7 0',
      role: 'ambient',
    },
    {
      d: 'M112 84.8 L112 52 M132 52 L132 68 M109 52 L122 26 L135 52 L109 52 M122 26 L122 12 M122 60 L122 70',
      role: 'soft',
    },
    {
      d: 'M95 94.6 C102.4 88 110.7 83.4 119.8 82.2 M136.4 87.2 C147 93.9 155.5 106.4 164 122',
    },
    { d: 'M118 84 L130 66 L144 76 L134 92 Z M124 78 L138 86', role: 'soft' },
    {
      d: 'M-4 154 C3.4 126.1 17.8 103.4 34.2 93.9 M39.5 90.5 L48 82 L66 88 L72.9 82.5 M89.2 89.9 L92 92 C112 104 126 128 138 154',
    },
    { d: 'M66 62 L88 56 L98 88 L76 94 Z' },
    { d: 'M72 68 L85 64.5 L89 78 L76 82 Z', role: 'soft' },
    { d: 'M20 74 L26 70 L52 108 L46 112 Z' },
    { d: 'M84 118 L112 112 L118 134 L90 140 Z M98 115 L104 137', role: 'soft' },
    {
      d: 'M28 134 C28 121.8 37 112 48 112 C59 112 68 121.8 68 134 C68 146.2 59 156 48 156 C37 156 28 146.2 28 134 Z M37.5 134 C37.5 128.5 41.3 124 46 124 C50.7 124 54.5 128.5 54.5 134 C54.5 139.5 50.7 144 46 144 C41.3 144 37.5 139.5 37.5 134 Z',
      role: 'accent',
    },
    {
      d: 'M48 112 l1 6 M62 119 l-4 5 M68 134 h-6 M62 149 l-4 -5 M34 119 l3 5 M28 134 h5 M34 149 l3 -5',
      role: 'soft',
    },
    {
      d: 'M110 146 l10 -6 M122 148 l8 -5 M100 100 l8 -4 M12 134 l8 6 M8 146 l8 5 M140 104 l8 -4 M146 118 l9 -5 M148 132 l8 -5',
      role: 'ambient',
    },
    { d: 'M-2 154 H162', role: 'ambient' },
    shadow(80, 163, 68),
  ],
  // Meleoron's chameleon tail hanging in front of a branch, its rings
  // soft and its far side hatched, the curl at its tip turned toward the
  // viewer so the coil shows its underside, the curl alone in tint: the
  // hidden Ant who watches Gon from the trees, episode 98, and follows him
  // into the desert, chapter 241. His hood sits above the branch.
  'meleoron': [
    ...MELEORON_HOOD,
    ...moved(
      [
        ...MELEORON_BRANCH,
        { d: MELEORON_TAIL },
        { d: 'M66 96 C70 108 76 118 80 128 M82 92 C90 106 96 120 96 136' },
        {
          d: 'M96 136 C96 156 76 162 66 152 C56 142 62 126 76 126 C86 126 90 136 84 142 C80 146 74 142 76 138',
          role: 'accent',
        },
        {
          d: 'M90 142 C90 152 78 156 70 149 M70 108 Q78 110 88 105 M75 119 Q84 121 93 116',
          role: 'soft',
        },
        {
          d: 'M90 116 l5 -4 M93 128 l4 -4 M92 146 l4 -4 M86 154 l4 -4',
          role: 'ambient',
        },
      ],
      'translate(24 86) scale(0.68 0.58)',
    ),
    MELEORON_SHADOW,
  ],
  // Ikalgo's air rifle, the Fleadom, aimed up and to the right, with an
  // octopus tentacle wound twice round the stock, suckers on its underside
  // and its tip curled: the tentacle is the tint. A flea shaped like a
  // bullet leaves the muzzle. He shoots Killua from a cliff in chapter 236
  // and points the same rifle at him in the cave, chapter 238.
  'ikalgo': [
    // Ikalgo’s round mantle and curling arms behind the rifle.
    { d: 'M42 84 C4 57 29 10 66 13 C103 8 128 52 93 82 Q69 95 42 84 Z' },
    {
      d: 'M43 82 Q18 81 13 102 Q9 118 25 115 Q16 106 29 102 Q43 100 50 89 M57 89 Q43 104 56 113 L67 104 L67 90 M93 81 Q102 66 119 64 Q134 62 126 48 C146 54 141 75 123 76 Q107 75 100 89 L88 96',
    },
    {
      d: 'M33 53 Q34 32 53 24 M38 72 Q54 87 79 80 M99 39 l6 -4 M103 50 l6 -4 M100 63 l6 -4 M26 93 L31 90 M112 70 L116 69 M125 69 L129 67',
      role: 'soft',
    },
    ...moved(
      [...IKALGO_RIFLE, ...IKALGO_TENTACLE, ...IKALGO_FLEA],
      'translate(27 68) scale(0.65 0.6)',
    ),
    ...IKALGO_GROUND,
  ],
  // Welfin's blue shirt from behind, his long blond hair falling over the
  // collar and the shoulders in tint, the shirt's far side hatched: the
  // wolf-like Ant who walks the palace grounds with Bloster in chapter 246
  // and episode 104. No face and no Missileman.
  'welfin': [...WELFIN_SHIRT, ...WELFIN_HAIR, WELFIN_SHADOW],
  // Bloster's lobster claw raised open on its forearm, the two fingers
  // in tint with their teeth soft, bumps on the shell and its underside
  // hatched: the lobster Squadron Leader seen on the news in chapter 224,
  // drawn as he walks the palace grounds in chapter 246 and episode 104.
  'bloster': [
    // Lobster carapace with a pointed central ridge.
    { d: 'M13 57 Q15 23 51 9 Q87 22 89 56 L74 66 L58 94 L44 94 L28 66 Z' },
    {
      d: 'M33 59 Q29 24 51 25 Q73 26 69 59 L54 87 L51 80 L48 87 Z M13 57 Q24 70 33 59 M69 59 Q78 70 89 56',
    },
    {
      d: 'M18 62 Q-2 76 9 93 L28 80 L38 89 M84 62 Q105 76 93 86 L75 80 L66 90 M9 93 L8 128 L20 112 L30 87 M32 93 L47 105 L62 96 M29 110 L44 121 L58 112',
    },
    {
      d: 'M46 35 L49 70 M55 35 L53 70 M17 54 L24 39 M85 54 L77 39',
      role: 'soft',
    },
    {
      d: 'M16 78 l8 -6 M14 85 l14 -10 M37 50 l6 -4 M39 57 l6 -4',
      role: 'ambient',
    },
    ...moved(
      [
        { d: 'M20 170 L40 128 M46 178 L64 138' },
        { d: 'M40 128 Q52 140 64 138 M34 140 Q46 150 60 148', role: 'soft' },
        {
          d: 'M40 128 C30 102 44 74 74 62 L102 48 M64 138 C94 136 118 114 126 86',
        },
        {
          d: 'M102 48 C118 38 134 28 150 20 C144 38 132 56 118 68 M126 86 C140 84 152 74 156 58 C144 64 132 72 118 74',
          role: 'accent',
        },
        {
          d: 'M118 68 l4 3 M125 62 l4 3 M132 55 l4 3 M118 74 l3 -3 M127 72 l3 -3 M136 68 l3 -3',
          role: 'soft',
        },
        { d: 'M118 68 Q113 71 118 74 M102 48 Q96 72 126 86', role: 'soft' },
        {
          d: 'M54 86 h0.01 M66 76 h0.01 M52 104 h0.01 M80 70 h0.01 M66 96 h0.01 M88 82 h0.01',
          role: 'soft',
        },
        {
          d: 'M76 130 l6 -6 M88 126 l6 -6 M100 118 l6 -6 M110 108 l5 -5',
          role: 'ambient',
        },
        { d: 'M4 176 H156', role: 'ambient', dashed: true },
      ],
      'translate(44 41) scale(0.72)',
    ),
    shadow(42, 184, 32),
  ],
  // Bizeff's laptop open on the desk with three pictures on the screen
  // and no lettering, the screen in tint, the keyboard soft and the front
  // edge hatched, and an ashtray beside it with a cigarette smoking: the
  // director lights another cigarette and picks women from emailed
  // pictures in chapter 250.
  'bizeff': [
    { d: 'M24 130 L90 144 L126 116 L60 106 Z' },
    { d: 'M24 130 V135 L90 149 L126 121 V116 M90 144 V149', role: 'soft' },
    { d: 'M60 106 L68 46 L134 54 L126 116' },
    { d: 'M67 102 L74 54 L128 61 L121 110 Z', role: 'accent' },
    {
      d: 'M80 68 L94 70 L92 82 L78 80 Z M100 71 L114 73 L112 85 L98 83 Z M77 88 L91 90 L89 102 L75 100 Z',
      role: 'soft',
    },
    { d: 'M42 128 L96 139 M52 122 L102 132 M62 116 L108 125', role: 'soft' },
    { d: 'M34 138 l6 -4 M52 142 l6 -4 M70 146 l6 -4', role: 'ambient' },
    { d: ellipse(130, 150, 18, 6) },
    { d: 'M112 150 Q114 159 130 160 Q146 159 148 150', role: 'soft' },
    { d: 'M126 147 L146 138 M128 150 L147 141 M146 138 l1 3', role: 'soft' },
    {
      d: 'M150 136 C156 126 146 120 152 110 C158 100 148 94 154 84',
      role: 'ambient',
    },
    shadow(80, 162, 56),
  ],
} satisfies Drawings

/** Flutter with his dragonflies out, his Nen's stage. */
const FLUTTER_WATCHING: Stroke[] = [
  ...FLUTTER_BACK,
  FLUTTER_DRAGONFLIES,
  FLUTTER_SHADOW,
]

/** Flutter's two wings with their ends torn off. */
const TORN_FORE_WING =
  'M20 140 C40 128 80 125 113 127 L107 130 L117 132 L104 134 L110 138.5 C88 140.5 48 142 20 140 Z'
const TORN_HIND_WING =
  'M20 140 C42 136 72 136 95 138 L90 141 L100 143 L88 145 L94 149.5 C78 149 48 146 20 140 Z'

/**
 * Ikalgo's rifle under Flutter's folded wings, his tentacle's tip out.
 * @param wings The fore and the hind wing, whole or torn.
 * @returns The drawing's strokes.
 */
const ikalgoDisguised = (...wings: [fore: string, hind: string]): Stroke[] => [
  ...IKALGO_RIFLE,
  ...moved(
    wings.map((d) => ({ d })),
    'translate(60 116) rotate(-37) scale(0.8 1.5) translate(-80 -137)',
  ),
  {
    d: 'M30 140 C18 144 12 158 20 164 C28 168 32 158 26 156 Q23 154 23 160 Q18 155 36 147',
    role: 'accent',
  },
  { d: 'M23 148 l3 2 M28 144 l3 2', role: 'soft' },
  ...IKALGO_FLEA,
  ...IKALGO_GROUND,
]

/** One Satellite Dragonfly seen from above, its two pairs of wings spread. */
const DRAGONFLY_OUT =
  'M0 -9 V24 M0 -13 h0.01 M0 -5 C-9 -12 -24 -13 -25 -9 C-24 -5 -9 -3 0 -3 M0 -5 C9 -12 24 -13 25 -9 C24 -5 9 -3 0 -3 M0 -1 C-9 -1 -23 3 -22 7 C-19 9 -8 5 0 1 M0 -1 C9 -1 23 3 22 7 C19 9 8 5 0 1'

/** The phase's drawings that change with the story. */
export const chimeraAntPhase3Redrawn: Redrawings = {
  flutter: [
    // The same back with three Satellite Dragonflies flying out: Super Eye
    // sees through them, chapter 237, which episode 100, his own, adapts.
    // Filed once per medium, as Knov's portal is (#2157).
    { episode: 100, chapter: 237, source: 'episode', value: FLUTTER_WATCHING },
    { episode: 100, chapter: 237, source: 'chapter', value: FLUTTER_WATCHING },
    // His wings folded and still on the ground, the fore wing in tint, no
    // body: after Knov's ambush his corpse first shows among
    // the Extermination Team in Knov's dimension, chapter 262 and episode
    // 110.
    {
      episode: 110,
      chapter: 262,
      value: [
        ...moved(
          [
            { d: FLUTTER_FORE_WING, role: 'accent' },
            { d: FLUTTER_HIND_WING },
            FLUTTER_WING_VEINS,
          ],
          'translate(80 132) scale(1.1 2) translate(-80 -140)',
        ),
        { d: 'M4 156 H156', role: 'ambient' },
        shadow(80, 166, 60),
      ],
    },
  ],
  ikalgo: [
    // Flutter's folded wings over the same rifle, the tip of a tentacle
    // showing from under them in tint: Ikalgo moves inside Flutter's body
    // with Living Dead Dolls from the raid, chapter 263 and episode 111.
    {
      episode: 111,
      chapter: 263,
      value: ikalgoDisguised(FLUTTER_FORE_WING, FLUTTER_HIND_WING),
    },
    // The same, the wings torn, as Bloster finds them in chapter 271 and
    // episode 114, with two of Flutter's Satellite Dragonflies flying out:
    // from inside his body Ikalgo searches the basement for Palm through
    // them, chapter 273 and episode 115.
    {
      episode: 115,
      chapter: 273,
      value: [
        ...ikalgoDisguised(TORN_FORE_WING, TORN_HIND_WING),
        {
          d: DRAGONFLY_OUT,
          role: 'ambient',
          transform: 'translate(40 40) rotate(-35) scale(1.35)',
        },
        {
          d: DRAGONFLY_OUT,
          role: 'ambient',
          transform: 'translate(134 128) rotate(115) scale(1.15)',
        },
      ],
    },
    // The rifle and its tentacle again: Bloster blows Flutter's body apart
    // and Ikalgo gets out of it first, chapter 279 and episode 118.
    { episode: 118, chapter: 279, value: CHIMERA_ANT_PHASE_3_DRAWINGS.ikalgo },
  ],
  meleoron: [
    // The same tail fading out, its lower half broken open lines that stop
    // short and the curl gone, the half still seen in tint: Perfect Plan,
    // which hides him from every sense while he holds his breath, shown to
    // Gon in chapter 242 and episode 102.
    {
      episode: 102,
      chapter: 242,
      value: [
        ...MELEORON_HOOD,
        ...moved(MELEORON_FADING, 'translate(24 86) scale(0.68 0.58)'),
        MELEORON_SHADOW,
      ],
    },
  ],
  bloster: [
    // The same claw with his aura bullets streaming from between its
    // fingers as open lines: he first fires them at Flutter's body,
    // chapter 279 and episode 118.
    {
      episode: 118,
      chapter: 279,
      value: [
        ...CHIMERA_ANT_PHASE_3_DRAWINGS.bloster,
        ...moved(
          [
            {
              d: 'M128 62 L140 55 M146 51.6 L158 44.6 M124 67 L134 62 M140 59 L152 53 M158 49 L166 45 M134 55 L142 50 M150 46 L160 40 M136 66 L146 61 M152 58 L162 53',
              role: 'ambient',
            },
          ],
          'translate(44 41) scale(0.72)',
        ),
      ],
    },
  ],
  welfin: [
    // Missileman on the shirt's back, the hair turned plain: he first
    // conjures it in the courtyard when he senses Meleoron, chapter 276
    // and episode 115.
    {
      episode: 115,
      chapter: 276,
      value: [
        ...WELFIN_SHIRT,
        ...softened(WELFIN_HAIR),
        ...WELFIN_MISSILEMAN,
        WELFIN_SHADOW,
      ],
    },
    // The hair gone and the collar bare in tint, the launcher kept plain:
    // facing the King, his terror makes him lose his hair and age at once,
    // chapter 313 and episode 134.
    {
      episode: 134,
      chapter: 313,
      value: [
        ...WELFIN_SHIRT,
        {
          d: 'M48 48 Q74 -1 99 26 L102 47 M47 68 L60 51 M33 59 L39 61 M42 54 L48 57 M47 49 L55 52 M58 37 L68 39 M64 31 L75 33 M96 50 Q105 53 114 57',
        },
        {
          d: 'M62 50 L60 44 Q79 38 98 44 L96 50 Q79 44 62 50 Z',
          role: 'accent',
        },
        ...softened(WELFIN_MISSILEMAN),
        WELFIN_SHADOW,
      ],
    },
  ],
  komugi: [
    // The same board with the game left as it was, the stack's top piece
    // turned plain, and the two gungi pieces beside it now in tint: chapter
    // 339 shows her dead beside the King with two pieces by them, and
    // episode 148 adapts it. No body and no hands are drawn.
    {
      episode: 148,
      chapter: 339,
      value: [
        ...softened(CHIMERA_ANT_PHASE_3_DRAWINGS.komugi.slice(0, -1)),
        {
          d: 'M50 161.8 L43 158.6 L33 158.6 L26 161.8 L26 166.2 L33 169.4 L43 169.4 L50 166.2 Z M26 166.2 V172.2 L33 175.4 H43 L50 172.2 V166.2 M33 169.4 V175.4 M43 169.4 V175.4 M136 162.8 L129 159.6 L119 159.6 L112 162.8 L112 167.2 L119 170.4 L129 170.4 L136 167.2 Z M112 167.2 V173.2 L119 176.4 H129 L136 173.2 V167.2 M119 170.4 V176.4 M129 170.4 V176.4',
          role: 'accent',
        },
        shadow(80, 186, 66),
      ],
    },
  ],
}
