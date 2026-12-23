import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import { opCharacterPage, opRelationshipsPage } from '~/test/archive'
import { bookmarkAt, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// The Wano stories and dated steps whose pair the re-sourcing to wiki pages
// set or moved (#2274), with the first dated entry that shows each.
const FACTS = [
  {
    owner: 'tsurujo',
    field: 'chronicle',
    shows: 'Sweet red-bean soup',
    episode: 900,
    chapter: 914,
  },
  {
    owner: 'tsurujo',
    field: 'chronicle',
    shows: 'The stolen food',
    episode: 960,
    chapter: 959,
  },
  {
    owner: 'tsurujo',
    field: 'chronicle',
    shows: 'By her husband’s side',
    episode: 1083,
    chapter: 1056,
  },
  {
    owner: 'hatcha',
    field: 'chronicle',
    shows: 'Chasing the robot',
    episode: 1002,
    chapter: 991,
  },
  {
    owner: 'hatcha',
    field: 'chronicle',
    shows: 'Yamato’s blow',
    episode: 1009,
    chapter: 996,
  },
  {
    owner: 'kozuki-hiyori',
    field: 'chronicle',
    shows: 'The oiran’s secret',
    episode: 935,
    chapter: 938,
  },
  {
    owner: 'kozuki-hiyori',
    field: 'chronicle',
    shows: 'No mercy for Orochi',
    episode: 1071,
    chapter: 1044,
  },
  {
    owner: 'kozuki-hiyori',
    field: 'affiliation',
    shows: 'Komurasaki, oiran',
    episode: 935,
    chapter: 938,
  },
  {
    owner: 'kozuki-hiyori',
    field: 'epithet',
    shows: 'Komurasaki',
    episode: 935,
    chapter: 938,
  },
  {
    owner: 'komurasaki',
    field: 'affiliation',
    shows: 'Kozuki family, Hiyori',
    episode: 935,
    chapter: 938,
  },
  {
    owner: 'denjiro',
    field: 'chronicle',
    shows: 'The shopkeeper’s pot',
    episode: 960,
    chapter: 960,
  },
  {
    owner: 'denjiro',
    field: 'chronicle',
    shows: 'The last head',
    episode: 1075,
    chapter: 1048,
  },
  {
    owner: 'denjiro',
    field: 'origin',
    shows: 'Wano',
    episode: 960,
    chapter: 960,
  },
  {
    owner: 'kozuki-sukiyaki',
    field: 'origin',
    shows: 'Wano',
    episode: 960,
    chapter: 960,
  },
  {
    owner: 'shimotsuki-ushimaru',
    field: 'chronicle',
    shows: 'The same swordplay',
    episode: 1046,
    chapter: 1023,
  },
  {
    owner: 'shimotsuki-ushimaru',
    field: 'affiliation',
    shows: 'Ryuma',
    episode: 1046,
    chapter: 1023,
  },
  {
    owner: 'holdem',
    field: 'chronicle',
    shows: 'One blow',
    episode: 905,
    chapter: 917,
  },
  {
    owner: 'holdem',
    field: 'chronicle',
    shows: 'Who ate the food',
    episode: 959,
    chapter: 959,
  },
  {
    owner: 'speed',
    field: 'chronicle',
    shows: 'A dumpling and a new master',
    episode: 906,
    chapter: 918,
  },
  {
    owner: 'speed',
    field: 'chronicle',
    shows: 'On the way home',
    episode: 914,
    chapter: 923,
  },
  {
    owner: 'dobon',
    field: 'chronicle',
    shows: 'Inside the hippo',
    episode: 919,
    chapter: 926,
  },
  {
    owner: 'alpacaman',
    field: 'chronicle',
    shows: 'Questions and spit',
    episode: 929,
    chapter: 934,
  },
  {
    owner: 'daifugo',
    field: 'chronicle',
    shows: 'The plague rounds',
    episode: 947,
    chapter: 948,
  },
  {
    owner: 'daikoku',
    field: 'chronicle',
    shows: 'The intruder comes first',
    episode: 928,
    chapter: 933,
  },
  {
    owner: 'raijin',
    field: 'chronicle',
    shows: 'A skeleton in the castle',
    episode: 928,
    chapter: 933,
  },
  {
    owner: 'fujin',
    field: 'chronicle',
    shows: 'Afraid of a ghost',
    episode: 928,
    chapter: 933,
  },
  {
    owner: 'fuga',
    field: 'chronicle',
    shows: 'A bed of hair',
    episode: 1059,
    chapter: 1032,
  },
  {
    owner: 'fuga',
    field: 'chronicle',
    shows: 'The armory doors',
    episode: 1063,
    chapter: 1036,
  },
  {
    owner: 'kazenbo',
    field: 'chronicle',
    shows: 'Through the walls',
    episode: 1059,
    chapter: 1032,
  },
  {
    owner: 'kazenbo',
    field: 'chronicle',
    shows: 'The frozen bombs',
    episode: 1067,
    chapter: 1040,
  },
  {
    owner: 'kazenbo',
    field: 'chronicle',
    shows: 'The last order',
    episode: 1071,
    chapter: 1044,
  },
  {
    owner: 'hotei',
    field: 'chronicle',
    shows: 'A new master',
    episode: 995,
    chapter: 986,
  },
  {
    owner: 'hotei',
    field: 'chronicle',
    shows: 'Beaten with his samurai',
    episode: 1022,
    chapter: 1006,
  },
  {
    owner: 'hotei',
    field: 'status',
    shows: 'alive',
    episode: 995,
    chapter: 986,
  },
  {
    owner: 'hotei',
    field: 'affiliation',
    shows: 'Beasts Pirates',
    episode: 995,
    chapter: 986,
  },
  {
    owner: 'hotei',
    field: 'origin',
    shows: 'Wano',
    episode: 995,
    chapter: 986,
  },
  {
    owner: 'hotei',
    field: 'relationships',
    shows: 'kaido',
    episode: 995,
    chapter: 986,
  },
  {
    owner: 'hotei',
    field: 'relationships',
    shows: 'hyogoro',
    episode: 1022,
    chapter: 1006,
  },
  // Read off the chapter table from Hotei’s record until it moved to 995/986.
  {
    owner: 'sanji',
    field: 'chronicle',
    shows: 'Black Maria’s web',
    episode: 1020,
    chapter: 1006,
  },
  {
    owner: 'tony-tony-chopper',
    field: 'chronicle',
    shows: 'A cure for the ice demons',
    episode: 1023,
    chapter: 1007,
  },
  {
    owner: 'portgas-d-ace',
    field: 'chronicle',
    shows: 'A friend on Onigashima',
    episode: 1015,
    chapter: 1006,
  },
  {
    owner: 'kaido',
    field: 'chronicle',
    shows: 'A new country, and the shogun’s head',
    episode: 995,
    chapter: 986,
  },
  {
    owner: 'kaido',
    field: 'chronicle',
    shows: 'Five on the roof',
    episode: 1017,
    chapter: 1006,
  },
  {
    owner: 'daikoku',
    field: 'chronicle',
    shows: 'Among the beaten',
    episode: 1023,
    chapter: 1007,
  },
  {
    owner: 'hatcha',
    field: 'affiliation',
    shows: 'Numbers',
    episode: 1002,
    chapter: 1006,
  },
  {
    owner: 'daifugo',
    field: 'chronicle',
    shows: 'Tama’s guard',
    episode: 1039,
    chapter: 1018,
  },
  {
    owner: 'sasaki',
    field: 'relationships',
    shows: 'kyoshiro',
    episode: 989,
    chapter: 982,
  },
  {
    owner: 'urashima',
    field: 'relationships',
    shows: 'monkey-d-luffy',
    episode: 903,
    chapter: 916,
  },
  {
    owner: 'tsurujo',
    field: 'affiliation',
    shows: 'wife',
    episode: 911,
    chapter: 921,
  },
  {
    owner: 'tsurujo',
    field: 'relationships',
    shows: 'reunites',
    episode: 1080,
    chapter: 1053,
  },
  {
    owner: 'fuga',
    field: 'affiliation',
    shows: 'Numbers',
    episode: 1055,
    chapter: 1030,
  },
  {
    owner: 'kazenbo',
    field: 'relationships',
    shows: 'kanjuro',
    episode: 1055,
    chapter: 1030,
  },
  {
    owner: 'daikoku',
    field: 'relationships',
    shows: 'he served',
    episode: 995,
    chapter: 986,
  },
  {
    owner: 'fukurokuju',
    field: 'affiliation',
    shows: 'once leader',
    episode: 995,
    chapter: 986,
  },
  {
    owner: 'fukurokuju',
    field: 'affiliation',
    shows: 'side again',
    episode: 1025,
    chapter: 1008,
  },
] as const

describe('the re-sourced Wano facts', () => {
  it.each(FACTS)(
    'opens $owner’s $field “$shows” at $episode/$chapter',
    ({ owner, field, shows, episode, chapter }) => {
      const first = archive
        .datedOf(recordIn(archive, owner), field)
        .find(({ value }) => JSON.stringify(value).includes(shows))

      expect(first?.gate).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )
})

function pageAt(id: string, unit: string, count: number): string {
  return JSON.stringify(opCharacterPage(id, bookmarkAt(unit, count), 'en'))
}

// Chapter 1056 alone has Tsuru’s move to the capital; episode 1084, filler,
// alone has her last bowl of soup.
describe('Tsuru’s two farewells', () => {
  it.each([
    {
      title: 'By her husband’s side',
      unit: 'chapter',
      gate: 1056,
      other: 'episode',
      beyond: 1134,
    },
    {
      title: 'Soup and a goodbye',
      unit: 'episode',
      gate: 1084,
      other: 'chapter',
      beyond: 1106,
    },
  ])(
    'tells “$title” to $unit readers alone, from $gate',
    ({ title, unit, gate, other, beyond }) => {
      expect(pageAt('tsurujo', unit, gate)).toContain(title)
      expect(pageAt('tsurujo', unit, gate - 1)).not.toContain(title)
      expect(pageAt('tsurujo', other, beyond)).not.toContain(title)
    },
  )
})

// Hotei opens at his naming, his swords whole; Hyogoro breaks one later.
describe('Hotei’s record and drawings', () => {
  it('opens at 995/986 and is redrawn at 1022/1006', () => {
    const hotei = recordIn(archive, 'hotei')

    expect(hotei).toMatchObject({
      revealedAtEpisode: 995,
      revealedAtChapter: 986,
    })
    expect(archive.redrawn(hotei).map(({ gate }) => gate)).toMatchObject([
      { revealedAtEpisode: 1022, revealedAtChapter: 1006 },
    ])
  })
})

// No episode summary has Babanuki in the fight with Big Mom (episode 945).
describe('Babanuki’s warning to Queen', () => {
  it('tells it to chapter readers alone, from 946', () => {
    expect(pageAt('babanuki', 'chapter', 946)).toContain('Not over food')
    expect(pageAt('babanuki', 'chapter', 945)).not.toContain('Not over food')
    expect(pageAt('babanuki', 'episode', 1133)).not.toContain('Not over food')
  })
})

// Chapter 1053 and episode 1080 show her alive; the steps before it read
// “alive” too, so the whole timeline is pinned.
describe('Tsuru’s status', () => {
  it('turns back to alive at 1080/1053', () => {
    expect(
      archive
        .datedOf(recordIn(archive, 'tsurujo'), 'status')
        .map(({ value, gate }) => [
          value,
          gate.revealedAtEpisode,
          gate.revealedAtChapter,
        ]),
    ).toStrictEqual([
      ['alive', 899, 914],
      ['presumed-dead', 960, 959],
      ['alive', 1080, 1053],
    ])
  })
})

function cardOf(
  owner: string,
  target: string,
  bookmark: Bookmark,
): RelationshipView | undefined {
  return opRelationshipsPage(owner, bookmark, 'en').find(
    ({ person }) => person.id === target,
  )
}

// Both cards told these early: the staged death is chapter 974, Sasaki’s
// capture episode 989.
describe('what the cards tell', () => {
  it.each([
    ['kozuki-hiyori', 'denjiro'],
    ['komurasaki', 'denjiro'],
    ['denjiro', 'kozuki-hiyori'],
    ['kyoshiro', 'kozuki-hiyori'],
  ] as const)(
    'keeps the staged death off %s’s card at chapter 973',
    (owner, target) => {
      const card = JSON.stringify(
        cardOf(owner, target, bookmarkAt('chapter', 973)),
      )

      expect(card).toContain('raises her')
      expect(card).not.toMatch(/stages|fake her death/iu)
    },
  )

  it('ties Sasaki to the tree at episode 989, never before', () => {
    const at = bookmarkAt('episode', 989)
    const before = bookmarkAt('episode', 988)

    expect(cardOf('sasaki', 'kyoshiro', at)?.summary).toContain(
      'chains him to a tree',
    )
    expect(cardOf('sasaki', 'kyoshiro', before)).toBeUndefined()
  })

  // The story leaves the cave samurai without a name; only SBS 101 gives it.
  it('never ties Ushimaru to Yamato', () => {
    expect(
      cardOf('shimotsuki-ushimaru', 'yamato', bookmarkAt('chapter', 1100)),
    ).toBeUndefined()
    expect(
      cardOf('yamato', 'shimotsuki-ushimaru', bookmarkAt('chapter', 1100)),
    ).toBeUndefined()
  })
})
