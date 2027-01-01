import { moved, type Redrawings, softened } from '~/data/art/stroke'
import { NOT_SHOWN } from '~/data/series/harry-potter/records/saga'
import { circle, dots, ellipse, shadow, star } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/** The shabby case, tied with string, in tint. */
const LUPIN_CASE: Stroke[] = [
  { d: 'M20 84 H116 V146 H20 Z' },
  { d: 'M20 84 L40 68 H136 L116 84 M136 68 V128 L116 146' },
  { d: 'M58 77 V64 Q58 56 66 56 H92 Q100 56 100 64 V71' },
  {
    d: `M49 146 L53 84 L73 68 M61 146 L57 84 L78 68 M93 146 L89 84 L110 68 M20 111 L116 105 L136 90 M20 118 L116 117 L136 98 ${circle(55, 113, 4)} ${circle(91, 111, 4)} M52 116 L41 129 M58 116 L70 126 M94 114 L106 128`,
    role: 'accent',
  },
  {
    d: 'M20 98 L34 84 M102 84 L116 98 M20 132 L34 146 M102 146 L116 132',
    role: 'soft',
  },
  { d: 'M68 92 H82 V102 H68 Z M72 89 V95 M78 99 V105', role: 'soft' },
  { d: 'M120 114 l10 -9 M120 124 l12 -11 M120 134 l12 -11', role: 'ambient' },
]

/**
 * The third story's heading, its leads and its wizarding world (#2741), from
 * the books' descriptions as the Harry Potter Wiki gives them. No frame of a
 * film was viewed. A chapter is the site's: book 3 starts at 36.
 */
export const AZKABAN_WORLD_DRAWINGS = {
  // Homework in secret, at night, under the blankets, the light in tint:
  // chapter 36. Where the light comes from is not shown: the book and the
  // film differ.
  'the-prisoner-of-azkaban': [
    {
      d: 'M42 138 Q45.6 114.6 60 102 Q65.4 64.2 96 51.6 Q126.6 62.4 132 98.4 Q146.4 114.6 150 138',
    },
    {
      d: 'M69 138 Q72.6 102 96 76.8 Q119.4 102 123 138 M96 111 V98.4 M84.3 112.8 L78.9 103.8 M107.7 112.8 L113.1 103.8',
      role: 'accent',
    },
    {
      d: 'M76.2 134.4 V122.7 Q87 115.5 96 121.8 Q105 115.5 115.8 122.7 V134.4 Q105 128.1 96 134.4 Q87 128.1 76.2 134.4 ZM96 121.8 V134.4',
    },
    {
      d: 'M96 51.6 Q93.3 64.2 96 76.8 M79.8 62.4 Q70.8 78.6 69 100.2 M112.2 60.6 Q123 76.8 124.8 98.4 M60 102 Q61.8 120 54.6 138 M132 98.4 Q130.2 118.2 137.4 138',
      role: 'soft',
    },
    { d: 'M41 138 H24 Q14 138 17 128 Q14 116 26 117 L47 113' },
    {
      d: 'M12 178 V82 M4 178 V82 M4 82 H12 M8 82 V76 M12 138 H152 M12 156 H144 M144 178 V120 H152 V178',
    },
    {
      d: 'M26 147 H48 M64 147 H90 M106 147 H132 M22 126 L28 128',
      role: 'soft',
    },
    { d: 'M67 93 l6 -12 M118 82 l-5 -11 M49 131 l5 -11', role: 'ambient' },
    {
      d: dots([
        [26, 46],
        [44, 26],
        [112, 22],
        [136, 50],
        [146, 84],
      ]),
      role: 'ambient',
    },
    shadow(80, 186, 60),
  ],
  // The huge motorbike he lends, seen from the front, its lamp in tint:
  // chapter 1.
  'sirius-black': [
    { d: circle(80, 62, 17), role: 'accent' },
    { d: 'M71 56 Q75 51 81 51', role: 'soft' },
    {
      d: 'M64 54 Q48 40 30 44 L12 52 M96 54 Q112 40 130 44 L148 52 M30 44 L32 50 L14 58 L12 52 M130 44 L128 50 L146 58 L148 52',
    },
    { d: 'M66 45 Q68 30 80 30 Q92 30 94 45' },
    { d: 'M64 70 V140 H70 M96 70 V140 H90 M70 78 V102 M90 78 V102' },
    { d: 'M68 112 Q66 94 80 94 Q94 94 92 112' },
    { d: 'M70 112 V158 Q72 180 80 180 Q88 180 90 158 V112' },
    {
      d: 'M70 124 L80 130 L90 124 M70 138 L80 144 L90 138 M70 152 L80 158 L90 152 M74 168 L80 172 L86 168',
      role: 'soft',
    },
    { d: 'M64 92 H42 V126 H64 M96 92 H118 V126 H96' },
    {
      d: 'M38 99 H64 M38 106 H64 M38 113 H64 M38 120 H64 M96 99 H122 M96 106 H122 M96 113 H122 M96 120 H122',
      role: 'soft',
    },
    { d: 'M58 126 V136 H30 V142 H60 M102 126 V136 H130 V142 H100' },
    { d: 'M76 66 l8 -10 M82 70 l6 -8 M48 88 l6 -8', role: 'ambient' },
    shadow(80, 187, 50),
  ],
  // His shabby case on the luggage rack of the train, tied with a lot of
  // string, in tint: chapter 40.
  'remus-lupin': [
    ...LUPIN_CASE,
    { d: 'M12 147 H148 V153 H12 Z' },
    {
      d: 'M4 112 H12 V188 H4 Z M12 180 Q34 178 36 153 M148 112 H156 V188 H148 Z M148 180 Q126 178 124 153 M8 120 V122 M8 178 V180 M152 120 V122 M152 178 V180',
    },
    { d: 'M36 153 Q80 186 124 153' },
    {
      d: 'M48 153 L60 166.5 M63 153 L80 169.5 M79 153 L100 166.5 M95 153 L113 160 M112 153 L100 166.5 M97 153 L80 169.5 M81 153 L60 166.5 M65 153 L47 160',
      role: 'soft',
    },
  ],
  // The large glasses, in tint, that make her look like an insect to Harry,
  // over her shawl and strings of beads: chapter 41.
  'sybill-trelawney': [
    {
      d: `${circle(57, 76, 21)} ${circle(103, 76, 21)} M78 74 Q80 71 82 74`,
      role: 'accent',
    },
    { d: 'M47 56 Q46 22 80 20 Q114 22 113 56' },
    { d: 'M50 48 Q64 50 74 36 Q88 50 110 48' },
    { d: 'M62 97 Q66 112 80 120 Q94 112 98 97 M80 84 L77 96 Q80 99 84 97' },
    {
      d: 'M46 54 Q28 58 28 76 Q18 88 26 102 Q22 116 36 122 Q46 118 46 100 M114 54 Q132 58 132 76 Q142 88 134 102 Q138 116 124 122 Q114 118 114 100',
    },
    { d: 'M72 116 V134 M88 116 V134' },
    {
      d: 'M72 130 Q40 134 22 182 L34 178 L40 188 L52 180 L62 190 L70 180 L80 190 L90 180 L98 190 L108 180 L120 188 L126 178 L138 182 Q120 134 88 130',
    },
    { d: 'M62 133 Q80 164 98 133 M54 137 Q80 188 106 137', role: 'soft' },
    {
      d: dots([
        [67, 142],
        [74, 148],
        [80, 149],
        [86, 148],
        [93, 142],
        [60, 150],
        [68, 160],
        [80, 164],
        [92, 160],
        [100, 150],
      ]),
    },
    {
      d: 'M38 158 V164 M35 161 H41 M122 158 V164 M119 161 H125 M48 168 V172 M46 170 H50 M112 168 V172 M110 170 H114',
      role: 'soft',
    },
    {
      d: 'M48 80 l10 -14 M56 84 l8 -11 M94 80 l10 -14 M102 84 l8 -11 M34 98 l4 -12 M124 98 l4 -12',
      role: 'ambient',
    },
  ],
  // The postcard she sends from the seaside, and a whelk, in tint, like the
  // one that made her ill: chapter 3, film 1. The view on the card is ours.
  'aunt-marge': [
    {
      d: 'M108 22.3 L18 34 L30 120 L138 106 L128.5 38 Z M108 22.3 L111 40 L128.5 38',
    },
    { d: 'M102 31 L26 41 L37 112 L130 99 L122 46', role: 'soft' },
    { d: 'M34 88 Q46 80 56 86 Q68 78 80 83 Q92 75 104 80 Q116 73 126 77' },
    {
      d: 'M52 84 L57 60 L66 54 L72 80 M78 80 L84 60 L92 76 M98 77 L102 66 L108 76',
    },
    { d: circle(99, 49, 7), role: 'soft' },
    {
      d: 'M42 100 Q50 95 58 99 M74 97 Q84 91 92 95 M104 92 Q112 87 120 90',
      role: 'soft',
    },
    {
      d: 'M56 158 Q48 138 70 130 Q94 121 112 132 L150 150 L114 166 Q92 180 70 172 Q58 168 56 158 Z',
      role: 'accent',
    },
    {
      d: 'M62 158 Q63 143 78 141 Q93 142 90 154 Q84 167 71 167 Q62 166 62 158 Z M68 158 Q70 149 79 148',
    },
    {
      d: 'M95 126 Q86 131 84 142 M88 158 Q92 168 98 172 M112 132 Q104 148 114 166 M128 140 Q123 149 129 159 M139 145 Q137 150 140 154',
    },
    {
      d: 'M100 162 l6 -14 M106 162 l4 -10 M72 162 l8 -11 M78 162 l7 -10 M62 50 l3 -7',
      role: 'ambient',
    },
    shadow(96, 184, 48),
  ],
  // The old barman, bald and wrinkled like a walnut, and the glass, in tint,
  // that he reaches for: chapter 5.
  'tom-the-barman': [
    {
      d: 'M44 66 Q40 24 76 20 Q114 20 112 64 Q112 82 102 92 Q98 108 80 110 Q60 108 56 92 Q46 82 44 66 Z',
    },
    {
      d: 'M44 64 Q32 60 33 74 Q36 88 48 84 M112 62 Q124 58 123 72 Q120 86 108 84',
    },
    { d: 'M78 64 L72 80 Q78 88 87 82' },
    {
      d: 'M64 30 Q78 26 90 30 M55 40 Q66 36 76 39 M86 38 Q96 38 103 43 M66 48 Q80 45 94 49 M55 76 Q61 82 58 91 M62 72 Q69 82 65 97 M102 76 Q96 82 99 91 M95 72 Q89 82 92 97',
      role: 'soft',
    },
    { d: 'M66 108 V116 Q42 120 32 148 M92 108 V116 Q110 118 118 130' },
    { d: 'M66 116 L78 132 L92 116 M78 132 V148', role: 'soft' },
    {
      d: 'M118 130 L131 122 M118 130 Q114 138 121 142 L133 139 M124 132 L132 130',
    },
    { d: 'M130 112 L134 148 H150 L154 112 Z M131 124 H153', role: 'accent' },
    { d: 'M6 148 H156 V160 H6 Z' },
    {
      d: 'M16 160 V188 M146 160 V188 M30 168 H74 V188 M88 188 V168 H132 V188',
      role: 'soft',
    },
    {
      d: 'M50 74 l6 -12 M100 30 l6 10 M40 144 l8 -12 M138 142 l6 -12',
      role: 'ambient',
    },
    shadow(80, 193, 64),
  ],
  // Her history of magic, a school book, the markers between its pages in
  // tint: chapter 5. Its thickness, its binding and the markers are ours.
  'bathilda-bagshot': [
    { d: 'M20 72 L62 38 H152 L114 72 Z' },
    { d: 'M20 72 V80 H114 V72 M114 80 L152 46 V38' },
    { d: 'M20 146 H114 V154 H20 Z M114 154 L152 120 V112 L114 146' },
    { d: 'M20 72 Q4 113 20 154 M24 80 Q14 113 24 146' },
    { d: 'M110 80 V146 M146 51 V117' },
    { d: 'M14 96 Q9 98 18 100 M13 124 Q9 126 18 128' },
    {
      d: 'M30 90 H100 M38 97 H106 M30 110 H92 M44 117 H106 M30 130 H98 M36 137 H106',
      role: 'soft',
    },
    {
      d: 'M114 92 L140 73.3 M114 102 L132 89 M114 114 L140 95.3 M114 126 L134 111.6 M114 137 L140 118.3',
      role: 'soft',
    },
    {
      d: 'M36 80 V166 L42 160 L48 166 V80 M62 80 V134 L68 128 L74 134 V80',
      role: 'accent',
    },
    {
      d: 'M86 44 L106 54 L86 65 L66 54 Z M34 68 L44 60 M132 42 L142 42',
      role: 'soft',
    },
    { d: 'M120 140 l8 -18 M128 132 l8 -18 M136 124 l6 -14', role: 'ambient' },
    shadow(84, 174, 60),
  ],
  // A witch who lets herself be burned, as the flames, in tint, only tickle:
  // chapter 36.
  'wendelin-the-weird': [
    { d: 'M75 24 V8 H85 V24' },
    { d: 'M68 42 Q67 60 80 62 Q93 60 92 42 Q80 40 74 32 Q72 40 68 42' },
    { d: 'M68 46 Q64 24 80 23 Q96 24 92 46 Q96 62 106 68 M68 46 Q64 62 54 68' },
    { d: 'M74 62 V68 Q56 70 52 92 L48 108 M86 62 V68 Q104 70 108 92 L112 108' },
    { d: 'M52 88 Q80 96 108 88 M51 94 Q80 102 109 94' },
    { d: 'M70 72 L68 86 M90 72 L92 86 M80 72 V90', role: 'soft' },
    {
      d: 'M20 156 Q8 128 26 100 Q28 118 37 122 Q36 104 46 104 Q48 122 58 128 Q60 110 72 100 Q72 118 84 126 Q92 120 92 106 Q104 114 104 128 Q116 120 114 104 Q124 112 124 122 Q134 114 132 96 Q152 126 140 156',
      role: 'accent',
    },
    {
      d: 'M44 152 Q40 140 50 132 Q54 144 62 146 M98 148 Q108 142 108 134 Q120 142 114 154 M74 150 Q72 138 80 130 Q88 140 86 150',
      role: 'soft',
    },
    { d: 'M14 160 L120 156 V168 L14 172 Z M44 172 L146 180 V168 L120 164' },
    { d: `${ellipse(14, 166, 4, 6)} ${ellipse(146, 174, 4, 6)}` },
    { d: 'M30 166 L54 165 M70 164 L104 162 M76 172 L120 175', role: 'soft' },
    shadow(80, 187, 60),
  ],
  // A colonel's cap, its band in tint, with a lead and a collar for the dogs
  // he looks after: chapter 37. The cap is ours.
  'colonel-fubster': [
    {
      d: 'M46 74 Q24 66 24 50 Q28 32 62 26 Q84 22 106 28 Q136 36 136 54 Q134 68 114 74',
    },
    { d: 'M46 74 Q80 84 114 74 V92 Q80 102 46 92 Z', role: 'accent' },
    {
      d: 'M44 93 Q80 105 116 93 Q126 99 116 104 Q80 117 44 104 Q34 99 44 93 Z',
    },
    { d: star(80, 56, 11, 5) },
    { d: 'M32 46 Q56 34 82 34 M106 38 Q122 42 128 52', role: 'soft' },
    {
      d: 'M52 105 l5 -6 M64 108 l6 -7 M78 109 l6 -7 M92 108 l6 -7 M106 105 l5 -6',
      role: 'ambient',
    },
    { d: `${ellipse(50, 156, 28, 11)} M26 162 Q50 180 74 162` },
    { d: 'M44 165 H56 V177 H44 Z M50 165 V172', role: 'soft' },
    {
      d: 'M78 156 L86 152 M86 148 H94 V156 H86 Z M94 152 Q124 134 136 148 Q142 164 122 170 Q102 174 102 162 Q104 150 122 156 Q136 166 150 176',
    },
    {
      d: 'M30 154 l6 -5 M64 172 l6 -6 M116 62 l8 -10 M108 60 l8 -12',
      role: 'ambient',
    },
    shadow(80, 186, 62),
  ],
  // The young conductor, his large ears in tint, pimples on his face:
  // chapter 38. The buttons and the tickets in his pocket are ours.
  'stan-shunpike': [
    { d: 'M54 60 Q52 92 64 108 Q80 124 96 108 Q108 92 106 60' },
    {
      d: 'M54 66 Q38 44 26 56 Q18 74 30 90 Q42 102 56 92 M106 66 Q122 44 134 56 Q142 74 130 90 Q118 102 104 92',
      role: 'accent',
    },
    {
      d: 'M48 68 Q36 60 34 72 Q36 82 46 84 M112 68 Q124 60 126 72 Q124 82 114 84',
      role: 'soft',
    },
    {
      d: 'M54 64 Q46 32 66 26 L64 18 L76 24 Q84 16 92 22 L90 28 Q114 32 106 64 L100 48 L90 54 L84 44 L74 54 L66 46 Z',
    },
    { d: 'M81 70 L76 88 Q80 93 86 90' },
    {
      d: dots([
        [64, 84],
        [69, 92],
        [62, 96],
        [96, 82],
        [92, 94],
        [99, 92],
        [84, 106],
        [76, 104],
      ]),
    },
    { d: 'M70 114 V126 M90 114 V126' },
    { d: 'M70 124 L60 128 L66 144 L80 134 L94 144 L100 128 L90 124' },
    { d: 'M62 130 Q32 134 22 188 M98 130 Q128 134 138 188 M80 134 V188' },
    {
      d: 'M100 158 H122 V180 H100 Z M104 158 V148 H112 V158 M112 150 L120 152 L118 158',
      role: 'soft',
    },
    {
      d: dots([
        [70, 152],
        [70, 166],
        [70, 180],
      ]),
    },
    { d: 'M34 180 l8 -14 M44 180 l8 -14 M62 34 l6 -5', role: 'ambient' },
  ],
  // The old driver of the bus behind his wheel, his very thick glasses in
  // tint: chapter 38.
  'ernie-prang': [
    { d: 'M50 58 Q50 20 80 20 Q110 20 110 58' },
    {
      d: `${circle(64, 62, 14)} ${circle(96, 62, 14)} M78 60 Q80 58 82 60`,
      role: 'accent',
    },
    { d: `M61 49 Q47 62 61 75 M93 49 Q79 62 93 75`, role: 'soft' },
    { d: 'M54 73 Q56 94 80 98 Q104 94 106 73 M80 66 L77 78 Q80 82 85 79' },
    {
      d: 'M50 44 Q36 40 38 52 Q30 58 38 66 Q38 76 50 72 M110 44 Q124 40 122 52 Q130 58 122 66 Q122 76 110 72',
    },
    { d: 'M62 34 Q80 28 98 34 M66 42 Q80 37 94 42', role: 'soft' },
    { d: 'M62 94 Q34 98 24 126 L30 138 M98 94 Q126 98 136 126 L130 138' },
    { d: circle(80, 146, 42) },
    { d: circle(80, 146, 35) },
    {
      d: `${circle(80, 146, 8)} M73 142 L48 132 M87 142 L112 132 M80 154 V181`,
    },
    {
      d: 'M44 118 Q34 116 32 126 Q30 138 38 142 M116 118 Q126 116 128 126 Q130 138 122 142',
    },
    {
      d: 'M62 68 l7 -10 M94 68 l7 -10 M52 168 l6 -8 M100 172 l8 -10',
      role: 'ambient',
    },
    shadow(80, 193, 44),
  ],
  // The bag thrown out of the bus after her, and her handkerchief, in
  // tint, flying behind it: chapter 38. That it flies is ours.
  'madam-marsh': [
    { d: 'M34 84 L104 58 Q124 72 130 102 L134 118 L58 146 Q36 126 34 84 Z' },
    { d: 'M34 84 Q66 84 104 58' },
    { d: 'M50 76 Q42 48 60 42 Q78 36 86 63 M56 74 Q50 54 62 49 Q74 44 80 65' },
    {
      d: 'M50 83 L66 143 M59 81 L75 140 M88 68 L112 126 M95 64 L120 123',
      role: 'soft',
    },
    {
      d: 'M54 112 L70 106 L74 118 L58 124 Z M96 96 L111 90 L116 102 L101 108 Z',
    },
    { d: 'M68 78 L72 88 L82 84 L78 74' },
    {
      d: 'M108 14 Q122 4 134 13 Q145 20 153 13 Q147 27 153 41 Q144 50 134 43 Q123 36 111 48 Q114 37 104 33 Q112 24 108 14 Z',
      role: 'accent',
    },
    {
      d: 'M121 10 Q117 21 125 28 Q131 33 127 38 M139 18 Q133 27 141 34 Q144 38 142 45 M104 33 Q115 32 118 41',
      role: 'soft',
    },
    { d: 'M12 66 L24 72 M8 90 L24 94 M14 116 L30 116' },
    { d: 'M84 128 l10 -14 M82 104 l8 -12 M42 116 l6 -12', role: 'ambient' },
    {
      d: 'M10 174 H150 M10 182 H150 M44 174 V182 M84 174 V182 M124 174 V182',
      role: 'ambient',
    },
    shadow(88, 163, 40),
  ],
  // One of the free sundaes he brings Harry, the cherry in tint: chapter 39.
  // The cherry is ours.
  'florean-fortescue': [
    { d: 'M40 86 Q46 132 72 144 H88 Q114 132 120 86' },
    { d: 'M34 86 Q80 98 126 86 Q128 80 120 79 M34 86 Q32 80 40 79' },
    {
      d: 'M42 80 Q34 54 56 50 Q66 48 70 56 M90 56 Q96 46 108 52 Q126 58 118 80',
    },
    { d: 'M58 80 Q52 42 80 38 Q108 42 102 80' },
    {
      d: 'M76 24 Q70 14 62 24 Q60 36 72 37 Q82 36 76 24 Q80 10 94 8',
      role: 'accent',
    },
    { d: 'M60 58 Q66 66 70 56 Q76 72 82 58 Q88 68 99 54' },
    { d: 'M112 54 L130 18 L142 24 L122 62 M122 34 L134 40 M118 42 L130 48' },
    { d: 'M52 104 Q80 112 108 104 M60 122 Q80 128 100 122', role: 'soft' },
    { d: `M74 144 V164 M86 144 V164 ${ellipse(80, 170, 30, 7)}` },
    { d: 'M52 98 l4 14 M62 118 l6 12 M104 92 l-4 12', role: 'ambient' },
    shadow(80, 184, 44),
  ],
  // Her black school book on telling the future, a palm to read on its
  // cover, in tint, and the fog of its title: chapter 39. The cover is ours.
  'cassandra-vablatsky': [
    { d: 'M34 20 H122 V150 H34 Q26 150 26 142 V28 Q26 20 34 20 Z' },
    { d: 'M122 26 L132 32 V162 H40 Q28 160 26 142 M42 20 V150' },
    { d: 'M40 156 H126 M126 30 V156', role: 'soft' },
    {
      d: 'M66 130 Q66 118 60 108 L52 92 Q52 84 60 88 L67 96 L64 56 Q66 49 71 55 L75 82 L77 46 Q82 39 86 46 L86 82 L92 52 Q98 47 100 54 L97 86 L105 68 Q112 65 111 73 L104 106 Q100 118 100 130',
      role: 'accent',
    },
    { d: 'M70 98 Q84 92 98 98 M70 106 Q84 102 96 108 M74 124 Q72 108 84 100' },
    {
      d: 'M48 138 Q52 128 62 134 Q68 124 80 132 Q90 124 98 134 Q110 128 114 140',
    },
    {
      d: 'M10 172 Q20 160 32 168 Q44 156 56 168 M104 170 Q116 160 126 168 Q138 158 150 172',
      role: 'soft',
    },
    {
      d: 'M48 48 l8 -14 M48 64 l10 -18 M104 46 l10 -16 M110 52 l6 -10 M30 110 l8 -14 M30 90 l8 -14 M30 70 l8 -14 M30 130 l8 -14',
      role: 'ambient',
    },
    shadow(80, 182, 50),
  ],
  // The sparkling high heels that Harry sees from under a table, in tint:
  // chapter 45.
  'madam-rosmerta': [
    { d: 'M2 24 H158 V36 H2 Z' },
    { d: 'M4 36 V150 M11 36 V140 M157 36 V150' },
    {
      d: 'M24.8 168.5 Q18.5 157.6 27.9 147.4 Q40.4 140.4 49.7 126.4 Q57.5 115.4 68.4 113.9 Q76.2 120.1 77 132.6 L74.7 170 H70 L68.4 142 Q59.1 143.5 49.7 156 Q41.9 166.9 29.4 168.5 H6 Q1.4 168.5 2.9 165.4 H24 M99.8 168.5 Q93.5 157.6 102.9 147.4 Q115.4 140.4 124.7 126.4 Q132.5 115.4 143.4 113.9 Q151.2 120.1 152 132.6 L149.7 170 H145 L143.4 142 Q134.1 143.5 124.7 156 Q116.9 166.9 104.4 168.5 H81 Q76.4 168.5 77.9 165.4 H99',
      role: 'accent',
    },
    {
      d: 'M49.7 126.4 Q43.5 129.5 38.8 137.3 Q52.8 138.8 68.4 113.9 M124.7 126.4 Q118.5 129.5 113.8 137.3 Q127.8 138.8 143.4 113.9',
    },
    {
      d: 'M45 130.3 Q54.4 113.9 52.8 98.3 Q47.4 70.2 48.9 35.9 M69.2 113.9 Q63.8 103 65.3 92 Q83.3 64 73.1 35.9 M120 130.3 Q129.4 113.9 127.8 98.3 Q122.4 70.2 123.9 35.9 M144.2 113.9 Q138.8 103 140.3 92 Q158.3 64 148.1 35.9',
    },
    {
      d: 'M27.1 149 Q13.8 149.8 6 160.7 Q5.3 165.4 9.2 165.4 M10.7 156 L16.2 158.3 M16.2 152.1 L21.6 155.2 M102.1 149 Q88.8 149.8 81 160.7 Q80.3 165.4 84.2 165.4 M85.7 156 L91.2 158.3 M91.2 152.1 L96.6 155.2',
      role: 'soft',
    },
    {
      d: 'M28 112 V124 M22 118 H34 M100 112 V124 M94 118 H106 M33 149 V155 M30 152 H36 M105 149 V155 M102 152 H108',
      role: 'soft',
    },
    {
      d: 'M69 140 l3 -12 M141 140 l3 -12 M66 66 l5 -12 M138 66 l5 -12 M62 74 l4 -9 M134 74 l4 -9',
      role: 'ambient',
    },
    {
      d: 'M4 174 H156 M4 185 H156 M48 174 V185 M118 174 V185',
      role: 'ambient',
    },
    shadow(80, 192, 60),
  ],
  // A boy bandaged over the eye he nearly lost to the Whomping Willow, in
  // tint: chapter 45. The bandage is ours.
  'davey-gudgeon': [
    { d: 'M48 74 Q48 106 62 120 Q78 132 94 120 Q108 106 108 84' },
    {
      d: 'M44 62 Q36 34 56 30 L54 20 L68 26 Q82 12 96 24 L108 20 L106 34 Q120 42 112 62',
    },
    {
      d: 'M110 46 L45 70 L48 92 Q60 104 74 94 L82 80 L113 62 M46 80 L111 54 M56 78 H74 V92 H56 Z',
      role: 'accent',
    },
    { d: 'M112 52 L126 42 L130 50 L115 56 L128 64 L120 70 L113 60' },
    { d: 'M82 84 L79 100 Q83 105 88 101' },
    {
      d: 'M108 82 Q118 80 116 92 Q114 100 106 100 M48 88 Q40 86 42 96 Q44 104 52 102',
    },
    {
      d: 'M62 38 Q70 28 80 34 M90 32 Q98 32 100 40 M56 52 L60 42 M90 80 Q97 75 104 80',
      role: 'soft',
    },
    { d: 'M68 124 V140 M90 124 V140' },
    {
      d: 'M68 136 Q36 142 26 188 M90 136 Q120 142 132 188 M68 136 L79 156 L90 136 M79 156 V188',
    },
    {
      d: 'M150 4 Q138 40 144 112 M147 16 Q158 22 157 36 Q147 30 147 16 M143 44 Q155 50 155 64 Q144 58 143 44 M142 70 Q131 75 129 90 Q141 86 142 70 M143 78 Q155 84 156 98 Q145 92 143 78 M143 98 Q132 103 131 118 Q142 114 143 98 M144 112 Q138 124 145 136 Q151 124 144 112',
      role: 'soft',
    },
    {
      d: 'M38 180 l8 -14 M48 182 l8 -14 M108 182 l8 -14 M92 112 l7 -10',
      role: 'ambient',
    },
  ],
  // The axe he brings to Hagrid's hut, its edge in tint, against the fence of
  // the pumpkin patch: chapter 51. The fence is ours.
  'macnair': [
    { d: 'M58 182 L92 20 L101 22 L67 184 Z' },
    { d: 'M86 42 L66 34 Q46 30 34 20 M76 90 L62 78 Q42 78 22 86' },
    { d: 'M34 20 Q12 50 22 86', role: 'accent' },
    { d: 'M42 27 Q24 52 33 82', role: 'soft' },
    { d: 'M96 46 L112 50 L108 88 L87 86' },
    {
      d: 'M84 50 L97 53 M78 80 L91 83 M70 124 L79 126 M66 142 L75 144 M68 133 L77 135',
      role: 'soft',
    },
    {
      d: 'M104 98 H152 M102 108 H152 M88 98 H84 M86 108 H81 M8 98 H74 M8 108 H72',
    },
    {
      d: 'M14 98 V92 H24 V98 M14 108 V172 M24 108 V172 M128 98 V90 H138 V98 M128 108 V136 M138 108 V138',
    },
    {
      d: 'M116 142 Q94 138 92 158 Q94 180 116 178 H130 Q152 180 152 158 Q150 138 128 142 Q122 138 116 142 Z M122 140 Q120 130 130 128',
    },
    { d: 'M116 142 Q106 160 116 178 M128 142 Q140 160 130 178', role: 'soft' },
    {
      d: 'M44 68 l10 -18 M52 72 l12 -22 M62 72 l10 -18 M100 78 l6 -14',
      role: 'ambient',
    },
    shadow(84, 188, 62),
  ],
  // A cell of the wizards' prison, the bars of its window in tint: chapter
  // 31. How it looks is ours.
  'azkaban': [
    { d: 'M44 116 V58 Q44 20 80 20 Q116 20 116 58 V116 Z' },
    {
      d: 'M56 106 V60 Q56 32 80 32 Q104 32 104 60 V106 Z M44 116 L56 106 M116 116 L104 106',
    },
    {
      d: 'M68 36 V106 M80 32 V106 M92 36 V106 M56 64 H104 M56 86 H104',
      role: 'accent',
    },
    {
      d: 'M8 20 H42 M8 48 H36 M8 78 H36 M8 108 H36 M118 20 H152 M124 48 H152 M124 78 H152 M124 108 H152 M22 20 V48 M28 78 V108 M138 20 V48 M132 78 V108 M18 48 V78 M142 48 V78',
      role: 'soft',
    },
    { d: 'M30 146 H136 L146 156 V164 H20 V156 Z M20 156 H146' },
    { d: 'M30 164 V184 M38 164 V184 M128 164 V184 M136 164 V184' },
    {
      d: `${circle(60, 160, 3)} ${ellipse(60, 168, 3, 5)} ${ellipse(61, 177, 3, 5)} ${ellipse(68, 183, 5, 3)} ${ellipse(77, 183, 5, 3)} ${ellipse(95, 182, 14, 6)} ${ellipse(95, 181, 9, 3)}`,
    },
    {
      d: 'M48 100 l6 -14 M48 82 l6 -14 M108 98 l5 -14 M108 78 l5 -14',
      role: 'ambient',
    },
    { d: 'M62 122 L54 140 M78 122 L74 140 M94 122 L96 140', role: 'ambient' },
    shadow(82, 190, 62),
  ],
  // Thatched cottages under the snow, their lit windows in tint: the village
  // opens at chapter 36, and looks like this at 45.
  'hogsmeade': [
    {
      d: 'M36 92 Q58 72 80 38 Q102 72 124 92 Q118 102 110 95 Q100 104 90 96 Q80 105 70 96 Q60 104 50 95 Q42 102 36 92 Z',
    },
    { d: 'M46 100 V160 M114 100 V160' },
    { d: 'M96 58 V34 H108 V76 M93 34 Q102 26 111 34' },
    {
      d: 'M34 112 Q20 104 20 90 Q10 108 -2 116 Q4 124 10 118 Q18 126 26 119 Q32 122 38 117 M6 122 V160',
    },
    {
      d: 'M126 112 Q138 104 140 88 Q150 106 162 114 Q156 122 150 117 Q142 124 134 118 Q128 122 122 116 M154 122 V160',
    },
    {
      d: 'M54 112 H68 V128 H54 Z M61 112 V128 M54 120 H68 M94 112 H108 V128 H94 Z M101 112 V128 M94 120 H108 M16 132 H30 V146 H16 Z M130 132 H144 V146 H130 Z',
      role: 'accent',
    },
    {
      d: `M72 160 V122 Q72 114 81 114 Q90 114 90 122 V160 ${circle(81, 128, 4)}`,
    },
    {
      d: 'M66 74 L58 86 M80 58 V80 M94 76 L102 88 M72 66 L70 84 M88 66 L90 84',
      role: 'soft',
    },
    {
      d: 'M-2 162 Q30 156 70 161 Q110 166 162 160 M18 178 Q50 166 84 177 Q116 186 146 176',
    },
    {
      d: dots([
        [20, 30],
        [44, 48],
        [60, 20],
        [132, 24],
        [124, 54],
        [14, 62],
        [150, 62],
        [82, 14],
      ]),
      role: 'ambient',
    },
    { d: 'M50 188 H76 M104 172 H122', role: 'ambient' },
  ],
  // The bus with its three decks, in tint, and curtains at the windows:
  // chapter 38.
  'knight-bus': [
    {
      d: 'M20 166 V34 Q20 24 30 23 L54 20 Q60 20 62 24 L142 38 Q148 40 148 46 V152 L136 155 M112 160 L90 165 M66 170 L62 171 L20 166 M62 24 V171',
      role: 'accent',
    },
    { d: 'M20 68 L62 70 L148 78 M20 114 L62 116 L148 116' },
    {
      d: 'M26 36 L56 34 V60 L26 58 Z M26 78 L56 80 V106 L26 104 Z M26 122 L56 124 V142 L26 140 Z',
    },
    {
      d: 'M70 36 L90 39 V62 L70 60 Z M98 41 L116 44 V65 L98 63 Z M124 46 L140 48 V68 L124 66 Z',
    },
    {
      d: 'M70 82 L90 83 V107 H70 Z M98 84 L116 85 V107 H98 Z M124 86 L140 87 V107 H124 Z',
    },
    {
      d: 'M70 126 H90 V146 L70 148 Z M98 126 H114 V160 M98 126 V163 M106 126 V161 M122 126 H140 V140 L122 142 Z',
    },
    {
      d: 'M70 36 Q80 48 70 60 M90 39 Q82 50 90 62 M98 41 Q106 52 98 63 M116 44 Q109 54 116 65 M70 82 Q80 94 70 107 M90 83 Q82 94 90 107 M98 84 Q106 95 98 107 M116 85 Q109 96 116 107',
      role: 'soft',
    },
    { d: `${ellipse(78, 166, 11, 15)} ${ellipse(125, 156, 9, 13)}` },
    { d: `${ellipse(78, 166, 4, 6)} ${ellipse(125, 156, 3, 5)}`, role: 'soft' },
    {
      d: `${circle(29, 154, 5)} ${circle(53, 157, 5)} M37 146 V162 M41 146 V163 M45 147 V163`,
    },
    { d: 'M4 176 L18 172 M2 160 L14 158 M150 168 H158', role: 'ambient' },
    shadow(84, 184, 64),
  ],
  // A table in the sun, where Harry does his homework, under a striped
  // parasol, in tint: chapter 39. The parasol is ours.
  'fortescues-parlour': [
    {
      d: 'M14 74 Q24 24 80 18 Q136 24 146 74 Q135 64 124 74 Q113 64 102 74 Q91 64 80 74 Q69 64 58 74 Q47 64 36 74 Q25 64 14 74 Z',
      role: 'accent',
    },
    {
      d: 'M80 18 Q44 36 36 74 M80 18 Q62 40 58 74 M80 18 Q98 40 102 74 M80 18 Q116 36 124 74',
      role: 'soft',
    },
    { d: 'M78 18 V10 H82 V18 M77 72 V120 M83 72 V120' },
    {
      d: 'M34 124 Q34 116 80 116 Q126 116 126 124 Q126 133 80 133 Q34 133 34 124 Z',
    },
    {
      d: 'M76 133 V172 M84 133 V172 M76 168 Q62 168 54 180 M84 168 Q98 168 106 180',
    },
    {
      d: 'M94 98 H114 Q112 112 106 113 V122 M102 122 V113 Q96 112 94 98 M96 97 Q98 86 104 86 Q111 86 112 97 M98 123 H110',
    },
    {
      d: 'M44 122 L52 110 L74 111 L69 124 Z M53 115 H66 M50 119 H64',
      role: 'soft',
    },
    {
      d: 'M8 98 Q12 92 18 98 L26 146 H52 M26 146 L20 182 M48 146 L54 182 M12 120 H21',
    },
    {
      d: 'M30 50 l8 -10 M88 50 l2 -12 M110 52 l-2 -10 M132 58 l-4 -10 M92 130 l8 -5 M104 129 l8 -5',
      role: 'ambient',
    },
    shadow(80, 188, 56),
  ],
  // The cages that hide every wall, and the tortoise by the window, the
  // jewels on its shell in tint: chapter 39.
  'magical-menagerie': [
    { d: 'M10 16 H64 V78 H10 Z M6 78 H68 V84 H6 Z' },
    { d: 'M20 16 V78 M30 16 V78 M44 16 V78 M54 16 V78', role: 'soft' },
    {
      d: 'M76 84 V48 Q78 20 98 18 Q118 20 120 48 V84 Z M98 18 V8 M72 84 H124 V90 H72 Z',
    },
    { d: 'M86 84 V28 M110 84 V28 M76 52 H120', role: 'soft' },
    {
      d: 'M93 84 V76 Q88 64 94 58 Q98 54 102 58 L108 62 L102 64 Q106 74 101 84',
    },
    { d: 'M130 28 H156 M130 28 V90 H156 M140 28 V90 M150 28 V90 M130 58 H156' },
    { d: 'M26 158 Q28 104 74 102 Q118 104 122 158 Q74 168 26 158 Z' },
    {
      d: 'M74 110 L84 122 L74 134 L64 122 Z M48 124 L56 134 L48 146 L40 134 Z M100 124 L108 134 L100 146 L92 134 Z M74 140 L81 149 L74 158 L67 149 Z',
      role: 'accent',
    },
    {
      d: 'M121 148 Q124 128 138 124 Q154 124 154 136 Q152 148 138 148 Q130 150 122 158',
    },
    {
      d: 'M34 161 L30 178 H48 L52 164 M96 164 L100 178 H118 L114 160 M26 156 L14 162 L26 160',
    },
    {
      d: 'M84 110 L94 120 M64 110 L54 120 M60 132 L66 142 M88 132 L82 142 M124 142 L130 146',
      role: 'soft',
    },
    {
      d: 'M34 148 l4 -8 M108 116 l4 8 M14 70 l8 -14 M34 34 l6 -10',
      role: 'ambient',
    },
    shadow(78, 186, 58),
  ],
  // A barrel of Every Flavour Beans, in tint, under shelves of sweets: the
  // shop is named at chapter 40, and Harry sees the barrel at 45.
  'honeydukes': [
    { d: 'M44 98 Q28 136 46 178 Q80 188 114 178 Q132 136 116 98' },
    {
      d: 'M44 98 Q44 108 80 108 Q116 108 116 98 M44 98 Q44 92 50 91 M116 98 Q116 92 110 91',
    },
    {
      d: `M49.7 97.7 Q45.5 91.7 52.4 86.8 Q59.3 82 63.5 88 Q65.6 92.9 61 93.6 Q57.5 94.2 55.8 97.2 Q53.6 101.4 49.7 97.7 Z M65.5 96.6 Q66.8 89.3 75.1 90.8 Q83.4 92.3 82.1 99.5 Q80.1 104.5 76.4 101.7 Q73.5 99.6 70.2 100.6 Q65.7 101.9 65.5 96.6 Z M101.5 92.1 Q104 99 96.2 101.9 Q88.3 104.8 85.7 97.9 Q84.9 92.6 89.6 93.1 Q93.1 93.5 95.5 91 Q98.8 87.6 101.5 92.1 Z M102.5 78.8 Q109.2 75.7 112.7 83.3 Q116.3 91 109.6 94.1 Q104.4 95.3 104.5 90.6 Q104.6 87.1 101.9 84.9 Q98.2 82 102.5 78.8 Z M69 70.5 Q75 74.7 70.2 81.6 Q65.3 88.5 59.3 84.3 Q55.6 80.4 59.8 78.2 Q62.8 76.5 63.4 73 Q64.1 68.4 69 70.5 Z M76.8 86.5 Q73.7 79.8 81.3 76.3 Q89 72.7 92.1 79.4 Q93.3 84.6 88.6 84.5 Q85.1 84.4 82.9 87.1 Q80 90.8 76.8 86.5 Z`,
      role: 'accent',
    },
    {
      d: 'M38 124 Q80 136 122 124 M37 132 Q80 144 123 132 M40 158 Q80 170 120 158',
    },
    {
      d: 'M60 108 Q52 144 62 181 M80 109 V184 M100 108 Q108 144 98 181',
      role: 'soft',
    },
    { d: 'M6 56 H154 V63 H6 Z' },
    { d: 'M14 56 V30 Q14 24 20 24 H36 Q42 24 42 30 V56 M18 24 V17 H38 V24' },
    { d: 'M116 56 V28 H146 V56 M116 28 L131 16 L146 28 M116 42 H146' },
    {
      d: `M62 56 V38 M84 56 V34 ${circle(62, 28, 10)} ${circle(84, 24, 10)} M62 28 Q66 24 68 30 Q62 36 56 28 M84 24 Q88 20 90 26 Q84 32 78 24`,
      role: 'soft',
    },
    {
      d: 'M20 50 l8 -14 M28 50 l8 -14 M46 150 l6 -12 M104 152 l8 -14',
      role: 'ambient',
    },
    shadow(80, 191, 50),
  ],
  // The house said to be haunted, its windows boarded up, in tint, above a
  // wild garden: it is named at chapter 40, and Harry sees it later.
  'shrieking-shack': [
    { d: 'M44 146 L38 70 L110 64 L112 146' },
    { d: 'M28 76 L48 34 L96 28 L122 66 Z' },
    { d: 'M78 30 L76 12 L90 10 L92 28' },
    { d: 'M112 94 L138 100 V146 M110 82 L146 98' },
    {
      d: 'M44 82 L66 92 M44 92 L66 81 M84 78 L106 88 M84 89 L106 77 M48 116 L70 108 M48 108 L70 118',
      role: 'accent',
    },
    {
      d: 'M47 78 L63 77 V97 L48 98 Z M87 75 L103 74 V93 L88 94 Z M51 104 L67 103 V122 L52 123 Z',
    },
    { d: 'M82 146 V108 L102 107 V146 M79 118 L105 124 M79 134 L105 128' },
    {
      d: 'M44 50 L106 44 M38 62 L114 56 M60 34 L56 48 M80 46 L84 58',
      role: 'soft',
    },
    { d: 'M2 168 Q28 148 60 146 H114 Q142 148 158 164' },
    {
      d: 'M14 162 V138 M26 154 V130 M8 148 L32 138 M130 148 L136 126 M142 154 L150 132 M128 138 L154 142',
    },
    {
      d: 'M44 166 L40 154 M48 166 L52 152 M76 172 L72 158 M80 172 L86 158 M112 168 L108 154 M116 168 L122 156',
      role: 'soft',
    },
    { d: 'M118 138 l10 -18 M126 142 l8 -16 M72 140 l6 -14', role: 'ambient' },
    shadow(80, 186, 60),
  ],
  // Foaming tankards of butterbeer, the foam in tint: the pub is named at
  // chapter 43, and Harry has one there at 45.
  'three-broomsticks': [
    { d: 'M52 88 L48 168 Q80 180 112 168 L108 88' },
    {
      d: 'M52 88 Q40 84 46 74 Q48 62 60 66 Q66 52 80 58 Q94 52 98 66 Q112 62 114 76 Q118 86 108 88 Q106 104 100 102 Q96 100 96 90 Q84 96 74 90 Q72 112 66 110 Q62 106 62 90 Q56 92 52 88 Z',
      role: 'accent',
    },
    {
      d: 'M110 100 H122 Q134 102 134 118 V138 Q132 152 111 152 M110 110 H118 Q124 112 124 120 V134 Q122 142 111 142',
    },
    { d: 'M50 124 Q80 134 110 124 M49 154 Q80 166 111 154' },
    { d: 'M58 82 Q56 76 62 74 M80 132 V160', role: 'soft' },
    {
      d: 'M46 62 V58 Q50 48 42 46 Q40 36 30 40 Q20 34 14 42 Q4 44 8 54 Q8 60 12 60 L10 120 Q24 128 48 124',
    },
    {
      d: 'M114 62 Q112 50 120 48 Q122 38 132 42 Q144 36 146 46 Q156 50 150 60 L152 118 Q146 122 136 122',
    },
    {
      d: 'M12 60 Q24 66 42 60 M118 60 Q134 66 150 60 M11 92 Q28 100 48 94 M130 96 Q142 98 151 92',
      role: 'soft',
    },
    {
      d: 'M76 46 Q70 36 78 28 Q86 20 80 10 M92 44 Q88 34 96 28',
      role: 'ambient',
    },
    {
      d: 'M56 118 l8 -14 M56 150 l10 -18 M98 148 l8 -16 M16 114 l6 -12',
      role: 'ambient',
    },
    shadow(80, 184, 62),
  ],
  // A teacup that bites, its teeth in tint, beside a bomb that only smells:
  // the shop is named at chapter 43, and Harry sees what it sells at 49.
  'zonkos-joke-shop': [
    { d: 'M20 78 Q22 134 54 146 H78 Q108 134 112 78' },
    { d: 'M20 78 Q20 64 66 64 Q112 64 112 78' },
    {
      d: 'M20 78 L28 60 L36 86 L44 64 L54 89 L64 66 L74 89 L84 65 L94 86 L102 60 L112 78',
      role: 'accent',
    },
    {
      d: 'M111 90 Q134 82 136 100 Q134 118 104 122 M110 98 Q125 92 126 102 Q124 110 107 112',
    },
    {
      d: 'M14 146 Q14 138 42 138 M90 138 Q118 138 118 146 Q116 160 66 160 Q16 160 14 146',
    },
    { d: 'M30 108 Q66 124 103 108', role: 'soft' },
    { d: 'M44 148 Q66 154 88 148', role: 'soft' },
    { d: `${circle(132, 162, 13)} M132 149 Q132 142 140 140` },
    {
      d: 'M142 136 Q134 128 144 122 Q152 114 144 106 M152 134 Q148 126 154 120',
      role: 'soft',
    },
    {
      d: 'M36 48 Q30 38 38 30 Q46 22 40 12 M64 50 Q58 40 66 32 M92 48 Q86 38 94 30 Q102 22 96 12',
      role: 'ambient',
    },
    {
      d: 'M88 130 l12 -18 M78 136 l10 -14 M126 168 l8 -12 M132 170 l7 -10',
      role: 'ambient',
    },
    shadow(78, 180, 62),
  ],
} satisfies Record<string, Stroke[]>

/** The huge black dog, as big as a bear, its tail in tint. */
const BLACK_DOG: Stroke[] = [
  { d: 'M104 16 Q88 12 76 24 Q64 40 52 54 Q32 78 25 112 Q20 136 24 156' },
  {
    d: 'M104 16 Q116 18 120 32 L140 38 Q154 42 152 55 Q150 67 134 67 L117 71 Q112 75 112 82 M140 38 Q142 49 153 49',
  },
  { d: 'M88 24 Q70 32 69 54 Q71 73 82 75 Q94 65 98 42 Q98 28 88 24 Z' },
  {
    d: 'M112 82 L121 97 L114 103 L123 117 L116 125 L118 164 Q131 166 131 178 H98 L92 134',
  },
  {
    d: 'M34 178 H78 Q82 166 66 164 Q82 146 75 126 Q66 108 46 116 M92 134 L86 143 L89 153 L81 157 L79 168',
  },
  { d: 'M122 126 L127 160 Q142 163 142 174 H131', role: 'soft' },
  {
    d: 'M24 152 Q12 146 14 126 Q2 140 4 158 Q8 180 34 178 Q26 170 24 152 Z',
    role: 'accent',
  },
  {
    d: 'M120 32 L113 37 M106 171 V178 M114 171 V178 M62 172 V178 M70 172 V178',
    role: 'soft',
  },
  {
    d: 'M31 101.7 L36.5 92.1 M40 86.1 L55.5 59.2 M59 53.2 L63.5 45.4 M26.5 125 L37 106.9 M40.5 100.8 L56 74 M59.5 67.9 L66 56.6 M26 141.5 L37.5 121.6 M41 115.5 L56.5 88.7 M60 82.6 L68.5 67.9 M79 49.7 L90.5 29.8 M27.5 154.5 L38 136.3 M41.5 130.2 L48 119 M53 110.3 L57 103.4 M60.5 97.3 L73.5 74.8 M79.5 64.4 L94.5 38.4 M99.5 29.8 L105 20.3 M29.5 166.6 L38.5 151 M42 145 L57.5 118.1 M62 110.3 L76.5 85.2 M101.5 41.9 L112 23.7 M34 174.4 L39 165.8 M42.5 159.7 L58 132.8 M61.5 126.8 L65.5 119.9 M69 113.8 L77 99.9 M80.5 93.9 L96 67 M99.5 61 L115 34.1 M43 174.4 L58.5 147.6 M62 141.5 L71 125.9 M81 108.6 L96.5 81.8 M100 75.7 L115.5 48.8 M52 174.4 L59 162.3 M62.5 156.2 L73.5 137.2 M81.5 123.3 L97 96.5 M100.5 90.4 L116 63.6 M82 138 L97.5 111.2 M101 105.1 L111 87.8 M94.5 132 L98 125.9 M101.5 119.9 L110.5 104.3 M102 134.6 L115 112.1 M102.5 149.3 L113 131.1 M103 164 L113.5 145.8 M106 174.4 L114.5 159.7',
    role: 'ambient',
  },
  shadow(78, 188, 66),
]

/** The full moon, in tint, between the clouds, over his case. */
const FULL_MOON: Stroke[] = [
  { d: 'M46 84 A41.6 41.6 0 1 1 114 84', role: 'accent' },
  {
    d: `${circle(68, 44, 7)} ${circle(94, 36, 4)} ${circle(92, 62, 9)} ${circle(64, 68, 3)}`,
    role: 'soft',
  },
  { d: 'M10 100 Q12 88 26 90 Q32 78 46 84 Q58 78 64 90 Q74 88 75 100 Z' },
  { d: 'M82 98 Q84 86 95 88 Q103 78 114 84 Q128 78 134 89 Q147 88 149 98 Z' },
  { d: 'M22 96 H40 M98 94 H116', role: 'soft' },
  ...moved(softened(LUPIN_CASE), 'translate(33 78) scale(0.6)'),
  { d: 'M20 168 H140', role: 'ambient' },
  shadow(80, 178, 48),
]

/** A great stag, its antlers in tint. */
const STAG: Stroke[] = [
  {
    d: 'M72 82 Q66 66 46 62 Q24 54 24 22 M26 44 L8 32 M36 58 L12 60 M54 65 Q46 46 52 26 M88 82 Q94 66 114 62 Q136 54 136 22 M134 44 L152 32 M124 58 L148 60 M106 65 Q114 46 108 26',
    role: 'accent',
  },
  {
    d: 'M66 88 Q80 78 94 88 Q98 102 92 116 L88 138 Q80 146 72 138 L68 116 Q62 102 66 88 Z',
  },
  {
    d: 'M64 92 Q46 82 34 90 Q44 108 64 104 M96 92 Q114 82 126 90 Q116 108 96 104',
  },
  { d: 'M58 98 L44 93 M102 98 L116 93', role: 'soft' },
  { d: 'M73 134 Q80 129 87 134 Q85 141 80 142 Q75 141 73 134' },
  { d: 'M75 92 L77 122 M85 92 L83 122', role: 'soft' },
  {
    d: 'M66 112 Q54 134 50 154 Q34 164 26 190 M94 112 Q106 134 110 154 Q126 164 134 190',
  },
  {
    d: 'M58 138 L64 152 L68 146 L72 164 L80 154 L88 164 L92 146 L96 152 L102 138',
  },
  { d: 'M64 166 L68 180 M80 170 V186 M96 166 L92 180', role: 'soft' },
  {
    d: 'M40 184 l8 -16 M50 186 l8 -16 M108 184 l6 -14 M58 130 l5 -10 M98 130 l-2 -10',
    role: 'ambient',
  },
]

/** Their later stages, and those of earlier records in this group. */
export const AZKABAN_WORLD_STAGES: Redrawings = {
  // Harry learns that he is an Animagus.
  'sirius-black': [{ ...NOT_SHOWN, chapter: 52, film: 3, value: BLACK_DOG }],
  // Hermione says that he is a werewolf.
  'remus-lupin': [{ ...NOT_SHOWN, chapter: 52, film: 3, value: FULL_MOON }],
  // Harry learns what his father could turn into. The book alone: the third
  // film does not tell it.
  'james-potter': [{ ...NOT_SHOWN, chapter: 56, value: STAG }],
}
