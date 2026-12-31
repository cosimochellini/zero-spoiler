import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * Puhat's open suit jacket, without a shirt, at the tryouts in chapter 125
 * / episode 60. Its broad lapels stay plain; the pocket trims are in tint.
 */
const PUHAT_JACKET: Stroke[] = [
  {
    d: 'M62 48 L40 60 L26 128 L42 134 L54 88 L50 166 H112 L108 88 L124 134 L140 128 L126 60 L102 48',
  },
  { d: 'M62 48 L72 66 L60 82 L76 102 L80 158', role: 'soft' },
  { d: 'M102 48 L92 66 L104 82 L86 102 L80 158', role: 'soft' },
  { d: 'M62 48 Q82 36 102 48 M72 66 Q82 58 92 66', role: 'soft' },
  { d: 'M50 166 L58 172 H118 L112 166 M118 172 L114 108', role: 'soft' },
  { d: 'M54 118 L68 120 M94 120 L108 118', role: 'accent' },
  { d: 'M28 120 L44 126 M122 126 L138 120', role: 'soft' },
  { d: 'M58 142 Q64 146 70 142 M92 144 Q100 148 108 140', role: 'soft' },
  {
    d: 'M114 126 l5 -3 M114 138 l4 -2 M114 150 l4 -2 M114 162 l4 -2',
    role: 'ambient',
  },
  {
    d: 'M36 102 l5 -3 M34 114 l5 -3 M130 102 l5 -3 M132 114 l5 -3',
    role: 'ambient',
  },
]

/**
 * The ball of Razor's dodgeball match, seen 3/4: seams in soft, one seam band
 * in tint, the far side hatched. Shared by his first drawing and his 14 Devils
 * stage.
 */
const RAZOR_BALL: Stroke[] = [
  { d: circle(80, 120, 32) },
  { d: 'M49 112 Q71 118 73 151 M53 101 Q82 112 84 152', role: 'accent' },
  { d: 'M61 94 Q97 98 110 130', role: 'soft' },
  { d: 'M84 88 Q107 97 112 116', role: 'soft' },
  { d: 'M95 145 l6 -5 M103 138 l6 -5 M108 129 l5 -5', role: 'ambient' },
]

/** Open aura lines round the ball and speed lines behind it: the aura ball. */
const RAZOR_AURA_BALL: Stroke[] = [
  {
    d: 'M118 136 Q114 156 98 162 M84 166 Q66 168 52 158 M124 116 Q126 104 122 94',
    role: 'ambient',
  },
  { d: 'M14 87 L37 105 M6 108 L30 122 M21 73 L43 93', role: 'ambient' },
]

// Razor’s tall spikes, square jaw and broad jersey collar.
const RAZOR_HEAD: Stroke[] = [
  {
    d: 'M48 61 L38 35 L49 39 L47 15 L58 27 L66 8 L71 24 L86 4 L86 21 L104 8 L101 27 L117 17 L111 40 L122 35 L112 61 L105 42 L91 47 L82 41 L75 47 L62 42 L53 49 Z',
  },
  {
    d: 'M48 60 L53 74 L69 85 H92 L107 73 L112 58 M53 73 Q39 77 23 91 L14 111 M107 73 Q135 78 147 106',
  },
  {
    d: 'M60 33 L65 39 M79 29 L76 37 M103 31 L97 39 M48 78 L61 87 M114 78 L101 87',
    role: 'soft',
  },
]

/**
 * The Blue Planet, Biscuit's gem: a completely spherical stone, its far side
 * hatched. The bands stand for the light it reflects like a planet's moving
 * atmosphere; the highlight is in tint. The glint is a convention.
 */
const BISCUIT_GEM: Stroke[] = [
  { d: circle(80, 100, 36) },
  { d: 'M52 80 Q68 62 96 66 Q70 70 58 90 Z', role: 'accent' },
  { d: 'M45 104 C58 96 70 112 84 104 C96 97 106 102 116 98', role: 'soft' },
  { d: 'M50 122 C62 116 74 126 88 120 C98 116 106 118 111 116', role: 'soft' },
  { d: 'M98 69 Q124 100 98 131', role: 'soft' },
  { d: 'M108 112 l6 -4 M103 123 l6 -4 M95 131 l6 -4', role: 'ambient' },
  { d: 'M49 46 V60 M42 53 H56', role: 'soft' },
]

/**
 * Magical Esthetician, chapter 171 / episode 72: one plain hand of Cookie,
 * the masseuse Biscuit forms out of aura, with drops of her aura lotion as
 * open lines. No figure and no face.
 */
const BISCUIT_COOKIE: Stroke[] = [
  {
    d: 'M126 14 V40 Q116 44 112 54 Q111 59 116 57 L125 50 V66 Q128 72 131 66 V70 Q134 76 137 70 V69 Q140 75 143 69 V66 Q146 71 149 65 V40 L152 14',
  },
  { d: 'M131 52 V66 M137 53 V69 M143 52 V68', role: 'soft' },
  {
    d: 'M128 84 Q125 90 128 92 Q131 90 128 84 M140 88 Q137 94 140 96 Q143 94 140 88 M134 102 Q131 108 134 110 Q137 108 134 102',
    role: 'ambient',
  },
]

// Biscuit's twin bunches and centre bow frame Blue Planet.
const BISCUIT_RIBBON: Stroke[] = [
  {
    d: 'M69 27 Q34 1 31 19 L34 53 Q40 64 71 44 M91 27 Q126 1 129 19 L126 53 Q120 64 89 44',
  },
  {
    d: 'M70 26 Q80 21 90 26 L88 44 Q80 49 72 44 Z M45 29 L69 35 L51 42 M115 29 L91 35 L109 42',
    role: 'soft',
  },
  {
    d: 'M34 34 C9 38 8 65 15 80 Q24 98 8 118 Q33 117 35 96 Q38 72 26 65 Q24 54 34 49 M126 34 C151 38 152 65 145 80 Q136 98 152 118 Q127 117 125 96 Q122 72 134 65 Q136 54 126 49',
  },
  {
    d: 'M18 56 Q16 68 25 81 Q31 95 21 106 M142 56 Q144 68 135 81 Q129 95 139 106',
    role: 'soft',
  },
  {
    d: 'M41 47 l7 -3 M49 50 l6 -4 M119 47 l-7 -3 M111 50 l-6 -4',
    role: 'ambient',
  },
  ...moved(BISCUIT_GEM, 'translate(0 35)'),
]

/** The gem with Cookie beside it: her stage, and her look again after it. */
const BISCUIT_WITH_COOKIE: Stroke[] = [
  ...moved(BISCUIT_RIBBON, 'translate(0 5) scale(0.74)'),
  ...moved(BISCUIT_COOKIE, 'translate(9 45) scale(0.96)'),
  shadow(70, 167, 50),
]

/**
 * Binolt's open scissors, steel blades and rounded grips, both grips in tint.
 * Shared by his drawing and Scissor Hands'.
 */
const BINOLT_SCISSORS: Stroke[] = [
  { d: 'M74 118 L42 40 Q38 32 44 28 L88 110 Z' },
  { d: 'M84 118 L124 44 Q130 34 126 28 L72 110 Z' },
  { d: 'M44 28 L78 108 M126 28 L82 108', role: 'soft' },
  { d: 'M42 40 L40 44 L70 118 M124 44 L128 46 L88 120', role: 'soft' },
  { d: 'M74 116 L61 140 M86 116 L98 140' },
  { d: ellipse(51, 154, 17, 22), role: 'accent' },
  { d: ellipse(109, 154, 17, 22), role: 'accent' },
  { d: ellipse(51, 154, 10, 15), role: 'soft' },
  { d: ellipse(109, 154, 10, 15), role: 'soft' },
  { d: circle(80, 113, 7), role: 'soft' },
]

/** The domed head of one of Razor's devils, set with its small balls. */
const DEVIL_HEAD: Stroke[] = [
  { d: 'M60 62 C60 34 100 34 100 62 Q80 70 60 62' },
  {
    d: `${circle(64, 42, 4)} ${circle(80, 33, 4)} ${circle(96, 42, 4)}`,
    role: 'soft',
  },
]

/**
 * One of Razor's devils as chapter 161 shows it: the domed head, shoulders
 * and two white hands. Shared by his 14 Devils stage and the ability's
 * drawing.
 */
const DEVIL: Stroke[] = [
  ...DEVIL_HEAD,
  { d: 'M70 66 L68 76 L38 84 L36 110 M90 66 L92 76 L122 84 L124 110' },
  {
    d: 'M36 110 Q44 102 52 106 L56 114 M124 110 Q116 102 108 106 L104 114',
    role: 'soft',
  },
  { d: 'M36 110 Q38 124 50 128 M124 110 Q122 124 110 128', role: 'soft' },
]

/** Kosofftro's broad-brimmed hat, the arrow motifs on its crown in tint. */
const KOSOFFTRO_HAT: Stroke[] = [
  { d: ellipse(80, 132, 59, 17) },
  { d: 'M21 132 V137 C42 159 118 159 139 137 V132', role: 'soft' },
  { d: 'M44 130 L48 70 Q80 53 110 70 L116 130' },
  { d: 'M48 70 Q80 87 110 70 M46 112 Q80 129 114 112', role: 'soft' },
  { d: 'M44 130 Q80 148 116 130 M104 76 L110 124', role: 'soft' },
  {
    d: 'M59 86 V108 M53 101 L59 108 L65 103 M80 91 V114 M74 107 L80 114 L86 107 M99 86 V108 M93 103 L99 108 L105 101',
    role: 'accent',
  },
  {
    d: 'M112 84 l4 -2 M113 96 l5 -3 M115 108 l5 -3 M117 120 l5 -3',
    role: 'ambient',
  },
  {
    d: 'M30 135 l7 -3 M44 143 l7 -3 M60 148 l7 -3 M116 143 l7 -3',
    role: 'ambient',
  },
]

export const GREED_ISLAND_DRAWINGS = {
  // Jitonoda is named in chapter 129's news report, which neither anime
  // adapts. The set stands for the report: a deep cabinet in 3/4, its far
  // side hatched, and a blank screen; no portrait, podium or lettering.
  'jitonoda': [
    { d: 'M24 66 H112 V146 H24 Z' },
    { d: 'M112 66 L136 54 V132 L112 146 M24 66 L48 54 H136', role: 'soft' },
    {
      d: 'M118 80 l12 -6 M118 96 l12 -6 M118 112 l12 -6 M118 128 l12 -6',
      role: 'ambient',
    },
    {
      d: 'M36 80 Q36 76 40 76 H96 Q100 76 100 80 V128 Q100 132 96 132 H40 Q36 132 36 128 Z',
      role: 'accent',
    },
    { d: 'M42 82 H94 V126 H42 Z', role: 'soft' },
    { d: 'M46 90 Q54 85 62 87', role: 'soft' },
    { d: 'M36 146 V154 M100 146 V154', role: 'soft' },
    shadow(80, 162, 52),
  ],
  // The case for three cards Dwun digs out of his rubbish for Gon in
  // chapter 184 / episode 75, open on its three slots, with the cigarette
  // he always has resting on it, its ash tip in tint. Scraps lie around it.
  'dwun': [
    { d: 'M26 124 L98 106 L134 126 L62 144 Z' },
    { d: 'M26 124 V136 L62 156 L134 138 V126 M62 144 V156' },
    { d: 'M26 124 L16 80 L88 62 L98 106 M20 84 L86 68', role: 'soft' },
    {
      d: 'M36.4 125.7 L55.2 121.1 L75 132.1 L56.2 136.7 Z M58.8 120.2 L77.5 115.5 L97.3 126.5 L78.6 131.2 Z M81.1 114.6 L99.8 109.9 L119.6 120.9 L100.9 125.6 Z',
      role: 'soft',
    },
    {
      d: 'M64 140 L128 124 M66 145 L130 129 M64 140 Q62 143 66 145 M76 137 L78 142',
      role: 'soft',
    },
    { d: 'M128 124 L138 121 Q141 124 140 127 L130 129', role: 'accent' },
    { d: 'M142 118 Q136 110 144 102 Q152 94 146 86', role: 'ambient' },
    {
      d: 'M70 150 l5 -3 M86 146 l5 -3 M102 142 l5 -3 M118 138 l5 -3',
      role: 'ambient',
    },
    {
      d: 'M6 166 L14 156 L24 160 L20 170 Z M136 160 L146 152 L156 158 L150 168 Z M30 172 L44 166',
      role: 'ambient',
    },
    shadow(80, 170, 56),
  ],
  // List's dress shirt at the castle in chapter 183 / episode 75: the
  // collar with the small tie knotted under it, in tint, and the overall
  // straps down to their buckles. The turned side is hatched.
  'list': [
    { d: 'M58 44 L32 56 L28 172 Q80 182 132 172 L128 56 L102 44' },
    { d: 'M58 44 Q80 54 102 44', role: 'soft' },
    { d: 'M58 44 L64 74 L79 60 M102 44 L96 74 L81 60' },
    {
      d: 'M75 60 H85 L83 70 H77 Z M77 70 L71 120 L80 130 L89 120 L83 70',
      role: 'accent',
    },
    { d: 'M42 53 L46 140 M54 49 L58 140 M106 49 L102 140 M118 53 L114 140' },
    { d: 'M42 140 H60 V156 H42 Z M100 140 H118 V156 H100 Z', role: 'soft' },
    { d: 'M47 144 H55 V152 H47 Z M105 144 H113 V152 H105 Z', role: 'soft' },
    {
      d: 'M122 70 l5 -3 M122 86 l5 -3 M122 102 l5 -3 M122 118 l5 -3 M122 134 l5 -3 M122 150 l5 -3',
      role: 'ambient',
    },
    { d: 'M34 60 L38 110 M126 60 L122 110', role: 'soft' },
    shadow(80, 190, 50),
  ],
  // Eta's helmet in 3/4, as she greets Gon in chapter 127 / episode 60:
  // her two long ponytails fall from it, and one of its eye motifs, outline
  // and iris only, is in tint. The far side is hatched; no face.
  'eta': [
    { d: 'M38 130 C36 84 56 60 82 60 C108 60 126 84 124 130' },
    {
      d: 'M38 130 Q81 148 124 130 M38 130 V137 Q81 156 124 137 V130',
      role: 'soft',
    },
    {
      d: `M50 108 Q70 92 90 108 Q70 122 50 108 Z ${circle(70, 107, 6)}`,
      role: 'accent',
    },
    {
      d: 'M66 64 C60 38 40 26 26 38 C14 50 16 84 22 104 C26 122 22 142 12 158 M68 70 C62 52 46 44 36 50 C28 58 30 82 34 100 C38 120 32 142 12 158',
      role: 'soft',
    },
    {
      d: 'M98 62 C104 36 124 24 138 36 C150 48 148 82 142 102 C138 120 142 140 150 156 M96 68 C102 50 118 42 128 48 C136 56 134 80 130 98 C126 118 132 140 150 156',
      role: 'soft',
    },
    {
      d: 'M30 52 C24 74 30 96 28 116 M134 50 C140 72 134 94 136 114',
      role: 'soft',
    },
    { d: 'M110 90 l7 -4 M114 104 l7 -4 M116 118 l7 -4', role: 'ambient' },
    shadow(81, 174, 46),
  ],
  // Elena's helmet in 3/4, as she sends Killua out of the game in chapter
  // 146 / episode 65: two ponytails on top, two thick braids below and her
  // thin choker between them. The rim is in tint; no face.
  'elena': [
    { d: 'M36 118 C36 76 58 54 84 54 C110 54 126 78 124 118' },
    { d: 'M36 118 Q82 136 124 118', role: 'accent' },
    { d: 'M36 118 V124 Q82 143 124 124 V118', role: 'soft' },
    {
      d: 'M66 58 C64 40 54 30 42 30 C32 30 26 40 28 52 M66 58 C62 46 54 40 46 42 C38 44 36 52 38 60 M66 58 C66 44 62 36 54 34',
      role: 'soft',
    },
    {
      d: 'M100 58 C102 40 112 30 124 30 C134 30 140 40 138 52 M100 58 C104 46 112 40 120 42 C128 44 130 52 128 60 M100 58 C100 44 104 36 112 34',
      role: 'soft',
    },
    {
      d: 'M42 128 L44 180 M56 132 L56 180 M42 138 L49 144 L56 138 M43 150 L49 156 L56 150 M43 162 L49 168 L56 162 M44 174 L50 180 L56 174',
      role: 'soft',
    },
    {
      d: 'M106 132 L106 178 M120 128 L118 178 M106 138 L113 144 L120 136 M106 150 L112 156 L119 148 M106 162 L112 168 L119 160 M106 174 L112 178 L118 172',
      role: 'soft',
    },
    { d: 'M58 146 Q81 156 104 146 M58 150 Q81 160 104 150', role: 'soft' },
    { d: 'M108 80 l7 -4 M112 94 l7 -4 M114 108 l7 -4', role: 'ambient' },
    shadow(81, 192, 44),
  ],
  // The castle on its rock, the caps of its corner towers in tint, over the
  // woods and the roofs of the capital: episode 75 / chapter 183.
  'limeiro': [
    {
      d: 'M46 54.5 L46 34 M57 34 L57 54.5 M72 88 V74 C72 66 88 66 88 74 V88 M-2 172 V156 L6 146 L14 156 V172 M6 146 H26 L34 156 V172 M14 156 H34',
    },
    {
      d: 'M103 54.5 L103 34 M114 34 L114 54.5 M31 90 V52 M44 52 V90 M116 90 V52 M129 52 V90',
    },
    {
      d: 'M60 54.5 L60 28 M100 54.5 L100 28 M60 28 L60 23 L64 23 L64 28 L68 28 L68 23 L72 23 L72 28 L76 28 L76 23 L80 23 L80 28 L84 28 L84 23 L88 23 L88 28 L92 28 L92 23 L96 23 L96 28 L100 28',
    },
    {
      d: 'M70 38 V48 M80 38 V48 M90 38 V48 M50 68 v8 M60 68 v8 M100 68 v8 M110 68 v8',
      role: 'soft',
    },
    {
      d: 'M44 53 L44 58 L48 58 L48 53 L52 53 L52 58 L56 58 L56 53 L60 53 L60 58 L64 58 L64 53 L68 53 L68 58 L72 58 L72 53 L76 53 L76 58 L80 58 L80 53 L84 53 L84 58 L88 58 L88 53 L92 53 L92 58 L96 58 L96 53 L100 53 L100 58 L104 58 L104 53 L108 53 L108 58 L112 58 L112 53 L116 53 L116 58',
    },
    {
      d: 'M29 52 L37.5 31 L46 52 Z M114 52 L122.5 31 L131 52 Z M44 34 L51.5 14 L59 34 Z M101 34 L108.5 14 L116 34 Z',
      role: 'accent',
    },
    {
      d: 'M4.4 148.8 L10 132 L22 112 L30 106 L34 90 L126 90 L132 104 L142 112 L150 132 L156 150',
    },
    {
      d: 'M44 94 L40 108 M58 94 L62 112 M82 94 L78 110 M100 94 L104 112 M118 94 L122 106',
      role: 'ambient',
    },
    {
      d: 'M16 134 C10.6 130.4 18.6 118.4 24 122 C22.6 115.7 36.6 112.7 38 119 C40.3 113.6 52.3 118.6 50 124 C48.2 118.6 60.2 114.6 62 120 C63.8 113.7 77.8 117.7 76 124 C73.7 117.7 87.7 112.7 90 119 C92.3 112.7 106.3 117.7 104 124 C101.7 117.7 115.7 112.7 118 119 C119.4 111.8 135.4 114.8 134 122 C139.4 117.5 149.4 129.5 144 134',
    },
    {
      d: 'M20 146.5 L20 142 L28 132 L36 142 L36 158 M28 132 L48 132 L56 142 L56 148.5 M36 142 L56 142',
    },
    {
      d: 'M66 148.5 L66 140 L74 130 L82 140 L82 158 M74 130 L94 130 L102 140 L102 146.5 M82 140 L102 140',
    },
    {
      d: 'M110 146.5 L110 142 L118 132 L126 142 L126 158 M118 132 L136 132 L144 142 L144 148.5 M126 142 L144 142',
    },
    {
      d: 'M42 172 V158 L50 148 L58 158 V172 M50 148 H72 L80 158 V172 M58 158 H80 M88 172 V156 L96 146 L104 156 V172 M96 146 H116 L124 156 V172 M104 156 H124',
    },
    {
      d: 'M130 172 V158 L137 148 L144 158 V172 M137 148 H153 L160 158 V172 M144 158 H160',
    },
    { d: 'M-4 172 H164', role: 'ambient' },
    shadow(80, 181, 66),
  ],

  // Genthru's open hand with a Little Flower blast in its palm, the power
  // he turns on Jispa in chapter 142 / episode 64. A cross-shaped symbol on
  // the cuff of his white cloak is in tint; the blast is open lines.
  'genthru': [
    // Genthru’s high spikes and angular glasses above the open hand.
    {
      d: 'M45 68 L34 23 L48 37 L46 12 L60 29 L66 7 L75 26 L88 5 L91 28 L109 10 L106 34 L124 20 L114 67 L106 48 L99 53 L89 44 L82 53 L69 46 L62 54 L54 49 Z',
    },
    {
      d: 'M40 62 L75 71 L70 83 L48 77 Z M120 62 L85 71 L90 83 L112 77 Z M75 71 Q80 67 85 71',
    },
    {
      d: 'M52 80 L70 101 L86 102 L106 81 M55 70 L63 76 M99 76 L107 69 M64 33 L67 41 M99 32 L95 43',
      role: 'soft',
    },
    ...moved(
      [
        { d: 'M2 170 L34 128 M28 188 L58 150' },
        { d: 'M34 128 Q52 132 58 150 Q42 148 34 128', role: 'soft' },
        {
          d: 'M23 152 H29 V157 H34 V163 H29 V168 H23 V163 H18 V157 H23 Z',
          role: 'accent',
        },
        {
          d: 'M40 136 C44 128 46 126 48 126 C44 112 50 98 60 90 Q65 86 69 91 C66 100 66 108 72 110 L92 100',
        },
        {
          d: 'M92 100 L128 76 Q134 74 135 80 L100 106 L140 88 Q146 87 146 93 L106 114 L142 104 Q147 104 146 109 L108 122 L136 120 Q140 121 138 125 L108 128',
        },
        { d: 'M56 148 Q86 140 108 128' },
        { d: 'M70 128 Q84 120 98 112 M62 120 Q70 112 78 112', role: 'soft' },
        {
          d: 'M84 102 V80 M95 103 L107 86 M73 104 L61 88 M101 111 L119 104 M67 112 L51 106',
          role: 'ambient',
        },
        { d: 'M90 92 l3 -4 M78 93 l-3 -4', role: 'ambient' },
        { d: 'M10 176 l6 3 M18 166 l6 3', role: 'ambient' },
      ],
      'translate(15 43) scale(0.78)',
    ),
  ],
  // Jispa's black tank top, from his appearance in chapter 131, laid out
  // with its thickness and folds. It is really dark, so its front is
  // hatched; the neckline is in tint.
  'jispa': [
    {
      d: 'M52 72 L60 70 Q66 84 82 82 Q94 80 96 66 L104 64 Q104 80 118 88 L132 128 L46 144 L40 104 Q54 92 52 72 Z',
    },
    { d: 'M60 70 Q66 84 82 82 Q94 80 96 66', role: 'accent' },
    { d: 'M46 144 L48 150 L134 134 L132 128', role: 'soft' },
    { d: 'M64 100 Q80 110 96 96 M60 122 Q84 118 112 112', role: 'soft' },
    {
      d: 'M58 132 l6 -4 M74 130 l6 -4 M90 127 l6 -4 M106 124 l6 -4 M50 112 l6 -4 M112 100 l6 -4 M100 108 l6 -4 M70 114 l6 -4',
      role: 'ambient',
    },
    { d: 'M8 158 H152', role: 'ambient', dashed: true },
    shadow(88, 164, 52),
  ],
  // The ball of Razor's dodgeball match, wrapped in open aura lines for the
  // aura ball he spikes into the Troupe's boat in chapter 145 / episode 65.
  'razor': [
    ...RAZOR_HEAD,
    ...moved(
      [...RAZOR_BALL, ...RAZOR_AURA_BALL],
      'translate(10 27) scale(0.88)',
    ),
    shadow(80, 188, 46),
  ],
  // The city of gambling: its round tower with two flagged turrets, the
  // battlements in tint, half-timbered houses and palms at its foot: episode
  // 66 / chapter 151.
  'dorias': [
    {
      d: 'M61 58.5 L61 42 M79 42 L79 58.5 M59 42 L70 22 L81 42 L59 42 M70 22 L70 10 L81 14 L70 18',
    },
    {
      d: 'M88 58.5 L88 52 M102 52 L102 58.5 M86 52 L95 37 L104 52 L86 52 M95 37 L95 25 L106 29 L95 33',
    },
    {
      d: 'M51 76.4 L51 111.4 M59.5 146.1 C71.2 148.8 92 148.6 102.5 145.6 M109 114.4 L109 76.4',
    },
    {
      d: 'M62 90 v8 M73 92 v8 M87 92 v8 M98 90 v8 M62 112 v8 M73 114 v8 M87 114 v8 M98 112 v8',
      role: 'soft',
    },
    {
      d: 'M107 88 L101 93 M107 100 L101 105 M107 112 L101 117 M102.5 127.8 L101 129 M102.5 139.8 L101 141',
      role: 'ambient',
    },
    {
      d: 'M46 72 C46 84 114 84 114 72 V58 L107 60 V66 L100 68 V62 L91 63 V69 L83 70 V64 L74 64 V70 L66 69 V63 L58 62 V67 L52 65 V59 L46 58 Z',
      role: 'accent',
    },
    { d: 'M8 150 L8 112 M38 112 L38 121.9 M5 114 L23 88 L41 114' },
    {
      d: 'M23 90 L23 112 M8 112 L38 112 M14 112 L21 130 M32 112 L25 130 M8 130 L36.5 130 M48 150 V136 M114 150 V136',
      role: 'soft',
    },
    { d: 'M122 118.9 L122 108 M152 108 L152 150 M119 110 L137 84 L155 110' },
    {
      d: 'M137 86 L137 108 M122 108 L152 108 M128 108 L135 128 M146 108 L139 128 M125.5 128 L152 128',
      role: 'soft',
    },
    {
      d: 'M36 150 V124 M60 124 V150 M33 126 L48 106 L63 126 M70 150 V136 C70 128 90 128 90 136 V150',
    },
    { d: 'M102 150 V124 M126 124 V150 M99 126 L114 106 L129 126' },
    {
      d: 'M16 150 Q20 104 18 58 M18 58 Q8 48 0 58 M18 58 Q10 42 2 44 M18 58 Q26 42 34 44 M18 58 Q28 48 36 58 M18 58 Q12 62 7 69 M18 58 Q24 62 29 69',
    },
    {
      d: 'M142 150 Q146 101 144 52 M144 52 Q134 42 126 52 M144 52 Q136 36 128 38 M144 52 Q152 36 160 38 M144 52 Q154 42 162 52 M144 52 Q138 56 133 63 M144 52 Q150 56 155 63',
    },
    { d: 'M-2 150 H162', role: 'ambient' },
    shadow(80, 159, 64),
  ],
  // The lighthouse on the headland, its lamp and beam in tint, with the
  // flat-roofed buildings under it, the broken cliff and the sea: episode 67 /
  // chapter 155.
  'soufrabi': [
    { d: 'M99 35.5 L99 90.5 M117 90.5 L117 35.5' },
    {
      d: 'M114 46 l-5 4 M114 58 l-5 4 M114 70 l-5 4 M142 122 l-7 6 M141 136 l-7 6 M136 150 l-6 5',
      role: 'ambient',
    },
    {
      d: 'M97 33 V20 C97 10 119 10 119 20 V33 M94 34 H122 M104 33 V15 M112 33 V15 M130 22 L150 16 M130 28 H152 M86 22 L66 16 M86 28 H64',
      role: 'accent',
    },
    { d: 'M48 69.5 L48 60 L78 60 L78 90.5 M22 102 L22 74 L48 74 L48 90.5' },
    {
      d: 'M48 60 L57 55 L87 55 L87 90.5 M78 60 L87 55 M28 82 H34 M28 90 H34',
      role: 'soft',
    },
    {
      d: 'M54 68 L60 68 M66 68 L72 68 M55.5 78 L60 78 M66 78 L72 78',
      role: 'soft',
    },
    { d: 'M22 74 L30 69 L56 69 L56 90.5 M48 74 L56 69', role: 'soft' },
    { d: 'M44 103.9 L44 90 L132 90 L132 104 M40 90 L138 90 L134 85 L86 85' },
    {
      d: 'M58 90 L58 103.8 M74 90 L74 103.8 M90 90 L90 103.7 M106 90 L106 103.3 M120 90 L120 103.4',
      role: 'soft',
    },
    {
      d: 'M-4 106 C20 102 60 104 100 103 C126 102 142 104 152 110 L144 124 L148 138 L136 150 L139 162',
    },
    { d: 'M152 110 L130 118 L112 115 L92 124 L70 120 L46 128 L22 124 L-4 130' },
    {
      d: 'M130 118 L126 136 L130 150 L125 162 M112 115 L114 134 L108 148 M92 124 L96 144 L90 162 M70 120 L66 138 M46 128 L50 146 L44 162 M22 124 L18 142',
      role: 'soft',
    },
    {
      d: 'M-4 172 Q6 166 16 172 Q26 178 36 172 Q46 166 56 172 Q66 178 76 172 Q86 166 96 172 Q106 178 116 172 Q126 166 136 172 Q146 178 156 172 L164 169',
      role: 'ambient',
    },
    {
      d: 'M-4 186 Q6 180 16 186 Q26 192 36 186 Q46 180 56 186 Q66 192 76 186 Q86 180 96 186 Q106 192 116 186 Q126 180 136 186 Q146 192 156 186 L164 183',
      role: 'ambient',
    },
  ],
  // The heart that floats over the city of love, in tint, above the spire of a
  // town heaped on its hill: episode 68 / chapter 159. The heart's face is
  // left out.
  'aiai': [
    { d: 'M66 78 L56 62 M94 78 L104 62 M-2 168 H162', role: 'ambient' },
    {
      d: 'M80 64 C60 48 44 38 44 22 C44 6 68 2 80 18 C92 2 116 6 116 22 C116 38 100 48 80 64 Z',
      role: 'accent',
    },
    {
      d: 'M54 22 C54 14 62 11 67 14 M107.5 153 L107.5 157.7 M49.5 122 v6 M80 166 v-10 M110.5 122 v6 M28.5 141 v7',
      role: 'soft',
    },
    {
      d: 'M73 104 V92 L80 70 L87 92 V104 M73 92 H87 M62 126 V104 H98 V126 M58 104 H102',
    },
    {
      d: 'M71 110 v8 M80 110 v8 M89 110 v8 M131.5 141 v7 M52.5 153 L52.5 157.7',
      role: 'soft',
    },
    {
      d: 'M38 129.2 L38 114 M61 114 L61 126.5 M35 116 L49.5 100 L64 116 M16 150.1 L16 132 M41 132 L41 157.1 M13 134 L28.5 117 L44 134',
    },
    { d: 'M99 126.5 L99 114 M122 114 L122 129.2 M96 116 L110.5 100 L125 116' },
    {
      d: 'M54 134.5 L54 126 L106 126 L106 134.5 M50 126 L110 126 M68 162.3 L68 147 M92 147 L92 162.3 M65 149 L80 133 L95 149',
    },
    {
      d: 'M64 133 L64 140 M75 133 L75 139.6 M85 133 L85 139.6 M96 133 L96 140',
      role: 'soft',
    },
    {
      d: 'M119 157.1 L119 132 M144 132 L144 150.1 M116 134 L131.5 117 L147 134',
    },
    { d: 'M41 157.1 L41 145 M64 145 L64 159.9 M38 147 L52.5 132 L67 147' },
    { d: 'M96 159.9 L96 145 M119 145 L119 157.1 M93 147 L107.5 132 L122 147' },
    {
      d: 'M-4 168 C-9.4 164.4 -1.4 152.4 4 156 C2.2 149.7 16.2 145.7 18 152 C20.3 145.7 34.3 150.7 32 157 C34.7 151.6 46.7 157.6 44 163 C43.1 156.7 57.1 154.7 58 161 C61.2 155.6 73.2 162.6 70 168',
    },
    {
      d: 'M90 168 C86.8 162.6 98.8 155.6 102 161 C102.9 154.7 116.9 156.7 116 163 C113.3 157.6 125.3 151.6 128 157 C125.7 150.7 139.7 145.7 142 152 C143.8 145.7 157.8 149.7 156 156 C161.4 152.4 169.4 164.4 164 168',
    },
  ],

  // Battera's bow tie and the rose pinned to his suit, chapter 120 /
  // episode 59. Two bent ribbon wings give the tie a far face.
  'battera': [
    { d: 'M72 94 L36 76 L32 116 L72 106 M88 94 L126 76 L130 116 L88 106' },
    { d: 'M36 76 L41 70 L74 88 M126 76 L121 70 L86 88', role: 'soft' },
    { d: 'M72 90 Q80 86 88 90 L88 110 Q80 114 72 110 Z' },
    { d: 'M42 86 L65 98 L42 108 M120 86 L96 98 L120 108', role: 'soft' },
    {
      d: 'M42 88 l6 -4 M42 98 l6 -4 M116 90 l5 -3 M118 100 l5 -3',
      role: 'ambient',
    },
    {
      d: 'M78 148 C64 143 65 128 76 124 C72 112 90 106 98 116 C112 108 122 122 114 132 C122 144 104 154 94 146 C88 154 82 153 78 148',
      role: 'accent',
    },
    {
      d: 'M78 126 Q96 117 108 130 Q104 146 90 140 Q78 138 84 130 Q90 124 100 132',
      role: 'soft',
    },
    { d: 'M92 150 Q90 165 82 176', role: 'soft' },
    { d: 'M88 164 Q102 150 112 157 Q102 171 88 164', role: 'soft' },
    { d: 'M88 164 L104 159', role: 'soft' },
    shadow(81, 186, 43),
  ],
  // The upper half of Tsezguerra's Air Force-style combat suit, chapter
  // 121 / episode 59, turned 3/4: the collar in tint, the zip and two chest
  // pockets, the far shoulder and sleeve hatched as they turn away. The
  // wiki names only the style; zip and pockets are a flight suit's usual.
  'tsezguerra': [
    // Receding hairline and pointed beard.
    ...moved(
      [
        {
          d: 'M43 58 C36 25 51 8 79 8 Q121 7 115 56 L108 50 L102 29 L92 26 L79 34 L64 25 L55 29 L50 54 Z',
        },
        {
          d: 'M47 42 L54 21 M51 27 L62 15 M57 23 L70 12 M67 22 L77 13 M75 26 L85 13 M85 25 L95 15 M96 21 L101 18',
          role: 'ambient',
        },
        {
          d: 'M44 53 Q30 43 40 66 L48 71 L52 88 L79 112 L105 88 L110 71 Q124 54 115 51 L110 55',
        },
        {
          d: 'M47 63 L59 82 L65 74 L77 72 M81 72 L94 74 L99 82 L111 61 M59 82 L59 94 L70 106 L69 100 L80 114 L89 100 L89 106 L99 94 V82',
        },
        { d: 'M70 87 L79 90 L89 87 M73 92 L79 102 L85 92', role: 'soft' },
      ],
      'translate(8 0) scale(0.9 0.79)',
    ),
    ...moved(
      [
        {
          d: 'M62 46 L34 58 Q22 64 20 80 L14 150 L32 154 L40 96 L42 168 H112 L114 100 L120 140 L134 136 L128 76 Q126 62 116 56 L100 46',
        },
        {
          d: 'M62 46 L56 66 L76 76 L82 58 M100 46 L106 64 L92 72 L82 58 M62 46 Q82 38 100 46',
          role: 'accent',
        },
        { d: 'M86 70 V168 M82 76 H86 M82 90 H86', role: 'soft' },
        { d: 'M48 88 H72 V114 H48 Z M48 94 H72', role: 'soft' },
        { d: 'M96 88 H110 L109 112 H96 Z M96 94 H110', role: 'soft' },
        { d: 'M16 140 L34 144 M120 132 L133 128', role: 'soft' },
        { d: 'M40 96 Q41 84 38 72 M114 100 Q114 86 116 74', role: 'soft' },
        {
          d: 'M114 112 l5 -3 M114 124 l5 -3 M114 136 l5 -3 M114 148 l5 -3 M114 160 l5 -3',
          role: 'ambient',
        },
        { d: 'M122 92 l5 -3 M123 104 l5 -3 M124 116 l5 -3', role: 'ambient' },
        { d: 'M42 150 Q78 156 112 150', role: 'soft' },
      ],
      'translate(8 65) scale(0.9 0.68)',
    ),
    shadow(78, 184, 46),
  ],
  // Jeitsari's seven Greed Island cartridges, entrusted to the auction in
  // chapter 121, stacked a little askew so each shows its edge. The top one
  // has its label recess in tint and its connector edge; both are a
  // cartridge's usual shape, with no lettering or logo.
  'jeitsari': [
    {
      d: 'M36 80 L90 56 L128 74 L74 98 Z M36 80 V88 L74 106 L128 82 V74 M74 98 V106',
    },
    { d: 'M86.1 86.4 L116.8 72.7 L92.5 61.2 L61.7 74.8 Z', role: 'accent' },
    {
      d: 'M67.7 97 V102 M61.3 94 V99 M55 91 V96 M48.7 88 V93 M42.3 85 V90',
      role: 'soft',
    },
    {
      d: 'M128 78.5 L130.8 79.6 L128 81 M112.6 88.8 L78.1 106.4 L75.5 105.3 M53.2 96.2 L39.2 90.4 V98.4 M78.1 106.4 V114.4 M130.8 79.6 V87.6 M39.2 98.4 L78.1 114.4 L130.8 87.6 M33.9 94.4 L39.2 92.3 M124.5 90.8 L126.1 91.6 L110.7 97.8 M73.9 112.7 L71.3 113.7 L51.2 103.3 M39.2 97.1 L33.9 94.4 V102.4 M71.3 113.7 V121.7 M126.1 91.6 V99.6 M33.9 102.4 L71.3 121.7 L126.1 99.6',
      role: 'soft',
    },
    {
      d: 'M126.1 94.8 L129.9 96.4 L126.1 98.2 M109.8 106.2 L76.7 122.3 L73.4 120.8 M50.2 110.8 L38.1 105.6 V113.6 M76.7 122.3 V130.3 M129.9 96.4 V104.4 M38.1 113.6 L76.7 130.3 L129.9 104.4 M32.9 109.6 L38.1 107.6 M123.4 107.5 L125.1 108.4 L108.8 114.7 M72.7 128.5 L69.9 129.6 L49.2 118.4 M38.1 112.4 L32.9 109.6 V117.6 M69.9 129.6 V137.6 M125.1 108.4 V116.4 M32.9 117.6 L69.9 137.6 L125.1 116.4',
      role: 'soft',
    },
    {
      d: 'M125.1 111.5 L128.9 113.2 L125.1 115 M107.8 123 L75.4 138.1 L72.2 136.7 M48.2 125.9 L37.1 120.8 V128.8 M75.4 138.1 V146.1 M128.9 113.2 V121.2 M37.1 128.8 L75.4 146.1 L128.9 121.2 M34.9 126.4 L37.1 125.5 M125.5 122.8 L127.1 123.6 L102.3 133.6 M73.4 145.2 L72.3 145.7 L57.2 137.9 M37.1 127.5 L34.9 126.4 V134.4 M72.3 145.7 V153.7 M127.1 123.6 V131.6 M34.9 134.4 L72.3 153.7 L127.1 131.6',
      role: 'soft',
    },
    {
      d: 'M106.4 85.6 l3 4 M112.9 82.7 l3 4 M119.4 79.8 l3 4',
      role: 'ambient',
    },
    shadow(80, 176, 52),
  ],
  // The card Michael hands Killua in chapter 148, held out from the plain
  // sweater of his appearance. A blank card: no stripe, chip or lettering.
  'michael': [
    { d: 'M50.7 85 L62 38 L130 56 L118 106 L64.2 91.8', role: 'accent' },
    { d: 'M130 56 L133 60 L121 110 L118 106 M121 110 L80 99.1', role: 'soft' },
    { d: 'M4 184 L28 136 M52 144 L26 196' },
    { d: 'M27 124 L56 138 L50 152 L21 138 Z' },
    {
      d: 'M33 128 L27 141 M40 131.4 L34 144.4 M47 134.8 L41 147.8',
      role: 'soft',
    },
    { d: 'M38 99 L65 72 C70 67 79 73 74 82 L47 109' },
    {
      d: 'M29 125 Q30 112 39 102 M70 93.3 Q80 96 79 103 Q78 108 70 108 Q79 112 76 119 Q72 125 62 121 Q63 130 56 138',
    },
    { d: 'M70 108 Q66 107 64 104 M62 121 Q58 119 57 116', role: 'soft' },
    { d: 'M12 168 l6 3 M18 156 l6 3 M24 144 l4 2', role: 'ambient' },
    { d: 'M36 160 Q30 170 34 182', role: 'soft' },
  ],
  // The Blue Planet, the gem Biscuit tells Gon in chapter 138 / episode 63
  // she came to Greed Island for, and turns from its card into the stone in
  // chapter 185 / episode 75. No Nen and no later form are shown.
  'biscuit-krueger': [...BISCUIT_RIBBON, shadow(80, 184, 37)],
  // Binolt's scissors from chapter 138 / episode 63: open steel blades,
  // rounded grips and a narrow far edge. No hair or Nen is drawn.
  'binolt': [
    ...BINOLT_SCISSORS,
    {
      d: 'M77 113 H83 M119 142 l5 -2 M121 154 l5 -2 M119 166 l4 -2',
      role: 'ambient',
    },
    shadow(80, 188, 48),
  ],
  // Kosofftro's broad-brimmed hat, described with arrow-patterned clothes
  // in chapter 132. The original arrow marks carry the hat's accent.
  'kosofftro': [
    ...KOSOFFTRO_HAT,
    { d: 'M48 156 Q80 166 112 156', role: 'soft' },
    shadow(80, 182, 52),
  ],
  // The town of prizes: half-timbered gables round a clock tower, hills
  // behind, and in the street the board of posters and monthly contests, one
  // poster in tint: the boys reach it in episode 61 / chapter 129. No
  // lettering on the posters.
  'antokiba': [
    {
      d: 'M-4 58 C20 52 30 36 52 34 C59.6 33.2 66.2 35.5 72.9 38.4 M89.5 44.8 C93.9 45.9 98.7 46.5 104 46 C124 44 140 52 164 56',
      role: 'ambient',
    },
    {
      d: 'M-4 80 C-8.8 75.2 3.2 63.2 8 68 C7.2 61.6 23.2 59.6 24 66 C27.2 60.4 41.2 68.4 38 74',
    },
    {
      d: 'M118.2 70.8 C120.9 66.1 129.1 61.9 132 66 C132 59.6 148 59.6 148 66 C152.8 59.6 168.8 71.6 164 78',
    },
    {
      d: 'M70 150 L70 145.5 M70 100.5 L70 44 M90 44 L90 100.5 M90 145.5 L90 150 M66 46 L80 18 L94 46 L66 46',
    },
    {
      d: 'M74.5 58 C74.5 55 77 52.5 80 52.5 C83 52.5 85.5 55 85.5 58 C85.5 61 83 63.5 80 63.5 C77 63.5 74.5 61 74.5 58 Z M80 58 V54.5 M80 58 L83 59',
      role: 'soft',
    },
    {
      d: 'M38 150 L38 78 M68 78 L68 100.5 M68 145.5 L68 150 M35 80 L53 54 L71 80 M46 156 V102 H114 V156 M42 102 L80 92 L118 102 Z M46 142 H114',
    },
    {
      d: 'M53 54 V78 M38 78 H68 M38 98 H68 M44 78 V98 M62 78 V98 M53 78 V98',
      role: 'soft',
    },
    {
      d: 'M92 150 L92 145.5 M92 100.5 L92 76 M122 76 L122 150 M89 78 L107 52 L125 78',
    },
    {
      d: 'M107 52 V76 M92 76 H122 M92 96 H122 M98 76 V96 M116 76 V96 M107 76 V96',
      role: 'soft',
    },
    {
      d: 'M4 150 V96 M36 96 V150 M1 98 L20 70 L39 98 M124 150 V94 M156 94 V150 M121 96 L140 68 L159 96',
    },
    {
      d: 'M20 70 V96 M4 96 H36 M4 118 H36 M11 96 L18 118 M29 96 L22 118 M14 150 V132 H26 V150',
      role: 'soft',
    },
    {
      d: 'M140 68 V94 M124 94 H156 M124 116 H156 M131 94 L138 116 M149 94 L142 116 M134 150 V130 H146 V150',
      role: 'soft',
    },
    { d: 'M52 109 H70 V135 H52 Z M55 115 H67 M55 121 H64', role: 'accent' },
    {
      d: 'M76 109 H90 V120 H76 Z M76 125 H90 V136 H76 Z M96 109 H108 V130 H96 Z',
      role: 'soft',
    },
    { d: 'M-2 156 H162', role: 'ambient' },
    shadow(80, 165, 64),
  ],
  // The magic city from the path to its gate: round and striped towers on
  // stems, the largest ball in tint, over domes and a belt of trees: episode
  // 63 / chapter 140.
  'masadora': [
    {
      d: 'M29 60 C29 86.3 27.6 109.2 26.5 125.6 M42.3 137.6 C41.2 121.4 39 93.5 39 60 M133 141.5 L133 100 C133 81.3 155 81.3 155 100 L155 141',
    },
    {
      d: 'M19 46 C19 37.7 25.7 31 34 31 C42.3 31 49 37.7 49 46 C49 54.3 42.3 61 34 61 C25.7 61 19 54.3 19 46 Z',
    },
    {
      d: 'M20 42 Q34 50 48 42 M20 50 Q34 58 48 50 M5 104 Q16 109.5 27 104 M5 116 Q16 121.5 27 116',
      role: 'soft',
    },
    {
      d: 'M121 50 C121 88.2 118.7 120.6 117.6 138.2 M133.5 123.4 C132.4 105 131 79.2 131 50',
    },
    {
      d: 'M109 34 C109 24.6 116.6 17 126 17 C135.4 17 143 24.6 143 34 C143 43.4 135.4 51 126 51 C116.6 51 109 43.4 109 34 Z',
    },
    {
      d: 'M126 17 C116 24 116 44 126 51 M126 17 C136 24 136 44 126 51 M133 100 Q144 105.5 155 100 M133 112 Q144 117.5 155 112',
      role: 'soft',
    },
    {
      d: 'M72 54.2 C72 76.1 70.3 95.9 68.5 112 M94.5 135.6 C94.2 133.3 93.9 130.8 93.5 128.1 M92.8 122.5 C90.6 105.1 88 81.2 88 54.2',
    },
    {
      d: 'M55 32 C55 18.7 66.2 8 80 8 C93.8 8 105 18.7 105 32 C105 45.3 93.8 56 80 56 C66.2 56 55 45.3 55 32 Z M56 26 Q80 38 104 26 M55 37 Q80 50 105 37',
      role: 'accent',
    },
    {
      d: 'M98 44 l5 -6 M93 48 l5 -6 M88 52 l5 -6 M72 156 C72 166 60 170 56 182 M88 156 C90 168 100 172 104 182',
      role: 'ambient',
    },
    {
      d: 'M43 137.5 L43 92 C43 69.9 69 69.9 69 92 L69 119.9 M94 150 L94 96 C94 75.6 118 75.6 118 96 L118 138.4',
    },
    {
      d: 'M43 92 Q56 98.5 69 92 M43 104 Q56 110.5 69 104 M43 116 Q56 122.5 69 116 M94 96 Q106 102 118 96 M94 108 Q106 114 118 108 M94 120 Q106 126 118 120',
      role: 'soft',
    },
    {
      d: 'M5 139.8 L5 104 C5 85.3 27 85.3 27 104 L27 141 M80 8 V0 M16 86 V78 M144 81 V73 M66 150 V126 C66 112 94 112 94 126 V150 M73 150 V130 C73 122 87 122 87 130 V150',
    },
    {
      d: 'M-4 154 C-9.4 150.4 -1.4 138.4 4 142 C3.1 136.6 15.1 134.6 16 140 C17.8 134.6 29.8 138.6 28 144 C25.7 138.6 37.7 133.6 40 139 C42.7 133.6 54.7 139.6 52 145 C56.1 140.5 66.1 149.5 62 154',
    },
    {
      d: 'M98 154 C93.5 149.5 103.5 139.5 108 144 C106.2 138.6 118.2 134.6 120 140 C122.3 134.6 134.3 139.6 132 145 C129.7 139.6 141.7 134.6 144 140 C145.8 134.6 157.8 138.6 156 144 C160.5 140.4 168.5 150.4 164 154',
    },
  ],
  // The tower the players arrive in: a great cone of thatch over a round room,
  // a small turret joined to it, the pillars it stands on and the stair round
  // the middle one. The band of zigzags under the room is the tint: episode 60
  // / chapter 127, named on the map of chapter 134.
  'shiso-tree': [
    {
      d: 'M-2 126 H24 M112 126 H162 M80 32 l7 14 M85 44 l7 14 M90 57 l6 12',
      role: 'ambient',
    },
    {
      d: 'M45 123.9 L45 162 M91 123.9 L91 162 M56 126.8 L56 158 M80 126.8 L80 158',
    },
    { d: 'M62 127.3 L62 166 M74 127.3 L74 166' },
    { d: 'M56 158 L80 150 M56 148 L80 140 M56 138 L80 130', role: 'soft' },
    { d: 'M43 106 L43 122 C43 130 93 130 93 122 L93 106' },
    {
      d: 'M43 108 L49.5 120 L56 112 L62 124 L68 113 L74 124 L80 112 L86.5 120 L93 108',
      role: 'accent',
    },
    {
      d: 'M35.1 78.7 L46 104 C46 113 90 113 90 104 L95.4 91.5 M99.2 82.5 L100.9 78.7',
    },
    {
      d: 'M44 88 L51 107 M56 90 L60 110 M80 90 L76 110 M92 88 L85 107',
      role: 'soft',
    },
    { d: 'M99 82 L120.1 82 M95 92 L121.1 92' },
    { d: 'M118 70.2 L121 96 C121 102 139 102 139 96 L142 70.2' },
    { d: 'M126 74 V98 M134 74 V98', role: 'soft' },
    { d: 'M114 68 L130 28 L146 68 C146 73.3 114 73.3 114 68 Z' },
    { d: 'M26 74 L68 4 L110 74 C110 84.6 26 84.6 26 74 Z' },
    {
      d: 'M68 14 L44 70 M68 14 L58 78 M68 14 L78 78 M68 14 L92 70 M130 36 L125 68 M130 36 L135 68',
      role: 'soft',
    },
    { d: 'M20 166 H126', role: 'ambient' },
    shadow(72, 175, 50),
  ],
  'puhat': [...PUHAT_JACKET, shadow(82, 186, 51)],
} satisfies Drawings

export const greedIslandRedrawn: Redrawings = {
  'razor': [
    {
      episode: 69,
      chapter: 161,
      // Episode 69 / chapter 161: one of the 14 Devils he summons for the
      // dodgeball match holds the same ball: a domed head set with small
      // balls, shoulders and two white hands. No number and no face.
      value: [
        ...moved(RAZOR_HEAD, 'translate(-4 2) scale(0.63)'),
        ...moved(DEVIL, 'translate(67 0) scale(0.68)'),
        ...moved(
          [...RAZOR_BALL, ...RAZOR_AURA_BALL],
          'translate(5 18) scale(0.94)',
        ),
        shadow(80, 188, 54),
      ],
    },
  ],
  'puhat': [
    {
      episode: 64,
      chapter: 143,
      // Episode 64 / chapter 143, his death: the same open jacket, empty,
      // dropped on the ground and tipped a little; the lapels still read.
      value: [
        ...moved(
          PUHAT_JACKET,
          'translate(84 148) rotate(-16) scale(0.72) translate(-82 -172)',
        ),
        { d: 'M8 150 H152', role: 'ambient' },
        shadow(78, 160, 50),
      ],
    },
  ],
  'biscuit-krueger': [
    {
      episode: 72,
      chapter: 171,
      // Episode 72 / chapter 171: she shows Killua her Hatsu, Magical
      // Esthetician, and Cookie joins the gem.
      value: BISCUIT_WITH_COOKIE,
    },
    {
      episode: 73,
      chapter: 177,
      // Episode 73 / chapter 177: she reverts to her true form, a massive,
      // muscular woman, and knocks Bara out with one punch. Her huge bare
      // fist, knuckles soft and far side hatched, drawn under the gem as a
      // composition: she never holds the gem in this form. Cookie stays.
      // Gloves go only with her younger form, so none here.
      value: [
        ...moved(
          BISCUIT_GEM,
          'translate(78 80) scale(0.75) translate(-80 -100)',
        ),
        ...BISCUIT_COOKIE,
        {
          d: 'M30 196 V156 Q22 144 28 132 Q30 118 44 118 Q50 110 60 114 Q68 108 78 113 Q88 108 98 114 Q108 110 116 118 Q130 118 132 132 L134 160 Q132 176 120 182 V196',
        },
        {
          d: 'M60 114 Q58 126 60 136 M78 113 V136 M98 114 Q100 126 98 136 M44 118 Q42 128 46 138',
          role: 'soft',
        },
        {
          d: 'M28 140 Q30 136 40 138 Q70 142 96 136 Q110 134 112 142 Q112 150 100 152 Q70 156 34 152',
          role: 'soft',
        },
        {
          d: 'M122 132 l7 -4 M122 146 l8 -4 M122 160 l8 -4 M116 176 l6 -4',
          role: 'ambient',
        },
      ],
    },
    {
      episode: 74,
      chapter: 181,
      // Episode 74 / chapter 181, her next scene after the fight with Bara,
      // with Killua and the captured Bombers: the true form was only for the
      // fight, so the drawing goes back to the gem with Cookie. The wiki
      // never says when she turns small again; this is her first scene after.
      value: BISCUIT_WITH_COOKIE,
    },
  ],
  // Kosofftro is absent from the 2011 anime, so the stage is the manga's
  // alone (chapter 144, filed at episode 148).
  'kosofftro': [
    {
      episode: 148,
      chapter: 144,
      source: 'chapter',
      // Chapter 144: the Bombers set off every bomb planted on the
      // alliance, and he is presumed dead with it. His hat lies dropped and
      // empty, tipped on its brim on the ground of the forest where he sat.
      value: [
        ...moved(KOSOFFTRO_HAT, 'translate(2 -15.7) rotate(-28 80 132)'),
        { d: 'M8 150 H152', role: 'ambient' },
        shadow(82, 158, 54),
      ],
    },
  ],
}
