import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Every story of the Skypiea leads and seat holders (#2130), pinned to the
// episode and chapter that tell it, so no gate moves without a failing test.
const STORIES = [
  {
    owner: 'masira',
    en: 'Everything that sinks here',
    episode: 144,
    chapter: 222,
  },
  { owner: 'masira', en: 'Over the side', episode: 145, chapter: 222 },
  { owner: 'masira', en: 'A bird of gold', episode: 149, chapter: 230 },
  { owner: 'masira', en: 'A new dream', episode: 195, chapter: 303 },
  { owner: 'shoujou', en: 'A toll to pass', episode: 147, chapter: 226 },
  { owner: 'shoujou', en: 'Good guys after all', episode: 148, chapter: 229 },
  { owner: 'shoujou', en: 'Into the whirlpool', episode: 152, chapter: 236 },
  {
    owner: 'montblanc-cricket',
    en: 'The chestnut in the water',
    episode: 148,
    chapter: 229,
  },
  {
    owner: 'montblanc-cricket',
    en: 'No right to the gold',
    episode: 150,
    chapter: 231,
  },
  {
    owner: 'montblanc-cricket',
    en: 'Nobody has proved otherwise',
    episode: 152,
    chapter: 235,
  },
  {
    owner: 'montblanc-cricket',
    en: 'Shadows on the clouds',
    episode: 193,
    chapter: 299,
  },
  { owner: 'gan-fall', en: 'On the house', episode: 153, chapter: 241 },
  {
    owner: 'gan-fall',
    en: 'People who do not follow the rules',
    episode: 162,
    chapter: 248,
  },
  {
    owner: 'gan-fall',
    en: 'Into the sea of clouds',
    episode: 164,
    chapter: 250,
  },
  { owner: 'gan-fall', en: 'Six years ago', episode: 168, chapter: 256 },
  { owner: 'gan-fall', en: 'A title, not a god', episode: 180, chapter: 274 },
  { owner: 'gan-fall', en: 'Going home', episode: 193, chapter: 300 },
  { owner: 'conis', en: 'The girl with the harp', episode: 155, chapter: 242 },
  { owner: 'conis', en: 'What she was told to do', episode: 158, chapter: 244 },
  { owner: 'conis', en: 'Lightning on her father', episode: 178, chapter: 272 },
  { owner: 'conis', en: 'No god at all', episode: 182, chapter: 279 },
  { owner: 'conis', en: 'Fallen to the White Sea', episode: 193, chapter: 300 },
  {
    owner: 'aisa',
    en: 'Soil from the forbidden forest',
    episode: 163,
    chapter: 250,
  },
  { owner: 'aisa', en: 'Two voices go quiet', episode: 164, chapter: 251 },
  { owner: 'aisa', en: 'A warrior child', episode: 176, chapter: 269 },
  { owner: 'aisa', en: 'Out of the snake', episode: 181, chapter: 277 },
  { owner: 'aisa', en: 'The only goodbye', episode: 195, chapter: 302 },
  { owner: 'wyper', en: 'The masked attacker', episode: 163, chapter: 249 },
  { owner: 'wyper', en: 'A bag of soil', episode: 166, chapter: 253 },
  { owner: 'wyper', en: 'The price of one blow', episode: 169, chapter: 256 },
  { owner: 'wyper', en: 'Bazooka against bazooka', episode: 171, chapter: 261 },
  { owner: 'wyper', en: 'For the ancestors', episode: 181, chapter: 276 },
  { owner: 'wyper', en: 'The land destroyed', episode: 187, chapter: 292 },
  { owner: 'wyper', en: 'The descendant’s name', episode: 191, chapter: 296 },
  { owner: 'kalgara', en: 'God’s punishment', episode: 187, chapter: 292 },
  {
    owner: 'kalgara',
    en: 'The city shown to a friend',
    episode: 188,
    chapter: 292,
  },
  { owner: 'kalgara', en: 'The sky opens', episode: 189, chapter: 292 },
  { owner: 'kalgara', en: 'Before Kalgara', episode: 195, chapter: 302 },
  {
    owner: 'montblanc-noland',
    en: 'Following a bell',
    episode: 187,
    chapter: 292,
  },
  {
    owner: 'montblanc-noland',
    en: 'The man they called a liar',
    episode: 189,
    chapter: 292,
  },
  {
    owner: 'montblanc-noland',
    en: 'A statue on Green Bit',
    episode: 643,
    chapter: 713,
  },
  { owner: 'marco', en: 'Shut up', episode: 316, chapter: 434 },
  { owner: 'marco', en: 'Blue flames', episode: 463, chapter: 554 },
  { owner: 'marco', en: 'Do not let him die', episode: 467, chapter: 558 },
  { owner: 'marco', en: 'Garp in the way', episode: 476, chapter: 567 },
  { owner: 'marco', en: 'In Ace’s place', episode: 484, chapter: 575 },
  {
    owner: 'marco',
    en: 'Missing after Blackbeard',
    episode: 773,
    chapter: 820,
  },
  { owner: 'marco', en: 'The old man’s island', episode: 890, chapter: 909 },
]

describe('the Skypiea leads’ chronicles', () => {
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
})
