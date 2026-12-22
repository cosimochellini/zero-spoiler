import type { Drawings, Redrawings, Stroke } from '~/data/art/stroke'
import { shadow } from '~/lib/svg/primitives'

/** What both of the palace's drawings keep: its domes, towers and wall. */
const ROYAL_PALACE: Stroke[] = [
  {
    d: 'M14 138 L14 74 M38 74 L38 94.5 M11 74 L41 74 L41 70 L11 70 L11 74 M14 70 C15 52 37 52 38 70 M26 56 L26 42',
  },
  {
    d: 'M21 82 V94 M26 82 V94 M31 82 V94 M20 70 C21 60 24 57 26 56 C28 57 31 60 32 70',
    role: 'soft',
  },
  {
    d: 'M122 94.5 L122 74 M146 74 L146 138 M119 74 L149 74 L149 70 L119 70 L119 74 M122 70 C123 52 145 52 146 70 M134 56 L134 42',
  },
  {
    d: 'M129 82 V94 M134 82 V94 M139 82 V94 M128 70 C129 60 132 57 134 56 C136 57 139 60 140 70',
    role: 'soft',
  },
  {
    d: 'M38 100 L56.5 100 M103.5 100 L122 100 M46 106 L46 120 M52 106 L52 120 M108 106 L108 120 M114 106 L114 120',
    role: 'soft',
  },
  {
    d: 'M57 57 C57 26 103 26 103 57 M70 35 C70 26 90 26 90 35 M73 28 C73 22 87 22 87 28 M76 23 L79 2 H81 L84 23 M77.500 14 H82.500',
    role: 'accent',
  },
  {
    d: 'M2 146 V141 H10 V146 M18 146 V141 H26 V146 M34 146 V141 H42 V146 M50 146 V141 H58 V146 M102 146 V141 H110 V146 M118 146 V141 H126 V146 M134 146 V141 H142 V146 M150 146 V141 H158 V146',
    role: 'soft',
  },
  {
    d: 'M10 156 H24 M34 152 H48 M42 160 H56 M104 152 H118 M124 160 H138 M136 152 H150',
    role: 'ambient',
  },
  { d: 'M-2 164 H70 M90 164 H162', role: 'ambient' },
  shadow(80, 188, 54),
]

/** What both of East Gorteau's drawings keep: the country and the domes. */
const GORTEAU_COUNTRY: Stroke[] = [
  {
    d: 'M-4 88 C10 74 26 68 42 78 C52 72 58 72 64 76 M98 74 C112 62 132 62 146 74 C152 72 158 74 164 78',
    role: 'ambient',
  },
  {
    d: 'M46 98.5 L46 84 M59 84 L59 98.5 M44 84 L61 84 M46 84 C46 73.6 59 73.6 59 84 M52.5 76.2 L52.5 69.2',
  },
  {
    d: 'M101 98.5 L101 84 M114 84 L114 98.5 M99 84 L116 84 M101 84 C101 73.6 114 73.6 114 84 M107.5 76.2 L107.5 69.2',
  },
  {
    d: 'M66 62 H94 M69 62 C69 38 91 38 91 62 M77 45 L80 24 L83 45',
    role: 'accent',
  },
  { d: 'M38 112 L38 98 L72 98 L72 106.8 M88 106.8 L88 98 L122 98 L122 112' },
  {
    d: 'M46 98 V94 M56 98 V94 M66 98 V94 M94 98 V94 M104 98 V94 M114 98 V94',
    role: 'soft',
  },
  { d: 'M-4 142 C20 120 46 106 80 106 C114 106 140 120 164 142' },
  {
    d: 'M75 106 C78 122 46 132 40 152 C38 160 36 168 34 176 M86 106 C92 124 84 134 86 152 C88 162 92 170 96 176',
  },
  {
    d: 'M116 124 l8 -4 M128 132 l8 -4 M112 140 l8 -4 M130 150 l8 -4 M14 146 l8 -4 M110 160 l8 -4 M12 164 l8 -4',
    role: 'ambient',
  },
  {
    d: 'M14 138 C10.3 135.9 14.3 128.9 18 131 C18 126.7 26 126.7 26 131 C29.2 128.9 33.2 134.9 30 137 M134 142 C130.3 139.3 135.3 132.3 139 135 C139.5 130.7 147.5 131.7 147 136 C150.7 133.9 154.7 140.9 151 143 M118 176 C113.2 172.8 119.2 163.8 124 167 C124 161.7 134 161.7 134 167 C138.8 163.8 144.8 172.8 140 176',
    role: 'soft',
  },
  shadow(80, 184, 66),
]

export const CHIMERA_ANT_PLACE_DRAWINGS = {
  // The two great hollow trees that hold the border stop, a doorway cut into
  // each trunk, their crowns grown into one, in tint: the driver points them
  // out at the end of chapter 188, and episode 79 shows them as Kite's group
  // is screened before it enters NGL. The record opens at episode 78 / chapter
  // 188, so the anime's readers get the arc's landmark one episode early, as a
  // first drawing may (#1230).
  'ngl': [
    { d: 'M-2 134 H6 M154 134 H162', role: 'ambient' },
    {
      d: 'M89.6 152 C104 140 108.5 118 108.5 98 C108.5 83.7 105.3 72.4 99.5 62.1 M145.9 59.7 C139.2 70.8 135.5 82.6 135.5 98 C135.5 118 140 140 154.4 152',
    },
    {
      d: 'M102.2 152 C112.1 138 113.9 122 113.9 106 C113.9 86 111.7 74.3 105.9 61.8 M140 152 C131.9 138 130.1 122 130.1 106 C130.1 84 132.8 72 140 58 M120.2 106 C120.2 88.7 118.5 76.9 116 61.8 M124.7 106 C124.7 90 125.6 78 128.3 62',
      role: 'soft',
    },
    { d: 'M115 152 V129 C115 119.2 129 119.2 129 129 V152 Z' },
    {
      d: 'M6.6 152 C25 140 30.8 118 30.8 98 C30.8 85.2 27.4 74.8 21.4 65.3 M76.1 63 C69.1 73.1 65.3 84.1 65.3 98 C65.3 118 71 140 89.4 152',
    },
    {
      d: 'M22.7 152 C35.4 138 37.7 122 37.7 106 C37.7 87.6 35.2 76.2 29.1 64.8 M71 152 C60.7 138 58.4 122 58.4 106 C58.4 85.6 61.3 73.8 69.1 60.9 M45.7 106 C45.7 89.4 43.7 77.9 40.7 63.7 M51.5 106 C51.5 90.8 52.5 79.3 55.5 64.5',
      role: 'soft',
    },
    { d: 'M39 152 V125 C39 112.4 57 112.4 57 125 V152 Z' },
    {
      d: 'M63 92 l-5 4 M63 104 l-5 4 M64 116 l-6 5 M134 92 l-5 4 M134 104 l-5 4 M135 116 l-5 4',
      role: 'ambient',
    },
    {
      d: 'M4 54 C-2.8 56.1 -7.8 40.1 -1 38 C-7 34.2 2 20.2 8 24 C5.4 17.2 21.4 11.2 24 18 C19.7 12 33.7 2 38 8 C38 -0.5 58 -0.5 58 8 C61.4 1.2 77.4 9.2 74 16 C71.4 8.3 89.4 2.3 92 10 C92 1.5 112 1.5 112 10 C116.3 4 130.3 14 126 20 C126.9 12.3 144.9 14.3 144 22 C149.1 16.9 161.1 28.9 156 34 C162.8 34.4 161.8 50.4 155 50 C158.4 56.4 143.4 64.4 140 58 C138.3 65.7 120.3 61.7 122 54 C124.6 61.7 106.6 67.7 104 60 C100.6 66.8 84.6 58.8 88 52 C91.4 60.5 71.4 68.5 68 60 C66.3 69.4 44.3 65.4 46 56 C48.6 64.5 28.6 70.5 26 62 C22.6 71.4 0.6 63.4 4 54',
      role: 'accent',
    },
    {
      d: 'M24 42 C19.2 37.7 27.2 28.7 32 33 C32.5 26.6 44.5 27.6 44 34 C48.3 30.8 54.3 38.8 50 42 M66 36 C61.7 31.7 69.7 23.7 74 28 C74.5 21.6 86.5 22.6 86 29 C90.3 25.8 96.3 33.8 92 37 M108 40 C103.2 35.2 112.2 26.2 117 31 C118.1 24.1 131.1 26.1 130 33 C134.8 29.8 140.8 38.8 136 42',
      role: 'soft',
    },
    { d: 'M-2 152 H162', role: 'ambient' },
    shadow(80, 160, 68),
  ],
  // The nest the Ants build of earth: one ribbed trunk rising into five
  // fingers, its openings in tint, its far side hatched, mountains behind:
  // chapter 188 and episode 78, seen whole later in the arc.
  'chimera-ant-nest': [
    {
      d: 'M-4 118 L12 100 L24 110 L38 94 L47.4 103.4 M108 104 L124 90 L138 104 L150 96 L164 112',
      role: 'ambient',
    },
    {
      d: 'M42 152 C48 136 50 122 48 108 C46 96 38 88 36 74 C34 62 28 54 26 42 C28 36 32 36 34 42 C38 54 42 62 48 68 C50 54 46 40 46 26 C48 18 54 18 55 26 C57 40 60 50 64 58 C66 44 70 26 74 10 C77 2 83 4 82 12 C82 28 82 42 84 54 C88 46 90 34 94 24 C97 18 102 20 101 27 C98 42 96 54 98 66 C104 60 108 52 114 46 C119 43 122 47 119 52 C112 66 108 78 106 92 C104 108 108 128 118 152 Z',
    },
    {
      d: 'M48 68 C54 84 56 104 54 126 C54 136 52 144 50 152 M64 58 C68 76 66 92 70 108 C72 124 68 140 66 152 M84 54 C82 74 86 90 84 104 M98 66 C92 82 94 100 94 118 C94 132 98 144 102 152',
      role: 'soft',
    },
    {
      d: 'M56.5 88 C56.5 85.2 58.1 83 60 83 C61.9 83 63.5 85.2 63.5 88 C63.5 90.8 61.9 93 60 93 C58.1 93 56.5 90.8 56.5 88 Z M73 72 C73 69.5 74.3 67.5 76 67.5 C77.7 67.5 79 69.5 79 72 C79 74.5 77.7 76.5 76 76.5 C74.3 76.5 73 74.5 73 72 Z M86.5 92 C86.5 89.2 88.1 87 90 87 C91.9 87 93.5 89.2 93.5 92 C93.5 94.8 91.9 97 90 97 C88.1 97 86.5 94.8 86.5 92 Z M72 152 V136 C72 126 88 126 88 136 V152',
      role: 'accent',
    },
    {
      d: 'M104 80 l-6 5 M103 92 l-6 5 M103 104 l-7 5 M104 116 l-7 5 M107 128 l-7 5 M111 140 l-8 5 M116 52 l-5 5 M98 34 l-3 3 M80 20 l-4 4 M80 34 l-5 4',
      role: 'ambient',
    },
    { d: 'M30 152 C32 146 38 146 40 152 M118 152 C120 145 128 145 130 152' },
    { d: 'M-2 152 H162', role: 'ambient' },
    shadow(80, 161, 58),
  ],
  // The end of the ravine, walls of broken columns either side, and in the
  // rock face the three tunnels into the plant, the middle one in tint:
  // episode 82 / chapter 192.
  'd2-manufacturing-plant': [
    {
      d: 'M37.5 69.5 L48 66 L48 58 L62 60 L62 52 L78 56 L78 50 L92 54 L92 60 L106 58 L106 68 L122 70',
    },
    {
      d: 'M48 66 V112 M62 60 V100 M78 56 V96 M92 60 V98 M106 68 V110',
      role: 'soft',
    },
    { d: 'M67 152 V121 C67 103.71 93 103.71 93 121 V152 Z', role: 'accent' },
    {
      d: 'M44 152 V129 C44 117.03 62 117.03 62 129 V152 Z M98 152 V129 C98 117.03 116 117.03 116 129 V152 Z',
    },
    {
      d: 'M72 146 l16 -16 M72 132 l12 -12 M48 146 l8 -8 M102 146 l8 -8',
      role: 'ambient',
    },
    {
      d: 'M-4 34 L8 28 L16 36 L28 32 V60 L38 64 V104 L46 112 L40 134 L44 152 L24 166 L10 178',
    },
    {
      d: 'M8 28 V160 M16 36 V92 L22 98 V160 M28 60 V130 M38 104 L32 112 V152',
      role: 'soft',
    },
    {
      d: 'M164 26 L150 22 L144 32 L132 30 V56 L122 62 V106 L114 114 L120 134 L116 152 L136 166 L150 178',
    },
    {
      d: 'M150 22 V160 M144 32 V90 L138 98 V158 M132 56 V128 M122 106 L128 114 V152',
      role: 'soft',
    },
    {
      d: 'M146 52 l-6 5 M146 66 l-6 5 M146 80 l-6 5 M130 72 l-6 5 M130 86 l-6 5',
      role: 'ambient',
    },
    { d: 'M44 152 H116 M60 164 H76 M88 170 H108', role: 'ambient' },
    shadow(80, 184, 54),
  ],
  // The map Killua checks during the news in chapter 218, folded in three and
  // standing open: the country's outline in tint between the coast and its
  // neighbours, and the line from Doli City to Pata City.
  'republic-of-rokario': [
    { d: 'M10 46 L52 30 L104 48 L150 32 V138 L104 154 L52 136 L10 152 Z' },
    { d: 'M52 30 V136 M104 48 V154' },
    {
      d: 'M10 78 L22 72 L30 62 L40 60 L52 50 L66 56 L78 74 L90 60 L104 70 L118 58 L132 56 L150 44',
      role: 'soft',
    },
    {
      d: 'M30 62 L40 60 L52 50 L66 56 L78 74 L90 60 L104 70 L118 58 L124 74 L116 88 L104 100 L100 116 L86 126 L72 116 L56 118 L48 106 L36 104 L40 88 L28 78 Z',
      role: 'accent',
    },
    {
      d: 'M40 88 L20 96 L10 94 M48 106 L42 120 L44 138 M100 116 L108 130 L106 152 M124 74 L136 80 L150 76',
      role: 'soft',
    },
    {
      d: 'M63.5 82 C63.5 80.6 64.6 79.5 66 79.5 C67.4 79.5 68.5 80.6 68.5 82 C68.5 83.4 67.4 84.5 66 84.5 C64.6 84.5 63.5 83.4 63.5 82 Z M85.5 98 C85.5 96.6 86.6 95.5 88 95.5 C89.4 95.5 90.5 96.6 90.5 98 C90.5 99.4 89.4 100.5 88 100.5 C86.6 100.5 85.5 99.4 85.5 98 Z M69 84 L85 96',
      role: 'soft',
    },
    {
      d: 'M14 60 q4 -3 8 0 M14 68 q3 -3 6 0 M58 42 q4 -3 8 1 M72 50 q4 -3 8 1 M132 44 q4 -3 8 -1 M94 58 l6 3 M94 144 l6 3 M88 134 l12 5 M80 134 l18 8 M96 86 l6 3 M92 106 l8 4',
      role: 'ambient',
    },
    { d: 'M10 152 L14 156 L52 141 L104 159 L150 143 V138', role: 'ambient' },
    shadow(80, 168, 64),
  ],
  // The twin spires of the city's church, in tint, over its steep roofs: the
  // city where Killua takes Gon and Palm introduces herself, episode 93 /
  // chapter 218.
  'doli-city': [
    {
      d: 'M66 68 L80 48 L94 68 M46 111.3 L46 56 M66 56 L66 96.1 M94 96.1 L94 56 M114 56 L114 109.3',
    },
    {
      d: 'M74 76 C74 72.7 76.7 70 80 70 C83.3 70 86 72.7 86 76 C86 79.3 83.3 82 80 82 C76.7 82 74 79.3 74 76 Z M80 70 V82 M74 76 H86',
      role: 'soft',
    },
    {
      d: 'M52 90 L52 76 C52 70 60 70 60 76 L60 90 L52 90 M46 64 L66 64 M46 98 L64.8 98',
      role: 'soft',
    },
    {
      d: 'M100 90 L100 76 C100 70 108 70 108 76 L108 90 L100 90 M94 64 L114 64 M95.2 98 L114 98',
      role: 'soft',
    },
    {
      d: 'M44 56 L56 10 L68 56 Z M45 56 V42 L48 34 L51 44 M67 56 V42 L64 34 L61 44 M56 10 V0 M92 56 L104 10 L116 56 Z M93 56 V42 L96 34 L99 44 M115 56 V42 L112 34 L109 44 M104 10 V0',
      role: 'accent',
    },
    {
      d: 'M4 120.9 L4 116 L14 102 L24 116 L24 120.5 M14 102 L40 102 L50 116 L50 118.5 M24 116 L50 116',
    },
    {
      d: 'M110 118.5 L110 114 L120 100 L130 114 L130 123.7 M120 100 L146 100 L156 114 L156 123.7 M130 114 L156 114',
    },
    {
      d: 'M58 118.5 L58 108 L68 92 L78 108 L78 150 M68 92 L92 92 L102 108 L102 118.5 M78 108 L102 108',
    },
    {
      d: 'M-6 154 L-6 134 L4 120 L14 134 L14 154 M4 120 L26 120 L34.6 132 M14 134 L34.5 134',
    },
    {
      d: 'M34 154 V132 L44 118 L54 132 V154 M44 118 H68 L78 132 V154 M54 132 H78',
    },
    {
      d: 'M80 154 L80 132 L90 118 L100 132 L100 154 M90 118 L114 118 L124 132 M100 132 L124 132',
    },
    {
      d: 'M122 154 V134 L132 120 L142 134 V154 M132 120 H154 L164 134 V154 M142 134 H164',
    },
    {
      d: 'M4 142 v5 M44 141 v5 M90 141 v5 M132 142 v5 M60 140 v5 M68 140 v5 M106 140 v5 M114 140 v5 M22 142 v5 M150 142 v5',
      role: 'soft',
    },
    {
      d: 'M24 108 l5 7 M31 108 l5 7 M38 108 l5 7 M132 106 l5 7 M139 106 l5 7 M146 106 l5 7',
      role: 'ambient',
    },
    { d: 'M-2 154 H162', role: 'ambient' },
    shadow(80, 163, 66),
  ],
  // The city's stone bridges over the river, the nearest in tint, under a row
  // of tall houses on the far bank: the city Cheetu runs through with the
  // police behind him, episode 93 / chapter 218.
  'pata-city': [
    {
      d: 'M-4 34 C20 22 44 24 66 32 C92 18 132 20 164 32 M22 158 l8 -8 M22 170 l12 -12 M102 158 l8 -8 M102 170 l12 -12',
      role: 'ambient',
    },
    {
      d: 'M-4 92 L-4 54 L30 54 L30 84.5 M-4 54 L0 45 L26 45 L30 54 M-4 84 H164 M66 176 V160 L80 154 L94 160 V176 M80 154 V176',
    },
    {
      d: 'M2 61 v5 M9.333333333333332 61 v5 M16.666666666666664 61 v5 M24 61 v5 M2 73 v5 M9.333333333333332 73 v5 M16.666666666666664 73 v5 M24 73 v5',
      role: 'soft',
    },
    {
      d: 'M30 84.5 L30 46 L56 46 L56 84.5 M30 46 L34 37 L52 37 L56 46 M56 84.5 L56 58 L88 58 L88 84.5 M56 58 L60 49 L84 49 L88 58',
    },
    {
      d: 'M36 53 v5 M43 53 v5 M50 53 v5 M36 65 v5 M43 65 v5 M50 65 v5 M-4 90 H164',
      role: 'soft',
    },
    {
      d: 'M62 65 v5 M68.66666666666667 65 v5 M75.33333333333333 65 v5 M82 65 v5 M62 77 v5 M68.66666666666667 77 v5 M75.33333333333333 77 v5 M82 77 v5',
      role: 'soft',
    },
    { d: 'M88 84.5 L88 48 L116 48 L116 84.5 M88 48 L92 39 L112 39 L116 48' },
    {
      d: 'M94 55 v5 M102 55 v5 M110 55 v5 M94 67 v5 M102 67 v5 M110 67 v5',
      role: 'soft',
    },
    {
      d: 'M116 84.5 L116 56 L160 56 L160 84.5 M116 56 L120 47 L156 47 L160 56',
    },
    {
      d: 'M122 63 v5 M130 63 v5 M138 63 v5 M146 63 v5 M154 63 v5 M122 75 v5 M130 75 v5 M138 75 v5 M146 75 v5 M154 75 v5',
      role: 'soft',
    },
    {
      d: 'M-4 100 H4 M4 116 V104 C4 96 40 96 40 104 V116 M48 116 V104 C48 96 84 96 84 104 V116 M92 116 V104 C92 96 128 96 128 104 V116 M136 116 V104 C136 98 150 96 164 98',
    },
    {
      d: 'M40 116 L48 116 M84 116 L92 116 M128 116 L136 116 M8 122 L30 122 M113.3 122 L122 122 M140 124 L158 124',
      role: 'ambient',
    },
    {
      d: 'M-4 128 C40 118 120 118 164 128 M-4 137 C40 127 120 127 164 137 M4 176 V152 M16 176 V158 C16 134 64 134 64 158 V176 M96 176 V158 C96 134 144 134 144 158 V176 M156 176 V152',
      role: 'accent',
    },
    {
      d: 'M-2 182 H20 M30 184 H56 M62 180 H98 M106 184 H134 M142 181 H162',
      role: 'ambient',
    },
  ],
  // The open country the King reaches, a dirt road up a low rise to the domed
  // palace in its walled court, far hills behind. The palace's great dome,
  // small with distance, is the tint: episode 92 / chapter 216.
  'republic-of-east-gorteau': [
    ...GORTEAU_COUNTRY,
    { d: 'M70 62 L70 98.5 M90 62 L90 98.5' },
    { d: 'M76 70 V96 M80 70 V96 M84 70 V96', role: 'soft' },
  ],
  // The palace the King lands at: the central tower under its great dome and
  // ringed spire, in tint, a smaller domed tower either side, and the gate in
  // the outer wall with the road into it: episode 93 / chapter 216.
  'royal-palace-of-east-gorteau': [
    ...ROYAL_PALACE,
    {
      d: 'M38 138 L38 94 L56.5 94 M103.5 94 L122 94 L122 138 M56 62 V138 M104 62 V138 M52 62 H108 V57 H52 Z',
    },
    {
      d: 'M64 68 V96 M72 68 V96 M80 68 V96 M88 68 V96 M96 68 V96',
      role: 'soft',
    },
    { d: 'M102 68 l-5 4 M102 78 l-5 4 M102 88 l-5 4', role: 'ambient' },
    { d: 'M68 57 C68 44 73 36 80 34 C87 36 92 44 92 57', role: 'soft' },
    {
      d: 'M66 146 V126 H94 V146 M62 126 L80 110 L98 126 Z M73 146 V138 C73 130 87 130 87 138 V146',
    },
    {
      d: 'M2 164 V146 H66 V164 M94 164 V146 H158 V164 M70 164 L58 182 M90 164 L102 182',
    },
  ],
  // The hotel by the train station, in 3/4, its far face hatched, the three
  // orbs of its emblem in tint, beside the platform and its train: Palm's
  // crystal ball shows the boys in front of it in episode 94 / chapter 220. No
  // lettering is drawn.
  'tri-orb-hotel': [
    {
      d: 'M34 150 L34 135.5 M34 128.5 L34 34 L90 34 L90 128.5 M90 135.5 L90 150',
    },
    {
      d: 'M34 34 L52 24 L108 24 L108 94.8 M108 103.5 L108 140 L90 150 M90 34 L108 24',
      role: 'soft',
    },
    {
      d: 'M42 80 H50 M58 80 H66 M74 80 H82 M42 92 H50 M58 92 H66 M74 92 H82 M42 104 H50 M58 104 H66 M74 104 H82 M42 116 H50 M58 116 H66 M74 116 H82',
      role: 'soft',
    },
    {
      d: 'M94 46 l10 -6 M94 59 l10 -6 M94 72 l10 -6 M94 85 l10 -6 M94 98 l10 -6 M94 111 l10 -6 M94 124 l10 -6 M94 137 l10 -6',
      role: 'ambient',
    },
    { d: 'M40 42 H84 V72 H40 Z' },
    {
      d: 'M55.5 51 C55.5 47.4 58.4 44.5 62 44.5 C65.6 44.5 68.5 47.4 68.5 51 C68.5 54.6 65.6 57.5 62 57.5 C58.4 57.5 55.5 54.6 55.5 51 Z M47.5 62 C47.5 58.4 50.4 55.5 54 55.5 C57.6 55.5 60.5 58.4 60.5 62 C60.5 65.6 57.6 68.5 54 68.5 C50.4 68.5 47.5 65.6 47.5 62 Z M63.5 62 C63.5 58.4 66.4 55.5 70 55.5 C73.6 55.5 76.5 58.4 76.5 62 C76.5 65.6 73.6 68.5 70 68.5 C66.4 68.5 63.5 65.6 63.5 62 Z',
      role: 'accent',
    },
    { d: 'M44 150 V138 M80 150 V138 M62 138 V150 M28 128 H94 L98 138 H24 Z' },
    { d: 'M164 94 H108 L100 104 H164 M106 104 V150 M136 104 V112' },
    { d: 'M164 114 H120 C114 114 112 120 112 126 V144 H164' },
    {
      d: 'M117 122 H126 V132 H115 M132 122 H142 V132 H132 Z M148 122 H158 V132 H148 Z M112 138 H164',
      role: 'soft',
    },
    {
      d: 'M120 146 C120 143.8 121.8 142 124 142 C126.2 142 128 143.8 128 146 C128 148.2 126.2 150 124 150 C121.8 150 120 148.2 120 146 Z M148 146 C148 143.8 149.8 142 152 142 C154.2 142 156 143.8 156 146 C156 148.2 154.2 150 152 150 C149.8 150 148 148.2 148 146 Z',
    },
    { d: 'M-2 150 H162', role: 'ambient' },
    shadow(74, 159, 62),
  ],
  // A great tree on the bank of a body of water, trees on the far shore, and
  // on the near bank the campfire in tint: Gon and Killua land by the water
  // where Kite fishes at the foot of a tree and talk round the fire (chapter
  // 185), and learn in chapter 186 that Kakin has hired him for a biological
  // survey. Nothing from the Kakin arc is drawn.
  'kakin-empire': [
    {
      d: 'M-4 96 C6.5 89.7 16.4 85.1 26.4 83.5 M84.7 76.8 C99.5 75.5 114.4 79.1 126 86 C140 80 152 82 164 88',
      role: 'ambient',
    },
    {
      d: 'M88 112 C83.7 108.6 91.7 98.6 96 102 C95.1 96.9 107.1 94.9 108 100 C110.6 94.9 122.6 100.9 120 106 C117 100.9 129 93.9 132 99 C132.9 93 146.9 95 146 101 C150.7 94.2 166.7 105.2 162 112',
      role: 'soft',
    },
    { d: 'M84 112 H162', role: 'ambient' },
    { d: 'M98 122 H124 M134 124 H158 M106 132 H146', role: 'ambient' },
    {
      d: 'M23 153.1 C34.3 140.7 35.7 120.2 32 98 L29.4 86.1 M58.1 88.6 L56 98 C54 122 62 142 82 152 M38.7 152.2 C41.7 147.4 43 142.3 43 136 M58.5 152.1 C54.6 146.7 52.9 141.4 52 136',
    },
    { d: 'M54 104 l-6 5 M54 116 l-6 5 M56 128 l-7 5', role: 'ambient' },
    {
      d: 'M94 52 C100.4 54.5 94.2 70.5 87.8 68 C92.5 74.7 75.7 86.4 71 79.7 C72.7 88.9 49.7 93.2 48 84 C46.3 93.2 23.3 88.9 25 79.7 C20.3 86.4 3.5 74.7 8.2 68 C1.8 70.5 -4.4 54.5 2 52 C-4.4 49.5 1.8 33.5 8.2 36 C3.5 29.3 20.3 17.6 25 24.3 C23.3 15.1 46.3 10.8 48 20 C49.7 10.8 72.7 15.1 71 24.3 C75.7 17.6 92.5 29.3 87.8 36 C94.2 33.5 100.4 49.5 94 52',
    },
    { d: 'M44 82 V64 M44 74 L30 60 M44 72 L60 56', role: 'soft' },
    {
      d: 'M16 50 C10.7 46.8 16.7 36.8 22 40 C20.9 33.6 32.9 31.6 34 38 C37.2 33.7 45.2 39.7 42 44 M52 40 C47.7 35.7 55.7 27.7 60 32 C60.5 25.6 72.5 26.6 72 33 C76.8 29.8 82.8 38.8 78 42',
      role: 'soft',
    },
    {
      d: 'M8 157 C29.9 151 73.7 150 103.7 155.9 M112.2 157.3 C112.9 157.4 113.5 157.5 114.1 157.5 M122.8 158.1 C136 158.3 149.1 156.1 164 152',
    },
    {
      d: 'M103 172 C97 162 104 156 107 148 C111 152 112 155 113 158 C116 155 117 152 117 148 C125 156 126 165 121 172 Z',
      role: 'accent',
    },
    { d: 'M94 180 L130 168 M94 168 L130 180' },
    { d: 'M8 170 H34 M44 166 H70 M30 180 H72 M142 172 H156', role: 'ambient' },
  ],
} satisfies Drawings

/** The Chimera Ant places that change with the story: the palace's damage. */
export const chimeraAntPlacesRedrawn: Redrawings = {
  'republic-of-east-gorteau': [
    // The same rise and road, the small palace's central tower broken off
    // at its base, its dome in tint over a jagged gap, rubble and smoke:
    // Youpi's rage blast destroys the bottom of the central tower, episode
    // 117 / chapter 278, as the palace's own drawing shows.
    {
      episode: 117,
      chapter: 278,
      value: [
        ...GORTEAU_COUNTRY,
        { d: 'M70 62 V92 L74 86 L78 95 L82 87 L86 94 L90 86 V62' },
        {
          d: 'M66.5 107.3 L70 102 L75 104 L79 99 L84 103 L88 101 L93.4 107.3 M100 92 L105 87 M56 90 L52 85',
          role: 'soft',
        },
        {
          d: 'M58 58 C50 50 62 44 56 34 C52 28 58 22 56 16 M106 56 C114 48 104 42 110 32',
          role: 'ambient',
        },
      ],
    },
  ],
  'royal-palace-of-east-gorteau': [
    // The same palace with the base of its central tower blown open, the
    // walls broken off above a heap of rubble where the gate stood: Youpi's
    // rage blast destroys the bottom of the central tower, episode 117 /
    // chapter 278. Youpi is not drawn.
    {
      episode: 117,
      chapter: 278,
      value: [
        ...ROYAL_PALACE,
        {
          d: 'M38 138 L38 94 L56.5 94 M103.5 94 L122 94 L122 138 M2 164 V146 H66 V164 M94 164 V146 H158 V164',
        },
        {
          d: 'M56 62 V108 L62 99 L67 112 L73 101 L80 113 L87 100 L93 112 L98 99 L104 108 V62 M52 62 H108 V57 H52 Z M70 164 L58 182 M90 164 L102 182',
        },
        {
          d: 'M64 68 V90 M72 68 V94 M80 68 V98 M88 68 V94 M96 68 V90 M68 57 C68 44 73 36 80 34 C87 36 92 44 92 57',
          role: 'soft',
        },
        {
          d: 'M102 68 l-5 4 M102 78 l-5 4 M102 88 l-5 4 M52 86 C44 80 50 72 44 66 M110 88 C118 82 112 74 118 66',
          role: 'ambient',
        },
        {
          d: 'M38 146 L44 138 L54 134 L62 124 L72 128 L82 116 L92 126 L102 122 L108 134 L118 140 L122 146',
        },
        {
          d: 'M64 132 L72 138 L68 146 M84 124 L90 134 L82 142 M98 130 L104 138 L98 146',
          role: 'soft',
        },
      ],
    },
  ],
}
