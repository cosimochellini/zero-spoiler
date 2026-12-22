import { describe, expect, it } from 'vitest'

import { readerFor } from '~/server/archive/reader.server'
import { bookmarkAt, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Every story of the Dressrosa saga's leads and seat holders (#2135): the
// Punk Hazard leads and the Donquixote family officers (part A), then the
// colosseum fighters, the Riku family, the Marines and Koala (part B), pinned
// to the episode and chapter that tell it, so no gate moves without a failing
// test.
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
  // Part B (#2135): the colosseum, the Riku family, the Marines and Koala.
  { owner: 'koala', en: 'The sun over the mark', episode: 541, chapter: 626 },
  { owner: 'koala', en: 'Home again', episode: 543, chapter: 626 },
  { owner: 'koala', en: 'Revolutionary', episode: 663, chapter: 731 },
  { owner: 'koala', en: 'Sabo’s clothes', episode: 679, chapter: 744 },
  { owner: 'koala', en: 'The list', episode: 735, chapter: 792 },
  { owner: 'koala', en: 'Three days asleep', episode: 738, chapter: 794 },
  { owner: 'koala', en: 'A rare metal', episode: 752, chapter: 803 },
  {
    owner: 'rebecca',
    en: 'The champion nobody knows',
    episode: 634,
    chapter: 706,
  },
  { owner: 'rebecca', en: 'A warrior in tears', episode: 641, chapter: 711 },
  {
    owner: 'rebecca',
    en: 'Lunch with the convicts',
    episode: 650,
    chapter: 720,
  },
  { owner: 'rebecca', en: 'Into the ring', episode: 651, chapter: 721 },
  { owner: 'rebecca', en: 'The only one standing', episode: 666, chapter: 734 },
  {
    owner: 'rebecca',
    en: 'The man who shot her mother',
    episode: 676,
    chapter: 742,
  },
  { owner: 'rebecca', en: 'Not the same Lucy', episode: 679, chapter: 744 },
  { owner: 'rebecca', en: 'The soldier was him', episode: 681, chapter: 746 },
  { owner: 'rebecca', en: 'His real name', episode: 696, chapter: 758 },
  { owner: 'rebecca', en: 'Made to strike', episode: 732, chapter: 789 },
  { owner: 'rebecca', en: 'A princess’s dress', episode: 740, chapter: 796 },
  { owner: 'rebecca', en: 'Only one father', episode: 742, chapter: 797 },
  { owner: 'kyros', en: 'Three thousand wins', episode: 675, chapter: 742 },
  { owner: 'kyros', en: 'One leg', episode: 676, chapter: 742 },
  { owner: 'kyros', en: 'Kyros returns', episode: 677, chapter: 743 },
  { owner: 'kyros', en: 'One rider too many', episode: 690, chapter: 753 },
  { owner: 'kyros', en: 'Clean hands', episode: 717, chapter: 777 },
  { owner: 'kyros', en: 'Mission accomplished', episode: 736, chapter: 793 },
  {
    owner: 'kyros',
    en: 'The lie about the prince',
    episode: 740,
    chapter: 796,
  },
  { owner: 'kyros', en: 'Bare hands', episode: 745, chapter: 800 },
  { owner: 'viola', en: 'The assassin', episode: 640, chapter: 712 },
  { owner: 'viola', en: 'A map for Sanji', episode: 643, chapter: 713 },
  { owner: 'viola', en: 'The screen', episode: 656, chapter: 725 },
  { owner: 'viola', en: 'The king’s daughter', episode: 660, chapter: 728 },
  { owner: 'viola', en: 'The secret passage', episode: 667, chapter: 735 },
  { owner: 'viola', en: 'Trusting pirates', episode: 686, chapter: 750 },
  { owner: 'viola', en: 'Usopp’s eyes', episode: 697, chapter: 758 },
  { owner: 'viola', en: 'Facing Doflamingo', episode: 731, chapter: 789 },
  { owner: 'viola', en: 'Close your eyes', episode: 732, chapter: 789 },
  { owner: 'viola', en: 'Like her sister', episode: 742, chapter: 797 },
  {
    owner: 'riku-doldo-iii',
    en: 'Ricky takes off his helmet',
    episode: 659,
    chapter: 727,
  },
  {
    owner: 'riku-doldo-iii',
    en: 'Out of the chains',
    episode: 679,
    chapter: 744,
  },
  {
    owner: 'riku-doldo-iii',
    en: 'Tied up by the mob',
    episode: 697,
    chapter: 758,
  },
  { owner: 'riku-doldo-iii', en: 'The same bet', episode: 699, chapter: 760 },
  {
    owner: 'riku-doldo-iii',
    en: 'No return to the throne',
    episode: 719,
    chapter: 778,
  },
  { owner: 'riku-doldo-iii', en: 'Keep running', episode: 727, chapter: 785 },
  {
    owner: 'riku-doldo-iii',
    en: 'The admiral on his knees',
    episode: 735,
    chapter: 792,
  },
  { owner: 'riku-doldo-iii', en: 'King again', episode: 740, chapter: 796 },
  { owner: 'cavendish', en: 'A weight limit', episode: 633, chapter: 708 },
  { owner: 'cavendish', en: 'His prey', episode: 637, chapter: 708 },
  {
    owner: 'cavendish',
    en: 'Those who do not fight',
    episode: 652,
    chapter: 722,
  },
  {
    owner: 'cavendish',
    en: 'Out of the tournament',
    episode: 667,
    chapter: 735,
  },
  {
    owner: 'cavendish',
    en: 'A contract never signed',
    episode: 669,
    chapter: 737,
  },
  { owner: 'cavendish', en: 'Human again', episode: 677, chapter: 743 },
  { owner: 'cavendish', en: 'Law’s hat', episode: 684, chapter: 748 },
  { owner: 'cavendish', en: 'Two in one body', episode: 713, chapter: 773 },
  { owner: 'cavendish', en: 'Guarding Law', episode: 725, chapter: 783 },
  {
    owner: 'cavendish',
    en: 'Each on his own course',
    episode: 746,
    chapter: 801,
  },
  { owner: 'bartolomeo', en: 'To hell', episode: 635, chapter: 706 },
  { owner: 'bartolomeo', en: 'Block B', episode: 638, chapter: 709 },
  { owner: 'bartolomeo', en: 'Since Loguetown', episode: 650, chapter: 720 },
  { owner: 'bartolomeo', en: 'A fruit for Luffy', episode: 663, chapter: 731 },
  {
    owner: 'bartolomeo',
    en: 'Barriers against the mob',
    episode: 681,
    chapter: 746,
  },
  {
    owner: 'bartolomeo',
    en: 'A staircase to the fourth level',
    episode: 695,
    chapter: 757,
  },
  { owner: 'bartolomeo', en: 'Shut in a barrier', episode: 714, chapter: 774 },
  {
    owner: 'bartolomeo',
    en: 'Pushing back the cage',
    episode: 732,
    chapter: 789,
  },
  { owner: 'bartolomeo', en: 'Seven cups of sake', episode: 745, chapter: 800 },
  { owner: 'bartolomeo', en: 'One shot', episode: 1156, chapter: 1126 },
  { owner: 'issho', en: 'The blind gambler', episode: 634, chapter: 706 },
  { owner: 'issho', en: 'A meteor on Green Bit', episode: 643, chapter: 713 },
  { owner: 'issho', en: 'A ship in the sky', episode: 655, chapter: 724 },
  { owner: 'issho', en: 'Fujitora’s justice', episode: 667, chapter: 735 },
  { owner: 'issho', en: 'Playing God', episode: 682, chapter: 747 },
  { owner: 'issho', en: 'Riku’s bet', episode: 699, chapter: 760 },
  { owner: 'issho', en: 'Against the strings', episode: 731, chapter: 788 },
  {
    owner: 'issho',
    en: 'Not the Marines’ victory',
    episode: 736,
    chapter: 793,
  },
  { owner: 'issho', en: 'The die', episode: 740, chapter: 796 },
  { owner: 'issho', en: 'What the crowd whispers', episode: 744, chapter: 799 },
  { owner: 'maynard', en: 'One question too many', episode: 634, chapter: 708 },
  { owner: 'maynard', en: 'No answer', episode: 647, chapter: 717 },
  { owner: 'maynard', en: 'Maynard’s report', episode: 682, chapter: 747 },
  { owner: 'maynard', en: 'Order in Primula', episode: 700, chapter: 761 },
  { owner: 'maynard', en: 'The broadcast', episode: 738, chapter: 795 },
  { owner: 'maynard', en: 'Troops on the ground', episode: 741, chapter: 797 },
  { owner: 'bastille', en: 'Nobody comes out', episode: 647, chapter: 717 },
  { owner: 'bastille', en: 'Lucy is Luffy', episode: 661, chapter: 729 },
  { owner: 'bastille', en: 'The other Cavendish', episode: 666, chapter: 734 },
  { owner: 'bastille', en: 'The mask', episode: 687, chapter: 751 },
  { owner: 'bastille', en: 'The password', episode: 741, chapter: 797 },
]

describe('the Dressrosa leads’ chronicles', () => {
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
  ['koala', [['alive', 541, 626]]],
  [
    'rebecca',
    [
      ['alive', 634, 709],
      ['imprisoned', 650, 720],
      ['alive', 679, 744],
    ],
  ],
  ['kyros', [['alive', 675, 742]]],
  [
    'viola',
    [
      ['alive', 640, 712],
      ['captured', 731, 789],
      ['alive', 732, 789],
    ],
  ],
  [
    'riku-doldo-iii',
    [
      ['captured', 659, 727],
      ['alive', 679, 744],
      ['captured', 697, 758],
      ['alive', 699, 760],
    ],
  ],
  [
    'cavendish',
    [
      ['alive', 633, 709],
      ['captured', 669, 737],
      ['alive', 677, 743],
    ],
  ],
  ['bartolomeo', [['alive', 635, 711]]],
  ['issho', [['alive', 634, 709]]],
  ['maynard', [['alive', 634, 709]]],
  ['bastille', [['alive', 647, 717]]],
]

// The affiliation steps these leads pin or add: Caesar passes from Law to
// Bege at Zou (764/813), and Kin’emon’s and Momonosuke’s steps sit at the
// chapters their stories tell (927/932, 620/694). Part B pins every
// affiliation step of its ten; Issho’s rank (634/706) and Maynard’s cover
// (634/708) sit at their record pairs, where their stories tell them.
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
  [
    'koala',
    [
      ['Former slave, aboard the Sun Pirates’ ship', 541, 626],
      ['Revolutionary Army, assistant Fish-Man Karate instructor', 663, 731],
    ],
  ],
  [
    'rebecca',
    [
      ['Colosseum gladiator of Dressrosa', 634, 709],
      ['Riku royal family, princess', 740, 796],
      ['Riku royal family', 742, 797],
    ],
  ],
  [
    'kyros',
    [
      [
        'Riku royal family, former army commander; once the colosseum’s undefeated champion',
        675,
        742,
      ],
    ],
  ],
  [
    'viola',
    [
      ['Donquixote Pirates, Violet', 640, 712],
      ['Riku royal family, princess', 660, 728],
      ['Riku royal family, crown princess', 742, 797],
    ],
  ],
  [
    'riku-doldo-iii',
    [
      ['Former king of Dressrosa, deposed', 659, 727],
      ['King of Dressrosa, restored', 740, 796],
    ],
  ],
  [
    'cavendish',
    [
      ['Beautiful Pirates, captain', 634, 709],
      ['Straw Hat Grand Fleet', 745, 800],
    ],
  ],
  [
    'bartolomeo',
    [
      ['Barto Club, captain', 636, 712],
      ['Straw Hat Grand Fleet; Barto Club', 745, 800],
    ],
  ],
  ['issho', [['Marines, admiral', 634, 706]]],
  [
    'maynard',
    [['Marines, vice admiral, undercover in the colosseum', 634, 708]],
  ],
  ['bastille', [['Marines, vice admiral', 647, 717]]],
]

describe('the Dressrosa leads’ steps', () => {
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

  it('names Fujitora at the admiral’s record pair, where chapter 705 shows him', () => {
    const pinned = archive
      .datedOf(recordIn(archive, 'issho'), 'epithet')
      .map(({ gate, value }) => [
        value.en,
        gate.revealedAtEpisode,
        gate.revealedAtChapter,
      ])
    expect(pinned).toStrictEqual([['Fujitora', 634, 706]])
  })

  // Viola's hold and her release share chapter 789 (#2135): an episode
  // reader at 731 sees her captured, a chapter reader at 789 already sees
  // her free, so the two entries must stay in this order.
  it.each([
    ['episode', 730, 'alive'],
    ['episode', 731, 'captured'],
    ['episode', 732, 'alive'],
    ['chapter', 788, 'alive'],
    ['chapter', 789, 'alive'],
  ])('shows Viola as of %s %i: %s', (unit, count, status) => {
    const reader = readerFor(archive, bookmarkAt(unit, count), 'en')
    const shown = archive.latestOf(reader, recordIn(archive, 'viola'), 'status')

    expect(shown).toBe(status)
  })
})
