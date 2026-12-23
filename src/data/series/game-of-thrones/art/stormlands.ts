import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import {
  circle,
  dots,
  ellipse,
  polygon,
  SEA,
  shadow,
} from '~/lib/svg/primitives'

/**
 * One of the two shorter swords Ice is forged into, lying flat: the
 * pommel, the wrapped grip, the crossguard and the blade, the ripple down
 * its near face in the accent and its far face hatched. Eddard's stage
 * after Ice is melted lays two of them side by side; Brienne's lays down
 * the one Jaime gives her.
 */
export const REFORGED: Stroke[] = [
  { d: 'M17 0 L22 -6 L29 -4 V4 L22 6 Z' },
  { d: circle(23, 0, 2), role: 'soft' },
  { d: 'M29 -3 H49 V3 H29 Z' },
  { d: 'M32 -3 l4 6 M38 -3 l4 6 M44 -3 l4 6', role: 'soft' },
  { d: 'M47 -15 L53 -15 L57 -7 L62 0 L57 7 L53 15 H47 Q53 0 47 -15 Z' },
  { d: 'M57 -7 L122 -6 L144 0 L122 6 L57 7' },
  { d: 'M64 0 q5 -6 10 0 t10 0 t10 0 t10 0 t10 0 t10 0', role: 'accent' },
  { d: 'M124 0 H138', role: 'soft' },
  { d: 'M72 4 l4 2 M92 4 l4 2 M112 4 l4 2', role: 'ambient' },
]

/**
 * Stannis's sword stood on its point: the round pommel, the wrapped grip,
 * the crossguard in 3/4 and the blade with its fuller, the far face
 * hatched. Shared by his first drawing and his crown.
 */
const STANNIS_SWORD: Stroke[] = [
  { d: circle(80, 22, 6) },
  { d: 'M76 28 H84 V54 H76 Z' },
  { d: 'M76 35 L84 39 M76 42 L84 46 M76 49 L84 53', role: 'soft' },
  { d: 'M50 56 Q80 52 110 56 L108 62 Q80 58 52 62 Z' },
  { d: 'M72 61 V132 L80 150 L88 132 V61' },
  {
    d: 'M83 72 l4 -3 M83 88 l4 -3 M83 104 l4 -3 M83 120 l4 -3',
    role: 'ambient',
  },
]

/** The blade's fuller, the accent once the fire on it is gone. */
const FULLER = 'M80 64 V144'

/**
 * Stannis Baratheon: the sword he pulls burning from the statue of the
 * Mother as the Seven burn on Dragonstone, the sword Melisandre names
 * Lightbringer, in "The North Remembers" (episode 11) and in Davos I
 * (chapter 84). The accent is the fire running up both edges of the blade;
 * sparks hang round it.
 */
const LIGHTBRINGER: Stroke[] = [
  ...STANNIS_SWORD,
  { d: FULLER, role: 'soft' },
  {
    d: 'M73 135 C31 114 62 92 34 65 Q56 70 61 91 Q68 78 65 67 Q76 81 69 102 Q58 91 57 87 Q59 111 72 116 M87 135 C109 118 95 102 117 88 Q112 100 117 106 C144 70 106 62 125 28 Q102 47 118 76 Q105 73 100 65 Q91 72 97 87 L88 79',
    role: 'accent',
  },
  {
    d: 'M45 109 Q28 100 32 86 Q42 90 45 109 M128 94 Q141 80 134 69 Q135 82 128 94',
  },
  {
    d: dots([
      [29, 56],
      [47, 42],
      [138, 54],
      [127, 116],
    ]),
    role: 'ambient',
  },
  shadow(80, 156, 37),
]

/**
 * A crown of red gold whose points are shaped as flames, the crown of
 * Stannis and his queen, in 3/4 with its far rim lighter, set on the
 * ground at the origin.
 */
const FLAME_CROWN: Stroke[] = [
  {
    d: 'M-22 -6 Q-25 -16 -16 -26 Q-18 -16 -9 -4 Q-9 -20 0 -30 Q0 -18 9 -4 Q18 -16 16 -26 Q25 -16 22 -6',
  },
  { d: 'M-22 -6 Q0 2 22 -6 V2 Q0 10 -22 2 Z' },
  { d: 'M-22 -6 Q0 -12 22 -6', role: 'soft' },
  { d: 'M12 0 l4 -3 M4 2 l4 -3', role: 'ambient' },
]

/**
 * Melisandre's choker of red gold, a deep stiff band in 3/4, its far side
 * hidden by the throat it closes round, an open lattice, and the
 * great oval ruby set at its front, its flat top facet drawn inside it.
 */
const CHOKER: Stroke[] = [
  { d: 'M36 72 Q80 93 124 72 L120 98 L100 105 M60 105 L40 98 L36 72' },
  { d: 'M37 78 L49 100 L58 81 L65 96 M123 78 L111 100 L102 81 L95 96' },
  { d: 'M42 93 L50 78 M118 93 L110 78', role: 'soft' },
  { d: ellipse(80, 108, 20, 25), role: 'accent' },
  { d: polygon(80, 108, 12, 8), role: 'soft' },
  { d: 'M80 83 V96 M80 120 V133 M60 108 H68 M92 108 H100', role: 'soft' },
  { d: 'M113 96 l6 -6 M115 88 l6 -6', role: 'ambient' },
]

/**
 * A jeweller's stand at the height of a throat: a neck drawn in at the
 * middle and cut flat at the top, the shoulders flaring to a flat base,
 * its far side hatched.
 */
const THROAT_STAND: Stroke[] = [
  { d: 'M42 75 Q58 47 49 28 M118 75 Q102 47 111 28' },
  { d: ellipse(80, 28, 31, 8), role: 'soft' },
  {
    d: 'M46 101 Q44 115 26 123 Q12 130 10 148 H150 Q148 130 134 123 Q116 115 114 101',
  },
  { d: 'M22 138 Q40 137 59 125 M138 138 Q120 137 101 125', role: 'soft' },
  {
    d: 'M99 49 l8 -6 M100 59 l8 -6 M102 69 l8 -6 M127 130 l5 -4',
    role: 'ambient',
  },
]

/**
 * Melisandre: her choker, the great ruby at her throat she is never seen
 * without, from "The North Remembers" (episode 11) and the prologue
 * (chapter 74), closed round a stand at a throat's height. The ruby is the
 * accent.
 */
const MELISANDRE_CHOKER: Stroke[] = [
  ...THROAT_STAND,
  ...CHOKER,
  shadow(80, 148, 58),
]

/**
 * The choker taken off and laid flat, the band seen almost edge on, the
 * ruby at its front in the accent. Her two show stages lay it down.
 */
const CHOKER_LAID: Stroke[] = [
  {
    d: 'M12 109 C12 80 109 80 109 109 L105 126 Q102 137 77 140 M46 140 Q17 137 16 126 L12 109',
  },
  { d: 'M12 109 Q15 123 45 124 M76 124 Q106 123 109 109' },
  { d: 'M18 115 Q57 94 103 115', role: 'soft' },
  { d: 'M17 116 L29 134 L36 123 L42 134 M104 116 L92 134 L85 123 L79 134' },
  { d: ellipse(60, 132, 17, 14), role: 'accent' },
  { d: polygon(60, 132, 9, 8), role: 'soft' },
  { d: 'M96 133 l6 -8 M99 122 l5 -6', role: 'ambient' },
]

/**
 * Davos Seaworth: the leather pouch on its cord that holds the finger
 * bones Stannis took from him, open on the table with two of the bones
 * fallen out in the accent. He wears it from the prologue (chapter 74),
 * and tells Melisandre what is in it in "Garden of Bones" (episode 14).
 */
const BONE_POUCH: Stroke[] = [
  { d: 'M37 69 Q20 38 44 43 Q56 28 70 42 Q98 34 86 69' },
  { d: 'M33 48 Q56 61 90 47' },
  { d: 'M37 69 Q61 77 86 69 L87 78 Q63 86 36 78 Z' },
  { d: 'M36 78 C31 95 5 109 21 138 Q42 158 85 144 C113 134 95 95 87 78' },
  { d: 'M87 73 C147 10 158 85 117 99 Q101 104 95 96' },
  { d: 'M90 77 C145 22 147 81 115 93', role: 'soft' },
  {
    d: 'M45 84 Q25 111 33 131 M58 85 Q48 104 53 117 M75 83 Q91 104 78 139 M45 45 L50 62 M72 49 L66 68',
    role: 'soft',
  },
  {
    d: 'M100 149 Q96 141 105 139 L127 130 Q134 121 139 129 Q149 133 141 140 Q138 145 130 141 L111 149 Q106 160 100 149 Z M109 111 Q112 102 119 109 L134 111 Q144 105 145 115 Q147 124 136 121 L118 118 Q106 123 109 111 Z',
    role: 'accent',
  },
  { d: 'M87 112 l8 -5 M88 123 l8 -5 M86 134 l8 -5', role: 'ambient' },
  shadow(77, 161, 62),
]

/** A chain link as `[x, y, angle]`: its centre, and its turn in degrees. */
type Link = [number, number, number]

/** One decimal, as the helpers in `~/lib/svg/primitives` write them. */
const tenth = (value: number): string => String(Math.round(value * 10) / 10)

/** Each link as an ellipse of these radii, turned along the chain. */
function links(at: Link[], rx: number, ry: number): string {
  return at
    .map(([x, y, angle]) => {
      const dx = rx * Math.cos((angle * Math.PI) / 180)
      const dy = rx * Math.sin((angle * Math.PI) / 180)
      const from = `${tenth(x - dx)} ${tenth(y - dy)}`
      const arc = `A${tenth(rx)} ${tenth(ry)} ${String(angle)} 1 0`
      return `M${from} ${arc} ${tenth(x + dx)} ${tenth(y + dy)} ${arc} ${from}`
    })
    .join(' ')
}

/** Cressen's chain lying slack: the links turned flat, every other one. */
const CHAIN_FLAT: Link[] = [
  [20, 146, 15],
  [41, 151, 8],
  [62, 152, 1],
  [83, 151, -6],
  [104, 148, -15],
  [124, 140, -37],
  [130, 122, 69],
  [93, 108, -3],
  [72, 111, -13],
  [53, 119, -52],
  [58, 135, 21],
  [79, 134, -11],
]

/** The links between them, seen edge on. */
const CHAIN_ON_EDGE: Link[] = [
  [30, 149, 13],
  [51, 152, 4],
  [73, 152, -3],
  [94, 150, -10],
  [115, 144, -21],
  [131, 132, -71],
  [124, 114, 37],
  [104, 108, 3],
  [83, 109, -7],
  [62, 114, -24],
  [50, 129, 72],
  [69, 136, -4],
]

/** The one flat link at the top of the heap that takes the accent. */
const CHAIN_LINK: Link = [114, 109, 16]

/**
 * Cressen: the maester's chain he leaves on the stone floor of the
 * Painted Table's chamber, slack in a heap, its links of mixed metals and
 * the dark iron ones hatched. He dies there of his own poison in "The
 * North Remembers" (episode 11) and in the prologue (chapter 74), the
 * scenes his record opens on. The links lie as a chain's do, each one
 * turned flat between two seen edge on; the accent is one link.
 */
const FALLEN_CHAIN: Stroke[] = [
  { d: links(CHAIN_FLAT, 7.5, 4.5) },
  { d: links([...CHAIN_FLAT, CHAIN_LINK], 4, 1.6), role: 'soft' },
  { d: links(CHAIN_ON_EDGE, 7, 1.4) },
  { d: links([CHAIN_LINK], 7.5, 4.5), role: 'accent' },
  {
    d: 'M37 154 l3 -5 M42 154 l3 -5 M100 151 l3 -5 M105 151 l3 -5 M49 122 l3 -5 M54 122 l3 -5',
    role: 'ambient',
  },
  shadow(78, 162, 64),
]

/**
 * Stannis's letter as his scribe reads it out: a sheet curling at both
 * ends, the lines of writing left as soft rules, and a round wax seal
 * hanging from it on a ribbon.
 */
const LETTER_SHEET: Stroke[] = [
  { d: 'M42 40 H118 V134 H42 Z' },
  {
    d: 'M42 40 Q34 34 42 28 Q50 30 50 40 M118 134 Q126 140 118 146 Q110 144 110 134',
  },
  {
    d: 'M54 56 H106 M54 68 H100 M54 80 H106 M54 92 H96 M54 104 H104',
    role: 'soft',
  },
  { d: 'M100 112 l6 -3 M100 122 l6 -3', role: 'ambient' },
]

/**
 * Matthos Seaworth: the letter he has written for Stannis, naming
 * Joffrey a bastard, which he reads out at the Painted Table in "The North
 * Remembers" (episode 11). The accent is the seal hanging from it.
 */
const MATTHOS_LETTER: Stroke[] = [
  ...LETTER_SHEET,
  { d: 'M80 134 V148', role: 'soft' },
  { d: circle(80, 154, 7), role: 'accent' },
  shadow(80, 172, 40),
]

/**
 * Salladhor Saan: one of his Lysene war galleys under sail, the hull
 * side on with its beak at the bow, the far side of the hull hatched, its
 * banks of oars in the water. He lends Stannis thirty of them in "The
 * Night Lands" (episode 12) and in Davos I (chapter 84). The accent is the
 * sail.
 */
const GALLEY: Stroke[] = [
  { d: 'M20 132 L30 146 H124 Q138 140 146 124 L130 128 H34 Z' },
  { d: 'M30 146 L14 150', role: 'soft' },
  { d: 'M78 128 V30 M60 40 H96' },
  { d: 'M60 40 Q54 80 60 112 H96 Q102 80 96 40', role: 'accent' },
  { d: 'M78 30 L94 24 L78 20', role: 'soft' },
  {
    d: 'M40 140 L32 160 M54 142 L46 162 M68 142 L60 162 M82 142 L74 162 M96 142 L88 162 M110 140 L102 160',
    role: 'soft',
  },
  { d: 'M50 136 l5 -4 M80 136 l5 -4 M110 136 l5 -4', role: 'ambient' },
  { d: 'M130 128 Q138 118 132 108', role: 'soft' },
  ...SEA,
]

/**
 * Three glass jars on a shelf, each with its lid and the murky line of
 * what it holds; the far side of each is hatched. The middle jar's line is
 * the accent.
 */
const JAR_SHELF: Stroke = { d: 'M14 146 H146 M14 152 H146', role: 'ambient' }
const JARS: Stroke[] = [
  { d: 'M28 146 V104 Q28 98 34 98 H56 Q62 98 62 104 V146' },
  { d: 'M30 98 V92 H60 V98', role: 'soft' },
  { d: 'M64 146 V82 Q64 74 72 74 H96 Q104 74 104 82 V146' },
  { d: 'M66 74 V66 H102 V74' },
  { d: 'M106 146 V112 Q106 106 112 106 H128 Q134 106 134 112 V146' },
  { d: 'M108 106 V100 H132 V106', role: 'soft' },
  { d: 'M64 96 Q74 92 84 96 Q94 100 104 96', role: 'accent' },
  { d: 'M28 116 Q45 112 62 116 M106 122 Q120 118 134 122', role: 'soft' },
  {
    d: 'M54 110 l5 -4 M96 92 l5 -4 M96 112 l5 -4 M126 120 l5 -4',
    role: 'ambient',
  },
  JAR_SHELF,
]

/**
 * Selyse Baratheon: the glass jars in her chamber that keep her three
 * stillborn sons, which she shows Stannis in "Kissed by Fire" (episode 25),
 * the show's alone; the drawing serves both media, as the show is its
 * reference.
 */
const SELYSE_JARS: Stroke[] = [...JARS, shadow(80, 160, 60)]

/**
 * An open book in 3/4: the two pages curving up from the spine, the
 * lines of text left as soft rules, the boards beneath and their far edge
 * hatched, and a ribbon marker hanging from the spine.
 */
const OPEN_BOOK: Stroke[] = [
  {
    d: 'M80 96 Q56 84 24 92 L20 130 Q52 124 80 136 Q108 124 140 130 L136 92 Q104 84 80 96 Z',
  },
  { d: 'M80 96 V136', role: 'soft' },
  { d: 'M20 130 L18 136 Q52 130 80 142 Q108 130 142 136 L140 130' },
  {
    d: 'M32 102 Q50 98 70 104 M32 112 Q50 108 70 114 M90 104 Q110 98 128 102 M90 114 Q110 108 128 112',
    role: 'soft',
  },
  { d: 'M80 142 Q84 152 80 162 L84 158 L86 164', role: 'accent' },
  { d: 'M110 136 l5 -3 M124 136 l5 -3', role: 'ambient' },
]

/**
 * Shireen Baratheon: the book of Aegon the Conqueror's wars that she
 * brings Davos in the dungeon, and teaches him to read from, in "Kissed by
 * Fire" (episode 25). The accent is its ribbon.
 */
const SHIREEN_BOOK: Stroke[] = [...OPEN_BOOK, shadow(80, 160, 58)]

/**
 * A breastplate of plate in 3/4 on an armour stand: the gorget, the two
 * pauldrons, the ridge down its front and the lames of the fauld, the far
 * side hatched. The accent is the breastplate itself.
 */
const BREASTPLATE: Stroke[] = [
  { d: 'M57 24 Q80 33 103 24 L106 41 L80 54 L54 41 Z' },
  { d: 'M55 33 Q80 47 105 33', role: 'soft' },
  {
    d: 'M54 41 L80 54 L106 41 L117 55 Q105 70 113 86 Q104 110 104 119 L80 130 L56 119 Q56 110 47 86 Q55 70 43 55 Z',
    role: 'accent',
  },
  {
    d: 'M43 55 Q41 42 54 41 C31 30 16 49 12 67 Q31 72 48 62 M117 55 Q119 42 106 41 C129 30 144 49 148 67 Q129 72 112 62',
  },
  { d: 'M16 68 L14 85 Q32 89 48 76 M144 68 L146 85 Q128 89 112 76' },
  { d: 'M17 76 Q31 80 47 69 M143 76 Q129 80 113 69', role: 'soft' },
  { d: 'M80 54 L75 97 L80 130 L85 97 Z' },
  {
    d: 'M50 72 Q64 91 75 97 M110 72 Q96 91 85 97 M55 94 L72 109 M105 94 L88 109',
    role: 'soft',
  },
  { d: 'M56 119 L46 141 L80 150 L114 141 L104 119' },
  { d: 'M51 130 L80 140 L109 130', role: 'soft' },
  {
    d: 'M121 56 l9 -8 M129 61 l8 -7 M98 84 l8 -7 M97 92 l9 -8',
    role: 'ambient',
  },
  { d: 'M80 150 V158 M59 158 H101' },
  shadow(80, 165, 42),
]

/**
 * Brienne of Tarth: her plate, the deep blue armour she wins Renly's
 * tourney in and takes off her helm in, in "What Is Dead May Never Die"
 * (episode 13) and in Catelyn II (chapter 96).
 */
const BRIENNE_PLATE: Stroke[] = BREASTPLATE

/**
 * The stand Brienne's plate and then the gown hung on, empty: its round
 * head, the shoulder yoke, the post and its feet, the post's far side
 * hatched. The accent is the yoke, where her plate hung.
 */
const STAND_HEAD: Stroke[] = [
  { d: ellipse(80, 28, 12, 6) },
  { d: 'M68 28 Q70 40 74 43 H86 Q90 40 92 28' },
]

/** The yoke left bare in King's Landing in episode 31. */
const EMPTY_STAND: Stroke[] = [
  ...STAND_HEAD,
  {
    d: 'M74 43 Q56 48 32 51 Q18 53 16 75 L27 82 Q32 66 53 65 L80 71 L107 65 Q128 66 133 82 L144 75 Q142 53 128 51 Q104 48 86 43 Z',
    role: 'accent',
  },
  { d: 'M26 70 Q32 55 65 56 L80 61 L95 56 Q128 55 134 70', role: 'soft' },
  { d: 'M74 70 V125 H86 V70' },
  { d: 'M79 76 V118', role: 'soft' },
  { d: 'M70 125 H90 V134 H70 Z' },
  {
    d: 'M70 134 Q61 147 36 148 L30 156 Q63 158 76 147 L76 162 H84 V147 Q97 158 130 156 L124 148 Q99 147 90 134',
  },
  { d: 'M81 91 l5 -4 M81 102 l5 -4 M81 113 l5 -4', role: 'ambient' },
  shadow(80, 170, 53),
]

/**
 * The gown Brienne is made to wear at Harrenhal, on the same stand as her
 * plate: broad at the shoulders, long sleeves, a full skirt to the floor,
 * the far side hatched. The accent is the fur along its neckline.
 */
const HARRENHAL_GOWN: Stroke[] = [
  ...STAND_HEAD,
  {
    d: 'M74 43 L50 49 Q25 49 24 72 L16 115 L34 112 L49 74 L61 103 Q43 120 31 155 Q54 164 80 160 Q106 164 129 155 Q117 120 99 103 L111 74 L126 112 L144 115 L136 72 Q135 49 110 49 L86 43',
  },
  {
    d: 'M50 49 Q52 63 64 58 Q68 70 80 63 Q92 70 96 58 Q108 63 110 49 M55 49 Q80 60 105 49',
    role: 'accent',
  },
  {
    d: 'M46 57 Q35 65 32 85 M114 57 Q125 65 128 85 M20 103 L38 100 M122 100 L140 103',
    role: 'soft',
  },
  { d: 'M58 95 Q80 102 102 95 M61 103 Q80 110 99 103' },
  {
    d: 'M61 69 L71 96 M99 69 L89 96 M66 109 Q52 136 50 158 M76 111 L70 153 M94 109 Q108 136 110 158 M84 111 L90 153',
    role: 'soft',
  },
  { d: 'M111 128 l5 -3 M116 139 l6 -4 M119 150 l7 -4', role: 'ambient' },
  shadow(80, 170, 55),
]

/**
 * A folded cloak of many colours, the stripes of King Renly's Rainbow
 * Guard across its folds, lying on the ground; the stripes are the accent.
 */
const RAINBOW_CLOAK: Stroke[] = [
  {
    d: 'M24 89 Q30 74 52 68 L81 45 Q105 44 131 66 L146 109 Q148 126 124 136 L66 154 L19 131 Q8 119 24 89 Z',
  },
  { d: 'M24 89 Q38 109 69 117 Q104 110 146 109' },
  { d: 'M69 117 Q56 129 66 154 M65 138 Q104 123 135 121 Q148 119 146 109' },
  {
    d: 'M75 127 Q100 117 124 116 M80 142 Q108 130 127 129 M20 115 Q27 128 53 131',
    role: 'soft',
  },
  { d: 'M52 68 Q69 80 96 74 Q113 67 113 55' },
  {
    d: 'M34 79 Q49 97 82 114 M44 73 Q64 94 99 111 M72 78 Q90 95 114 110 M90 76 Q108 92 130 108 M105 69 Q121 85 143 101',
    role: 'accent',
  },
  { d: 'M63 61 Q87 74 103 51 M25 101 Q37 115 56 119', role: 'soft' },
  { d: 'M30 136 l9 -3 M41 140 l9 -3 M52 146 l7 -3', role: 'ambient' },
  shadow(80, 164, 58),
]

/**
 * A gown on a dressmaker's form: the round neck of the form, the
 * bodice cut low between bare shoulders, the waist drawn in and the skirt
 * falling to the floor in folds, its far side hatched.
 */
const GOWN: Stroke[] = [
  { d: ellipse(80, 43, 10, 5), role: 'soft' },
  {
    d: 'M70 43 L68 52 Q48 53 37 64 L53 71 L68 100 M90 43 L92 52 Q112 53 123 64 L107 71 L92 100',
  },
  {
    d: 'M37 64 Q64 56 80 96 Q96 56 123 64 M51 67 Q63 73 73 93 M109 67 Q97 73 87 93',
    role: 'accent',
  },
  { d: 'M68 100 Q80 106 92 100 L96 92 Q80 99 64 92 Z' },
  {
    d: 'M68 100 C51 112 57 136 19 153 Q42 166 62 156 Q77 166 98 156 Q122 164 141 153 C103 136 109 112 92 100',
  },
  {
    d: 'M71 104 Q66 141 42 155 M76 106 Q76 133 62 156 M84 106 Q84 133 98 156 M89 104 Q94 141 118 155',
    role: 'soft',
  },
  { d: 'M68 52 Q68 62 59 66 M92 52 Q92 62 101 66', role: 'soft' },
  { d: 'M101 137 l6 -4 M106 145 l7 -5 M112 152 l8 -5', role: 'ambient' },
  shadow(80, 170, 56),
]

/**
 * Margaery Tyrell: her gown, cut low and bare at the shoulders, the dress
 * she is shown to the court in as Renly's young queen in "What Is Dead May
 * Never Die" (episode 13) and in Catelyn II (chapter 96). The neckline is
 * the accent.
 */
const MARGAERY_GOWN: Stroke[] = GOWN

/**
 * A queen's small crown of antlers with roses wound through them, at the
 * origin: the band in 3/4, its far rim lighter.
 */
const ROSE =
  'm-4 0 q-2 -3 1 -3 q1 -4 4 -1 q4 -1 3 3 q3 3 -1 4 q-2 3 -4 0 q-4 1 -3 -3 Z m2 0 q0 -3 3 -1 q1 3 -2 2'
const ROSES = `M-7 -9 ${ROSE} M7 -9 ${ROSE}`
const ROSES_SOFT: Stroke = { d: ROSES, role: 'soft' }
const ROSE_CROWN: Stroke[] = [
  { d: 'M-16 -2 Q0 4 16 -2 V4 Q0 10 -16 4 Z M-15 2 Q0 7 15 2' },
  { d: 'M-16 -2 Q0 -8 16 -2', role: 'soft' },
  {
    d: 'M-12 -4 Q-20 -13 -18 -23 M-17 -15 L-12 -21 M-15 -9 L-23 -14 M-12 -4 L-10 -7 M12 -4 L10 -7 M0 -5 V-22 M0 -16 L-5 -20 M0 -19 L5 -23 M12 -4 Q20 -13 18 -23 M17 -15 L12 -21 M15 -9 L23 -14',
  },
  ROSES_SOFT,
]

/**
 * A golden chalice with seven faces, the bowl deep and faceted, a jewel
 * set in each face, the knop on its stem and its broad foot; the far faces
 * hatched. The accent is the rim.
 */
const CHALICE: Stroke[] = [
  { d: ellipse(80, 40, 34, 8), role: 'accent' },
  { d: 'M46 40 Q48 84 70 100 H90 Q112 84 114 40' },
  { d: 'M60 46 Q62 80 72 98 M80 48 V100 M100 46 Q98 80 88 98', role: 'soft' },
  {
    d: dots([
      [56, 60],
      [70, 64],
      [90, 64],
      [104, 60],
    ]),
    role: 'soft',
  },
  { d: 'M74 100 V132 M86 100 V132' },
  { d: ellipse(80, 114, 9, 4) },
  { d: 'M74 132 Q54 136 48 144 Q80 154 112 144 Q106 136 86 132' },
  { d: 'M104 54 l6 -3 M104 70 l5 -3 M98 86 l5 -3', role: 'ambient' },
]

/**
 * Mace Tyrell: the seven-faced golden chalice he gives Joffrey at the
 * wedding, in "The Lion and the Rose" (episode 32) and in Sansa IV of A
 * Storm of Swords (chapter 203).
 */
const MACE_CHALICE: Stroke[] = [...CHALICE, shadow(80, 152, 34)]

/**
 * A leather riding glove stood on its flared cuff, fingers up, the thumb
 * out to one side, the seams soft and the far side hatched. The accent is
 * the cuff.
 */
const GLOVE: Stroke[] = [
  {
    d: 'M58 104 L56 58 Q56 50 62 50 Q68 50 68 58 L69 46 Q70 38 76 38 Q82 38 82 46 L83 44 Q84 36 90 36 Q96 38 95 46 L96 56 Q98 50 103 52 Q108 54 106 62 L104 104',
  },
  { d: 'M58 104 Q44 90 36 94 Q32 100 40 108 Q50 116 58 116' },
  { d: 'M68 58 V82 M82 46 V82 M95 46 V82', role: 'soft' },
  {
    d: 'M58 104 L52 138 Q80 148 110 138 L104 104 Q80 112 58 104 Z',
    role: 'accent',
  },
  { d: 'M56 124 Q80 132 106 124', role: 'soft' },
  { d: 'M96 70 l5 -3 M98 88 l5 -3 M100 118 l5 -3', role: 'ambient' },
  shadow(80, 148, 34),
]

/**
 * Cortnay Penrose: the glove he throws down at Stannis at the parley
 * under Storm's End, challenging him to single combat, in Davos II
 * (chapter 116), the record the books' alone.
 */
const CORTNAY_GLOVE: Stroke[] = GLOVE

/** Ground, as a dashed line. */
const GROUND: Stroke = { d: 'M14 156 H146', role: 'ambient', dashed: true }

/**
 * A torch stood upright: the haft, its grain soft and its far side
 * hatched, the head wrapped in two bands, and the flame in the accent with
 * a smaller tongue inside it and sparks above.
 */
const TORCH_UPRIGHT: Stroke[] = [
  { d: 'M74 74 L77 148 Q80 152 83 148 L86 74' },
  { d: 'M79 84 Q81 110 79 140', role: 'soft' },
  { d: 'M68 56 Q80 51 92 56 V74 Q80 79 68 74 Z' },
  { d: 'M68 62 Q80 67 92 62 M68 68 Q80 73 92 68', role: 'soft' },
  {
    d: 'M70 54 Q58 42 66 26 Q69 35 73 34 Q70 18 80 6 Q88 20 86 30 Q90 26 93 20 Q104 38 90 54',
    role: 'accent',
  },
  { d: 'M77 52 Q71 44 78 34 Q86 44 83 52', role: 'soft' },
  {
    d: 'M88 60 l3 -2 M87 92 l3 -2 M86 110 l3 -2 M85 128 l3 -2',
    role: 'ambient',
  },
  {
    d: dots([
      [56, 22],
      [104, 14],
      [100, 46],
    ]),
    role: 'ambient',
  },
]

/**
 * Axell Florent: the torch he carries down to the cells of Dragonstone and
 * takes away again, leaving his brother Alester in the dark, when he brings
 * Davos before the king in Davos IV (chapter 180); the same chapter has him
 * claim to see Stannis's victory in the flames. The record is the books'
 * alone. The torch leans as he carries it; the flame is the accent.
 */
const AXELL_TORCH: Stroke[] = [
  ...moved(TORCH_UPRIGHT, 'rotate(16 80 100)'),
  shadow(80, 176, 24),
]

/**
 * A leech lying on the ground (#1667): fat at its head end, where the
 * sucker is, tapering and curled at its tail, drawn about its middle.
 */
const LEECH_BODY =
  'M-24 -2 Q-24 -12 -12 -12 Q6 -12 18 -4 Q28 2 30 10 Q22 4 12 4 Q-2 6 -14 6 Q-24 6 -24 -2 Z'
const LEECH_MARKS: Stroke = {
  d: 'M-20 -3 a3 2.5 0 1 0 0.1 0 M-4 -8 Q6 -6 14 -1',
  role: 'soft',
}
const LEECH: Stroke[] = [{ d: LEECH_BODY }, LEECH_MARKS]

/**
 * A brazier on three legs: the bowl in 3/4 with its rim, the coals heaped
 * in it, two flames rising, and the far side hatched.
 */
const BRAZIER: Stroke[] = [
  { d: ellipse(122, 92, 22, 6) },
  { d: 'M100 92 Q102 110 122 115 Q142 110 144 92' },
  { d: 'M108 110 L102 150 M136 110 L142 150 M122 115 V152' },
  { d: 'M104 90 q4 -5 7 0 t7 0 t7 0 t7 0 t7 0', role: 'soft' },
  {
    d: 'M112 88 q-5 -10 1 -20 q2 6 5 4 q5 9 -1 16 M128 88 q-5 -14 3 -26 q3 9 6 5 q6 12 -2 21',
    role: 'soft',
  },
  { d: 'M136 100 l4 -3 M132 107 l4 -3', role: 'ambient' },
]

/**
 * Edric Storm: the three leeches fat with his blood that Stannis throws
 * into the brazier one at a time, naming the three false kings, in Davos IV
 * (chapter 180), the chapter where Melisandre asks for the boy himself to
 * burn. The record is the books' alone (the show gives the leeches to
 * Gendry). The leeches lie large in the foreground, the brazier smaller
 * behind them (#1667); the nearest is the accent.
 */
const EDRIC_LEECHES: Stroke[] = [
  ...moved(BRAZIER, 'translate(124 150) scale(0.62) translate(-122 -150)'),
  ...moved(
    [{ d: LEECH_BODY, role: 'accent' }, LEECH_MARKS],
    'translate(32 144) scale(0.95)',
  ),
  ...moved(LEECH, 'translate(84 146) scale(-0.9 0.9)'),
  ...moved(LEECH, 'translate(60 126) scale(0.8)'),
  { d: 'M8 152 H152', role: 'ambient', dashed: true },
]

/**
 * The circle of flowers round the fox's head, one flower left out where
 * its chin pokes through.
 */
const FLOWER_RING = `${circle(120, 72, 3)} ${circle(113, 91.3, 3)} ${circle(67, 91.3, 3)} ${circle(60, 72, 3)} ${circle(62.8, 59.3, 3)} ${circle(90, 42, 3)} ${circle(117.2, 59.3, 3)}`

/**
 * A banner of House Florent as the books blazon it: the fox's head, with
 * no face, its chin poking through a circle of flowers. The far fold is
 * hatched; the flowers are the accent.
 */
const FLORENT_CLOTH: Stroke[] = [
  {
    d: 'M44 30 Q70 22 96 30 Q118 36 136 30 L134 118 Q114 124 94 118 Q70 110 44 118',
  },
  { d: 'M124 36 Q120 76 124 120', role: 'soft' },
  { d: 'M127 50 l5 -3 M127 72 l5 -3 M127 94 l5 -3', role: 'ambient' },
  { d: FLOWER_RING, role: 'accent' },
  {
    d: 'M90 104 L78 88 L64 84 L71 74 L68 46 L83 60 H97 L112 46 L109 74 L116 84 L102 88 Z',
  },
  {
    d: 'M72 54 L80 62 M108 54 L100 62 M71 74 L80 80 M109 74 L100 80',
    role: 'soft',
  },
]

/**
 * Alester Florent: the banner of his house flying from its staff, the
 * red-gold fox whose snout pokes through a circle of lapis lazuli flowers,
 * for the lord of Brightwater and Stannis's Hand, whose letter offering
 * peace to Tywin to win the castle back sends him to the cells in Davos III
 * (chapter 169); his record opens in Davos IV (chapter 180). The books'
 * alone. Nothing in either chapter is his own, so his house's arms stand
 * in.
 */
const FLORENT_BANNER: Stroke[] = [
  { d: `${circle(40, 16, 4)} M40 20 V150` },
  ...FLORENT_CLOTH,
  shadow(40, 156, 18),
]

/**
 * The banner of House Seaworth flying from its staff, swallow-tailed: a
 * ship whose sail bears an onion, the onion in the accent and the far
 * fold hatched.
 */
const SEAWORTH_BANNER: Stroke[] = [
  { d: 'M128 19 V155 M135 19 V155' },
  { d: circle(131.5, 14, 6) },
  {
    d: 'M128 31 Q107 20 74 28 Q40 37 9 25 L23 71 L9 123 Q40 134 75 124 Q107 115 128 124 Z',
  },
  { d: 'M35 32 Q45 76 33 126 M118 31 Q112 67 119 120', role: 'soft' },
  { d: 'M43 94 Q76 103 111 90 Q104 108 93 111 L59 114 Z' },
  { d: 'M56 104 Q80 109 100 101', role: 'soft' },
  { d: 'M78 97 V89 M78 40 V32 M52 40 H105' },
  { d: 'M54 40 Q43 63 53 89 Q80 83 102 89 Q93 66 103 40' },
  {
    d: 'M77 46 C78 55 56 60 62 74 C68 87 96 81 90 66 Q88 60 77 54 L82 45 M72 60 Q61 77 76 81 M76 81 l-4 5 M80 81 l3 5',
    role: 'accent',
  },
  {
    d: 'M22 45 l9 -4 M26 55 l7 -3 M22 105 l8 -4 M20 116 l8 -4',
    role: 'ambient',
  },
  shadow(125, 161, 24),
]

/**
 * The stormlands cast of the second season (#1464), keyed by record id:
 * Stannis's court on Dragonstone, Renly's at Bitterbridge and Storm's End;
 * and the third stage's Dragonstone cast (#1648).
 */
export const STORMLANDS_DRAWINGS = {
  'stannis-baratheon': LIGHTBRINGER,
  'melisandre': MELISANDRE_CHOKER,
  'davos-seaworth': BONE_POUCH,
  'cressen': FALLEN_CHAIN,
  'matthos-seaworth': MATTHOS_LETTER,
  'salladhor-saan': GALLEY,
  'selyse-baratheon': SELYSE_JARS,
  'shireen-baratheon': SHIREEN_BOOK,
  'brienne-of-tarth': BRIENNE_PLATE,
  'margaery-tyrell': MARGAERY_GOWN,
  'mace-tyrell': MACE_CHALICE,
  'cortnay-penrose': CORTNAY_GLOVE,
  'axell-florent': AXELL_TORCH,
  'alester-florent': FLORENT_BANNER,
  'edric-storm': EDRIC_LEECHES,
} satisfies Drawings

/** The stormlands cast drawn again later in the story. */
export const stormlandsRedrawn: Redrawings = {
  'stannis-baratheon': [
    // The crown of red gold with its flame-shaped points set at the
    // sword's foot: the book's king wears it at the parley, Catelyn III
    // (chapter 105). The show's Stannis never wears a crown, so the stage
    // is the book's alone and episode 14, the show's parley, only orders
    // it (owner, 2026-11-15: a crown is a costume).
    {
      episode: 14,
      chapter: 105,
      source: 'chapter',
      value: [
        ...LIGHTBRINGER,
        ...moved(FLAME_CROWN, 'translate(126 150)'),
        shadow(126, 156, 26),
      ],
    },
    // The sword fallen flat, the fire gone from it and the fuller taking
    // the accent: Brienne executes him in the woods after the battle at
    // Winterfell in "Mother's Mercy" (episode 50). The show's alone (the
    // books leave him alive); chapter 344, the last, orders it.
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          [...STANNIS_SWORD, { d: FULLER, role: 'accent' }],
          'translate(0 54) rotate(-90 80 85)',
        ),
        GROUND,
      ],
    },
  ],
  'melisandre': [
    // A shadow in a man's shape rising behind the choker, hatched through,
    // the ruby glowing: Davos rows her under Storm's End and watches her
    // give birth to it in "Garden of Bones" (episode 14) and in Davos II
    // (chapter 116), the first time either medium shows her power.
    {
      episode: 14,
      chapter: 116,
      value: [
        {
          d: 'M18 149 L23 91 Q26 66 58 56 L52 40 Q51 13 80 10 Q109 13 108 40 L102 56 Q134 66 137 91 L142 149',
        },
        { d: 'M31 141 L43 93 M129 141 L117 93' },
        {
          d: 'M62 39 L86 15 M65 54 L99 20 M51 83 L104 34 M61 86 L102 50 M83 83 L109 61 M102 88 L120 70 M118 89 L128 79 M31 88 L52 67 M24 122 L41 105 M127 125 L136 116',
          role: 'ambient',
        },
        ...moved(CHOKER, 'translate(25.6 43) scale(0.68)'),
        {
          d: 'M80 90 V79 M58 101 l-7 -7 M102 101 l7 -7 M59 124 l-12 5 M101 124 l12 5 M80 142 v-6',
          role: 'soft',
        },
        shadow(80, 157, 59),
      ],
    },
    // The choker laid down by a standing mirror: she takes it off at Castle
    // Black and shows her true age in "The Red Woman" (episode 51). The
    // show's alone; the books never show it, so chapter 344 orders it.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        ...CHOKER_LAID,
        {
          d: `${ellipse(116, 52, 31, 39)} ${ellipse(116, 52, 25, 33)} M117 91 V139 L105 149 H145 L126 139 V89`,
        },
        { d: 'M99 48 L118 29 M100 62 L130 32 M115 63 L134 44', role: 'soft' },
        { d: 'M18 150 H146', role: 'ambient' },
      ],
    },
    // The choker lying alone in the snow: she takes it off outside the
    // gates of Winterfell and dies before dawn in "The Long Night" (episode
    // 70). The show's alone (the books leave her alive); chapter 344 orders
    // it.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(CHOKER_LAID, 'translate(0 -38) scale(1.29)'),
        { d: 'M14 150 H146', role: 'ambient', dashed: true },
        {
          d: dots([
            [24, 96],
            [52, 70],
            [92, 60],
            [128, 84],
            [116, 65],
            [40, 61],
            [140, 130],
          ]),
          role: 'ambient',
        },
      ],
    },
  ],
  'davos-seaworth': [
    // The pouch drawn shut, lying on its side alone on a wet rock at the
    // waterline, its cord trailing down the stone: his ship burns in the
    // wildfire on the Blackwater and he goes into the water, in
    // "Blackwater" (episode 19) and in Davos III (chapter 132). Neither
    // tells whether he lives, so he is drawn missing, as Benjen is. The
    // cord is the accent.
    {
      episode: 19,
      chapter: 132,
      value: [
        { d: 'M10 151 L19 125 L49 110 M112 106 L139 117 L151 151' },
        {
          d: 'M18 125 L57 139 L78 124 L105 128 L139 117 M57 139 L52 151 M105 128 L112 151',
        },
        { d: 'M118 136 l11 -6 M121 144 l15 -8 M30 143 l7 -4', role: 'ambient' },
        { d: 'M49 73 C75 47 127 49 126 90 Q125 117 94 120 Q65 121 49 101 Z' },
        { d: 'M49 73 Q26 49 19 75 Q30 84 19 97 Q21 115 49 101' },
        {
          d: 'M29 70 L44 83 M26 99 L44 92 M57 77 Q88 66 104 73 M58 95 Q80 115 110 106',
          role: 'soft',
        },
        {
          d: 'M47 70 Q38 87 47 105 L56 103 Q48 87 56 69 Z M47 102 C20 128 80 116 69 146 Q66 155 43 152',
          role: 'accent',
        },
        ...SEA,
      ],
    },
    // The pouch again, as he first wore it: a Lysene galley of Salladhor's
    // picks him up off his rock in "Valar Dohaeris" (episode 21), and the
    // show's Davos keeps his finger bones (#1648). The books part here (the
    // next stage), so the stage is the show's alone and Davos I of A Storm
    // of Swords (chapter 149), the same rescue, only orders it.
    { episode: 21, chapter: 149, source: 'episode', value: BONE_POUCH },
    // The banner of his house, the onion on the sail of a ship: alive on his
    // rock in Davos I of A Storm of Swords (chapter 149), he reaches for the
    // pouch of finger bones and finds it gone, lost in the battle, before
    // the galley picks him up. With the pouch gone, his arms stand in. The
    // books' alone; episode 21, the show's rescue, only orders it (#1648).
    { episode: 21, chapter: 149, source: 'chapter', value: SEAWORTH_BANNER },
  ],
  'matthos-seaworth': [
    // The letter rolled up and fallen on the floor, the seal on its ribbon
    // beside it: he dies on his father's ship in the wildfire on the
    // Blackwater, in "Blackwater" (episode 19) and in Davos III (chapter
    // 132), the chapter his book record opens in.
    {
      episode: 19,
      chapter: 132,
      value: [
        { d: `${ellipse(36, 136, 6, 12)} M36 124 L118 120 M36 148 L118 144` },
        { d: ellipse(118, 132, 6, 12), role: 'soft' },
        { d: ellipse(36, 136, 2, 5), role: 'soft' },
        { d: 'M80 146 Q90 152 96 150', role: 'soft' },
        { d: circle(102, 150, 6), role: 'accent' },
        { d: 'M60 128 l5 -3 M84 127 l5 -3', role: 'ambient' },
        GROUND,
      ],
    },
  ],
  'selyse-baratheon': [
    // The crown of red gold with flame-shaped points set on the shelf by
    // the jars: Selyse wears the twin of her husband's crown at Castle
    // Black in Jon IX of A Dance with Dragons (chapter 316). The show's
    // Selyse never wears one, so the stage is the book's alone; episode 41,
    // where the show's Selyse is at Castle Black, only orders it.
    {
      episode: 41,
      chapter: 316,
      source: 'chapter',
      value: [
        ...moved(JARS.slice(0, 9), 'translate(-20 0)'),
        ...moved(FLAME_CROWN, 'translate(134 144) scale(0.8)'),
        JAR_SHELF,
        shadow(80, 160, 60),
      ],
    },
    // The middle jar fallen on its side on the shelf: she hangs herself
    // after Stannis marches on Winterfell, in "Mother's Mercy" (episode
    // 50). The show's alone (the books leave her alive); chapter 344
    // orders it.
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        ...JARS.slice(4, 6),
        {
          d: 'M28 146 H92 Q100 146 100 138 V114 Q100 106 92 106 H28 Q20 106 20 114 V138 Q20 146 28 146',
        },
        { d: 'M20 110 H12 V142 H20', role: 'soft' },
        { d: 'M24 128 Q44 124 62 128 Q80 132 98 128', role: 'accent' },
        { d: 'M106 122 Q120 118 134 122', role: 'soft' },
        { d: 'M86 112 l5 -4 M126 120 l5 -4', role: 'ambient' },
        JAR_SHELF,
        shadow(80, 160, 60),
      ],
    },
  ],
  'shireen-baratheon': [
    // The book shut and fallen on its face, its ribbon trailing out: she is
    // burned as an offering on Stannis's march in "The Dance of Dragons"
    // (episode 49). The show's alone (the books leave her alive); chapter
    // 344 orders it.
    {
      episode: 49,
      chapter: 344,
      source: 'episode',
      value: [
        { d: 'M30 132 L96 118 L132 134 L66 150 Z' },
        { d: 'M30 132 V140 L66 158 L132 142 V134', role: 'soft' },
        { d: 'M66 150 V158', role: 'soft' },
        { d: 'M110 140 Q122 146 132 156 L126 156 L130 162', role: 'accent' },
        { d: 'M80 152 l5 -3 M96 148 l5 -3', role: 'ambient' },
        GROUND,
      ],
    },
  ],
  'brienne-of-tarth': [
    // Renly's rainbow cloak folded on the ground, the plate gone: she flees
    // Renly's camp with Catelyn the night he dies, with no time to fetch her
    // own armour and horse, in Catelyn IV (chapter 107). The show's Brienne
    // keeps her plate, so the stage is the book's alone and episode 15,
    // where she flees, only orders it.
    { episode: 15, chapter: 107, source: 'chapter', value: RAINBOW_CLOAK },
    // A gown on the stand where the plate was: her captors take her armour
    // at Harrenhal and give her an old pink dress to wear, which she sups
    // with Roose Bolton in, in "The Climb" (episode 26), and fights the bear
    // in, in "The Bear and the Maiden Fair" (episode 27). In the books
    // Qyburn brings her a pink gown for the same supper, in Jaime V
    // (chapter 181). A costume that takes the place of her object (#1645).
    // Neither medium gives her plate back before Jaime arms her; the books
    // keep the gown until then, the show only until episode 31.
    { episode: 26, chapter: 181, value: HARRENHAL_GOWN },
    // The stand empty, the gown gone and the plate not yet given back: the
    // show's Brienne wears a jerkin, then a tunic, in King's Landing from
    // "Two Swords" (episode 31) until Jaime arms her (#1667). The show's
    // alone; Jaime IX (chapter 216), where the books' Jaime arms her,
    // orders it.
    { episode: 31, chapter: 216, source: 'episode', value: EMPTY_STAND },
    // Oathkeeper, one of the two swords forged from Ice, which Jaime gives
    // her when he sends her after Sansa, in "Oathkeeper" (episode 34) and in
    // Jaime IX of A Storm of Swords (chapter 216). The ripple of its steel
    // is the accent, as on Eddard's stage.
    {
      episode: 34,
      chapter: 216,
      value: [
        ...moved(
          REFORGED,
          'translate(80 89) rotate(-48) scale(1.28) translate(-80 0)',
        ),
        shadow(80, 166, 49),
      ],
    },
  ],
  'margaery-tyrell': [
    // The queen's crown of antlers and roses set on the form above the
    // gown: she is crowned when she marries Joffrey in "The Lion and the
    // Rose" (episode 32). The books give her no crown at the wedding, so
    // the stage is the show's alone and Tyrion VIII of A Storm of Swords
    // (chapter 204), the wedding, only orders it.
    {
      episode: 32,
      chapter: 204,
      source: 'episode',
      value: [...GOWN, ...moved(ROSE_CROWN, 'translate(80 29)')],
    },
    // The crown fallen on its side on the floor, the gown gone: she dies in
    // the wildfire under the Great Sept in "The Winds of Winter" (episode
    // 60). The show's alone (the books leave her alive); chapter 344
    // orders it.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          [...ROSE_CROWN.slice(0, 3), { d: ROSES, role: 'accent' }],
          'translate(93 118) scale(2.8) rotate(-24)',
        ),
        GROUND,
      ],
    },
  ],
  'mace-tyrell': [
    // The chalice fallen on its side, the rim taking the floor: he dies in
    // the wildfire under the Great Sept in "The Winds of Winter" (episode
    // 60). The show's alone (the books leave him alive); chapter 344
    // orders it.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [...moved(CHALICE, 'translate(0 20) rotate(-90 80 100)'), GROUND],
    },
  ],
  'cortnay-penrose': [
    // The glove fallen flat on its back: he is found dead at the foot of a
    // tower of Storm's End the night after the parley, told in Tyrion X
    // (chapter 118). The record is the books' alone; episode 16 orders it.
    {
      episode: 16,
      chapter: 118,
      value: [
        ...moved(GLOVE.slice(0, 6), 'translate(0 18) rotate(-90 80 90)'),
        GROUND,
      ],
    },
  ],
  'alester-florent': [
    // The staff down on the ground and the banner laid flat behind it: Davos
    // remembers that Melisandre burned him alive for a fair wind when
    // Stannis sailed north, in Davos I of A Dance with Dragons (chapter
    // 281). How he died is not drawn. The record is the books' alone;
    // episode 41, when the show's Stannis is at the Wall, only orders it
    // (#1648).
    {
      episode: 41,
      chapter: 281,
      source: 'chapter',
      value: [
        ...moved(
          FLORENT_CLOTH,
          'translate(0 142) scale(1 0.4) translate(0 -120)',
        ),
        { d: `${circle(16, 152, 4)} M20 152 L146 149` },
        { d: 'M8 160 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
}
