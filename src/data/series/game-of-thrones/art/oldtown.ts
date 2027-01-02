import type { Drawings, Redrawings, Stroke } from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * What both of Xhondo's drawings share: the peg rail and its hook, the
 * collar with its clasp, the cloak's squared shoulders falling straight to
 * the hem, a fold down each side and the feathers hatched across it.
 */
const FEATHER_CAPE: Stroke[] = [
  { d: 'M50 22 H110', role: 'ambient' },
  { d: 'M80 22 V32 Q80 38 86 36' },
  { d: 'M68 46 Q80 40 92 46 L93 40 Q80 34 67 40 Z' },
  { d: circle(80, 43, 3), role: 'soft' },
  {
    d: 'M68 46 L42 54 Q34 58 35 70 L32 150 M92 46 L118 54 Q126 58 125 70 L128 150',
  },
  { d: 'M50 64 Q46 100 44 140 M110 64 Q114 100 116 140', role: 'soft' },
  {
    d: 'M38 76 l3 5 l3 -5 M54 80 l3 5 l3 -5 M62 96 l3 5 l3 -5 M40 100 l3 5 l3 -5 M52 112 l3 5 l3 -5 M94 96 l3 5 l3 -5 M100 80 l3 5 l3 -5 M114 76 l3 5 l3 -5 M106 110 l3 5 l3 -5 M116 100 l3 5 l3 -5',
    role: 'ambient',
  },
]
/** The right half of the cloak's hem, a run of feather tips. */
const RIGHT_HEM =
  'M90 150 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12'
/**
 * Xhondo: his feather cloak hung by its collar from a hook on a peg rail,
 * open down the front, its feathers hatched across it and its hem a run of
 * feather tips. In Samwell III (chapter 252), where the record opens, he
 * wears a feather cloak of black and scarlet, and dives into the canal in
 * it to pull Sam out (A Wiki of Ice and Fire, Xhondo Dhoru, citing Chapter
 * 26). The rail, the hook, the clasp, the cut and the feathers' shapes are
 * drawn by eye. The accent is the hem. The record is the books'; the
 * ruined cloak is a stage.
 */
const FEATHER_CLOAK: Stroke[] = [
  ...FEATHER_CAPE,
  { d: 'M78 47 L70 150 M82 47 L90 150' },
  {
    d: `M32 150 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 ${RIGHT_HEM}`,
    role: 'accent',
  },
  shadow(80, 172, 46),
]

/** One long feather lying loose, its tip at the origin. */
const LOOSE_FEATHER: Stroke = {
  d: 'M0 0 Q-6 18 0 34 Q6 18 0 0 M0 4 V30',
  role: 'soft',
}

/**
 * Pate: a drawstring purse fallen on the ground, tied shut, with the gold
 * dragon lying beside it. In the prologue (chapter 226), where the record
 * opens, he steals Archmaester Walgrave's key and a bag of silver stags,
 * trades the key in an alley for a gold dragon he bites, and falls dead
 * (A Wiki of Ice and Fire, Pate (novice), citing the prologue). He is dead
 * from his gate, so the drawing is what he left: the bag and the coin. The
 * purse's shape, and the two lying side by side, are drawn by eye. The
 * accent is the gold dragon. The record is the books'.
 */
const DROPPED_PURSE: Stroke[] = [
  { d: 'M66 94 Q40 104 40 128 Q40 148 76 148 Q112 148 112 128 Q112 104 88 94' },
  { d: 'M66 94 Q60 82 64 74 Q70 80 76 72 Q82 80 90 74 Q94 82 88 94' },
  { d: 'M66 94 Q77 99 88 94 M86 96 Q100 100 104 112', role: 'soft' },
  { d: 'M70 100 Q62 118 60 140 M84 100 Q92 118 94 140', role: 'soft' },
  { d: 'M104 112 l4 -3 M108 124 l4 -3 M106 138 l4 -3', role: 'ambient' },
  {
    d: `${ellipse(132, 143, 10, 4)} M122 143 v3 a10 4 0 0 0 20 0 v-3`,
    role: 'accent',
  },
  { d: 'M20 150 H148', role: 'ambient', dashed: true },
  shadow(84, 158, 58),
]

/**
 * Marwyn: the glass candle burning in his chambers, with a sheet of paper
 * on the floor by it. In Samwell V (chapter 271), where the record opens,
 * Sam finds it there: a black obsidian candle about a yard high, thin as a
 * blade, ridged and spiralled, its pale flame steady even when Marwyn's
 * slammed door sends papers flying from a table (A Wiki of Ice and Fire,
 * Glass candle, citing Chapter 45). Where the sheet lands is drawn by eye.
 * The black glass is hatched; the ridges twist up it. The flame stands
 * straight; it is the accent. The record is the books'.
 */
const GLASS_CANDLE: Stroke[] = [
  { d: 'M70 150 L78 44 Q80 40 82 44 L90 150 Z' },
  { d: 'M80 150 Q73 128 79 108 Q85 88 79 68 Q77 54 80 44', role: 'soft' },
  {
    d: 'M72 132 L88 120 M73 112 L87 100 M75 92 L85 82 M76 72 L84 64',
    role: 'soft',
  },
  {
    d: 'M86 136 l3 -2 M85 116 l3 -2 M84 96 l3 -2 M83 76 l2 -2',
    role: 'ambient',
  },
  { d: 'M80 38 Q72 28 80 12 Q88 28 80 38 Z', role: 'accent' },
  { d: 'M80 34 Q77 28 80 22', role: 'soft' },
  { d: 'M100 150 L126 143 L140 150 L114 157 Z M134 147 q3 -4 6 -1' },
  { d: 'M20 150 H98', role: 'ambient', dashed: true },
  shadow(80, 156, 26),
]

/**
 * Alleras: his longbow strung and standing on its lower tip, with an arrow
 * on the ground beside it. In the prologue (chapter 226) he shoots the
 * apples Mollander throws over the Honeywine with his goldenheart longbow
 * from the Summer Isles (A Wiki of Ice and Fire, Alleras, citing the
 * prologue); he is named to
 * Sam in Samwell V (chapter 271), where the record opens. The bow's curve,
 * its grip and the arrow are drawn by eye. The accent is the bow's back,
 * the goldenheart wood. The record is the books'.
 */
const GOLDENHEART_BOW: Stroke[] = [
  { d: 'M52 18 Q98 84 52 150', role: 'accent' },
  { d: 'M55 23 Q94 84 55 145', role: 'soft' },
  { d: 'M52 18 L52 150', role: 'soft' },
  { d: 'M73 76 L79 78 M73 92 L79 90 M75 76 V92', role: 'soft' },
  { d: 'M78 147 H144 M144 147 l-6 -3 M144 147 l-6 3' },
  {
    d: 'M78 147 l-4 -4 M78 147 l-4 4 M83 147 l-4 -4 M83 147 l-4 4',
    role: 'soft',
  },
  { d: 'M24 150 H140', role: 'ambient', dashed: true },
  shadow(90, 156, 50),
]

/** The mantel under Heartsbane, its shade hatched. */
const MANTEL_SHELF: Stroke[] = [
  { d: 'M8 128 L22 116 H152 L140 128 Z' },
  { d: 'M8 128 V136 H140 V128 M140 136 L152 124 V116' },
  {
    d: 'M24 142 l6 -4 M50 142 l6 -4 M76 142 l6 -4 M102 142 l6 -4 M126 142 l6 -4',
    role: 'ambient',
  },
]

/** The two antler rests standing on the mantel. */
const ANTLER_RESTS: Stroke[] = [
  {
    d: 'M64 122 Q60 106 62 96 Q58 86 52 80 M62 96 Q68 88 70 80 M62 108 Q56 104 52 106',
  },
  {
    d: 'M118 122 Q122 106 120 96 Q124 86 130 80 M120 96 Q114 88 112 80 M120 108 Q126 104 130 106',
  },
]

/**
 * The rests with Heartsbane gone, redrawn as antlers that read at tile size
 * (#2550 review): each a double-lined beam sweeping outward from its burr,
 * with two pointed tines turned in towards the other. The burrs are the
 * accent; the shapes are drawn by eye.
 */
const EMPTY_ANTLERS: Stroke[] = [
  {
    d: 'M52 116 Q18 100 26 38 Q30 38 31 44 Q28 94 60 116 M44 100.3 Q44 84 54 72 Q50 86 48.6 106 M35.1 82.6 Q35 64 45 52 Q41 66 36.8 87',
  },
  {
    d: 'M126 116 Q160 100 152 38 Q148 38 147 44 Q150 94 118 116 M134 100.3 Q134 84 124 72 Q128 86 129.4 106 M142.9 82.6 Q143 64 133 52 Q137 66 141.2 87',
  },
  {
    d: `${ellipse(56, 117, 9, 3.5)} ${ellipse(122, 117, 9, 3.5)}`,
    role: 'accent',
  },
]

/** Heartsbane itself, sheathed, as it lies on the mantel's rests. */
const HEARTSBANE_SWORD: Stroke[] = [
  { d: 'M14 66 L24 71 L14 76' },
  { d: 'M24 69 H42 M24 73 H42' },
  { d: 'M29 69 l3 4 M35 69 l3 4', role: 'soft' },
  {
    d: 'M44 56 Q41 54 45 53 Q50 62 45 71 Q50 80 45 89 Q41 88 44 86',
    role: 'accent',
  },
  { d: 'M46 67 Q110 66 156 71 Q110 76 46 75 Z' },
  { d: 'M46 67 V75', role: 'soft' },
  { d: ellipse(92, 71, 6, 2.5), role: 'soft' },
  {
    d: 'M60 75 l3 -3 M74 75 l3 -3 M108 75 l3 -3 M124 74 l3 -3',
    role: 'ambient',
  },
]

/**
 * Randyll Tarly: Heartsbane, his house's Valyrian steel greatsword, as the
 * show has it, sheathed and laid on two antler rests on a mantel at Horn
 * Hill. In "Blood of My Blood" (episode 56) he points it out at dinner and
 * says it will never go to Samwell. Its look is the show's alone, the
 * reference game-of-thrones.md names: the Game of Thrones Wiki's
 * Heartsbane page shows it above the hearth there, says it is kept on a
 * mantel in an antler sword stand, gives the hilt as a bow and arrow (the
 * crossguard the bow's limbs, the pommel the arrow's fletching) and the
 * wooden scabbard a large gnarl at its centre. The books give no picture
 * of it: A Wiki of Ice and Fire only lists it among the objects of Catelyn
 * II of A Clash of Kings (chapter 96), his book gate, and the Heartsbane
 * page's book section says he wields it in battle. No page says it
 * rests in its scabbard there; the rests, the mantel, the grip's wrap and
 * the grain are drawn by eye. Redrawn by the #1981 audit, which found it
 * read as a crossbow at tile size: the sword longer and thinner, the
 * scabbard narrowing to a point, the bow small across the grip, the
 * fletching short and the mantel set at a slight 3/4. The scabbard's
 * underside and the shade under the mantel are hatched; the accent is the
 * crossguard's bow.
 */
const HEARTSBANE: Stroke[] = [
  ...MANTEL_SHELF,
  ...ANTLER_RESTS,
  ...HEARTSBANE_SWORD,
]

/** The crossbar of Dickon's standard, its finial and the pole above it. */
const TARLY_CROSSBAR: Stroke = {
  d: `M34 30 H126 ${circle(80, 22, 3)} M80 25 V30`,
}

/**
 * House Tarly's sigil as the standard carries it, a striding huntsman
 * drawing his bow to dexter, from the head to the waist: the bow, the
 * drawn string and the arrow.
 */
const HUNTSMAN_DRAWING: Stroke[] = [
  { d: circle(88, 50, 5) },
  { d: 'M87 56 L84 82 M86 66 H72 M86 62 L97 67 L91 60' },
  { d: 'M68 42 Q54 61 68 80', role: 'accent' },
  { d: 'M68 42 L91 60 L68 80', role: 'soft' },
  { d: 'M91 60 L56 61 M56 61 l5 -3 M56 61 l5 3' },
]

/**
 * Dickon Tarly: the standard of his house, hung from its crossbar with a
 * straight hem, so that only the burnt one is jagged (#2575), and on it
 * the Tarly sigil, a striding huntsman drawing his bow, the house's red
 * huntsman on green (Game of Thrones Wiki, House Tarly). He opens at
 * Cersei's court in "Stormborn" (episode 62), beside his father, with
 * nothing of his own the show singles out, so the sigil stands in; the
 * season's Tarly men-at-arms carry it on their shields (House Tarly,
 * gallery). The standard and the huntsman's pose are drawn by eye; no
 * frame viewed. The show's alone. The fold that turns away is hatched;
 * the accent is the huntsman's bow, in the record's green, not the
 * sigil's red (#851).
 */
const TARLY_STANDARD: Stroke[] = [
  TARLY_CROSSBAR,
  { d: 'M116 30 L122 35 V116 L116 120', role: 'soft' },
  { d: 'M44 30 V120 H116 V30' },
  { d: 'M44 37 H116', role: 'soft' },
  {
    d: 'M118 50 l3 -3 M118 66 l3 -3 M118 82 l3 -3 M118 98 l3 -3 M118 112 l3 -3',
    role: 'ambient',
  },
  ...HUNTSMAN_DRAWING,
  { d: 'M84 82 L72 106 L65 107 M84 82 L95 104 L101 106' },
  { d: 'M80 120 V150' },
  shadow(80, 154, 26),
]

/**
 * The same standard burnt off below the huntsman's waist, its hem a ragged
 * edge with scorched cloth above it and ash falling to the ground. Drogon
 * burns him beside his father in "Eastwatch" (episode 65). Unlike his
 * father's empty antlers, the drawing keeps his own object and shows the
 * fire on it; how he dies is not drawn.
 */
const BURNT_STANDARD: Stroke[] = [
  TARLY_CROSSBAR,
  { d: 'M116 30 L122 35 V86 L116 85', role: 'soft' },
  {
    d: 'M44 30 V88 L49 96 L54 86 L60 98 L66 89 L72 99 L78 90 L85 100 L91 90 L97 98 L103 87 L109 95 L116 85 V30',
  },
  { d: 'M44 37 H116', role: 'soft' },
  ...HUNTSMAN_DRAWING,
  { d: 'M84 82 L81 90' },
  {
    d: 'M50 84 l4 -4 M64 88 l4 -4 M100 82 l4 -4 M110 80 l4 -4',
    role: 'ambient',
  },
  { d: 'M80 93 V150' },
  {
    d: dots([
      [60, 112],
      [96, 116],
      [70, 128],
      [104, 134],
      [54, 140],
      [90, 140],
    ]),
    role: 'ambient',
  },
  {
    d: 'M40 150 Q60 146 80 150 Q100 154 120 149',
    role: 'ambient',
    dashed: true,
  },
]

/** The dissecting table in 3/4, its top, its edge and its legs. */
const DISSECTING_TABLE: Stroke[] = [
  { d: 'M23 103.5 L12 112 H126 L152 92 H145' },
  { d: 'M12 112 V120 H126 V112 M126 120 L152 100 V92' },
  { d: 'M20 120 V150 M118 120 V150 M144 106 V142' },
  {
    d: 'M26 118 l3 -3 M46 118 l3 -3 M66 118 l3 -3 M86 118 l3 -3 M106 118 l3 -3 M132 114 l3 -3 M140 108 l3 -3',
    role: 'ambient',
  },
]

/**
 * Weyland: his body under a sheet on the Citadel's dissecting table, a
 * maester's chain across the chest, four large square links spaced apart
 * so they read as a chain at 56 px, not a yellow line (#2575). Over it
 * the archmaester says "Maester Weyland. A drinker's liver if ever I saw one",
 * with Samwell helping him, in "Dragonstone" (episode 61), the record's
 * one scene, where he is already dead (Game of Thrones Wiki, Weyland). The
 * sheet keeps the dissection out of sight; it, the table and the chain on
 * the body are drawn by eye, the chain from the Order of Maesters page,
 * which says a maester is expected to wear his at all times and gives
 * the Order's sigil as a golden chain of square links. No frame viewed.
 * The show's alone.
 * The table's front edge is hatched; the accent is the chain, in yellow,
 * the Order's gold, not the filed ivory, which is lost against the ink at
 * 56 px (#2201).
 */
const SHROUDED_MAESTER: Stroke[] = [
  ...DISSECTING_TABLE,
  {
    d: 'M24 106 Q18 80 34 74 Q48 70 52 82 Q58 72 76 70 Q96 70 104 80 Q116 78 126 80 Q132 62 140 66 Q148 72 144 88 Q146 96 138 100',
  },
  { d: 'M24 106 Q80 110 138 100', role: 'soft' },
  {
    d: 'M56 80 Q76 84 100 82 M108 86 Q120 84 128 86 M130 70 Q136 80 134 94',
    role: 'soft',
  },
  {
    d: 'M56 87 h8 v8 h-8 Z M69.5 93 h8 v8 h-8 Z M83.5 93 h8 v8 h-8 Z M97 87 h8 v8 h-8 Z',
    role: 'accent',
  },
  { d: 'M8 150 H160', role: 'ambient', dashed: true },
]

/**
 * Ebrose (#2655): a thick history lying shut in 3/4, its rounded spine
 * towards the viewer with raised bands across it and the head's pages to
 * the right, a maester's chain of square links laid across the board and
 * hanging down over the spine. His record opens at the small council in
 * "The Iron Throne" (episode 73), where Samwell gives Tyrion "Archmaester
 * Ebrose's history of the wars following the death of King Robert", titled
 * A Song of Ice and Fire (Game of Thrones Wiki, Ebrose and A Song of Ice
 * and Fire (Ebrose)); the book is what the season knows him by. The chain
 * is the Order's, four square links spaced as Weyland's (owner, #2661),
 * running from the board over the edge onto the spine, for the archmaester
 * (Order of Maesters). The book's binding and the chain's fall are drawn by
 * eye; no frame viewed, and no title, as the house style draws no lettering.
 * The show's alone. The spine's underside is hatched; the accent is the
 * chain, in yellow, the Order's gold.
 */
const CHAINED_HISTORY: Stroke[] = [
  { d: 'M86.8 118 L100 122 L150 86 L66 64 L14 96 L82 116.6' },
  { d: 'M14 96 Q6 110 14 124 L100 150 Q108 136 100 122' },
  { d: 'M104 146 L148 114 V89' },
  { d: 'M105 129 L146 99 M105 136 L146 106 M105 142 L146 111', role: 'soft' },
  {
    d: 'M34 102 Q27 115 34 130 M56 108.6 Q49 121.6 56 136.6 M78 115.3 Q71 128.3 78 143.3',
    role: 'soft',
  },
  { d: 'M20 120 l5 4 M42 126 l5 4 M64 133 l5 4', role: 'ambient' },
  {
    d: 'M64 88 h8 v8 h-8 Z M74.5 98 h8 v8 h-8 Z M82 110 h8 v8 h-8 Z M84 124 h8 v8 h-8 Z',
    role: 'accent',
  },
  shadow(84, 158, 64),
]

/**
 * The fifth stage's people of Sam's road to Oldtown (#1845), all the
 * books': the Summer Islander who pulls him from a canal in Braavos, and
 * the Citadel's novice, archmaester and acolyte (#1853); the sixth
 * stage's Randyll Tarly (#1961), his father at Horn Hill on the road
 * (#1962); and the seventh stage's Dickon Tarly (#2570, drawn by #2571)
 * and Weyland, the named corpse of the Citadel (#2601, drawn by #2565);
 * and the eighth stage's Ebrose, the Citadel's archmaester (#2655, drawn
 * by #2656). Keyed by record id.
 */
export const OLDTOWN_DRAWINGS = {
  'xhondo': FEATHER_CLOAK,
  'pate': DROPPED_PURSE,
  'marwyn': GLASS_CANDLE,
  'alleras': GOLDENHEART_BOW,
  'randyll-tarly': HEARTSBANE,
  'dickon-tarly': TARLY_STANDARD,
  'weyland': SHROUDED_MAESTER,
  // #2655: the eighth stage's aftermath.
  'ebrose': CHAINED_HISTORY,
} satisfies Drawings

/** Sam's road to Oldtown drawn again later in the story. */
export const oldtownRedrawn: Redrawings = {
  'dickon-tarly': [
    // The standard burnt off below the huntsman: he refuses to bend the
    // knee beside his father, and Drogon burns them both at Daenerys's
    // command, in "Eastwatch" (episode 65; Game of Thrones Wiki, Dickon
    // Tarly). The show's alone: the books never show him, so chapter 344,
    // their last, orders it.
    { episode: 65, chapter: 344, source: 'episode', value: BURNT_STANDARD },
  ],
  'randyll-tarly': [
    // The mantel with its rests empty, Heartsbane gone from them, the rests
    // drawn as the antlers they are: Daenerys has Drogon burn him for
    // refusing to bend the knee, in "Eastwatch" (episode 65; Game of
    // Thrones Wiki, the episode). Samwell took the sword from Horn Hill in
    // the episode that opens him, which the first drawing leaves out
    // (#1962); the empty rests stand for its lord gone. The show's alone
    // (#2550): the books leave him alive, so chapter 344, their last,
    // orders it. How he dies is not drawn.
    {
      episode: 65,
      chapter: 344,
      source: 'episode',
      value: [...MANTEL_SHELF, ...EMPTY_ANTLERS],
    },
  ],
  'xhondo': [
    // The same cloak ruined, a whole run of the hem's feathers gone on the
    // left and fallen in a heap under it, and Sam's sword in its scabbard
    // hung by its belt from the same hook. A Wiki of Ice and Fire's Xhondo
    // Dhoru page cites Samwell IV (chapter 261) for the feather cloak ruined
    // when he dove into the canal, and for Sam giving him his sword and
    // scabbard to make up for it. The record is the books'; episode 47,
    // which adapts the same chapter for Aemon's death, orders it. Which
    // feathers are lost, and how the sword hangs, is drawn by eye. The
    // accent moves to the scabbard.
    {
      episode: 47,
      chapter: 261,
      value: [
        ...FEATHER_CAPE,
        { d: 'M78 47 L71.6 128 M82 47 L90 150' },
        {
          d: `M32 150 l3.8 12 l3.8 -12 L42 128 l4 6 l3 -7 l4 5 l3 -6 l4 6 l3 -7 l4 4 L71.6 128 ${RIGHT_HEM}`,
          role: 'soft',
        },
        { d: 'M80 36 L70 92 M84 36 L92 92 M70 92 Q81 98 92 92', role: 'soft' },
        { d: `${circle(81, 58, 4)} M78 62 H84 V78 H78 Z M68 78 H94 V83 H68 Z` },
        { d: 'M76 83 V150 Q81 160 86 150 V83', role: 'accent' },
        { ...LOOSE_FEATHER, transform: 'translate(30 168) rotate(-84)' },
        { ...LOOSE_FEATHER, transform: 'translate(36 162) rotate(-104)' },
        { ...LOOSE_FEATHER, transform: 'translate(46 168) rotate(-66)' },
        { d: 'M14 170 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
}
