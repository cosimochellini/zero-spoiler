import type { Drawings, Redrawings, Stroke } from '~/data/art/stroke'
import { circle, ellipse, shadow, wave } from '~/lib/svg/primitives'

/**
 * The groups of the Wano saga, one large object each. Drawn from the wiki's
 * text: `docs/content-provenance/one-piece-factions-wano.md` says which marks
 * are its own and which are the drawing's.
 */
export const wanoFactionArt = {
  // An open sack of food, for the thefts from the farm: the page tells only
  // the theft. The sack, the daikon and the fish in it are ours.
  'mt-atama-thieves': [
    { d: 'M58 84 V52 C58 44 80 44 80 52 V84' },
    {
      d: 'M66 46 C58 38 50 36 42 40 M68 46 C64 34 64 24 68 14 M71 46 C76 34 84 28 92 30',
    },
    { d: 'M60 58 H68 M72 66 H80 M60 74 H66', role: 'soft' },
    {
      d: 'M92 84 C88 68 92 56 101 46 L94 28 C104 34 114 34 124 28 L112 48 C119 58 119 72 114 84',
    },
    { d: 'M101 47 L112 48 M98 62 C104 58 110 60 112 64', role: 'soft' },
    {
      d: 'M34 84 C44 78 50 82 58 83 M80 84 L92 84 M114 84 C120 80 124 82 128 86 C116 98 48 98 34 84',
    },
    {
      d: 'M34 84 C12 104 8 138 18 164 C26 182 56 184 82 184 C108 184 136 182 144 164 C154 138 150 104 128 86',
    },
    {
      d: 'M30 90 C48 106 116 106 133 91 M28 98 C48 114 116 114 136 98',
      role: 'accent',
    },
    {
      d: 'M126 106 C134 114 132 126 138 134 M122 108 C124 118 120 126 122 134',
    },
    {
      d: 'M50 114 C42 132 42 150 48 166 M80 116 C78 130 80 142 78 152',
      role: 'soft',
    },
    {
      d: 'M112 160 l12 -12 M112 172 l18 -18 M124 173 l12 -12',
      role: 'ambient',
    },
    shadow(82, 191, 66),
  ],

  // The bowl of soba they knock to the ground, chapter 927 and episode 920.
  // Its shape, its band and the chopsticks are ours.
  'kyoshiro-family': [
    { d: ellipse(88, 98, 17, 54), transform: 'rotate(-14 88 98)' },
    { d: 'M75 46 C44 50 20 76 20 108 C20 138 56 160 101 150' },
    { d: 'M23 88 L10 88 C6 100 6 116 13 128 L25 126' },
    {
      d: 'M58 52 C40 76 42 122 74 152 M50 55 C32 78 34 120 64 151',
      role: 'soft',
    },
    {
      d: 'M92 100 C108 104 110 128 104 142 C98 156 118 164 134 156 C150 148 152 166 138 172 M88 110 C102 114 102 134 96 146 C88 162 108 176 128 170 M85 122 C94 126 94 138 88 150 C78 170 100 184 122 180 C136 178 146 184 152 178',
      role: 'accent',
    },
    { d: 'M112 66 L152 18 L155 21 L115 69 Z' },
    { d: 'M118 86 L157 48 L159 51 L121 89 Z' },
    { d: 'M30 122 l10 -10 M34 134 l12 -12 M42 143 l10 -10', role: 'ambient' },
    shadow(82, 190, 68),
  ],

  // A ninja's hood with nobody in it. The page says only that they are ninja:
  // the hood, its knot and its scarf are ours.
  'orochi-oniwabanshu': [
    {
      d: 'M78 14 C44 14 28 42 28 82 C28 110 36 132 50 148 C70 158 90 158 108 148 C122 132 130 110 130 82 C130 42 112 14 78 14 Z',
    },
    {
      d: 'M40 76 C62 68 96 68 118 76 C119 86 117 94 113 102 C92 95 66 95 45 102 C41 94 39 86 40 76 Z',
      role: 'accent',
    },
    { d: 'M45 102 C70 112 94 130 108 148 M113 102 C104 110 96 116 88 120' },
    { d: 'M42 116 C58 122 74 134 84 152', role: 'soft' },
    { d: 'M78 14 C80 32 80 52 79 70 M50 34 C44 46 42 58 41 72', role: 'soft' },
    { d: circle(134, 84, 5) },
    {
      d: 'M138 81 C146 70 152 68 158 70 C156 78 150 84 139 86 M137 89 C146 96 150 108 148 122 C140 118 134 104 132 89',
    },
    {
      d: 'M50 148 C36 154 24 164 18 180 C56 190 104 190 142 180 C136 164 122 154 108 148',
    },
    { d: 'M36 164 C64 176 98 176 124 163', role: 'soft' },
    { d: 'M106 44 l8 -8 M112 54 l8 -8 M118 63 l6 -6', role: 'ambient' },
    shadow(80, 194, 64),
  ],

  // The bow of their ship and the corpse that is its figurehead, chapter 957
  // (p. 7) and episode 958. The head hangs away from the reader; the ribs, the
  // rope and the hull are ours.
  'rocks-pirates': [
    { d: 'M164 72 L92 80 C90 116 102 148 128 172' },
    { d: 'M164 62 L88 70 L92 80 M164 40 L140 43 V65 M112 47 V67 M88 50 V70' },
    { d: 'M88 50 L140 43' },
    {
      d: 'M93 96 L164 90 M97 116 L164 112 M106 136 L164 133 M118 156 L164 154',
      role: 'soft',
    },
    { d: 'M90 74 L40 34 L36 38 L88 82' },
    {
      d: 'M76 74 C60 72 48 84 46 102 C45 120 53 133 67 134 C81 132 89 117 88 101 C87 88 84 80 76 74 Z',
      role: 'accent',
    },
    {
      d: 'M69 74 C65 94 65 114 67 134 M50 89 C62 84 76 86 86 92 M46 102 C59 97 77 99 88 105 M48 115 C61 110 76 112 85 118',
      role: 'soft',
    },
    { d: 'M57 78 C52 60 34 52 20 62 C8 72 12 92 28 95 C37 96 44 93 49 88' },
    {
      d: 'M15 86 L9 106 M22 93 L18 116 M30 95 L28 118 M37 95 L37 112',
      role: 'soft',
    },
    {
      d: 'M48 116 C40 128 38 138 40 150 M40 150 L33 160 M40 150 L40 164 M40 150 L48 160',
    },
    {
      d: 'M67 134 C66 146 74 154 84 158 L106 163 M78 130 C80 140 88 147 99 150',
    },
    { d: 'M58 48 C48 62 54 70 64 74 M64 52 C58 62 60 68 70 71' },
    { d: wave(176), role: 'ambient' },
    { d: wave(188), role: 'ambient' },
  ],

  // A drawstring purse on its side, the money out of it: Kin'emon steals the
  // family's money, chapter 960 (p. 9–10) and episode 960. The purse, its cord
  // and the oval coins are ours.
  'hyogoro-family': [
    {
      d: 'M76 70 C48 52 14 72 10 112 C8 146 34 168 64 164 C74 162 82 156 88 148',
    },
    {
      d: 'M76 70 C84 62 94 56 106 54 C102 66 110 74 106 84 C114 92 108 104 112 114 C106 124 112 134 106 146 C100 150 94 150 88 148',
    },
    {
      d: 'M76 70 C88 92 94 122 88 148 M78 72 C84 44 104 28 124 34 C138 38 136 52 124 50 M80 78 C98 42 126 14 148 22',
      role: 'accent',
    },
    {
      d: 'M88 78 L104 72 M92 96 L108 94 M94 114 L110 116 M92 132 L107 134',
      role: 'soft',
    },
    {
      d: 'M62 80 C42 86 30 98 26 114 M66 142 C52 146 42 144 34 138',
      role: 'soft',
    },
    { d: ellipse(126, 128, 17, 9), transform: 'rotate(-20 126 128)' },
    { d: ellipse(142, 156, 15, 8), transform: 'rotate(12 142 156)' },
    { d: ellipse(108, 166, 17, 9), transform: 'rotate(-6 108 166)' },
    { d: ellipse(66, 180, 15, 7) },
    {
      d: 'M118 131 L134 125 M135 154 L149 158 M99 167 L117 165 M59 180 H73',
      role: 'soft',
    },
    { d: 'M18 134 l12 -12 M22 146 l14 -14 M32 154 l12 -12', role: 'ambient' },
    shadow(84, 192, 68),
  ],

  // The family's crest, two crossed cutlasses, on the back of a vest: Yasuie's
  // men wear it, chapter 943 (p. 2) and episode 940. The cut of the vest and
  // of the blades is ours.
  'shimotsuki-family': [
    {
      d: 'M58 20 C50 24 40 28 28 32 C34 50 34 66 26 82 V180 H134 V82 C126 66 126 50 132 32 C120 28 110 24 102 20',
    },
    { d: 'M58 20 C70 28 90 28 102 20 C98 12 62 12 58 20 Z' },
    {
      d: 'M38 34 C42 52 40 70 34 84 M122 34 C118 52 120 70 126 84',
      role: 'soft',
    },
    {
      d: 'M108 62 C102 88 84 112 60 128 L54 121 C74 104 92 84 108 62 Z M52 62 C58 88 76 112 100 128 L106 121 C86 104 68 84 52 62 Z',
      role: 'accent',
    },
    { d: 'M50 114 C46 122 54 134 64 134 M110 114 C114 122 106 134 96 134' },
    {
      d: 'M54 128 L43 139 L47 143 L58 132 M106 128 L117 139 L113 143 L102 132',
    },
    { d: 'M26 166 H134 M26 172 H134', role: 'soft' },
    {
      d: 'M56 152 C54 157 54 162 55 166 M96 154 C95 158 95 162 96 166',
      role: 'soft',
    },
    { d: 'M108 154 l10 -10 M112 162 l14 -14 M122 164 l8 -8', role: 'ambient' },
    shadow(80, 191, 60),
  ],
} satisfies Drawings

/**
 * The Mt. Atama Thieves' symbol, first seen with a sacred rope: it looks like
 * Shutenmaru's hair, a topknot between two upright braids. Chapter 921 (p. 11),
 * episode 912. The strands, the ties and the paper strips are ours.
 */
const THIEVES_SYMBOL: Stroke[] = [
  {
    d: 'M66 112 C60 92 62 72 70 58 C58 48 60 28 80 16 C100 28 102 48 90 58 C98 72 100 92 94 112',
  },
  { d: 'M69 58 H91 V68 H69 Z', role: 'accent' },
  {
    d: 'M80 24 V50 M72 34 C72 42 74 48 76 52 M88 34 C88 42 86 48 84 52 M74 76 V108 M86 76 V108',
    role: 'soft',
  },
  {
    d: 'M30 112 C20 104 20 94 30 88 C20 80 20 70 30 64 C22 56 24 42 34 32 C44 42 46 56 38 64 C48 70 48 80 38 88 C48 94 48 104 38 112',
  },
  {
    d: 'M130 112 C140 104 140 94 130 88 C140 80 140 70 130 64 C138 56 136 42 126 32 C116 42 114 56 122 64 C112 70 112 80 122 88 C112 94 112 104 122 112',
  },
  {
    d: 'M30 64 H38 M30 88 H38 M122 64 H130 M122 88 H130 M24 98 L42 78 M24 76 L38 62 M136 98 L118 78 M136 76 L122 62',
    role: 'soft',
  },
  {
    d: 'M6 118 C40 106 120 106 154 118 C152 130 148 136 142 140 C104 130 56 130 18 140 C12 136 8 130 6 118 Z',
  },
  {
    d: 'M24 114 L34 135 M44 111 L56 132 M66 109 L78 132 M90 109 L102 133 M112 111 L124 136 M134 115 L141 134',
    role: 'soft',
  },
  {
    d: 'M46 134 H60 L52 148 H62 L50 168 L52 154 H42 Z M100 134 H114 L118 154 H108 L110 168 L98 148 H108 Z',
  },
  { d: 'M80 133 V146 M74 146 H86 L90 172 H70 Z' },
  { d: 'M76 152 L74 170 M84 152 L86 170', role: 'soft' },
  shadow(80, 188, 60),
]

export const wanoFactionRedrawn: Redrawings = {
  // One stage for each medium: the anime names them where it shows the symbol.
  'mt-atama-thieves': [
    { episode: 912, chapter: 921, source: 'episode', value: THIEVES_SYMBOL },
    { episode: 912, chapter: 921, source: 'chapter', value: THIEVES_SYMBOL },
  ],
}
