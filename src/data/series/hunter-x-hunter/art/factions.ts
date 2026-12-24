import { shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The factions' drawings (#2021): an object or a mark the story shows for each
 * group. Every one is drawn from the wiki's text, reference not viewed; no
 * lettering and no face.
 */
export const FACTION_DRAWINGS = {
  // The Troupe's twelve-legged spider, large and alone, the mark its members
  // carry as a tattoo: first seen, without a number, on the impostor Majtani in
  // episode 9 / chapter 18, and Kurapika says what it stands for.
  'phantom-troupe': [
    { d: 'M62 122 a18 24 0 1 0 36 0 a18 24 0 1 0 -36 0', role: 'accent' },
    { d: 'M68 86 a12 13 0 1 0 24 0 a12 13 0 1 0 -24 0' },
    {
      d: 'M70 82 L67 48.2 L65.1 21 M68 86.4 L50.3 58.9 L34.1 37.1 M68 90.8 L40.1 76.4 L16.1 64.3',
    },
    {
      d: 'M68 95.2 L38.5 96.9 L15.6 130.5 M68 99.6 L46 115.9 L33.2 158 M70 104 L60.9 129.2 L64.2 174.6',
    },
    {
      d: 'M90 82 L93 48.2 L94.9 21 M92 86.4 L109.7 58.9 L125.9 37.1 M92 90.8 L119.9 76.4 L143.9 64.3',
    },
    {
      d: 'M92 95.2 L121.5 96.9 L144.4 130.5 M92 99.6 L114 115.9 L126.8 158 M90 104 L99.1 129.2 L95.8 174.6',
    },
    { d: 'M75 73 C73 68 74 64 77 62 M85 74 C87 68 86 64 83 62' },
    { d: 'M76 82 h0.01 M84 82 h0.01 M78 78 h0.01 M82 78 h0.01' },
    {
      d: 'M80 104 L74 112 L80 120 L86 112 Z M72 126 Q80 132 88 126 M74 135 Q80 139 86 135',
      role: 'soft',
    },
    { d: 'M90 112 L95 107 M92 121 L97 116 M91 131 L96 126', role: 'ambient' },
  ],
  // The Association's airship hanging over the exam, its crossed emblem on the
  // envelope in tint: it lands at the Second Phase with the chairman, episode 6
  // / chapter 12.
  'hunter-association': [
    {
      d: 'M24.3 81.7 C38.5 53.4 71.1 40.8 97.6 43.1 C124.2 45.4 144 56.8 149.9 70.1 C144.5 89 124.4 104 96.9 109.8 C71.3 114.4 43.8 105.2 24.3 81.7',
    },
    {
      d: 'M47.3 58.2 C43 71 45.8 90.8 53.2 100.8 M122.7 48.7 C130.1 58.7 133.2 80.5 127.2 95.5',
      role: 'soft',
    },
    { d: 'M63.9 62 L105.5 56.1 L71.2 99.3 L112.8 93.5 Z', role: 'accent' },
    {
      d: 'M55.2 71.3 L64.6 81.1 L58.2 93.1 M118.5 62.4 L112.1 74.4 L121.6 84.2',
    },
    {
      d: 'M30.7 69.7 L11.6 49.1 L29.7 48.6 L45.1 57.5 M33.9 92.4 L21.1 116.5 L38.8 113 L51.1 100.1',
    },
    {
      d: 'M24.3 81.7 L8.2 81.9 M18.3 53.2 L34 64.2 M26.4 110.7 L38.4 95.8',
      role: 'soft',
    },
    {
      d: 'M79.1 112.3 L85.6 129.6 L121.2 124.6 L124 101 M85.6 129.6 L92.5 135.7 L116.2 132.4 L121.2 124.6',
    },
    {
      d: 'M89.6 114.9 L91.7 122.7 L99.6 121.6 L98.5 113.7 Z M104.3 111.8 L105.5 120.7 L114.4 119.5 L114 109.5 Z',
    },
    {
      d: 'M98.2 104.6 L105 95.6 M110 101.9 L118.5 90.7 M121.3 96.3 L128 86.3',
      role: 'ambient',
    },
    {
      d: 'M-4 172 L28 154 L46 164 L82 148 L112 166 L134 156 L164 172',
      role: 'ambient',
    },
  ],
  // The two dragons that flank the Testing Gate, facing each other over its
  // closed doors, in tint: the bus tour of the family's mountain stops there,
  // episode 22 / chapter 39. No numerals on the doors.
  'zoldyck-family': [
    {
      d: 'M30 52 C6 58 4 82 22 92 C38 100 38 112 20 121 C6 130 8 152 34 158 L52 156 M130 52 C154 58 156 82 138 92 C122 100 122 112 140 121 C154 130 152 152 126 158 L108 156',
    },
    {
      d: 'M39 60 C21 65 20 78 32 85 C54 97 50 119 32 129 C23 135 26 146 38 148 L52 156 M121 60 C139 65 140 78 128 85 C106 97 110 119 128 129 C137 135 134 146 122 148 L108 156',
    },
    {
      d: 'M30 52 C27 42 33 34 44 35 L58 41 L56 46 L46 48 L54 52 L51 57 L39 60 M130 52 C133 42 127 34 116 35 L102 41 L104 46 L114 48 L106 52 L109 57 L121 60',
      role: 'accent',
    },
    {
      d: 'M34 37 C28 33 24 28 23 21 M41 35 C37 30 35 26 36 19 M31 42 L19 38 M29 46 L16 46 M29 51 L15 55 M45 57 L47 66 M50 57 L54 64 M126 37 C132 33 136 28 137 21 M119 35 C123 30 125 26 124 19 M129 42 L141 38 M131 46 L144 46 M131 51 L145 55 M115 57 L113 66 M110 57 L106 64',
    },
    {
      d: 'M57 41 C64 40 66 35 63 29 M103 41 C96 40 94 35 97 29 M42 41 h0.01 M118 41 h0.01',
    },
    {
      d: 'M19 90 L10 96 M19 90 L11 90 M44 108 L54 112 M44 108 L53 104 M16 126 L7 130 M16 126 L7 123 M141 90 L150 96 M141 90 L149 90 M116 108 L106 112 M116 108 L107 104 M144 126 L153 130 M144 126 L153 123',
    },
    {
      d: 'M15 66 L23 68 M13 78 L22 77 M34 97 L40 92 M37 108 L46 109 M22 121 L28 129 M13 137 L22 138 M21 152 L26 145 M145 66 L137 68 M147 78 L138 77 M126 97 L120 92 M123 108 L114 109 M138 121 L132 129 M147 137 L138 138 M139 152 L134 145',
      role: 'soft',
    },
    { d: 'M62 168 V64 H98 V168 M80 64 V168' },
    { d: 'M56 64 V54 H104 V64 Z' },
    {
      d: 'M67 168 V74 H75 M93 168 V74 H85 M71 168 V86 H75 M89 168 V86 H85',
      role: 'soft',
    },
    { d: 'M50 168 H110', role: 'ambient' },
    shadow(80, 178, 44),
  ],
  // The family's mansion behind its closed gates, the gates in tint: Kurapika
  // waits outside them for the job, episode 39 / chapter 67. The front is a
  // frame check.
  'nostrade-family': [
    {
      d: 'M40 168 V100 C54 100 68 104 80 112 C92 104 106 100 120 100 V168 M80 112 V168',
      role: 'accent',
    },
    {
      d: 'M48 168 V101 M56 168 V103 M64 168 V105 M72 168 V108 M88 168 V108 M96 168 V105 M104 168 V103 M112 168 V101',
      role: 'soft',
    },
    { d: 'M22 168 V92 H38 V168 M122 168 V92 H138 V168' },
    { d: 'M19 92 L22 86 H38 L41 92 Z M119 92 L122 86 H138 L141 92 Z' },
    {
      d: 'M30 86 a5 5 0 1 0 0 -10 a5 5 0 1 0 0 10 M130 86 a5 5 0 1 0 0 -10 a5 5 0 1 0 0 10',
    },
    { d: 'M16 72 V46 H60 M144 72 V46 H100 M46 94 V84 M114 94 V84' },
    { d: 'M10 46 L24 26 H62 M150 46 L136 26 H98' },
    { d: 'M60 98 V42 H100 V98 M56 42 L80 20 L104 42 Z' },
    { d: 'M68 66 V52 a4 4 0 0 1 8 0 V66 Z M84 66 V52 a4 4 0 0 1 8 0 V66 Z' },
    {
      d: 'M26 66 V54 H34 V66 Z M42 66 V54 H50 V66 Z M110 66 V54 H118 V66 Z M126 66 V54 H134 V66 Z',
    },
    { d: 'M72 98 V78 a8 8 0 0 1 16 0 V98', role: 'soft' },
    {
      d: 'M133 102 L137 98 M133 116 L137 112 M133 130 L137 126 M133 144 L137 140 M33 102 L37 98 M33 116 L37 112 M33 130 L37 126 M33 144 L37 140',
      role: 'ambient',
    },
    { d: 'M4 168 H156', role: 'ambient' },
    shadow(80, 178, 62),
  ],
  // The Dons' table and its ten chairs, all empty, the table top in tint: ten
  // old men, the Mafia's leaders, first told of in episode 43 / chapter 74 and
  // seen round a table in episode 53 / chapter 100. Chairs are a frame check.
  'ten-dons': [
    { d: 'M34 94 a46 20 0 1 0 92 0 a46 20 0 1 0 -92 0', role: 'accent' },
    { d: 'M34 94 V102 C34 113 54 122 80 122 C106 122 126 113 126 102 V94' },
    {
      d: 'M35 74 V51 Q35 46 40 46 H48 Q53 46 53 51 V74 M59 66 V43 Q59 38 64 38 H72 Q77 38 77 43 V66',
    },
    {
      d: 'M83 66 V43 Q83 38 88 38 H96 Q101 38 101 43 V66 M107 74 V51 Q107 46 112 46 H120 Q125 46 125 51 V74',
    },
    {
      d: 'M20 112 V78 Q20 72 25 74 L32 78 V108 M140 112 V78 Q140 72 135 74 L128 78 V108',
    },
    {
      d: 'M27 160 V131 Q27 126 32 126 H44 Q49 126 49 131 V160 Z M55 172 V143 Q55 138 60 138 H72 Q77 138 77 143 V172 Z',
    },
    {
      d: 'M83 172 V143 Q83 138 88 138 H100 Q105 138 105 143 V172 Z M111 160 V131 Q111 126 116 126 H128 Q133 126 133 131 V160 Z',
    },
    {
      d: 'M40 68 V54 H48 M64 58 V46 H72 M88 58 V46 H96 M112 68 V54 H120',
      role: 'soft',
    },
    {
      d: 'M33 154 V134 H43 M61 166 V146 H71 M89 166 V146 H99 M117 154 V134 H127',
      role: 'soft',
    },
    {
      d: 'M100 116 L106 110 M108 113 L114 107 M116 109 L121 104',
      role: 'ambient',
    },
    { d: 'M54 92 Q62 82 80 80', role: 'soft' },
    shadow(80, 182, 56),
  ],
  // The auction's vault standing open and bare, the wheel of its door in tint:
  // one of the Shadow Beasts emptied it with no tools, as Uvogin tells Chrollo
  // in episode 43 / chapter 74. The door's make is a frame check.
  'shadow-beasts': [
    { d: 'M62 38 H150 V162 H62 Z M70 46 H142 V154 H70 Z' },
    { d: 'M62 38 L16 22 V180 L62 162' },
    { d: 'M16 22 L8 25 V177 L16 180' },
    { d: 'M55 46 L24 36 V166 L55 155 Z', role: 'soft' },
    { d: 'M29 100 a10 17 0 1 0 20 0 a10 17 0 1 0 -20 0', role: 'accent' },
    {
      d: 'M36 100 a3 5 0 1 0 6 0 a3 5 0 1 0 -6 0 M39 95 V83 M39 105 V117 M36 98 L30 92 M42 102 L48 108 M36 102 L30 109 M42 98 L48 91',
    },
    { d: 'M29 52 L47 57 M29 150 L47 145' },
    {
      d: 'M88 68 H124 V126 H88 Z M70 46 L88 68 M142 46 L124 68 M70 154 L88 126 M142 154 L124 126',
    },
    {
      d: 'M79 140 H133 M106 126 V154 M94 126 L82 154 M118 126 L130 154',
      role: 'soft',
    },
    {
      d: 'M142 60 L150 60 M142 86 L150 86 M142 114 L150 114 M142 140 L150 140',
    },
    {
      d: 'M128 84 L137 74 M128 98 L138 87 M128 112 L138 101 M128 124 L138 115',
      role: 'ambient',
    },
    shadow(84, 188, 62),
  ],
  // The severed leg of a giant insect, propped on its broken end, the joint
  // that looks like a hand in tint: Kite's team is shown it in episode 77 /
  // chapter 187, and how they come to name the Chimera Ants.
  'chimera-ants': [
    {
      d: 'M22 158 C22 118 38 66 62 40 C70 32 82 36 82 48 C76 82 56 124 46 160',
    },
    { d: 'M22 158 L27 151 L31 161 L37 152 L41 163 L46 160' },
    { d: 'M82 46 C96 60 112 82 118 100 M66 60 L78 66 C88 78 98 94 104 108' },
    { d: 'M66 46 a7 8 0 1 0 14 0 a7 8 0 1 0 -14 0', role: 'soft' },
    {
      d: 'M118 100 C126 100 132 106 131 116 C130 124 126 128 122 129 L100 126 C95 120 96 110 104 108 C108 103 113 100 118 100',
    },
    {
      d: 'M100 126 C92 134 88 144 88 156 L85 168 L94 158 C96 146 100 138 106 130 M107 128 C105 142 105 152 107 164 L106 177 L114 165 C113 152 113 142 114 130 M117 130 C121 142 124 152 128 160 L132 172 L135 158 C132 146 128 136 125 128 M130 120 C136 126 141 134 143 142 L148 152 L149 138 C146 126 140 116 131 113',
      role: 'accent',
    },
    {
      d: 'M89 148 L97 150 M106 150 L113 150 M121 146 L129 143 M136 129 L142 124',
      role: 'soft',
    },
    {
      d: 'M31 116 L23 111 M36 98 L28 92 M43 80 L35 73 M52 62 L45 54 M96 62 L104 57 M106 76 L115 72',
      role: 'soft',
    },
    { d: 'M108 114 Q116 110 124 114', role: 'soft' },
    {
      d: 'M56 106 L64 98 M52 118 L59 110 M61 93 L69 85 M66 78 L74 70 M48 132 L54 125',
      role: 'ambient',
    },
    shadow(80, 184, 58),
  ],
  // Three of the Zodiacs from behind, each wearing the sign he or she stands
  // for, the signs in tint: horns, a rabbit's ears and a dog's ears. The
  // group appears so at the end of episode 136 / chapter 318. No faces.
  'zodiacs': [
    {
      d: 'M75 53 C68 36 66 16 72 8 C80 14 82 34 80 52 M82 52 C84 32 92 14 101 12 C104 24 98 42 88 55 M29 84 C17 74 6 82 7 95 C8 106 21 109 25 100 C27 94 20 91 18 96 M41 84 C53 74 60 82 58 94 C56 104 46 105 45 98 M113 84 C106 82 102 88 103 98 C103 106 107 110 111 106 M137 84 C146 82 150 90 149 100 C148 108 143 110 139 106',
      role: 'accent',
    },
    { d: 'M70 68 a13 15 0 1 0 26 0 a13 15 0 1 0 -26 0' },
    {
      d: 'M23 91 C24 80 46 80 47 91 M25 101 C28 112 42 112 45 101 M113 106 C112 78 138 78 138 106 C135 116 116 116 113 106',
    },
    {
      d: 'M76 82 V90 M90 82 V90 M30 109 V116 M41 109 V116 M119 113 V119 M132 113 V119',
    },
    { d: 'M76 90 C64 93 57 99 55 110 M90 90 C101 93 107 99 108 110' },
    { d: 'M30 116 C14 119 6 128 5 146 V166 H66 V146 C65 128 57 119 41 116' },
    {
      d: 'M119 119 C104 122 98 130 97 146 V166 H156 V146 C155 130 148 122 132 119',
    },
    { d: 'M75 46 C72 34 71 24 73 16 M87 48 C89 34 94 24 98 19', role: 'soft' },
    {
      d: 'M12 82 L15 87 M8 92 L13 93 M50 80 L50 85 M57 88 L52 90',
      role: 'soft',
    },
    { d: 'M30 120 Q35 126 42 120 M118 123 Q126 129 134 123', role: 'soft' },
    {
      d: 'M54 138 L62 130 M54 150 L63 141 M56 160 L64 152 M144 140 L152 132 M144 152 L153 143 M146 162 L154 154',
      role: 'ambient',
    },
    shadow(80, 178, 66),
  ],
  // The ship's passenger list, a sheet lifting at its corner, one name on it
  // marked out in tint: the Xi-Yu go through the list for Hisoka in chapter
  // 378. No lettering; the look of the sheets is a frame check.
  'xi-yu-family': [
    { d: 'M26.3 40.1 L117.6 28.9 L131.8 144 L116.1 164.1 L42.6 173.1 Z' },
    { d: 'M131.8 144 L113.6 144.2 L116.1 164.1' },
    { d: 'M118.6 36.8 L126.8 37.8 L143.1 170.8 L53.8 181.8 L50.6 172.1' },
    {
      d: 'M58.1 36.2 L57.1 28.3 L65 27.3 C63.8 17.4 75.7 15.9 76.9 25.8 L84.9 24.8 L86.3 36.8 L58.5 40.2 Z',
    },
    { d: 'M38.6 91 L118 81.2 L120.4 101.1 L41 110.8 Z', role: 'accent' },
    {
      d: 'M41.6 65.9 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M43.7 82.8 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M47.8 116.6 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M49.9 133.4 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M52 150.3 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0',
    },
    { d: 'M45.7 99.7 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0' },
    {
      d: 'M57.1 61.5 L106.8 55.4 M58 68.4 L93.7 64.1 M59.2 78.4 L100.9 73.3 M60.1 85.3 L86.9 82 M63.4 112.1 L105 107 M64.2 119.1 L99.9 114.7 M65.4 129 L115.1 122.9 M66.3 135.9 L93.1 132.6',
      role: 'soft',
    },
    { d: 'M61.3 95.2 L108.9 89.4 M62.1 102.2 L93.9 98.3' },
    {
      d: 'M131.1 113.9 L134.3 107.4 M132.8 127.8 L136 121.3 M134.5 141.7 L137.7 135.2 M136.2 155.6 L139.4 149.1',
      role: 'ambient',
    },
    shadow(86, 188, 50),
  ],
  // The cards of the family's recruiting game laid out on the table, seven of
  // the dealer's and five of the player's face down, those in tint: chapter
  // 407. Every face is left blank.
  'heil-ly-family': [
    { d: 'M34.8 33.6 L125.2 33.6 L152.9 172 L7.1 172 Z' },
    { d: 'M7.1 172 L7.1 181 L152.9 181 L152.9 172' },
    {
      d: 'M39.2 97.7 L52.9 97.7 L47.8 152.8 L31.5 152.8 Z M56.2 97.7 L69.9 97.7 L68 152.8 L51.7 152.8 Z M73.2 97.7 L86.8 97.7 L88.1 152.8 L71.9 152.8 Z M90.1 97.7 L103.8 97.7 L108.3 152.8 L92 152.8 Z M107.1 97.7 L120.8 97.7 L128.5 152.8 L112.2 152.8 Z',
      role: 'accent',
    },
    {
      d: 'M37.3 44.2 L47.6 44.2 L43.2 76.3 L31.6 76.3 Z M49.9 44.2 L60.1 44.2 L57.4 76.3 L45.8 76.3 Z M62.4 44.2 L72.6 44.2 L71.6 76.3 L60 76.3 Z M74.9 44.2 L85.1 44.2 L85.8 76.3 L74.2 76.3 Z',
    },
    {
      d: 'M87.4 44.2 L97.6 44.2 L100 76.3 L88.4 76.3 Z M99.9 44.2 L110.1 44.2 L114.2 76.3 L102.6 76.3 Z M112.4 44.2 L122.7 44.2 L128.4 76.3 L116.8 76.3 Z',
    },
    {
      d: 'M31.5 152.8 L31.5 155.8 L47.8 155.8 L47.8 152.8 M51.7 152.8 L51.7 155.8 L68 155.8 L68 152.8 M71.9 152.8 L71.9 155.8 L88.1 155.8 L88.1 152.8 M92 152.8 L92 155.8 L108.3 155.8 L108.3 152.8 M112.2 152.8 L112.2 155.8 L128.5 155.8 L128.5 152.8',
    },
    { d: 'M19.1 181 L19.1 186 M140.9 181 L140.9 186' },
    {
      d: 'M100 179 l4 -5 M110 179 l4 -5 M120 179 l4 -5 M130 179 l4 -5 M140 179 l4 -5',
      role: 'ambient',
    },
    shadow(80, 192, 60),
  ],
  // The rose at least four of the family wear as a tattoo, bloom, stem and
  // leaves, the bloom in tint: seen on its members from chapter 377. The exact
  // flower is a frame check.
  'cha-r-family': [
    {
      d: 'M68 48 C56 50 50 66 56 80 C62 92 74 96 82 92 C96 90 108 78 106 62 C105 52 100 46 94 44',
      role: 'accent',
    },
    {
      d: 'M83 60 C77 60 75 53 80 49 C88 44 97 51 94 61 C90 73 73 74 68 62 C63 48 74 35 88 36 C96 37 101 42 102 50',
    },
    {
      d: 'M56 60 C42 58 36 72 44 86 C52 100 70 106 82 100 C94 106 112 100 119 84 C125 70 119 58 106 60',
    },
    { d: 'M66 42 C58 32 66 22 78 24 C88 18 102 24 102 36' },
    {
      d: 'M66 98 C60 104 58 110 60 116 C68 114 74 110 78 104 M98 98 C104 104 106 110 104 116 C96 114 90 110 86 104',
    },
    {
      d: 'M79 104 C82 128 78 150 66 176 M86 104 C89 130 85 154 73 178 M66 176 L73 178',
    },
    { d: 'M86 134 C98 118 116 116 130 124 C122 138 104 146 86 140' },
    { d: 'M79 146 C66 132 48 130 34 140 C44 152 62 156 77 152' },
    {
      d: 'M88 137 C102 134 116 130 128 125 M76 149 C62 146 48 142 36 140 M104 133 L106 124 M112 131 L118 137 M60 145 L56 136 M52 143 L48 149',
      role: 'soft',
    },
    {
      d: 'M88 116 L95 112 L88 121 M79 120 L72 117 L80 126 M75 164 L69 160 L73 169',
    },
    { d: 'M60 74 Q68 84 80 84 M100 66 Q98 78 88 82', role: 'soft' },
    {
      d: 'M108 88 L116 78 M102 94 L108 88 M112 74 L118 67 M92 98 L98 94',
      role: 'ambient',
    },
  ],
} satisfies Record<string, Stroke[]>
