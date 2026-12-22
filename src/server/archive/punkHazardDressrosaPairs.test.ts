import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Dated facts of the Punk Hazard and Dressrosa records whose pair was wrong
// (#2242), with the first dated entry that shows each one.
const FACTS = [
  {
    owner: 'bellamy',
    field: 'affiliation',
    shows: 'Colosseum gladiator under Doflamingo’s flag',
    episode: 633,
    chapter: 704,
  },
  {
    owner: 'vergo',
    field: 'affiliation',
    shows: 'Doflamingo’s man, turned on his own G-5 Marines',
    episode: 606,
    chapter: 680,
  },
  {
    owner: 'trebol',
    field: 'affiliation',
    shows: 'Donquixote Pirates',
    episode: 629,
    chapter: 700,
  },
  {
    owner: 'trebol',
    field: 'devilFruit',
    shows: 'stick-stick-fruit',
    episode: 669,
    chapter: 737,
  },
  {
    owner: 'trebol',
    field: 'relationships',
    shows: 'Trebol stays at Doflamingo’s side and follows his orders.',
    episode: 629,
    chapter: 700,
  },
  {
    owner: 'diamante',
    field: 'affiliation',
    shows: 'Donquixote Pirates; colosseum hero',
    episode: 632,
    chapter: 702,
  },
  {
    owner: 'diamante',
    field: 'epithet',
    shows: 'Hero of the Colosseum',
    episode: 632,
    chapter: 702,
  },
  {
    owner: 'diamante',
    field: 'relationships',
    shows: 'Doflamingo trusts Diamante to guard the tournament’s prize.',
    episode: 632,
    chapter: 702,
  },
  {
    owner: 'elizabello-ii',
    field: 'epithet',
    shows: 'the Fighting King',
    episode: 636,
    chapter: 708,
  },
  {
    owner: 'rebecca',
    field: 'epithet',
    shows: 'the Undefeated Woman',
    episode: 634,
    chapter: 706,
  },
  {
    owner: 'cavendish',
    field: 'epithet',
    shows: 'the Pirate Prince; White Horse',
    episode: 634,
    chapter: 704,
  },
  {
    owner: 'bartolomeo',
    field: 'devilFruit',
    shows: 'barrier-barrier-fruit',
    episode: 638,
    chapter: 709,
  },
  {
    owner: 'kanjuro',
    field: 'devilFruit',
    shows: 'brush-brush-fruit',
    episode: 977,
    chapter: 974,
  },
  {
    owner: 'wicca',
    field: 'chronicle',
    shows: 'She was watching all along',
    episode: 667,
    chapter: 735,
  },
  {
    owner: 'raizo',
    field: 'affiliation',
    shows: 'Ninja of Wano, in hiding on Zou',
    episode: 768,
    chapter: 817,
  },
  {
    owner: 'raizo',
    field: 'epithet',
    shows: 'Raizo of the Mist',
    episode: 768,
    chapter: 817,
  },
  {
    owner: 'raizo',
    field: 'origin',
    shows: 'Wano Country',
    episode: 768,
    chapter: 817,
  },
  {
    owner: 'raizo',
    field: 'relationships',
    shows:
      'Nekomamushi keeps Raizo safe inside the Whale Tree despite the destruction outside.',
    episode: 768,
    chapter: 817,
  },
  {
    owner: 'inuarashi',
    field: 'relationships',
    shows:
      'Inuarashi refuses to surrender Raizo despite the torture inflicted on Zou.',
    episode: 768,
    chapter: 817,
  },
  {
    owner: 'nekomamushi',
    field: 'relationships',
    shows:
      'Nekomamushi keeps Raizo hidden despite Jack’s torture of the minks.',
    episode: 768,
    chapter: 817,
  },
  // The steps of #2306.
  {
    owner: 'vergo',
    field: 'epithet',
    shows: 'Demon Bamboo',
    episode: 606,
    chapter: 680,
  },
  {
    owner: 'rebecca',
    field: 'epithet',
    shows: 'the Undefeated Woman; the Phantom Princess',
    episode: 651,
    chapter: 721,
  },
  {
    owner: 'rebecca',
    field: 'status',
    shows: 'alive',
    episode: 634,
    chapter: 706,
  },
  {
    owner: 'bartolomeo',
    field: 'status',
    shows: 'alive',
    episode: 635,
    chapter: 706,
  },
  {
    owner: 'bartolomeo',
    field: 'affiliation',
    shows: 'Barto Club, captain',
    episode: 636,
    chapter: 706,
  },
  {
    owner: 'bartolomeo',
    field: 'epithet',
    shows: 'the Cannibal',
    episode: 636,
    chapter: 706,
  },
  {
    owner: 'bartolomeo',
    field: 'origin',
    shows: 'East Blue',
    episode: 650,
    chapter: 720,
  },
  {
    owner: 'cavendish',
    field: 'affiliation',
    shows: 'Beautiful Pirates, captain',
    episode: 634,
    chapter: 704,
  },
  {
    owner: 'cavendish',
    field: 'status',
    shows: 'alive',
    episode: 634,
    chapter: 704,
  },
  {
    owner: 'dagama',
    field: 'chronicle',
    shows: 'Plots in the waiting room',
    episode: 633,
    chapter: 706,
  },
  {
    owner: 'abdullah',
    field: 'chronicle',
    shows: 'Former bounty hunters',
    episode: 633,
    chapter: 706,
  },
  {
    owner: 'jeet',
    field: 'chronicle',
    shows: 'Named in one breath',
    episode: 633,
    chapter: 706,
  },
] as const

describe('the Punk Hazard and Dressrosa facts', () => {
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
