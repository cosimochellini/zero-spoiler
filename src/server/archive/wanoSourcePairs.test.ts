import { describe, expect, it } from 'vitest'

import { opCharacterPage } from '~/test/archive'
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
    shows: 'The orphan and the pot',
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

function tsuruAt(unit: string, count: number): string {
  return JSON.stringify(
    opCharacterPage('tsurujo', bookmarkAt(unit, count), 'en'),
  )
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
      expect(tsuruAt(unit, gate)).toContain(title)
      expect(tsuruAt(unit, gate - 1)).not.toContain(title)
      expect(tsuruAt(other, beyond)).not.toContain(title)
    },
  )
})
