import { type Drawings, moved, softened, type Stroke } from '~/data/art/stroke'
import { circle } from '~/lib/svg/primitives'

const PUPPET: Stroke[] = [
  {
    d: 'M-11 23Q-32 6 -23 -18C-16 -40 19 -39 24 -19Q31 8 12 23L14 34Q47 40 51 71M-11 23L-14 34Q-47 40 -51 71',
  },
  { d: 'M-15 35L0 53L15 35M-20 -9L-16 -19' },
  { d: circle(30, -68, 10), role: 'accent' },
  { d: 'M6 -22L26 -59' },
]

export const ELECTION_ABILITY_DRAWINGS = {
  'needle-people': [
    ...moved(softened(PUPPET), 'translate(33 71) scale(-.55 .55)'),
    ...moved(softened(PUPPET), 'translate(127 71) scale(.55)'),
    ...moved(PUPPET, 'translate(80 108) scale(1.04)'),
    {
      d: 'M92 14L99 23M133 30L148 25M122 44L139 52M15 134L30 123M141 131L154 144',
      role: 'ambient',
    },
  ],
  'riders-high': [
    { d: circle(116, 131, 34) },
    { d: circle(116, 131, 21) },
    { d: circle(35, 140, 26) },
    { d: circle(35, 140, 12) },
    {
      d: 'M116 132L91 61L72 58M107 125L86 75L68 88L41 87L13 75L24 99L59 119L80 117L67 139L35 140L63 121',
    },
    { d: 'M94 69L121 60L140 77L105 89ZM116 64L126 79', role: 'accent' },
    { d: 'M36 99L70 101L84 86M21 109L51 114' },
    {
      d: 'M8 179L104 170M72 184L150 171M5 53L52 64M51 78Q12 48 36 23L43 48L62 13L62 62',
      role: 'ambient',
    },
  ],
} satisfies Drawings
