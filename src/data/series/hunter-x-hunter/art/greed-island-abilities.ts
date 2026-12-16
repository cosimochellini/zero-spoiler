import { type Drawings, moved, softened, type Stroke } from '~/data/art/stroke'
import { shadow } from '~/lib/svg/primitives'

import { BINOLT_SCISSORS, BISCUIT_COOKIE, DEVIL_HEAD } from './greed-island'

/**
 * Gon's clenched right fist from the knuckles, its fingers curled over and
 * the thumb across them, with open rays of aura around it in the muted ink:
 * Rock, the first part of his Jajanken to work. It sits beside the rod, off
 * the object.
 */
export const GON_FIST: Stroke[] = [
  {
    d: 'M10 112 Q13 100 20 102 Q24 96 30 100 Q35 95 40 100 Q46 98 47 106 L46 124 C45 134 38 138 29 138 C18 138 11 132 10 122 Z',
  },
  {
    d: 'M20 102 Q19 110 21 114 M30 100 Q29 108 31 113 M40 100 Q39 108 41 113 M11 120 C20 112 32 114 38 122',
    role: 'soft',
  },
  { d: 'M17 137 L16 150 M41 133 L42 146', role: 'soft' },
  {
    d: 'M6 96 l-4 -6 M18 90 l-2 -8 M32 88 V79 M46 90 l4 -7 M56 104 l8 -3 M4 132 l-3 5',
    role: 'ambient',
  },
]

/** The strokes with the first, the object's outline, put in tint. */
function accented(strokes: Stroke[]): Stroke[] {
  return strokes.map((stroke, at) =>
    at === 0 ? { ...stroke, role: 'accent' } : stroke,
  )
}

/** A whole devil standing, head to feet, centred on x 80. */
const DEVIL: Stroke[] = [
  ...accented(DEVIL_HEAD),
  // Shoulders, arms hanging open, torso and legs.
  {
    d: 'M68 66 Q60 70 50 74 Q42 78 40 92 L36 118 M92 66 Q100 70 110 74 Q118 78 120 92 L124 118',
  },
  {
    d: 'M68 66 L66 120 Q66 128 70 132 L68 172 H78 L80 136 L82 172 H92 L90 132 Q94 128 94 120 L92 66',
  },
  {
    d: 'M36 118 Q32 126 38 130 Q44 128 42 120 M124 118 Q128 126 122 130 Q116 128 118 120',
    role: 'soft',
  },
  { d: 'M68 96 Q80 100 92 96 M66 120 Q80 124 94 120', role: 'soft' },
  { d: 'M88 72 l5 -3 M89 84 l4 -2 M89 108 l4 -2', role: 'ambient' },
]

export const GREED_ISLAND_ABILITY_DRAWINGS = {
  // A hand from the white cuff of a cloak, its cross-shaped symbol in tint,
  // closed on a forearm, with the blast bursting between its fingers in open
  // rays: Little Flower, which the Bomber turns on the player who attacks
  // him from behind, episode 64 / chapter 142.
  'little-flower': [
    // The target's forearm across the box, its far side hatched.
    { d: 'M0 120 C44 112 100 104 160 94 M0 168 C46 158 102 146 160 134' },
    {
      d: 'M124 104 l6 -4 M138 102 l6 -4 M150 100 l6 -4 M6 122 l6 -4',
      role: 'ambient',
    },
    // The sleeve and cuff, from the top left.
    { d: 'M8 18 L40 58 M40 4 L72 44' },
    { d: 'M40 58 Q60 60 72 44 Q52 42 40 58', role: 'soft' },
    {
      d: 'M51 48 H56 V44 H61 V48 H66 V53 H61 V57 H56 V53 H51 Z',
      role: 'accent',
    },
    // The back of the hand, laid on the arm, and four fingers curled round
    // its near side.
    { d: 'M44 62 C50 80 56 96 60 110 M72 46 C86 64 100 82 112 100' },
    {
      d: 'M60 110 Q58 132 66 150 Q70 156 74 150 L72 112 M72 112 Q74 134 80 150 Q84 156 88 150 L86 110 M86 110 Q88 132 94 148 Q98 154 102 148 L100 106 M100 106 Q102 126 106 140 Q110 146 113 140 L112 100',
    },
    { d: 'M66 104 Q74 98 80 104 M92 100 Q100 94 106 100', role: 'soft' },
    // The blast bursting between the fingers, open rays.
    {
      d: 'M78 156 L70 196 M92 156 L98 194 M64 152 L36 186 M108 148 L138 178 M58 140 L20 160 M116 136 L152 152',
      role: 'ambient',
    },
  ],
  // A bomb conjured on a forearm, a round body seen 3/4 with its far side
  // hatched, and its counter window in tint, left blank: Countdown, the bombs
  // that appear on the alliance's bodies, episode 64 / chapter 143. No
  // digits.
  'countdown-bomb': [
    { d: 'M0 118 C44 110 100 102 160 92 M0 170 C46 160 102 148 160 136' },
    {
      d: 'M122 102 l6 -4 M136 100 l6 -4 M150 98 l6 -4 M126 144 l6 -4 M140 142 l6 -4',
      role: 'ambient',
    },
    // The bomb, a round body seen 3/4 sitting on the arm.
    { d: 'M44 118 C40 76 60 52 84 52 C108 52 126 74 122 110' },
    { d: 'M44 118 Q84 132 122 110', role: 'soft' },
    { d: 'M104 60 Q122 80 118 106', role: 'soft' },
    { d: 'M108 112 l6 -6 M114 98 l6 -6 M116 84 l5 -5', role: 'ambient' },
    // Its counter window, blank.
    {
      d: 'M58 80 Q58 76 62 76 H100 Q104 76 104 80 V94 Q104 98 100 98 H62 Q58 98 58 94 Z',
      role: 'accent',
    },
    { d: 'M62 102 L60 112 M100 102 L102 112', role: 'soft' },
    // The flare of its conjuring, open lines.
    { d: 'M84 40 V28 M62 46 l-6 -8 M106 46 l6 -8', role: 'ambient' },
  ],
  // Two of Razor's devils standing on the court, the near one's domed head in
  // tint and a smaller one behind: 14 Devils, the team he summons for the
  // dodgeball match, episode 69 / chapter 161. No number and no face.
  'fourteen-devils': [
    ...moved(
      softened(DEVIL),
      'translate(130 82) scale(0.56) translate(-80 -100)',
    ),
    ...moved(DEVIL, 'translate(-18 14)'),
    { d: 'M4 186 H156', role: 'ambient', dashed: true },
    shadow(62, 190, 34),
  ],
  // Gon's clenched fist with its open rays of aura, its outline in tint, and
  // the boulder it splits in the badlands: Rock, episode 65 / chapter 145.
  'rock': [
    ...moved(accented(GON_FIST), 'translate(-2 -132) scale(2)'),
    // The boulder split by the punch.
    { d: 'M100 150 L108 112 L128 96 L146 104 L156 136 L152 150' },
    { d: 'M126 98 L120 124 L128 150 M108 112 L120 124 L146 118', role: 'soft' },
    { d: 'M134 110 l6 -4 M140 122 l6 -4 M142 136 l6 -4', role: 'ambient' },
    { d: 'M110 84 l-4 -8 M124 78 l2 -9 M146 86 l6 -6', role: 'ambient' },
    { d: 'M2 150 H158', role: 'ambient' },
    shadow(80, 160, 60),
  ],
  // Gon's open right hand from the cuff of his jacket, palm out, the hand in
  // tint and a few short open lines where the aura should leave it: Paper,
  // which does nothing on its first try, episode 65 / chapter 145.
  'paper': [
    {
      d: 'M54 176 L54 140 Q46 124 38 112 Q32 102 40 98 Q46 96 52 106 L58 116 V58 Q58 50 65 50 Q72 50 72 58 V100 V46 Q72 38 80 38 Q88 38 88 46 V100 V52 Q88 44 95 44 Q102 44 102 52 V104 V66 Q102 60 108 60 Q114 60 114 66 V124 Q114 150 100 160 L100 176',
      role: 'accent',
    },
    { d: 'M72 100 V108 M88 100 V108 M102 104 V110', role: 'soft' },
    { d: 'M66 132 Q80 124 98 132 M70 146 Q84 140 96 146', role: 'soft' },
    { d: 'M58 116 Q62 124 66 132', role: 'soft' },
    {
      d: 'M48 176 L46 196 M106 176 L108 196 M48 176 Q77 184 106 176',
      role: 'soft',
    },
    { d: 'M100 186 l5 -3 M98 194 l6 -4', role: 'ambient' },
    {
      d: 'M60 30 l-3 -6 M80 24 V18 M100 30 l3 -6 M122 54 l6 -3 M38 82 l-6 -3',
      role: 'ambient',
    },
  ],
  // Cookie's two hands pressing down on a massage couch, the near hand in
  // tint, with drops of her aura lotion as open lines: Magical Esthetician,
  // which Biscuit shows Killua, episode 72 / chapter 171. No figure and no
  // face.
  'magical-esthetician': [
    ...moved(accented(BISCUIT_COOKIE), 'translate(-140 38) scale(1.4)'),
    ...moved(
      softened(BISCUIT_COOKIE.slice(0, 2)),
      'translate(300 30) scale(-1.4 1.4)',
    ),
    { d: 'M6 150 Q80 138 154 150', role: 'soft' },
    { d: 'M6 150 L10 166 H150 L154 150', role: 'soft' },
    { d: 'M30 164 l6 -4 M70 164 l6 -4 M110 164 l6 -4', role: 'ambient' },
    shadow(80, 180, 60),
  ],
  // Binolt's scissors, one grip in tint, closing on a lock of hair with
  // its cut end and a few loose strands: Scissor Hands, the hair he cuts
  // from Biscuit and eats, episode 63 / chapter 137.
  'scissor-hands': [
    ...moved(
      BINOLT_SCISSORS.map((stroke, at) =>
        at === 6 ? { ...stroke, role: 'soft' as const } : stroke,
      ),
      'translate(72 118) rotate(34) scale(0.62) translate(-80 -100)',
    ),
    // The lock of hair, its strands waving down to the cut end.
    {
      d: 'M98 20 C112 40 100 58 112 76 C124 94 110 112 118 130 M108 18 C122 38 110 58 122 76 C134 94 122 112 130 128 M118 20 C132 40 120 60 132 78 C142 94 134 110 140 126',
      role: 'soft',
    },
    { d: 'M96 20 Q108 10 120 20', role: 'soft' },
    { d: 'M116 132 L142 124', role: 'soft' },
    { d: 'M120 144 l-4 10 M132 140 l2 10 M142 134 l6 8', role: 'ambient' },
    shadow(80, 186, 50),
  ],
} satisfies Drawings
