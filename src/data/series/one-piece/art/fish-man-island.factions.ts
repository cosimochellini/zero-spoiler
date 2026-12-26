import type { Drawings } from '~/data/art/stroke'
import { circle, shadow } from '~/lib/svg/primitives'
/** The drawings of the groups Fish-Man Island’s characters add (#2015). */
export const fishManIslandFactionArt = {
  // The cross fleury the brothers wear on their shirts, large, on the front of
  // one. The wiki names the cross and the shirts and dates neither; both
  // captains open in episode 519 and chapter 602. The cut of the cross and of
  // the shirt, with its collar and folds, is ours.
  'caribou-pirates': [
    {
      d: 'M52 14 C40 20 24 26 14 34 C6 44 0 58 -4 74 M108 14 C120 20 136 26 146 34 C154 44 160 58 164 74',
    },
    { d: 'M52 14 C58 44 102 44 108 14 C92 6 68 6 52 14 Z' },
    {
      d: 'M47 17 C54 54 106 54 113 17 M56 20 C68 26 92 26 104 20',
      role: 'soft',
    },
    { d: 'M18 70 C22 108 22 150 16 204 M142 70 C138 108 138 150 144 204' },
    {
      d: 'M74 110 L74 92 C66.8 98 54.8 93.2 57.2 78.8 C62 84.8 68 83.6 70.4 78.8 C69.2 71.6 75.2 66.8 80 59.6 C84.8 66.8 90.8 71.6 89.6 78.8 C92 83.6 98 84.8 102.8 78.8 C105.2 93.2 93.2 98 86 92 L86 110 L104 110 C98 102.8 102.8 90.8 117.2 93.2 C111.2 98 112.4 104 117.2 106.4 C124.4 105.2 129.2 111.2 136.4 116 C129.2 120.8 124.4 126.8 117.2 125.6 C112.4 128 111.2 134 117.2 138.8 C102.8 141.2 98 129.2 104 122 L86 122 L86 140 C93.2 134 105.2 138.8 102.8 153.2 C98 147.2 92 148.4 89.6 153.2 C90.8 160.4 84.8 165.2 80 172.4 C75.2 165.2 69.2 160.4 70.4 153.2 C68 148.4 62 147.2 57.2 153.2 C54.8 138.8 66.8 134 74 140 L74 122 L56 122 C62 129.2 57.2 141.2 42.8 138.8 C48.8 134 47.6 128 42.8 125.6 C35.6 126.8 30.8 120.8 23.6 116 C30.8 111.2 35.6 105.2 42.8 106.4 C47.6 104 48.8 98 42.8 93.2 C57.2 90.8 62 102.8 56 110 L74 110 Z',
      role: 'accent',
    },
    { d: 'M80 70 V108 M80 124 V162 M34 116 H72 M88 116 H126', role: 'soft' },
    { d: 'M80 108 L88 116 L80 124 L72 116 Z' },
    {
      d: 'M22 176 C30 182 36 190 40 202 M138 176 C130 182 124 190 120 202 M24 84 C28 78 30 70 30 60 M136 84 C132 78 130 70 130 60',
      role: 'soft',
    },
    {
      d: 'M126 150 L139 137 M125 163 L139 149 M127 173 L139 161 M133 180 L140 173',
      role: 'ambient',
    },
  ],
  // The sea monster Hammond rides when he stops the crew. Chapter 607 has the
  // giraffe; the page of episode 527 has only “one of the sea-beasts”. The
  // pages give no more, so the rest is ours: the pose, the patches in the
  // crew’s colour, the mane with its ticks, the horns, the dash of a nostril
  // and the five bubbles. How it is built below the neck is not told, so it
  // rises out of the frame.
  'new-fish-man-pirates': [
    { d: 'M58 200 C58 160 62 120 72 82 M116 200 C112 160 108 124 110 88' },
    {
      d: 'M72 82 C62 86 44 90 30 88 C20 87 16 78 22 71 C32 62 48 54 62 44 C70 38 84 36 94 42 C106 48 112 66 110 88',
    },
    { d: 'M66 42 L60 20 M78 38 L78 16' },
    { d: `${circle(59.5, 15, 5)} ${circle(78, 11, 5)}` },
    {
      d: 'M92 42 C98 30 112 24 126 28 C122 42 110 50 99 47 M100 41 C106 36 112 33 118 32',
    },
    { d: 'M24 74 l5 2', role: 'soft' },
    {
      d: 'M74 98 L88 94 L92 108 L78 114 Z M98 90 L106 92 L106 106 L99 104 Z M70 124 L82 122 L86 138 L68 142 Z M94 116 L107 114 L109 132 L96 134 Z M66 154 L82 150 L84 168 L64 172 Z M92 146 L110 144 L112 162 L95 166 Z M64 184 L80 180 L82 200 M92 178 L112 176 M92 178 L94 200',
      role: 'accent',
    },
    {
      d: 'M110 62 C120 78 122 104 122 130 C122 156 126 180 132 200 M113 78 L120 76 M115 96 L122 95 M115 114 L122 114 M116 132 L122 132 M118 150 L123 150 M119 168 L125 168',
      role: 'soft',
    },
    {
      d: `${circle(28, 128, 6)} ${circle(40, 150, 4)} ${circle(
        24,
        168,
        9,
      )} ${circle(142, 72, 7)} ${circle(148, 104, 4)}`,
      role: 'ambient',
    },
  ],
  // The royal gondola that brings the princes to Mermaid Cove. Chapter 609 and
  // episode 528 give a large oarfish with a carriage built into it and oars
  // sticking out. The rest is ours: the crest on the fish’s head and the fin
  // along its back, the carriage’s roof, posts and windows, and how many oars
  // there are.
  'ryugu-kingdom': [
    {
      d: 'M152 62 C148 50 134 46 124 54 C114 64 116 86 108 98 C96 112 66 112 44 104 C26 98 10 102 -4 116 M152 62 L150 74 C144 76 140 80 138 90 C134 116 120 132 96 136 C70 140 48 130 32 128 C18 126 6 132 -4 144',
    },
    {
      d: 'M128 50 C120 40 116 28 118 14 M134 48 C130 36 130 22 134 8 M140 49 C142 38 146 28 152 20 M112 90 C104 84 104 72 108 62 L117 66 M44 104 C34 92 14 90 -4 100',
      role: 'accent',
    },
    { d: 'M138 52 C133 60 134 72 140 79', role: 'soft' },
    {
      d: 'M34 101 V66 M98 107 V66 M50 106 V84 C50 76 62 76 62 84 V109 M70 109 V84 C70 76 82 76 82 84 V109',
    },
    {
      d: 'M22 68 C32 60 42 46 66 34 C90 46 100 60 110 68 C84 76 48 76 22 68 Z M66 34 V26',
    },
    { d: circle(66, 21, 5) },
    { d: 'M66 34 C58 46 52 58 50 72 M66 34 C74 46 80 58 82 72', role: 'soft' },
    { d: 'M44 116 L10 158 M64 121 L32 166 M84 122 L56 170 M104 117 L80 168' },
    {
      d: 'M10 158 C2 162 -4 172 -2 180 C8 178 14 170 14 161 M32 166 C24 171 20 181 23 189 C32 186 37 177 36 169 M56 170 C48 176 45 186 49 193 C57 189 61 181 60 172 M80 168 C73 175 71 185 76 192 C83 187 86 178 84 170',
    },
    {
      d: 'M122 112 L131 98 M112 124 L124 108 M100 131 L110 121 M14 122 L20 113 M4 126 L10 117',
      role: 'ambient',
    },
  ],
  // The flag’s emblem. The wiki gives an oval skull with sharp teeth and no
  // jaw, over two cutlasses with their blades down, on the top sail and the
  // figurehead of the Flying Dutchman; the ship itself is its captain’s
  // drawing. The shape of the eye sockets, the nose and the hilts and the
  // number of teeth are ours.
  'flying-pirates': [
    {
      d: 'M58 118 C38 108 30 88 32 64 C34 36 54 14 80 14 C106 14 126 36 128 64 C130 88 122 108 102 118',
    },
    {
      d: 'M58 118 L62 136 L69 119 L75 141 L80 119 L85 141 L91 119 L98 136 L102 118',
      role: 'accent',
    },
    {
      d: 'M44 70 C46 58 64 58 70 72 C70 86 62 92 54 90 C46 88 42 80 44 70 Z M116 70 C114 58 96 58 90 72 C90 86 98 92 106 90 C114 88 118 80 116 70 Z',
    },
    { d: 'M80 88 L74 102 H86 Z' },
    { d: 'M33 48 L20 34 M40 38 L27 24 M127 48 L140 34 M120 38 L133 24' },
    { d: 'M12 44 C16 32 26 22 38 18 M148 44 C144 32 134 22 122 18' },
    { d: 'M20 34 L10 24 L17 17 L27 24 M140 34 L150 24 L143 17 L133 24' },
    {
      d: 'M106 121 C124 134 142 158 146 190 C136 188 130 180 120 172 C108 162 100 152 94 144 M54 121 C36 134 18 158 14 190 C24 188 30 180 40 172 C52 162 60 152 66 144',
    },
    {
      d: 'M105 132 C120 144 132 160 139 180 M55 132 C40 144 28 160 21 180',
      role: 'soft',
    },
    { d: 'M50 38 C56 30 64 25 72 23', role: 'soft' },
    {
      d: 'M112 96 L122 84 M108 106 L122 92 M106 113 L117 102',
      role: 'ambient',
    },
  ],
  // The flag: a solid disc in a thin ring, with ten flames round it that lean
  // and hook, large and small. The disc is hatched, as nothing here is filled.
  // The pole and the folds of the cloth are ours.
  'sun-pirates': [
    { d: 'M20 12 V192 M26 12 V192' },
    { d: circle(23, 7, 5) },
    {
      d: 'M26 24 C48 14 68 34 92 26 C112 20 130 16 152 24 C146 58 146 98 152 132 C130 124 112 128 92 134 C68 142 48 122 26 132',
    },
    {
      d: 'M74 78 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M68 78 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0 M82.6 54.6 C76.9 41.7 80.2 22.3 105.4 35 C91.9 33.2 88.6 45.6 92.6 54.4 M98.1 56.2 C99.2 48.7 108.5 42.6 116.6 56.5 C111.9 52.4 105.9 55.9 106.1 62.3 M108.1 64.9 C117.2 56 134.7 53.2 132.1 78.4 C129.4 66.9 117.8 67.7 111.7 74.2 M111.9 80.1 C119.8 78.6 129.4 85.3 118.5 98.2 C120.9 92 115.1 87.3 109 89.6 M106.7 93.1 C119.1 99.8 128.4 117 100.8 122.6 C112.5 115.7 107.5 103.9 98.9 99.4 M92.6 101.6 C96.4 109.2 92.5 120.9 76.5 113.5 C83.6 114.2 86.5 106.9 82.6 101.4 M79.4 100.4 C77.2 113.4 64.3 126.5 51.2 103.7 C60.6 111.9 69.7 104.1 71 95 M67.4 90.4 C62.7 95.7 52.2 95.5 53.1 80.1 C54.6 85.7 61.1 86.2 64.2 80.9 M64 76.7 C50 78.7 32.3 70.2 51.4 49.4 C46 61.9 57 68.5 66.6 67.1 M70.2 61.9 C62.5 58.1 58.6 46.5 75.9 42.8 C69.8 46.4 71.8 54 78.2 56.1',
      role: 'accent',
    },
    {
      d: 'M75.5 79.5 L89.5 65.5 M77.5 84.5 L94.5 67.5 M81 88 L98 71 M85.5 90.5 L100.5 75.5',
      role: 'ambient',
    },
    {
      d: 'M37 30 C33 62 33 96 37 122 M141 28 C137 60 137 94 141 120',
      role: 'soft',
    },
    { d: 'M20 30 H26 M20 126 H26', role: 'soft' },
    shadow(23, 194, 18),
  ],
} satisfies Drawings
