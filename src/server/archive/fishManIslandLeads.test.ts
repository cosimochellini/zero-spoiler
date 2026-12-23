import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Every story of the Fish-Man Island leads and seat holders (#2134), pinned to
// the episode and chapter that tell it, so no gate moves without a failing test.
const STORIES = [
  { owner: 'caribou', en: 'The hidden Marine', episode: 519, chapter: 602 },
  { owner: 'caribou', en: 'Not a shield', episode: 521, chapter: 602 },
  { owner: 'caribou', en: 'Graves for the fakes', episode: 523, chapter: 603 },
  { owner: 'caribou', en: 'Left behind', episode: 524, chapter: 605 },
  { owner: 'caribou', en: 'Bolted in a barrel', episode: 525, chapter: 606 },
  { owner: 'caribou', en: 'Treasure island', episode: 531, chapter: 612 },
  { owner: 'caribou', en: 'Out of the tower', episode: 571, chapter: 651 },
  { owner: 'caribou', en: 'The wrong bags', episode: 572, chapter: 653 },
  { owner: 'caribou', en: 'A prisoner at Udon', episode: 919, chapter: 926 },
  { owner: 'caribou', en: 'An ally in Udon', episode: 945, chapter: 946 },
  { owner: 'caribou', en: 'A month of food', episode: 1047, chapter: 1023 },
  {
    owner: 'caribou',
    en: 'A gift for Blackbeard',
    episode: 1156,
    chapter: 1126,
  },
  {
    owner: 'vander-decken-ix',
    en: 'A bandit of the sea floor',
    episode: 529,
    chapter: 615,
  },
  {
    owner: 'vander-decken-ix',
    en: 'Marriage or death',
    episode: 532,
    chapter: 615,
  },
  { owner: 'vander-decken-ix', en: 'Marked', episode: 534, chapter: 615 },
  { owner: 'vander-decken-ix', en: 'Not her type', episode: 537, chapter: 618 },
  {
    owner: 'vander-decken-ix',
    en: 'The princess of the legend',
    episode: 547,
    chapter: 627,
  },
  {
    owner: 'vander-decken-ix',
    en: 'A broken heart',
    episode: 552,
    chapter: 632,
  },
  {
    owner: 'vander-decken-ix',
    en: 'Only her life',
    episode: 558,
    chapter: 637,
  },
  {
    owner: 'vander-decken-ix',
    en: 'The left hand',
    episode: 561,
    chapter: 640,
  },
  { owner: 'vander-decken-ix', en: 'In chains', episode: 569, chapter: 649 },
  {
    owner: 'hody-jones',
    en: 'With his jaws alone',
    episode: 530,
    chapter: 611,
  },
  {
    owner: 'hody-jones',
    en: 'The next generation',
    episode: 534,
    chapter: 615,
  },
  { owner: 'hody-jones', en: 'A soldier to learn', episode: 538, chapter: 619 },
  {
    owner: 'hody-jones',
    en: 'The body before the crowd',
    episode: 547,
    chapter: 627,
  },
  { owner: 'hody-jones', en: 'The new king', episode: 548, chapter: 628 },
  {
    owner: 'hody-jones',
    en: 'The island to the victor',
    episode: 551,
    chapter: 631,
  },
  {
    owner: 'hody-jones',
    en: 'Who killed the queen',
    episode: 553,
    chapter: 633,
  },
  { owner: 'hody-jones', en: 'Every king', episode: 558, chapter: 637 },
  { owner: 'hody-jones', en: 'Let it fall', episode: 561, chapter: 640 },
  { owner: 'hody-jones', en: 'Nothing', episode: 564, chapter: 644 },
  { owner: 'hody-jones', en: 'Elephant Gun', episode: 566, chapter: 645 },
  { owner: 'hody-jones', en: 'The palace prison', episode: 569, chapter: 649 },
  { owner: 'hody-jones', en: 'Old men in a cell', episode: 570, chapter: 650 },
  { owner: 'neptune', en: 'The king on the whale', episode: 530, chapter: 611 },
  { owner: 'neptune', en: 'A king held hostage', episode: 533, chapter: 614 },
  { owner: 'neptune', en: 'Ultramarine', episode: 538, chapter: 619 },
  { owner: 'neptune', en: 'One word: humans', episode: 541, chapter: 622 },
  {
    owner: 'neptune',
    en: 'The king and the husband',
    episode: 547,
    chapter: 627,
  },
  { owner: 'neptune', en: 'In Gyoncorde Plaza', episode: 553, chapter: 633 },
  { owner: 'neptune', en: 'An old promise', episode: 569, chapter: 649 },
  { owner: 'neptune', en: 'Tell no one', episode: 570, chapter: 650 },
  { owner: 'neptune', en: 'A flag to borrow', episode: 573, chapter: 653 },
  { owner: 'neptune', en: 'Bound for the Reverie', episode: 878, chapter: 903 },
  { owner: 'neptune', en: 'A debt to Otohime', episode: 888, chapter: 908 },
  { owner: 'neptune', en: 'Tea with Garp', episode: 957, chapter: 956 },
  {
    owner: 'shirahoshi',
    en: 'The king’s daughter',
    episode: 531,
    chapter: 618,
  },
  {
    owner: 'shirahoshi',
    en: 'Ten years in the tower',
    episode: 534,
    chapter: 618,
  },
  { owner: 'shirahoshi', en: 'Home by dinner', episode: 537, chapter: 618 },
  {
    owner: 'shirahoshi',
    en: 'The grave in the forest',
    episode: 539,
    chapter: 620,
  },
  { owner: 'shirahoshi', en: 'The last promise', episode: 546, chapter: 626 },
  {
    owner: 'shirahoshi',
    en: 'Kept from the funeral',
    episode: 548,
    chapter: 628,
  },
  { owner: 'shirahoshi', en: 'She knew', episode: 552, chapter: 632 },
  {
    owner: 'shirahoshi',
    en: 'Her mother’s last wish',
    episode: 553,
    chapter: 633,
  },
  {
    owner: 'shirahoshi',
    en: 'In the kraken’s grip',
    episode: 557,
    chapter: 636,
  },
  { owner: 'shirahoshi', en: 'My life alone', episode: 559, chapter: 638 },
  {
    owner: 'shirahoshi',
    en: 'The blow meant for her',
    episode: 564,
    chapter: 644,
  },
  {
    owner: 'shirahoshi',
    en: 'Called by her feelings',
    episode: 568,
    chapter: 648,
  },
  { owner: 'shirahoshi', en: 'After the banquet', episode: 570, chapter: 650 },
  {
    owner: 'shirahoshi',
    en: 'A little finger for a promise',
    episode: 573,
    chapter: 653,
  },
  {
    owner: 'shirahoshi',
    en: 'The promise to take her outside',
    episode: 878,
    chapter: 903,
  },
  {
    owner: 'shirahoshi',
    en: 'The sun for the first time',
    episode: 888,
    chapter: 908,
  },
  { owner: 'shirahoshi', en: 'Home again', episode: 957, chapter: 956 },
  { owner: 'fisher-tiger', en: 'The return', episode: 540, chapter: 622 },
  { owner: 'fisher-tiger', en: 'Here you may cry', episode: 541, chapter: 622 },
  { owner: 'fisher-tiger', en: 'No human blood', episode: 543, chapter: 623 },
]

describe('the Fish-Man Island leads’ chronicles', () => {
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

describe('Shirahoshi in Hody’s chains', () => {
  // Brought down in chains into Gyoncorde Plaza at chapter 632, episode 552;
  // Robin's hands unlock the royal family at chapter 633, episode 553.
  it('is captured at 552/632 and freed at 553/633', () => {
    const steps = archive
      .datedOf(recordIn(archive, 'shirahoshi'), 'status')
      .map(({ gate, value }) => [
        value,
        gate.revealedAtEpisode,
        gate.revealedAtChapter,
      ])

    expect(steps.slice(1)).toStrictEqual([
      ['captured', 552, 632],
      ['alive', 553, 633],
    ])
  })
})

describe('Franky’s meeting with Den', () => {
  // Den gives his name and says he is Tom's brother in ch 616 (p. 10-13),
  // which ep 535 adapts (#2228).
  it('opens at 535/616', () => {
    const story = archive
      .datedOf(recordIn(archive, 'franky'), 'chronicle')
      .find(({ value }) => value.title.it === 'Il fratello di Tom')

    expect(story?.gate).toStrictEqual({
      revealedAtEpisode: 535,
      revealedAtChapter: 616,
    })
  })
})

// Stories whose chapter is pinned apart from the episode (#2271).
const PINNED = [
  {
    owner: 'surume',
    en: 'The kraken changes sides',
    episode: 556,
    chapter: 636,
  },
  {
    owner: 'wadatsumi',
    en: 'Abandoned by his captain',
    episode: 560,
    chapter: 639,
  },
  { owner: 'wadatsumi', en: 'No cell big enough', episode: 569, chapter: 649 },
  { owner: 'megalo', en: 'The only witness', episode: 553, chapter: 633 },
  {
    owner: 'minister-of-the-right',
    en: 'Five minutes in the princess’s tower',
    episode: 532,
    chapter: 618,
  },
  {
    owner: 'minister-of-the-right',
    en: 'The empty tower',
    episode: 534,
    chapter: 618,
  },
  {
    owner: 'minister-of-the-right',
    en: 'The army joins in',
    episode: 563,
    chapter: 642,
  },
  {
    owner: 'minister-of-the-right',
    en: 'A ten-year-old bomb',
    episode: 573,
    chapter: 653,
  },
  {
    owner: 'minister-of-the-left',
    en: 'The broadcast left on',
    episode: 544,
    chapter: 626,
  },
  {
    owner: 'minister-of-the-left',
    en: 'The kingdom was wrong',
    episode: 568,
    chapter: 648,
  },
  {
    owner: 'minister-of-the-left',
    en: 'A Log Pose for the New World',
    episode: 573,
    chapter: 653,
  },
] as const

describe('the Fish-Man Island pinned stories', () => {
  it.each(PINNED)(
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

function gatesOf(
  owner: string,
  kind: 'affiliation' | 'origin' | 'status',
): number[][] {
  return archive
    .datedOf(recordIn(archive, owner), kind)
    .map(({ gate }) => [gate.revealedAtEpisode, gate.revealedAtChapter])
}

describe('the Fish-Man Island dated steps', () => {
  it('ties the Minister of the Right at 533/614 and frees him at 536/617', () => {
    expect(
      archive
        .datedOf(recordIn(archive, 'minister-of-the-right'), 'status')
        .map(({ value }) => value),
    ).toStrictEqual(['alive', 'captured', 'alive'])
    expect(gatesOf('minister-of-the-right', 'status')).toStrictEqual([
      [532, 613],
      [533, 614],
      [536, 617],
    ])
  })

  it('keeps Surume’s slave past and North Pole until 557/636', () => {
    expect(gatesOf('surume', 'affiliation')).toStrictEqual([
      [526, 615],
      [556, 636],
      [557, 636],
    ])
    expect(
      archive
        .datedOf(recordIn(archive, 'surume'), 'affiliation')
        .map(({ value }) => value.en.includes('slave')),
    ).toStrictEqual([false, false, true])
    expect(gatesOf('surume', 'origin')).toStrictEqual([[557, 636]])
  })

  it('keeps Megalo’s Neptune Army past until 553/633', () => {
    expect(gatesOf('megalo', 'affiliation')).toStrictEqual([
      [530, 611],
      [531, 620],
      [553, 633],
    ])
  })
})
