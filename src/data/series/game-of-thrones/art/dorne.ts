import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/** The ground every Dornish drawing here stands on. */
const GROUND: Stroke = { d: 'M4 150 H156', role: 'ambient', dashed: true }

/** Doran's chair without the far wheel, which a tipped chair hides. */
const CHAIR: Stroke[] = [
  { d: 'M40 100 H100 L112 92 H52 Z' },
  { d: 'M42 106 Q56 100 70 106 Q84 100 98 106', role: 'soft' },
  { d: 'M100 100 L106 40 M112 92 L118 32 M104 48 Q110 34 120 34' },
  { d: `${circle(106, 36, 3)} ${circle(118, 28, 3)}` },
  { d: 'M104 88 Q102 70 108 62 Q112 54 108 46', role: 'soft' },
  { d: 'M48 76 H104 M48 76 q-6 0 -6 6 q0 4 4 4 M54 76 V100' },
  { d: 'M44 100 V150 M54 92 V142' },
  { d: 'M42 116 h4 M42 132 h4 M52 84 h4 M52 92 h4', role: 'soft' },
  { d: circle(92, 120, 30), role: 'accent' },
  {
    d: `${circle(92, 120, 4)} M92 94 V116 M92 124 V146 M66 120 H88 M96 120 H118 M74 102 L89 117 M95 123 L110 138 M110 102 L95 117 M89 123 L74 138`,
    role: 'soft',
  },
]
/** The far side of the back, hatched. */
const CHAIR_BACK_HATCH: Stroke = {
  d: 'M114 52 l4 -2 M113 62 l4 -2 M112 72 l4 -2',
  role: 'ambient',
}

/**
 * Doran Martell: his wheeled chair, side on with the seat in 3/4, for the
 * prince whose gout keeps him from walking. The show keeps him to a
 * wheelchair at the Water Gardens, where he first appears in "The House of
 * Black and White" (episode 42), before his name is said; in the books his
 * wheeled chair carries him in The Captain of Guards (chapter 228). It is
 * drawn as a wooden chair on two wheels (#1874): a tall back with a crest
 * rail, finials and a pierced splat, an arm with a scrolled end on a turned
 * post, turned front legs standing on the floor, and no caster and no push
 * handles. The carving is drawn by eye. The far wheel shows behind the
 * near one and the far side of the back is hatched; the accent is the near
 * wheel's rim.
 */
const WHEELED_CHAIR: Stroke[] = [
  ...CHAIR,
  { d: 'M118 98 A30 30 0 0 1 128 140', role: 'ambient' },
  CHAIR_BACK_HATCH,
  GROUND,
  shadow(84, 156, 54),
]

/**
 * The same chair with a cyvasse dragon set on its seat, the accent moved
 * to the piece: in The Princess in the Tower (chapter 266) Doran tells
 * Arianne he has worked at Tywin Lannister's downfall since he learned of
 * Elia and her children, that Quentyn has gone east to bring back their
 * heart's desire, and presses a cyvasse dragon into her hand (A Wiki of
 * Ice and Fire, A Feast for Crows-Chapter 40). The books' alone; the show
 * never tells the pact. The piece's carving is drawn by eye.
 */
const CYVASSE_DRAGON: Stroke[] = [
  { d: ellipse(74, 93, 10, 3), role: 'soft' },
  {
    d: 'M66 92 Q62 80 70 74 Q72 64 80 60 L86 62 L80 65 Q76 70 78 78 Q84 86 82 92 M70 76 L58 62 L64 76 L58 74 L68 82',
    role: 'accent',
  },
]

/** Areo's longaxe's shaft and socket, without the floor it stands on. */
const AXE_SHAFT: Stroke[] = [
  { d: 'M78 150 V60 H82 V150 Z' },
  { d: 'M76 60 H84 V50 H76 Z' },
  { d: 'M78 54 H82', role: 'soft' },
]
/** The blade's inner line, its hatched far side, and the shaft's grain. */
const AXE_FACE: Stroke[] = [
  { d: 'M81 46 V14 Q104 24 98 40', role: 'soft' },
  { d: 'M98 44 l4 -3 M92 47 l4 -3', role: 'ambient' },
  { d: 'M80 96 V140', role: 'soft' },
]
const AXE: Stroke[] = [
  ...AXE_SHAFT,
  { d: 'M77 50 V6' },
  { d: 'M77 6 Q114 18 104 40 Q96 50 83 50', role: 'accent' },
  ...AXE_FACE,
]
/**
 * Areo Hotah: his longaxe stood upright on the butt of its long shaft, a
 * single long blade, curved on its edge and straight at its back, closer
 * to a glaive than an axe, which the show's captain carries when Prince
 * Doran asks him in "Unbowed, Unbent, Unbroken" (episode 46) whether he
 * still knows how to use it, and puts to Jaime's neck in the Water
 * Gardens. The books' captain brings his longaxe down on the marble floor
 * before Tyene in The Captain of Guards (chapter 228); where the two media
 * differ, the show's is drawn, for both (#1874). The far side of the blade
 * is hatched; the accent is its edge.
 */
const LONGAXE: Stroke[] = [
  ...AXE,
  { d: 'M36 150 H124', role: 'ambient', dashed: true },
  shadow(80, 156, 30),
]

/** How Obara's spear leans where it stands in the ground. */
const TILT = 'rotate(32 60 150)'

/**
 * Obara Sand: a spear stuck in the ground at a slant, its point buried and
 * the rest of the head, the socket and the shaft above it. Both media tell
 * her choice of it at her gate: Oberyn tossed his spear at her feet and she
 * took it over her mother's tears, as she tells it in "Sons of the Harpy"
 * (episode 44) and as The Captain of Guards (chapter 228) tells it, where
 * she carries a spear too. Oberyn's own spear stands straight up; this one
 * leans. The far edge of the shaft is hatched; the accent is the head.
 */
const TOSSED_SPEAR: Stroke[] = [
  {
    d: 'M58 150 L50 126 L58 110 M62 150 L70 126 L62 110',
    role: 'accent',
    transform: TILT,
  },
  { d: 'M60 146 V114', role: 'soft', transform: TILT },
  { d: 'M58 110 H62 V98 H58 Z', transform: TILT },
  { d: 'M58 104 H62', role: 'soft', transform: TILT },
  { d: 'M59 98 V14 Q60 10 61 14 V98', transform: TILT },
  { d: 'M61.5 30 V90', role: 'ambient', transform: TILT },
  { d: 'M42 148 l-6 -3 M50 146 l-3 -5 M74 148 l6 -3', role: 'ambient' },
  GROUND,
  shadow(80, 156, 50),
]

/**
 * Trystane Martell: his sword in its scabbard, stood upright with the belt
 * buckled round it and its free end on the ground, for the prince who
 * reaches for it when Jaime and Bronn come for Myrcella in the Water
 * Gardens, in "Unbowed, Unbent, Unbroken" (episode 46). The show's alone,
 * as his record is. The far side of the scabbard is hatched; the accent is
 * the hilt.
 */
const SWORD_BELT: Stroke[] = [
  { d: 'M74 150 V66 H86 V150 Q80 154 74 150 Z' },
  { d: 'M80 72 V144', role: 'soft' },
  { d: `M64 66 H96 M78 66 V42 H82 V66 ${circle(80, 38, 4)}`, role: 'accent' },
  { d: 'M72 84 Q80 90 88 84 M72 92 Q80 98 88 92' },
  {
    d: 'M88 88 Q100 96 98 120 Q96 146 110 150 H146 M88 92 Q94 98 92 120 Q90 140 100 150',
  },
  { d: 'M134 146 h10 v8 h-10 Z M136 150 h6', role: 'soft' },
  {
    d: 'M84 108 l2 -2 M84 118 l2 -2 M84 128 l2 -2 M84 138 l2 -2',
    role: 'ambient',
  },
  GROUND,
  shadow(90, 156, 40),
]

/**
 * Nymeria Sand: her silk cape hung by its clasp from a peg, falling in
 * folds to a hem worked as a band, and the hilt of a dagger showing from a
 * fold where the blade is hidden, for the Lady Nym who rides out to meet
 * Prince Doran on the road to Sunspear in The Captain of Guards (chapter
 * 228), in a silk cape of cream and copper, deft with the blades she keeps
 * hidden. The books' alone, as her record is. The far side of the cape is
 * hatched; the accent is the dagger's hilt.
 */
const HIDDEN_BLADE: Stroke[] = [
  { d: 'M72 18 H88', role: 'soft' },
  { d: `${ellipse(80, 32, 12, 4)} M80 22 V28` },
  { d: circle(80, 40, 3.5) },
  {
    d: 'M68 32 Q54 36 50 52 Q42 100 32 140 Q45 146 57 140 Q69 147 81 140 Q93 147 105 140 Q117 146 128 140 Q118 100 110 52 Q106 36 92 32',
  },
  {
    d: 'M35 131 Q46 136 57 131 Q69 137 81 131 Q93 137 105 131 Q117 136 125 131',
    role: 'soft',
  },
  { d: 'M70 44 Q62 90 54 132 M90 44 Q98 90 104 132', role: 'soft' },
  {
    d: `M92 102 L100 118 M96 110 L120 98 M97 114 L121 102 ${circle(125, 98, 4.5)}`,
    role: 'accent',
  },
  { d: 'M114 112 l6 -3 M118 122 l6 -3 M110 70 l4 -2', role: 'ambient' },
  shadow(80, 156, 40),
]

/**
 * Tyene Sand: a square of embroidery lying with a corner turned up, one
 * border of it worked, and the needle on its thread. Prince Doran finds
 * her at her needlework in the throne room of Sunspear, in The Captain of
 * Guards (chapter 228), and his maester looks him over after she leaves in
 * case one of her needles has pricked him. The books' alone, as her record
 * is. The accent is the needle.
 */
const EMBROIDERY: Stroke[] = [
  { d: 'M20 140 L52 108 H136 L116 140 H40 Q30 132 20 140 Z' },
  { d: 'M40 140 Q34 130 28 134', role: 'soft' },
  {
    d: 'M48 134 l6 -5 M48 129 l6 5 M62 134 l6 -5 M62 129 l6 5 M76 134 l6 -5 M76 129 l6 5 M90 134 l6 -5 M90 129 l6 5',
    role: 'soft',
  },
  { d: 'M98 132 Q122 104 104 92 Q90 84 96 72' },
  { d: 'M96 72 L120 40', role: 'accent' },
  { d: 'M118 44 m-1.5 -1 a2 3 36 1 0 3 2', role: 'soft' },
  GROUND,
  shadow(78, 156, 56),
]

/** One of Tyene's long daggers, point to the right: pommel, grip, guard. */
const DAGGER_HILT: Stroke[] = [
  { d: circle(28, 100, 4.5) },
  { d: 'M32.5 97 H50 V103 H32.5 Z' },
  { d: 'M38 97 l-2 6 M44 97 l-2 6', role: 'soft' },
  { d: 'M50 90 Q54 89 55 92 V108 Q54 111 50 110 Z' },
]
/** How the front dagger lies, and the back one, its mirror. */
const FRONT_DAGGER = 'translate(0 20) rotate(-28 80 100)'
const BACK_DAGGER = 'translate(160 20) scale(-1 1) rotate(-28 80 100)'

/**
 * The show's Tyene: her pair of long daggers crossed on the ground, the
 * pommels resting on it. The Game of Thrones Wiki (Tyene Sand) has her
 * fight with a pair of long daggers. Her show record opens in "The
 * Queen's Justice" (63), where Cersei poisons her in a cell and she is
 * filed dead, so the daggers lie on the ground, by eye; how she dies is
 * not drawn. The show's
 * alone (#2599): the books keep the needle and embroidery, and chapter
 * 344, their last, only orders it. The back blade breaks where the front
 * one crosses it; the accent is the front blade. The blades' shape and
 * their crossing are drawn by eye.
 */
const CROSSED_DAGGERS: Stroke[] = [
  ...moved(DAGGER_HILT, BACK_DAGGER),
  {
    d: 'M55 96 H74 M86 96 H122 L138 100 L122 104 H86 M74 104 H55',
    transform: BACK_DAGGER,
  },
  { d: 'M60 100 H74 M86 100 H118', role: 'soft', transform: BACK_DAGGER },
  ...moved(DAGGER_HILT, FRONT_DAGGER),
  {
    d: 'M55 96 H122 L138 100 L122 104 H55',
    role: 'accent',
    transform: FRONT_DAGGER,
  },
  { d: 'M60 100 H118', role: 'soft', transform: FRONT_DAGGER },
  GROUND,
  shadow(80, 156, 64),
]

/** A small sun on Arianne's headband: a disc and four short rays. */
function sun(x: number, y: number, r: number): string {
  const reach = r + 2
  const rays = [
    [x, y - reach, 'v-3'],
    [x, y + reach, 'v3'],
    [x - reach, y, 'h-3'],
    [x + reach, y, 'h3'],
  ] as const

  return [
    circle(x, y, r),
    ...rays.map(([rx, ry, ray]) => `M${String(rx)} ${String(ry)} ${ray}`),
  ].join(' ')
}

/**
 * Arianne Martell: her headband of copper suns, in 3/4, five suns along
 * the front of the band, which The Captain of Guards (chapter 228) gives
 * her, the chapter where she greets her father at the Old Palace of
 * Sunspear. The books' alone, as her record is. The inside of the band's
 * back is hatched; the accent is the middle sun.
 */
const SUN_HEADBAND: Stroke[] = [
  { d: ellipse(80, 100, 54, 18) },
  { d: 'M26 100 V110 A54 18 0 0 0 134 110 V100' },
  { d: 'M32 96 A48 13 0 0 1 128 96', role: 'ambient' },
  {
    d: `${sun(40, 110, 4.5)} ${sun(59, 117, 4.5)} ${sun(101, 117, 4.5)} ${sun(120, 110, 4.5)}`,
    role: 'soft',
  },
  { d: sun(80, 119.5, 5.5), role: 'accent' },
  {
    d: 'M44 90 l4 -3 M56 87 l4 -3 M100 87 l4 -3 M112 90 l4 -3',
    role: 'ambient',
  },
  { d: 'M34 112 l-3 3 M126 112 l3 3', role: 'soft' },
  shadow(80, 134, 58),
]

/**
 * Gerold Dayne: his bare longsword lying on the ground with the oilstone
 * he hones it with resting on the blade, for the Darkstar who waits with
 * Princess Arianne at Shandystone and unsheathes it as he tells her that
 * her plan will not go as she hopes, in The Queenmaker (chapter 247). The
 * books' alone, as his record is. The stone's near side is hatched; the
 * accent is the oilstone's top.
 */
const OILSTONE_SWORD: Stroke[] = [
  { d: 'M16 142 L22 136 H112 V142 H22 Z' },
  { d: 'M22 139 H108', role: 'soft' },
  { d: 'M112 124 V154 M112 124 h4 v30 h-4' },
  { d: `M116 136 H140 V142 H116 ${circle(143, 139, 3)}` },
  { d: 'M120 136 l4 6 M128 136 l4 6', role: 'soft' },
  { d: 'M54 129 L74 126 L81 130 L61 133 Z', role: 'accent' },
  { d: 'M54 129 V134 L61 138 L81 135 V130 M61 133 V138' },
  { d: 'M64 137 l4 -3 M72 136 l4 -3', role: 'ambient' },
  GROUND,
  shadow(80, 156, 64),
]

/**
 * How Obara's spear lies once it has fallen: on a diagonal at full length,
 * the point to the lower right, the butt to the upper left. Laid level it
 * read as an arrow at 56 px (#2575).
 */
const LAID = 'translate(20 42) rotate(-70 60 83)'

/**
 * Obara's spear fallen on the ground, the whole head out of the earth
 * now, its point closed where the standing spear's was buried. The far
 * edge of the shaft is hatched; the accent is still the head.
 */
const LAID_SPEAR: Stroke[] = [
  {
    d: 'M58 110 L50 126 L60 156 L70 126 L62 110',
    role: 'accent',
    transform: LAID,
  },
  { d: 'M60 150 V114', role: 'soft', transform: LAID },
  { d: 'M58 110 H62 V98 H58 Z', transform: LAID },
  { d: 'M58 104 H62', role: 'soft', transform: LAID },
  { d: 'M59 98 V14 Q60 10 61 14 V98', transform: LAID },
  { d: 'M61.5 30 V90', role: 'ambient', transform: LAID },
  GROUND,
  shadow(82, 156, 66),
]

/** The fifth stage's Dorne cast (#1843), drawn by #1851. */
export const DORNE_DRAWINGS = {
  'doran-martell': WHEELED_CHAIR,
  'areo-hotah': LONGAXE,
  'trystane-martell': SWORD_BELT,
  'obara-sand': TOSSED_SPEAR,
  'nymeria-sand': HIDDEN_BLADE,
  'tyene-sand': EMBROIDERY,
  'arianne-martell': SUN_HEADBAND,
  'gerold-dayne': OILSTONE_SWORD,
} satisfies Drawings

/** The Dorne cast drawn again later in the story. */
export const dorneRedrawn: Redrawings = {
  'doran-martell': [
    // The pact he reveals to Arianne in The Princess in the Tower (chapter
    // 266), as his affiliation step has it: the books' alone. Episode 49,
    // where the filed heir step of Arianne's sets the same chapter, only
    // orders it (#1874).
    {
      episode: 49,
      chapter: 266,
      source: 'chapter',
      value: [...softened(WHEELED_CHAIR), ...CYVASSE_DRAGON],
    },
    // The chair tipped over on its back, empty, the far wheel hidden under
    // it: in "The Red Woman" (episode 51) Ellaria stabs him with a knife
    // hidden in her bracelet and pulls him out of his chair onto the floor
    // (Game of Thrones Wiki, Ellaria Sand and the episode). The show's
    // alone: the books leave him alive, so chapter 344, their last, orders
    // it. The pages put Doran on the floor, not the chair; its fall is a
    // composition. The cyvasse dragon is the books' and stays off it.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          [...CHAIR, CHAIR_BACK_HATCH],
          'translate(-42 0) rotate(93 92 120)',
        ),
        GROUND,
        shadow(80, 156, 60),
      ],
    },
  ],
  'areo-hotah': [
    // The longaxe fallen flat on the ground, the accent moved from the edge
    // to the whole blade so it reads at tile size: Tyene stabs him in the
    // back in "The Red Woman" (episode 51; Game of Thrones Wiki, the
    // episode). The show's alone: the books leave him alive, so chapter
    // 344, their last, orders it.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          [
            ...AXE_SHAFT,
            { d: 'M77 50 V6 Q114 18 104 40 Q96 50 77 50', role: 'accent' },
            ...AXE_FACE,
          ],
          'translate(0 66) rotate(-90 80 80)',
        ),
        GROUND,
        shadow(80, 156, 66),
      ],
    },
  ],
  'tyene-sand': [
    // Her show side opens here, at her gate (#2599): a stage the show
    // alone tells may sit at the episode threshold (#1683). A show reader
    // who lifts her before 63 sees the books' drawing (`drawingOf`'s
    // fallback to the first, in `project.server.ts`).
    { episode: 63, chapter: 344, source: 'episode', value: CROSSED_DAGGERS },
  ],
  'obara-sand': [
    // Her spear fallen on the ground: Euron kills her with it when he
    // takes his niece's fleet, in "Stormborn" (episode 62; Game of Thrones
    // Wiki, the episode). The show's alone (#2550): the books leave her
    // alive, so chapter 344, their last, orders it. How she dies is not
    // drawn.
    { episode: 62, chapter: 344, source: 'episode', value: LAID_SPEAR },
  ],
  'trystane-martell': [
    // His sword bare and fallen flat on the ground, the scabbard and the
    // belt gone, the whole hilt the accent: in "The Red Woman" (episode 51)
    // he draws his sword and makes ready to fight Nymeria, and Obara kills
    // him from behind with her spear aboard his ship (Game of Thrones Wiki,
    // Trystane Martell and Obara Sand). The record is the show's; The
    // Watcher (chapter 310), which the episode lists for the plot on his
    // life, only orders it, as his status step does. The blade's shape and
    // its lying on the ground are drawn by eye.
    {
      episode: 51,
      chapter: 310,
      value: [
        {
          d: `${circle(24, 134, 6)} M30 130 H46 V138 H30 Z M46 118 H52 V150 H46 Z`,
          role: 'accent',
        },
        { d: 'M34 130 l4 8 M40 130 l4 8', role: 'soft' },
        { d: 'M52 129 H134 L148 134 L134 139 H52' },
        { d: 'M56 134 H130', role: 'soft' },
        {
          d: 'M64 139 l4 -3 M84 139 l4 -3 M104 139 l4 -3 M124 139 l4 -3',
          role: 'ambient',
        },
        GROUND,
        shadow(84, 156, 62),
      ],
    },
  ],
}
