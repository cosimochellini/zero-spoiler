import { describe, expect, it } from 'vitest'

import { recordIn, stageMissedAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Dated facts of the Summit War records whose pair was wrong (#2240), with
// the first dated entry that shows each one.
const FACTS = [
  {
    owner: 'basil-hawkins',
    field: 'affiliation',
    shows: 'Beasts Pirates, headliner',
    episode: 894,
    chapter: 911,
  },
  {
    owner: 'x-drake',
    field: 'affiliation',
    shows: 'Beasts Pirates, headliner',
    episode: 894,
    chapter: 912,
  },
  {
    owner: 'capone-bege',
    field: 'affiliation',
    shows: 'Big Mom Pirates, member',
    episode: 762,
    chapter: 812,
  },
  {
    owner: 'capone-bege',
    field: 'affiliation',
    shows: 'Big Mom Pirates, combatant',
    episode: 826,
    chapter: 857,
  },
  {
    owner: 'capone-bege',
    field: 'devilFruit',
    shows: 'castle-castle-fruit',
    episode: 763,
    chapter: 812,
  },
  {
    owner: 'capone-bege',
    field: 'affiliation',
    shows: 'Fire Tank Pirates, on the run',
    episode: 843,
    chapter: 872,
  },
  {
    owner: 'sentomaru',
    field: 'affiliation',
    shows: 'Marines, in command of the Seraphim at Egghead',
    episode: 1100,
    chapter: 1069,
  },
  {
    owner: 'emporio-ivankov',
    field: 'origin',
    shows: 'Kamabakka Kingdom',
    episode: 439,
    chapter: 538,
  },
  {
    owner: 'emporio-ivankov',
    field: 'devilFruit',
    shows: 'horm-horm-fruit',
    episode: 440,
    chapter: 538,
  },
  {
    owner: 'emporio-ivankov',
    field: 'relationships',
    shows: 'Prisoner who seeks his help',
    episode: 439,
    chapter: 538,
  },
  {
    owner: 'emporio-ivankov',
    field: 'relationships',
    shows: 'Patient he treats',
    episode: 439,
    chapter: 538,
  },
  {
    owner: 'emporio-ivankov',
    field: 'relationships',
    shows: 'Revolutionary leader',
    episode: 441,
    chapter: 539,
  },
  {
    owner: 'monkey-d-dragon',
    field: 'relationships',
    shows: 'Revolutionary comrade',
    episode: 441,
    chapter: 539,
  },
  {
    owner: 'bon-clay',
    field: 'relationships',
    shows: 'Healer he seeks',
    episode: 440,
    chapter: 538,
  },
  {
    owner: 'marshall-d-teach',
    field: 'chronicle',
    shows: 'A bargaining chip',
    episode: 513,
    chapter: 595,
  },
  {
    owner: 'edward-newgate',
    field: 'chronicle',
    shows: 'Twenty-three ships, gone',
    episode: 417,
    chapter: 523,
  },
  {
    owner: 'monkey-d-dragon',
    field: 'chronicle',
    shows: 'A friend inside Impel Down',
    episode: 441,
    chapter: 539,
  },
  {
    owner: 'shanks',
    field: 'chronicle',
    shows: 'A single blow',
    episode: 1112,
    chapter: 1079,
  },
  {
    owner: 'hibari',
    field: 'chronicle',
    shows: 'The Prince says no',
    episode: 1090,
    chapter: 1061,
  },
] as const

describe('the Summit War facts', () => {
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

  // A bounty is a number, so no quoted text finds it.
  it('raises Bege’s bounty at 763/812', () => {
    const raised = archive
      .datedOf(recordIn(archive, 'capone-bege'), 'bounty')
      .find(({ value }) => value === 300_000_000)

    expect(raised?.gate).toMatchObject({
      revealedAtEpisode: 763,
      revealedAtChapter: 812,
    })
  })
})

describe('the drawings of Ivankov', () => {
  it.each([
    { shows: 'the needle', episode: 439, chapter: 538 },
    { shows: 'the pennant', episode: 441, chapter: 539 },
  ])('show $shows at $episode/$chapter', ({ episode, chapter }) => {
    expect(
      stageMissedAt(archive, 'emporio-ivankov', { episode, chapter }),
    ).toStrictEqual([])
  })
})
