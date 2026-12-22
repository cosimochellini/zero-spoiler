import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

import { zevilArt } from './zevil'
import { TROUPE_SPIDER } from './zoldyck'

const ILLUMI_NEEDLE: Stroke[] = [
  { d: circle(88, 46, 17), role: 'accent' },
  { d: 'M71 47 C73 57 103 57 105 47', role: 'soft' },
  { d: 'M76 38 Q80 32 88 31', role: 'soft' },
  { d: 'M86 62 L92 57 M92 61 L100 54 M98 58 L103 53', role: 'ambient' },
  { d: ellipse(86.5, 65, 5, 2), role: 'soft' },
  { d: 'M81.5 66 L70 170 L91.5 66' },
  { d: 'M86.5 68 L70.5 165', role: 'soft' },
  {
    d: 'M89 80 L87.5 84 M87.3 100 L85.6 104 M85.4 120 L83.8 124',
    role: 'ambient',
  },
]

export const FINAL_PHASE_DRAWINGS = {
  // Masta’s black sunglasses, seen with the referee’s suit in episode 19 /
  // chapter 33: empty frames and folded arms, never a face.
  masta: [
    { d: 'M26 100 L65 92 L70 116 Q52 134 32 120 Z' },
    { d: 'M84 88 L118 80 L126 104 Q112 123 90 114 Z' },
    { d: 'M30 104 L62 97 L66 114 Q49 127 35 117 Z', role: 'soft' },
    { d: 'M89 92 L115 85 L121 102 Q109 116 94 110 Z', role: 'soft' },
    { d: 'M65 94 Q72 86 85 90 M68 100 Q77 94 88 96', role: 'accent' },
    { d: 'M26 100 L22 94 L60 62 Q65 58 70 62 L76 68', role: 'soft' },
    { d: 'M118 80 L126 76 L138 100 L140 108 Q140 114 134 114', role: 'soft' },
    { d: 'M35 108 L40 119 M44 106 L50 122 M54 104 L60 118', role: 'ambient' },
    { d: 'M96 96 L102 112 M105 94 L111 108 M113 92 L117 101', role: 'ambient' },
    { d: 'M28 123 Q48 141 72 120 M90 117 Q112 130 129 107', role: 'soft' },
    { d: 'M60 62 L63 66 M66 62 L69 66', role: 'soft' },
    shadow(80, 184, 46),
  ],
  // One round-headed needle, held point down: the pin Gittarackur draws out
  // of his ear to become Illumi again, episode 20 / chapter 35. A single
  // pin upright, where the disguise's pins fan out; no face, no later throw.
  illumi: [
    {
      d: 'M75 15 C29 10 18 46 20 85 Q22 146 6 167 L27 159 L24 173 Q56 158 52 99 L49 70 Q48 46 75 30 Q110 46 109 74 L105 121 Q104 158 135 175 L131 158 L154 169 Q140 145 140 74 Q139 10 75 15 Z',
    },
    {
      d: 'M75 15 V30 M57 28 C17 58 51 115 24 151 M105 32 C139 59 107 109 133 148 M43 60 Q38 83 46 112 Q47 131 38 144',
      role: 'soft',
    },
    {
      d: 'M27 86 l6 -12 M27 104 l6 -12 M26 122 l7 -12 M128 79 l6 -12 M128 97 l7 -12 M129 115 l7 -12',
      role: 'ambient',
    },
    ...moved(ILLUMI_NEEDLE, 'translate(7 34) scale(0.85)'),
    shadow(80, 186, 60),
  ],
} satisfies Drawings

/** Illumi's later stages: the disguise worn again, and the Troupe. */
export const finalPhaseRedrawn: Redrawings = {
  illumi: [
    // Gittarackur's four pins fanned, the disguise's own drawing: he comes
    // to the vote for the next chairman as Gittarackur, episode 137 /
    // chapter 320.
    { episode: 137, chapter: 320, value: zevilArt.gittarackur },
    // The single needle again, his first drawing: he sits with Hisoka in an
    // airship bar as himself, episode 139 / chapter 323.
    { episode: 139, chapter: 323, value: FINAL_PHASE_DRAWINGS.illumi },
    // The same needle, and beside it the Troupe's spider as a symbol with
    // no number on it: at Hisoka's request he joins the Phantom Troupe and
    // introduces himself at its table, chapter 377. The anime ends before.
    {
      episode: 148,
      chapter: 377,
      source: 'chapter',
      value: [
        ...moved(FINAL_PHASE_DRAWINGS.illumi, 'translate(49 20) scale(0.7)'),
        ...moved(TROUPE_SPIDER, 'translate(29 100) scale(1.25)'),
      ],
    },
  ],
}
