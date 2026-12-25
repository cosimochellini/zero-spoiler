import { describe, expect, it } from 'vitest'

import { opCharacterPage } from '~/test/archive'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Every story of the Wano leads and seat holders (#2137), pinned to the
// episode and chapter that tell it, so no gate moves without a failing test.
const STORIES = [
  { owner: 'tama', en: 'A girl in a sack', episode: 893, chapter: 911 },
  { owner: 'tama', en: 'Birthday rice', episode: 894, chapter: 912 },
  { owner: 'tama', en: 'Snatched', episode: 900, chapter: 914 },
  { owner: 'tama', en: 'In the lion’s jaws', episode: 905, chapter: 917 },
  { owner: 'tama', en: 'A cartload for Okobore', episode: 908, chapter: 918 },
  { owner: 'tama', en: 'Kaido’s blow', episode: 914, chapter: 923 },
  { owner: 'tama', en: 'To Udon', episode: 944, chapter: 945 },
  { owner: 'tama', en: 'Say it', episode: 1008, chapter: 995 },
  { owner: 'tama', en: 'For her brother', episode: 1033, chapter: 1013 },
  { owner: 'tama', en: 'The Live Floor', episode: 1039, chapter: 1017 },
  { owner: 'tama', en: 'A mother', episode: 1078, chapter: 1051 },
  {
    owner: 'tama',
    en: 'The kunoichi’s apprentice',
    episode: 1083,
    chapter: 1056,
  },
  { owner: 'kiku', en: 'At the tea house', episode: 899, chapter: 914 },
  { owner: 'kiku', en: 'In Bakura', episode: 904, chapter: 916 },
  { owner: 'kiku', en: 'A samurai', episode: 909, chapter: 919 },
  { owner: 'kiku', en: 'The mask', episode: 948, chapter: 948 },
  { owner: 'kiku', en: 'At the rear entrance', episode: 994, chapter: 985 },
  { owner: 'kiku', en: 'Her left arm', episode: 1006, chapter: 994 },
  { owner: 'kiku', en: 'Oden’s face', episode: 1035, chapter: 1014 },
  { owner: 'hyogoro', en: 'Old Hyo', episode: 931, chapter: 935 },
  { owner: 'hyogoro', en: 'Letting haki flow', episode: 937, chapter: 940 },
  { owner: 'hyogoro', en: 'Udon falls', episode: 949, chapter: 949 },
  { owner: 'hyogoro', en: 'The battle of Udon', episode: 972, chapter: 970 },
  {
    owner: 'hyogoro',
    en: 'With his last strength',
    episode: 1023,
    chapter: 1007,
  },
  {
    owner: 'kozuki-oden',
    en: 'The terror of the capital',
    episode: 960,
    chapter: 960,
  },
  { owner: 'kozuki-oden', en: 'The Mountain God', episode: 961, chapter: 961 },
  { owner: 'kozuki-oden', en: 'Daimyo of Kuri', episode: 962, chapter: 962 },
  {
    owner: 'kozuki-oden',
    en: 'Three days on a chain',
    episode: 964,
    chapter: 964,
  },
  { owner: 'kozuki-oden', en: 'A year with Roger', episode: 968, chapter: 967 },
  { owner: 'kozuki-oden', en: 'The dance', episode: 970, chapter: 969 },
  {
    owner: 'kozuki-oden',
    en: 'The battle of Udon',
    episode: 972,
    chapter: 970,
  },
  { owner: 'kozuki-oden', en: 'One hour', episode: 974, chapter: 972 },
  {
    owner: 'kurozumi-orochi',
    en: 'Behind the sliding door',
    episode: 921,
    chapter: 927,
  },
  { owner: 'kurozumi-orochi', en: 'The slap', episode: 928, chapter: 933 },
  {
    owner: 'kurozumi-orochi',
    en: 'Laughter in Ebisu',
    episode: 941,
    chapter: 943,
  },
  { owner: 'kurozumi-orochi', en: 'The bridges', episode: 960, chapter: 959 },
  {
    owner: 'kurozumi-orochi',
    en: 'The road to the throne',
    episode: 965,
    chapter: 965,
  },
  {
    owner: 'kurozumi-orochi',
    en: 'The Flower Capital',
    episode: 994,
    chapter: 985,
  },
  {
    owner: 'kurozumi-orochi',
    en: 'The castle on fire',
    episode: 1026,
    chapter: 1009,
  },
  { owner: 'kurozumi-orochi', en: 'The armory', episode: 1056, chapter: 1030 },
  {
    owner: 'kurozumi-orochi',
    en: 'The last head',
    episode: 1075,
    chapter: 1048,
  },
  {
    owner: 'kozuki-sukiyaki',
    en: 'A notice of disavowal',
    episode: 960,
    chapter: 960,
  },
  {
    owner: 'kozuki-sukiyaki',
    en: 'The shogun’s proxy',
    episode: 965,
    chapter: 965,
  },
  {
    owner: 'kozuki-sukiyaki',
    en: 'Tenguyama’s real name',
    episode: 1080,
    chapter: 1053,
  },
  {
    owner: 'page-one',
    en: 'Hunting the soba seller',
    episode: 923,
    chapter: 929,
  },
  {
    owner: 'page-one',
    en: 'The invisible opponent',
    episode: 925,
    chapter: 931,
  },
  { owner: 'page-one', en: 'The six arrive', episode: 982, chapter: 980 },
  { owner: 'page-one', en: 'Brother and sister', episode: 990, chapter: 983 },
  { owner: 'page-one', en: 'Big Mom’s fist', episode: 1031, chapter: 1011 },
  { owner: 'king', en: 'Big brother', episode: 923, chapter: 935 },
  {
    owner: 'king',
    en: 'At the top of the waterfall',
    episode: 924,
    chapter: 935,
  },
  { owner: 'king', en: 'Two Emperors', episode: 952, chapter: 951 },
  {
    owner: 'king',
    en: 'Two against the phoenix',
    episode: 1022,
    chapter: 1006,
  },
  {
    owner: 'king',
    en: 'The stars take the stage',
    episode: 1046,
    chapter: 1022,
  },
  { owner: 'king', en: 'The right hand', episode: 1063, chapter: 1036 },
  { owner: 'king', en: 'A visitor in Udon', episode: 1080, chapter: 1053 },
  { owner: 'queen', en: 'Queen the Plague', episode: 930, chapter: 935 },
  { owner: 'queen', en: 'A pot for bait', episode: 947, chapter: 947 },
  { owner: 'queen', en: 'Two Emperors', episode: 952, chapter: 951 },
  { owner: 'queen', en: 'A game of tag', episode: 1007, chapter: 994 },
  { owner: 'queen', en: 'The cure', episode: 1023, chapter: 1007 },
  { owner: 'queen', en: 'Sanji’s choice', episode: 1057, chapter: 1031 },
  { owner: 'queen', en: 'The last kick', episode: 1061, chapter: 1034 },
  { owner: 'queen', en: 'A visitor in Udon', episode: 1080, chapter: 1053 },
  { owner: 'ulti', en: 'The six arrive', episode: 982, chapter: 980 },
  { owner: 'ulti', en: 'Brother and sister', episode: 990, chapter: 983 },
  { owner: 'ulti', en: 'Say it', episode: 1008, chapter: 995 },
  { owner: 'ulti', en: 'For her brother', episode: 1033, chapter: 1013 },
  { owner: 'ulti', en: 'The Live Floor', episode: 1039, chapter: 1017 },
  { owner: 'black-maria', en: 'The six arrive', episode: 982, chapter: 980 },
  { owner: 'black-maria', en: 'On her lap', episode: 989, chapter: 982 },
  { owner: 'black-maria', en: 'A web for Sanji', episode: 1011, chapter: 997 },
  { owner: 'black-maria', en: 'The spider', episode: 1016, chapter: 998 },
  { owner: 'black-maria', en: 'Call for Robin', episode: 1021, chapter: 1005 },
  { owner: 'black-maria', en: 'The demon', episode: 1044, chapter: 1021 },
  { owner: 'sasaki', en: 'The six arrive', episode: 982, chapter: 980 },
  { owner: 'sasaki', en: 'Chained to a tree', episode: 989, chapter: 982 },
  { owner: 'sasaki', en: 'Freed by the blast', episode: 1000, chapter: 990 },
  {
    owner: 'sasaki',
    en: 'In the right-brain tower',
    episode: 1009,
    chapter: 996,
  },
  { owner: 'sasaki', en: 'The propeller', episode: 1042, chapter: 1019 },
]

describe('the Wano leads’ chronicles', () => {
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

// Every status step the group adds to a returning record (#2137, #1554):
// held by the enemy is `captured`, freed is `alive` again.
type Step = [status: string, episode: number, chapter: number]

const CAPTURES: [owner: string, steps: Step[]][] = [
  [
    'sasaki',
    [
      ['alive', 982, 980],
      ['captured', 989, 982],
      ['alive', 1000, 990],
    ],
  ],
  [
    'charlotte-linlin',
    [
      ['alive', 786, 831],
      ['captured', 947, 947],
      ['alive', 952, 951],
      ['unknown', 1077, 1050],
    ],
  ],
  [
    'sanji',
    [
      ['alive', 20, 43],
      ['captured', 347, 453],
      ['alive', 353, 458],
      ['captured', 580, 656],
      ['alive', 582, 657],
      ['captured', 640, 712],
      ['alive', 641, 712],
      ['captured', 842, 871],
      ['alive', 843, 872],
      ['captured', 1011, 997],
      ['alive', 1021, 1005],
    ],
  ],
  [
    'tama',
    [
      ['alive', 893, 911],
      ['captured', 900, 914],
      ['alive', 905, 917],
    ],
  ],
]

describe('the Wano captures', () => {
  it.each(CAPTURES)(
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

  it('files Hyogoro with the Ninja-Pirate-Mink-Samurai Alliance at 937/940', () => {
    const step = archive
      .datedOf(recordIn(archive, 'hyogoro'), 'affiliation')
      .find(({ value }) => value.en === 'Ninja-Pirate-Mink-Samurai Alliance')
    expect(step?.gate).toStrictEqual({
      revealedAtEpisode: 937,
      revealedAtChapter: 940,
    })
  })
})

// Kin’emon says in episode 912 that Ashura is the bandit Shutenmaru; the manga
// shows the bandit in chapter 921 but names him Ashura only in 924 (#2258).
describe('Ashura Doji as Shutenmaru', () => {
  it.each(['affiliation', 'epithet', 'status'] as const)(
    'waits for 912/924 in his %s',
    (field) => {
      const step = archive
        .datedOf(recordIn(archive, 'ashura-doji'), field)
        .find(({ gate }) => gate.revealedAtEpisode > 910)

      expect(step?.gate).toStrictEqual({
        revealedAtEpisode: 912,
        revealedAtChapter: 924,
      })
    },
  )

  it.each([
    { mode: 'episode', episode: 911 },
    { mode: 'chapter', chapter: 923 },
  ] as const)('shows none of it at %o', (bookmark) => {
    expect(
      opCharacterPage('ashura-doji', bookmark, 'en')?.detail.facts,
    ).toStrictEqual({
      mode: 'facts',
      origin: 'Wano Country',
      status: 'unknown',
    })
  })
})
