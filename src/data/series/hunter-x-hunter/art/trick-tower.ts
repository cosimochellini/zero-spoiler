import type { Drawings } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/** Original object drawings; the cited manga/anime scenes await direct viewing. */
export const TRICK_TOWER_DRAWINGS = {
  // Lippo's large round spectacles lying open in three-quarter view, the
  // frame's depth showing under each rim and the arms reaching back, the
  // bridge in the record's tint: his monitoring room in episode 8 and
  // chapter 17. No eyes behind the lenses.
  'lippo': [
    { d: 'M13.6 148.4 a29.9 24.2 0 1 0 59.8 0 a29.9 24.2 0 1 0 -59.8 0' },
    { d: 'M86.1 136.9 a26.5 20.7 0 1 0 52.9 0 a26.5 20.7 0 1 0 -52.9 0' },
    {
      d: 'M19.4 148.4 a24.2 18.4 0 1 0 48.3 0 a24.2 18.4 0 1 0 -48.3 0 M91.8 136.9 a20.7 15 0 1 0 41.4 0 a20.7 15 0 1 0 -41.4 0',
      role: 'soft',
    },
    {
      d: 'M13.6 148.4 V154.1 A29.9 24.2 0 0 0 73.4 154.1 V148.4 M86.1 136.9 V141.5 A26.5 20.7 0 0 0 139 141.5 V136.9',
      role: 'soft',
    },
    {
      d: 'M72.3 139.2 Q79.2 125.4 87.2 133.5 M73.4 145 Q79.2 133.5 86.1 139.2',
      role: 'accent',
    },
    {
      d: 'M15.9 139.2 L43.5 93.2 Q45.8 88.6 50.4 88.6 M136.7 127.7 L147 86.3 Q148.1 81.7 152.8 81.7',
    },
    { d: 'M21.7 141.5 L47 98.9 M141.3 131.1 L150.5 90.9', role: 'soft' },
    {
      d: 'M27.4 158.8 L41.2 138.1 M36.6 163.4 L50.4 141.5 M101 143.8 L111.4 127.7',
      role: 'ambient',
    },
    {
      d: 'M20.5 166.8 l5.8 4.6 M34.3 172.5 l4.6 3.5 M91.8 153 l4.6 3.5',
      role: 'ambient',
    },
    shadow(78, 182.9, 66.7),
  ],

  // Bendot's pair of heavy wrist cuffs where they fall when the warden
  // unlocks them: the near cuff sprung open on its hinge, its jaw in the
  // record's tint, the far one still closed, and a short chain between
  // them. Episode 8 and chapter 16, the scene before his record opens at
  // chapter 17.
  'bendot': [
    { d: 'M50 136 A30 12 0 0 0 50 160 M20 148 V156 A30 12 0 0 0 50 168 V160' },
    { d: 'M50 141 A23 7.5 0 0 0 50 155 M50 136 V141', role: 'soft' },
    {
      d: 'M50 160 C60 178 84 180 92 166 L86 163 C80 172 62 172 54 157 Z',
      role: 'accent',
    },
    { d: circle(50, 163, 2.2), role: 'soft' },
    { d: 'M25 158 l5 -5 M33 163 l5 -5 M41 166 l5 -5', role: 'ambient' },
    { d: `${ellipse(78, 124, 6, 3.2)} ${ellipse(68, 130, 2.6, 5.5)}` },
    { d: ellipse(110, 110, 24, 10) },
    { d: 'M86 110 V118 A24 10 0 0 0 134 118 V110' },
    { d: ellipse(110, 110, 16, 5.5), role: 'soft' },
    { d: 'M122 124 l6 -6 M130 120 l4 -5', role: 'ambient' },
    shadow(78, 186, 64),
  ],

  // The two candles of Sedokan's game, standing side by side, one long and
  // one short, the long one's wick in the record's tint and neither lit:
  // he holds them out to Gon on the stone platform in episode 9 / chapter
  // 17, the next episode after his record opens.
  'sedokan': [
    { d: ellipse(62, 52, 11, 4) },
    { d: 'M51 52 V150 A11 4 0 0 0 73 150 V52' },
    { d: 'M62 51 L61 44 Q61 40 64 37', role: 'accent' },
    { d: ellipse(102, 112, 11, 4) },
    { d: 'M91 112 V150 A11 4 0 0 0 113 150 V112' },
    { d: 'M102 111 L101 105 Q101 102 104 100' },
    { d: 'M56 60 V142 M96 120 V144', role: 'soft' },
    {
      d: 'M68 70 l4 -3 M68 92 l4 -3 M68 114 l4 -3 M68 136 l4 -3 M108 126 l4 -3 M108 142 l4 -3',
      role: 'ambient',
    },
    { d: 'M14 154 H146', role: 'ambient' },
    shadow(82, 164, 46),
  ],

  // Majtani's respirator, the cup worn in place of his right ear as the
  // hero, in 3/4: its rim in the record's tint, the inner wall and the
  // opening at its back showing its depth, the cone narrowing to its
  // collar with the underside hatched, and a short ribbed hose to a small
  // canister behind it: episode 9 and chapter 18. No tattoos.
  'majtani': [
    { d: ellipse(54, 104, 24, 40), role: 'accent' },
    { d: ellipse(57, 104, 18, 32), role: 'soft' },
    { d: ellipse(66, 104, 5, 10), role: 'soft' },
    { d: 'M54 64 L100 88 M54 144 L100 120 M100 88 A8 16 0 0 1 100 120' },
    { d: 'M66 136 l5 -7 M77 130 l5 -7 M88 125 l4 -6', role: 'ambient' },
    { d: 'M104 92 H112 V116 H104' },
    { d: 'M112 98 C134 90 148 104 140 126 M112 110 C124 106 132 112 130 126' },
    { d: 'M120 94 l2 8 M130 94 l-2 8 M138 102 l-6 5', role: 'soft' },
    {
      d: `${ellipse(135, 130, 11, 4.5)} M124 130 V158 A11 4.5 0 0 0 146 158 V130`,
    },
    { d: 'M140 138 l6 -3 M140 148 l6 -3', role: 'ambient' },
    shadow(88, 182, 62),
  ],

  // Leroute's hair ribbon, tied in the bow that holds her ponytail, seen
  // in three-quarter view with the near loop full and the far one turned
  // away, the knot in the record's tint: episode 10 and chapter 20.
  // A ribbon, not a watch: the wiki ties her ponytail with ribbons, and the
  // watch on the page is the examinees' (chapter 19).
  'leroute': [
    {
      d: 'M72 95.2 Q80 91.7 88.1 95.2 L89.2 113.6 Q80 117.1 70.8 113.6 Z',
      role: 'accent',
    },
    {
      d: 'M72 97.5 C52.4 74.5 15.6 72.2 11 95.2 C6.4 118.2 43.2 122.8 70.8 111.3',
    },
    {
      d: 'M69.7 102.1 C52.4 88.3 27.1 86 22.5 97.5 C22.5 109 47.8 109 69.7 106.7',
      role: 'soft',
    },
    {
      d: 'M88.1 97.5 C103 79.1 132.9 74.5 141 90.6 C149 109 116.8 115.9 89.2 111.3',
    },
    { d: 'M90.4 102.1 C105.3 88.3 128.3 86 132.9 95.2', role: 'soft' },
    {
      d: 'M29.4 92.9 l6.9 6.9 M38.6 90.6 l6.9 6.9 M119.1 92.9 l5.8 5.8',
      role: 'ambient',
    },
    {
      d: 'M75.4 114.7 C68.5 132 54.7 150.4 43.2 166.5 L54.7 164.2 L59.3 173.4 C70.8 155 80 134.3 82.3 115.9',
    },
    {
      d: 'M84.6 115.9 C93.8 134.3 107.6 150.4 121.4 161.9 L109.9 164.2 L107.6 173.4 C98.4 155 89.2 136.6 86.9 115.9',
    },
    { d: 'M68.5 141.2 l4.6 4.6 M100.7 145.8 l-4.6 4.6', role: 'soft' },
    shadow(82.3, 180.3, 52.9),
  ],

  // The lump of wall Johness tears out with one hand and crushes before
  // his match, his finger grooves in the record's tint, the pieces lying
  // beside it: episode 11 and chapter 21.
  'johness': [
    {
      d: 'M34 124.6 L58.2 109.2 L93.4 111.4 L104.4 104.8 L119.8 113.6 L97.8 131.2 Z',
    },
    { d: 'M34 124.6 L36.2 170.8 L97.8 173 L97.8 131.2' },
    { d: 'M119.8 113.6 L124.2 126.8 L115.4 135.6 L122 155.4 L97.8 173' },
    {
      d: 'M49.4 126.8 C51.6 137.8 50.5 146.6 47.2 153.2 M61.5 127.9 C63.7 140 62.6 148.8 59.3 157.6 M73.6 129 C75.8 140 74.7 148.8 71.4 155.4 M85.7 130.1 C87.9 140 86.8 146.6 84.6 151',
      role: 'accent',
    },
    {
      d: 'M45 151 l4.4 6.6 M56 155.4 l4.4 6.6 M82.4 148.8 l4.4 4.4',
      role: 'soft',
    },
    {
      d: 'M102.2 146.6 l8.8 -6.6 M104.4 159.8 l8.8 -6.6 M111 137.8 l6.6 -4.4',
      role: 'ambient',
    },
    { d: 'M58.2 109.2 L67 118 L93.4 111.4 M67 118 L97.8 131.2', role: 'soft' },
    {
      d: 'M119.8 173 L128.6 162 L139.6 168.6 L135.2 177.4 ZM144 175.2 L150.6 168.6 L157.2 175.2 Z',
    },
    { d: 'M14.2 175.2 L18.6 166.4 L27.4 173 Z', role: 'soft' },
    { d: 'M111 178.5 h0.01 M130.8 184 h0.01 M150.6 181.8 h0.01', role: 'soft' },
    shadow(82.4, 181.8, 66),
  ],

  // Two of Togari's four hook-bladed knives lying side by side, the grips
  // in the record's tint, each blade's spine drawn with its thickness: he
  // waits for Hisoka in episode 10 and chapter 19. His name is anime-only.
  'togari': [
    {
      d: 'M13.3 118.8 L50.1 102.7 L53.6 110.7 L16.8 126.9 ZM146.7 164.8 L109.9 148.7 L106.5 156.8 L143.3 172.9 Z',
      role: 'accent',
    },
    {
      d: 'M24.8 116.5 l3.5 6.9 M36.3 111.9 l3.5 6.9 M135.2 160.2 l-3.4 6.9 M123.7 155.6 l-3.4 6.9',
      role: 'soft',
    },
    { d: 'M47.8 95.8 L57 116.5 M112.2 141.8 L103 162.5' },
    {
      d: 'M54.7 100.4 C75.4 86.6 107.6 77.4 126 86.6 Q139.8 93.5 137.5 111.9 C128.3 100.4 109.9 95.8 93.8 100.4 C80 103.9 68.5 109.6 57 111.9',
    },
    { d: 'M57 103.9 C77.7 91.2 107.6 83.1 123.7 91.2', role: 'soft' },
    {
      d: 'M105.3 146.4 C84.6 132.6 52.4 123.4 34 132.6 Q20.2 139.5 22.5 157.9 C31.7 146.4 50.1 141.8 66.2 146.4 C80 149.9 91.5 155.6 103 157.9',
    },
    { d: 'M103 149.9 C82.3 137.2 52.4 129.1 36.3 137.2', role: 'soft' },
    {
      d: 'M132.9 105 C123.7 98.1 107.6 95.8 93.8 101.6 M27.1 151 C36.3 146.4 50.1 144.1 63.9 147.5',
      role: 'soft',
    },
    {
      d: 'M107.6 98.1 l4.6 -5.7 M116.8 96.9 l4.6 -5.7 M54.7 143 l-4.6 -5.7 M45.5 143 l-4.6 -5.7',
      role: 'ambient',
    },
    shadow(80, 180.9, 69),
  ],

  // The windowless tower standing alone on its table of rock, the forest round
  // its foot, its courses ringed and its far side hatched. One trapdoor stands
  // open in the roof, in tint: episode 8 / chapter 14.
  'trick-tower': [
    {
      d: 'M8 172 L8 154 L12 138 L12 118 L24 111 L26.2 110.6 M40.2 107.8 L43.2 107.2 M64 105 L65.5 105 M94.5 105 L98 105 L99.9 105.3 M120 108 L123.7 108.8 M148 117.8 L150 119 L149 138 L153 152 L153 172',
    },
    {
      d: 'M12 118 L28 126 L48 124 L66 131 L90 127 L110 132 L132 126 L150 119 M65 12 C65 9.8 71.7 8 80 8 C88.3 8 95 9.8 95 12 C95 14.2 88.3 16 80 16 C71.7 16 65 14.2 65 12 Z',
    },
    {
      d: 'M28 130 L26 148 M28 156 V170 M48 128 V150 L46 164 M66 135 L68 152 M72 158 V170 M90 131 V150 L94 168 M110 136 L108 158 M132 130 L134 148 M130 156 V170',
      role: 'ambient',
    },
    {
      d: 'M26 117 C21.7 114.3 26.7 106.3 31 109 C31 103.7 41 103.7 41 109 C41.6 108.5 42.3 108.3 42.9 108.3 M47.8 111.5 C48.8 113.4 48.8 115.6 47 117',
      role: 'soft',
    },
    {
      d: 'M44 112 C39.7 109.3 44.7 101.3 49 104 C49 98.7 59 98.7 59 104 C61.3 102.3 64.1 103.8 65.5 106 M52 122 C47.7 119.3 52.7 111.3 57 114 C57 108.7 67 108.7 67 114 C70 111.7 73.9 115 74.4 118.3',
      role: 'soft',
    },
    {
      d: 'M97.7 112.8 C93.9 110 98.8 102.4 103 105 C103 99.7 113 99.7 113 105 C116.3 102.6 120.5 106.6 120.5 110',
      role: 'soft',
    },
    {
      d: 'M118 118 C113.7 115.3 118.7 107.3 123 110 C123 104.7 133 104.7 133 110 C135.7 108 139.2 110.5 140.2 113.4',
      role: 'soft',
    },
    {
      d: 'M135 120 C132.4 118.4 135.4 113.6 138 115.2 C138 112 144 112 144 115.2 C146.6 113.3 150.2 118.1 147.6 120',
      role: 'soft',
    },
    {
      d: 'M65 12 L65 111.3 M72.5 115.5 C74.7 115.8 77.2 116 79.7 116 M88.1 115.4 C92.1 114.8 95 113.7 95 112 L95 12',
    },
    {
      d: 'M65 34 C65 39.3 95 39.3 95 34 M65 56 C65 61.3 95 61.3 95 56 M65 78 C65 83.3 95 83.3 95 78 M65 100 C65 105.3 95 105.3 95 100',
      role: 'soft',
    },
    {
      d: 'M93 24 l-7 5 M93 35 l-7 5 M93 46 l-7 5 M93 57 l-7 5 M93 68 l-7 5 M93 79 l-7 5 M93 90 l-7 5 M93 101 l-7 5',
      role: 'ambient',
    },
    {
      d: 'M72 12 L79 9 L88 11.5 L82 15 Z M72 12 L74 1 L82 -2 L79 9',
      role: 'accent',
    },
    {
      d: 'M74 125 C69.7 122.3 74.7 114.3 79 117 C79 111.7 89 111.7 89 117 C89.9 116.4 90.8 116.2 91.7 116.3 M96.4 121.5 C96.6 122.8 96.2 124.1 95 125',
      role: 'soft',
    },
    {
      d: 'M92 122 C87.7 119.3 92.7 111.3 97 114 C97 108.7 107 108.7 107 114 C111.3 110.8 117.3 118.8 113 122',
      role: 'soft',
    },
    { d: 'M-2 172 H162', role: 'ambient' },
    shadow(80, 181, 62),
  ],
} satisfies Drawings
