import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Every story of the Summit War leads and seat holders (#2131): the Sabaody
// rookies, Camie, Shakky, Charloss, Sentomaru, Ivankov and Momonga, then the
// second half, pinned to the episode and chapter that tell it, so no gate
// moves without a failing test.
const STORIES = [
  {
    owner: 'camie',
    en: 'Spat out by a sea rabbit',
    episode: 386,
    chapter: 493,
  },
  {
    owner: 'camie',
    en: 'A ride on the Ferris wheel',
    episode: 393,
    chapter: 499,
  },
  { owner: 'camie', en: 'The collar', episode: 398, chapter: 504 },
  { owner: 'camie', en: 'Mermaid Cove', episode: 529, chapter: 608 },
  {
    owner: 'shakky',
    en: 'An old friend of Hatchan’s',
    episode: 392,
    chapter: 498,
  },
  { owner: 'shakky', en: 'Shakky’s hunch', episode: 507, chapter: 591 },
  { owner: 'shakky', en: 'Back at the ship', episode: 520, chapter: 600 },
  {
    owner: 'saint-charloss',
    en: 'Five hundred million',
    episode: 396,
    chapter: 502,
  },
  {
    owner: 'saint-charloss',
    en: 'A princess for a pet',
    episode: 886,
    chapter: 907,
  },
  { owner: 'saint-charloss', en: 'Flattened', episode: 1118, chapter: 1084 },
  { owner: 'eustass-kid', en: 'Eleven rookies', episode: 392, chapter: 498 },
  {
    owner: 'eustass-kid',
    en: 'No mercy next time',
    episode: 399,
    chapter: 505,
  },
  { owner: 'eustass-kid', en: 'Sixteen strokes', episode: 511, chapter: 594 },
  { owner: 'eustass-kid', en: 'Three crews', episode: 603, chapter: 677 },
  {
    owner: 'eustass-kid',
    en: 'A man falls from the sky',
    episode: 739,
    chapter: 795,
  },
  { owner: 'eustass-kid', en: 'Kaido’s prisoner', episode: 779, chapter: 824 },
  {
    owner: 'eustass-kid',
    en: 'A dumpling for five blocks',
    episode: 918,
    chapter: 926,
  },
  { owner: 'eustass-kid', en: 'Cell neighbours', episode: 929, chapter: 934 },
  { owner: 'eustass-kid', en: 'Caught again', episode: 942, chapter: 944 },
  { owner: 'eustass-kid', en: 'Under the water', episode: 943, chapter: 944 },
  { owner: 'eustass-kid', en: 'No alliance', episode: 950, chapter: 950 },
  { owner: 'eustass-kid', en: 'Apoo’s betrayal', episode: 955, chapter: 954 },
  { owner: 'eustass-kid', en: 'A score with Apoo', episode: 987, chapter: 981 },
  {
    owner: 'eustass-kid',
    en: 'Splitting the Emperors',
    episode: 1026,
    chapter: 1009,
  },
  { owner: 'eustass-kid', en: 'Awakened', episode: 1056, chapter: 1031 },
  {
    owner: 'eustass-kid',
    en: 'Kid and Law bring her down',
    episode: 1067,
    chapter: 1040,
  },
  { owner: 'eustass-kid', en: 'Three billion', episode: 1080, chapter: 1053 },
  {
    owner: 'eustass-kid',
    en: 'The man with the burn',
    episode: 1083,
    chapter: 1056,
  },
  { owner: 'eustass-kid', en: 'A single blow', episode: 1112, chapter: 1079 },
  { owner: 'killer', en: 'Eleven rookies', episode: 392, chapter: 498 },
  { owner: 'killer', en: 'No mercy next time', episode: 399, chapter: 505 },
  { owner: 'killer', en: 'Sixteen strokes', episode: 511, chapter: 594 },
  { owner: 'killer', en: 'Three crews', episode: 603, chapter: 677 },
  {
    owner: 'killer',
    en: 'A man falls from the sky',
    episode: 739,
    chapter: 795,
  },
  { owner: 'killer', en: 'Caught again', episode: 942, chapter: 944 },
  { owner: 'killer', en: 'Under the water', episode: 943, chapter: 944 },
  { owner: 'killer', en: 'No alliance', episode: 950, chapter: 950 },
  { owner: 'killer', en: 'Apoo’s betrayal', episode: 955, chapter: 954 },
  { owner: 'killer', en: 'A score with Apoo', episode: 987, chapter: 981 },
  { owner: 'killer', en: 'Ninety-two per cent', episode: 1028, chapter: 1011 },
  { owner: 'killer', en: 'The last doll', episode: 1054, chapter: 1029 },
  { owner: 'killer', en: 'Three billion', episode: 1080, chapter: 1053 },
  {
    owner: 'killer',
    en: 'The man with the burn',
    episode: 1083,
    chapter: 1056,
  },
  { owner: 'killer', en: 'A single blow', episode: 1112, chapter: 1079 },
  { owner: 'basil-hawkins', en: 'Eleven rookies', episode: 392, chapter: 498 },
  {
    owner: 'basil-hawkins',
    en: 'An admiral on the island',
    episode: 401,
    chapter: 508,
  },
  {
    owner: 'basil-hawkins',
    en: 'One admiral against four',
    episode: 402,
    chapter: 510,
  },
  { owner: 'basil-hawkins', en: 'Three crews', episode: 603, chapter: 677 },
  {
    owner: 'basil-hawkins',
    en: 'A man falls from the sky',
    episode: 739,
    chapter: 795,
  },
  {
    owner: 'basil-hawkins',
    en: 'Nineteen per cent',
    episode: 898,
    chapter: 913,
  },
  {
    owner: 'basil-hawkins',
    en: 'Hunting the soba seller',
    episode: 923,
    chapter: 929,
  },
  {
    owner: 'basil-hawkins',
    en: 'A raid on the bathhouse',
    episode: 932,
    chapter: 936,
  },
  { owner: 'basil-hawkins', en: 'Law’s price', episode: 951, chapter: 951 },
  { owner: 'basil-hawkins', en: 'Apoo’s betrayal', episode: 955, chapter: 954 },
  { owner: 'basil-hawkins', en: 'The traitor', episode: 1001, chapter: 990 },
  {
    owner: 'basil-hawkins',
    en: 'Ninety-two per cent',
    episode: 1028,
    chapter: 1011,
  },
  { owner: 'basil-hawkins', en: 'The last doll', episode: 1054, chapter: 1029 },
  {
    owner: 'basil-hawkins',
    en: 'Who had one per cent',
    episode: 1079,
    chapter: 1052,
  },
  {
    owner: 'scratchmen-apoo',
    en: 'Eleven rookies',
    episode: 392,
    chapter: 498,
  },
  {
    owner: 'scratchmen-apoo',
    en: 'A World Noble in the street',
    episode: 393,
    chapter: 499,
  },
  {
    owner: 'scratchmen-apoo',
    en: 'An admiral on the island',
    episode: 401,
    chapter: 508,
  },
  {
    owner: 'scratchmen-apoo',
    en: 'One admiral against four',
    episode: 402,
    chapter: 510,
  },
  { owner: 'scratchmen-apoo', en: 'Three crews', episode: 603, chapter: 677 },
  {
    owner: 'scratchmen-apoo',
    en: 'A man falls from the sky',
    episode: 739,
    chapter: 795,
  },
  {
    owner: 'scratchmen-apoo',
    en: 'A call to Kaido',
    episode: 774,
    chapter: 821,
  },
  {
    owner: 'scratchmen-apoo',
    en: 'Apoo’s betrayal',
    episode: 955,
    chapter: 954,
  },
  {
    owner: 'scratchmen-apoo',
    en: 'A score with Apoo',
    episode: 987,
    chapter: 981,
  },
  {
    owner: 'scratchmen-apoo',
    en: 'The antidote vial',
    episode: 1010,
    chapter: 997,
  },
  { owner: 'scratchmen-apoo', en: 'Against CP0', episode: 1063, chapter: 1036 },
  {
    owner: 'scratchmen-apoo',
    en: 'Three billion',
    episode: 1080,
    chapter: 1053,
  },
  { owner: 'x-drake', en: 'Eleven rookies', episode: 392, chapter: 498 },
  {
    owner: 'x-drake',
    en: 'An admiral on the island',
    episode: 401,
    chapter: 508,
  },
  {
    owner: 'x-drake',
    en: 'One admiral against four',
    episode: 402,
    chapter: 510,
  },
  {
    owner: 'x-drake',
    en: 'Hunting the soba seller',
    episode: 923,
    chapter: 929,
  },
  {
    owner: 'x-drake',
    en: 'A raid on the bathhouse',
    episode: 932,
    chapter: 936,
  },
  { owner: 'x-drake', en: 'A secret call', episode: 957, chapter: 956 },
  { owner: 'x-drake', en: 'The six arrive', episode: 982, chapter: 980 },
  { owner: 'x-drake', en: 'The traitor', episode: 1001, chapter: 990 },
  { owner: 'x-drake', en: 'The antidote vial', episode: 1010, chapter: 997 },
  { owner: 'x-drake', en: 'Against CP0', episode: 1063, chapter: 1036 },
  { owner: 'x-drake', en: 'Against the agent', episode: 1069, chapter: 1042 },
  {
    owner: 'x-drake',
    en: 'Who had one per cent',
    episode: 1079,
    chapter: 1052,
  },
  { owner: 'x-drake', en: 'The Prince says no', episode: 1090, chapter: 1061 },
  { owner: 'x-drake', en: 'Leave me alone', episode: 1150, chapter: 1117 },
  { owner: 'urouge', en: 'Eleven rookies', episode: 392, chapter: 498 },
  {
    owner: 'urouge',
    en: 'A World Noble in the street',
    episode: 393,
    chapter: 499,
  },
  {
    owner: 'urouge',
    en: 'An admiral on the island',
    episode: 401,
    chapter: 508,
  },
  {
    owner: 'urouge',
    en: 'One admiral against four',
    episode: 402,
    chapter: 510,
  },
  {
    owner: 'urouge',
    en: 'A man falls from the sky',
    episode: 739,
    chapter: 795,
  },
  { owner: 'capone-bege', en: 'Eleven rookies', episode: 392, chapter: 498 },
  {
    owner: 'capone-bege',
    en: 'A World Noble in the street',
    episode: 393,
    chapter: 499,
  },
  { owner: 'capone-bege', en: 'Over the cliff', episode: 795, chapter: 834 },
  { owner: 'capone-bege', en: 'The plan', episode: 829, chapter: 859 },
  { owner: 'capone-bege', en: 'Big Father', episode: 841, chapter: 871 },
  { owner: 'capone-bege', en: 'Out of Totto Land', episode: 878, chapter: 903 },
  { owner: 'jewelry-bonney', en: 'Eleven rookies', episode: 392, chapter: 498 },
  {
    owner: 'jewelry-bonney',
    en: 'A World Noble in the street',
    episode: 393,
    chapter: 499,
  },
  {
    owner: 'jewelry-bonney',
    en: 'A bargaining chip',
    episode: 513,
    chapter: 595,
  },
  {
    owner: 'jewelry-bonney',
    en: 'Pizza and a newspaper',
    episode: 629,
    chapter: 700,
  },
  {
    owner: 'jewelry-bonney',
    en: 'Through the gate',
    episode: 888,
    chapter: 908,
  },
  {
    owner: 'jewelry-bonney',
    en: 'A Government island',
    episode: 1090,
    chapter: 1061,
  },
  { owner: 'jewelry-bonney', en: 'Her father', episode: 1092, chapter: 1063 },
  { owner: 'jewelry-bonney', en: 'Punk Records', episode: 1097, chapter: 1067 },
  {
    owner: 'jewelry-bonney',
    en: 'A promise to Kuma',
    episode: 1104,
    chapter: 1072,
  },
  { owner: 'jewelry-bonney', en: 'Pinned down', episode: 1129, chapter: 1095 },
  {
    owner: 'jewelry-bonney',
    en: 'Saturn’s conditions',
    episode: 1134,
    chapter: 1100,
  },
  {
    owner: 'jewelry-bonney',
    en: 'Where her power came from',
    episode: 1137,
    chapter: 1103,
  },
  {
    owner: 'jewelry-bonney',
    en: 'Two fists of Nika',
    episode: 1152,
    chapter: 1121,
  },
  {
    owner: 'sentomaru',
    en: 'The strongest defence in the world',
    episode: 403,
    chapter: 511,
  },
  {
    owner: 'sentomaru',
    en: 'An army of Pacifista',
    episode: 470,
    chapter: 561,
  },
  { owner: 'sentomaru', en: 'Much stronger', episode: 523, chapter: 603 },
  {
    owner: 'sentomaru',
    en: 'Which side to take',
    episode: 1100,
    chapter: 1069,
  },
  { owner: 'sentomaru', en: 'Fifty Pacifistas', episode: 1106, chapter: 1074 },
  {
    owner: 'sentomaru',
    en: 'Against an admiral',
    episode: 1125,
    chapter: 1091,
  },
  { owner: 'sentomaru', en: 'Tied up', episode: 1137, chapter: 1103 },
  { owner: 'sentomaru', en: 'A rowing boat', episode: 1154, chapter: 1124 },
  {
    owner: 'emporio-ivankov',
    en: 'Welcome to Newkama Land',
    episode: 438,
    chapter: 537,
  },
  {
    owner: 'emporio-ivankov',
    en: 'A friend inside Impel Down',
    episode: 441,
    chapter: 539,
  },
  {
    owner: 'emporio-ivankov',
    en: 'Out of Impel Down',
    episode: 451,
    chapter: 548,
  },
  {
    owner: 'emporio-ivankov',
    en: 'Kuma does not remember',
    episode: 469,
    chapter: 560,
  },
  {
    owner: 'emporio-ivankov',
    en: 'In Akainu’s way',
    episode: 487,
    chapter: 578,
  },
  {
    owner: 'emporio-ivankov',
    en: 'His duty is done',
    episode: 491,
    chapter: 582,
  },
  {
    owner: 'emporio-ivankov',
    en: 'A poor likeness',
    episode: 514,
    chapter: 595,
  },
  { owner: 'emporio-ivankov', en: 'Kuma leaves', episode: 1098, chapter: 1068 },
  { owner: 'momonga', en: 'The Empress refuses', episode: 410, chapter: 523 },
  {
    owner: 'momonga',
    en: 'A sword in Luffy’s way',
    episode: 476,
    chapter: 567,
  },
  // The second half (#2131 part B): the Blackbeard Pirates who join in the
  // prison, Whitebeard’s commanders and ally, and the Marines’ Lacroix, Tsuru
  // and Kong.
  {
    owner: 'jesus-burgess',
    en: 'The champion of Mock Town',
    episode: 151,
    chapter: 234,
  },
  {
    owner: 'jesus-burgess',
    en: 'A building thrown at Ace',
    episode: 325,
    chapter: 441,
  },
  {
    owner: 'jesus-burgess',
    en: 'The whole crew against Whitebeard',
    episode: 485,
    chapter: 577,
  },
  {
    owner: 'jesus-burgess',
    en: 'Winner of the first block',
    episode: 634,
    chapter: 704,
  },
  {
    owner: 'jesus-burgess',
    en: 'A word with the captain',
    episode: 650,
    chapter: 720,
  },
  {
    owner: 'jesus-burgess',
    en: 'The Corrida final',
    episode: 679,
    chapter: 744,
  },
  { owner: 'jesus-burgess', en: 'Ace’s request', episode: 735, chapter: 792 },
  {
    owner: 'jesus-burgess',
    en: 'A call from the revolutionaries’ island',
    episode: 752,
    chapter: 803,
  },
  {
    owner: 'jesus-burgess',
    en: 'A mountain thrown',
    episode: 1093,
    chapter: 1063,
  },
  { owner: 'laffitte', en: 'Remember the name', episode: 151, chapter: 234 },
  { owner: 'laffitte', en: 'Wings at the gate', episode: 444, chapter: 542 },
  {
    owner: 'laffitte',
    en: 'Through the Gates of Justice',
    episode: 485,
    chapter: 576,
  },
  {
    owner: 'laffitte',
    en: 'A call from the revolutionaries’ island',
    episode: 752,
    chapter: 803,
  },
  { owner: 'laffitte', en: 'Take his fruit', episode: 1115, chapter: 1081 },
  {
    owner: 'laffitte',
    en: 'Watching the revolutionaries',
    episode: 1156,
    chapter: 1126,
  },
  { owner: 'shiryu', en: 'Let out to fight', episode: 445, chapter: 543 },
  {
    owner: 'shiryu',
    en: 'An antidote and a new crew',
    episode: 452,
    chapter: 549,
  },
  { owner: 'shiryu', en: 'On the scaffold', episode: 484, chapter: 575 },
  { owner: 'shiryu', en: 'No answer for Sengoku', episode: 485, chapter: 576 },
  { owner: 'shiryu', en: 'If it fails', episode: 486, chapter: 577 },
  {
    owner: 'shiryu',
    en: 'A call from the revolutionaries’ island',
    episode: 752,
    chapter: 803,
  },
  { owner: 'shiryu', en: 'Killed for his power', episode: 917, chapter: 925 },
  { owner: 'shiryu', en: 'Unseen on Hachinosu', episode: 1121, chapter: 1087 },
  {
    owner: 'catarina-devon',
    en: 'The most dangerous woman',
    episode: 484,
    chapter: 577,
  },
  {
    owner: 'catarina-devon',
    en: 'The whole crew against Whitebeard',
    episode: 485,
    chapter: 577,
  },
  {
    owner: 'catarina-devon',
    en: 'Survivors of Level 6',
    episode: 490,
    chapter: 581,
  },
  {
    owner: 'catarina-devon',
    en: 'Still in prison clothes',
    episode: 513,
    chapter: 595,
  },
  {
    owner: 'catarina-devon',
    en: 'Killed for his power',
    episode: 917,
    chapter: 925,
  },
  {
    owner: 'catarina-devon',
    en: 'Turned to stone',
    episode: 1088,
    chapter: 1059,
  },
  {
    owner: 'catarina-devon',
    en: 'A touch from Devon',
    episode: 1141,
    chapter: 1107,
  },
  {
    owner: 'avalo-pizarro',
    en: 'The Corrupt King',
    episode: 484,
    chapter: 577,
  },
  {
    owner: 'avalo-pizarro',
    en: 'The whole crew against Whitebeard',
    episode: 485,
    chapter: 577,
  },
  {
    owner: 'avalo-pizarro',
    en: 'Survivors of Level 6',
    episode: 490,
    chapter: 581,
  },
  { owner: 'avalo-pizarro', en: 'Captain Pizarro', episode: 513, chapter: 595 },
  {
    owner: 'avalo-pizarro',
    en: 'The island speaks',
    episode: 1113,
    chapter: 1080,
  },
  {
    owner: 'avalo-pizarro',
    en: 'A hand of rock',
    episode: 1122,
    chapter: 1088,
  },
  {
    owner: 'avalo-pizarro',
    en: 'Teach comes home',
    episode: 1156,
    chapter: 1126,
  },
  {
    owner: 'jozu',
    en: 'Diamond against the slash',
    episode: 463,
    chapter: 556,
  },
  {
    owner: 'jozu',
    en: 'A diamond fist for Crocodile',
    episode: 470,
    chapter: 561,
  },
  { owner: 'jozu', en: 'Frozen solid', episode: 478, chapter: 569 },
  { owner: 'jozu', en: 'Too heavy to carry', episode: 482, chapter: 573 },
  {
    owner: 'jozu',
    en: 'Two graves in the New World',
    episode: 505,
    chapter: 590,
  },
  { owner: 'vista', en: 'From under the bay', episode: 462, chapter: 561 },
  { owner: 'vista', en: 'Against Mihawk', episode: 470, chapter: 561 },
  {
    owner: 'vista',
    en: 'Two brothers side by side',
    episode: 483,
    chapter: 574,
  },
  {
    owner: 'vista',
    en: 'Between Akainu and Luffy',
    episode: 487,
    chapter: 578,
  },
  {
    owner: 'vista',
    en: 'Two graves in the New World',
    episode: 505,
    chapter: 590,
  },
  {
    owner: 'atmos',
    en: 'Swords turned on his crew',
    episode: 465,
    chapter: 556,
  },
  {
    owner: 'atmos',
    en: 'Between Akainu and Luffy',
    episode: 487,
    chapter: 578,
  },
  {
    owner: 'atmos',
    en: 'Two graves in the New World',
    episode: 505,
    chapter: 590,
  },
  { owner: 'blenheim', en: 'Too heavy to carry', episode: 482, chapter: 573 },
  {
    owner: 'blenheim',
    en: 'With Jozu on his back',
    episode: 483,
    chapter: 574,
  },
  {
    owner: 'blenheim',
    en: 'Between Akainu and Luffy',
    episode: 487,
    chapter: 578,
  },
  {
    owner: 'blenheim',
    en: 'Two graves in the New World',
    episode: 505,
    chapter: 590,
  },
  { owner: 'squard', en: 'Into the frozen bay', episode: 462, chapter: 558 },
  { owner: 'squard', en: 'A sword in the old man', episode: 471, chapter: 562 },
  { owner: 'squard', en: 'A foolish son', episode: 472, chapter: 563 },
  { owner: 'squard', en: 'To make amends', episode: 481, chapter: 572 },
  { owner: 'lacroix', en: 'Looking up', episode: 464, chapter: 555 },
  { owner: 'lacroix', en: 'Back on his feet', episode: 489, chapter: 580 },
  { owner: 'tsuru', en: 'Not his fault', episode: 461, chapter: 556 },
  { owner: 'tsuru', en: 'No safe place', episode: 465, chapter: 556 },
  {
    owner: 'tsuru',
    en: 'The chase in the North Blue',
    episode: 706,
    chapter: 767,
  },
  { owner: 'tsuru', en: 'The die', episode: 740, chapter: 796 },
  { owner: 'tsuru', en: 'In the brig', episode: 746, chapter: 801 },
  { owner: 'tsuru', en: 'For a bounty', episode: 1116, chapter: 1082 },
  { owner: 'kong', en: 'Two resignations', episode: 511, chapter: 594 },
]

describe('the Summit War leads’ chronicles', () => {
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

// Every status step of every owner in the group, pinned in order, so a step
// that is added, dropped or moved fails the test.
type Step = [status: string, episode: number, chapter: number]

const STATUSES: [owner: string, steps: Step[]][] = [
  [
    'camie',
    [
      ['alive', 386, 493],
      ['captured', 393, 499],
      ['alive', 398, 504],
    ],
  ],
  [
    'eustass-kid',
    [
      ['alive', 392, 498],
      ['captured', 779, 824],
      ['imprisoned', 918, 926],
      ['alive', 929, 934],
      ['imprisoned', 942, 944],
      ['alive', 950, 950],
      ['unknown', 1112, 1079],
    ],
  ],
  [
    'killer',
    [
      ['alive', 392, 498],
      ['imprisoned', 942, 944],
      ['alive', 950, 950],
      ['unknown', 1112, 1079],
    ],
  ],
  [
    'jewelry-bonney',
    [
      ['alive', 392, 498],
      ['captured', 513, 595],
      ['alive', 629, 700],
      ['captured', 1129, 1095],
      ['alive', 1137, 1103],
    ],
  ],
  [
    'x-drake',
    [
      ['alive', 392, 498],
      ['missing', 1090, 1061],
      ['alive', 1150, 1117],
    ],
  ],
  [
    'sentomaru',
    [
      ['alive', 403, 511],
      ['captured', 1137, 1103],
      ['alive', 1154, 1124],
    ],
  ],
  [
    'emporio-ivankov',
    [
      ['imprisoned', 438, 537],
      ['alive', 451, 548],
    ],
  ],
  [
    'basil-hawkins',
    [
      ['alive', 392, 498],
      ['unknown', 1079, 1052],
    ],
  ],
  ['capone-bege', [['alive', 392, 498]]],
  ['scratchmen-apoo', [['alive', 392, 498]]],
  ['urouge', [['alive', 392, 498]]],
  ['shakky', [['alive', 392, 498]]],
  ['saint-charloss', [['alive', 396, 502]]],
  ['momonga', [['alive', 410, 523]]],
  [
    'shiryu',
    [
      ['imprisoned', 445, 543],
      ['alive', 484, 575],
    ],
  ],
  ['jesus-burgess', [['alive', 151, 234]]],
  ['laffitte', [['alive', 151, 234]]],
  ['catarina-devon', [['alive', 484, 577]]],
  ['avalo-pizarro', [['alive', 484, 577]]],
  // Jozu’s, Atmos’s and Lacroix’s first steps name no chapter, so they open at
  // the first chapter that reaches their episode (558), after the record.
  ['jozu', [['alive', 463, 558]]],
  ['vista', [['alive', 462, 561]]],
  ['atmos', [['alive', 465, 558]]],
  ['blenheim', [['alive', 482, 573]]],
  ['squard', [['alive', 462, 558]]],
  ['lacroix', [['alive', 464, 558]]],
  ['tsuru', [['alive', 461, 556]]],
  ['kong', [['alive', 511, 594]]],
]

describe('the Summit War leads’ status steps', () => {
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
})

// Apoo's Beasts Pirates step sits at his call to Kaido, the first time both
// media show him working for the crew.
describe('Scratchmen Apoo’s affiliation steps', () => {
  it('pins his Beasts Pirates step at his call to Kaido', () => {
    const pinned = archive
      .datedOf(recordIn(archive, 'scratchmen-apoo'), 'affiliation')
      .map(({ gate, value }) => [
        value.en,
        gate.revealedAtEpisode,
        gate.revealedAtChapter,
      ])
    expect(pinned).toStrictEqual([
      ['On Air Pirates, captain', 392, 498],
      ['Beasts Pirates', 774, 821],
    ])
  })
})

// Shiryu's fruit step sits where both media first show him using Absalom's
// power (chapter 925, episode 917).
describe('Shiryu’s Devil Fruit step', () => {
  it('pins it at chapter 925 and episode 917', () => {
    const pinned = archive
      .datedOf(recordIn(archive, 'shiryu'), 'devilFruit')
      .map(({ gate, value }) => [
        value,
        gate.revealedAtEpisode,
        gate.revealedAtChapter,
      ])
    expect(pinned).toStrictEqual([[['clear-clear-fruit'], 917, 925]])
  })
})
