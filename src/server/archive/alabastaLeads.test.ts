import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

/**
 * The stories of the Alabasta leads and seat holders (#2129), each with the
 * gate its pin opens it at. Every pin sits at or below the chapter the table
 * derives for its episode, so none of them moves the table.
 */
const STORIES = [
  { owner: 'mr-3', en: 'Orders on holiday', episode: 70, chapter: 120 },
  { owner: 'mr-3', en: 'A work of art in wax', episode: 73, chapter: 120 },
  { owner: 'mr-3', en: 'Lit by his own hair', episode: 76, chapter: 126 },
  { owner: 'mr-3', en: 'No second chance', episode: 104, chapter: 166 },
  { owner: 'mr-3', en: 'A way out made of wax', episode: 109, chapter: 176 },
  {
    owner: 'mr-3',
    en: 'A cell in the Wild Beast Hell',
    episode: 424,
    chapter: 527,
  },
  {
    owner: 'mr-3',
    en: 'A wall against the poison',
    episode: 449,
    chapter: 546,
  },
  { owner: 'mr-3', en: 'A key for Ace', episode: 480, chapter: 571 },
  { owner: 'bon-clay', en: 'Sent after Mr. 3', episode: 78, chapter: 133 },
  {
    owner: 'bon-clay',
    en: 'A friend fished out of the sea',
    episode: 92,
    chapter: 156,
  },
  {
    owner: 'bon-clay',
    en: 'The king who burns Nanohana',
    episode: 107,
    chapter: 172,
  },
  { owner: 'bon-clay', en: 'Nami’s face', episode: 116, chapter: 189 },
  { owner: 'bon-clay', en: 'Friends to the end', episode: 129, chapter: 215 },
  {
    owner: 'bon-clay',
    en: 'Dancing in the Starvation Hell',
    episode: 432,
    chapter: 531,
  },
  { owner: 'bon-clay', en: 'Hours of cheering', episode: 441, chapter: 539 },
  { owner: 'bon-clay', en: 'The Gates of Justice', episode: 451, chapter: 548 },
  { owner: 'wapol', en: 'The man who eats ships', episode: 79, chapter: 133 },
  { owner: 'wapol', en: 'Back on Drum', episode: 82, chapter: 136 },
  { owner: 'wapol', en: 'A flag on his castle', episode: 87, chapter: 147 },
  { owner: 'wapol', en: 'Out of the kingdom', episode: 89, chapter: 151 },
  { owner: 'wapol', en: 'A king at the Reverie', episode: 885, chapter: 906 },
  {
    owner: 'wapol',
    en: 'What he saw through the wall',
    episode: 1119,
    chapter: 1085,
  },
  {
    owner: 'kureha',
    en: 'The doctor who comes down when she likes',
    episode: 82,
    chapter: 136,
  },
  { owner: 'kureha', en: 'Patients in the castle', episode: 84, chapter: 140 },
  { owner: 'kureha', en: 'Poison in the soup', episode: 86, chapter: 145 },
  { owner: 'kureha', en: 'Pink snow', episode: 91, chapter: 154 },
  { owner: 'kureha', en: 'A poster from the sea', episode: 324, chapter: 440 },
  {
    owner: 'hiluluk',
    en: 'The quack and the reindeer',
    episode: 85,
    chapter: 143,
  },
  { owner: 'hiluluk', en: 'When a man dies', episode: 86, chapter: 145 },
  {
    owner: 'hiluluk',
    en: 'Cherry blossoms on Drum',
    episode: 90,
    chapter: 153,
  },
  {
    owner: 'nefertari-cobra',
    en: 'The king of Alabasta',
    episode: 93,
    chapter: 160,
  },
  {
    owner: 'nefertari-cobra',
    en: 'Crocodile’s question',
    episode: 118,
    chapter: 193,
  },
  {
    owner: 'nefertari-cobra',
    en: 'Out of the tomb',
    episode: 127,
    chapter: 211,
  },
  {
    owner: 'nefertari-cobra',
    en: 'The end of the Warlords',
    episode: 957,
    chapter: 956,
  },
  {
    owner: 'nefertari-cobra',
    en: 'News from the Reverie',
    episode: 1081,
    chapter: 1054,
  },
  {
    owner: 'nefertari-cobra',
    en: 'Cobra’s last message',
    episode: 1119,
    chapter: 1085,
  },
]

describe('the Alabasta leads’ chronicles', () => {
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
