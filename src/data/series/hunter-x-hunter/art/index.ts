import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
} from '~/data/art/stroke'
import { circle, dot, dots, ellipse, shadow, star } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import { ARENA_ABILITY_DRAWINGS, GUM_BANDS } from './arena-abilities'
import { CHAPTER_ONE_DRAWINGS } from './chapter-one'
import { CHIMERA_ANT_ABILITY_DRAWINGS } from './chimera-ant-abilities'
import {
  CHIMERA_ANT_HUNTERS_DRAWINGS,
  chimeraAntHuntersRedrawn,
} from './chimera-ant-hunters'
import {
  CHIMERA_ANT_NGL_DRAWINGS,
  chimeraAntNglRedrawn,
} from './chimera-ant-ngl'
import {
  CHIMERA_ANT_PHASE_3_DRAWINGS,
  chimeraAntPhase3Redrawn,
} from './chimera-ant-phase-3'
import {
  CHIMERA_ANT_PHASE_4_DRAWINGS,
  chimeraAntPhase4Redrawn,
  NETERO_PORTRAIT,
} from './chimera-ant-phase-4'
import {
  CHIMERA_ANT_PHASE_5_DRAWINGS,
  chimeraAntPhase5Redrawn,
} from './chimera-ant-phase-5'
import {
  CHIMERA_ANT_PLACE_DRAWINGS,
  chimeraAntPlacesRedrawn,
} from './chimera-ant-places'
import {
  CHIMERA_ANT_RETURNING_DRAWINGS,
  chimeraAntReturningRedrawn,
} from './chimera-ant-returning'
import {
  CHIMERA_ANT_ROYALS_DRAWINGS,
  chimeraAntRoyalsRedrawn,
} from './chimera-ant-royals'
import {
  CHIMERA_ANT_SQUADS_DRAWINGS,
  chimeraAntSquadsRedrawn,
} from './chimera-ant-squads'
import { ELECTION_DRAWINGS, electionRedrawn } from './election'
import { ELECTION_ABILITY_DRAWINGS } from './election-abilities'
import { FACTION_DRAWINGS } from './factions'
import { FINAL_PHASE_DRAWINGS, finalPhaseRedrawn } from './final-phase'
import { GREED_ISLAND_DRAWINGS, greedIslandRedrawn } from './greed-island'
import {
  GON_FIST,
  GREED_ISLAND_ABILITY_DRAWINGS,
} from './greed-island-abilities'
import { HEAVENS_ARENA_DRAWINGS, heavensArenaRedrawn } from './heavens-arena'
import {
  HANZO_SUIT,
  KAKIN_ABILITY_DRAWINGS,
  MIZAISTOM_CARD,
  SAIYU_STAFF,
} from './kakin-abilities'
import {
  KAKIN_PHASE_1_DRAWINGS,
  kakinPhase1Beasts,
  kakinPhase1Redrawn,
} from './kakin-phase-1'
import { KAKIN_PHASE_2_DRAWINGS, kakinPhase2Redrawn } from './kakin-phase-2'
import { KAKIN_PHASE_3_DRAWINGS, kakinPhase3Redrawn } from './kakin-phase-3'
import { KAKIN_PHASE_4_DRAWINGS, kakinPhase4Redrawn } from './kakin-phase-4'
import { KAKIN_PHASE_5_DRAWINGS, kakinPhase5Redrawn } from './kakin-phase-5'
import { TRICK_TOWER_DRAWINGS } from './trick-tower'
import {
  BANDITS_SECRET,
  DOWSING_CHAIN,
  YORKNEW_ABILITY_DRAWINGS,
  yorknewAbilitiesRedrawn,
} from './yorknew-abilities'
import {
  BONOLENOV_GLOVE,
  BONOLENOV_SPEAR,
  KORTOPI_VASE,
  NEON_PEN,
  NEON_SHEETS,
  YORKNEW_CITY_DRAWINGS,
  yorknewCityRedrawn,
} from './yorknew-city'
import { zevilArt, zevilRedrawn } from './zevil'
import { TROUPE_SPIDER, ZOLDYCK_DRAWINGS, zoldyckRedrawn } from './zoldyck'

/**
 * One of Kurapika's two wooden swords, grip down to the left and point up
 * to the right, seen a little from above: the grip in the record's tint
 * with its wrap, the blade's lit top face, and the narrow under face
 * turned away, hatched. The second is the same sword mirrored across the
 * box.
 */
const BOKKEN: Stroke[] = [
  { d: 'M36 176 L58 140.2 L65.7 144.9 L43.7 180.7 Z', role: 'accent' },
  {
    d: 'M38.6 171.7 L45.9 170.4 M43.9 163.2 L51.2 161.8 M49.1 154.7 L56.4 153.3 M54.3 146.2 L61.6 144.8',
    role: 'soft',
  },
  {
    d: 'M58 140.2 L116.6 44.8 Q120.8 38 126.5 39.1 Q128.5 42.7 123.2 51.2 L65.7 144.9',
  },
  { d: 'M40.7 178.9 L122.3 46', role: 'soft' },
  {
    d: 'M70 131.2 L71.4 135.6 M76.8 120.1 L78.2 124.5 M83.6 109 L85 113.4 M90.4 97.9 L91.8 102.3 M97.2 86.9 L98.6 91.2 M104 75.8 L105.4 80.2 M110.8 64.7 L112.2 69.1',
    role: 'ambient',
  },
]

/** The second wooden sword: the first, mirrored about x 80. */
const MIRRORED = 'matrix(-1 0 0 1 160 0)'

// Gon's upright spikes have a high, jagged hairline. His longer hair replaces them at 131.
const GON_HAIR: Stroke[] = [
  {
    d: 'M24 80 L7 42 L23 52 L10 12 L36 37 L35 4 L54 32 L66 5 L70 36 L99 9 L85 50 L101 39 L78 79 L74 55 L63 62 L54 54 L45 61 L36 54 L30 63 Z',
  },
  {
    d: 'M24 53 L29 60 M36 37 L41 49 M54 32 L54 45 M70 36 L66 49 M85 50 L80 56',
    role: 'soft',
  },
  { d: 'M24 39 l6 8 M42 28 l5 10 M77 38 l6 -8 M16 54 l7 10', role: 'ambient' },
]
const GON_ROD: Stroke[] = [
  { d: 'M32 174 L38 178 L64 148 L58 144 Z' },
  { d: 'M38 166 l5 3.6 M44 159 l5 3.6 M50 152 l5 3.6', role: 'ambient' },
  { d: 'M58 144 L136 24 M64 148 L136 24' },
  { d: 'M86 106 l5 3 M106 76 l4.5 2.6 M124 47 l3.6 2', role: 'soft' },
  { d: 'M66 151 L74 155', role: 'soft' },
  { d: ellipse(86, 166, 7, 12), role: 'accent' },
  { d: 'M86 154 H74 A7 12 0 0 0 74 178 H86' },
  { d: 'M76 161 l7 -4.5 M76 168 l8 -5 M76 175 l8 -5', role: 'ambient' },
  { d: ellipse(86, 166, 2.5, 4), role: 'soft' },
  { d: `M86 166 L98 173 ${dot(100, 174)}` },
  { d: 'M136 24 C142 52 140 82 134 104' },
  { d: `${ellipse(133.5, 112, 4, 8)} M129.5 112 H137.5` },
  { d: 'M133.5 120 V128 q0 6 -5 6 q-4 0 -4 -4' },
  { d: 'M112 142 q10 -5 21 0 q11 5 21 0', role: 'ambient' },
  { d: 'M118 152 q7 -3.5 15 0 q8 3.5 15 0', role: 'ambient' },
  shadow(70, 190, 40),
]

// Killua's layered, windblown fringe above the deck seen nearly side on.
const KILLUA_HAIR: Stroke[] = [
  {
    d: 'M24 78 L5 81 L22 64 L8 59 L28 47 L13 41 L42 33 L36 19 L59 25 L66 9 L83 21 L104 6 L101 23 L131 16 L121 34 L148 37 L133 49 L155 62 L138 68 L152 84 L130 79 L135 95 L114 83 L117 99 L94 79 L81 101 L75 78 L50 97 L54 80 L27 98 Z',
  },
  {
    d: 'M25 77 Q37 55 56 50 L45 64 L74 44 L69 58 L96 37 L91 53 Q109 49 130 77 M50 97 Q60 75 78 65 M93 64 L94 79 M104 68 L114 83',
    role: 'soft',
  },
  {
    d: 'M42 33 L53 34 M75 26 L81 32 M121 34 L111 37 M29 50 L39 46',
    role: 'ambient',
  },
]
const KILLUA_DECK: Stroke[] = [
  {
    d: 'M6 124 Q21 134 34 134 H126 Q141 134 154 124 Q151 142 127 143 H33 Q9 142 6 124 Z',
    role: 'accent',
  },
  { d: 'M31 143 L36 153 H47 L52 143 M108 143 L113 153 H124 L129 143' },
  { d: `${circle(41, 162, 10)} ${circle(119, 162, 10)}` },
  { d: `${circle(41, 162, 3)} ${circle(119, 162, 3)}`, role: 'soft' },
  {
    d: 'M34 137 H48 M112 137 H126 M51 158 L55 154 M129 158 L133 154',
    role: 'ambient',
  },
]

// Kurapika's parted bob and the pendant on his left ear.
const KURAPIKA_HAIR: Stroke[] = [
  {
    d: 'M79 14 C41 6 25 36 25 64 L19 97 L37 90 L41 99 L53 86 L48 53 Q61 58 76 74 L71 48 L90 70 L88 44 Q97 66 114 71 L109 87 L121 96 L125 87 L141 95 Q135 79 135 54 Q128 4 79 14 Z',
  },
  {
    d: 'M79 14 Q66 27 71 48 M79 14 Q81 34 88 44 M61 24 Q41 36 42 79 M103 25 Q116 36 119 61 M128 62 V79',
    role: 'soft',
  },
  { d: 'M33 59 l-3 20 M51 37 l-3 7 M121 38 l5 12', role: 'ambient' },
  { d: `${circle(116, 76, 4)} M116 80 V93 L111 103 L116 110 L121 103 L116 93` },
]

const HISOKA_PAINT: Stroke[] = [
  { d: 'M46 10 L52 29 L72 29 L56 41 L62 61 L46 49 L29 61 L36 41 L19 29 H40 Z' },
  { d: 'M113 10 C110 29 94 37 98 50 C103 67 132 64 129 44 Q127 33 113 10 Z' },
  { d: 'M106 46 Q105 52 112 54 M42 33 L33 33 L40 38', role: 'soft' },
]

/**
 * Geretta's heavy short-brimmed hat in 3/4: the brim, the rounded crown with
 * its far side hatched, and the lacing down the centre of the crown in tint.
 * His death tips this same hat over.
 */
const GERETTA_HAT: Stroke[] = [
  { d: ellipse(80, 132, 54, 14) },
  { d: 'M26 132 V136 C38 152 122 152 134 136 V132', role: 'soft' },
  { d: 'M42 130 C38 96 48 62 80 60 C112 62 122 96 118 130' },
  { d: 'M42 130 C54 141 106 141 118 130' },
  {
    d: 'M70 62 C65 92 65 118 67 139 M81 61 C79 92 79 118 80 140',
    role: 'soft',
  },
  {
    d: 'M68 72 L80 80 M80 72 L68 80 M67 90 L79 98 M79 90 L67 98 M66 108 L79 116 M79 108 L66 116 M67 125 L80 132 M80 125 L67 132',
    role: 'accent',
  },
  {
    d: 'M106 82 l7 -4 M110 96 l7 -4 M112 110 l7 -4 M113 124 l6 -3',
    role: 'ambient',
  },
]

/**
 * One of Cherry's cloth martial-arts shoes in three-quarter view, toe to the
 * front and left: the flat sole with its thickness, the low upper with its
 * toe seam, the opening in tint with the far side of the upper inside it,
 * and the heel hatched.
 */
const CHERRY_SHOE: Stroke[] = [
  {
    d: 'M24 146 C17 141 19 132 30 130 L116 110 C128 108 137 113 136 121 C135 127 129 129 123 130 L38 151 C32 153 27 151 24 146 Z',
  },
  {
    d: 'M21 141 C19 149 26 157 37 156 L123 136 C131 134 137 130 137 124',
    role: 'soft',
  },
  { d: 'M28 131 C24 116 42 106 62 101 M124 82 C130 90 134 102 133 114' },
  { d: 'M62 101 C68 87 110 73 124 82 C120 94 76 108 62 101 Z', role: 'accent' },
  { d: 'M71 98 C82 90 106 82 119 84', role: 'soft' },
  { d: 'M32 127 C42 118 52 110 62 104', role: 'soft' },
  { d: 'M120 98 l8 -5 M121 108 l9 -5 M124 118 l7 -4', role: 'ambient' },
]

/**
 * The pair: the shoe in front, and the second set behind and above it, its
 * opening plain so the one accent stays on the front shoe.
 */
const CHERRY_PAIR: Stroke[] = [
  ...moved(softened(CHERRY_SHOE), 'translate(14 -54)'),
  ...moved(CHERRY_SHOE, 'translate(0 16)'),
]

// Leorio's high temples and narrow sideburns frame the small round shades.
const LEORIO: Stroke[] = [
  {
    d: 'M37 69 L29 37 L22 23 L35 27 L30 11 L47 20 L47 7 L61 16 L67 4 L78 14 L91 4 L94 16 L111 6 L108 20 L128 11 L123 27 L137 22 L130 39 L123 69 L117 66 L114 43 L104 31 Q80 37 56 31 L46 43 L43 66 Z',
  },
  {
    d: 'M35 32 L40 45 M44 25 L48 33 M57 22 L61 27 M71 18 L75 27 M88 18 L84 27 M102 22 L98 27 M115 26 L111 33 M125 32 L120 45',
    role: 'ambient',
  },
  { d: 'M49 51 L70 58 L65 52 L49 49 M111 51 L90 58 L95 52 L111 49' },
  { d: `${circle(59, 73, 13)} ${circle(101, 73, 13)}`, role: 'accent' },
  { d: 'M71 69 Q80 63 89 69 M46 70 L34 63 M114 70 L126 63' },
  {
    d: 'M52 74 L59 66 M58 78 L65 70 M94 74 L101 66 M100 78 L107 70',
    role: 'soft',
  },
  {
    d: 'M34 63 Q22 55 27 73 Q31 83 39 83 L44 94 L68 110 H92 L116 94 L121 83 Q129 83 133 73 Q138 55 126 63',
  },
  {
    d: 'M49 98 L49 108 L67 130 L80 117 L93 130 L111 108 V98 M70 127 L75 135 H85 L90 127 M75 135 L74 139 M85 135 L86 139',
  },
  {
    d: 'M49 105 L28 116 L40 126 L31 131 L51 148 M111 105 L132 116 L120 126 L129 131 L109 148 M32 114 L12 124 L6 158 M128 114 L148 124 L154 158',
  },
  {
    d: 'M43 115 L63 145 M117 115 L97 145 M16 137 l7 -5 M14 148 l10 -8 M144 137 l-7 -5 M146 148 l-10 -8',
    role: 'ambient',
  },
  {
    d: 'M47 155 H109 V179 H47 Z M47 155 L54 150 H116 L109 155 M109 179 L116 174 V150 M70 150 V143 H90 V150',
  },
  { d: 'M47 163 H109 L116 158 M59 160 V167 M97 160 V167', role: 'soft' },
  shadow(80, 184, 47),
]

/**
 * The suits of Hisoka's four cards in the record's tint: clubs, diamonds and
 * hearts in the corner of the three cards behind, and spades in the corner
 * and large in the middle of the card in front.
 */
const HISOKA_SUITS: Stroke = {
  d: 'M25.9 112.6 C25.2 111.7 25.4 110.4 26.4 109.7 C27.3 109 28.6 109.2 29.3 110.2 C30 111.1 29.8 112.4 28.8 113.1 C27.9 113.8 26.6 113.6 25.9 112.6 Z M25.9 116.9 C25.3 116 25.5 114.7 26.4 114 C27.3 113.3 28.7 113.5 29.3 114.5 C30 115.4 29.8 116.7 28.9 117.4 C27.9 118.1 26.6 117.9 25.9 116.9 Z M30 114 C29.3 113.1 29.5 111.7 30.4 111.1 C31.4 110.4 32.7 110.6 33.4 111.5 C34.1 112.5 33.9 113.8 32.9 114.5 C32 115.1 30.7 114.9 30 114 Z M29.8 114.4 L30.8 118.3 L33.2 116.6 Z M50.6 91.7 L55.1 95.8 L52.6 101.5 L48.1 97.3 Z M78 95.2 C74.3 90.9 73.9 88.2 74.7 86.8 C75.7 84.5 79.2 85 79.6 87.9 C81.1 85.4 84.5 86.4 84.5 88.9 C84.6 90.5 83.1 92.7 78 95.2 Z M109.6 91.7 C103.9 91.9 101.6 93.4 101.3 94.7 C100.5 96.6 103 98.7 105.5 97.4 C105 100.2 107.8 101.9 109.4 100.5 C110.5 99.8 111.2 97.2 109.6 91.7 Z M105.3 97.6 L102.3 98.8 L105.1 100.9 Z M110 116.7 C94 117.3 87.6 121.3 86.7 124.9 C84.6 130.3 91.5 136.2 98.5 132.6 C97.2 140.3 104.9 145.1 109.4 141.4 C112.6 139.4 114.4 132.1 110 116.7 Z M98 133.2 L89.6 136.5 L97.5 142.3 Z',
  role: 'accent',
}

/**
 * Hisoka's four playing cards fanned from one corner, each turned 24° from
 * the next: only the part of a card the one above leaves bare is drawn. The
 * card in front has the inner frame of its white border and, along its
 * right and lower edges, its thickness; each card throws a hatched shade on
 * the one behind. No pips but the suits, no lettering.
 */
const HISOKA_FAN: Stroke[] = [
  {
    d: 'M46.7 83.3 L50 80.9 L52.4 80 L54.9 80.4 L56 81.3 M78.3 154.3 L60.7 167.1 L58.2 168 L55.7 167.6 L53.7 166 L14.9 112.6 L14 110.2 L14.4 107.6 L16 105.6 L39 88.9',
  },
  {
    d: 'M80 76.2 L83.9 75.4 L86.5 75.5 L88.7 76.9 L89.3 78.2 M80 153.9 L58.6 158.5 L56 158.3 L53.9 156.9 L52.7 154.6 L39 90 L39.1 87.5 L40.5 85.3 L42.8 84.1 L70.7 78.2',
  },
  {
    d: 'M113.3 83.3 L117.2 84.1 L119.5 85.3 L120.9 87.5 L121 88.9 M81.7 154.3 L60.3 149.7 L58 148.5 L56.6 146.4 L56.4 143.8 L70.2 79.2 L71.3 76.9 L73.5 75.5 L76.1 75.4 L104 81.3',
  },
  {
    d: 'M144 105.6 L145.6 107.6 L146 110.2 L145.1 112.6 L106.3 166 L104.3 167.6 L101.8 168 L99.3 167.1 L65.4 142.4 L63.7 140.4 L63.3 137.9 L64.3 135.4 L103 82 L105.1 80.4 L107.6 80 L110 80.9 Z',
  },
  {
    d: 'M140.4 108 L141.3 109 L141.5 110.3 L141 111.5 L104 162.4 L103 163.3 L101.7 163.5 L100.5 163 L68.9 140.1 L68.1 139.1 L67.9 137.8 L68.4 136.6 L105.4 85.6 L106.4 84.8 L107.7 84.6 L108.9 85.1 Z',
    role: 'soft',
  },
  {
    d: 'M147.6 112.8 L146.7 115.2 L107.9 168.6 L105.9 170.2 L103.4 170.6 L100.9 169.7 L67 145 L65.3 143 L64.9 140.5',
    role: 'soft',
  },
  HISOKA_SUITS,
  {
    d: 'M41.8 113 L37.7 117.9 M43.9 122.7 L39.8 127.7 M46 132.5 L41.9 137.5 M48 142.3 L44 147.3 M63.4 101.3 L57.7 104.2 M61.3 111.1 L55.6 114 M59.3 120.9 L53.5 123.8 M57.2 130.7 L51.5 133.5 M87.9 99.5 L81.5 99.8 M82 107.6 L75.6 107.9 M76.2 115.7 L69.8 116 M70.3 123.7 L63.9 124',
    role: 'ambient',
  },
]

/**
 * One of the wrestler's tall laced boots side on, toe to the left, the laces
 * crossed down its shaft and its far side hatched.
 */
const TODO_BOOT: Stroke[] = [
  { d: ellipse(62, 40, 18, 5) },
  {
    d: 'M44 40 V116 C32 118 18 124 13 134 C10 142 12 150 20 150 H82 C84 138 82 124 80 110 V40',
  },
  { d: 'M12 144 H83', role: 'soft' },
  {
    d: 'M45 50 L52 58 M52 50 L45 58 M45 66 L52 74 M52 66 L45 74 M45 82 L52 90 M52 82 L45 90 M45 98 L52 106 M52 98 L45 106',
    role: 'soft',
  },
  {
    d: 'M72 60 l6 -3 M72 76 l6 -3 M72 92 l6 -3 M73 108 l6 -3',
    role: 'ambient',
  },
]

/**
 * One of Menchi's kitchen knives, blade to the right, centred on the
 * blade's heel: the handle with its two rivets, the spine and heel, and the
 * edge, which the knife in front draws in the record's tint.
 */
const MENCHI_KNIFE: Stroke[] = [
  { d: 'M-30 2 H0 V12 H-30 Q-34 7 -30 2 Z' },
  { d: 'M0 0 H44 C52 0 58 2 62 6 M0 0 V14' },
  { d: 'M0 14 H34 C48 14 56 11 62 6' },
  { d: 'M-22 7 h0.01 M-10 7 h0.01', role: 'soft' },
]

// Hanzo’s shaved head, with the exam scarf or his later suit.
const HANZO_HEAD: Stroke[] = [
  { d: 'M47 61 C38 1 118 1 111 61 L105 80 L89 94 H70 L53 80 Z' },
  { d: 'M46 57 Q32 47 40 68 L51 74 M111 57 Q124 48 118 67 L107 75' },
  {
    d: 'M54 38 Q57 25 72 22 M103 35 l4 -3 M104 44 l5 -3 M104 53 l5 -3',
    role: 'soft',
  },
]

// The folded red bandana wraps high around his neck.
const HANZO_BANDANA: Stroke[] = [
  ...HANZO_HEAD,
  {
    d: 'M51 74 L36 79 L40 99 L28 103 L31 119 Q50 143 80 159 Q110 146 132 115 L125 99 L117 101 L121 78 L108 75',
  },
  {
    d: 'M38 85 Q76 132 119 86 M39 101 Q68 122 95 117 L118 101 M32 112 Q76 157 128 107',
    role: 'accent',
  },
  {
    d: 'M30 117 L10 130 L4 164 M132 117 L150 128 L157 164 M19 125 L73 170 M143 124 L87 170',
  },
  { d: 'M54 98 L67 104 M106 128 L121 117', role: 'soft' },
]

const HANZO_GUARD: Stroke[] = [
  ...moved(HANZO_HEAD, 'translate(18 0) scale(0.76)'),
  ...moved(HANZO_SUIT, 'translate(21 53) scale(0.79 0.7)'),
]

/**
 * Every Hunter x Hunter line drawing, one per record, keyed by the record's
 * id, in the house style of One Piece's (`~/data/series/one-piece/art`): the
 * same box, pen and rules. The arcs, and the characters and places of the
 * Hunter Exam filed so far (#760), each at its record's threshold.
 *
 * `satisfies` rather than an annotation, so `ArtId` below stays the literal
 * ids and a record cannot name a drawing that is not here.
 */
export const DRAWINGS = {
  ...ZOLDYCK_DRAWINGS,
  ...CHAPTER_ONE_DRAWINGS,
  ...CHIMERA_ANT_PLACE_DRAWINGS,
  ...CHIMERA_ANT_PHASE_4_DRAWINGS,
  ...CHIMERA_ANT_PHASE_5_DRAWINGS,
  ...CHIMERA_ANT_PHASE_3_DRAWINGS,
  ...CHIMERA_ANT_HUNTERS_DRAWINGS,
  ...CHIMERA_ANT_NGL_DRAWINGS,
  ...CHIMERA_ANT_ROYALS_DRAWINGS,
  ...CHIMERA_ANT_SQUADS_DRAWINGS,
  ...CHIMERA_ANT_RETURNING_DRAWINGS,
  ...TRICK_TOWER_DRAWINGS,
  ...zevilArt,
  ...FACTION_DRAWINGS,
  ...FINAL_PHASE_DRAWINGS,
  ...ELECTION_DRAWINGS,
  ...ELECTION_ABILITY_DRAWINGS,
  ...KAKIN_PHASE_1_DRAWINGS,
  ...KAKIN_PHASE_2_DRAWINGS,
  ...KAKIN_PHASE_3_DRAWINGS,
  ...KAKIN_PHASE_4_DRAWINGS,
  ...KAKIN_PHASE_5_DRAWINGS,
  ...KAKIN_ABILITY_DRAWINGS,
  ...HEAVENS_ARENA_DRAWINGS,
  ...ARENA_ABILITY_DRAWINGS,
  ...YORKNEW_ABILITY_DRAWINGS,
  ...GREED_ISLAND_ABILITY_DRAWINGS,
  ...CHIMERA_ANT_ABILITY_DRAWINGS,
  ...YORKNEW_CITY_DRAWINGS,
  ...GREED_ISLAND_DRAWINGS,
  // Gon's Hunter licence, a card a little thicker than a credit card, tilted:
  // the Association's emblem in its panel, two bold strokes leaning together
  // over two thin ones, the diamond between them in tint. Below it the strip
  // and the lines of script, as strokes with no letters. Satotz hands it to
  // him in episode 20 / chapter 35, inside the arc. Seen on the wiki file pages
  // "Hunter License card" and "Chap 35 - Satotz giving Gon his Hunter License".
  'hunter-exam-arc': [
    {
      d: 'M26.6 34.5 L104.3 15.6 Q112.1 13.7 114 21.5 L144.3 145.8 Q146.2 153.6 138.4 155.5 L60.7 174.4 Q52.9 176.3 51 168.5 L20.7 44.2 Q18.8 36.4 26.6 34.5 Z',
    },
    {
      d: 'M120.3 22 L150.6 146.3 Q153.4 158 141.8 160.8 L64.1 179.8',
      role: 'soft',
    },
    { d: 'M29 44.2 L106.7 25.3 L122.8 91.4 L45.1 110.3 Z' },
    { d: 'M70.7 46.4 L85.8 66.4 L81.6 91.1 L66.4 71.1 Z', role: 'accent' },
    {
      d: 'M57.1 45.6 L53.6 99 M66.4 71.1 L65.3 96.1 M82.3 39.5 L110 85.2 M85.8 66.4 L98.3 88.1 M53.2 46.6 L86.2 38.5 M53.6 99 L65.3 96.1 M110 85.2 L98.3 88.1',
    },
    {
      d: 'M37.6 50.4 L55.6 68.3 M101.8 34.7 L94.1 58.9 M66.1 78.7 L79 91.7 M89.6 73 L84.1 90.5',
    },
    {
      d: 'M40.1 123.9 L133.4 101.1 M43 135.5 L136.2 112.8 M49.8 121.5 L52.7 133.1 M123.7 103.5 L126.5 115.1',
    },
    {
      d: 'M57.5 144.3 L127.4 127.3 M60.1 155 L83.4 149.3 M95.1 146.5 L130 138 M62.4 164.7 L78 160.9 M89.6 158.1 L113 152.4',
      role: 'soft',
    },
    shadow(86, 184, 50),
  ],

  // Heavens Arena above the clouds, chapter 44 / episode 27.
  'heavens-arena-arc': [
    { d: 'M80 13 V31 M64 46 L71 31 H89 L96 46' },
    { d: 'M45 46 Q80 39 115 46 L106 66 Q80 61 54 66 Z', role: 'accent' },
    { d: 'M51 56 Q80 50 109 56', role: 'soft' },
    { d: 'M59 66 Q70 105 40 170 M101 66 Q90 105 120 170' },
    {
      d: 'M73 80 L65 169 M87 80 L95 169 M56 126 Q80 121 104 126 M50 145 Q80 139 110 145',
      role: 'soft',
    },
    {
      d: 'M12 114 H51 M20 114 C7 107 14 92 27 96 C30 76 53 80 52 96 M109 103 H149 M140 103 C153 92 142 83 133 87 C129 72 112 74 109 87 M25 171 H135',
      role: 'ambient',
    },
  ],

  // Yorknew auction, chapter 64 / episode 37.
  'yorknew-city-arc': [
    {
      d: 'M26 66 L44 55 L75 106 L57 118 Z M19 70 L51 50 L44 39 L12 59 Z M52 121 L84 101 L91 112 L59 132 Z',
      role: 'accent',
    },
    { d: 'M57 75 L123 30 C135 22 147 40 135 48 L65 88 Z' },
    { d: 'M111 39 L121 55 M34 78 L53 66 M50 103 L68 92', role: 'soft' },
    { d: ellipse(75, 148, 52, 10) },
    { d: 'M23 148 V160 C23 175 127 175 127 160 V148' },
    { d: 'M101 117 L111 104 M109 128 L129 121', role: 'soft' },
  ],

  // Greed Island console and game, chapter 120 / episode 59.
  'greed-island-arc': [
    { d: 'M40 118 V43 L51 32 H109 L120 43 V118 Z' },
    { d: 'M54 46 H106 V101 H54 Z', role: 'accent' },
    {
      d: 'M62 65 L80 54 L98 65 L80 91 Z M62 65 H98 M72 65 L80 91 L88 65',
      role: 'soft',
    },
    {
      d: 'M40 96 H28 L12 130 H148 L132 96 H120 M12 130 V159 H148 V130 M31 118 H129',
    },
    { d: circle(33, 144, 6), role: 'soft' },
    { d: 'M60 144 H81 M101 144 H122', role: 'soft' },
    shadow(80, 171, 58),
  ],

  // Spin's camera, a compact box seen from above and to one side, the lens
  // ring in tint, its strap trailing on the table and the far side hatched:
  // the camera she is always seen carrying, chapter 186 / episode 77, on a
  // survey that photographs every new species it finds. No beret.
  'spinner-clow': [
    { d: 'M36 100 H108 V146 H36 Z' },
    { d: 'M36 100 L48 90 H120 L108 100 M108 146 L120 136 V90' },
    { d: circle(70, 123, 19), role: 'accent' },
    { d: circle(70, 123, 12), role: 'soft' },
    { d: 'M62 118 Q65 113 71 112', role: 'soft' },
    { d: 'M88 106 H102 V116 H88 Z', role: 'soft' },
    { d: ellipse(98, 95, 6, 2) },
    {
      d: 'M110 140 l8 -7 M110 128 l8 -7 M110 116 l8 -7 M110 104 l8 -7',
      role: 'ambient',
    },
    {
      d: 'M36 106 Q20 112 18 138 Q20 150 34 154 M120 98 Q138 104 140 130 Q140 144 128 150',
      role: 'soft',
    },
    shadow(78, 158, 50),
  ],
  // Banana's fanny pack in 3/4 from a little above, so the pouch shows its
  // top and its right side, on its belt with the buckle in tint; the zip
  // and its pull soft and the underside hatched: she wears it round her
  // waist over her baggy overalls, chapter 186 / episode 77. Her dog comes
  // out of her backpack only in chapter 187.
  'banana-kavaro': [
    { d: 'M36 100 C34 120 40 134 60 136 H98 C112 134 116 122 116 100 Z' },
    { d: 'M36 100 C40 86 48 80 58 80 H126 C132 80 134 84 132 92 L116 100' },
    { d: 'M132 92 C134 112 130 126 112 134' },
    { d: 'M44 92 Q82 86 120 87', role: 'soft' },
    { d: 'M116 86 L119 95 L124 94 L121 85 Z', role: 'soft' },
    { d: 'M48 112 Q76 118 106 112', role: 'soft' },
    { d: 'M6 92 Q20 90 38 94 M6 104 Q20 102 35 106' },
    { d: 'M133 98 Q142 96 156 98 M132 110 Q142 108 156 110' },
    { d: 'M140 92 H151 V118 H140 Z M145.5 96 V114', role: 'accent' },
    {
      d: 'M54 132 l6 -5 M68 134 l6 -5 M84 134 l6 -5 M100 130 l6 -5 M120 114 l6 -4 M118 124 l5 -4',
      role: 'ambient',
    },
    shadow(80, 150, 50),
  ],
  // Mon's rucksack standing on its base, the top flap in tint over two
  // buckled straps, a pocket low on the front and the far side hatched: the
  // heavy luggage he carries, chapter 186 / episode 77.
  'monta-yuras': [
    { d: 'M44 66 Q44 56 54 56 H100 Q110 56 110 66 V148 H44 Z' },
    { d: 'M110 66 L124 58 V142 L110 148 M54 56 L66 48 H112 Q124 48 124 58' },
    { d: 'M42 64 Q76 52 112 64 L110 98 Q77 106 44 98 Z', role: 'accent' },
    { d: 'M62 102 V122 M92 102 V122', role: 'soft' },
    { d: 'M57 122 H67 V130 H57 Z M87 122 H97 V130 H87 Z', role: 'soft' },
    { d: 'M52 134 Q77 130 102 134 V148 M52 134 V148', role: 'soft' },
    { d: 'M72 52 Q78 40 86 52' },
    {
      d: 'M112 78 l10 -6 M112 94 l10 -6 M112 110 l10 -6 M112 126 l10 -6',
      role: 'ambient',
    },
    shadow(84, 156, 50),
  ],
  // Stick's trousers turned 3/4, so the side seam of the near leg faces
  // the viewer with the row of stars down it in tint, the waistband seen
  // open from above and the far leg behind, hatched: the red pants with a
  // pattern of stars down the sides he wears at the camp, chapter 186 /
  // episode 77.
  'stick-dinner': [
    { d: ellipse(80, 46, 30, 8) },
    { d: 'M50 46 V54 Q80 62 110 54 V46' },
    { d: 'M50 54 C46 90 42 122 38 152 M96 98 C92 118 90 136 88 154' },
    { d: ellipse(63, 154, 25, 5) },
    { d: 'M110 54 C114 90 118 120 120 144 M100 106 C102 122 104 134 106 146' },
    { d: ellipse(113, 145, 7, 3) },
    {
      d: 'M64 58 V67 M64 81 V89 M63 103 V111 M63 125 V133 M62 147 V151',
      role: 'soft',
    },
    {
      d: `${star(64, 74, 6.5, 2.8)} ${star(63, 96, 6.5, 2.8)} ${star(63, 118, 6.5, 2.8)} ${star(62, 140, 6.5, 2.8)}`,
      role: 'accent',
    },
    { d: `M96 60 V90 ${dot(96, 57)}`, role: 'soft' },
    {
      d: 'M108 82 l6 -4 M110 98 l6 -4 M112 114 l6 -4 M114 130 l5 -4',
      role: 'ambient',
    },
    { d: 'M60 50 Q80 56 104 50', role: 'ambient' },
    shadow(80, 168, 50),
  ],
  // Chimera ant seen from above, chapter 186 / episode 76.
  'chimera-ant-arc': [
    { d: 'M80 75 C54 75 54 41 80 46 C106 41 106 75 80 75 Z' },
    { d: 'M69 48 L53 24 L28 34 M91 48 L107 24 L132 34' },
    { d: ellipse(80, 94, 15, 19) },
    {
      d: 'M69 82 L43 69 L24 50 M65 94 L33 89 L14 111 M71 109 L44 122 L30 157 M91 82 L117 69 L136 50 M95 94 L127 89 L146 111 M89 109 L116 122 L130 157',
    },
    {
      d: 'M80 113 C44 113 46 163 80 180 C114 163 116 113 80 113 Z',
      role: 'accent',
    },
    { d: 'M56 133 Q80 122 104 133 M57 151 Q80 140 103 151', role: 'soft' },
  ],

  // Chairman election, chapter 319 / episode 137.
  'election-arc': [
    {
      d: 'M53 98 L36 41 L105 21 L127 98 Z M61 65 L78 75 L96 40',
      role: 'accent',
    },
    {
      d: 'M45 77 H31 L14 111 H146 L129 77 H123 M38 98 H137 M14 111 V164 H146 V111',
    },
    { d: 'M69 111 V131 Q80 145 91 131 V111 M80 122 V127' },
    { d: 'M28 123 V151 H48 M132 123 V151 H112', role: 'soft' },
    shadow(80, 175, 59),
  ],

  // Black Whale bow, chapter 342. Leave room between decks at thumbnail size.
  'kakin-arc': [
    { d: 'M39 78 C39 13 121 13 121 78 Z', role: 'accent' },
    {
      d: 'M80 30 V16 M80 30 Q62 43 62 77 M80 30 Q98 43 98 77 M45 52 H115',
      role: 'soft',
    },
    { d: 'M31 108 V78 H129 V108 M31 93 H129 M20 125 V108 H140 V125' },
    {
      d: 'M10 125 L80 114 L150 125 Q145 150 114 163 M10 125 Q15 150 46 163 M80 114 V165',
    },
    { d: 'M27 137 L63 132 M97 132 L133 137', role: 'soft' },
    {
      d: 'M8 167 Q26 154 44 167 T80 167 T116 167 T152 167 M29 181 Q46 170 63 181 T97 181 T131 181',
      role: 'ambient',
    },
  ],

  // Gon's fishing rod, held at the cork grip, the reel under it a drum in
  // three-quarter view, its face in the record's tint and its side
  // hatched, the line run out from the tip to a float and a hook over
  // rings of water: he sits in a tree over the swamp with it in episode 1
  // and chapter 1, and strikes the Kiriko with it in chapter 4.
  'gon-freecss': [...GON_HAIR, ...GON_ROD],

  // The form for the Hunter Exam lying on a table, a stiff card seen from
  // its corner with its blank fields and the line Mito signs on, and her
  // pen across it in the record's tint, its nib on the line: catching the
  // fish is the deal that opens episode 1 and chapter 1, and she signs.
  // No writing on the card.
  'mito-freecss': [
    // Mito’s swept hair, open collar and necklace over the exam form.
    {
      d: 'M47 84 Q25 69 34 39 Q44 12 70 16 Q91 4 117 28 L128 48 L110 43 L115 74 L104 53 L99 39 Q73 45 60 33 L64 47 L53 42 L49 64 Z',
    },
    {
      d: 'M52 62 L67 82 H91 L106 67 M49 80 L31 75 L38 104 L56 96 M107 75 L124 77 L115 105 L97 96 M54 76 L57 90 L79 100 L103 88 V72',
    },
    {
      d: 'M39 54 Q38 34 57 26 M56 21 Q77 35 96 32 M76 19 L91 29 M99 20 L108 32 M72 98 Q79 109 86 98',
      role: 'soft',
    },
    ...moved(
      [
        { d: 'M18 112 L112 92 L144 132 L48 156 Z' },
        { d: 'M18 112 V117 L48 161 L144 137 V132' },
        { d: 'M24 125 l2 3 M32 137 l2 3 M40 149 l2 3', role: 'ambient' },
        {
          d: 'M38.3 122.8 L85.3 112.8 M42.8 129.4 L89.8 119.4 M47.3 136 L78.3 129.4',
          role: 'soft',
        },
        { d: 'M94.3 137.1 L129.1 129.7', role: 'soft' },
        {
          d: 'M100 123 L55.2 63.6 M93.6 127.8 L48.8 68.4 M55.2 63.6 A4 2 -37 1 0 48.8 68.4 A4 2 -37 1 0 55.2 63.6',
          role: 'accent',
        },
        { d: 'M100 123 L104 135 L93.6 127.8' },
        { d: 'M95.2 116.6 L88.8 121.4 M91.5 111.8 L85.2 116.6', role: 'soft' },
        { d: 'M57.6 66.8 L72.4 83.2', role: 'soft' },
        { d: 'M98 134 L60 82', role: 'ambient', dashed: true },
      ],
      'translate(25 66) scale(0.7)',
    ),
    shadow(80, 188, 54),
  ],

  // The suit and briefcase he brings aboard the ship (episode 1, chapter 2).
  'leorio-paradinight': LEORIO,

  // Kurapika's two wooden swords crossed, their grips in the record's tint:
  // he draws them for the duel with Leorio on the deck in episode 1 and
  // chapter 2.
  'kurapika': [
    ...KURAPIKA_HAIR,
    ...moved(
      [...BOKKEN, ...moved(BOKKEN, MIRRORED)],
      'translate(33 82) scale(0.59)',
    ),
    shadow(80, 190, 54),
  ],

  // A coil of the ship's rope lying on the deck in three-quarter view, the
  // rope in the record's tint, the side of the coil hatched and the loose
  // end run out over the boards: the crewman working the deck in the storm
  // that throws him over the side, in episode 1 and chapter 2. In the
  // chapter a yard snaps and strikes him, and the crew haul him back aboard
  // with a rope.
  // Graded B (owner ruling): true, spoiler-free and on style, not yet an A.
  // The rope is the chapter's rescue rope, which the episode summary omits.
  'katzo': [
    {
      d: 'M118 148 A41.9 15.1 0 0 1 34.2 148 A37.6 13.5 0 0 1 109.5 148 A33.4 12 0 0 1 42.8 148 A29.1 10.5 0 0 1 101 148 A24.9 9 0 0 1 51.2 148 A20.6 7.4 0 0 1 92.5 148 A16.4 5.9 0 0 1 59.8 148 A12.1 4.4 0 0 1 84 148',
      role: 'accent',
    },
    { d: 'M34.2 148 V156 A41.9 15.1 0 0 0 118 156 V148' },
    {
      d: 'M44 166 l2 -5 M60 170 l2 -5 M78 171 l2 -5 M96 169 l2 -5 M110 164 l2 -5',
      role: 'ambient',
    },
    {
      d: 'M110.4 154 l-2 -3.5 M95 159.5 l-2 -3.5 M74 161.5 l-2 -3.5 M53 159.5 l-2 -3.5 M38 154 l-2 -3.5',
      role: 'soft',
    },
    { d: 'M118 148 C130 150 138 160 136 170 C134 180 146 184 154 182' },
    { d: 'M154 182 l4 -1 M154 182 l3 3 M154 182 l1 4', role: 'soft' },
    { d: 'M126 151 l-2 3 M134 160 l-3 2 M136 172 l-3 0.5', role: 'soft' },
    shadow(76, 182, 50),
  ],

  // A Kiriko's arm and the wing it grows to fly, folded and hanging
  // below, the coverts in a row and the long feathers layered under them,
  // its three long fingers ending in claws in the record's tint: the
  // navigators fly Gon, Kurapika and Leorio to the exam in episode 2 and
  // chapter 4.
  // Graded B (owner ruling): true, spoiler-free and on style, not yet an A.
  'kiriko': [
    { d: 'M4 110 C36 94 66 76 94 56' },
    { d: 'M10 124 C42 108 72 90 102 70' },
    {
      d: 'M93 60 C98 47 104 37 110 28 C112 31 113 32 115 33 C109 41 103 50 98 62 M98 64 C109 53 121 46 133 42 L135 47 C123 51 112 57 101 67 M102 69 C115 66 129 68 141 73 L140 78 C128 75 115 73 103 73',
    },
    {
      d: 'M112 30 C114 20 110 14 104 14 M134 44 C140 38 138 30 132 30 M140.5 75.5 C150 74 152 66 146 62',
      role: 'accent',
    },
    {
      d: 'M10 124 Q8 140 16 150 Q22 148 26 140 Q26 156 32 164 Q40 160 44 150 Q46 166 52 174 Q60 170 64 158 Q66 174 74 180 Q82 176 86 162 Q90 178 98 182 Q104 178 106 162 Q112 176 120 176 C124 150 116 100 102 70',
    },
    {
      d: 'M26 140 L29 124 M44 150 L47 114 M64 158 L66 104 M86 162 L84 93 M106 162 L98 84',
      role: 'soft',
    },
    {
      d: 'M14 132.7 Q26 139.4 32 122.1 Q44 128.8 50 111.5 Q62 118.2 68 101 Q80 107.7 86 90.4 Q98 97.1 104 79.8',
      role: 'soft',
    },
    {
      d: 'M20 122 l2 6 M36 113 l2 6 M52 103 l2 6 M68 93 l2 6 M84 83 l2 6',
      role: 'ambient',
    },
    { d: 'M90 60 l-3 7 M84 64 l-3 7 M18 106 l-2 7', role: 'soft' },
  ],

  // The cassette Ging left in the box for Gon, in three-quarter view: its
  // label, the window and the two reels in the record's tint, the tape
  // between them, the head opening at the bottom and the far side hatched.
  // Gon plays it at the end of episode 37 and of chapter 65; Ging is first
  // drawn in chapter 66.
  'ging-freecss': [
    // Ging’s low wrapped cap and high scarf above the tape.
    {
      d: 'M30 54 Q12 34 36 22 Q69 5 119 23 Q151 35 127 56 L116 68 Q112 49 81 56 L38 71 Z',
    },
    {
      d: 'M27 33 Q53 46 95 33 T134 36 M30 54 Q65 53 89 44 Q119 35 127 56',
      role: 'soft',
    },
    { d: 'M39 69 L35 82 Q63 105 109 98 L128 75 L116 66 M38 79 Q76 90 116 68' },
    { d: 'M54 91 Q88 97 117 80', role: 'soft' },

    { d: 'M26 112 H130 V170 H26 Z' },
    { d: 'M26 112 L36 104 H140 L130 112' },
    { d: 'M130 170 L140 162 V104' },
    {
      d: 'M133 124 l4 -3 M133 136 l4 -3 M133 148 l4 -3 M133 160 l4 -3',
      role: 'ambient',
    },
    { d: 'M36 120 H120 V146 H36 Z', role: 'soft' },
    { d: 'M54 126 H102 V140 H54 Z' },
    { d: `${circle(66, 133, 6)} ${circle(90, 133, 6)}`, role: 'accent' },
    { d: 'M66 139 C74 140 82 140 90 139', role: 'soft' },
    { d: 'M46 170 L52 156 H104 L110 170' },
    {
      d: dots([
        [62, 163],
        [94, 163],
        [31, 116],
        [125, 116],
        [31, 166],
        [125, 166],
      ]),
    },
    shadow(84, 184, 56),
  ],

  // The island seen from the sea, shaped like a whale: the wooded hump, the
  // low back, the raised tail at the far end, and over the hump, in tint, the
  // small clouds that hang there like its spout: episode 1 / chapter 1.
  'whale-island': [
    {
      d: 'M4 142 C2 118 10 88 30 72 C44 62 58 60 70 66 C86 74 92 94 106 106 C114 112 126 112 131 104 C134 98 132 90 126 84 C134 82 142 84 146 90 C148 84 153 80 160 80 C158 90 154 98 150 106 C148 118 154 132 158 142 Z',
    },
    {
      d: 'M38 46 C34.5 46 35 41.5 39.5 42 C40 37 47.5 36.5 48.5 41.5 C52 39.5 54.5 42.5 53.5 43.5 C56 43.5 56 46 54 46 Z M60 32 C55.5 32 56.1 26.2 62 26.8 C62.6 20.3 72.4 19.7 73.7 26.2 C78.2 23.5 81.5 27.5 80.2 28.8 C83.4 28.8 83.4 32 80.8 32 Z M92 18 C88.5 18 89 13.5 93.5 14 C94 9 101.5 8.5 102.5 13.5 C106 11.5 108.5 14.5 107.5 15.5 C110 15.5 110 18 108 18 Z',
      role: 'accent',
    },
    {
      d: 'M16 116 C11.2 112.3 18.2 103.3 23 107 C22.5 101.1 33.5 100.1 34 106 C37.7 101.2 46.7 108.2 43 113 M34 90 C29.2 85.2 38.2 76.2 43 81 C43 74.6 55 74.6 55 81 C59.3 76.2 68.3 84.2 64 89 M56 116 C51.2 111.2 60.2 102.2 65 107 C65 100.6 77 100.6 77 107 C81.3 102.2 90.3 110.2 86 115 M96 130 C92.3 125.7 100.3 118.7 104 123 C104 117.7 114 117.7 114 123 C117.2 118.7 125.2 124.7 122 129',
      role: 'soft',
    },
    {
      d: 'M84 82 l-7 9 M90 91 l-7 9 M96 100 l-7 9 M102 109 l-7 9',
      role: 'ambient',
    },
    { d: 'M143 98 l-5 9 M145 109 l-6 10 M148 120 l-6 10', role: 'ambient' },
    {
      d: 'M20 134 Q32 129 42 134 M52 136 Q64 131 76 136 M130 137 Q138 132 146 137',
      role: 'soft',
    },
    {
      d: 'M-4 154 Q6 148 16 154 Q26 160 36 154 Q46 148 56 154 Q66 160 76 154 Q86 148 96 154 Q106 160 116 154 Q126 148 136 154 Q146 160 156 154 L164 151',
      role: 'ambient',
    },
    {
      d: 'M-4 168 Q6 162 16 168 Q26 174 36 168 Q46 162 56 168 Q66 174 76 168 Q86 162 96 168 Q106 174 116 168 Q126 162 136 168 Q146 174 156 168 L164 165',
      role: 'ambient',
    },
    {
      d: 'M-4 182 Q6 176 16 182 Q26 188 36 182 Q46 176 56 182 Q66 188 76 182 Q86 176 96 182 Q106 188 116 182 Q126 176 136 182 Q146 188 156 182 L164 179',
      role: 'ambient',
    },
  ],

  // The port under its hill, the lone pine at the top in tint: round towers
  // with pointed roofs and gabled houses above the quay, and a sailing ship
  // coming in. The captain points the candidates to that tree, episode 2 /
  // chapter 3.
  'dolle-harbor': [
    {
      d: 'M106 79.8 L106 68 L82 68 L96 51 L88 51 L99 36 L94 36 L109 8 L124 36 L119 36 L130 51 L122 51 L136 68 L112 68 L112 80',
      role: 'accent',
    },
    {
      d: 'M-4 128 C0.2 126.2 4.4 124.1 8.5 121.8 M20.3 114.8 C39.3 103 58.7 89 84 82 C110 74 140 84 164 104',
    },
    {
      d: 'M130 94 l-5 8 M138 100 l-5 8 M146 106 l-5 8 M154 112 l-5 8',
      role: 'ambient',
    },
    {
      d: 'M64 123.3 L64 112 L73 104 L82 112 L82 133.4 M86 130.2 L86 106 L95 98 L104 106 L104 125.8',
    },
    {
      d: 'M110 124.2 L110 114 L119 106 L128 114 L128 126.2 M8 150 V118 M22 118 V150 M5 118 L15 97 L25 118 Z',
    },
    { d: 'M52 150 V128 L61 120 L70 128 V150 M58 164 H126 L116 180 H68 Z' },
    {
      d: 'M100.5 128 L108 122 L118 130 L118 150 M120 150 V132 L130 124 L140 132 V150',
    },
    {
      d: 'M15 127 v7 M35 135 v7 M89 128 C76 134 72 148 74 158 H89',
      role: 'soft',
    },
    { d: 'M28 150 V126 M42 126 V150 M25 126 L35 105 L45 126 Z' },
    {
      d: 'M61 150 L61 140 M130 150 L130 142 M73 118 L73 124 M95 112 L95 118 M119 120 L119 126',
      role: 'soft',
    },
    {
      d: 'M-4 150 L74.2 150 M88.5 150 L94.5 150 M111.4 150 L164 150 M-4 160 L164 160',
    },
    {
      d: 'M-4 174 Q6 168 16 174 Q26 180 36 174 Q46 168 56 174 Q61.4 177.2 66.7 177 M120.5 171.9 Q128.2 169.3 136 174 Q146 180 156 174 L164 171',
      role: 'ambient',
    },
    {
      d: 'M-4 188 Q6 182 16 188 Q26 194 36 188 Q46 182 56 188 Q66 194 76 188 Q86 182 96 188 Q106 194 116 188 Q126 182 136 188 Q146 194 156 188 L164 185',
      role: 'ambient',
    },
    { d: 'M92 164 V120 M95 125 C110 131 114 146 111 158 H95' },
  ],

  // Tonpa's open juice can, its pull ring in the record's tint: the drink
  // he offers the rookies in episode 3 and chapter 5. No label or lettering.
  'tonpa': [
    // Tonpa’s swept-back hair and broad V-neck behind the can.
    {
      d: 'M33 70 L29 40 Q30 12 68 15 Q108 11 109 43 L105 68 L96 55 L94 39 Q68 31 44 39 L42 58 Z',
    },
    {
      d: 'M32 58 Q20 50 25 68 L32 75 Q39 96 67 95 Q98 97 105 74 Q117 61 107 56 M31 72 Q25 100 70 106 Q90 105 101 92',
    },
    {
      d: 'M33 82 Q14 88 5 110 L9 152 L27 147 M31 87 L66 129 L94 95 M17 116 Q32 130 30 166 H96',
    },
    {
      d: 'M39 36 L36 26 M51 33 L47 20 M63 32 L61 18 M76 32 L78 18 M87 34 L94 22 M96 36 L102 30 M49 96 Q68 116 84 100 M41 140 L54 157',
      role: 'soft',
    },
    ...moved(
      [
        { d: ellipse(80, 68, 28, 9) },
        { d: 'M52 68 V152 C52 165 108 165 108 152 V68' },
        { d: 'M52 148 C52 160 108 160 108 148', role: 'soft' },
        { d: ellipse(80, 68, 23, 6), role: 'soft' },
        {
          d: `${ellipse(73, 67, 8, 3)} M79 67 L88 62 L93 65 L84 70 Z`,
          role: 'accent',
        },
        { d: 'M63 81 V137 M67 83 V132', role: 'soft' },
        {
          d: 'M98 85 l5 -3 M98 99 l5 -3 M98 113 l5 -3 M98 127 l5 -3 M98 141 l5 -3',
          role: 'ambient',
        },
        { d: 'M59 152 C66 157 92 157 100 152', role: 'soft' },
      ],
      'translate(73 66) scale(0.7)',
    ),
    shadow(78, 186, 66),
  ],

  // One of the wrestler's knee pads in three-quarter view, the padded cap
  // in the record's tint bulging from the front of its sleeve, the far side
  // hatched, and one of his tall laced boots small beside it: Tonpa points
  // him out in episode 3 and chapter 5. No face.
  'todo': [
    ...moved(TODO_BOOT, 'translate(2 70) scale(0.55)'),
    { d: ellipse(98, 50, 30, 8) },
    {
      d: 'M68 50 C66 64 60 76 56 92 C52 110 54 130 64 146 C66 152 70 156 74 158 C90 164 116 162 124 154 C128 120 130 84 128 50',
    },
    {
      d: 'M70 62 C82 69 116 69 127 61 M70 150 C84 156 112 156 124 148',
      role: 'soft',
    },
    {
      d: 'M58 104 C58 82 72 72 88 74 C106 76 112 96 108 116 C104 134 88 142 74 138 C62 134 58 120 58 104 Z',
      role: 'accent',
    },
    {
      d: 'M66 98 C68 88 76 82 86 82 M64 118 C70 128 84 132 98 126',
      role: 'soft',
    },
    {
      d: 'M116 74 l8 -4 M116 92 l9 -4 M116 110 l9 -4 M116 128 l9 -4',
      role: 'ambient',
    },
    shadow(84, 172, 66),
  ],

  // Geretta's hat, standing: Tonpa points out the huntsman in episode 3 and
  // chapter 5. No blowgun: only chapter 5’s introduction mentions it before
  // he uses it at Trick Tower, so the death redrawing owns it.
  'geretta': [...GERETTA_HAT, shadow(80, 168, 56)],

  // Cherry's pair of martial-arts shoes, one in front in three-quarter view
  // and the other behind it: Tonpa points out the martial artist in chapter
  // 5. No cards from chapter 10.
  'cherry': [...CHERRY_PAIR, shadow(80, 184, 58)],

  // Hisoka's four playing cards fanned, the suits in the record's tint and
  // the spade card in front: the applicant who wounds a man for bumping
  // into him without apologizing, in episode 3 and chapter 5. His cards are
  // what the Hunter Exam knows him by: he throws them in the Milsy Wetlands
  // (episode 5, chapter 8) and builds a house of them on the airship
  // (episode 7, chapter 13). Throwing cards is no Nen ability the story has
  // shown yet. His star and teardrop sit above the unlettered cards.
  'hisoka': [...HISOKA_PAINT, ...HISOKA_FAN, shadow(80, 182, 40)],

  // Killua's skateboard, deck in the record's tint and the trucks beneath
  // it: he rides it through the exam tunnel in episode 4 and chapter 6.
  // No arrow or lettering is drawn on the deck.
  'killua': [...KILLUA_HAIR, ...KILLUA_DECK, shadow(80, 183, 57)],

  // Satotz's red tie, knotted at the collar of his dark coat, turned three
  // quarters so the near shoulder is the wider and the far side of the coat
  // shows, hatched: what he wears through the whole exam from episode 3 and
  // chapter 6. His moustache curls up on either side.
  'satotz': [
    // Satotz’s centre part, curling side locks and fine moustache.
    {
      d: 'M80 31 C69 7 39 5 36 33 Q34 60 14 46 Q22 74 53 55 L57 31 Q66 24 80 37 Q95 23 105 31 L109 56 Q133 71 147 47 Q126 59 125 35 C123 10 95 5 80 31 Z',
    },
    {
      d: 'M53 55 Q60 72 80 91 Q101 75 109 55 M80 65 C68 52 65 83 48 73 C39 66 54 59 53 69 M80 65 C94 53 95 82 113 73 C123 65 107 61 108 69',
    },
    {
      d: 'M77 26 Q56 6 46 37 Q43 54 26 54 M84 26 Q106 6 115 37 Q119 54 136 54 M57 26 Q66 17 76 31 M85 31 Q96 18 105 25',
      role: 'soft',
    },
    ...moved(
      [
        { d: ellipse(88, 46, 14, 5) },
        { d: 'M74 47 L80 68 L88 60 L96 68 L102 47', role: 'soft' },
        {
          d: 'M74 48 C54 52 36 60 30 74 L26 152 H128 L132 76 C128 62 116 54 102 48',
        },
        { d: 'M75 52 L60 88 L72 92 L88 134 L102 92 L110 88 L101 52' },
        {
          d: 'M80 63 L95 63 L92 77 L83 77 Z M83 77 L77 114 L87 126 L97 112 L92 77',
          role: 'accent',
        },
        { d: 'M118 68 L120 152 M40 70 L42 152', role: 'soft' },
        {
          d: 'M122 84 l7 -5 M122 100 l7 -5 M122 116 l7 -5 M122 132 l7 -5 M104 100 l5 -6 M107 112 l5 -6',
          role: 'ambient',
        },
        {
          d: dots([
            [88, 140],
            [88, 147],
          ]),
          role: 'soft',
        },
      ],
      'translate(12 57) scale(0.78)',
    ),
    shadow(80, 188, 54),
  ],

  // Hanzo’s exam clothes, episode 3 / chapter 6, before the hidden blade.
  'hanzo': [...HANZO_BANDANA, shadow(82, 178, 56)],

  // Nicholas's notebook computer, open on its hinge, the empty screen in
  // the record's tint: he looks up Tonpa in episode 3 and chapter 6.
  // No names, numbers or keys with lettering reach the drawing.
  'nicholas': [
    { d: 'M38 43 L121 54 L112 119 L28 109 Z' },
    {
      d: 'M121 54 L127 51 L118 116 L112 119 M38 43 L44 40 L127 51',
      role: 'soft',
    },
    { d: 'M45 53 L112 62 L105 108 L38 100 Z', role: 'accent' },
    { d: 'M28 109 L112 119 L139 154 L51 143 Z' },
    { d: 'M51 143 V149 L139 160 V154 M28 109 V115 L51 149' },
    { d: 'M42 117 L107 125 L119 141 L53 133 Z', role: 'soft' },
    { d: 'M49 121 L109 129 M53 127 L113 135', role: 'soft' },
    { d: 'M60 119 L72 134 M76 121 L88 136 M92 123 L104 138', role: 'soft' },
    { d: 'M74 140 L97 143 L101 149 L78 146 Z', role: 'soft' },
    { d: 'M117 152 l8 1 M129 154 l5 0.7', role: 'ambient' },
    shadow(83, 177, 56),
  ],

  // Three of Menchi's kitchen knives spinning in the air, open arcs of their
  // turn around them, the front knife's edge in the record's tint: she
  // shows the applicants her skill with her knives, juggling and spinning
  // them, in episode 6 and chapter 12. No face, no sushi (the 2011 anime
  // drops the sushi test).
  'menchi': [
    // Five wrapped tufts and a broad headband.
    {
      d: 'M43 69 Q36 30 76 26 Q122 25 116 73 L108 62 L105 91 L99 50 L89 42 L91 65 L80 45 H66 L57 48 L53 90 L48 62 Z M56 68 Q80 107 102 68',
    },
    {
      d: 'M68 29 L62 8 L78 5 L81 26 M45 49 L16 32 L25 21 L53 41 M105 36 L134 14 L142 26 L113 48 M44 67 L13 79 L19 90 L46 76 M117 64 L148 68 L146 80 L113 74',
    },
    { d: 'M67 39 H82 M66 45 L68 30 M87 31 L90 45' },
    {
      d: 'M65 16 L78 9 M68 24 L80 16 M27 38 L34 28 M35 43 L42 33 M116 29 L124 39 M125 22 L134 32 M23 75 L29 86 M34 71 L40 82 M126 66 L123 75 M137 67 L133 77 M53 47 L59 36 M96 35 L111 54',
      role: 'soft',
    },
    ...moved(
      [
        ...moved(
          MENCHI_KNIFE.map((stroke, index) =>
            index === 2 ? { ...stroke, role: 'accent' as const } : stroke,
          ),
          'translate(76 52) rotate(-24)',
        ),
        ...moved(MENCHI_KNIFE, 'translate(50 118) rotate(-150) scale(0.85)'),
        ...moved(MENCHI_KNIFE, 'translate(118 116) rotate(70) scale(0.85)'),
        {
          d: 'M30 46 A54 54 0 0 1 128 30 M140 70 A54 54 0 0 1 132 150 M28 142 A54 54 0 0 1 20 84',
          role: 'ambient',
        },
      ],
      'translate(31 75) scale(0.61)',
    ),
    shadow(80, 182, 46),
  ],

  // A whole roast pig lying on its platter, the crackled back in the
  // record's tint: the dish Buhara asks the applicants to cook in episode 6
  // and chapter 10. The head is a plain silhouette, with no face drawn.
  'buhara': [
    { d: ellipse(80, 142, 64, 14) },
    { d: 'M16 142 V145 C20 158 140 158 144 145 V142', role: 'soft' },
    { d: 'M30 96 C40 82 62 76 86 76 C110 76 128 84 134 100', role: 'accent' },
    {
      d: 'M30 96 C26 100 22 104 20 110 V122 C24 126 30 128 36 128 C38 134 44 138 52 140 H112 C126 138 136 128 136 114 C136 108 136 104 134 100',
    },
    { d: 'M20 110 C22 114 22 118 20 122', role: 'soft' },
    { d: 'M38 90 L34 74 L50 84', role: 'soft' },
    { d: 'M66 79 L69 87 M88 77 L88 85 M110 80 L107 88', role: 'soft' },
    { d: 'M136 104 c7 -4 11 2 7 6 c-4 3 -8 -1 -4 -4', role: 'soft' },
    {
      d: 'M44 104 C46 116 54 126 66 130 M102 132 C110 128 114 120 114 112',
      role: 'soft',
    },
    {
      d: 'M58 138 l5 -6 M76 139 l5 -6 M94 139 l5 -6 M120 134 l5 -5',
      role: 'ambient',
    },
    shadow(80, 162, 60),
  ],

  // Netero's topknot, beard and single-tooth geta (6 / ch. 12).
  'netero': [...NETERO_PORTRAIT, shadow(80, 190, 45)],

  // The small restaurant whose back room is the lift to the exam, in 3/4, its
  // awning in tint, with the high-rise beside it, far face hatched: episode 3
  // / chapter 5. The sign carries no lettering.
  'zaban-city': [
    { d: 'M88 84.5 L88 14 L134 14 L134 150' },
    { d: 'M88 14 L104 5 H150 V141 L134 150 M134 14 L150 5', role: 'soft' },
    {
      d: 'M97 26 H125 M97 38 H125 M97 50 H125 M97 62 H125 M97 74 H125 M115 86 H125 M115 98 H125 M115 110 H125 M115 122 H125',
      role: 'soft',
    },
    {
      d: 'M138 26 l8 -5 M138 41 l8 -5 M138 56 l8 -5 M138 71 l8 -5 M138 86 l8 -5 M138 101 l8 -5 M138 116 l8 -5 M138 131 l8 -5',
      role: 'ambient',
    },
    {
      d: 'M12 150 L12 119.5 M12 104.5 L12 92 L96 92 L96 104.5 M96 113.2 L96 150',
    },
    {
      d: 'M12 92 L26 84 L30.5 84 M77.5 84 L110 84 L110 142 L96 150 M96 92 L110 84',
      role: 'soft',
    },
    { d: 'M99 128 l7 -4 M99 139 l7 -4', role: 'ambient' },
    { d: 'M30 92 V76 H78 V92' },
    { d: 'M37 84 H71', role: 'soft' },
    {
      d: 'M12 104 H96 L102 119 H6 Z M27 104 L24 119 M42 104 L41 119 M57 104 L58 119 M71 104 L74 119 M84 104 L88 119',
      role: 'accent',
    },
    { d: 'M20 150 V126 H42 V150 M52 128 H86 V142 H52 Z' },
    { d: 'M31 126 V150 M69 128 V142', role: 'soft' },
    { d: 'M-2 150 H162', role: 'ambient' },
    shadow(78, 159, 64),
  ],

  // The wetlands under fog: one old tree on its roots at the water's edge,
  // reeds, the crowns behind it fading into the mist and the far hills. The
  // nearest bank of fog is the tint: episode 4 / chapter 7.
  'milsy-wetlands': [
    {
      d: 'M-4 44 Q10.3 37.9 24.6 37 M39.4 37.4 Q40.2 37.5 40.9 37.6 M60.7 36.5 Q86.3 27.4 112 36 Q138 28 164 40',
      role: 'ambient',
    },
    { d: 'M108 20 q5 -5 8 0 q4 -5 8 0 M130 12 q4 -4 7 0 q4 -4 7 0' },
    {
      d: 'M86.9 60.6 C88.7 59.3 91.4 58.9 92.4 60.8 C93.9 56.6 102.7 59.8 101.2 64 C105 61.7 109.8 69.7 106 72 M108 68 C104.1 66.3 107.7 58.2 111.6 59.9 C109.4 56 117.5 51.5 119.7 55.4 C121.4 50.7 131.3 54.3 129.6 59 C133.9 56.4 139.3 65.4 135 68 M136 72 C132.6 70.5 135.8 63.3 139.2 64.8 C137.3 61.4 144.5 57.4 146.4 60.8 C147.9 56.6 156.7 59.8 155.2 64 C159 61.7 163.8 69.7 160 72',
      role: 'soft',
    },
    { d: 'M80 80 H122 M130 80 H162', role: 'ambient' },
    {
      d: 'M82 110 C77.3 107.9 81.7 98 86.4 100.1 C83.8 95.4 93.7 89.9 96.3 94.6 C98.4 88.8 110.5 93.2 108.4 99 C113.7 95.8 120.3 106.8 115 110 M118 106 C112.4 103.5 117.6 91.8 123.2 94.3 C120.1 88.7 131.8 82.2 134.9 87.8 C137.4 81 151.7 86.2 149.2 93 C155.4 89.3 163.2 102.3 157 106',
    },
    {
      d: 'M22 158 C34 150 38 128 36 100 L33.3 89.3 M58.7 89 L56 100 C56 126 60 148 76 158 M40 158 C44 152 45 146 45 138 M58 158 C54 152 52 148 51 142',
    },
    { d: 'M54 106 l-6 4 M54 118 l-6 5 M56 130 l-6 5', role: 'ambient' },
    {
      d: 'M86 62 C91.2 64.5 84.9 77.5 79.7 75 C83.2 81.8 66.1 90.6 62.6 83.8 C63.4 92.7 41.1 94.7 40.3 85.8 C38 94 17.5 88.3 19.8 80.1 C15.3 85 3.1 73.7 7.6 68.8 C2.2 68.8 2.2 55.2 7.6 55.2 C3.1 50.3 15.3 39 19.8 43.9 C17.5 35.7 38 30 40.3 38.2 C41.1 29.3 63.4 31.3 62.6 40.2 C66.1 33.4 83.2 42.2 79.7 49 C84.9 46.5 91.2 59.5 86 62',
    },
    { d: 'M46 84 V70 M46 78 L34 66 M46 76 L58 62', role: 'soft' },
    { d: 'M20 58 Q26 48 36 48 M62 46 Q70 48 74 56', role: 'soft' },
    {
      d: 'M66 122 H130 C142 122 142 108 131 108 C124 108 122 116 128 117 M78 132 H156 M94 142 H142',
      role: 'accent',
    },
    {
      d: 'M116 170 C117 162 114 158 109 154 M121 170 V152 M126 170 C126 162 130 158 134 156',
    },
    {
      d: 'M2 164 H30 M42 164 H84 M96 172 H142 M14 174 H66 M34 184 H108',
      role: 'ambient',
    },
  ],

  // The park gate at the end of the forest path, between two pointed towers,
  // its doors in tint, framed by the trunks of the nearest trees: the second
  // phase waits behind it, episode 6 / chapter 10.
  'visca-forest-preserve': [
    {
      d: 'M28 74 C22.4 71.6 28.4 57.6 34 60 C31.6 55.2 43.6 49.2 46 54 C46.3 52.8 47.3 52 48.5 51.6 M55.7 52.3 C58.5 53.5 60.7 55.6 60 58 C56.8 53.2 68.8 45.2 72 50 C72 43.6 88 43.6 88 50 C91.2 45.2 103.2 53.2 100 58 C99.3 55.6 101.5 53.5 104.3 52.3 M111.5 51.6 C112.7 52 113.7 52.8 114 54 C117.2 49.2 129.2 57.2 126 62 C128.9 60.6 132.1 64.2 133.3 67.9 M133.4 72.5 C133.1 73.2 132.7 73.7 132 74',
      role: 'ambient',
    },
    {
      d: 'M24.9 82 L43.5 82 M60.5 82 L63.5 82 M96.5 82 L99.5 82 M116.5 82 L133.5 82 M27.4 122 L132 122',
    },
    {
      d: 'M28 82 L28 122 M36 82 L36 122 M124 82 L124 122 M132 82 L132 121.9',
      role: 'soft',
    },
    {
      d: 'M61 122 V84 C68 74 92 74 99 84 V122 M80 77 V122 M70 78.5 V122 M90 78.5 V122',
      role: 'accent',
    },
    { d: 'M43 122 V66 M61 66 V122 M40 66 L52 40 L64 66 Z' },
    {
      d: 'M52 78 v8 M108 78 v8 M16 60 V84 M19 96 C19 118 20 130 24 144',
      role: 'soft',
    },
    { d: 'M99 122 V66 M117 66 V122 M96 66 L108 40 L120 66 Z' },
    {
      d: 'M66 122 C64 134 82 136 72 146 C62 156 44 160 40 172 M94 122 C98 136 114 138 104 150 C96 160 90 164 92 176',
    },
    {
      d: 'M4 164 C11.7 140.8 12.9 93.4 9.4 45.1 M24.9 47.8 C24.2 94.9 26.6 139.2 38 162',
    },
    {
      d: 'M122 164 C133.4 139.2 134.9 96.3 133.3 49.1 M148.9 47.4 C148 93.7 148.4 140.9 158 164',
    },
    {
      d: 'M147 62 l-7 5 M147 78 l-7 5 M147 94 l-7 5 M147 110 l-8 5 M149 126 l-8 5',
      role: 'ambient',
    },
    {
      d: 'M44 30 C48.3 32 43.2 42.9 38.9 40.9 C41.2 46.1 28.1 51.9 25.8 46.7 C25 52.6 10.2 50.6 11 44.7 C7.4 48.6 -2.3 39.7 1.3 35.8 C-3.3 35.8 -3.3 24.2 1.3 24.2 C-2.3 20.3 7.4 11.4 11 15.3 C10.2 9.4 25 7.4 25.8 13.3 C28.1 8.1 41.2 13.9 38.9 19.1 C43.2 17.1 48.3 28 44 30',
    },
    {
      d: 'M159 35.3 C162.9 38.9 153.8 48.7 149.9 45.1 C151 51 136.3 53.8 135.2 47.9 C132.9 53.2 119.6 47.5 121.9 42.2 C117.4 44.6 111.5 33.3 116 30.9 C111.3 29.1 115.8 17.3 120.5 19.1 C117.8 14.1 130.4 7.4 133.1 12.4 C133.7 6.4 148.7 8 148.1 14 C151.7 9.9 161.9 18.9 158.3 23 C163.2 22.7 163.9 35 159 35.3',
    },
    {
      d: 'M44 150 l3 -7 l3 7 M118 156 l3 -7 l3 7 M56 178 l3 -7 l3 7',
      role: 'ambient',
    },
  ],

  // The mountain cut in two down the middle, both halves broken into faces of
  // rock, with trees at its foot. Webs cross the gap and the spider eagles'
  // eggs hang from them in tint: episode 6 / chapter 12.
  'split-mountain': [
    {
      d: 'M66 78 Q79.8 87.9 93.6 78.3 M71.4 94.2 Q84.2 101.9 98 94 M66 112 Q79.8 121.9 92.6 112.3 M80 56 L80 138',
      role: 'ambient',
    },
    {
      d: 'M71.5 88 C71.5 84.6 73.5 81.9 76 81.9 C78.5 81.9 80.5 84.6 80.5 88 C80.5 91.4 78.5 94.1 76 94.1 C73.5 94.1 71.5 91.4 71.5 88 Z M81.5 104 C81.5 100.6 83.5 97.9 86 97.9 C88.5 97.9 90.5 100.6 90.5 104 C90.5 107.4 88.5 110.1 86 110.1 C83.5 110.1 81.5 107.4 81.5 104 Z M72.5 122 C72.5 118.6 74.5 115.9 77 115.9 C79.5 115.9 81.5 118.6 81.5 122 C81.5 125.4 79.5 128.1 77 128.1 C74.5 128.1 72.5 125.4 72.5 122 Z',
      role: 'accent',
    },
    {
      d: 'M4.9 140.7 C7.9 116.3 15.6 94 28 78 C38 62 52 52 68 48 L72 62 L66 78 L72 94 L64 112 L70 128 L64 152 C59.7 152.4 55.6 152.6 51.5 152.9',
    },
    {
      d: 'M94 46 C110 48 126 60 136 78 C146.9 94.4 152.9 117.3 155.3 142.4 M106.9 152.9 C102 152.7 97.1 152.4 92 152 L98 128 L92 112 L99 94 L93 78 L98 62 L94 46',
    },
    {
      d: 'M26 82 L40 78 L52 84 L68 78 M14 106 L30 100 L46 108 L64 104 M8 128 L24 124 L42 132 L66 126 M40 78 L38 102 M52 84 L50 62 M30 100 L26 124 M46 108 L44 130',
      role: 'soft',
    },
    {
      d: 'M96 78 L112 72 L124 80 L136 78 M96 104 L116 98 L132 106 L146 102 M96 130 L114 124 L134 130 L153 126 M112 72 L110 52 M124 80 L120 100 M116 98 L114 124 M132 106 L134 130',
      role: 'soft',
    },
    {
      d: 'M140 92 l-7 6 M143 104 l-7 6 M146 116 l-7 6 M149 128 l-7 6',
      role: 'ambient',
    },
    {
      d: 'M-4 156 C-8.5 153.3 -2.5 143.3 2 146 C-0.3 140.6 11.7 135.6 14 141 C16.7 135.6 28.7 141.6 26 147 C24.2 141.6 36.2 137.6 38 143 C43.9 137.6 55.9 150.6 50 156',
    },
    {
      d: 'M108 156 C103.5 152.4 111.5 142.4 116 146 C114.2 139.7 128.2 135.7 130 142 C132.3 136.6 144.3 141.6 142 147 C140.2 142.5 150.2 138.5 152 143 C157.9 137.6 169.9 150.6 164 156',
    },
    { d: 'M-2 158 H162', role: 'ambient' },
    shadow(80, 168, 66),
  ],
} satisfies Drawings

/**
 * The id of a Hunter x Hunter drawing, derived from the drawings themselves,
 * so a record cannot point at a drawing that does not exist.
 */
export type ArtId = keyof typeof DRAWINGS

/**
 * Hisoka's right hand from the back, with the long pointed nails: the
 * wrist, the palm, the four fingers and their nails in the muted ink (the
 * rubber he rebuilds them with), the thumb and its nail, the knuckles. The
 * stage of his return mirrors it into his left hand, holding the fan.
 */
const HISOKA_REBUILT_HAND: Stroke[] = [
  { d: 'M62 198 C62 178 58 162 54 146 M96 198 C96 180 100 164 106 146' },
  { d: 'M54 146 C50 132 48 118 50 104 M106 146 C110 130 110 116 106 104' },
  {
    d: 'M50 104 L45 62 Q45 56 50.5 56 Q56 56 56.5 62 L62 100 M63 99 L62 50 Q62 44 68 44 Q74 44 74 50 L76 98 M77 98 L82 54 Q83 48 88.5 48.5 Q94 49 93.5 55 L90 99 M91 101 L100 68 Q102 62 107 63.5 Q111.5 65 110 71 L104 106',
    role: 'ambient',
  },
  {
    d: 'M45.6 58 L46 38 L55.6 58 M62.4 46 L68 26 L73.6 46 M83 50 L92 32 L93.4 51 M101.6 64.4 L114 50 L110.4 67',
    role: 'ambient',
  },
  {
    d: 'M54 146 C42 140 32 128 26 114 Q24 108 29.5 106.5 Q34 106 36.5 111 C40 120 46 124 51 125',
  },
  { d: 'M24.8 110 L18 96 L33.4 107.2', role: 'soft' },
  { d: 'M52 106 Q78 94 104 106', role: 'soft' },
]

/**
 * Hisoka's fan as his rebuilt left hand holds it: the same cards, suits and
 * frame, with what the hand in front covers left out. No shade between the
 * cards.
 */
const HISOKA_FAN_HELD: Stroke[] = [
  {
    d: 'M46.7 83.3 L50 80.9 L52.4 80 L54.9 80.4 L56 81.3 M68.8 161.2 L64.6 164.2 M55.8 167.7 L55.7 167.6 L53.7 166 L14.9 112.6 L14 110.2 L14.4 107.6 L16 105.6 L39 88.9',
  },
  {
    d: 'M80 76.2 L83.9 75.4 L86.5 75.5 L88.7 76.9 L89.3 78.2 M56.3 158.3 L56 158.3 L53.9 156.9 L52.7 154.6 L39 90 L39.1 87.5 L40.5 85.3 L42.8 84.1 L70.7 78.2',
  },
  {
    d: 'M113.3 83.3 L117.2 84.1 L119.5 85.3 L120.9 87.5 L121 88.9 M64.4 150.6 L61.3 149.9 M57.2 140.2 L70.2 79.2 L71.3 76.9 L73.5 75.5 L76.1 75.4 L104 81.3',
  },
  {
    d: 'M67.6 130.8 L103 82 L105.1 80.4 L107.6 80 L110 80.9 L144 105.6 L145.6 107.6 L146 110.2 L145.1 112.6 L106.3 166 L104.3 167.6 L102.1 168 M97.4 165.7 L88.3 159.1 M73.7 148.4 L70.9 146.5',
  },
  {
    d: 'M78.3 122.9 L105.4 85.6 L106.4 84.8 L107.7 84.6 L108.9 85.1 L140.4 108 L141.3 109 L141.5 110.3 L141 111.5 L105 161 M100.9 163.2 L100.5 163 L88.9 154.5 M82.7 150.1 L80.7 148.6 M73.9 143.6 L70.3 141.1 M69.1 135.6 L76.1 125.9',
    role: 'soft',
  },
  {
    d: 'M147.6 112.8 L146.7 115.2 L107.9 168.6 L105.9 170.2 L103.4 170.6 L101.3 169.8 M97.1 166.9 L88.2 160.4 M73.6 149.8 L71.1 148',
    role: 'soft',
  },
  HISOKA_SUITS,
]

/** Gon's rod with Rock beside it: his drawing from Jajanken on. */
const GON_ROCK: Stroke[] = [...GON_ROD, ...moved(GON_FIST, 'translate(0 9)')]
const GON_WITH_ROCK = [...GON_HAIR, ...GON_ROCK]

/**
 * A small spark crackling off the left edge of Killua's deck, open lines
 * in the muted ink: his aura turned to electricity.
 */
const KILLUA_SPARK: Stroke[] = [
  { d: 'M65 124 L46 110 L51 122 L23 108 L32 121', role: 'ambient' },
  { d: 'M72 115 l-5 -9 M19 121 l-9 -4', role: 'ambient' },
]

/** One of Hisoka's cards alone, centred on the origin, corners rounded. */
const HISOKA_CARD =
  'M-14 -22 Q-16 -22 -16 -20 V20 Q-16 22 -14 22 H14 Q16 22 16 20 V-20 Q16 -22 14 -22 Z'

/**
 * The early-exam drawings that change with the story: the applicants Tonpa
 * points out who die later in the exam, Kurapika's wooden swords, which his
 * chain replaces, every later stage of Hisoka's cards, Kakin's included, and the powers of
 * Gon and Killua.
 */
const hunterExamRedrawn: Redrawings = {
  'kurapika': [
    // The Dowsing Chain hanging from its ring, the weight at its end in
    // tint: Kurapika shows the chains on his right hand and stops the
    // bullets with the one on his ring finger, then swings its ball to find
    // the second plant, episode 40 / chapter 68. It replaces the wooden
    // swords for good. Only this chain: the others come later. No hand and
    // no aura.
    {
      episode: 40,
      chapter: 68,
      value: [
        ...KURAPIKA_HAIR,
        ...moved(DOWSING_CHAIN, 'translate(19 60) scale(0.78)'),
        shadow(92, 192, 22),
      ],
    },
  ],
  'geretta': [
    // The same hat tipped over on its side, and his blowgun dropped on the
    // ground with a dart beside it: Hisoka kills him off the page, just
    // after his ambush on Gon, in episode 16 / chapter 28.
    {
      episode: 16,
      chapter: 28,
      value: [
        ...moved(
          GERETTA_HAT,
          'translate(82 120) rotate(-72) scale(0.72) translate(-80 -100)',
        ),
        { d: 'M10 166 L146 152 M11 171 L147 157' },
        { d: 'M10 166 Q7 169 11 171 M146 152 Q150 154 147 157', role: 'soft' },
        { d: 'M112 176 L136 174 M136 174 l6 -4 M136 174 l6 3', role: 'soft' },
        { d: 'M4 160 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'cherry': [
    // The same pair of shoes upside down, hung from the branch of a tree in
    // the wetlands: his body is found hanging upside down there, Hisoka's
    // cards in it (not drawn), in chapter 10. Episode 5 shows him fall,
    // unnamed.
    {
      episode: 5,
      chapter: 10,
      source: 'chapter',
      value: [
        {
          d: 'M14 176 C18 130 18 70 18 28 M32 176 C30 130 30 98 34 80 C70 74 110 74 140 70 M34 28 C32 42 32 56 32 66 C70 62 110 62 140 58',
        },
        { d: 'M140 58 Q146 64 140 70', role: 'soft' },
        { d: 'M20 96 l8 -4 M20 112 l8 -4 M21 128 l8 -4', role: 'ambient' },
        ...moved(CHERRY_PAIR, 'translate(33.5 181) scale(0.62 -0.62)'),
        { d: 'M4 176 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'gon-freecss': [
    // The same rod and reel, and beside them his clenched fist with open
    // rays of aura: Jajanken's Rock, his Hatsu, shatters a boulder in the
    // badlands, episode 65 / chapter 145. Paper and Scissors are later
    // techniques of the same Hatsu and keep the drawing.
    { episode: 65, chapter: 145, value: GON_WITH_ROCK },
    // The same, overrun by long open lines streaming from behind the rod,
    // his hair and aura: grief over Kite turns him into an adult with long
    // hair flowing endlessly, his figure first transforming in chapter 305,
    // episode 131.
    {
      episode: 131,
      chapter: 305,
      value: [
        ...GON_ROCK,
        {
          d: 'M92 112 C72 98 56 86 30 80 C18 78 8 70 2 60 M96 104 C80 80 70 62 44 52 C28 46 16 32 10 12',
          role: 'ambient',
        },
        {
          d: 'M100 96 C90 70 82 50 62 34 C48 24 42 12 40 2 M104 88 C100 66 96 44 84 26 C76 16 74 8 74 0',
          role: 'ambient',
        },
      ],
    },
    // The exit: the rod with Rock again once he is back in his own body.
    // Chapter 309 still shows him long-haired in Killua's arms, and he is
    // next seen in hospital, chapter 316 / episode 136, a twelve-year-old
    // on life support.
    { episode: 136, chapter: 316, value: GON_WITH_ROCK },
  ],
  'killua': [
    // The same skateboard with a small spark crackling off one edge of the
    // deck: he shocks himself with a taser and turns his aura into
    // electricity, a spark between his fingers, episode 59 / chapter 122.
    // No bolts.
    { episode: 59, chapter: 122, value: [...DRAWINGS.killua, ...KILLUA_SPARK] },
    // The same board and spark, with long speed lines trailing it and a
    // bolt running its length: Godspeed electrifies his whole body and
    // moves him faster than his limits allow, chapter 281. Episode 119 is
    // the first the wiki shows it in.
    {
      episode: 119,
      chapter: 281,
      value: [
        ...DRAWINGS.killua,
        ...KILLUA_SPARK,
        { d: 'M4 147 H23 M2 155 H26 M7 163 H20', role: 'ambient' },
        {
          d: 'M78 120 L99 103 L96 114 L121 104 L115 114 L149 101',
          role: 'ambient',
        },
      ],
    },
  ],
  'hisoka': [
    // The same fan lifted a little, and under it bands of his aura
    // stretched like pulled gum from the cards to the ground: Bungee Gum is
    // named, with Texture Surprise, after the Kastro match, episode 32 /
    // chapter 55, which tells how he held his cards to the floor with it.
    // The bands are open lines in the muted ink, no glow. Above the fan, the
    // fake spider tattoo he peels off his back in the same chapter, made with
    // Texture Surprise: a square of cloth curling at one corner, the Troupe's
    // spider on it without its number, all in the muted ink.
    {
      episode: 32,
      chapter: 55,
      value: [
        ...moved(HISOKA_PAINT, 'translate(0 1) scale(0.82)'),
        ...moved(HISOKA_FAN, 'translate(0 -14)'),
        GUM_BANDS,
        { d: 'M14 184 H146', role: 'ambient', dashed: true },
        {
          d: 'M116 20 L148 14 L152 44 Q144 42 140 50 L122 52 Z M152 44 Q150 52 140 50',
          role: 'ambient',
        },
        ...moved(
          TROUPE_SPIDER.map((stroke) => ({
            ...stroke,
            role: 'ambient' as const,
          })),
          'translate(134 33) scale(0.42)',
        ),
      ],
    },
    // The same four cards fallen apart: the fan upside down on the floor
    // and two cards still tumbling above it. Chrollo's puppets explode
    // around him and he is caught in the blast, prepared for his death,
    // chapter 356. No body.
    {
      episode: 148,
      source: 'chapter',
      chapter: 356,
      value: [
        ...moved(
          HISOKA_FAN,
          'translate(84 150) rotate(166) scale(0.62) translate(-80 -120)',
        ),
        ...moved(
          [{ d: HISOKA_CARD }, { d: 'M-11 -17 H11 V17 H-11 Z', role: 'soft' }],
          'translate(38 46) rotate(-28)',
        ),
        ...moved(
          [{ d: HISOKA_CARD }],
          'translate(122 64) rotate(38) scale(0.9)',
        ),
        { d: 'M4 174 H156', role: 'ambient', dashed: true },
      ],
    },
    // The same fan in his left hand, seen from the back: back from the
    // dead, he makes rubber prostheses with Texture Surprise for his left
    // hand and right leg, chapter 357. The rebuilt fingers and their nails
    // are drawn in the muted ink, an imitation over the hand; how much of
    // the hand the prosthesis replaces is a frame check. The leg is not
    // drawn. It follows his presumed death at chapter 356.
    {
      episode: 148,
      source: 'chapter',
      chapter: 357,
      value: [
        ...HISOKA_PAINT,
        ...HISOKA_FAN_HELD,
        ...moved(HISOKA_REBUILT_HAND, 'matrix(-0.56 0 0 0.56 115.7 106)'),
      ],
    },
  ],
}

/** Returning records whose drawing changes in the Election (#913). */
const electionReturningRedrawn: Redrawings = {
  'leorio-paradinight': [
    // The same briefcase, with open rings and cracks on the floor before
    // it: the effect of his punch, which goes through the floor and comes
    // up under Ging, the first ability he shows, episode 140 / chapter 325.
    {
      episode: 140,
      chapter: 325,
      value: [
        ...moved(LEORIO, 'translate(5 0) scale(0.94)'),
        {
          d: `${ellipse(78, 190, 34, 6)} ${ellipse(78, 190, 18, 3)} M36 192 l-10 3 M120 192 l10 3 M60 198 l-4 4 M96 198 l4 4`,
          role: 'ambient',
        },
      ],
    },
  ],
}

/** Where Chrollo's coat stands in his stages, made smaller. */
const CHROLLO_COAT_AT = 'translate(2 34) scale(0.62)'

/** Where Bandit's Secret stands beside it. */
const CHROLLO_BOOK_AT = 'translate(76 56) scale(0.56)'

/**
 * Chrollo's coat made smaller beside Bandit's Secret, the book of his
 * Skill Hunter, its spine in tint: his stage from chapter 97 and the
 * drawing he comes back to after his disguise.
 */
const CHROLLO_SKILL_HUNTER: Stroke[] = [
  ...moved(softened(YORKNEW_CITY_DRAWINGS.chrollo), CHROLLO_COAT_AT),
  ...moved(BANDITS_SECRET, CHROLLO_BOOK_AT),
  shadow(118, 160, 30),
]

/** The plain jacket of Chrollo's disguise, its collar in tint. */
const CHROLLO_DISGUISE: Stroke[] = [
  {
    d: 'M60 42 L36 54 L28 134 H42 L48 86 L48 176 H112 L112 86 L118 134 H132 L124 54 L100 42',
  },
  { d: 'M60 42 L80 96 L100 42 M70 44 L80 70 L90 44', role: 'accent' },
  { d: 'M80 96 V176 M86 112 h0.01 M86 132 h0.01 M86 152 h0.01', role: 'soft' },
  { d: 'M38 76 l5 10 M122 76 l-5 10', role: 'soft' },
  { d: 'M96 112 l8 -6 M98 136 l8 -6 M98 160 l8 -6', role: 'ambient' },
  shadow(80, 188, 52),
]

/**
 * His bandage fully unwound and lying loose along the floor, and one of
 * his boxing gloves dropped beside it.
 */
const BONOLENOV_BANDAGE_LOOSE: Stroke[] = [
  {
    d: 'M8 160 C26 150 44 166 64 158 C84 150 104 166 124 156 C136 150 148 154 154 160 V168 C148 162 136 158 128 164 C108 174 88 158 68 166 C48 174 30 158 12 168 Z',
  },
  {
    d: 'M30 160 C38 158 46 162 52 166 M116 160 C122 158 130 158 136 160',
    role: 'soft',
  },
  ...moved(BONOLENOV_GLOVE, 'translate(12 -32)'),
  shadow(80, 186, 72),
]

/** A manga-only stage of a returning record, told in Kakin's chapters. */
const KAKIN = { episode: 148, source: 'chapter' } as const

/**
 * Saiyu's headband and tail without the shadow, the headband's two lines
 * one mark in tint, for his stages.
 */
const SAIYU_HEADBAND: Stroke[] = [
  {
    d: ELECTION_DRAWINGS.saiyu
      .slice(0, 2)
      .map(({ d }) => d)
      .join(' '),
    role: 'accent',
  },
  ...ELECTION_DRAWINGS.saiyu.slice(2, -1),
]

/**
 * Returning records whose drawing changes in Kakin, chapters 340–420 (#1154,
 * #1156, #1158). Bonolenov's and Chrollo's earlier Hatsu stages live here
 * with their Kakin ones (#1337). Hisoka's chapter 357 stage lives with his
 * other stages, in `hunterExamRedrawn`.
 */
const kakinReturningRedrawn: Redrawings = {
  'bonolenov': [
    // His bandage fully unwound and lying loose along the floor, one of his
    // boxing gloves dropped beside it, and standing over it the long spear
    // of Battle Cantabile: Prologue in tint, which he conjures with warrior
    // attire as he dances: his Hatsu, first shown against a Chimera Ant,
    // episode 96 / chapter 225. Jupiter, chapter 227, is a later piece of
    // the same Hatsu, so it keeps this drawing. No mask and no body.
    {
      episode: 96,
      chapter: 225,
      value: [...BONOLENOV_BANDAGE_LOOSE, ...BONOLENOV_SPEAR],
    },
    // The same roll of bandage made small, its loose end softened, with the
    // spear beside it, and above them Hisoka's cards in the muted ink, a
    // likeness: the "Hisoka" the Mafia met was Bonolenov transformed with
    // Metamorphosen, and he takes another form again, chapter 405.
    {
      ...KAKIN,
      chapter: 405,
      value: [
        ...moved(
          [
            ...softened(DRAWINGS.bonolenov),
            ...moved(BONOLENOV_SPEAR, 'translate(75 9) scale(0.66)'),
          ],
          'translate(-3 76) scale(0.6)',
        ),
        ...moved(
          DRAWINGS.hisoka.map((stroke) => ({
            ...stroke,
            role: 'ambient' as const,
          })),
          'translate(64 -4) scale(0.62)',
        ),
      ],
    },
  ],
  'mizaistom-nana': [
    // The same hat, made small, and before it the warning card: the first
    // ability he shows, Cross Game, held up to Kanzai at the Election
    // meeting, episode 138 / chapter 321, so pinned at his own chapter, 326
    // (#2162). The manga names it in chapter 343. Nothing is written on
    // the card.
    {
      episode: 138,
      chapter: 326,
      value: [
        ...moved(
          ELECTION_DRAWINGS['mizaistom-nana'],
          'translate(48 150) scale(0.62) translate(-80 -150)',
        ),
        ...MIZAISTOM_CARD,
        {
          d: 'M76 40 Q70 34 74 26 M70 60 Q60 58 56 50 M156 52 Q160 44 156 36 M158 132 Q164 126 162 118',
          role: 'ambient',
        },
      ],
    },
  ],
  'pariston-hill': [
    // The same suit, made small, in front of a row of nine plain figures:
    // Beyond makes his speech with ten important followers, Pariston among
    // them, so he and nine others, chapter 340. Beyond's side has no emblem to draw, so his
    // allegiance shows in the company he stands in. No faces.
    {
      ...KAKIN,
      chapter: 340,
      value: [
        ...moved(
          ELECTION_DRAWINGS['pariston-hill'],
          'translate(80 196) scale(0.6) translate(-80 -196)',
        ),
        {
          d: `${circle(16, 58, 5)} ${circle(32, 58, 5)} ${circle(48, 58, 5)} ${circle(64, 58, 5)} ${circle(80, 58, 5)} ${circle(96, 58, 5)} ${circle(112, 58, 5)} ${circle(128, 58, 5)} ${circle(144, 58, 5)}`,
          role: 'soft',
        },
        {
          d: 'M8 84 Q8 66 16 66 Q24 66 24 84 M24 84 Q24 66 32 66 Q40 66 40 84 M40 84 Q40 66 48 66 Q56 66 56 84 M56 84 Q56 66 64 66 Q72 66 72 84 M72 84 Q72 66 80 66 Q88 66 88 84 M88 84 Q88 66 96 66 Q104 66 104 84 M104 84 Q104 66 112 66 Q120 66 120 84 M120 84 Q120 66 128 66 Q136 66 136 84 M136 84 Q136 66 144 66 Q152 66 152 84',
          role: 'soft',
        },
        { d: 'M2 88 H158', role: 'ambient' },
      ],
    },
  ],
  'saiyu': [
    // The same headband and tail made small, and behind them his long staff
    // lying at a slant: the first ability he shows, Priest Staff, which
    // stops Kanzai at the Election meeting, chapter 321. The Episode 138
    // page does not show the staff and the wiki files its only staff
    // screenshot under Episode 139, so the anime gate is 139 (#2162). The
    // manga names it in chapter 349.
    {
      episode: 139,
      chapter: 321,
      value: [
        ...moved(SAIYU_STAFF, 'translate(160 0) scale(-1 1)'),
        ...moved(
          SAIYU_HEADBAND,
          'translate(56 132) scale(0.62) translate(-80 -116)',
        ),
        shadow(70, 186, 56),
      ],
    },
    // The same headband, tail and staff, seen on a monitor: Kurapika,
    // watching the Zodiacs through a hidden camera, finds that Saiyu is
    // Beyond's informant, chapter 348. Beyond's side has no emblem to draw.
    {
      ...KAKIN,
      chapter: 348,
      value: [
        { d: 'M18 28 H142 V132 H18 Z' },
        { d: 'M26 36 H134 V124 H26 Z', role: 'soft' },
        { d: 'M70 132 L62 152 H98 L90 132' },
        ...moved(SAIYU_STAFF.slice(0, 2), 'translate(84 46) scale(0.42)'),
        ...moved(
          SAIYU_HEADBAND,
          'translate(80 82) scale(0.62) translate(-80 -116)',
        ),
        {
          d: 'M30 48 l8 -6 M30 66 l12 -9 M122 100 l8 -6 M114 118 l14 -10',
          role: 'ambient',
        },
        shadow(80, 160, 48),
      ],
    },
  ],
  'ging-freecss': [
    // The same cassette, and the open rings of his aura passing through a
    // wall above it like ultrasound: he copies Leorio's remote punch and
    // finds the men behind the wall, the first ability he shows, chapter
    // 347. No glow.
    {
      ...KAKIN,
      chapter: 347,
      value: [
        ...moved(DRAWINGS['ging-freecss'], 'translate(32 80) scale(0.6)'),
        { d: 'M10 58 H150', role: 'soft' },
        {
          d: 'M52 96 Q80 82 108 96 M40 84 Q80 62 120 84 M30 70 Q80 42 130 70 M22 54 Q80 22 138 54',
          role: 'ambient',
        },
      ],
    },
  ],
  'kortopi': [
    // The same two vases knocked over and lying on the floor end to end,
    // the copy in tint: Hisoka kills him, chapter 357.
    {
      ...KAKIN,
      chapter: 357,
      value: [
        ...moved(
          KORTOPI_VASE,
          'translate(-36.8 21.5) scale(0.85) rotate(90 48 150)',
        ),
        ...moved(
          KORTOPI_VASE.map((stroke) => ({
            ...stroke,
            role: 'accent' as const,
          })),
          'translate(114.6 21.5) scale(0.85) rotate(-90 48 150)',
        ),
        { d: 'M4 166 H156', role: 'ambient', dashed: true },
        { d: 'M24 172 l6 -4 M80 172 l6 -4 M130 172 l6 -4', role: 'ambient' },
      ],
    },
  ],
  'chrollo': [
    // The same coat made smaller, its cross softened, and beside it Bandit's
    // Secret, the book of Skill Hunter, its spine in tint: his own Hatsu,
    // shown against an assassin in chapter 97 and episodes 51 and 52, before
    // the episodes open his record at 54. A stage cannot sit on the record's
    // own episode, so it is pinned at 55: late for a viewer, never early.
    // The abilities he steals with it keep this drawing (owner, 2026-11-16),
    // and so does Double Face, a bookmark the wiki says belongs to the book
    // itself (chapter 351).
    { episode: 55, chapter: 97, value: CHROLLO_SKILL_HUNTER },
    // Another person's clothes in place of his coat: a plain jacket with no
    // fur at the collar or cuffs, softened like the coat, beside the same
    // book. He hides in the Heavens Arena crowd in chapter 352, and chapter
    // 353 first shows him in another's clothes; the wiki does not describe
    // them, so nothing on them is drawn.
    {
      ...KAKIN,
      chapter: 353,
      value: [
        ...moved(softened(CHROLLO_DISGUISE), CHROLLO_COAT_AT),
        ...moved(BANDITS_SECRET, CHROLLO_BOOK_AT),
        shadow(118, 160, 30),
      ],
    },
    // The exit, by the house convention for a temporary costume: the coat
    // and book again from chapter 357, the next time he is shown, away from
    // the arena on the phone to Shalnark. What he wears there is not in the
    // wiki, so it is a frame check.
    { ...KAKIN, chapter: 357, value: CHROLLO_SKILL_HUNTER },
  ],
  'hanzo': [
    // His Kakin look: the black suit and tie of a prince's bodyguard, the
    // tie in tint, from chapter 361, where the wiki first describes it. It
    // stays for the rest of the voyage, so there is no exit.
    { ...KAKIN, chapter: 361, value: HANZO_GUARD },
    // The same suit, and a smaller copy of it in the muted ink beside it:
    // Hanzo Skill 4, the double of himself he sends out while his body
    // sleeps, the first ability he shows, chapter 372.
    {
      ...KAKIN,
      chapter: 372,
      value: [
        ...moved(
          HANZO_GUARD.map((stroke) => ({
            ...stroke,
            role: 'ambient' as const,
          })),
          'translate(98 0) scale(0.38)',
        ),
        ...moved(HANZO_GUARD, 'translate(-4 21) scale(0.88)'),
      ],
    },
  ],
  'neon-nostrade': [
    // The same pen laid down flat on the blank sheets: her ability vanishes
    // from Chrollo's book, and she is presumed dead, chapter 377.
    {
      ...KAKIN,
      chapter: 377,
      value: [
        ...NEON_SHEETS,
        ...moved(NEON_PEN, 'translate(0 40) rotate(-66 80 88)'),
        shadow(84, 184, 58),
      ],
    },
  ],
}

export const REDRAWINGS: Redrawings = {
  ...hunterExamRedrawn,
  ...zoldyckRedrawn,
  ...zevilRedrawn,
  ...finalPhaseRedrawn,
  ...heavensArenaRedrawn,
  ...yorknewCityRedrawn,
  ...yorknewAbilitiesRedrawn,
  ...greedIslandRedrawn,
  ...chimeraAntHuntersRedrawn,
  ...chimeraAntNglRedrawn,
  ...chimeraAntRoyalsRedrawn,
  ...chimeraAntSquadsRedrawn,
  ...chimeraAntReturningRedrawn,
  ...chimeraAntPhase4Redrawn,
  ...chimeraAntPhase5Redrawn,
  ...chimeraAntPhase3Redrawn,
  ...chimeraAntPlacesRedrawn,
  ...electionRedrawn,
  ...electionReturningRedrawn,
  ...kakinPhase1Redrawn,
  ...kakinPhase1Beasts,
  ...kakinPhase2Redrawn,
  ...kakinPhase3Redrawn,
  ...kakinReturningRedrawn,
  ...kakinPhase4Redrawn,
  ...kakinPhase5Redrawn,
}
