import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
} from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import { BRAAVOS_DRAWINGS, braavosRedrawn } from './braavos'
import { BROTHERHOOD_DRAWINGS, brotherhoodRedrawn } from './brotherhood'
import { COURT_DRAWINGS, courtRedrawn } from './court'
import { DORNE_DRAWINGS, dorneRedrawn } from './dorne'
import { DRAGON_SIGIL, ESSOS_DRAWINGS, essosRedrawn } from './essos'
import { FACTION_DRAWINGS } from './factions'
import { IRONBORN_DRAWINGS, ironbornRedrawn } from './ironborn'
import { NORTH_DRAWINGS, northRedrawn } from './north'
import { OLDTOWN_DRAWINGS, oldtownRedrawn } from './oldtown'
import { PLACE_DRAWINGS, placesRedrawn } from './places'
import { RIVERLANDS_DRAWINGS, riverlandsRedrawn } from './riverlands'
import { ROAD_DRAWINGS, roadRedrawn } from './road'
import { SEASON_DRAWINGS } from './seasons'
import { SOUTH_DRAWINGS, southRedrawn } from './south'
import { REFORGED, STORMLANDS_DRAWINGS, stormlandsRedrawn } from './stormlands'
import { VALE_DRAWINGS, valeRedrawn } from './vale'
import { WALL_DRAWINGS, wallRedrawn } from './wall'
import { WILDLING_DRAWINGS, wildlingsRedrawn } from './wildlings'
import { WINTERFELL_DRAWINGS, winterfellRedrawn } from './winterfell'

/**
 * Ice, Eddard Stark's greatsword: the round pommel, the long two-hand grip
 * with its wrap, the crossguard with its under face, and the blade in 3/4,
 * its far face hatched because the steel is dark. The accent is the ripple
 * down the near face. His first drawing and his death share it.
 */
const ICE: Stroke[] = [
  { d: circle(80, 19, 9) },
  { d: 'M80 14 L85 19 L80 24 L75 19 Z', role: 'soft' },
  { d: 'M74 26 V55 M86 26 V55' },
  { d: 'M74 31 L86 37 M74 40 L86 46 M74 49 L84 54', role: 'soft' },
  { d: 'M34 61 Q80 47 126 61 L122 70 Q80 59 38 70 Z' },
  { d: 'M38 70 L42 74 Q80 65 118 74 L122 70', role: 'soft' },
  { d: 'M63 71 L66 129 L80 151 L94 129 L97 71' },
  { d: 'M80 70 V149 M69 77 L72 127 L80 143', role: 'soft' },
  { d: 'M87 76 q6 6 0 12 t0 12 t0 12 t0 12 l-5 12', role: 'accent' },
  {
    d: 'M72 87 l6 -5 M73 99 l5 -4 M74 111 l4 -3 M74 123 l4 -3',
    role: 'ambient',
  },
]

/**
 * Eddard Stark: Ice stood on its point, the sword he beheads a deserter
 * with in episode 1 and in Bran I (chapter 2).
 */
const ICE_STANDING: Stroke[] = [...ICE, shadow(80, 153, 24)]

// The haunch, forelegs and brush keep the same pose when the pup howls.
const PUP_BODY: Stroke[] = [
  {
    d: 'M96 83 C113 91 128 111 122 135 Q142 135 147 149 Q132 145 121 152 H91 Q87 143 102 141 C86 123 99 108 112 115',
  },
  { d: 'M122 135 Q120 143 113 145 M103 141 L111 141', role: 'soft' },
  { d: 'M57 105 L54 140 Q43 142 44 151 H66 L74 111' },
  { d: 'M70 132 L69 151 H87 Q89 144 81 141 L84 118', role: 'soft' },
  { d: 'M52 150 l2 -5 M76 150 l1 -5 M97 151 l2 -4', role: 'soft' },
  { d: 'M86 126 l7 -6 M85 137 l7 -6 M122 145 l7 -4', role: 'ambient' },
  shadow(88, 158, 53),
]

/** Jon's white direwolf pup, found in episode 1 and Bran I (chapter 2). */
const RUNT: Stroke[] = [
  {
    d: 'M57 105 L48 109 L54 94 L44 97 L53 79 L29 78 Q21 75 18 64 L39 56 L49 42 L52 21 L66 35 L77 18 Q85 28 84 47 L96 64 L89 62 L100 78 L92 75 L96 83',
  },
  { d: 'M53 79 Q67 73 69 65 M68 42 L76 29 L78 45', role: 'soft' },
  { d: 'M82 57 L74 80 L83 76 L68 101 L67 91 L57 105', role: 'accent' },
  { d: 'M93 89 L99 101 L91 98 L89 109', role: 'soft' },
  ...PUP_BODY,
]

// Leave room for the second object without cutting off the tail.
const PUP_ASIDE = moved(RUNT, 'translate(-11 30) scale(0.78)')

/** The same pup howling in the snow. */
const HOWL: Stroke[] = [
  {
    d: 'M57 105 L46 110 L55 90 L45 93 Q60 65 45 45 L40 24 L50 21 L66 36 L88 38 L76 50 L98 67 L88 65 L96 83',
  },
  { d: 'M64 44 L78 41 M67 52 L78 62', role: 'soft' },
  { d: 'M63 56 Q69 71 60 85 L73 78 L57 105', role: 'accent' },
  ...PUP_BODY,
  { d: 'M36 16 q-4 6 0 12 M28 10 q-6 10 0 20', role: 'ambient' },
  { d: 'M16 150 H144', role: 'ambient', dashed: true },
  {
    d: dots([
      [24, 120],
      [130, 60],
      [140, 100],
      [30, 70],
      [118, 30],
    ]),
    role: 'ambient',
  },
]

/**
 * Daenerys Targaryen: one dragon egg on a folded cushion, the egg in 3/4
 * with its far side hatched, the accent on the seam
 * between its scales. Illyrio gives her three at the wedding, in episode 1
 * and in Daenerys II (chapter 12). One egg, so it is not Illyrio's chest.
 */
const DRAGON_EGG: Stroke[] = [
  { d: 'M80 19 C115 19 151 130 80 133 C9 130 45 19 80 19 Z' },
  {
    d: 'M59 33 Q65 47 80 49 Q95 47 101 33 M48 55 Q55 63 64 66 Q76 61 80 49 Q84 61 96 66 Q105 63 112 55',
    role: 'soft',
  },
  {
    d: 'M42 79 Q49 87 54 87 L64 66 Q68 81 80 88 Q92 81 96 66 L106 87 Q114 84 118 79',
    role: 'accent',
  },
  {
    d: 'M45 106 L54 87 Q56 102 66 108 Q77 102 80 88 Q83 102 94 108 Q104 102 106 87 L115 106 M58 125 L66 108 Q70 122 80 126 Q90 122 94 108 L102 125',
    role: 'soft',
  },
  {
    d: 'M99 48 l4 -4 M103 55 l5 -4 M108 72 l6 -5 M110 79 l6 -5 M110 96 l7 -5',
    role: 'ambient',
  },
  {
    d: 'M55 126 Q34 122 14 130 Q24 142 17 157 Q80 148 143 157 Q136 142 146 130 Q126 122 105 126',
  },
  { d: 'M14 130 Q80 156 146 130 M14 130 l-6 10 M146 130 l6 10', role: 'soft' },
  shadow(80, 164, 60),
]

/** A hatchling with a swept horn, an arched neck and a webbed wing. */
const HATCHLING: Stroke[] = [
  {
    d: 'M-14 0 C-20 -26 6 -33 2 -51 L-9 -69 L8 -63 L16 -78 L20 -62 L37 -54 L33 -46 L17 -47 C11 -27 29 -15 12 0 Z',
  },
  { d: 'M-10 -25 Q-43 -38 -39 -86 Q-7 -74 -3 -42' },
  {
    d: 'M-39 -86 L-9 -36 M-34 -58 Q-24 -55 -13 -44 M17 -37 Q11 -24 16 -14',
    role: 'soft',
  },
  { d: 'M-14 0 C-38 4 -39 -13 -30 -17 Q-23 -20 -24 -12 M4 0 Q1 -10 8 -14' },
]

/**
 * Tyrion Lannister: a goblet of wine in 3/4, the rim with its thickness,
 * the bowl's far side hatched, the knop on the stem and a wide foot. The
 * accent is the wine. He drinks from his first scene in episode 1.
 */
const GOBLET: Stroke[] = [
  { d: ellipse(80, 43, 46, 13) },
  { d: 'M40 49 Q80 31 120 49 Q80 63 40 49 Z', role: 'accent' },
  { d: 'M34 43 C35 79 46 99 72 106 H88 C114 99 125 79 126 43' },
  { d: 'M36 59 Q80 82 124 59', role: 'soft' },
  {
    d: 'M45 71 Q80 93 115 71 M55 78 Q59 94 72 100 M105 78 Q101 94 88 100',
    role: 'soft',
  },
  { d: 'M80 82 L88 91 L80 101 L72 91 Z' },
  { d: 'M108 87 l9 -7 M104 96 l9 -8 M94 100 l6 -5', role: 'ambient' },
  { d: 'M73 106 L75 117 M87 106 L85 117 M75 125 L73 136 M85 125 L87 136' },
  { d: ellipse(80, 121, 11, 5) },
  { d: 'M73 136 Q66 142 47 145 V151 Q80 161 113 151 V145 Q94 142 87 136' },
  { d: 'M47 145 Q80 154 113 145', role: 'soft' },
  shadow(80, 164, 40),
]

/**
 * What an eighth-stage person shows until its drawing child draws it (#2637,
 * one drawing child for each cast group): a bust with a blank head and no
 * face, the collar in the record's tint, as the seventh stage's cast showed
 * until #2553's children drew it. It stands for nobody, so it tells a reader
 * nothing.
 */
const PERSON: Stroke[] = [
  { d: circle(80, 58, 19) },
  { d: 'M72 76 V88 M88 76 V88', role: 'soft' },
  { d: 'M72 88 Q44 92 38 118 L36 150 M88 88 Q116 92 122 118 L124 150' },
  { d: 'M64 90 Q80 104 96 90', role: 'accent' },
  { d: 'M56 112 Q60 130 58 148 M104 112 Q100 130 102 148', role: 'soft' },
  { d: 'M30 150 H130', role: 'ambient' },
  shadow(80, 154, 46),
]

/**
 * Game of Thrones' drawings, keyed by the id of the record each was drawn
 * for. The Winterfell household's are in `winterfell.ts` (#854), the
 * southern cast's in `south.ts` (#1051), the Night's Watch's in `wall.ts`
 * and the Essos cast's in `essos.ts` (#1052), the places' in `places.ts`
 * (#1053), the northern household's in `north.ts` (#1054), the Vale cast's
 * in `vale.ts` (#1055), the King's Landing cast's in `court.ts` (#1056) and
 * the Riverlands cast's in `riverlands.ts` (#1057), with the four leads
 * drawn for the launch here (owner, #856). Every season-1 character has its
 * own drawing, and so have the season-2 King's Landing cast, in `court.ts`
 * (#1470), stormlands cast, in `stormlands.ts` (#1471), Riverlands and
 * Harrenhal cast, in `riverlands.ts` (#1472), Winterfell and Iron Islands
 * cast, in `north.ts` and `ironborn.ts` (#1473), Wall cast, the rangers in
 * `wall.ts` and the wildlings in `wildlings.ts` (#1474), and Essos and Qarth
 * cast, in `essos.ts` (#1475). The seasons' own, which the home page's
 * frame draws, are in `seasons.ts` (#1601). The third stage's King's
 * Landing cast is drawn in `court.ts` (#1642), its Robb's war and Riverlands
 * cast in `riverlands.ts` (#1643), its Essos cast in `essos.ts` (#1647),
 * Arya's group, the Brotherhood Without Banners, in `brotherhood.ts` (#1644),
 * its Jaime, Brienne and Harrenhal cast in `riverlands.ts` (#1645), its
 * Wall and beyond cast, the brothers of Chett's plot in `wall.ts` and the
 * wildlings in `wildlings.ts` (#1646), its Dragonstone cast in `stormlands.ts`
 * (#1648) and its Bran's road and Theon cast, Myranda, in `north.ts` (#1649).
 * The fourth stage's King's Landing cast, Taena Merryweather, is drawn in
 * `court.ts` (#1755) and its Eyrie cast, Oswell Kettleblack, in `vale.ts`
 * (#1757). Its Wall and beyond cast (#1760) is drawn in three files: Karl
 * Tanner and Cotter Pyke in `wall.ts`; Mag the Mighty, filed in
 * `season-3.ts` for his book gate, in `wildlings.ts`; and Coldhands and the
 * three-eyed crow, Bran's road, in `north.ts`. Its Essos and Meereen cast,
 * Oznak zo Pahl, is drawn in `essos.ts` (#1762). The fifth stage's King's
 * Landing cast (#1842) is drawn in `court.ts` (#1850), its Dorne cast
 * (#1843) in `dorne.ts` (#1851) and its Braavos cast (#1844) in `braavos.ts`
 * (#1852), with Arya's costume as a shellfish seller among her stages in
 * `winterfell.ts`. Its Wall cast (#1845) is drawn in two files (#1853):
 * Olly and Denys Mallister in `wall.ts`, and Sam's road to Oldtown, Xhondo
 * and the Citadel's Pate, Marwyn and Alleras, in `oldtown.ts`. Its
 * Winterfell cast (#1846) is drawn by #1854: Walda Frey in `north.ts` beside
 * the Boltons, and Lothor Brune in `vale.ts` beside the Eyrie's, with
 * Marillion's end. Its Meereen cast (#1847), Hizdahr zo Loraq, is drawn in
 * `essos.ts` (#1855). Its Riverlands and Iron Islands cast (#1849) is drawn
 * by #1857: Hyle Hunt, Nimble Dick, with his grave, Genna Lannister, Emmon
 * Frey and Daven Lannister in `riverlands.ts`, and Euron Greyjoy in
 * `ironborn.ts`. The sixth stage's King's Landing cast (#1945) is drawn in
 * `court.ts` (#1946). Its Wall cast (#1947) is drawn by #1948: Leathers,
 * Alys Karstark and Patrek of King's Mountain in `wall.ts`, and Wun Weg Wun
 * Dar Wun, Sigorn and Gerrick Kingsblood in `wildlings.ts`. Its Winterfell
 * and North cast (#1949) is drawn in `north.ts` by #1950, its Braavos cast
 * (#1953), Lady Crane, in `braavos.ts` by #1954, its cast beyond the Wall
 * (#1951), the Night King, in `north.ts` beside the three-eyed crow by
 * #1952, its Meereen and Dothraki cast (#1955) in `essos.ts` by #1956, its
 * cast on Tyrion's road and the Golden Company (#1957) in `road.ts` by
 * #1958, and its Dorne and Reach cast (#1961), Randyll Tarly, in
 * `oldtown.ts` on Sam's road by #1962. Its Riverlands and Iron Islands
 * group (#1959) files no new character, and its sixth-stage stages,
 * Balon's, the Hound's, the Blackfish's and the three Freys', are drawn
 * already, in the files of the casts that first filed them (checked by
 * #1960). So every sixth-stage record has its own drawing. The seventh
 * stage's Winterfell and North cast (#2561) is drawn in `north.ts` by
 * #2562, its war in the south cast (#2570), Dickon Tarly, in `oldtown.ts`
 * beside his father by #2571, and its named corpses (#2601), Weyland in
 * `oldtown.ts` by #2565 and Sally, filed in `season-4.ts`, in
 * `riverlands.ts` by #2568. So every seventh-stage record has its own
 * drawing too. The eighth stage's road south and the fall (#2651), Martha,
 * shows `PERSON` until #2652 draws her, and its aftermath (#2655), Ebrose,
 * until #2656 draws him. The houses and sworn bodies filed as factions
 * (#2024) are drawn in `factions.ts`.
 * `satisfies` rather than an annotation, so `ArtId` below stays the literal
 * keys.
 */
export const DRAWINGS = {
  ...WINTERFELL_DRAWINGS,
  ...SOUTH_DRAWINGS,
  ...WALL_DRAWINGS,
  ...ESSOS_DRAWINGS,
  ...NORTH_DRAWINGS,
  ...PLACE_DRAWINGS,
  ...VALE_DRAWINGS,
  ...COURT_DRAWINGS,
  ...RIVERLANDS_DRAWINGS,
  ...STORMLANDS_DRAWINGS,
  ...IRONBORN_DRAWINGS,
  ...WILDLING_DRAWINGS,
  ...SEASON_DRAWINGS,
  ...BROTHERHOOD_DRAWINGS,
  ...DORNE_DRAWINGS,
  ...BRAAVOS_DRAWINGS,
  ...OLDTOWN_DRAWINGS,
  ...ROAD_DRAWINGS,
  ...FACTION_DRAWINGS,
  'eddard-stark': ICE_STANDING,
  'jon-snow': RUNT,
  'tyrion-lannister': GOBLET,
  'daenerys-targaryen': DRAGON_EGG,
  // #2651: the eighth stage's road south and the fall, until #2652 draws it.
  'martha': PERSON,
  // #2655: the eighth stage's aftermath, until #2656 draws it.
  'ebrose': PERSON,
} satisfies Drawings

/** The drawing a record names, by its own id. */
export type ArtId = keyof typeof DRAWINGS

/**
 * The records drawn again later in the story, the Winterfell household's
 * from `winterfell.ts`, the southern cast's from `south.ts`, the Night's
 * Watch's from `wall.ts`, the Essos cast's of three seasons from `essos.ts`
 * (#1052, #1475, #1647), the northern household's from `north.ts`, the Vale
 * cast's from `vale.ts`, the King's Landing cast's from `court.ts`, the
 * Riverlands cast's from `riverlands.ts`, the stormlands cast's from
 * `stormlands.ts`, the second stage's Iron Islands cast's from `ironborn.ts`,
 * the wildlings' from `wildlings.ts` and the third stage's Brotherhood cast's
 * from `brotherhood.ts` (#1644). Eddard Stark is beheaded with Ice in
 * "Baelor" (episode 9) and in Arya V (chapter 66): from there the blade lies
 * flat on the ground, with nobody to hold it.
 */
export const REDRAWINGS: Redrawings = {
  ...winterfellRedrawn,
  ...southRedrawn,
  ...wallRedrawn,
  ...essosRedrawn,
  ...northRedrawn,
  ...valeRedrawn,
  ...courtRedrawn,
  ...riverlandsRedrawn,
  ...stormlandsRedrawn,
  ...ironbornRedrawn,
  ...wildlingsRedrawn,
  ...placesRedrawn,
  ...brotherhoodRedrawn,
  ...dorneRedrawn,
  ...oldtownRedrawn,
  ...roadRedrawn,
  ...braavosRedrawn,
  'eddard-stark': [
    {
      episode: 9,
      chapter: 66,
      value: [
        ...moved(ICE, 'translate(0 23) rotate(-90 80 85)'),
        shadow(80, 152, 64),
      ],
    },
    // Ice is gone, and two shorter swords lie where it lay: Tywin has it
    // melted down in "Two Swords" (episode 31). The book has Tobho Mott
    // forge the blades in Tyrion IV, but has Tyrion realise they are Ice
    // only at Joffrey's wedding feast, Tyrion VIII of A Storm of Swords
    // (chapter 204); the pin takes the later chapter, the one sure telling.
    {
      episode: 31,
      chapter: 204,
      value: [
        ...moved(REFORGED, 'translate(-8 76) rotate(-14 80 0) scale(1.1)'),
        ...moved(
          softened(REFORGED),
          'translate(-8 113) rotate(-14 80 0) scale(1.1)',
        ),
        shadow(80, 154, 62),
      ],
    },
  ],
  'jon-snow': [
    // The runt beside a spear with a black cloak hung from a crossbar on
    // it, the cloak hatched: on Qhorin Halfhand's orders Jon kills him so
    // that the wildlings will take him for a deserter, and rides with them
    // still sworn to the Watch, in "Valar Morghulis" (episode 20) and in
    // Jon VIII (chapter 142).
    {
      episode: 20,
      chapter: 142,
      value: [
        ...PUP_ASIDE,
        { d: 'M134 150 V28 M130 28 L134 12 L138 28 Z M116 42 H152' },
        {
          d: 'M118 42 Q114 84 116 124 Q126 118 134 126 Q142 118 152 124 Q154 84 150 42',
        },
        { d: 'M126 46 Q124 84 126 120 M142 46 Q144 84 142 120', role: 'soft' },
        {
          d: 'M118 62 l5 -3 M118 78 l5 -3 M118 94 l5 -3 M118 110 l5 -3 M144 66 l5 -3 M145 82 l5 -3 M145 98 l5 -3',
          role: 'ambient',
        },
      ],
    },
    // The runt alone again: Jon turns on the wildlings and escapes them
    // back to the Wall in "The Rains of Castamere" (episode 29). In A Storm
    // of Swords he breaks away at Queenscrown in Jon V (chapter 185) and is
    // back at Castle Black in Jon VI (chapter 192, #1628).
    { episode: 29, chapter: 192, value: RUNT },
    // The runt howling in the snow: Jon is killed at Castle Black in
    // "Mother's Mercy" (episode 50) and left for dead in Jon XIII of A
    // Dance with Dragons (chapter 341). Ghost howls for him in the show.
    { episode: 50, chapter: 341, value: HOWL },
    // The runt up again beside a black cloak with five rents in it:
    // Melisandre brings him back in "Home" (episode 52), the show's alone.
    // The books have not reached it, so chapter 344, their last, orders it.
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        ...PUP_ASIDE,
        {
          d: 'M106 150 Q106 124 116 112 Q122 108 128 112 Q134 108 140 112 Q156 124 156 150 Z',
        },
        { d: 'M116 112 Q120 122 128 120 Q136 122 140 112', role: 'soft' },
        {
          d: 'M110 136 h4 M109 144 h4 M148 140 h5 M146 132 h5',
          role: 'ambient',
        },
        {
          d: 'M114 146 L122 128 M120 148 L128 130 M126 148 L134 130 M132 148 L140 130 M138 146 L146 128',
        },
      ],
    },
    // The runt before a banner of the three-headed dragon: Bran and Sam
    // tell that he is Rhaegar's son, Aegon Targaryen, in "The Dragon and
    // the Wolf" (episode 67), the show's alone. The books only hint at it,
    // so chapter 344, their last, orders it.
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        { d: `${circle(150, 12, 4)} M150 16 V150` },
        { d: 'M98 22 H150' },
        { d: 'M102 22 V98 L124 86 L146 98 V22' },
        ...moved(
          softened(DRAGON_SIGIL),
          'translate(124 54) scale(0.66) translate(-80 -92)',
        ),
        ...PUP_ASIDE,
      ],
    },
  ],
  'daenerys-targaryen': [
    // Drogo's pyre burning with three hatchlings on its logs, the fire in
    // the accent: she walks into it and comes out unburnt with her dragons
    // in "Fire and Blood" (episode 10) and in Daenerys X (chapter 73).
    {
      episode: 10,
      chapter: 73,
      value: [
        { d: 'M22 130 H138 M22 142 H138 M22 154 H138' },
        {
          d: `${ellipse(22, 136, 3, 6)} ${ellipse(22, 148, 3, 6)}`,
          role: 'soft',
        },
        { d: 'M52 140 l4 -4 M92 152 l4 -4 M122 140 l4 -4', role: 'ambient' },
        {
          d: 'M45 129 Q39 119 50 103 Q48 116 55 113 Q59 120 54 129 M106 129 Q101 117 110 110 Q108 119 115 118 L114 129',
          role: 'accent',
        },
        ...moved(HATCHLING, 'translate(82 128) scale(0.9 1.17)'),
        ...moved(HATCHLING, 'translate(22 128) scale(-0.46 0.64)'),
        ...moved(HATCHLING, 'translate(138 128) scale(0.46 0.64)'),
        shadow(80, 162, 60),
      ],
    },
    // The egg fallen from its cushion and broken in two on the ground,
    // empty: she dies in "The Iron Throne" (episode 73), the show's alone.
    // The books leave her alive, so chapter 344, their last, orders it.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        { d: 'M26 73 C-2 156 95 182 95 87' },
        { d: 'M26 73 L39 94 L54 79 L67 99 L81 82 L95 87', role: 'accent' },
        {
          d: 'M24 99 Q32 112 43 114 L53 99 Q57 112 69 118 L81 100 L90 110 M32 128 L43 114 Q47 131 59 136 L69 118 L80 133',
          role: 'soft',
        },
        { d: 'M99 134 Q109 89 148 86 Q160 118 134 147 L123 133 L111 143 Z' },
        {
          d: 'M108 119 L123 121 L134 106 L150 111 M136 136 L123 121',
          role: 'soft',
        },
        { d: 'M32 117 l5 -4 M40 135 l6 -5 M138 126 l9 -7', role: 'ambient' },
        shadow(80, 155, 66),
      ],
    },
  ],
}
