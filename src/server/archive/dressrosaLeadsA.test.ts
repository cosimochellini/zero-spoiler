import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Every story of the Punk Hazard leads and the Donquixote family officers
// (#2135, part A), pinned to the episode and chapter that tell it, so no gate
// moves without a failing test.
const STORIES = [
  { owner: 'caesar-clown', en: 'Two initials', episode: 588, chapter: 663 },
  {
    owner: 'caesar-clown',
    en: 'Experiments never fail',
    episode: 589,
    chapter: 664,
  },
  { owner: 'caesar-clown', en: 'Out of air', episode: 597, chapter: 671 },
  {
    owner: 'caesar-clown',
    en: 'Joker’s real name',
    episode: 599,
    chapter: 673,
  },
  { owner: 'caesar-clown', en: 'Law’s heart', episode: 601, chapter: 675 },
  { owner: 'caesar-clown', en: 'Guinea pigs', episode: 617, chapter: 691 },
  {
    owner: 'caesar-clown',
    en: 'Caesar goes through the gate',
    episode: 618,
    chapter: 692,
  },
  { owner: 'caesar-clown', en: 'The wrong heart', episode: 620, chapter: 694 },
  {
    owner: 'caesar-clown',
    en: 'Handcuffs round the neck',
    episode: 621,
    chapter: 695,
  },
  {
    owner: 'caesar-clown',
    en: 'The price of Caesar',
    episode: 625,
    chapter: 697,
  },
  { owner: 'caesar-clown', en: 'Back on board', episode: 655, chapter: 724 },
  {
    owner: 'caesar-clown',
    en: 'Off to meet a woman',
    episode: 764,
    chapter: 813,
  },
  { owner: 'caesar-clown', en: 'Big Mom’s money', episode: 795, chapter: 834 },
  {
    owner: 'caesar-clown',
    en: 'His heart returned',
    episode: 843,
    chapter: 872,
  },
  { owner: 'monet', en: 'The assistant', episode: 587, chapter: 664 },
  { owner: 'monet', en: 'Notes on Law', episode: 592, chapter: 666 },
  { owner: 'monet', en: 'Joker’s real name', episode: 599, chapter: 673 },
  { owner: 'monet', en: 'The Biscuits Room', episode: 612, chapter: 686 },
  { owner: 'monet', en: 'The snow woman', episode: 613, chapter: 687 },
  { owner: 'monet', en: 'The last call', episode: 619, chapter: 693 },
  { owner: 'monet', en: 'The wrong heart', episode: 620, chapter: 694 },
  { owner: 'vergo', en: 'An old acquaintance', episode: 598, chapter: 672 },
  { owner: 'vergo', en: 'Joker’s real name', episode: 599, chapter: 673 },
  { owner: 'vergo', en: 'The commander', episode: 606, chapter: 680 },
  { owner: 'vergo', en: 'In pieces', episode: 620, chapter: 694 },
  {
    owner: 'vergo',
    en: 'Doflamingo on Punk Hazard',
    episode: 624,
    chapter: 698,
  },
  { owner: 'vergo', en: 'The letter', episode: 705, chapter: 768 },
  {
    owner: 'donquixote-rosinante',
    en: 'The mute who could talk',
    episode: 704,
    chapter: 768,
  },
  {
    owner: 'donquixote-rosinante',
    en: 'The letter',
    episode: 705,
    chapter: 768,
  },
  {
    owner: 'donquixote-rosinante',
    en: 'The chest and Corazon’s smile',
    episode: 706,
    chapter: 768,
  },
  { owner: 'kinemon', en: 'Foxfire', episode: 598, chapter: 672 },
  { owner: 'kinemon', en: 'Turned to stone', episode: 618, chapter: 692 },
  { owner: 'kinemon', en: 'Father and son', episode: 622, chapter: 696 },
  {
    owner: 'kinemon',
    en: 'A friend in the scrap heap',
    episode: 691,
    chapter: 755,
  },
  { owner: 'kinemon', en: 'Never handed over', episode: 768, chapter: 817 },
  { owner: 'kinemon', en: 'Ask it yourself', episode: 771, chapter: 819 },
  {
    owner: 'kinemon',
    en: 'The girl left in the fire',
    episode: 910,
    chapter: 920,
  },
  { owner: 'kinemon', en: 'The ghost story', episode: 927, chapter: 932 },
  { owner: 'kinemon', en: 'The Mountain God', episode: 961, chapter: 961 },
  { owner: 'kinemon', en: 'The spy', episode: 977, chapter: 974 },
  { owner: 'kinemon', en: 'Sunacchi', episode: 995, chapter: 986 },
  { owner: 'kinemon', en: 'Her left arm', episode: 1006, chapter: 994 },
  { owner: 'kinemon', en: 'Oden’s face', episode: 1035, chapter: 1014 },
  { owner: 'kinemon', en: 'Call me father', episode: 1036, chapter: 1015 },
  {
    owner: 'kinemon',
    en: 'A flag for the shogun',
    episode: 1085,
    chapter: 1057,
  },
  { owner: 'momonosuke', en: 'The secret room', episode: 609, chapter: 685 },
  {
    owner: 'momonosuke',
    en: 'Ten days without food',
    episode: 611,
    chapter: 692,
  },
  {
    owner: 'momonosuke',
    en: 'The dragon on the cart',
    episode: 620,
    chapter: 694,
  },
  { owner: 'momonosuke', en: 'Father and son', episode: 622, chapter: 696 },
  { owner: 'momonosuke', en: 'Never handed over', episode: 768, chapter: 817 },
  { owner: 'momonosuke', en: 'Ask it yourself', episode: 771, chapter: 819 },
  { owner: 'momonosuke', en: 'Just this once', episode: 774, chapter: 821 },
  {
    owner: 'momonosuke',
    en: 'The girl left in the fire',
    episode: 910,
    chapter: 920,
  },
  { owner: 'momonosuke', en: 'The spy', episode: 977, chapter: 974 },
  { owner: 'momonosuke', en: 'His true name', episode: 995, chapter: 986 },
  { owner: 'momonosuke', en: 'The chains break', episode: 998, chapter: 988 },
  { owner: 'momonosuke', en: 'Call me father', episode: 1036, chapter: 1015 },
  {
    owner: 'momonosuke',
    en: 'Twenty years older',
    episode: 1047,
    chapter: 1023,
  },
  { owner: 'momonosuke', en: 'The bite', episode: 1050, chapter: 1026 },
  {
    owner: 'momonosuke',
    en: 'Onigashima comes down',
    episode: 1077,
    chapter: 1049,
  },
  { owner: 'momonosuke', en: 'The new shogun', episode: 1078, chapter: 1051 },
  { owner: 'momonosuke', en: 'Dragon fire', episode: 1082, chapter: 1055 },
  {
    owner: 'momonosuke',
    en: 'A flag for the shogun',
    episode: 1085,
    chapter: 1057,
  },
  { owner: 'diamante', en: 'The colosseum’s hero', episode: 633, chapter: 709 },
  {
    owner: 'diamante',
    en: 'Left is where the swords are not',
    episode: 652,
    chapter: 722,
  },
  { owner: 'diamante', en: 'In a single night', episode: 660, chapter: 728 },
  { owner: 'diamante', en: 'A blunt sword', episode: 672, chapter: 739 },
  {
    owner: 'diamante',
    en: 'The man who shot her mother',
    episode: 676,
    chapter: 742,
  },
  { owner: 'diamante', en: 'Scarlett’s grave', episode: 717, chapter: 777 },
  {
    owner: 'diamante',
    en: 'Seastone for the family',
    episode: 735,
    chapter: 792,
  },
  {
    owner: 'pica',
    en: 'Left is where the swords are not',
    episode: 652,
    chapter: 722,
  },
  { owner: 'pica', en: 'In a single night', episode: 660, chapter: 728 },
  { owner: 'pica', en: 'Walls that move', episode: 670, chapter: 740 },
  { owner: 'pica', en: 'Out of the palace', episode: 680, chapter: 745 },
  { owner: 'pica', en: 'A high voice', episode: 683, chapter: 747 },
  { owner: 'pica', en: 'The old king', episode: 718, chapter: 777 },
  { owner: 'pica', en: 'The stone giant', episode: 719, chapter: 778 },
  { owner: 'pica', en: 'Seastone for the family', episode: 735, chapter: 792 },
  { owner: 'sugar', en: 'A girl to beat', episode: 663, chapter: 731 },
  { owner: 'sugar', en: 'The underground port', episode: 664, chapter: 732 },
  { owner: 'sugar', en: 'A contract never signed', episode: 669, chapter: 737 },
  {
    owner: 'sugar',
    en: 'A ship through the tower',
    episode: 672,
    chapter: 739,
  },
  { owner: 'sugar', en: 'The toy that got away', episode: 676, chapter: 742 },
  {
    owner: 'sugar',
    en: 'The toys turn human again',
    episode: 677,
    chapter: 743,
  },
  { owner: 'sugar', en: 'A shot into the palace', episode: 697, chapter: 758 },
  { owner: 'sugar', en: 'Seastone for the family', episode: 735, chapter: 792 },
  { owner: 'trebol', en: 'From the ceiling', episode: 632, chapter: 708 },
  {
    owner: 'trebol',
    en: 'Left is where the swords are not',
    episode: 652,
    chapter: 722,
  },
  { owner: 'trebol', en: 'In a single night', episode: 660, chapter: 728 },
  { owner: 'trebol', en: 'The underground port', episode: 664, chapter: 732 },
  {
    owner: 'trebol',
    en: 'A contract never signed',
    episode: 669,
    chapter: 737,
  },
  {
    owner: 'trebol',
    en: 'A ship through the tower',
    episode: 672,
    chapter: 739,
  },
  {
    owner: 'trebol',
    en: 'The toys turn human again',
    episode: 677,
    chapter: 743,
  },
  { owner: 'trebol', en: 'Holding Law down', episode: 699, chapter: 760 },
  { owner: 'trebol', en: 'Thirty years of family', episode: 724, chapter: 782 },
  {
    owner: 'trebol',
    en: 'Seastone for the family',
    episode: 735,
    chapter: 792,
  },
]

describe('the Punk Hazard and Donquixote family chronicles', () => {
  it.each(STORIES)(
    'opens $owner’s “$en” at episode $episode and chapter $chapter',
    ({ chapter, en, episode, owner }) => {
      const story = archive
        .datedOf(recordIn(archive, owner), 'chronicle')
        .find(({ value }) => value.title.en === en)
      expect(story?.gate).toStrictEqual({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )

  it.each([...new Set(STORIES.map(({ owner }) => owner))])(
    'lists every story $0 holds',
    (owner) => {
      expect(
        archive
          .datedOf(recordIn(archive, owner), 'chronicle')
          .map(({ value }) => value.title.en),
      ).toStrictEqual(
        STORIES.filter((story) => story.owner === owner).map(({ en }) => en),
      )
    },
  )
})

// Every status step the group holds, each told by a story at its own pair
// (#2135, #1554): held by an enemy is `captured`, freed is `alive` again.
type Step = [value: string, episode: number, chapter: number]

const STATUSES: [owner: string, steps: Step[]][] = [
  [
    'caesar-clown',
    [
      ['alive', 588, 664],
      ['captured', 621, 695],
      ['alive', 843, 872],
    ],
  ],
  [
    'monet',
    [
      ['alive', 587, 664],
      ['deceased', 620, 694],
    ],
  ],
  [
    'vergo',
    [
      ['alive', 598, 673],
      ['deceased', 624, 698],
    ],
  ],
  [
    'momonosuke',
    [
      ['alive', 609, 685],
      ['captured', 977, 974],
      ['alive', 998, 988],
    ],
  ],
  [
    'diamante',
    [
      ['alive', 633, 709],
      ['imprisoned', 735, 792],
    ],
  ],
  [
    'pica',
    [
      ['alive', 652, 742],
      ['imprisoned', 735, 792],
    ],
  ],
  [
    'sugar',
    [
      ['alive', 663, 742],
      ['imprisoned', 735, 792],
    ],
  ],
  [
    'trebol',
    [
      ['alive', 632, 708],
      ['imprisoned', 735, 792],
    ],
  ],
]

// The affiliation steps this group pins or adds: Caesar passes from Law to
// Bege at Zou (764/813), and Kin’emon’s and Momonosuke’s steps sit at the
// chapters their stories tell (927/932, 620/694).
const AFFILIATIONS: [owner: string, steps: Step[]][] = [
  [
    'caesar-clown',
    [
      ['Punk Hazard, master of the laboratory', 588, 664],
      [
        'Punk Hazard, master of the laboratory; Doflamingo’s employee',
        599,
        673,
      ],
      ['Law’s hostage', 625, 700],
      ['Capone Bege’s prisoner', 764, 813],
      ['Big Mom’s prisoner', 795, 837],
    ],
  ],
  [
    'kinemon',
    [
      ['Samurai of Wano, in search of his son', 598, 673],
      ['Nine Red Scabbards', 927, 932],
    ],
  ],
  [
    'momonosuke',
    [
      ['Kin’emon’s son, so he says', 620, 694],
      ['Kozuki Momonosuke, heir of Wano', 768, 817],
    ],
  ],
]

describe('the Punk Hazard and Donquixote family steps', () => {
  it.each(STATUSES)(
    'pins every status step $0 holds, in order',
    (owner, steps) => {
      const pinned = archive
        .datedOf(recordIn(archive, owner), 'status')
        .map(({ gate, value }) => [
          value,
          gate.revealedAtEpisode,
          gate.revealedAtChapter,
        ])
      expect(pinned).toStrictEqual(steps)
    },
  )

  it.each(AFFILIATIONS)(
    'pins every affiliation step $0 holds, in order',
    (owner, steps) => {
      const pinned = archive
        .datedOf(recordIn(archive, owner), 'affiliation')
        .map(({ gate, value }) => [
          value.en,
          gate.revealedAtEpisode,
          gate.revealedAtChapter,
        ])
      expect(pinned).toStrictEqual(steps)
    },
  )
})
