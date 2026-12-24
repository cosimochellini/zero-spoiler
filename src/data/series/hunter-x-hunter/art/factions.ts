import { shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The factions' drawings (#2021): an object or a mark the story shows for each
 * group. Each comment names the wiki file page the object was seen on, by the
 * orchestrator who described it, or says that it was drawn from the text.
 * A crest or a logo is drawn as the emblem it is. No lettering and no face.
 */
export const FACTION_DRAWINGS = {
  // The Troupe's twelve-legged spider, large and alone, the mark its members
  // carry as a tattoo: first shown, without a number, on the back of the
  // impostor Majtani in episode 9 / chapter 18. Drawn from the wiki's text.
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
  // The Association's emblem, two bold strokes leaning together over two thin
  // ones, the tall diamond between them in tint: the logo on the airship that
  // stops above the Second Phase, episode 6 / chapter 12. Seen on the wiki file
  // page "Hunter Association logo"; no frame of the airship was seen.
  'hunter-association': [
    { d: 'M80 50 L96.5 103.6 L80 146.2 L63.5 103.6 Z', role: 'accent' },
    { d: 'M68 38 L32 154 M92 38 L128 154' },
    { d: 'M63.5 103.6 L48 154 M96.5 103.6 L112 154' },
    {
      d: 'M32 38 L52 89.6 M38 38 L54.7 81 M128 38 L108 89.6 M122 38 L105.3 81',
    },
    { d: 'M60.8 112.3 L77 154 M99.2 112.3 L83 154' },
    { d: 'M59 32 H101 V38 H59 Z' },
    { d: 'M25 32 H45 V38 H25 Z M135 32 H115 V38 H135 Z' },
    {
      d: 'M23 154 H57 V160 H23 Z M137 154 H103 V160 H137 Z M70 154 H90 V160 H70 Z',
    },
    {
      d: 'M101 70 L95 78 M105 83 L100 91 M112 106 L104 117 M117 121 L108 133 M121 135 L112 147',
      role: 'ambient',
    },
    { d: 'M80 60 L91 100 M80 76 L86 98', role: 'soft' },
  ],
  // The Testing Gate: stone doors nested one inside another in a tall frame,
  // the two dragons rising on its top corners in tint and the family's
  // mountain behind, episode 22 / chapter 39. Seen on the wiki file page
  // "Testing Gate Manga". The numerals on the doors are left out.
  'zoldyck-family': [
    {
      d: 'M35 70 C28 60 28 46 37 39 C43 34 51 34 57 38 L70 44 L70 49 L60 50 L66 55 L62 59 L52 56 C46 57 45 63 48 70 M125 70 C132 60 132 46 123 39 C117 34 109 34 103 38 L90 44 L90 49 L100 50 L94 55 L98 59 L108 56 C114 57 115 63 112 70',
      role: 'accent',
    },
    {
      d: 'M41 37 C38 30 32 26 25 26 M49 34 C48 27 44 21 38 18 M30 47 L22 44 M29 56 L21 56 M119 37 C122 30 128 26 135 26 M111 34 C112 27 116 21 122 18 M130 47 L138 44 M131 56 L139 56',
    },
    {
      d: 'M54 43 h0.01 M34 63 L41 61 M33 55 L40 55 M35 47 L41 50 M106 43 h0.01 M126 63 L119 61 M127 55 L120 55 M125 47 L119 50',
    },
    { d: 'M26 70 H134 V80 H26 Z' },
    { d: 'M32 80 V172 M128 80 V172' },
    { d: 'M42 172 V88 H118 V172' },
    { d: 'M51 172 V99 H109 V172 M60 172 V110 H100 V172' },
    { d: 'M69 172 V121 H91 V172 M80 121 V172' },
    {
      d: 'M51 30 L62 23 L68 26 L80 9 L88 20 L94 17 L109 30 M80 9 L77 20 L82 25',
      role: 'soft',
    },
    {
      d: 'M42 88 L51 99 M118 88 L109 99 M60 110 L69 121 M100 110 L91 121',
      role: 'soft',
    },
    {
      d: 'M121 98 L125 94 M121 112 L125 108 M121 126 L125 122 M121 140 L125 136 M121 154 L125 150',
      role: 'ambient',
    },
    { d: 'M14 172 H146', role: 'ambient' },
    shadow(80, 181, 60),
  ],
  // The gates of the family's mansion in tint, two arched leaves between
  // pillars with lanterns, and the house far behind: Kurapika comes to them
  // for the job, episode 39 / chapter 67. Seen on the wiki file pages
  // "Nostrade Mansion Manga" and "HxH2011 EP39 Nostrade Mansion".
  'nostrade-family': [
    {
      d: 'M36 172 V114 C37 86 77 86 78 114 V172 Z M124 172 V114 C123 86 83 86 82 114 V172 Z',
      role: 'accent',
    },
    {
      d: 'M46 172 V88 M57 172 V84 M68 172 V88 M114 172 V88 M103 172 V84 M92 172 V88',
    },
    {
      d: 'M43 90 L46 82 L49 90 M54 86 L57 77 L60 86 M65 90 L68 82 L71 90 M117 90 L114 82 L111 90 M106 86 L103 77 L100 86 M95 90 L92 82 L89 90',
    },
    { d: 'M36 132 H78 M36 163 H78 M124 132 H82 M124 163 H82', role: 'soft' },
    {
      d: 'M12 172 V102 H30 V172 M9 102 V96 H33 V102 Z M148 172 V102 H130 V172 M151 102 V96 H127 V102 Z',
    },
    {
      d: 'M16 96 L14 82 H28 L26 96 M12 82 L21 73 L30 82 Z M21 73 V69 M144 96 L146 82 H132 L134 96 M148 82 L139 73 L130 82 Z M139 73 V69',
    },
    {
      d: 'M21 86 V92 M17 118 H25 M16 140 H23 M139 86 V92 M143 118 H135 M144 140 H137',
      role: 'soft',
    },
    {
      d: 'M34 74 V44 H46 V74 M32 44 L40 20 L48 44 Z M126 74 V44 H114 V74 M128 44 L120 20 L112 44 Z',
    },
    { d: 'M46 52 L56 34 L66 52 M94 52 L104 34 L114 52 M62 45 L80 18 L98 45' },
    { d: 'M66 52 V74 M94 52 V74 M50 74 H110', role: 'soft' },
    {
      d: 'M40 52 V60 M56 47 V54 M56 61 V68 M120 52 V60 M104 47 V54 M104 61 V68 M76 40 V50 M84 40 V50 M80 60 V68',
      role: 'soft',
    },
    {
      d: 'M138 112 L143 107 M138 126 L143 121 M138 140 L143 135 M138 154 L143 149',
      role: 'ambient',
    },
    { d: 'M4 172 H156', role: 'ambient' },
    shadow(80, 181, 62),
  ],
  // The ten Dons as standing shapes with no face, in front of a map of the six
  // continents; each has the colour of his own, so one Don and one continent
  // share the tint. Uvogin tells Chrollo of them, episode 43 / chapter 74. Seen
  // on the wiki file page "Ten Dons 2011".
  'ten-dons': [
    {
      d: 'M64.5 109 a5.5 7 0 1 0 11 0 a5.5 7 0 1 0 -11 0 M59 174 V130 Q59 121 66 120 H74 Q81 121 81 130 V174 Z M66 18 C76 14 90 16 95 24 C98 32 88 38 80 36 C72 40 60 32 66 18',
      role: 'accent',
    },
    {
      d: 'M8.5 109 a5.5 7 0 1 0 11 0 a5.5 7 0 1 0 -11 0 M3 174 V130 Q3 121 10 120 H18 Q25 121 25 130 V174 Z M36.5 109 a5.5 7 0 1 0 11 0 a5.5 7 0 1 0 -11 0 M31 174 V130 Q31 121 38 120 H46 Q53 121 53 130 V174 Z',
    },
    {
      d: 'M92.5 109 a5.5 7 0 1 0 11 0 a5.5 7 0 1 0 -11 0 M87 174 V130 Q87 121 94 120 H102 Q109 121 109 130 V174 Z M120.5 109 a5.5 7 0 1 0 11 0 a5.5 7 0 1 0 -11 0 M115 174 V130 Q115 121 122 120 H130 Q137 121 137 130 V174 Z',
    },
    {
      d: 'M29 79 a5 6.5 0 1 0 10 0 a5 6.5 0 1 0 -10 0 M24 116 V98 Q24 90 30 89 H38 Q44 90 44 98 V102 M57 79 a5 6.5 0 1 0 10 0 a5 6.5 0 1 0 -10 0 M52 116 V98 Q52 90 58 89 H66 Q72 90 72 98 V102 M85 79 a5 6.5 0 1 0 10 0 a5 6.5 0 1 0 -10 0 M80 116 V98 Q80 90 86 89 H94 Q100 90 100 98 V102',
    },
    {
      d: 'M113 79 a5 6.5 0 1 0 10 0 a5 6.5 0 1 0 -10 0 M108 116 V98 Q108 90 114 89 H122 Q128 90 128 98 V102 M141 79 a5 6.5 0 1 0 10 0 a5 6.5 0 1 0 -10 0 M136 116 V98 Q136 90 142 89 H150 Q156 90 156 98 V116',
    },
    {
      d: 'M14 24 C24 14 42 16 50 26 C52 36 40 38 38 48 C28 50 24 40 14 38 Z M108 20 C122 12 142 16 148 28 C146 40 130 36 124 42 C114 40 104 32 108 20 M40 58 C50 52 58 58 54 66 C46 72 38 68 40 58 M72 48 C82 44 92 50 88 58 C80 66 70 60 72 48 M112 54 C124 48 138 52 136 62 C126 68 112 66 112 54',
      role: 'soft',
    },
    {
      d: 'M10 120 L14 132 L18 120 M14 132 V174 M38 120 L42 132 L46 120 M42 132 V174 M66 120 L70 132 L74 120 M70 132 V174 M94 120 L98 132 L102 120 M98 132 V174 M122 120 L126 132 L130 120 M126 132 V174',
      role: 'soft',
    },
    {
      d: 'M18 158 L22 152 M18 168 L22 162 M46 158 L50 152 M46 168 L50 162 M74 158 L78 152 M74 168 L78 162 M102 158 L106 152 M102 168 L106 162 M130 158 L134 152 M130 168 L134 162',
      role: 'ambient',
    },
    shadow(72, 183, 62),
  ],
  // The auction's vault, its round door swung open and nothing inside, the
  // mouth in tint: one of the Shadow Beasts emptied it with no tools, as
  // Uvogin tells Chrollo in episode 43 / chapter 74. Seen on the wiki file page
  // "Owl leaves the vault empty".
  'shadow-beasts': [
    { d: 'M21 100 a41 41 0 1 0 82 0 a41 41 0 1 0 -82 0', role: 'accent' },
    { d: 'M10 100 a52 52 0 1 0 104 0 a52 52 0 1 0 -104 0' },
    {
      d: 'M40 84 H80 V118 H40 Z M40 84 L31 73 M80 84 L93 73 M40 118 L31 127 M80 118 L93 127',
    },
    { d: 'M53 118 L48 137 M67 118 L74 137 M34 124 H89', role: 'soft' },
    { d: 'M127 100 a13 54 0 1 0 26 0 a13 54 0 1 0 -26 0' },
    { d: 'M140 46 H128 C120 46 115 70 115 100 C115 130 120 154 128 154 H140' },
    {
      d: 'M126.1 52.5 h0.01 M122.8 62 h0.01 M120.4 75.6 h0.01 M119.1 91.9 h0.01 M119.2 109 h0.01 M120.5 125.2 h0.01 M123 138.6 h0.01',
    },
    { d: 'M132 100 a8 42 0 1 0 16 0 a8 42 0 1 0 -16 0', role: 'soft' },
    {
      d: 'M25 63 L33 71 M99 63 L91 71 M25 137 L33 129 M99 137 L91 129',
      role: 'soft',
    },
    { d: 'M106 78 H117 V86 H112 M106 122 H117 V114 H112' },
    { d: 'M4 34 H116 M4 34 V168 M4 168 H116', role: 'ambient' },
    {
      d: 'M141 82 L145 74 M140 98 L146 88 M140 114 L146 104 M141 128 L145 120',
      role: 'ambient',
    },
    shadow(82, 178, 66),
  ],
  // The severed leg of a giant insect, long, thin and jointed, lying in a glass
  // case, its splayed claw in tint: Kite's team is shown it in episode 77 /
  // chapter 187, and learns what it is like. Seen on the wiki file page "77 -
  // Chimera Ant leg".
  'chimera-ants': [
    {
      d: 'M14 126 C28 108 42 95 56 89 C62 87 66 91 64 96 C50 103 36 116 22 135 M14 126 L16 131 L19 129 L22 135',
    },
    { d: 'M65 90 C76 92 88 99 98 109 M62 97 C74 99 84 106 93 116' },
    { d: 'M92 114 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0' },
    {
      d: 'M96 108 C97 96 104 86 116 81 C109 89 106 98 104 110 M102 109 C108 98 119 92 132 93 C121 97 113 104 107 114 M104 114 C115 110 128 116 135 128 C124 122 115 120 104 120 M100 120 C106 128 108 139 104 150 C101 139 98 130 94 119',
      role: 'accent',
    },
    {
      d: 'M22 114 L17 107 M32 104 L27 96 M43 95 L39 87 M74 92 L78 85 M84 98 L89 92 M46 100 L52 95',
      role: 'soft',
    },
    { d: 'M4 74 H130 V156 H4 Z' },
    { d: 'M4 74 L28 48 H154 L130 74 M154 48 V130 L130 156' },
    { d: 'M4 156 V168 H130 V156 M130 168 L154 142 V130' },
    {
      d: 'M28 48 V74 M28 122 V130 H60 M122 130 H154 M112 130 H86',
      role: 'ambient',
    },
    {
      d: 'M10 92 L20 80 M10 102 L28 80 M136 92 L148 78 M136 104 L148 90',
      role: 'ambient',
    },
    shadow(78, 180, 62),
  ],
  // Three of the Zodiacs from behind, each with the headgear of a sign, in
  // tint: Ginta's horns, Pyon's rabbit ears and Cheadle's dog ears. The group
  // arrives before the Association's tower in chapter 318 / episode 136, one
  // member with their back to us. Seen on the wiki file page "Chap 318 - The
  // arrival of the Zodiacs". No faces.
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
  // The family's crest in its round frame, a wide gate-like sign with a disc
  // below it in tint, shown beside the other two in chapter 371, where the
  // three families are explained. Seen on the wiki file pages
  // "Chap 371 - Mafia Princes" and "Shu-u family".
  'xi-yu-family': [
    { d: 'M14 94 a66 66 0 1 0 132 0 a66 66 0 1 0 -132 0' },
    { d: 'M33 47.7 L127 47.7 M22.3 62 L137.7 62' },
    {
      d: 'M39 62 V108 C38 118 34 126 27 133.3 M121 62 V108 C122 118 126 126 133 133.3',
    },
    {
      d: 'M57 62 V116 C57 130 55 142 52 153.8 M103 62 V116 C103 130 105 142 108 153.8',
    },
    { d: 'M64 71 H96 V80 H85 V94 H96 V103 H64 V94 H75 V80 H64 Z' },
    { d: 'M64 130 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0', role: 'accent' },
    { d: 'M70 134 L84 120 M73 140 L90 123 M80 142 L93 129', role: 'soft' },
    {
      d: 'M108 74 L118 64 M108 88 L119 77 M108 102 L119 91 M108 116 L120 104 M109 130 L122 117 M111 143 L125 129',
      role: 'ambient',
    },
  ],
  // The family's crest in its round frame, a broad sign like an A in tint with
  // a peak rising outside each leg, shown beside the other two in chapter 371,
  // where the three families are explained. Seen on the wiki file pages "Chap
  // 371 - Mafia Princes" and "Ei i family".
  'heil-ly-family': [
    { d: 'M14 94 a66 66 0 1 0 132 0 a66 66 0 1 0 -132 0' },
    {
      d: 'M60 31.1 C54 66 46 104 29 135.9 M100 31.1 C106 66 114 104 131 135.9 M80 66 L89 88 H71 Z',
      role: 'accent',
    },
    { d: 'M54 154.7 C61 142 65 128 66 112 H94 C95 128 99 142 106 154.7' },
    {
      d: 'M17 113.7 L23 90 L27 98 L34 74 L38 92 L44 84 M143 113.7 L137 90 L133 98 L126 74 L122 92 L116 84',
    },
    {
      d: 'M34 74 L32 90 L35 100 M23 90 L24 104 M126 74 L128 90 L125 100 M137 90 L136 104',
      role: 'soft',
    },
    {
      d: 'M96 56 L102 49 M97 70 L106 60 M99 84 L110 72 M101 98 L113 85 M104 112 L117 98 M108 128 L121 113 M113 143 L126 129',
      role: 'ambient',
    },
  ],
  // The family's crest in its round frame, a figure of a disc on a crossed
  // square beside a thick slanting bar in tint, shown beside the other two in
  // chapter 371, where the three families are explained. Seen on the wiki file
  // pages "Chap 371 - Mafia Princes" and "Sha a family".
  'cha-r-family': [
    { d: 'M14 94 a66 66 0 1 0 132 0 a66 66 0 1 0 -132 0' },
    { d: 'M78 28 L116 149.3 M94 29.5 L130 137.1', role: 'accent' },
    { d: 'M107.6 70 L145 105.4 M110.9 80 L141 119.2' },
    { d: 'M42 50 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0' },
    { d: 'M36 63 H66 V93 H36 Z M36 63 L66 93 M66 63 L36 93' },
    {
      d: 'M14.3 100 H100.6 M15.5 108 H103.1 M117.6 100 H126.3 M120.3 108 H132.4',
    },
    {
      d: 'M42 108 L24 128.9 M52 108 L34 141.3 M59 108 L52 153.8 M69 108 L64 158',
    },
    { d: 'M76 108 L78 160 M84 108 L89 159.4' },
    { d: 'M93 133 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0' },
    {
      d: 'M92 48 L98 42 M97 63 L103 57 M102 78 L108 72 M107 94 L114 87 M112 110 L119 103 M117 126 L125 118 M121 140 L128 132',
      role: 'ambient',
    },
  ],
} satisfies Record<string, Stroke[]>
