import type { Drawings, Redrawings } from '~/data/art/stroke'
import { SEA } from '~/lib/svg/primitives'

/** The drawings of the crews the East Blue's characters add (#2009). */
export const eastBlueFactionArt = {
  // The flag: a skull in profile with big square teeth, a heart on the side of
  // its head and a curl behind its jaw, over two crossed bones. Her ship flies
  // it in episode 1.
  'alvida-pirates': [
    {
      d: 'M98 92 C86 82 81 74 84 66 C87 59 95 60 98 67 C101 60 109 59 112 66 C115 74 110 82 98 92 Z',
      role: 'accent',
    },
    {
      d: 'M38 104 L46 88 C38 60 52 32 82 30 C112 28 130 50 128 78 C127 92 122 102 112 108 L108 128 C106 142 96 150 82 150 L48 150 L46 142',
    },
    {
      d: 'M60 60 C68 60 71 70 70 83 C69 95 65 100 60 100 C54 99 52 90 52 79 C52 69 55 60 60 60 Z',
    },
    {
      d: 'M54 88 L69 73 M56 95 L70 81 M53 79 L66 66 M61 99 L69 91',
      role: 'ambient',
    },
    { d: 'M38 104 H84 V122 H36 Z M46 142 L41 124 H84 V142 Z' },
    {
      d: 'M53 104 L52 122 M68 104 V122 M56 124 L58 142 M70 124 V142',
      role: 'soft',
    },
    { d: 'M84 122 C92 120 98 114 100 104', role: 'soft' },
    {
      d: 'M112 108 C128 104 142 114 140 129 C138 142 121 144 119 132 C118 124 128 121 130 128',
    },
    {
      d: 'M47.5 53.9 L21.4 30.3 A7 7 0 1 0 14.7 31 A7 7 0 1 0 14.6 37.7 L44.4 64.6 M125 56.1 L145.4 37.7 A7 7 0 1 0 145.3 31 A7 7 0 1 0 138.6 30.3 L120.3 46.9 M44.1 133.1 L16.3 164.7 A7 7 0 1 0 17 171.4 A7 7 0 1 0 23.7 171.3 L46.8 145.2 M108 140.5 L134.2 171.2 A7 7 0 1 0 140.9 171.4 A7 7 0 1 0 141.8 164.8 L122.1 141.7',
    },
    { d: 'M56 42 C64 36 74 35 82 36', role: 'soft' },
    {
      d: 'M116 60 L123 53 M117 70 L126 61 M116 81 L127 70 M112 95 L126 81',
      role: 'ambient',
    },
  ],
  // Their emblem: a round skull with a long chin and a tall open mouth, over
  // two crossed bones. Ninjin wears it on his hat from chapter 23, and the
  // three of them hold it as a flag in episode 9. The wiki’s file is "Usopp
  // Pirates’ Jolly Roger".
  'usopp-pirates': [
    { d: 'M71 130 a9 25 0 1 0 18 0 a9 25 0 1 0 -18 0', role: 'accent' },
    {
      d: 'M80 24 C110 24 126 42 124 68 C123 84 114 94 104 99 C103 126 97 162 80 170 C63 162 57 126 56 99 C46 94 37 84 36 68 C34 42 50 24 80 24 Z',
    },
    {
      d: 'M51 70 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M87 70 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0',
    },
    {
      d: 'M53 76 L68 61 M58 81 L73 66 M89 76 L104 61 M94 81 L109 66',
      role: 'ambient',
    },
    { d: 'M75 91 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0' },
    {
      d: 'M73 126 L83 112 M73 136 L88 115 M75 145 L88 127 M79 151 L87 140',
      role: 'ambient',
    },
    {
      d: 'M37.7 50.6 L21.5 34.5 A7 7 0 1 0 14.8 34.8 A7 7 0 1 0 14.5 41.5 L35.9 62.9 M124.1 62.9 L145.5 41.5 A7 7 0 1 0 145.2 34.8 A7 7 0 1 0 138.5 34.5 L122.3 50.6 M57.2 115.7 L16.5 156.5 A7 7 0 1 0 16.8 163.2 A7 7 0 1 0 23.5 163.5 L59 128.1 M101 128.1 L136.5 163.5 A7 7 0 1 0 143.2 163.2 A7 7 0 1 0 143.5 156.5 L102.8 115.7',
    },
    {
      d: 'M50 46 C56 38 66 34 76 33 M64 108 C64 122 66 138 70 150',
      role: 'soft',
    },
    { d: 'M112 86 L120 78 M108 80 L121 67', role: 'ambient' },
  ],
  // Their ship at anchor under the cliff, with a black cat for a figurehead and
  // its claws on the side. In chapter 26 Kuro goes back to his men aboard it,
  // and in episode 10 it is waiting off the island. The wiki names the ship
  // from a databook alone, so this comment does not.
  'black-cat-pirates': [
    {
      d: 'M42 54 C44 64 46 68 52 72 C60 69 70 69 78 72 C84 68 87 62 88 54 C95 64 98 76 96 88 C93 104 80 112 65 112 C50 112 37 104 34 88 C32 76 35 64 42 54 Z',
      role: 'accent',
    },
    {
      d: 'M42 62 C41 70 42 74 45 78 M88 62 C89 70 88 74 85 78 M60 92 H70 L65 98 Z M65 98 V103',
      role: 'soft',
    },
    { d: 'M50 93 L14 87 M50 98 L16 101 M80 93 L104 89 M80 98 L103 101' },
    {
      d: 'M44 107 C48 128 56 142 66 150 M86 107 C94 114 106 117 118 115 L156 100 C156 120 154 138 148 150 M66 150 H148',
    },
    { d: 'M92 112 L94 150 M54 132 C88 138 124 134 153 122', role: 'soft' },
    { d: 'M107 27 V14 M113 27 V14 M107 85 V113 M113 85 V115' },
    {
      d: 'M86 28 C106 32 134 32 154 28 C150 46 150 62 154 80 C136 86 116 87 98 84 M86 28 C88 34 89 40 89 48',
    },
    { d: 'M113 16 V6 C121 2 129 10 139 6 V16 C129 20 121 12 113 16' },
    {
      d: 'M100 44 C116 47 134 47 147 45 M103 60 C118 63 134 63 146 61',
      role: 'ambient',
    },
    {
      d: 'M122 131 C127 125 134 125 138 129 M120 138 C126 132 134 132 139 136 M122 145 C127 139 134 139 138 143',
      role: 'soft',
    },
    ...SEA,
  ],
  // The flag: a skull with a tall forehead and sideburns like fans, over two
  // crossed bones, between two hourglasses that tell a ship its time is up. The
  // galleon flies it as it comes to the Baratie, in chapter 46 and episode 22.
  'krieg-pirates': [
    {
      d: 'M5 74 H23 M7 74 C7 90 12.5 92 12.5 97 C12.5 102 7 104 7 120 M21 74 C21 90 15.5 92 15.5 97 C15.5 102 21 104 21 120 M5 120 H23 M137 74 H155 M139 74 C139 90 144.5 92 144.5 97 C144.5 102 139 104 139 120 M153 74 C153 90 147.5 92 147.5 97 C147.5 102 153 104 153 120 M137 120 H155',
      role: 'accent',
    },
    {
      d: 'M52 84 C44 66 42 48 50 36 C58 20 102 20 110 36 C118 48 116 66 108 84',
    },
    {
      d: 'M52 84 L36 82 L42 90 L30 94 L40 101 L32 110 L46 109 L54 112 M108 84 L124 82 L118 90 L130 94 L120 101 L128 110 L114 109 L106 112',
    },
    {
      d: 'M54 78 L75 84 C73 95 58 94 54 78 Z M106 78 L85 84 C87 95 102 94 106 78 Z',
    },
    {
      d: 'M59 88 L65 82 M64 91 L71 84 M90 91 L97 82 M96 91 L103 83',
      role: 'ambient',
    },
    { d: 'M80 92 L75 101 H85 Z' },
    { d: 'M54 110 C54 130 58 146 68 150 H92 C102 146 106 130 106 110' },
    {
      d: 'M55 118 C70 112 90 112 105 118 V132 C90 138 70 138 57 132 Z M64 115 V135 M72 114 V136 M80 113 V137 M88 114 V136 M96 115 V135',
      role: 'soft',
    },
    {
      d: 'M45.1 43.7 L29.7 26.7 A7 7 0 1 0 23 26.7 A7 7 0 1 0 22.3 33.3 L42.1 55.4 M117.9 55.4 L137.7 33.3 A7 7 0 1 0 137 26.7 A7 7 0 1 0 130.3 26.7 L114.9 43.7 M54.7 124.1 L24.1 162.9 A7 7 0 1 0 25.2 169.5 A7 7 0 1 0 31.9 169.1 L57.6 136.6 M102.4 136.6 L128.1 169.1 A7 7 0 1 0 134.8 169.5 A7 7 0 1 0 135.9 162.9 L105.3 124.1',
    },
    {
      d: 'M58 40 C64 32 74 30 82 30 M66 60 C74 57 86 57 94 60 M68 68 C76 65 84 65 92 68',
      role: 'soft',
    },
  ],
  // The flag at Arlong Park: a saw-nosed shark, jaw open and body curled round,
  // over two crossed bones.
  'arlong-pirates': [
    {
      d: 'M52 62 L6 40 L3 48 L48 74 M43 57.7 L41 48 L35 54 L32 44 L26 49.7 L23 40 L17 45.4 M39 68.8 L32 74 L30 63.6 L23 68 L21 58.4 L14 62',
      role: 'accent',
    },
    {
      d: 'M52 62 C56 44 72 34 90 34 L100 14 C107 24 110 32 110 40 C122 46 130 54 135 64 L154 62 C152 74 147 82 140 86 C142 98 140 108 136 118 L150 132 C138 136 130 136 124 135 C112 148 96 155 80 156 L70 172 C64 166 61 160 60 153 C46 150 34 142 24 128 C36 134 48 134 58 130 C50 126 46 120 44 112 C54 120 66 122 76 118 C94 112 104 96 96 84 C90 76 82 80 76 86 C70 92 60 94 50 92',
    },
    { d: 'M48 74 C56 79 64 80 72 78 C68 86 60 91 50 92' },
    { d: 'M54 78 L57 85 L61 80 L65 85 L68 79', role: 'soft' },
    { d: 'M70 54 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0' },
    { d: 'M94 50 C90 58 90 64 92 71 M101 52 C97 60 97 66 99 73', role: 'soft' },
    {
      d: 'M118 60 L124 54 M120 74 L132 62 M122 88 L136 74 M120 104 L138 86 M112 124 L136 100 M96 142 L122 116 M80 148 L92 136',
      role: 'ambient',
    },
    {
      d: 'M127 52.5 L144.2 26.8 A7 7 0 1 0 142.5 20.3 A7 7 0 1 0 135.8 21.2 L119.5 45.8 M40.7 144.7 L18.2 170.7 A7 7 0 1 0 19.1 177.4 A7 7 0 1 0 25.8 177.3 L49.6 149.7 M118 140.7 L135.6 174.3 A7 7 0 1 0 142.1 176 A7 7 0 1 0 144.4 169.7 L126.4 135.3',
    },
  ],
  // A pirate ship under a plain skull and crossbones, all that is shown of the
  // crew by its gate: the ship of chapter 19 and episode 8, which nobody names
  // there. No figurehead and no captain’s flag, which come in
  // `eastBlueFactionRedrawn`.
  'roger-pirates': [
    {
      d: 'M96 58 a13 12 0 1 1 26 0 C122 64 119 67 116 69 V75 H102 V69 C99 67 96 64 96 58 Z M103 60 h5 M110 60 h5 M90 82 L128 62 M90 62 L128 82',
      role: 'accent',
    },
    { d: 'M76 40 H142 C136 58 136 76 142 96 H76 C70 76 70 58 76 40 Z' },
    {
      d: 'M20 122 C40 132 110 134 150 118 C148 134 142 146 132 152 H40 C30 146 22 136 20 122 Z',
    },
    {
      d: 'M26 134 C60 142 112 142 146 130 M38 128 V112 H62 V130 M22 122 L4 108',
    },
    {
      d: 'M106 40 V14 M112 40 V14 M106 96 V130 M112 96 V130 M48 112 V30 M53 112 V30',
    },
    { d: 'M30 44 H70 C66 58 66 74 70 90 H30 C26 74 26 58 30 44 Z' },
    { d: 'M109 14 V4 C118 0 124 8 134 4 V13 C124 17 118 9 109 13' },
    ...SEA,
  ],
  // The company’s emblem: a clown’s skull with its lashes down, a stripe
  // through each eye and two small bones on its forehead, over crossed bones
  // and a disc, above a striped band of circus tent. The band has letters on
  // it, left out here. Chapter 803 and episode 752, at the feast.
  'buggys-delivery': [
    { d: 'M71 88 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0', role: 'accent' },
    {
      d: 'M80 30 C108 30 122 48 120 72 C119 86 114 94 106 99 L104 116 C98 126 62 126 56 116 L54 99 C46 94 41 86 40 72 C38 48 52 30 80 30 Z',
    },
    {
      d: 'M130 122 C142 104 146 78 132 54 C120 34 100 22 80 22 C60 22 40 34 28 54 C14 78 18 104 30 122',
    },
    {
      d: 'M54 70 C58 77 68 77 72 70 M88 70 C92 77 102 77 106 70 M54 73 L50 78 M59 76 L57 82 M67 76 L69 82 M106 73 L110 78 M101 76 L103 82 M93 76 L91 82',
    },
    {
      d: 'M59 66 C58 58 61 52 63 48 C65 52 68 58 67 66 M60 84 L63 98 L66 84 M93 66 C92 58 95 52 97 48 C99 52 102 58 101 66 M94 84 L97 98 L100 84',
    },
    {
      d: 'M81 42.7 L72 35.7 A2.4 2.4 0 1 0 69.9 36.1 A2.4 2.4 0 1 0 70 38.3 L79 45.3 M81 45.3 L90 38.3 A2.4 2.4 0 1 0 90.1 36.1 A2.4 2.4 0 1 0 88 35.7 L79 42.7 M79 42.7 L70 49.7 A2.4 2.4 0 1 0 69.9 51.9 A2.4 2.4 0 1 0 72 52.3 L81 45.3 M79 45.3 L88 52.3 A2.4 2.4 0 1 0 90.1 51.9 A2.4 2.4 0 1 0 90 49.7 L81 42.7',
      role: 'soft',
    },
    {
      d: 'M58 104 C70 112 90 112 102 104 M66 108 V121 M73 110 V123 M80 110 V124 M87 110 V123 M94 108 V121',
      role: 'soft',
    },
    {
      d: 'M38.9 40.1 L20.8 27.9 A7 7 0 1 0 14.3 29.5 A7 7 0 1 0 15.2 36.1 L32.3 47.7 M127.7 47.7 L144.8 36.1 A7 7 0 1 0 145.7 29.5 A7 7 0 1 0 139.2 27.9 L121.1 40.1',
    },
    {
      d: 'M14 132 C36 122 58 134 80 134 C102 134 124 122 146 132 L152 168 C128 158 104 172 80 172 C56 172 32 158 8 168 Z',
    },
    {
      d: 'M30 128 L26 164 M47 128 L44 165 M64 132 L62 170 M96 132 L98 170 M113 128 L116 165 M130 128 L134 164',
      role: 'soft',
    },
    {
      d: 'M34 138 L31 156 M52 138 L50 156 M102 138 L104 158 M120 137 L123 156',
      role: 'ambient',
    },
  ],
  // The private line: a small Den Den Mushi with its receiver off the hook.
  // Koby talks to X Drake on one in chapter 956 and episode 957. The unit has
  // no emblem on the wiki.
  'sword': [
    {
      d: 'M52 50 C44 52 38 46 40 38 L44 24 C46 16 58 16 62 24 L63 28 L100 22 L99 18 C100 9 111 6 116 13 L124 25 C128 32 124 40 116 40 L110 38 C107 37 106 34 106 32 L64 39 C65 42 64 44 62 46 Z',
      role: 'accent',
    },
    {
      d: 'M120 39 C132 46 140 54 134 60 C128 65 122 58 130 57 C142 56 146 66 140 71 C133 76 127 69 135 68 C147 67 150 78 143 82 C136 86 130 79 138 78 C146 78 148 88 142 92 C138 95 132 96 127 97',
      role: 'soft',
    },
    {
      d: 'M52 146 C40 130 38 104 50 86 C66 64 104 64 120 86 C132 104 128 130 114 146',
    },
    {
      d: 'M62 144 C50 128 50 106 62 94 C76 82 98 86 104 102 C108 118 98 132 84 131 C72 130 68 118 75 111 C81 106 89 110 87 117',
    },
    {
      d: 'M58 78 C52 70 56 60 65 61 L69 72 M102 72 L106 61 C115 60 119 70 113 79',
    },
    {
      d: 'M52 146 C70 150 96 150 114 146 C130 148 142 156 150 168 H18 C8 168 6 158 13 152 C24 142 20 128 25 118 C29 110 40 110 43 118',
    },
    { d: 'M28 113 L19 93 M37 112 L38 91' },
    {
      d: 'M11 87 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M33 85 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0',
    },
    {
      d: 'M12 88 L22 86 M34 86 L44 84 M15 149 C20 152 25 152 30 149',
      role: 'soft',
    },
    {
      d: 'M108 108 L122 94 M110 118 L125 103 M106 134 L125 115 M40 158 H128',
      role: 'ambient',
    },
    { d: 'M16 180 q66 6 132 0', role: 'ambient', dashed: true },
  ],
} satisfies Drawings

/** Where one of them is drawn again: the scene that shows its flag. */
export const eastBlueFactionRedrawn: Redrawings = {
  // The flag: a skull the shape of a cat’s head, ears up and eyes slit, over
  // two crossed bones. Seen in episode 12, as they come to attack the village.
  'black-cat-pirates': [
    {
      episode: 12,
      chapter: 28,
      value: [
        {
          d: 'M52 62 C64 62 72 70 74 82 C62 84 52 76 52 62 Z M108 62 C96 62 88 70 86 82 C98 84 108 76 108 62 Z',
          role: 'accent',
        },
        {
          d: 'M44 24 C50 34 56 40 62 42 C74 38 86 38 98 42 C104 40 110 34 116 24 C122 40 126 56 125 74 C124 92 114 106 100 112 H60 C46 106 36 92 35 74 C34 56 38 40 44 24 Z',
        },
        { d: 'M62 65 C61 70 63 76 66 80 M98 65 C99 70 97 76 94 80' },
        { d: 'M75 91 H85 L80 98 Z' },
        { d: 'M58 118 C72 114 88 114 102 118 V138 C88 144 72 144 58 138 Z' },
        {
          d: 'M58 128 C72 126 88 126 102 128 M67 116 V141 M76 115 V142 M84 115 V142 M93 116 V141',
          role: 'soft',
        },
        {
          d: 'M47 36 C48 42 50 47 53 50 M113 36 C112 42 110 47 107 50 M64 50 C74 47 80 47 86 47',
          role: 'soft',
        },
        {
          d: 'M112 96 L122 86 M106 104 L123 87 M114 84 L124 74',
          role: 'ambient',
        },
        {
          d: 'M36.8 48.7 L21.1 36.1 A7 7 0 1 0 14.5 37.2 A7 7 0 1 0 14.9 43.9 L35.2 60.3 M124.8 60.3 L145.1 43.9 A7 7 0 1 0 145.5 37.2 A7 7 0 1 0 138.9 36.1 L123.2 48.7 M56 121.6 L18.4 160.5 A7 7 0 1 0 18.9 167.2 A7 7 0 1 0 25.6 167.5 L56 136 M104 136 L134.4 167.5 A7 7 0 1 0 141.1 167.2 A7 7 0 1 0 141.6 160.5 L104 121.6',
        },
      ],
    },
  ],
  // The flag: a skull behind a long moustache with three curls a side, over two
  // crossed bones. It is on the front sail when the ship is seen whole, in the
  // story of Oden’s years at sea.
  'roger-pirates': [
    {
      episode: 966,
      chapter: 966,
      value: [
        {
          d: 'M80 94 C70 86 58 88 48 94 C36 102 20 98 20 84 C20 74 32 70 36 78 C39 84 32 88 29 84 M54 92 C46 78 34 66 38 56 C42 48 52 52 50 60 M46 97 C38 108 32 118 40 124 C48 128 54 120 48 116 M80 94 C90 86 102 88 112 94 C124 102 140 98 140 84 C140 74 128 70 124 78 C121 84 128 88 131 84 M106 92 C114 78 126 66 122 56 C118 48 108 52 110 60 M114 97 C122 108 128 118 120 124 C112 128 106 120 112 116 M46 97 C58 104 72 106 80 100 C88 106 102 104 114 97',
          role: 'accent',
        },
        {
          d: 'M54 86 C52 78 50 70 50 60 C49 38 62 22 80 22 C98 22 111 38 110 60 C110 70 108 78 106 86 M63 106 L66 136 C72 144 88 144 94 136 L97 106',
        },
        {
          d: 'M58 62 C66 62 73 68 74 77 C64 80 57 74 58 62 Z M102 62 C94 62 87 68 86 77 C96 80 103 74 102 62 Z',
        },
        { d: 'M80 82 L76 89 H84 Z' },
        {
          d: 'M64 114 C74 118 86 118 96 114 M66 128 C74 132 86 132 94 128 M72 116 V139 M80 117 V141 M88 116 V139',
          role: 'soft',
        },
        {
          d: 'M59 46 C63 37 70 33 77 32 M61 71 L67 65 M65 76 L72 69 M89 72 L95 66 M92 77 L100 69',
          role: 'ambient',
        },
        {
          d: 'M50.9 48 L27.8 20.8 A7 7 0 1 0 21.1 20.6 A7 7 0 1 0 20.2 27.2 L41.5 52.3 M118.5 52.3 L139.8 27.2 A7 7 0 1 0 138.9 20.6 A7 7 0 1 0 132.2 20.8 L109.1 48 M64.3 119.5 L22.3 164.6 A7 7 0 1 0 22.9 171.3 A7 7 0 1 0 29.7 171.4 L65.7 132.7 M94.3 132.7 L130.3 171.4 A7 7 0 1 0 137.1 171.3 A7 7 0 1 0 137.7 164.6 L95.7 119.5',
        },
      ],
    },
  ],
}
