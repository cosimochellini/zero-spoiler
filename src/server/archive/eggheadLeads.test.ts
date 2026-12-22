import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

/**
 * The stories of the Egghead leads and seat holders (#2138), each with the
 * gate its pin opens it at. A story several of them share is listed once per
 * owner. Every pin sits at or below the chapter the table derives for its
 * episode, so none of them moves the table.
 */
const STORIES = [
  { owner: 'ahiru', en: 'Bets on the shore', episode: 1116, chapter: 1082 },
  { owner: 'ushiano', en: 'Bets on the shore', episode: 1116, chapter: 1082 },
  { owner: 'jiron', en: 'Bets on the shore', episode: 1116, chapter: 1082 },
  { owner: 'gambo', en: 'Bets on the shore', episode: 1116, chapter: 1082 },
  { owner: 'vegapunk', en: 'Stuck in the robot', episode: 1096, chapter: 1066 },
  { owner: 'vegapunk', en: 'Punk Records', episode: 1097, chapter: 1067 },
  {
    owner: 'vegapunk',
    en: 'Take me off this island',
    episode: 1098,
    chapter: 1068,
  },
  {
    owner: 'vegapunk',
    en: 'A name erased from history',
    episode: 1100,
    chapter: 1069,
  },
  { owner: 'vegapunk', en: 'A promise to Kuma', episode: 1104, chapter: 1072 },
  {
    owner: 'vegapunk',
    en: 'Locked up with the agents',
    episode: 1108,
    chapter: 1076,
  },
  {
    owner: 'vegapunk',
    en: 'One Vegapunk is enough',
    episode: 1111,
    chapter: 1078,
  },
  { owner: 'vegapunk', en: 'Free again', episode: 1123, chapter: 1089 },
  { owner: 'vegapunk', en: 'York’s password', episode: 1126, chapter: 1092 },
  {
    owner: 'vegapunk',
    en: 'The price of a cure',
    episode: 1133,
    chapter: 1099,
  },
  {
    owner: 'vegapunk',
    en: 'Saturn’s conditions',
    episode: 1134,
    chapter: 1100,
  },
  { owner: 'vegapunk', en: 'The last operation', episode: 1136, chapter: 1102 },
  { owner: 'vegapunk', en: 'A gift from Kuma', episode: 1137, chapter: 1103 },
  {
    owner: 'vegapunk',
    en: 'A switch to shut him down',
    episode: 1138,
    chapter: 1104,
  },
  { owner: 'vegapunk', en: 'Research in ruins', episode: 1139, chapter: 1105 },
  {
    owner: 'vegapunk',
    en: 'The highest authority',
    episode: 1140,
    chapter: 1106,
  },
  { owner: 'vegapunk', en: 'The last heartbeat', episode: 1142, chapter: 1108 },
  { owner: 'vegapunk', en: 'The sea rose', episode: 1149, chapter: 1116 },
  { owner: 'vegapunk', en: 'Two weeks before', episode: 1154, chapter: 1123 },
  { owner: 'jaygarcia-saturn', en: 'A shame', episode: 1105, chapter: 1073 },
  {
    owner: 'jaygarcia-saturn',
    en: 'A test for the Mother Flame',
    episode: 1120,
    chapter: 1086,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Three things to keep',
    episode: 1124,
    chapter: 1090,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Pinned down',
    episode: 1129,
    chapter: 1095,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Born to be slaves',
    episode: 1130,
    chapter: 1096,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Saturn’s conditions',
    episode: 1134,
    chapter: 1100,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'The last operation',
    episode: 1136,
    chapter: 1102,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Where her power came from',
    episode: 1137,
    chapter: 1103,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'The switch that failed',
    episode: 1138,
    chapter: 1104,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Only the two of them',
    episode: 1140,
    chapter: 1106,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'A touch from Devon',
    episode: 1141,
    chapter: 1107,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'The broadcast begins',
    episode: 1142,
    chapter: 1108,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Five on Egghead',
    episode: 1144,
    chapter: 1110,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'A face from Ohara',
    episode: 1148,
    chapter: 1114,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Two hundred years ago',
    episode: 1150,
    chapter: 1117,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Two fists of Nika',
    episode: 1152,
    chapter: 1121,
  },
  {
    owner: 'jaygarcia-saturn',
    en: 'Sent back to Mary Geoise',
    episode: 1153,
    chapter: 1122,
  },
  { owner: 'jaygarcia-saturn', en: 'Only bones', episode: 1155, chapter: 1125 },
  {
    owner: 'marcus-mars',
    en: 'A test for the Mother Flame',
    episode: 1120,
    chapter: 1086,
  },
  {
    owner: 'marcus-mars',
    en: 'A hostage on the line',
    episode: 1124,
    chapter: 1090,
  },
  { owner: 'marcus-mars', en: 'Five on Egghead', episode: 1144, chapter: 1110 },
  {
    owner: 'marcus-mars',
    en: 'Insects get squashed',
    episode: 1145,
    chapter: 1111,
  },
  { owner: 'marcus-mars', en: 'A decoy', episode: 1147, chapter: 1113 },
  {
    owner: 'marcus-mars',
    en: 'Two hundred years ago',
    episode: 1150,
    chapter: 1117,
  },
  {
    owner: 'marcus-mars',
    en: 'Launched into the sky',
    episode: 1151,
    chapter: 1119,
  },
  {
    owner: 'marcus-mars',
    en: 'Science and Defence',
    episode: 1155,
    chapter: 1125,
  },
  {
    owner: 'topman-warcury',
    en: 'A test for the Mother Flame',
    episode: 1120,
    chapter: 1086,
  },
  {
    owner: 'topman-warcury',
    en: 'A hostage on the line',
    episode: 1124,
    chapter: 1090,
  },
  {
    owner: 'topman-warcury',
    en: 'Five on Egghead',
    episode: 1144,
    chapter: 1110,
  },
  {
    owner: 'topman-warcury',
    en: 'Blades for tusks',
    episode: 1145,
    chapter: 1111,
  },
  {
    owner: 'topman-warcury',
    en: 'Not the power plant',
    episode: 1147,
    chapter: 1113,
  },
  {
    owner: 'topman-warcury',
    en: 'Two hundred years ago',
    episode: 1150,
    chapter: 1117,
  },
  {
    owner: 'topman-warcury',
    en: 'A broken tusk',
    episode: 1151,
    chapter: 1119,
  },
  {
    owner: 'topman-warcury',
    en: 'Sent back to Mary Geoise',
    episode: 1153,
    chapter: 1122,
  },
  {
    owner: 'topman-warcury',
    en: 'Science and Defence',
    episode: 1155,
    chapter: 1125,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'A test for the Mother Flame',
    episode: 1120,
    chapter: 1086,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'A hostage on the line',
    episode: 1124,
    chapter: 1090,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'Five on Egghead',
    episode: 1144,
    chapter: 1110,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'A bite for Sanji',
    episode: 1147,
    chapter: 1113,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'The cloud cut through',
    episode: 1149,
    chapter: 1115,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'Two Kitetsu',
    episode: 1150,
    chapter: 1117,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'In the way of the Sunny',
    episode: 1152,
    chapter: 1120,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'Sent back to Mary Geoise',
    episode: 1153,
    chapter: 1122,
  },
  {
    owner: 'ethanbaron-v-nusjuro',
    en: 'Science and Defence',
    episode: 1155,
    chapter: 1125,
  },
  {
    owner: 'shepherd-ju-peter',
    en: 'A test for the Mother Flame',
    episode: 1120,
    chapter: 1086,
  },
  {
    owner: 'shepherd-ju-peter',
    en: 'A hostage on the line',
    episode: 1124,
    chapter: 1090,
  },
  {
    owner: 'shepherd-ju-peter',
    en: 'Five on Egghead',
    episode: 1144,
    chapter: 1110,
  },
  {
    owner: 'shepherd-ju-peter',
    en: 'A building in his mouth',
    episode: 1146,
    chapter: 1112,
  },
  {
    owner: 'shepherd-ju-peter',
    en: 'Two hundred years ago',
    episode: 1150,
    chapter: 1117,
  },
  { owner: 'shepherd-ju-peter', en: 'Spat out', episode: 1151, chapter: 1119 },
  {
    owner: 'shepherd-ju-peter',
    en: 'An arm bitten off',
    episode: 1152,
    chapter: 1120,
  },
  {
    owner: 'shepherd-ju-peter',
    en: 'Sent back to Mary Geoise',
    episode: 1153,
    chapter: 1122,
  },
  {
    owner: 'shepherd-ju-peter',
    en: 'Science and Defence',
    episode: 1155,
    chapter: 1125,
  },
]

describe('the Egghead leads’ chronicles', () => {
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

describe('Vegapunk in the Labophase cell', () => {
  // Sealed in a tube with the vanished agents at 1108/1076 (#1554: held by an
  // enemy is captured), free again around the chained York at 1123/1089.
  it('is captured from 1108/1076 to 1123/1089', () => {
    expect(
      archive
        .datedOf(recordIn(archive, 'vegapunk'), 'status')
        .map(({ gate, value }) => [
          value,
          gate.revealedAtEpisode,
          gate.revealedAtChapter,
        ]),
    ).toStrictEqual([
      ['alive', 1096, 1066],
      ['captured', 1108, 1076],
      ['alive', 1123, 1089],
      ['deceased', 1142, 1108],
    ])
  })
})

describe('the Elders at the turns of Egghead', () => {
  const SATURN = recordIn(archive, 'jaygarcia-saturn')
  const GARLING = recordIn(archive, 'figarland-garling')

  /** The forms as each language names them, Saturn's first. */
  const FORMS = {
    en: ['gyuki', 'itsumade', 'fengxi', 'bakotsu', 'sandworm'],
    it: ['gyuki', 'itsumade', 'houki', 'bakotsu', 'verme delle sabbie'],
  }

  /** The forms Saturn's reached stories name at a bookmark. */
  const formsTold = (at: Bookmark, locale: 'en' | 'it'): string[] => {
    const told = archive
      .reachedOf(readerFor(archive, at, locale), SATURN, 'chronicle')
      .map(({ value }) => value.body[locale])
      .join(' ')

    return FORMS[locale].filter((form) => told.includes(form))
  }

  /** Saturn's role and Garling's at a bookmark, in English. */
  const rolesAt = (at: Bookmark): (string | undefined)[] =>
    [SATURN, GARLING].map(
      (elder) => archive.roleOf(readerFor(archive, at, 'en'), elder)?.en,
    )

  it.each([
    [
      { mode: 'episode', episode: 1143 },
      { mode: 'episode', episode: 1144 },
    ],
    [
      { mode: 'chapter', chapter: 1109 },
      { mode: 'chapter', chapter: 1110 },
    ],
  ] satisfies [Bookmark, Bookmark][])(
    'names the five beast forms after %j, at %j',
    (before, at) => {
      for (const locale of ['en', 'it'] as const) {
        expect(formsTold(before, locale)).toStrictEqual([])
        expect(formsTold(at, locale)).toStrictEqual(FORMS[locale])
      }
    },
  )

  it.each([
    [
      { mode: 'episode', episode: 1154 },
      { mode: 'episode', episode: 1155 },
    ],
    [
      { mode: 'chapter', chapter: 1124 },
      { mode: 'chapter', chapter: 1125 },
    ],
  ] satisfies [Bookmark, Bookmark][])(
    'passes Saturn’s role to Garling after %j, at %j',
    (before, at) => {
      expect(rolesAt(before)).toStrictEqual([
        'One of the Five Elders',
        'Supreme Commander of the Knights of God',
      ])
      expect(rolesAt(at)).toStrictEqual([
        'Former Elder',
        'One of the Five Elders',
      ])
    },
  )
})
