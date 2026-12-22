import type { Drawings, Redrawings, Stroke } from '~/data/art/stroke'
import { ellipse, SEA, shadow } from '~/lib/svg/primitives'

/** The ground Brusco's basket stands on. */
const GROUND: Stroke = { d: 'M4 150 H156', role: 'ambient', dashed: true }

/**
 * Ternesio Terys: his ship, the Titan's Daughter, a Braavosi trading
 * galleas, side on in the water: a raised stern, three masts under square
 * sails, the double bank of oars that rows her into Braavos in Arya I of A
 * Feast for Crows (chapter 232), and the gilded prow Arya sees on her at
 * Saltpans in Arya XIII of A Storm of Swords (chapter 218). The books'
 * alone, as his record is. The lower bank of oars is soft, the far end of
 * the hull hatched; the accent is the prow.
 */
const TITANS_DAUGHTER: Stroke[] = [
  { d: 'M20 112 H40 V124 H130 L146 116 Q142 140 126 150 H46 Q28 148 20 126 Z' },
  { d: 'M146 116 Q154 106 148 98 Q142 96 143 103', role: 'accent' },
  { d: 'M24 132 H138', role: 'soft' },
  {
    d: 'M52 134 L46 156 M68 134 L62 156 M84 134 L78 156 M100 134 L94 156 M116 134 L110 156',
  },
  {
    d: 'M58 140 L54 160 M74 140 L70 160 M90 140 L86 160 M106 140 L102 160 M122 140 L118 160',
    role: 'soft',
  },
  { d: 'M56 124 V56 M86 124 V38 M114 124 V60' },
  { d: 'M44 62 H68 Q71 82 66 102 H46 Q41 82 44 62 Z' },
  { d: 'M70 44 H102 Q106 70 100 98 H72 Q66 70 70 44 Z' },
  { d: 'M102 66 H126 Q129 84 124 102 H104 Q99 84 102 66 Z' },
  { d: 'M126 140 l5 -4 M134 134 l5 -4', role: 'ambient' },
  ...SEA,
]

/** How the waif's flagon tips over the pool. */
const POURING = 'rotate(225 100 64)'

/**
 * The waif: a flagon tipped over the temple's pool of dark water, pouring
 * into it, for the girl who empties a flagon of poison into the pool every
 * evening in Arya II of A Feast for Crows (chapter 248), the chapter where
 * Arya learns that the poisons she takes are what keep her looking a child.
 * The books' alone, as her record is. The dark water is hatched, the
 * flagon's far side too; the accent is the flagon.
 */
const POISON_FLAGON: Stroke[] = [
  { d: ellipse(76, 128, 58, 14) },
  { d: 'M18 128 V140 A58 14 0 0 0 134 140 V128' },
  { d: 'M26 126 A50 10 0 0 1 126 126', role: 'soft' },
  {
    d: 'M40 130 l10 -4 M84 134 l12 -5 M104 131 l10 -4 M50 138 l10 -4',
    role: 'ambient',
  },
  {
    d: 'M94 48 Q84 54 84 70 L86 94 H114 L116 70 Q116 54 106 48 Z',
    role: 'accent',
    transform: POURING,
  },
  { d: 'M94 48 V38 H106 V48 M92 36 H108', transform: POURING },
  { d: 'M106 42 Q128 44 116 66', role: 'soft', transform: POURING },
  {
    d: 'M90 66 l-5 3 M90 78 l-5 3 M90 88 l-4 3',
    role: 'ambient',
    transform: POURING,
  },
  { d: 'M78 86 Q68 100 68 126', role: 'soft' },
  { d: 'M60 126 l-4 -4 M76 126 l4 -4', role: 'soft' },
  shadow(76, 158, 60),
]

/**
 * Brusco: a wicker basket heaped with shellfish, a cockle fallen on the
 * ground beside it. The two media's Bruscos are different men, and the
 * shellfish are what both have at his gate: in "The Dance of Dragons"
 * (episode 49) the doorman tells Arya, selling oysters as Lanna, to sell
 * them somewhere else; in Cat of the Canals of A Feast for Crows (chapter
 * 260) Arya sells the fishmonger's clams and the rest of his shellfish.
 * Neither the show's door nor the books' fishmarket is drawn. The basket's
 * turned side is hatched; the accent is the fallen cockle.
 */
const SHELLFISH_BASKET: Stroke[] = [
  { d: ellipse(72, 96, 40, 10) },
  { d: 'M32 96 L42 142 Q72 152 102 142 L112 96' },
  { d: 'M36 114 Q72 126 108 114 M39 129 Q72 140 105 129', role: 'soft' },
  { d: 'M54 106 L58 146 M72 107 V150 M90 106 L86 146', role: 'soft' },
  {
    d: 'M38 96 Q36 82 48 76 Q60 74 64 90 M44 94 L48 80 M52 92 L54 78 M58 92 L58 80',
  },
  {
    d: 'M62 92 Q60 78 70 70 Q78 66 86 72 Q94 80 92 90 Q86 86 80 90 Q72 86 66 92 Z',
  },
  { d: 'M68 84 Q76 76 86 80', role: 'soft' },
  {
    d: 'M90 94 Q90 80 102 78 Q112 80 112 94 M96 92 L99 81 M102 91 V80 M108 92 L106 81',
    role: 'soft',
  },
  { d: 'M100 116 l6 -4 M98 130 l6 -4 M96 140 l5 -3', role: 'ambient' },
  {
    d: 'M128 149 Q114 140 120 128 Q132 118 144 128 Q150 140 136 149 Z M128 149 H136',
    role: 'accent',
  },
  { d: 'M132 148 L124 130 M132 148 V123 M132 148 L140 130', role: 'soft' },
  GROUND,
  shadow(80, 156, 62),
]

/** The scalloped valance across the top of Lady Crane's stage. */
const VALANCE: Stroke = {
  d: 'M12 30 H148 V40 Q142 48 134 40 Q126 48 118 40 Q110 48 102 40 Q94 48 86 40 Q78 48 70 40 Q62 48 54 40 Q46 48 38 40 Q30 48 22 40 Q16 46 12 40 Z',
}

/**
 * The stage's boards in 3/4, their planks soft and the skirt's far end
 * hatched, with the bottle of rum and its cup standing on them.
 */
const BOARDS_AND_RUM: Stroke[] = [
  { d: 'M6 138 L16 126 H144 L154 138 Z' },
  { d: 'M6 138 V152 H154 V138' },
  {
    d: 'M42 126 L38 138 M66 126 L64 138 M94 126 L96 138 M118 126 L122 138',
    role: 'soft',
  },
  { d: 'M118 150 l8 -9 M130 150 l8 -9 M142 150 l8 -9', role: 'ambient' },
  { d: 'M72 134 Q69 114 76 108 V96 H84 V108 Q91 114 88 134 Q80 137 72 134 Z' },
  { d: 'M77 96 V91 H83 V96' },
  { d: 'M73 120 Q80 123 87 120', role: 'soft' },
  { d: 'M96 122 L99 134 Q104 136 109 134 L112 122' },
  { d: ellipse(104, 122, 8, 2.5), role: 'soft' },
  shadow(80, 160, 74),
]

/**
 * Lady Crane: a theatre stage with its curtains drawn back, and a bottle of
 * rum and a cup on the boards. In "The Door" (episode 55) Jaqen names Arya's
 * target, an actress who plays in the theatre in Sheelba Square; Arya
 * watches the play, where she plays Cersei, and overhears that she is the
 * only one of the company who drinks rum (Game of Thrones Wiki, Lady Crane
 * and Sheelba Square). The valance, the tied-back curtains, the bottle and
 * the cup are drawn by eye. The show's alone, as her record is. The accent
 * is the curtains' drawn-back edges, treated as red: her vermilion tint is
 * the owner's ruling on the #1981 audit, an exception to #851, since no page
 * read gives the curtains' colour.
 */
const OPEN_STAGE: Stroke[] = [
  VALANCE,
  { d: 'M16 44 V126 M144 44 V126' },
  {
    d: 'M56 46 Q46 78 24 92 Q32 108 34 126 M104 46 Q114 78 136 92 Q128 108 126 126',
    role: 'accent',
  },
  {
    d: 'M16 90 Q20 95 26 92 M144 90 Q140 95 134 92 M28 48 Q26 72 20 88 M40 48 Q36 74 24 90 M132 48 Q134 72 140 88 M120 48 Q124 74 136 90',
    role: 'soft',
  },
  ...BOARDS_AND_RUM,
]

/**
 * The fifth stage's Braavos cast (#1844), drawn by #1852, and the sixth
 * stage's (#1953), drawn by #1954.
 */
export const BRAAVOS_DRAWINGS = {
  'waif': POISON_FLAGON,
  'ternesio-terys': TITANS_DAUGHTER,
  'brusco': SHELLFISH_BASKET,
  'lady-crane': OPEN_STAGE,
} satisfies Drawings

/** The Braavos cast drawn again later in the story. */
export const braavosRedrawn: Redrawings = {
  'lady-crane': [
    // The curtains let down and closed across the stage, the bottle and
    // the cup still on the boards before them: the waif kills her in "No
    // One" (episode 58; Game of Thrones Wiki, Lady Crane). The show's
    // alone, as her record is; chapter 344 only orders it. How she dies is
    // not drawn (#1954).
    {
      episode: 58,
      chapter: 344,
      value: [
        VALANCE,
        { d: 'M16 44 Q12 90 8 126 M144 44 Q148 90 152 126' },
        { d: 'M78 46 Q76 68 77 90 M82 46 Q84 68 83 90', role: 'accent' },
        {
          d: 'M8 126 Q18 120 28 127 Q40 120 52 127 Q62 120 72 125 M112 125 Q122 120 132 127 Q142 120 152 126',
          role: 'soft',
        },
        { d: 'M40 46 Q28 88 40 124 M120 46 Q132 88 120 124', role: 'soft' },
        ...BOARDS_AND_RUM,
      ],
    },
  ],
}
