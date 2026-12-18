import type { Drawings } from '~/data/art/stroke'
import { circle, dots, SEA, shadow } from '~/lib/svg/primitives'

/**
 * A longsword standing point down at x 80, its grip and its crossguard, as
 * season 4's two swords share them; each is turned about the crossing.
 */
const SWORD_GRIP = 'M77 30 H83 V50 H77 Z'
const SWORD_GUARD = 'M62 51 Q80 47 98 51 L98 55 Q80 51 62 55 Z'
const TURNED_LEFT = 'translate(0 8) rotate(-28 80 92)'
const TURNED_RIGHT = 'translate(0 8) rotate(28 80 92)'

/**
 * The fan of blades rising behind the Iron Throne's seat, tallest in the
 * middle, as season 1's drawing has it; Cersei's crowning redraws it.
 */
export const THRONE_BLADES =
  'M77.4 98 L80 12 L82.6 98 M70.4 98.2 L67 22 L75.6 97.8 M84.4 97.8 L93 22 L89.6 98.2 M64.4 98.5 L55 34 L69.6 97.5 M90.4 97.5 L105 34 L95.6 98.5 M59.6 99 L43 50 L64.4 97 M95.6 97 L117 50 L100.4 99 M56 99.7 L33 68 L60 96.3 M100 96.3 L127 68 L104 99.7'

/**
 * Game of Thrones' seasons, drawn for the home page's frame (#1601). A
 * season files no arc record: its heading (`Saga.heading`) stands for it,
 * keyed by `season-N`, and the home draws the one the reader is in.
 */
export const SEASON_DRAWINGS = {
  /**
   * The Iron Throne, empty on its dais: the fan of blades rising behind the
   * seat, tallest in the middle, a sword's hilt jutting from each arm, and
   * two steps with their side receding. Ned meets Jaime beside it in "Lord
   * Snow" (episode 3) and sits it to hear petitioners in "A Golden Crown"
   * (episode 6); he sits it as Hand in A Game of Thrones too. The accent is
   * the fan of blades; the steel is hatched where it turns away.
   */
  'season-1': [
    { d: THRONE_BLADES, role: 'accent' },
    {
      d: 'M74 86 H86 M66.2 86.5 L78.2 85.6 M81.8 85.6 L93.8 86.5',
      role: 'soft',
    },
    { d: 'M56 132 V98 H104 V132 M56 112 H104' },
    { d: 'M44 132 V100 H56 M116 132 V100 H104' },
    {
      d: 'M44 104 L30 100 M44 114 L28 112 M116 104 L130 100 M116 114 L132 112',
    },
    {
      d: 'M30 100 l-1 4 M28 112 l-1 4 M130 100 l1 4 M132 112 l1 4',
      role: 'soft',
    },
    { d: 'M106 108 l6 -3 M106 118 l6 -3 M106 128 l6 -3', role: 'ambient' },
    { d: 'M24 152 H136 V142 H24 Z M34 142 V132 H126 V142' },
    {
      d: 'M136 142 L144 136 V146 L136 152 M126 132 L134 126 V136',
      role: 'soft',
    },
    { d: 'M138 148 l4 -3 M128 138 l4 -3', role: 'ambient' },
    shadow(82, 156, 62),
  ],
  /**
   * The red comet streaming across the sky over the godswood's crowns and a
   * pine, as Bran, Osha and Hodor watch it from Winterfell in "The North
   * Remembers" (episode 11). A Clash of Kings opens on its tail in the
   * Prologue (chapter 74). The accent is the tail.
   */
  'season-2': [
    { d: circle(116, 46, 5) },
    { d: circle(116, 46, 9), role: 'soft' },
    {
      d: 'M111 44 Q70 30 12 26 M112 49 Q74 42 20 44 M112 41 Q82 22 38 10',
      role: 'accent',
    },
    { d: 'M108 46 Q86 38 58 36', role: 'soft' },
    {
      d: 'M10 150 V128 Q12 116 24 118 Q28 106 40 110 Q48 100 58 108 Q66 104 72 114 Q76 112 80 120 M104 120 Q104 110 116 112 Q122 102 134 108 Q146 108 150 120 V150',
    },
    { d: 'M92 88 L82 108 H87 L78 126 H106 L97 108 H102 Z M92 126 V150' },
    {
      d: 'M18 130 Q30 124 42 128 M46 116 Q56 112 66 118 M108 124 Q120 118 132 124 M84 108 Q92 112 100 108',
      role: 'soft',
    },
    {
      d: 'M66 124 l6 -3 M68 136 l6 -3 M140 120 l6 -3 M142 132 l6 -3 M96 120 l4 -3',
      role: 'ambient',
    },
    { d: 'M10 150 H150', role: 'ambient', dashed: true },
  ],
  /**
   * The Fist of the First Men under falling snow: the ring wall on its
   * hilltop, seen from below as separate piled stones, a top course with a
   * second beneath it on the near side and the far side's stones behind, and
   * a pine on the ground beside the hill. "Valar Dohaeris" (episode 21) opens
   * there in a blizzard, after the fight off screen, and the Prologue of A
   * Storm of Swords (chapter 144) is set in the Night's Watch's camp on the
   * hill as the snow begins. Nothing on the hill shows who fights there. The
   * accent is the near side's top course.
   */
  'season-3': [
    {
      d: 'M32 110 Q24 120 20 132 Q14 144 4 150 M128 110 Q136 120 140 132 Q144 142 150 150',
    },
    {
      d: 'M29.5 96.6 Q29.5 91.5 34.8 91.9 Q42.5 91.1 42.5 96 Q42.8 100.5 37.2 100.5 Q29.5 100.9 29.5 96.6 M33.7 100.4 Q33.7 96.3 41.2 96 Q47 96.5 47 100.8 Q46.8 105.3 39.6 105.3 Q33.7 105 33.7 100.4 M45.5 105.4 Q45.5 100.1 51 100.6 Q59.6 99.6 59.6 104.6 Q60 109.1 54.2 109.1 Q45.5 109.6 45.5 105.4 M62.5 106.1 Q62.5 102.2 71.4 101.8 Q77.9 102.6 77.9 106.7 Q77.6 111.2 69 111.2 Q62.5 110.8 62.5 106.1 M82.1 107 Q82.1 102.2 89.2 102.4 Q97.5 102 97.5 106.7 Q97.6 111.2 90.4 111.2 Q82.1 111.4 82.1 107 M100.4 103.9 Q100.4 100.1 108.8 99.6 Q114.5 100.6 114.5 104.6 Q114.1 109.1 106 109.1 Q100.4 108.6 100.4 103.9 M113 101.3 Q113 96.3 118.6 96.6 Q126.3 95.9 126.3 100.8 Q126.5 105.3 120.6 105.3 Q113 105.6 113 101.3 M117.5 95.7 Q117.5 91.5 124.6 91.3 Q130.5 91.7 130.5 96 Q130.3 100.5 123.4 100.5 Q117.5 100.3 117.5 95.7',
      role: 'accent',
    },
    {
      d: 'M30.8 105.8 Q30.8 102.4 38.3 102 Q43.4 102.8 43.4 106.4 Q43.1 110.4 35.9 110.4 Q30.8 110 30.8 105.8 M39 111.2 Q39 106.9 45 107.1 Q52.2 106.7 52.2 110.9 Q52.3 114.9 46.2 114.9 Q39 115.1 39 111.2 M53.8 113.2 Q53.8 109.9 62.3 109.4 Q68 110.4 68 113.9 Q67.7 117.9 59.5 117.9 Q53.8 117.4 53.8 113.2 M72.2 115.5 Q72.2 111 79 111.3 Q87.8 110.7 87.8 115 Q88 119 81 119 Q72.2 119.3 72.2 115.5 M92 113.6 Q92 109.9 99.7 109.7 Q106.2 110.1 106.2 113.9 Q106 117.9 98.5 117.9 Q92 117.7 92 113.6 M107.8 111.6 Q107.8 106.9 113 107.3 Q121 106.4 121 110.9 Q121.3 114.9 115.8 114.9 Q107.8 115.3 107.8 111.6 M116.6 105.9 Q116.6 102.4 123.9 102.1 Q129.2 102.8 129.2 106.4 Q128.9 110.4 121.9 110.4 Q116.6 110.1 116.6 105.9',
      role: 'soft',
    },
    {
      d: 'M32.8 91.1 Q32.8 88.3 40.7 87.8 Q45.8 88.8 45.8 91.8 Q45.5 95.3 37.9 95.3 Q32.8 94.8 32.8 91.1 M42.4 88.7 Q42.4 84.7 47.9 85.1 Q55.4 84.4 55.4 88.2 Q55.6 91.7 49.9 91.7 Q42.4 92.1 42.4 88.7 M56.7 85.5 Q56.7 82.3 63.8 82.1 Q69.7 82.5 69.7 85.8 Q69.5 89.3 62.6 89.3 Q56.7 89.1 56.7 85.5 M73.5 85.7 Q73.5 81.5 78.6 82 Q86.5 81 86.5 85 Q86.8 88.5 81.4 88.5 Q73.5 89 73.5 85.7 M90.3 85.3 Q90.3 82.3 97.8 82 Q103.3 82.7 103.3 85.8 Q103.1 89.3 95.8 89.3 Q90.3 89 90.3 85.3 M104.6 88.8 Q104.6 84.7 109.9 85.1 Q117.6 84.3 117.6 88.2 Q117.9 91.7 112.3 91.7 Q104.6 92.1 104.6 88.8 M114.2 91.4 Q114.2 88.3 121.5 88 Q127.2 88.6 127.2 91.8 Q127 95.3 119.9 95.3 Q114.2 95 114.2 91.4',
    },
    { d: 'M120 122 l6 -3 M124 132 l6 -3 M128 142 l6 -3', role: 'ambient' },
    { d: 'M28 128 Q38 132 48 129', role: 'soft' },
    { d: 'M151 124 L145 136 H148 L142 148 H160 L154 136 H157 Z' },
    {
      d: dots([
        [30, 30],
        [52, 18],
        [74, 40],
        [96, 22],
        [118, 36],
        [140, 20],
        [20, 58],
        [44, 52],
        [66, 64],
        [90, 54],
        [112, 66],
        [134, 54],
        [150, 80],
        [14, 90],
        [60, 70],
        [102, 68],
      ]),
      role: 'ambient',
    },
    { d: 'M4 150 H156', role: 'ambient', dashed: true },
  ],
  /**
   * The two longswords Tywin has made from Ice, crossed over the smith's
   * fire. "Two Swords" (episode 31) opens on the greatsword melted down and
   * reforged, with its wolf-pelt scabbard burning on that fire; in A Storm of
   * Swords Tywin shows Tyrion the two new blades, black and red, in Tyrion IV
   * (chapter 176), before the stage's first chapter; the books tell where the
   * steel came from only later (chapter 216), so the drawing shows two new
   * blades and nothing of their origin. The far sword is hidden
   * where the near one crosses it. The accent is the ripple in the near
   * blade's steel, which is dark, so both blades are hatched.
   */
  'season-4': [
    { d: circle(80, 25, 5), transform: TURNED_RIGHT },
    { d: SWORD_GRIP, transform: TURNED_RIGHT },
    { d: SWORD_GUARD, transform: TURNED_RIGHT },
    {
      d: 'M75 55 V82.6 M75 94.6 V136 L80 146 L85 136 V101.4 M85 89.4 V55',
      transform: TURNED_RIGHT,
    },
    {
      d: 'M81 66 l4 -3 M81 78 l4 -3 M81 114 l4 -3 M81 126 l4 -3',
      transform: TURNED_RIGHT,
      role: 'ambient',
    },
    { d: circle(80, 25, 5), transform: TURNED_LEFT },
    { d: SWORD_GRIP, transform: TURNED_LEFT },
    {
      d: 'M77 35 L83 38 M77 40 L83 43 M77 45 L83 48',
      transform: TURNED_LEFT,
      role: 'soft',
    },
    { d: SWORD_GUARD, transform: TURNED_LEFT },
    { d: 'M75 55 V136 L80 146 L85 136 V55', transform: TURNED_LEFT },
    { d: 'M80 57 V138', transform: TURNED_LEFT, role: 'soft' },
    {
      d: 'M77.5 62 q2 5 0 10 t0 10 t0 10 t0 10 t0 10 t0 10 t0 10',
      transform: TURNED_LEFT,
      role: 'accent',
    },
    {
      d: 'M81 66 l4 -3 M81 78 l4 -3 M81 90 l4 -3 M81 102 l4 -3 M81 114 l4 -3 M81 126 l4 -3',
      transform: TURNED_LEFT,
      role: 'ambient',
    },
    {
      d: 'M72 150 Q66 140 72 132 Q73 138 77 140 Q74 128 80 118 Q84 130 83 138 Q87 136 88 130 Q94 140 88 150',
    },
    { d: 'M78 150 Q76 144 80 138 Q84 144 82 150', role: 'soft' },
    { d: 'M30 150 H130', role: 'ambient', dashed: true },
  ],
  /**
   * The Titan of Braavos astride the mouth of the harbour, one fist raised,
   * its feet on the two stone ridges, with a galley passing under it between
   * its legs. Arya sails under it in "The House of Black and White"
   * (episode 42) and in Arya I of A Feast for Crows (chapter 232). Both media
   * put her aboard a Braavosi ship bound for the city at the end of the
   * season before (episode 40; Arya XIII, chapter 218), the show sailed under
   * the Titan in season 4, and the city's drawing has been the Titan since it
   * was named, so the landmark shows nothing past the season's start. The
   * ridges' far faces and the Titan's far side are hatched; the accent is
   * the helm.
   */
  'season-5': [
    {
      d: 'M22 152 L26 132 L38 122 H60 L68 132 L70 152 M90 152 L92 132 L100 122 H122 L134 132 L138 152',
    },
    { d: 'M46 122 L68 80 M58 122 L80 90 L102 122 M114 122 L92 80' },
    { d: 'M66 80 H94 L97 90 H63 Z' },
    { d: 'M68 80 L66 54 M92 80 L94 54 M64 54 H96' },
    {
      d: 'M80 56 V78 M71 90 L70 86 M80 90 V86 M89 90 L90 86 M50 106 L60 108 M110 106 L100 108',
      role: 'soft',
    },
    { d: 'M74 54 V42 Q80 32 86 42 V54 M74 47 H86 M80 34 V26', role: 'accent' },
    {
      d: 'M96 54 L110 40 L112 24 M92 62 L104 44 L105 24 M103 24 H115 L116 16 Q109 10 102 16 Z',
    },
    { d: 'M64 54 L56 80 M68 62 L62 82' },
    {
      d: 'M86 62 l4 -2 M86 70 l4 -2 M122 132 l4 -2 M125 141 l4 -2 M58 132 l4 -2 M60 141 l4 -2',
      role: 'ambient',
    },
    { d: 'M68 146 H92 L88 152 H72 Z M80 146 V140 M80 122 V116' },
    { d: 'M72 122 H88 Q91 131 88 140 H72 Q69 131 72 122 Z', role: 'soft' },
    ...SEA,
  ],
  /**
   * A heart tree in the snow: a weirwood's gnarled pale bole, its roots
   * over the ground and its limbs sprawling wide under clumps of red leaves,
   * with a black pool beside it, as in Winterfell's godswood. Bran looks
   * into the past through the weirwoods in "Home" (episode 52) and in
   * Bran III of A Dance with Dragons (chapter 306), which the episode
   * adapts. Both media have shown the godswood's heart tree since their
   * first episode and Catelyn I (chapter 3), and its face is left out, so
   * the tree shows nothing past the season's start. The bark is pale, so it
   * is not hatched; the leaves' undersides are. The accent is the leaves.
   */
  'season-6': [
    {
      d: 'M66 150 Q70 136 66 124 Q62 110 70 100 Q76 92 72 82 M96 150 Q92 138 96 126 Q100 112 92 102 Q86 94 90 84',
    },
    {
      d: 'M66 150 Q54 144 40 150 M68 142 Q58 136 48 138 M96 150 Q108 144 120 150 M94 140 Q104 134 112 136',
    },
    {
      d: 'M72 82 Q58 78 42 81 Q32 83 26 81 M74 90 Q62 72 52 63 M90 84 Q104 80 120 82 Q130 83 136 81 M88 90 Q100 72 110 63 M81 88 Q83 70 80 54',
    },
    { d: 'M80 146 Q76 132 80 120 M78 110 Q80 100 78 94', role: 'soft' },
    {
      d: 'M13 74 Q11 64.9 19.5 64.9 Q21.7 58.5 29.3 62.2 Q39 60.4 39 69.5 Q43 77 32.5 78.6 Q26 83.1 19.5 78.6 Q10 78.6 13 74 Z M38 56 Q36 46.2 45 46.2 Q47.3 39.3 55.5 43.3 Q66 41.3 66 51.1 Q70 59.3 59 60.9 Q52 65.8 45 60.9 Q35 60.9 38 56 Z M65 46 Q63 35.5 72.5 35.5 Q75 28.2 83.8 32.4 Q95 30.3 95 40.8 Q99 49.5 87.5 51.3 Q80 56.5 72.5 51.3 Q62 51.3 65 46 Z M96 56 Q94 46.2 103 46.2 Q105.3 39.3 113.5 43.3 Q124 41.3 124 51.1 Q128 59.3 117 60.9 Q110 65.8 103 60.9 Q93 60.9 96 56 Z M123 74 Q121 64.9 129.5 64.9 Q131.7 58.5 139.3 62.2 Q149 60.4 149 69.5 Q153 77 142.5 78.6 Q136 83.1 129.5 78.6 Q120 78.6 123 74 Z',
      role: 'accent',
    },
    {
      d: 'M20 86 l4 -3 M46 68 l4 -3 M104 68 l4 -3 M130 86 l4 -3',
      role: 'ambient',
    },
    {
      d: 'M102 156 Q120 150 142 154 Q150 158 138 162 Q118 166 104 162 Q96 159 102 156 Z',
    },
    { d: 'M110 158 H122 M126 157 H134', role: 'ambient' },
    {
      d: dots([
        [20, 26],
        [142, 22],
        [12, 108],
        [150, 112],
        [34, 124],
        [128, 120],
        [50, 100],
        [114, 100],
        [60, 22],
        [104, 20],
      ]),
      role: 'ambient',
    },
    { d: 'M8 152 H60 M146 152 H152', role: 'ambient', dashed: true },
  ],
} satisfies Drawings
