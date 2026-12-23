import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Every story of the Thriller Bark leads and seat holders (#2133), pinned to
// the episode and chapter that tell it, so no gate moves without a failing test.
const STORIES = [
  { owner: 'absalom', en: 'Up from the graves', episode: 343, chapter: 449 },
  {
    owner: 'absalom',
    en: 'The bride he has chosen',
    episode: 347,
    chapter: 453,
  },
  { owner: 'absalom', en: 'The bride vanishes', episode: 351, chapter: 457 },
  { owner: 'absalom', en: 'The kiss that misses', episode: 358, chapter: 463 },
  { owner: 'absalom', en: 'The stolen dream', episode: 359, chapter: 464 },
  { owner: 'absalom', en: 'The wedding crashed', episode: 366, chapter: 471 },
  {
    owner: 'absalom',
    en: 'Away from Thriller Bark',
    episode: 378,
    chapter: 486,
  },
  { owner: 'absalom', en: 'Killed for his power', episode: 917, chapter: 925 },
  {
    owner: 'hogback',
    en: 'Dinner with the doctor',
    episode: 340,
    chapter: 452,
  },
  { owner: 'hogback', en: 'The laboratory', episode: 344, chapter: 452 },
  { owner: 'hogback', en: 'Number 900', episode: 351, chapter: 457 },
  { owner: 'hogback', en: 'No real doctor', episode: 363, chapter: 468 },
  { owner: 'hogback', en: 'Trampled', episode: 364, chapter: 469 },
  {
    owner: 'hogback',
    en: 'Away from Thriller Bark',
    episode: 378,
    chapter: 486,
  },
  { owner: 'oars', en: 'Meat first', episode: 358, chapter: 472 },
  { owner: 'oars', en: 'Moria’s servant', episode: 366, chapter: 472 },
  { owner: 'oars', en: 'Horns in the ground', episode: 368, chapter: 473 },
  { owner: 'oars', en: 'Moria in the belly', episode: 370, chapter: 475 },
  { owner: 'oars', en: 'The right arm', episode: 371, chapter: 477 },
  { owner: 'oars', en: 'Only one Luffy', episode: 372, chapter: 479 },
  { owner: 'oars', en: 'A straight spine', episode: 373, chapter: 481 },
]

describe('the Thriller Bark leads’ chronicles', () => {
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

describe('the pin moved by the #2270 re-check', () => {
  // Chapter 468 tells the whole fall from the tower (Chapter_468); without the
  // pin, episode 363 would give 486.
  it('opens Jigoro’s fall at 363/468', () => {
    expect(
      archive
        .datedOf(recordIn(archive, 'jigoro'), 'chronicle')
        .find(({ value }) => value.title.en === 'Jump out of the window')?.gate,
    ).toStrictEqual({ revealedAtEpisode: 363, revealedAtChapter: 468 })
  })
})
