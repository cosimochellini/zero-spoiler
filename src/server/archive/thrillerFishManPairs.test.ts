import { describe, expect, it } from 'vitest'

import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { opRelationshipsPage } from '~/test/archive'
import { gateCases, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// The cards of the Thriller Bark and Fish-Man Island records whose first pair
// was wrong (#2338), in both media: closed one count before it, open at it.
const CARDS = [
  { owner: 'perona', person: 'kumashi', episode: 345, chapter: 451 },
  { owner: 'kumashi', person: 'perona', episode: 345, chapter: 451 },
  { owner: 'neptune', person: 'shirahoshi', episode: 532, chapter: 618 },
  { owner: 'megalo', person: 'shirahoshi', episode: 532, chapter: 618 },
  { owner: 'shirahoshi', person: 'neptune', episode: 532, chapter: 618 },
  { owner: 'shirahoshi', person: 'megalo', episode: 532, chapter: 618 },
  {
    owner: 'shirahoshi',
    person: 'vander-decken-ix',
    episode: 532,
    chapter: 618,
  },
  // They need no tower, so they stay where they were.
  { owner: 'neptune', person: 'fukaboshi', episode: 531, chapter: 618 },
  { owner: 'megalo', person: 'monkey-d-luffy', episode: 531, chapter: 618 },
]

// Dated steps moved with them.
const STEPS = [
  {
    owner: 'hogback',
    shows: 'Thriller Bark, surgeon',
    episode: 340,
    chapter: 452,
  },
  {
    owner: 'hogback',
    shows: 'Thriller Bark Pirates, surgeon',
    episode: 349,
    chapter: 455,
  },
  // Spoil names the Victims’ Association at 375/483, not before.
  {
    owner: 'risky-brothers',
    shows: 'Rolling Pirates',
    episode: 370,
    chapter: 476,
  },
  {
    owner: 'hyouzou',
    shows: 'New Fish-Man Pirates, assassin',
    episode: 529,
    chapter: 610,
  },
]

/** The people on an owner's cards at a bookmark. */
function peopleOn(owner: string, bookmark: Bookmark, locale: Locale): string[] {
  return opRelationshipsPage(owner, bookmark, locale).map(
    ({ person }) => person.id,
  )
}

describe('the Thriller Bark and Fish-Man Island facts', () => {
  it.each(gateCases(CARDS, archive.series))(
    'open $owner’s card on $person at $unit $gate in $locale, never before',
    ({ owner, person, before, reached, locale }) => {
      const shown = [before, reached].map((bookmark) =>
        peopleOn(owner, bookmark, locale).includes(person),
      )

      expect(shown).toStrictEqual([false, true])
    },
  )

  it.each(STEPS)(
    'open $owner’s affiliation “$shows” at $episode/$chapter',
    ({ owner, shows, episode, chapter }) => {
      const first = archive
        .datedOf(recordIn(archive, owner), 'affiliation')
        .find(({ value }) => JSON.stringify(value).includes(`"${shows}"`))

      expect(first?.gate).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )
})
