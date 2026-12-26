import type { Drawings } from '~/data/art/stroke'
import { dots, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * The groups of the Elbaph saga, one large object each. Drawn from the wiki's
 * text: `docs/content-provenance/one-piece-factions-elbaf.md` says which marks
 * are its own and which are the drawing's.
 */
export const elbafFactionArt = {
  // A strapped casket, shut, on a low stand, for the devil fruit handed down in
  // the family. Episode 1160, chapter 1130. Neither medium shows where the
  // fruit is kept: the casket, the straps, the padlock and the stand are ours.
  'elbaph-royal-family': [
    { d: 'M22 82 L42 56 H140 L120 82 Z' },
    { d: 'M22 82 H120 V136 H22 Z M120 82 L140 56 V110 L120 136' },
    { d: 'M22 96 H60 M82 96 H120 L140 70', role: 'soft' },
    {
      d: 'M34 136 V82 L54 56 M46 136 V82 L66 56 M96 136 V82 L116 56 M108 136 V82 L128 56',
    },
    {
      d: dots([
        [40, 90],
        [40, 128],
        [102, 90],
        [102, 128],
      ]),
      role: 'soft',
    },
    {
      d: 'M58 96 H84 V120 H58 Z M63 96 V89 C63 78 79 78 79 89 V96 M71 105 V112',
      role: 'accent',
    },
    {
      d: 'M124 90 l8 -10 M124 102 l12 -15 M124 114 l12 -15 M124 126 l12 -15',
      role: 'ambient',
    },
    {
      d: 'M10 136 H132 L152 110 M10 136 V148 H132 L152 122 V110 M132 136 V148',
    },
    {
      d: 'M18 148 V180 H28 V148 M114 148 V180 H124 V148 M138 141 V166 H146 V130',
    },
    { d: 'M10 136 L20 123 M152 110 H140', role: 'soft' },
    shadow(82, 188, 60),
  ],

  // The figurehead over the school's gate: a cartoon walrus in a graduation
  // cap, its face left out. Episode 1164, chapter 1134. The beam under it is
  // ours.
  'walrus-school': [
    { d: 'M80 14 L148 40 L80 66 L12 40 Z', role: 'accent' },
    { d: 'M42 52 V74 C56 88 104 88 118 74 V52' },
    { d: 'M80 40 C104 42 124 47 130 54 V80 M126 80 H134 L137 97 H123 Z' },
    {
      d: 'M43 77 C32 98 32 118 40 134 M117 77 C128 98 128 118 120 134 M40 134 C36 150 34 164 34 176 M120 134 C124 150 126 164 126 176',
    },
    { d: ellipse(80, 100, 10, 7) },
    {
      d: 'M80 112 C72 99 46 101 42 118 C40 136 64 143 80 130 C96 143 120 136 118 118 C114 101 88 99 80 112 Z',
    },
    {
      d: 'M54 135 C52 150 55 162 62 172 C69 162 72 149 71 135 M106 135 C108 150 105 162 98 172 C91 162 88 149 89 135',
    },
    {
      d: 'M59 142 C59 150 60 156 62 161 M101 142 C101 150 100 156 98 161',
      role: 'soft',
    },
    {
      d: dots([
        [54, 116],
        [64, 119],
        [56, 126],
        [106, 116],
        [96, 119],
        [104, 126],
      ]),
      role: 'soft',
    },
    {
      d: 'M38 114 L16 108 M38 121 L13 122 M40 128 L18 136 M122 114 L144 108 M122 121 L147 122 M120 128 L142 136',
      role: 'soft',
    },
    { d: 'M4 176 H156 V192 H4 Z' },
    { d: 'M14 184 H46 M58 184 H92 M106 184 H146', role: 'ambient' },
  ],

  // A signet ring, its face blank. Episode 1167, chapter 1138. The object is
  // ours: no page gives the family a crest.
  'figarland-family': [
    { d: 'M56 22 H104 L122 40 V64 L104 82 H56 L38 64 V40 Z', role: 'accent' },
    { d: 'M60 30 H100 L114 44 V60 L100 74 H60 L46 60 V44 Z', role: 'soft' },
    { d: 'M38 64 V71 L56 89 H104 L122 71 V64' },
    { d: 'M46 79 A54 54 0 1 0 114 79' },
    { d: 'M55 88 A41 41 0 1 0 105 88' },
    { d: 'M62 89 A35 35 0 1 0 98 89', role: 'soft' },
    { d: 'M44 86 L54 92 M116 86 L106 92', role: 'soft' },
    {
      d: 'M121 104 l10 -4 M123 116 l11 -4 M122 128 l12 -4 M118 140 l13 -4 M110 151 l14 -3 M98 160 l15 -3',
      role: 'ambient',
    },
    shadow(80, 189, 40),
  ],

  // An open register with whole lines blacked out, for the family the World
  // Government hides. Chapter 1159. The object is ours.
  'davy-family': [
    { d: 'M80 58 C62 44 34 42 12 50 V146 C34 138 62 140 80 154' },
    { d: 'M80 58 C98 44 126 42 148 50 V146 C126 138 98 140 80 154 V58' },
    {
      d: 'M12 58 L4 61 V160 C32 151 60 152 76 163 H84 C100 152 128 151 156 160 V61 L148 58',
    },
    {
      d: 'M22 78 C38 75 54 77 70 84 V94 C54 87 38 85 22 88 Z M22 112 C38 109 54 111 70 118 V128 C54 121 38 119 22 122 Z M90 100 C106 93 122 91 138 94 V104 C122 101 106 103 90 110 Z',
      role: 'accent',
    },
    {
      d: 'M25 86 l7 -8 M33 85 l8 -8 M42 85 l7 -7 M50 87 l7 -8 M59 89 l7 -7 M25 120 l7 -8 M33 119 l8 -8 M42 119 l7 -7 M50 121 l7 -8 M59 123 l7 -7 M93 107 l7 -10 M102 104 l7 -10 M111 102 l7 -9 M120 101 l7 -8 M129 102 l6 -8',
      role: 'soft',
    },
    {
      d: 'M22 66 C38 62 54 64 70 71 M22 100 C38 97 54 99 70 106 M22 134 C38 131 54 133 70 140 M90 71 C106 64 122 62 138 66 M90 84 C106 77 122 75 138 78 M90 121 C106 114 122 112 138 115 M90 134 C106 127 122 125 138 128',
      role: 'ambient',
    },
    { d: 'M76 163 V172 L80 168 L84 172 V163' },
    shadow(80, 184, 62),
  ],
} satisfies Drawings
