import { describe, expect, it } from 'vitest'

import { recordIn, stageMissedAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Dated facts of the other sagas whose pair was wrong (#2306), with the first
// dated entry that shows each one.
const FACTS = [
  // Chapter 174 has the talk as Mr. Prince and the fallen bridge (#2381).
  {
    owner: 'crocodile',
    field: 'chronicle',
    shows: 'The key and the flood',
    episode: 108,
    chapter: 174,
  },
  {
    owner: 'sanji',
    field: 'chronicle',
    shows: 'A call from Mr. Prince',
    episode: 108,
    chapter: 174,
  },
  {
    owner: 'kalifa',
    field: 'chronicle',
    shows: 'Soap bubbles',
    episode: 296,
    chapter: 412,
  },
  {
    owner: 'rob-lucci',
    field: 'chronicle',
    shows: 'The awakened leopard',
    episode: 1101,
    chapter: 1070,
  },
  {
    owner: 'nefertari-vivi',
    field: 'chronicle',
    shows: "Out through Wapol's teeth",
    episode: 1120,
    chapter: 1086,
  },
  {
    owner: 'nefertari-lili',
    field: 'epithet',
    shows: 'Nefertari D. Lili',
    episode: 1119,
    chapter: 1085,
  },
  {
    owner: 'manmayer-gunko',
    field: 'epithet',
    shows: 'Manmayer Gunko',
    episode: 1167,
    chapter: 1137,
  },
  {
    owner: 'gyukimaru',
    field: 'epithet',
    shows: 'Onimaru',
    episode: 954,
    chapter: 953,
  },
  {
    owner: 'gyukimaru',
    field: 'affiliation',
    shows:
      'Shimotsuki family, Onimaru, fox of the daimyo of Ringo, guardian of the region’s graves',
    episode: 954,
    chapter: 953,
  },
  {
    owner: 'gyukimaru',
    field: 'relationships',
    shows:
      'The fox Onimaru takes Gyukimaru’s shape and continues collecting weapons after Kawamatsu disappears.',
    episode: 954,
    chapter: 953,
  },
  // His record opens at chapter 962, so the manga waits for his card.
  {
    owner: 'gyukimaru',
    field: 'relationships',
    shows:
      'Onimaru was Ushimaru’s companion before guarding the graves of Ringo.',
    episode: 954,
    chapter: 962,
  },
] as const

describe('the One Piece facts', () => {
  it.each(FACTS)(
    'opens $owner’s $field “$shows” at $episode/$chapter',
    ({ owner, field, shows, episode, chapter }) => {
      const first = archive
        .datedOf(recordIn(archive, owner), field)
        .find(({ value }) => JSON.stringify(value).includes(`"${shows}"`))

      expect(first?.gate).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )
})

// Bounties are numbers, so no quoted text finds them.
describe('the first bounties of the Dressrosa pirates', () => {
  it.each([
    { owner: 'bartolomeo', bounty: 150_000_000, episode: 636, chapter: 706 },
    { owner: 'cavendish', bounty: 280_000_000, episode: 634, chapter: 704 },
  ])('opens $owner’s at $episode/$chapter', (row) => {
    const first = archive
      .datedOf(recordIn(archive, row.owner), 'bounty')
      .find(({ value }) => value === row.bounty)

    expect(first?.gate).toMatchObject({
      revealedAtEpisode: row.episode,
      revealedAtChapter: row.chapter,
    })
  })
})

describe('the drawing of Kalifa with her bubbles', () => {
  // Chapter 407 first shows them and chapter 408 names the soap, both in
  // episode 293 (#2306).
  it('waits for 293/408', () => {
    expect(
      stageMissedAt(archive, 'kalifa', { episode: 293, chapter: 408 }),
    ).toStrictEqual([])
  })
})
