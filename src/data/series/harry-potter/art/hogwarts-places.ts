import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The rooms and grounds of Hogwarts the second story files (#2684), from the
 * books' descriptions as the Harry Potter Wiki gives them. No frame of a film
 * or of the show was viewed. A chapter is the site's: book 2 starts at 18.
 */
export const HOGWARTS_PLACE_DRAWINGS = {
  // The fire, in tint, and a squashy armchair in front of it: chapter 7.
  'gryffindor-common-room': [
    { d: 'M10 40 H112 V52 H10 Z M18 52 V160 M104 52 V98' },
    { d: 'M34 160 V94 Q36 72 61 70 Q86 72 88 94 V104' },
    {
      d: 'M60 150 Q38 142 46 120 Q50 126 54 122 Q50 104 64 92 Q64 108 74 114 Q80 130 70 146 Q66 150 60 150 Z',
      role: 'accent',
    },
    { d: 'M40 156 H74 M44 150 L70 160', role: 'soft' },
    { d: 'M18 72 H34 M18 98 H34 M18 126 H34 M88 72 H104', role: 'soft' },
    { d: 'M86 134 V112 Q88 98 104 100 H130 Q146 100 146 114 V134' },
    {
      d: 'M76 138 Q76 126 86 128 Q94 130 94 142 V152 H138 V142 Q138 130 146 128 Q156 126 156 138 V172 H76 Z',
    },
    { d: 'M94 152 Q116 144 138 152' },
    { d: 'M82 172 V180 M150 172 V180' },
    {
      d: dots([
        [104, 116],
        [116, 112],
        [128, 116],
        [110, 128],
        [122, 128],
      ]),
    },
    { d: 'M26 34 V24 H38 V34 M84 34 L88 20 L96 34', role: 'soft' },
    shadow(84, 188, 64),
  ],
  // The wooden hut at the edge of the forest, its lit window in tint, and the
  // crossbow and galoshes by the door: chapter 8.
  'hagrids-hut': [
    { d: 'M8 84 L80 28 L152 84 L142 92 L80 44 L18 92 Z' },
    { d: 'M24 88 V166 H136 V88' },
    { d: 'M58 166 V104 H94 V166 M88 136 h0.01' },
    { d: 'M70 104 V166 M82 104 V166', role: 'soft' },
    {
      d: 'M104 106 H126 V130 H104 Z M115 106 V130 M104 118 H126',
      role: 'accent',
    },
    { d: 'M108 36 V18 H122 V58' },
    { d: 'M114 12 Q106 4 116 0', role: 'soft' },
    { d: 'M30 118 Q40 104 52 118 M30 118 L41 124 L52 118 M41 110 V148' },
    {
      d: 'M100 166 V150 H108 V158 Q118 158 118 166 Z M120 166 V150 H128 V158 Q138 158 138 166 Z',
    },
    {
      d: 'M24 140 H30 M52 156 H58 M94 142 H98 M128 142 H136 M24 102 H34',
      role: 'soft',
    },
    { d: 'M40 70 l12 -9 M92 62 l12 9', role: 'ambient' },
    shadow(80, 176, 66),
  ],
  // A made bed: chapter 17. The curtain half drawn round it, in tint, is ours.
  'hospital-wing': [
    { d: 'M16 78 V172 M16 100 Q16 92 24 92 H30' },
    { d: 'M16 136 H144 V156 H16 M144 122 V172' },
    { d: 'M22 136 V126 Q22 116 34 116 H50 Q60 116 60 126 V136' },
    { d: 'M60 126 Q104 116 144 128' },
    { d: 'M76 124 V156 M60 136 Q66 130 76 136', role: 'soft' },
    { d: 'M62 24 H152' },
    {
      d: 'M96 24 Q92 60 98 108 Q106 114 112 106 Q120 114 128 106 Q136 114 146 106 Q150 60 148 24 M112 24 Q108 66 112 106 M128 24 Q126 66 128 106',
      role: 'accent',
    },
    { d: 'M62 18 V30 M72 24 V30 M84 24 V30', role: 'soft' },
    { d: 'M24 24 H48 V68 H24 Z M36 24 V68 M24 46 H48' },
    { d: 'M30 150 l8 -10 M100 152 l8 -10 M134 62 l5 -10', role: 'ambient' },
    shadow(80, 182, 64),
  ],
  // The glass case in the moonlight, the cup in tint among the shields:
  // chapter 9.
  'trophy-room': [
    { d: 'M14 24 H146 V172 H14 Z' },
    { d: 'M22 32 H138 V96 H22 Z M22 104 H138 V164 H22 Z' },
    {
      d: 'M62 42 H98 V58 Q98 76 80 78 Q62 76 62 58 Z M62 48 Q50 46 52 58 Q56 66 64 66 M98 48 Q110 46 108 58 Q104 66 96 66 M80 78 V88 M68 94 Q68 88 80 88 Q92 88 92 94',
      role: 'accent',
    },
    { d: 'M28 62 H46 V78 Q44 88 37 92 Q30 88 28 78 Z M37 62 V92' },
    { d: `${circle(124, 76, 9)} M118 68 L112 50 M130 68 L134 50` },
    { d: `${circle(44, 134, 17)} ${circle(44, 134, 10)}` },
    {
      d: 'M70 162 V150 H92 V162 M76 150 L74 130 H88 L86 150 M74 130 Q74 120 81 120 Q88 120 88 130',
    },
    {
      d: 'M104 116 H130 V136 Q128 148 117 154 Q106 148 104 136 Z M104 126 H130',
    },
    { d: 'M30 154 Q44 160 58 154', role: 'soft' },
    {
      d: 'M30 50 l10 -12 M120 46 l8 -10 M62 120 l10 -12 M96 158 l8 -10',
      role: 'ambient',
    },
    { d: 'M22 172 V180 M138 172 V180' },
    shadow(80, 188, 60),
  ],
  // A cauldron over its fire, in tint, under the stone vault where Snape
  // teaches, and the jars along the wall: chapter 8.
  'dungeons': [
    { d: 'M10 176 V76 Q12 18 80 14 Q148 18 150 76 V176' },
    { d: 'M24 176 V82 Q26 34 80 30 Q134 34 136 82 V176' },
    {
      d: 'M10 100 H24 M10 136 H24 M136 100 H150 M136 136 H150 M46 24 L52 38 M114 24 L108 38 M80 14 V30',
      role: 'soft',
    },
    { d: 'M34 84 H126' },
    {
      d: 'M44 84 V62 H58 V84 M46 58 H56 M72 84 V58 H88 V84 M74 54 H86 M102 84 V64 H116 V84 M104 60 H114',
    },
    {
      d: 'M48 76 Q52 68 54 76 M78 78 Q76 68 82 70 Q86 76 80 78 M106 76 L112 72',
      role: 'soft',
    },
    { d: 'M52 112 H108 M56 112 Q46 136 62 150 H98 Q114 136 104 112' },
    { d: 'M62 150 L56 162 M98 150 L104 162' },
    {
      d: 'M66 172 Q62 162 70 156 Q72 164 76 164 Q76 156 82 154 Q84 164 90 158 Q98 166 92 172 Z',
      role: 'accent',
    },
    { d: 'M68 106 Q64 100 70 94 M82 106 Q78 100 84 94 M94 106 Q90 100 96 94' },
    { d: 'M62 138 l8 -14 M70 142 l6 -10', role: 'ambient' },
    shadow(80, 184, 62),
  ],
  // Three hoops on their poles at each end, the near ones in tint, over the
  // grass: chapter 11.
  'quidditch-pitch': [
    {
      d: `${circle(36, 62, 15)} ${circle(76, 38, 17)} ${circle(118, 62, 15)} M36 77 V156 M76 55 V162 M118 77 V156`,
      role: 'accent',
    },
    {
      d: 'M4 140 Q10 118 80 116 Q150 118 156 140 Q150 172 80 176 Q10 172 4 140 Z',
    },
    { d: ellipse(80, 142, 16, 6), role: 'soft' },
    {
      d: `${circle(54, 92, 5)} ${circle(64, 86, 5)} ${circle(96, 92, 5)} M54 97 V119 M64 91 V118 M96 97 V118`,
    },
    { d: 'M4 126 V108 L16 104 V120 M156 126 V108 L144 104 V120' },
    { d: 'M4 108 L10 92 L16 104 M156 108 L150 92 L144 104' },
    {
      d: 'M24 150 q3 -6 6 0 M46 160 q3 -6 6 0 M98 164 q3 -6 6 0 M130 152 q3 -6 6 0',
      role: 'soft',
    },
    {
      d: 'M14 30 Q20 20 30 26 Q38 20 42 30 Z M122 26 Q128 16 138 22 Q146 18 150 26 Z',
      role: 'soft',
    },
    { d: 'M26 68 l8 -12 M66 44 l9 -13 M108 68 l8 -12', role: 'ambient' },
    shadow(80, 186, 60),
  ],
  // Row behind row of shelves, and the rope, in tint, that closes off the
  // books nobody may read without leave: chapter 12.
  'hogwarts-library': [
    { d: 'M6 18 L48 42 V160 L6 184 M154 18 L112 42 V160 L154 184' },
    {
      d: 'M6 58 L48 72 M6 100 L48 102 M6 142 L48 132 M154 58 L112 72 M154 100 L112 102 M154 142 L112 132',
    },
    {
      d: 'M14 61 V32 M22 63 V34 M32 66 V42 M40 69 V46 M16 100 V70 M26 101 V72 M36 101 V76 M14 139 V108 M24 137 V108 M34 135 V110 M42 133 V108',
      role: 'soft',
    },
    {
      d: 'M146 61 V32 M138 63 V34 M128 66 V42 M120 69 V46 M144 100 V70 M134 101 V72 M124 101 V76 M146 139 V108 M136 137 V108 M126 135 V110 M118 133 V108',
      role: 'soft',
    },
    { d: 'M60 52 H100 V136 M60 52 V136 M60 72 H100 M60 92 H100 M60 112 H100' },
    {
      d: 'M66 72 V58 M72 72 V60 M80 72 V57 M88 72 V60 M94 72 V58 M66 92 V78 M76 92 V80 M84 92 V77 M92 92 V80 M68 112 V98 M78 112 V97 M88 112 V100',
      role: 'soft',
    },
    { d: 'M54 172 V134 M106 172 V134 M46 172 H62 M98 172 H114' },
    { d: `${circle(54, 130, 4)} ${circle(106, 130, 4)}` },
    { d: 'M54 140 Q80 166 106 140 M54 145 Q80 171 106 145', role: 'accent' },
    { d: 'M12 172 l10 -6 M140 170 l8 5', role: 'ambient' },
    shadow(80, 182, 40),
  ],
  // The gnarled tree bent almost double, its boughs swinging like fists, in
  // tint the marks of the blows: chapter 22.
  'whomping-willow': [
    {
      d: 'M58 178 Q66 146 54 122 Q42 92 62 70 Q74 58 90 62 M92 178 Q84 150 82 126 Q78 104 92 94 Q102 88 112 92',
    },
    {
      d: 'M90 62 Q108 52 112 34 Q104 32 104 24 Q106 14 118 16 Q130 18 128 30 Q126 50 112 64 Q128 62 136 72 Q146 70 150 80 Q150 92 138 92 Q128 92 126 84 Q116 78 104 80',
    },
    {
      d: 'M62 70 Q50 58 42 42 Q32 42 30 32 Q32 22 42 22 Q54 24 52 36 Q58 50 72 60 M52 96 Q36 92 28 100 Q28 112 18 112 Q8 110 8 100 Q10 90 20 90 Q34 80 50 84',
    },
    {
      d: 'M112 92 Q124 98 126 110 Q136 114 134 124 Q130 132 120 130 Q112 126 116 116 Q112 106 104 104',
    },
    {
      d: 'M64 84 Q74 76 80 82 Q78 92 68 92 Z M66 112 Q72 120 68 130 M74 136 Q72 150 76 166 M66 150 Q64 162 62 172',
      role: 'soft',
    },
    {
      d: 'M140 18 L150 12 M140 28 L152 30 M134 10 L138 2 M20 20 L12 12 M18 34 L6 36 M28 12 L26 2 M140 132 L150 138 M132 138 L136 148 M10 122 L4 130 M22 122 L24 132',
      role: 'accent',
    },
    {
      d: 'M58 178 Q44 176 34 184 M92 178 Q106 176 118 184 M72 180 Q74 184 72 188',
    },
    {
      d: 'M74 22 l8 6 l-2 8 l-8 -6 Z M94 130 l8 2 l2 8 l-9 -2 Z M44 138 l-8 4 l0 8 l8 -4 Z',
    },
    { d: 'M114 24 l8 -2 M36 30 l8 -2 M134 80 l8 -2', role: 'ambient' },
    shadow(78, 192, 58),
  ],
  // The shelves of glass jars, one of them in tint, with things afloat that
  // Harry would rather not name: chapter 22.
  'snapes-office': [
    { d: 'M8 92 H152 V100 H8 Z M8 170 H152 V178 H8 Z' },
    { d: 'M18 92 V50 Q18 42 26 42 H44 Q52 42 52 50 V92 M24 42 V32 H46 V42' },
    {
      d: 'M62 92 V34 Q62 26 70 26 H94 Q102 26 102 34 V92 M68 26 V16 H96 V26',
      role: 'accent',
    },
    {
      d: 'M112 92 V54 Q112 46 120 46 H136 Q144 46 144 54 V92 M118 46 V38 H138 V46',
    },
    {
      d: 'M24 170 V128 Q24 118 34 118 H62 Q72 118 72 128 V170 M32 118 V108 H64 V118',
    },
    {
      d: 'M86 170 V134 Q86 126 94 126 H108 Q116 126 116 134 V170 M92 126 V118 H110 V126 M126 170 V140 H146 V170 M128 140 V132 H144 V140',
    },
    {
      d: 'M82 44 Q94 50 86 60 Q74 68 82 78 Q90 84 92 76 M78 40 Q84 36 86 44 M30 64 Q40 58 42 68 Q40 80 32 76 M34 76 L30 84 M40 74 L44 82',
    },
    {
      d: 'M128 62 Q120 70 128 78 Q136 70 128 62 M128 78 V86 M48 132 Q38 138 42 148 Q48 158 56 148 Q60 138 48 132 M44 152 L38 162 M50 154 V164 M55 150 L62 160',
    },
    {
      d: 'M100 142 Q94 150 102 156 T100 166 M136 150 V162 M132 154 L140 158',
      role: 'soft',
    },
    {
      d: 'M18 56 H52 M62 38 H102 M112 60 H144 M24 130 H72 M86 138 H116',
      role: 'soft',
    },
    { d: 'M66 84 l6 -10 M22 86 l5 -8 M28 164 l5 -8', role: 'ambient' },
    shadow(80, 188, 62),
  ],
  // The glasshouse and one of its dangerous plants, its long feelers in tint:
  // chapter 23. How far they reach is ours.
  'greenhouse-three': [
    { d: 'M10 84 L80 30 L150 84 V168 H10 Z' },
    { d: 'M10 84 H150 M80 30 V84' },
    {
      d: 'M34 65 V168 M126 65 V168 M10 126 H34 M126 126 H150 M34 126 H56 M104 126 H126 M56 48 V84 M104 48 V84',
      role: 'soft',
    },
    { d: 'M56 168 V100 Q58 92 80 90 Q102 92 104 100 V168' },
    {
      d: 'M78 168 Q68 142 80 122 Q94 104 84 94 M80 140 Q66 134 62 116 Q60 104 68 104 M84 150 Q98 144 98 124 Q98 114 92 112 M74 158 Q58 158 52 172 Q46 184 34 180 M84 160 Q104 160 110 174 Q116 184 128 178',
      role: 'accent',
    },
    {
      d: 'M68 104 Q62 98 68 94 Q74 98 68 104 M62 124 Q54 122 54 114 Q62 114 62 124 M96 130 Q104 128 106 120 Q98 118 96 130',
    },
    { d: 'M70 30 L80 18 L90 30' },
    {
      d: 'M16 112 l10 -14 M132 112 l10 -14 M44 80 l10 -12 M112 78 l8 6 M16 158 l10 -14 M132 158 l10 -14',
      role: 'ambient',
    },
    { d: 'M4 176 Q12 170 20 176 M138 176 Q146 170 154 176', role: 'soft' },
    shadow(80, 190, 62),
  ],
  // One oil lamp, in tint, hangs over the drawers where he keeps what every
  // pupil did, his chains on the wall: chapter 25.
  'filchs-office': [
    { d: 'M14 94 H78 V176 H14 Z' },
    {
      d: 'M20 100 H72 V122 H20 Z M20 126 H72 V146 H20 Z M20 150 H72 V170 H20 Z',
    },
    { d: 'M40 110 H52 M40 136 H52 M40 160 H52' },
    { d: 'M24 94 V86 H66 V94 M30 86 V78 H60 V86', role: 'soft' },
    { d: 'M80 6 V26 M4 6 H156' },
    {
      d: 'M62 40 Q64 26 80 26 Q96 26 98 40 Z M68 40 Q64 56 72 64 H88 Q96 56 92 40 M70 64 H90 V70 H70 Z M80 60 Q74 54 80 46 Q86 54 80 60',
      role: 'accent',
    },
    {
      d: `${circle(122, 60, 4)} ${ellipse(122, 73, 5, 9)} ${ellipse(122, 89, 4, 9)} ${ellipse(122, 105, 5, 9)}`,
    },
    { d: `${circle(122, 128, 14)} ${circle(122, 128, 9)}` },
    {
      d: `${circle(144, 52, 4)} ${ellipse(144, 65, 4, 9)} ${ellipse(144, 81, 5, 9)} ${circle(144, 102, 12)}`,
    },
    { d: 'M90 176 H150 M96 176 V156 H144 V176 M104 164 H136', role: 'soft' },
    { d: 'M50 46 L42 42 M52 60 L44 64 M108 44 L114 40', role: 'ambient' },
    shadow(80, 188, 62),
  ],
  // The wall between two windows and the message daubed on it, in tint, not
  // to be read here, and the water on the floor: chapter 25.
  'second-floor-corridor': [
    { d: 'M8 12 V150 H152 V12' },
    {
      d: 'M16 100 V46 Q17 30 28 26 Q39 30 40 46 V100 Z M120 100 V46 Q121 30 132 26 Q143 30 144 46 V100 Z',
    },
    { d: 'M28 26 V100 M16 64 H40 M132 26 V100 M120 64 H144', role: 'soft' },
    {
      d: 'M52 44 Q60 38 68 44 T84 42 T100 44 T110 42 M50 62 Q60 56 70 62 T90 60 T110 62 M54 80 Q64 74 74 80 T94 78 T106 80 M62 80 V92 M88 79 V98 M100 44 V54 M70 62 V72',
      role: 'accent',
    },
    { d: 'M74 150 V126 H86 V150 M70 126 H90 L86 116 H74 Z' },
    { d: 'M80 112 Q74 106 80 98 Q86 106 80 112' },
    {
      d: 'M30 170 Q50 160 78 166 Q110 158 134 170 Q120 182 84 178 Q48 184 30 170 Z',
    },
    { d: 'M52 171 H74 M92 170 H114', role: 'soft' },
    {
      d: 'M8 118 H30 M30 118 V134 M8 134 H52 M110 126 H152 M130 126 V150 M108 110 H120',
      role: 'soft',
    },
    { d: 'M20 90 l8 -12 M134 92 l7 -11', role: 'ambient' },
    shadow(80, 192, 56),
  ],
  // His own portrait again and again round the walls, the largest frame in
  // tint, by the light of candles: chapter 24.
  'lockharts-office': [
    { d: 'M50 22 H110 V98 H50 Z', role: 'accent' },
    { d: 'M58 30 H102 V90 H58 Z', role: 'soft' },
    {
      d: 'M68 58 Q62 42 74 40 Q82 32 90 40 Q100 42 94 58 M70 54 Q78 54 82 46 Q86 54 92 54 M69 56 Q70 72 81 74 Q92 72 93 56 M62 90 Q64 78 76 76 L81 82 L86 76 Q98 78 100 90',
    },
    { d: 'M8 30 H40 V72 H8 Z M120 30 H152 V72 H120 Z' },
    {
      d: 'M18 50 Q14 40 24 38 Q34 38 31 50 Q30 58 24 59 Q19 58 18 50 M12 72 Q14 62 24 62 Q34 62 36 72 M129 50 Q125 40 136 38 Q146 38 142 50 Q141 58 136 59 Q130 58 129 50 M124 72 Q126 62 136 62 Q146 62 148 72',
    },
    { d: 'M8 84 H40 V118 H8 Z M120 84 H152 V118 H120 Z' },
    {
      d: 'M18 102 Q16 92 24 91 Q33 92 30 102 Q24 110 18 102 M14 118 Q18 110 24 110 Q30 110 34 118 M130 102 Q128 92 136 91 Q145 92 142 102 Q136 110 130 102 M126 118 Q130 110 136 110 Q142 110 146 118',
      role: 'soft',
    },
    { d: 'M16 140 H144 V150 H16 Z M26 150 V178 M134 150 V178' },
    {
      d: 'M36 140 V122 H44 V140 M116 140 V126 H124 V140 M40 118 Q36 114 40 108 Q44 114 40 118 M120 122 Q116 118 120 112 Q124 118 120 122',
    },
    { d: 'M58 140 L64 126 H98 L94 140 M70 132 H90', role: 'soft' },
    { d: 'M62 84 l6 -9 M32 170 l8 -12', role: 'ambient' },
    shadow(80, 188, 60),
  ],
  // The cracked and spotted mirror, its crack in tint, over chipped sinks,
  // and a candle burnt low: chapter 26.
  'moaning-myrtles-bathroom': [
    { d: 'M26 16 H134 V84 H26 Z' },
    { d: 'M32 22 H128 V78 H32 Z', role: 'soft' },
    {
      d: 'M96 22 L86 40 L94 50 L78 62 L82 78 M86 40 L66 34 L56 22 M94 50 L112 56 L128 50 M78 62 L62 66',
      role: 'accent',
    },
    {
      d: dots([
        [42, 40],
        [48, 54],
        [40, 66],
        [114, 34],
        [120, 70],
        [106, 68],
        [54, 72],
      ]),
    },
    {
      d: 'M10 118 H70 Q70 142 52 146 H28 Q10 142 10 118 Z M34 146 V176 H46 V146',
    },
    {
      d: 'M90 118 H122 L126 124 L132 118 H150 Q150 142 132 146 H108 Q90 142 90 118 Z M114 146 V176 H126 V146',
    },
    {
      d: 'M40 118 V104 H52 V110 M32 108 H46 M120 118 V104 H132 V110 M112 108 H126',
    },
    { d: 'M74 110 V100 H86 V110 M70 110 H90 M80 97 Q75 92 80 86 Q85 92 80 97' },
    { d: 'M20 126 Q24 136 32 138 M100 126 Q104 136 112 138', role: 'soft' },
    { d: 'M58 170 Q74 164 90 170 Q78 178 58 170', role: 'soft' },
    { d: 'M40 32 l8 -6 M62 52 l8 -8', role: 'ambient' },
    shadow(80, 188, 62),
  ],
  // The silver instruments puffing smoke on a spindle-legged table, in a round
  // room of portraits asleep: chapter 29. The shape of the one in tint is
  // ours.
  'headmasters-office': [
    { d: 'M6 30 Q80 8 154 30 M6 88 Q80 68 154 88' },
    {
      d: 'M14 40 L38 34 V70 L14 76 Z M60 28 H100 V64 H60 Z M146 40 L122 34 V70 L146 76 Z',
    },
    {
      d: 'M20 72 Q20 60 27 58 Q34 58 34 68 M22 50 Q28 42 32 50 Q32 58 26 58 Q22 56 22 50 M70 64 Q70 54 80 52 Q90 54 90 64 M73 42 Q80 32 87 42 Q88 52 80 52 Q72 52 73 42 M140 72 Q140 60 133 58 Q126 58 126 68 M138 50 Q132 42 128 50 Q128 58 134 58 Q138 56 138 50',
      role: 'soft',
    },
    { d: ellipse(80, 138, 58, 10) },
    { d: 'M34 146 L26 184 M126 146 L134 184 M80 148 V184' },
    { d: 'M30 166 Q80 176 130 166', role: 'soft' },
    {
      d: `${circle(80, 110, 13)} ${ellipse(80, 110, 22, 6)} M80 123 V134 M70 136 H90 M80 97 V90`,
      role: 'accent',
    },
    { d: 'M36 136 L42 112 H50 L56 136 M46 112 V102 M40 102 H52' },
    { d: 'M106 136 V122 H124 V136 M110 122 Q115 108 120 122 M115 114 V104' },
    { d: 'M46 96 Q42 90 48 86 M80 84 Q76 78 82 74 M115 98 Q111 92 117 88' },
    { d: 'M110 132 l4 -6 M72 116 l6 -9', role: 'ambient' },
    shadow(80, 190, 62),
  ],
  // Round greenish lamps, in tint, on chains from a low stone ceiling, and
  // the carved mantelpiece: chapter 29.
  'slytherin-common-room': [
    { d: 'M4 34 Q80 14 156 34 M4 34 V176 M156 34 V176' },
    {
      d: `${circle(32, 78, 13)} ${circle(128, 78, 13)} M24 66 H40 M120 66 H136`,
      role: 'accent',
    },
    { d: 'M32 30 V66 M128 30 V66' },
    { d: 'M42 98 H118 V108 H42 Z M48 108 V176 M112 108 V176' },
    { d: 'M60 176 V136 Q62 120 80 118 Q98 120 100 136 V176' },
    {
      d: 'M80 170 Q66 166 72 150 Q76 154 80 142 Q84 154 90 150 Q94 166 80 170',
    },
    {
      d: 'M50 103 Q58 98 66 103 T82 103 T98 103 T110 103 M54 116 V168 M106 116 V168',
      role: 'soft',
    },
    {
      d: 'M14 176 V128 Q16 118 26 118 Q36 118 36 128 V176 M14 152 H36 M124 176 V128 Q126 118 136 118 Q146 118 146 128 V176 M124 152 H146',
    },
    {
      d: 'M4 54 H18 M50 44 H74 V58 M88 38 V52 H112 M142 54 H156 M62 58 V74 M62 74 H92 M4 100 H12 M148 100 H156',
      role: 'soft',
    },
    { d: 'M26 84 l8 -12 M122 84 l8 -12', role: 'ambient' },
    shadow(80, 186, 64),
  ],
  // A room of chairs, one in tint. The room is named at chapter 16;
  // how it looks is ours.
  'staff-room': [
    { d: 'M14 24 H146 V82 H14 Z' },
    {
      d: 'M36 32 V82 M58 32 V82 M80 32 V82 M102 32 V82 M124 32 V82 M14 32 H146',
      role: 'soft',
    },
    {
      d: 'M10 142 V96 H38 V142 M10 104 H38 M6 142 H42 V150 H6 Z M10 150 V180 M38 150 V180 M24 104 V142',
    },
    {
      d: 'M62 138 V108 Q62 88 80 88 Q98 88 98 108 V138 M54 124 Q54 116 62 118 V146 H98 V118 Q106 116 106 124 V166 H54 Z M62 146 V152 M60 166 V180 M100 166 V180',
      role: 'accent',
    },
    {
      d: 'M122 142 V96 H150 V142 M122 104 H150 M118 142 H154 V150 H118 Z M122 150 V180 M150 150 V180',
    },
    { d: 'M136 104 V142' },
    {
      d: dots([
        [72, 106],
        [80, 102],
        [88, 106],
        [76, 118],
        [84, 118],
      ]),
    },
    { d: 'M20 66 l8 -12 M62 74 l8 -12 M108 70 l8 -12', role: 'ambient' },
    shadow(80, 188, 64),
  ],
  // Her desk before the mantelpiece, the quill in tint. Harry comes to its
  // door at chapter 34 and goes in at 35. What lies on the desk is ours.
  'mcgonagalls-office': [
    { d: 'M30 30 H130 V42 H30 Z M38 42 V104 M122 42 V104' },
    { d: 'M54 104 V74 Q56 58 80 56 Q104 58 106 74 V104' },
    { d: 'M80 100 Q66 96 72 82 Q76 86 80 74 Q84 86 90 82 Q94 96 80 100' },
    { d: 'M38 58 H54 M38 80 H54 M106 58 H122 M106 80 H122', role: 'soft' },
    {
      d: 'M8 124 H152 V134 H8 Z M16 134 V180 H56 V134 M104 134 V180 H144 V134',
    },
    {
      d: 'M22 142 H50 V156 H22 Z M22 160 H50 V174 H22 Z M110 142 H138 V156 H110 Z M110 160 H138 V174 H110 Z',
      role: 'soft',
    },
    {
      d: 'M102 124 V114 Q102 110 106 110 H118 Q122 110 122 114 V124 M106 110 V106 H118 V110',
    },
    {
      d: 'M112 106 Q116 84 138 64 Q146 84 128 98 Q120 102 112 106 M118 96 L134 74',
      role: 'accent',
    },
    { d: 'M30 124 L36 112 H76 L72 124 M42 116 H68 M40 120 H64' },
    { d: 'M44 30 V18 H56 V30 M100 30 V22 Q108 14 116 22 V30', role: 'soft' },
    { d: 'M62 130 l8 -4', role: 'ambient' },
    shadow(80, 190, 62),
  ],
} satisfies Record<string, Stroke[]>

/**
 * The bathroom once one of its sinks has gone down into the floor: the mouth
 * of a wide pipe, in tint, under the cracked mirror: chapter 33, film 2.
 */
export const OPEN_PIPE: Stroke[] = [
  { d: 'M26 12 H134 V66 H26 Z' },
  {
    d: 'M96 18 L86 32 L94 42 L80 52 L84 60 M86 32 L66 28 L56 18 M94 42 L112 46 L128 40',
    role: 'soft',
  },
  {
    d: dots([
      [42, 30],
      [48, 44],
      [40, 54],
      [114, 28],
      [120, 56],
      [106, 54],
    ]),
  },
  { d: 'M2 88 H32 Q32 110 20 114 H2 M8 114 V144 H18 V114' },
  { d: 'M158 88 H128 Q128 110 140 114 H158 M152 114 V144 H142 V114' },
  {
    d: `${ellipse(80, 142, 48, 24)} ${ellipse(80, 142, 40, 18)}`,
    role: 'accent',
  },
  {
    d: 'M26 122 H46 M114 122 H134 M26 122 L14 176 M134 122 L146 176 M4 176 H156',
  },
  { d: `${ellipse(80, 146, 28, 11)} ${ellipse(80, 149, 16, 5)}` },
  { d: 'M40 168 l6 -8 M112 170 l6 -8 M38 26 l8 -6', role: 'ambient' },
  shadow(80, 188, 60),
]
