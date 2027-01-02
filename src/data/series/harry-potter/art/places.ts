import { moved } from '~/data/art/stroke'
import { circle, shadow, wave } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/** The first story's places and its heading, from the books' descriptions. */
export const PLACE_DRAWINGS = {
  // The Hogwarts letter (chapter 3), with its wax seal, an owl feather
  // and Harry’s taped glasses (chapter 2).
  'philosophers-stone': moved(
    [
      { d: 'M8 67L138 45L152 133L127 137M8 67L30 140' },
      { d: 'M8 67L63 94M138 45L96 89M40 131L58 104M152 133L102 100' },
      { d: 'M138 45L143 49L157 137L130 142', role: 'soft' },
      {
        d: 'M61 94Q58 84 69 82Q73 74 83 79Q94 76 96 87Q105 92 99 102Q102 114 90 115Q82 123 75 116Q65 120 62 110Q54 105 61 94ZM71 92L73 107M85 90L87 105M72 99L86 97',
        role: 'accent',
      },
      {
        d: 'M47 54Q40 30 74 18L68 28Q83 14 112 8Q105 28 87 36L92 37Q78 48 53 49',
        role: 'soft',
      },
      { d: 'M34 59Q63 34 99 16' },
      {
        d: 'M55 41L60 32M67 37L78 36M25 100L31 120M123 119L133 127',
        role: 'ambient',
      },
      { d: `${circle(49, 151, 22)} ${circle(110, 151, 22)}` },
      { d: 'M71 147H88V156H71ZM77 147V156M27 150L15 142M132 150L143 145' },
      { d: 'M35 147Q37 139 45 137M97 146Q100 139 107 137', role: 'soft' },
      shadow(80, 187, 52),
    ],
    'translate(21 24) scale(0.74)',
  ),
  // Number four of a row of houses all alike, its door the only thing in
  // tint, a low wall and a street lamp in front: chapter 1, episode 1.
  'privet-drive': [
    { d: 'M40 150 V86 H112 V150' },
    { d: 'M32 88 L76 52 L120 88' },
    { d: 'M98 70 V54 H106 V77', role: 'soft' },
    { d: 'M69 150 V118 H83 V150 M79 134 h0.01', role: 'accent' },
    {
      d: 'M48 100 H62 V112 H48 Z M90 100 H104 V112 H90 Z M55 100 V112 M97 100 V112',
    },
    { d: 'M48 124 H62 V140 H48 Z M90 124 H104 V140 H90 Z' },
    {
      d: 'M4 88 L22 73 L36 85 M8 88 V150 M156 86 L138 71 L116 85 M150 84 V150',
      role: 'soft',
    },
    { d: 'M10 158 H62 M90 158 H150 M10 164 H62 M90 164 H150' },
    { d: 'M134 164 V96 M129 96 L131 86 H137 L139 96 Z', role: 'soft' },
    {
      d: 'M52 80 l6 -5 M64 80 l12 -10 M76 80 l12 -10 M20 158 v6 M36 158 v6 M52 158 v6 M104 158 v6 M120 158 v6',
      role: 'ambient',
    },
    shadow(76, 178, 60),
  ],
  // The wax seal on the letter that invites a student, its ribbon in tint:
  // chapters 3 and 4, film 1. The castle is a later stage.
  'hogwarts': [
    {
      d: 'M80 18 Q96 12 106 24 Q122 24 126 40 Q140 50 134 66 Q142 82 130 94 Q128 110 112 114 Q100 126 84 120 Q68 128 56 116 Q40 114 36 98 Q22 88 28 72 Q20 56 34 44 Q38 28 54 26 Q64 14 80 18 Z',
    },
    { d: circle(81, 69, 38), role: 'soft' },
    { d: 'M58 46 H104 V74 Q102 94 81 102 Q60 94 58 74 Z' },
    { d: 'M71 56 V88 M91 56 V88 M71 72 H91' },
    { d: 'M66 56 H76 M86 56 H96 M66 88 H76 M86 88 H96', role: 'soft' },
    {
      d: 'M62 118 L46 172 L60 164 L68 176 L80 121 M94 120 L104 176 L114 164 L126 170 L108 115',
      role: 'accent',
    },
    {
      d: 'M40 60 q2 -10 8 -16 M38 76 q0 -4 0 -8 M118 94 l6 -8 M112 102 l8 -8',
      role: 'ambient',
    },
  ],
  // The crooked shops leaning over the cobbles, one striped awning in tint:
  // chapter 5, film 1, episode 2.
  'diagon-alley': [
    { d: 'M10 150 L16 62 L36 34 L58 58 L56 150' },
    { d: 'M150 150 L146 50 L122 24 L102 56 L104 150' },
    { d: 'M70 132 V84 L80 68 L91 84 V132', role: 'soft' },
    {
      d: 'M8 104 L62 96 L68 110 L6 118 Z M22 102 L20 116 M36 100 L36 114 M50 98 L52 112',
      role: 'accent',
    },
    {
      d: 'M24 72 H38 V88 H23 Z M31 72 V88 M116 60 H132 V78 H117 Z M124 60 V78',
    },
    { d: 'M116 92 H136 V104 H116 Z M114 116 H138 V150 M114 116 V150' },
    { d: 'M18 124 H44 V142 H17 M31 124 V142', role: 'soft' },
    { d: 'M102 78 H88 M90 78 V84 M84 84 H96 V94 H84 Z' },
    { d: 'M56 150 L74 132 H88 L104 150', role: 'soft' },
    {
      d: 'M20 162 q6 -4 12 0 M44 166 q6 -4 12 0 M70 160 q6 -4 12 0 M96 166 q6 -4 12 0 M122 161 q6 -4 12 0 M76 144 q4 -3 8 0',
      role: 'ambient',
    },
  ],
  // A hanging sign with what the pub is named for, a cauldron with a leak:
  // chapter 5, film 1, episode 1.
  'leaky-cauldron': [
    { d: 'M24 24 V176 M18 24 H30' },
    { d: 'M24 38 H128 M24 58 Q44 56 50 38', role: 'soft' },
    { d: 'M54 38 V50 M112 38 V50', role: 'soft' },
    { d: 'M42 50 H124 V134 H42 Z' },
    { d: 'M124 50 L129 54 V138 L124 134 M42 134 L47 138 H129', role: 'soft' },
    { d: 'M60 78 Q54 116 83 118 Q112 116 106 78', role: 'accent' },
    { d: 'M56 74 Q83 66 110 74 Q83 84 56 74 Z' },
    {
      d: 'M66 114 L62 122 M100 114 L104 122 M56 84 q-8 4 1 12 M110 84 q8 4 -1 12',
    },
    {
      d: 'M90 118 Q86 126 90 128 Q94 126 90 118 M90 142 v6 M90 154 v3',
      role: 'soft',
    },
    { d: 'M94 90 l8 -6 M94 98 l10 -8 M93 106 l9 -7', role: 'ambient' },
    shadow(34, 184, 24),
  ],
  // The white building that leans over the shops, its bronze doors in tint
  // at the top of the steps: chapter 5, film 1, episode 2.
  'gringotts': [
    { d: 'M34 144 L38 74 H122 L126 144' },
    { d: 'M30 74 L80 46 L130 74 Z' },
    { d: 'M52 57 L56 26 H104 L108 57 M50 26 H110 L104 18 H56 Z' },
    { d: 'M48 74 L46 144 M57 74 L56 144 M103 74 L104 144 M112 74 L114 144' },
    { d: 'M66 144 V102 Q80 86 94 102 V144 M80 95 V144', role: 'accent' },
    { d: 'M66 34 V48 M80 34 V42 M94 34 V48', role: 'soft' },
    {
      d: 'M26 144 H134 V152 H26 Z M18 152 H142 V160 H18 Z M10 160 H150 V168 H10 Z',
    },
    {
      d: 'M2 144 V108 L14 96 L24 106 M158 144 V104 L148 94 L136 104',
      role: 'soft',
    },
    {
      d: 'M118 82 l4 -4 M118 94 l5 -5 M119 106 l5 -5 M120 118 l5 -5 M121 130 l5 -5',
      role: 'ambient',
    },
    shadow(80, 182, 62),
  ],
  // The front of the station, two great arches and the clock between them in
  // tint: chapter 6, film 1, episode 2. The record opens at chapter 5, which
  // names the station; its front tells nothing more.
  'kings-cross': [
    { d: 'M12 150 V60 H148 V150' },
    { d: 'M20 150 V100 Q42 66 64 100 V150 M96 150 V100 Q118 66 140 100 V150' },
    {
      d: 'M26 150 V102 Q42 76 58 102 V150 M102 150 V102 Q118 76 134 102 V150',
      role: 'soft',
    },
    { d: 'M66 60 V34 H94 V60 M62 34 H98 M68 34 L80 16 L92 34' },
    { d: `${circle(80, 47, 9)} M80 47 V41 M80 47 L84 49`, role: 'accent' },
    { d: 'M72 150 V112 H88 V150 M12 68 H148' },
    { d: 'M42 86 V150 M26 118 H58 M118 86 V150 M102 118 H134', role: 'soft' },
    {
      d: 'M74 76 l4 -4 M74 88 l8 -8 M76 98 l8 -8 M80 106 l6 -6',
      role: 'ambient',
    },
    { d: 'M4 158 H156', role: 'ambient' },
    shadow(80, 172, 66),
  ],
  // The barrier between platforms nine and ten, and Harry's trolley half
  // through it, its cage in tint: chapter 6, film 1, episode 2.
  'platform-nine-and-three-quarters': [
    { d: 'M58 150 V52 H130 V150' },
    { d: 'M58 52 Q58 28 34 24 M130 52 Q130 28 154 24' },
    { d: 'M52 52 H136 V60 H52 Z' },
    {
      d: 'M58 74 H130 M58 90 H130 M58 106 H130 M100 122 H130 M100 138 H130',
      role: 'soft',
    },
    {
      d: 'M74 60 V74 M106 60 V74 M90 74 V90 M118 74 V90 M74 90 V106 M106 90 V106 M118 106 V122 M112 122 V138',
      role: 'soft',
    },
    { d: 'M96 146 H36 L24 104 H16 M96 118 H42 V146' },
    { d: `${circle(46, 156, 6)} ${circle(84, 156, 6)}` },
    {
      d: 'M54 118 V98 Q68 78 82 98 V118 M61 118 V91 M68 118 V88 M75 118 V91',
      role: 'accent',
    },
    { d: 'M68 88 V80 M42 132 H96', role: 'soft' },
    {
      d: 'M62 68 l4 -4 M122 68 l4 -4 M120 100 l6 -6 M122 116 l5 -5 M120 146 l6 -6',
      role: 'ambient',
    },
    shadow(76, 174, 64),
  ],
  // The hall from its door: four long tables, the candles in the air in tint
  // and the sky for a ceiling: chapter 7, film 1, episode 2.
  'great-hall': [
    { d: 'M10 150 V56 Q80 -6 150 56 V150' },
    { d: 'M52 104 V64 Q80 40 108 64 V104 Z' },
    {
      d: 'M10 56 L52 64 M150 56 L108 64 M10 150 L52 104 M150 150 L108 104',
      role: 'soft',
    },
    { d: 'M66 104 V74 Q71 66 76 74 V104 M84 104 V74 Q89 66 94 74 V104' },
    {
      d: 'M56 108 L22 150 M62 108 L44 150 M74 108 L66 150 M79 108 L78 150 M84 108 L94 150 M89 108 L106 150 M99 108 L124 150 M104 108 L138 150',
    },
    {
      d: 'M34 70 v9 M48 48 v8 M64 58 v7 M80 34 v9 M96 58 v7 M112 48 v8 M126 70 v9',
      role: 'accent',
    },
    {
      d: 'M20 92 V72 Q25 66 30 74 V92 Z M140 92 V72 Q135 66 130 74 V92 Z',
      role: 'soft',
    },
    {
      d: 'M58 30 h0.01 M100 28 h0.01 M72 24 h0.01 M88 46 h0.01 M40 40 h0.01 M120 38 h0.01',
      role: 'soft',
    },
    { d: 'M14 164 H146 M24 172 H136', role: 'ambient' },
  ],
  // The corridor itself, empty and going dark, a torch in tint on each wall:
  // chapter 7, film 1. The locked door is a later stage.
  'third-floor-corridor': [
    { d: 'M14 166 V50 Q80 -14 146 50 V166' },
    { d: 'M36 148 V60 Q80 14 124 60 V148', role: 'soft' },
    { d: 'M54 134 V70 Q80 42 106 70 V134', role: 'soft' },
    { d: 'M66 124 V80 Q80 62 94 80 V124' },
    { d: 'M14 166 L66 124 H94 L146 166' },
    { d: 'M22 112 H32 L27 134 Z M128 112 H138 L133 134 Z' },
    {
      d: 'M27 110 Q18 98 27 84 Q36 98 27 110 M133 110 Q124 98 133 84 Q142 98 133 110',
      role: 'accent',
    },
    {
      d: 'M68 92 l12 -14 M67 104 l22 -26 M67 116 l26 -30 M74 122 l19 -22 M84 123 l9 -10',
      role: 'ambient',
    },
    { d: 'M72 132 L52 164 M88 132 L108 164', role: 'ambient' },
    shadow(80, 178, 50),
  ],
  // The trees close over the path, and Hagrid's lamp, in tint, stands where
  // it goes in: chapter 15, film 1.
  'forbidden-forest': [
    { d: 'M30 156 Q38 110 28 62 L10 34 M28 62 Q34 40 32 14 M36 90 L54 66' },
    { d: 'M46 156 Q48 116 42 82 L54 66 L60 34 M54 66 L70 52' },
    {
      d: 'M130 156 Q122 108 132 64 L150 36 M132 64 Q126 40 130 14 M124 94 L106 70',
    },
    { d: 'M114 156 Q112 116 118 84 L106 70 L100 36 M106 70 L90 54' },
    {
      d: 'M70 132 V84 L64 66 M76 132 V86 L82 66 M88 132 V92 L96 78',
      role: 'soft',
    },
    { d: 'M20 156 Q28 150 32 156 M122 156 Q132 148 142 156', role: 'soft' },
    {
      d: 'M72 148 L75 132 H87 L90 148 Z M76 132 Q81 120 86 132 M81 146 Q77 141 81 136 Q85 141 81 146',
      role: 'accent',
    },
    { d: 'M52 172 Q74 156 76 150 M112 172 Q92 156 88 150', role: 'soft' },
    {
      d: 'M33 140 l7 -8 M34 124 l8 -9 M34 108 l7 -8 M118 140 l7 -8 M118 124 l7 -8 M120 108 l6 -7',
      role: 'ambient',
    },
    { d: 'M8 164 H44 M118 164 H152', role: 'ambient' },
  ],
} satisfies Record<string, Stroke[]>

/**
 * Hogwarts' castle on its rock over the lake, as the first-years see it from
 * the boats, one small boat with its lamp: chapter 6, film 1, episode 2.
 */
export const HOGWARTS_CASTLE: Stroke[] = [
  { d: 'M24 128 L36 104 L52 100 L108 98 L128 106 L140 128' },
  { d: 'M62 98 V50 L71 28 L80 50 V98 M62 50 H80' },
  { d: 'M42 101 V72 L49 56 L56 72 V100 M42 72 H56' },
  { d: 'M94 98 V62 L102 42 L110 62 V98 M94 62 H110' },
  { d: 'M118 102 V82 L124 68 L130 82 V108 M118 82 H130' },
  { d: 'M80 80 H94 M80 74 H94 M56 84 H62 M110 86 H118', role: 'soft' },
  {
    d: 'M71 58 v6 M71 72 v6 M102 70 v6 M49 80 v5 M124 90 v5 M87 88 v5',
    role: 'soft',
  },
  {
    d: 'M34 120 l8 -10 M46 124 l10 -16 M62 126 l8 -14 M100 126 l8 -14 M116 126 l6 -12',
    role: 'ambient',
  },
  {
    d: 'M58 160 Q72 168 86 160 M72 160 V146 M69 146 h6 v6 h-6 Z',
    role: 'accent',
  },
  { d: wave(140), role: 'ambient' },
  { d: wave(176), role: 'ambient' },
]

/**
 * The locked door of the third-floor corridor, its iron lock in tint and one
 * torch on the wall: chapter 9, film 1.
 */
export const LOCKED_DOOR: Stroke[] = [
  { d: 'M14 20 L46 48 V136 L14 166 M146 20 L114 48 V136 L146 166' },
  { d: 'M46 48 Q80 22 114 48', role: 'soft' },
  { d: 'M56 136 V74 Q80 46 104 74 V136 Z' },
  { d: 'M68 136 V64 M80 136 V60 M92 136 V64', role: 'soft' },
  { d: 'M56 84 H76 M56 120 H76' },
  {
    d: `M88 94 H102 V112 H88 Z ${circle(95, 101, 2)} M95 103 V108`,
    role: 'accent',
  },
  { d: 'M28 96 L32 72 H22 Z M27 72 Q20 62 27 52 Q34 62 27 72', role: 'soft' },
  { d: 'M46 136 H114 M46 136 L30 166 M114 136 L130 166 M80 136 V166' },
  {
    d: 'M120 60 l10 -10 M120 78 l14 -14 M120 96 l16 -16 M120 114 l16 -16 M122 130 l14 -14',
    role: 'ambient',
  },
  shadow(80, 178, 50),
]
