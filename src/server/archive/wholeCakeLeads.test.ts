import { describe, expect, it } from 'vitest'

import { OP_ARCHIVE, opReaderFor } from '~/test/archive'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { chronicleOf } from './chronicle.server'

const { archive } = loadedSeries('one-piece')

// Every story of the Whole Cake Island saga's leads and seat holders
// (#2136): the Charlotte family and the Vinsmokes (part A), then the minks,
// Jack, Raizo, the revolutionary commanders, Ryokugyu and Im (part B), pinned
// to the episode and chapter that tell it, so no gate moves without a failing
// test.
// Two are shared with their first owners (#1999): Sanji's 832/862 under
// Pudding and Flampe's 868/893 under Katakuri.
const STORIES = [
  {
    owner: 'charlotte-pudding',
    en: 'Café Caramel',
    episode: 786,
    chapter: 831,
  },
  {
    owner: 'charlotte-pudding',
    en: 'A secret route',
    episode: 787,
    chapter: 831,
  },
  {
    owner: 'charlotte-pudding',
    en: 'Behind the mask',
    episode: 810,
    chapter: 845,
  },
  {
    owner: 'charlotte-pudding',
    en: 'The third eye',
    episode: 817,
    chapter: 850,
  },
  {
    owner: 'charlotte-pudding',
    en: 'A strip of film',
    episode: 818,
    chapter: 851,
  },
  {
    owner: 'charlotte-pudding',
    en: 'The first to say it',
    episode: 832,
    chapter: 862,
  },
  {
    owner: 'charlotte-pudding',
    en: 'Deceiving herself',
    episode: 834,
    chapter: 864,
  },
  {
    owner: 'charlotte-pudding',
    en: 'A cake from Cacao Island',
    episode: 844,
    chapter: 873,
  },
  {
    owner: 'charlotte-pudding',
    en: 'Asking Chiffon',
    episode: 845,
    chapter: 874,
  },
  {
    owner: 'charlotte-pudding',
    en: 'Two Puddings',
    episode: 848,
    chapter: 876,
  },
  {
    owner: 'charlotte-pudding',
    en: 'Thirty-one chefs',
    episode: 852,
    chapter: 880,
  },
  {
    owner: 'charlotte-pudding',
    en: 'One last request',
    episode: 877,
    chapter: 902,
  },
  {
    owner: 'charlotte-pudding',
    en: 'A prisoner of Blackbeard',
    episode: 1093,
    chapter: 1064,
  },
  { owner: 'charlotte-perospero', en: 'Two weeks', episode: 795, chapter: 834 },
  {
    owner: 'charlotte-perospero',
    en: 'A candy escalator',
    episode: 830,
    chapter: 860,
  },
  {
    owner: 'charlotte-perospero',
    en: 'A wall of candy',
    episode: 839,
    chapter: 869,
  },
  {
    owner: 'charlotte-perospero',
    en: 'The spare cake',
    episode: 844,
    chapter: 873,
  },
  {
    owner: 'charlotte-perospero',
    en: 'The candy maiden',
    episode: 849,
    chapter: 877,
  },
  {
    owner: 'charlotte-perospero',
    en: 'Pedro’s bombs',
    episode: 850,
    chapter: 878,
  },
  {
    owner: 'charlotte-perospero',
    en: 'An arm of candy',
    episode: 851,
    chapter: 879,
  },
  {
    owner: 'charlotte-perospero',
    en: 'She remembers',
    episode: 864,
    chapter: 890,
  },
  {
    owner: 'charlotte-perospero',
    en: 'The end of the craving',
    episode: 875,
    chapter: 900,
  },
  {
    owner: 'charlotte-perospero',
    en: 'Up the waterfall',
    episode: 924,
    chapter: 930,
  },
  {
    owner: 'charlotte-perospero',
    en: 'An unlikely ally',
    episode: 997,
    chapter: 987,
  },
  {
    owner: 'charlotte-perospero',
    en: 'What an Emperor’s crew means',
    episode: 1021,
    chapter: 1006,
  },
  {
    owner: 'charlotte-perospero',
    en: 'The moon comes back',
    episode: 1051,
    chapter: 1026,
  },
  {
    owner: 'charlotte-cracker',
    en: 'Into the Seducing Woods',
    episode: 796,
    chapter: 835,
  },
  { owner: 'charlotte-cracker', en: 'Pretzel', episode: 798, chapter: 837 },
  {
    owner: 'charlotte-cracker',
    en: 'The man inside the armour',
    episode: 799,
    chapter: 838,
  },
  {
    owner: 'charlotte-cracker',
    en: 'Eleven hours',
    episode: 806,
    chapter: 843,
  },
  { owner: 'charlotte-cracker', en: 'Frozen', episode: 1093, chapter: 1064 },
  {
    owner: 'vinsmoke-judge',
    en: 'The sword he throws',
    episode: 793,
    chapter: 837,
  },
  {
    owner: 'vinsmoke-judge',
    en: 'A son he never wanted',
    episode: 794,
    chapter: 837,
  },
  { owner: 'vinsmoke-judge', en: 'The photograph', episode: 801, chapter: 839 },
  {
    owner: 'vinsmoke-judge',
    en: 'His greatest achievement',
    episode: 803,
    chapter: 840,
  },
  {
    owner: 'vinsmoke-judge',
    en: 'Never say you are my son',
    episode: 804,
    chapter: 841,
  },
  {
    owner: 'vinsmoke-judge',
    en: 'Pudding under their roof',
    episode: 815,
    chapter: 849,
  },
  {
    owner: 'vinsmoke-judge',
    en: 'Bound to the table',
    episode: 834,
    chapter: 864,
  },
  { owner: 'vinsmoke-judge', en: 'No raid suits', episode: 835, chapter: 865 },
  {
    owner: 'vinsmoke-judge',
    en: 'No longer father and son',
    episode: 840,
    chapter: 870,
  },
  {
    owner: 'vinsmoke-judge',
    en: 'The dream of his forefathers',
    episode: 842,
    chapter: 871,
  },
  { owner: 'vinsmoke-judge', en: 'Why him', episode: 874, chapter: 899 },
  {
    owner: 'charlotte-katakuri',
    en: 'A Sweet Commander arrives',
    episode: 825,
    chapter: 860,
  },
  {
    owner: 'charlotte-katakuri',
    en: 'How the story would have ended',
    episode: 830,
    chapter: 860,
  },
  {
    owner: 'charlotte-katakuri',
    en: 'The shot that missed',
    episode: 832,
    chapter: 862,
  },
  {
    owner: 'charlotte-katakuri',
    en: 'The real one',
    episode: 833,
    chapter: 863,
  },
  { owner: 'charlotte-katakuri', en: 'Earplugs', episode: 838, chapter: 868 },
  {
    owner: 'charlotte-katakuri',
    en: 'Two pursuit teams',
    episode: 843,
    chapter: 872,
  },
  {
    owner: 'charlotte-katakuri',
    en: 'Waiting on the Sunny',
    episode: 849,
    chapter: 877,
  },
  { owner: 'charlotte-katakuri', en: 'One on one', episode: 850, chapter: 878 },
  { owner: 'charlotte-katakuri', en: 'Snack time', episode: 856, chapter: 883 },
  {
    owner: 'charlotte-katakuri',
    en: 'Left behind',
    episode: 858,
    chapter: 885,
  },
  {
    owner: 'charlotte-katakuri',
    en: 'A man’s duel',
    episode: 868,
    chapter: 893,
  },
  {
    owner: 'charlotte-katakuri',
    en: 'Far into the future',
    episode: 871,
    chapter: 896,
  },
  {
    owner: 'charlotte-katakuri',
    en: 'Never on his back',
    episode: 877,
    chapter: 902,
  },
  {
    owner: 'charlotte-smoothie',
    en: 'Guarding the Poneglyphs',
    episode: 812,
    chapter: 854,
  },
  {
    owner: 'charlotte-smoothie',
    en: 'Seal the fourth floor',
    episode: 820,
    chapter: 854,
  },
  {
    owner: 'charlotte-smoothie',
    en: 'A glass of giraffe',
    episode: 830,
    chapter: 860,
  },
  {
    owner: 'charlotte-smoothie',
    en: 'Poison in her arm',
    episode: 840,
    chapter: 869,
  },
  { owner: 'charlotte-smoothie', en: 'Run', episode: 844, chapter: 873 },
  {
    owner: 'charlotte-smoothie',
    en: 'Grown to a giant',
    episode: 868,
    chapter: 894,
  },
  {
    owner: 'charlotte-oven',
    en: 'Burning to the touch',
    episode: 827,
    chapter: 864,
  },
  {
    owner: 'charlotte-oven',
    en: 'Too hot to hold',
    episode: 834,
    chapter: 864,
  },
  {
    owner: 'charlotte-oven',
    en: 'The traitor sister',
    episode: 859,
    chapter: 886,
  },
  { owner: 'charlotte-oven', en: 'Run over', episode: 861, chapter: 887 },
  {
    owner: 'charlotte-oven',
    en: 'Katakuri never loses',
    episode: 871,
    chapter: 896,
  },
  { owner: 'charlotte-oven', en: 'Pierced', episode: 873, chapter: 898 },
  {
    owner: 'charlotte-oven',
    en: 'A sea that burns',
    episode: 876,
    chapter: 901,
  },
  { owner: 'charlotte-daifuku', en: 'The genie', episode: 826, chapter: 864 },
  {
    owner: 'charlotte-daifuku',
    en: 'Her time is up',
    episode: 835,
    chapter: 865,
  },
  {
    owner: 'charlotte-daifuku',
    en: 'Thrown to the ground',
    episode: 839,
    chapter: 869,
  },
  {
    owner: 'charlotte-daifuku',
    en: 'A fleet without helms',
    episode: 862,
    chapter: 889,
  },
  {
    owner: 'charlotte-daifuku',
    en: 'Toying with them',
    episode: 874,
    chapter: 899,
  },
  {
    owner: 'charlotte-daifuku',
    en: 'Who would be captain',
    episode: 929,
    chapter: 934,
  },
  {
    owner: 'charlotte-mont-dor',
    en: 'Into the book',
    episode: 811,
    chapter: 855,
  },
  {
    owner: 'charlotte-mont-dor',
    en: 'A call from Big Mom',
    episode: 812,
    chapter: 855,
  },
  {
    owner: 'charlotte-mont-dor',
    en: 'Keep watching',
    episode: 822,
    chapter: 855,
  },
  {
    owner: 'charlotte-mont-dor',
    en: 'Word to every island',
    episode: 843,
    chapter: 872,
  },
  {
    owner: 'charlotte-mont-dor',
    en: 'The Tamatebako',
    episode: 867,
    chapter: 892,
  },
  { owner: 'charlotte-mont-dor', en: 'Find them', episode: 874, chapter: 899 },
  {
    owner: 'vinsmoke-reiju',
    en: 'Stop being stingy',
    episode: 784,
    chapter: 826,
  },
  { owner: 'vinsmoke-reiju', en: 'Poison Pink', episode: 785, chapter: 826 },
  { owner: 'vinsmoke-reiju', en: 'The royal life', episode: 793, chapter: 832 },
  { owner: 'vinsmoke-reiju', en: 'The bent bars', episode: 804, chapter: 841 },
  {
    owner: 'vinsmoke-reiju',
    en: 'A mask for his face',
    episode: 805,
    chapter: 842,
  },
  {
    owner: 'vinsmoke-reiju',
    en: 'A lovely personality',
    episode: 817,
    chapter: 850,
  },
  {
    owner: 'vinsmoke-reiju',
    en: 'What their mother wanted',
    episode: 819,
    chapter: 852,
  },
  { owner: 'vinsmoke-reiju', en: 'Fake cuffs', episode: 820, chapter: 852 },
  {
    owner: 'vinsmoke-reiju',
    en: 'Through the infirmary window',
    episode: 821,
    chapter: 853,
  },
  {
    owner: 'vinsmoke-reiju',
    en: 'Nothing left to feel',
    episode: 834,
    chapter: 864,
  },
  {
    owner: 'vinsmoke-reiju',
    en: 'Some conscience left',
    episode: 835,
    chapter: 865,
  },
  {
    owner: 'vinsmoke-reiju',
    en: 'Her first target',
    episode: 841,
    chapter: 870,
  },
  {
    owner: 'vinsmoke-reiju',
    en: 'Held on the roof',
    episode: 842,
    chapter: 871,
  },
  {
    owner: 'vinsmoke-reiju',
    en: 'Out of the falling castle',
    episode: 843,
    chapter: 872,
  },
  {
    owner: 'vinsmoke-reiju',
    en: 'Poison for the blockade',
    episode: 873,
    chapter: 898,
  },
  { owner: 'carrot', en: 'Ambush', episode: 753, chapter: 807 },
  { owner: 'carrot', en: 'A stowaway', episode: 778, chapter: 823 },
  { owner: 'carrot', en: 'Behind the mirror', episode: 796, chapter: 835 },
  { owner: 'carrot', en: 'The frog on the rope', episode: 815, chapter: 849 },
  { owner: 'carrot', en: 'Her turn', episode: 850, chapter: 878 },
  { owner: 'carrot', en: 'Sulong', episode: 863, chapter: 889 },
  { owner: 'carrot', en: 'What Pedro wanted', episode: 877, chapter: 902 },
  { owner: 'carrot', en: 'Caught', episode: 993, chapter: 985 },
  { owner: 'carrot', en: 'Free again', episode: 996, chapter: 987 },
  { owner: 'carrot', en: 'For Pedro', episode: 1009, chapter: 995 },
  { owner: 'carrot', en: 'Clouds over the moon', episode: 1021, chapter: 1006 },
  { owner: 'carrot', en: 'Ruler of Mokomo', episode: 1083, chapter: 1056 },
  {
    owner: 'wanda',
    en: 'An intruder in the forest',
    episode: 754,
    chapter: 806,
  },
  { owner: 'wanda', en: 'The fuse', episode: 761, chapter: 811 },
  { owner: 'wanda', en: 'Faith in Luffy', episode: 779, chapter: 824 },
  { owner: 'wanda', en: 'After Carrot', episode: 1003, chapter: 992 },
  { owner: 'wanda', en: 'Under the full moon', episode: 1009, chapter: 995 },
  { owner: 'wanda', en: 'Beaten', episode: 1021, chapter: 1006 },
  { owner: 'jack', en: 'Through the gate', episode: 757, chapter: 809 },
  { owner: 'jack', en: 'Five days', episode: 760, chapter: 810 },
  { owner: 'jack', en: 'At the bottom of the sea', episode: 779, chapter: 824 },
  { owner: 'jack', en: 'A storm over Kuri', episode: 912, chapter: 921 },
  { owner: 'jack', en: 'Kaido steps in', episode: 1003, chapter: 991 },
  { owner: 'jack', en: 'The duel in the castle', episode: 1051, chapter: 1026 },
  { owner: 'raizo', en: 'Not what they pictured', episode: 768, chapter: 817 },
  { owner: 'raizo', en: 'Ninja arts', episode: 769, chapter: 818 },
  { owner: 'raizo', en: 'A voice from the cell', episode: 931, chapter: 935 },
  { owner: 'raizo', en: 'Key and sword', episode: 948, chapter: 948 },
  { owner: 'raizo', en: 'The scroll', episode: 1004, chapter: 992 },
  { owner: 'raizo', en: 'Beaten on the roof', episode: 1014, chapter: 1000 },
  { owner: 'raizo', en: 'Ninja against ninja', episode: 1067, chapter: 1041 },
  { owner: 'raizo', en: 'Water from a scroll', episode: 1073, chapter: 1049 },
  { owner: 'raizo', en: 'Drained', episode: 1083, chapter: 1056 },
  { owner: 'belo-betty', en: 'Choose', episode: 880, chapter: 905 },
  {
    owner: 'belo-betty',
    en: 'The people of Lulusia',
    episode: 1116,
    chapter: 1082,
  },
  { owner: 'belo-betty', en: 'The East Army', episode: 1133, chapter: 1099 },
  { owner: 'morley', en: 'Out of the ground', episode: 880, chapter: 905 },
  { owner: 'morley', en: 'A giant in the wall', episode: 883, chapter: 905 },
  {
    owner: 'morley',
    en: 'The fight in Mary Geoise',
    episode: 1117,
    chapter: 1083,
  },
  { owner: 'morley', en: 'Morley takes Kuma', episode: 1118, chapter: 1084 },
  { owner: 'karasu', en: 'The loudspeaker', episode: 880, chapter: 905 },
  { owner: 'karasu', en: 'Held back', episode: 888, chapter: 908 },
  { owner: 'karasu', en: 'Soot', episode: 1117, chapter: 1083 },
  { owner: 'karasu', en: 'The keys', episode: 1118, chapter: 1084 },
  { owner: 'lindbergh', en: 'The new weapon', episode: 880, chapter: 905 },
  { owner: 'lindbergh', en: 'Kuma runs', episode: 1098, chapter: 1068 },
  {
    owner: 'lindbergh',
    en: 'Freeing the slaves',
    episode: 1117,
    chapter: 1083,
  },
  { owner: 'ryokugyu', en: 'Orders ignored', episode: 882, chapter: 905 },
  {
    owner: 'ryokugyu',
    en: 'Toward the Flower Capital',
    episode: 1081,
    chapter: 1054,
  },
  {
    owner: 'ryokugyu',
    en: 'A warning from the sea',
    episode: 1082,
    chapter: 1055,
  },
  {
    owner: 'ryokugyu',
    en: 'Careful with the nobles',
    episode: 1117,
    chapter: 1083,
  },
  { owner: 'im', en: 'The Empty Throne', episode: 889, chapter: 908 },
  { owner: 'im', en: 'Lulusia', episode: 1089, chapter: 1060 },
  { owner: 'im', en: 'Overheard', episode: 1118, chapter: 1084 },
  { owner: 'im', en: 'The name Im asks for', episode: 1119, chapter: 1085 },
  { owner: 'im', en: 'Joy Boy’s Haki', episode: 1153, chapter: 1122 },
  { owner: 'im', en: 'Stripped of immortality', episode: 1155, chapter: 1125 },
  // Randolph (#2255), at the Qrefs of his page: chap=832 ep=792, chap=836
  // ep=797 and chap=849 ep=815.
  { owner: 'randolph', en: 'A rabbit on a crane', episode: 792, chapter: 832 },
  {
    owner: 'randolph',
    en: 'It was the crane’s idea',
    episode: 797,
    chapter: 836,
  },
  { owner: 'randolph', en: 'The wrong Carrot', episode: 815, chapter: 849 },
]

// One scene of a character whose other stories belong to other sagas (#2255),
// at the pair both media end on: Chapter_865 / Episode_835.
const SCENES = [
  {
    owner: 'charlotte-linlin',
    en: 'The broken portrait',
    episode: 835,
    chapter: 865,
  },
]

describe('the Whole Cake Island leads’ chronicles', () => {
  it.each([...STORIES, ...SCENES])(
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

const CUFFS = /cuffs|manett/iu
const FAKE = /\bfak|swap|switch|\bfint|\bfals|scambi/iu

/** Whether one sentence, in English or Italian, tells the cuffs are fakes. */
function tellsFakeCuffs(text: string): boolean {
  return text
    .split('.')
    .some((sentence) => CUFFS.test(sentence) && FAKE.test(sentence))
}

// The anime tells the cuffs are fakes in episode 820; 819 gave it away (#2256).
describe('Sanji’s fake cuffs', () => {
  it('are told to him and by Reiju at 820/852, and by nobody before', () => {
    const told = archive.stories
      .filter(({ story: { body, title } }) =>
        tellsFakeCuffs([title.en, body.en, title.it, body.it].join('. ')),
      )
      .map(({ character, gate }) => [
        character.id,
        gate.revealedAtEpisode,
        gate.revealedAtChapter,
      ])

    expect(told).toStrictEqual([
      ['sanji', 820, 852],
      ['vinsmoke-reiju', 820, 852],
    ])
  })
})

// Every status step the group holds, each told by a story at its own pair
// (#2136, #1554): held by an enemy, even inside a fight, is `captured`, and
// freed is `alive` again.
type Step = [value: string, episode: number, chapter: number]

const STATUSES: [owner: string, steps: Step[]][] = [
  [
    'charlotte-pudding',
    [
      ['alive', 786, 831],
      ['captured', 1093, 1064],
    ],
  ],
  ['charlotte-perospero', [['alive', 795, 834]]],
  [
    'charlotte-cracker',
    [
      ['alive', 796, 835],
      ['unknown', 1093, 1064],
    ],
  ],
  [
    'vinsmoke-judge',
    [
      ['alive', 793, 837],
      ['captured', 834, 864],
      ['alive', 835, 865],
    ],
  ],
  ['charlotte-katakuri', [['alive', 825, 860]]],
  ['charlotte-smoothie', [['alive', 812, 854]]],
  ['charlotte-oven', [['alive', 827, 864]]],
  ['charlotte-daifuku', [['alive', 826, 864]]],
  ['charlotte-mont-dor', [['alive', 811, 855]]],
  [
    'vinsmoke-reiju',
    [
      ['alive', 784, 826],
      ['captured', 817, 850],
      ['alive', 819, 852],
      ['captured', 834, 864],
      ['alive', 835, 865],
      ['captured', 842, 871],
      ['alive', 843, 872],
    ],
  ],
  [
    'carrot',
    [
      ['alive', 753, 807],
      ['captured', 796, 835],
      ['alive', 815, 849],
      ['captured', 993, 985],
      ['alive', 996, 987],
    ],
  ],
  ['wanda', [['alive', 754, 806]]],
  ['jack', [['alive', 757, 809]]],
  ['raizo', [['alive', 768, 817]]],
  ['belo-betty', [['alive', 880, 905]]],
  ['morley', [['alive', 880, 905]]],
  ['karasu', [['alive', 880, 905]]],
  ['lindbergh', [['alive', 880, 905]]],
  ['ryokugyu', [['alive', 882, 905]]],
  ['im', [['alive', 889, 908]]],
]

describe('the Whole Cake Island leads’ steps', () => {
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

// Cracker's Kuzan card opens with the abduction, at the cover of chapter 1064
// that first names the raiders (#2136), never at chapter 1063.
describe('Cracker’s relationships', () => {
  it('meets Kuzan at episode 1093 and chapter 1064', () => {
    const entries = archive.datedOf(
      recordIn(archive, 'charlotte-cracker'),
      'relationships',
    )
    const gates: (typeof entries)[number]['gate'][] = []
    for (const { gate, value } of entries) {
      if (value.some(({ character }) => character === 'kuzan')) {
        gates.push(gate)
      }
    }

    expect(gates).toStrictEqual([
      { revealedAtEpisode: 1093, revealedAtChapter: 1064 },
    ])
  })
})

describe('Wanda’s relationships', () => {
  // Wanda's page cites her support for Carrot as ruler to both (#2258).
  it('backs Carrot as ruler at episode 1083 and chapter 1056', () => {
    const entries = archive.datedOf(recordIn(archive, 'wanda'), 'relationships')
    const gates: (typeof entries)[number]['gate'][] = []
    for (const { gate, value } of entries) {
      if (value.some(({ type }) => type.en === 'Ruler she supports')) {
        gates.push(gate)
      }
    }

    expect(gates[0]).toStrictEqual({
      revealedAtEpisode: 1083,
      revealedAtChapter: 1056,
    })
  })
})

// The sword hidden in the hat is the anime's at episode 818; the manga first
// shows it at chapter 855 (#2347).
describe('Napoleon’s stories', () => {
  const napoleon = recordIn(OP_ARCHIVE, 'napoleon')
  const titles = (bookmark: Parameters<typeof opReaderFor>[0]): string[] =>
    chronicleOf(napoleon, opReaderFor(bookmark, 'en')).entries.map(
      ({ title }) => title,
    )

  it('tells the sword at episode 818 and never to a chapter reader', () => {
    expect(titles({ mode: 'episode', episode: 817 })).toStrictEqual([])
    expect(titles({ mode: 'episode', episode: 818 })).toStrictEqual([
      'The sword in the hat',
    ])
    expect(titles({ mode: 'episode', episode: 820 })).toStrictEqual([
      'Pieces of her soul',
      'The sword in the hat',
    ])
    expect(titles({ mode: 'chapter', chapter: 852 })).toStrictEqual([])
    expect(titles({ mode: 'chapter', chapter: 853 })).toStrictEqual([
      'Pieces of her soul',
    ])
    expect(titles({ mode: 'chapter', chapter: 1100 })).toStrictEqual([
      'Pieces of her soul',
    ])
  })
})

// Ryokugyu's own name, Aramaki, is printed in chapter 1053 but never said or
// captioned in the anime (#2136), so no One Piece text uses it: no record's
// summary, no dossier's log, role or epithet, no card and no story.
type Character = (typeof archive.characters)[number]
type Text = (typeof archive.characters)[number]['summary']

/** A character's dossier texts: log, roles and epithets. */
function dossierTexts(character: Character): Text[] {
  const dossier = archive.dossierOf(character)
  if (dossier === undefined) {
    return []
  }
  const { epithet = [], log, role } = dossier
  // A role is one text, or dated steps when the story changes it.
  const roles = Array.isArray(role) ? role.map(({ value }) => value) : [role]

  return [log, ...roles, ...epithet.map(({ value }) => value)]
}

/** A character's cards, type and summary, and story bodies. */
function cardAndStoryTexts(character: Character): Text[] {
  const cards = archive
    .datedOf(character, 'relationships')
    .flatMap(({ value }) =>
      value.flatMap(({ summary, type }) => [summary, type]),
    )
  const stories = archive
    .datedOf(character, 'chronicle')
    .map(({ value }) => value.body)

  return [...cards, ...stories]
}

function textsNamingAramaki(): string[] {
  const texts = [
    ...archive.entities.map(({ summary }) => summary),
    ...archive.characters.flatMap((character) => dossierTexts(character)),
    ...archive.characters.flatMap((character) => cardAndStoryTexts(character)),
  ]

  return texts
    .flatMap((text) => [text.en, text.it])
    .filter((text) => text.includes('Aramaki'))
}

describe('Ryokugyu’s name', () => {
  it('never says Aramaki in a record, a card or a story', () => {
    expect(textsNamingAramaki()).toStrictEqual([])
  })
})
