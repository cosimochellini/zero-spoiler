import { byNumber } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Medium } from '~/lib/progress/spoiler'
import type { ProseSegment } from '~/lib/view/records'
import { FIFTH_STORIES } from '~/test/harryPotterFifthStories'
import { FOURTH_STORIES } from '~/test/harryPotterFourthStories'
import { SECOND_STORIES } from '~/test/harryPotterSecondStories'
import { SIXTH_CAST } from '~/test/harryPotterSixthStory'
import { HARRY_POTTER_STORIES, type StoryStep } from '~/test/harryPotterStories'
import { THIRD_STORIES } from '~/test/harryPotterThirdStories'
import { loadedSeries } from '~/test/series'

import { chronicleOf, chronicleRestOf } from './chronicle.server'
import { homePage } from './home.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('harry-potter')

const at: Record<Medium, (count: number) => Bookmark> = {
  chapter: (chapter) => ({ mode: 'chapter', chapter }),
  episode: (episode) => ({ mode: 'episode', episode }),
  film: (film) => ({ mode: 'film', film }),
}

const LAST: Record<Medium, number> = { chapter: 199, episode: 8, film: 8 }

/** The words of every story an owner's page has reached, in one language. */
function wordsAt(owner: string, bookmark: Bookmark, locale: Locale): string {
  const reader = readerFor(archive, bookmark, locale)
  const entity = reader.archive.getCharacter(owner)
  return entity === undefined ? '' : (
      JSON.stringify([
        chronicleOf(entity, reader).entries,
        chronicleRestOf(owner, reader),
      ])
    )
}

/** What a reader sees of a piece of prose. */
const wordsOf = (segment: ProseSegment): string =>
  segment.kind === 'link' ? segment.name : segment.text

/** Each story an owner's page has reached, as the words a reader sees. */
function bodiesAt(owner: string, bookmark: Bookmark, locale: Locale): string[] {
  const reader = readerFor(archive, bookmark, locale)
  const entity = reader.archive.getCharacter(owner)
  if (entity === undefined) {
    return []
  }
  return [
    ...chronicleOf(entity, reader).entries,
    ...chronicleRestOf(owner, reader),
  ].map(({ body, title }) =>
    [
      entity.name[locale],
      title,
      ...body.map((segment) => wordsOf(segment)),
    ].join(' '),
  )
}

/** The titles an owner's page has reached, first told first. */
function titlesAt(owner: string, bookmark: Bookmark): string[] {
  const reader = readerFor(archive, bookmark, 'en')
  const entity = reader.archive.getCharacter(owner)
  if (entity === undefined || !reader.sees(entity)) {
    return []
  }
  return [
    ...chronicleOf(entity, reader).entries,
    ...chronicleRestOf(owner, reader),
  ]
    .map(({ title }) => title)
    .toReversed()
}

/** Each story of an owner in one medium, with the count it opens at. */
function storiesIn(owner: string, medium: Medium): StoryStep[] {
  const steps: StoryStep[] = []
  let before: string[] = []
  for (let count = 1; count <= LAST[medium]; count += 1) {
    const titles = titlesAt(owner, at[medium](count))
    for (const title of titles) {
      if (!before.includes(title)) {
        steps.push([count, title])
      }
    }
    before = titles
  }
  return steps
}

// The sixth story’s stories come with its own issue.
const OWNERS = archive.characters
  .map(({ id }) => id)
  .filter((id) => !SIXTH_CAST.has(id))

/** Every story's chronicle: a returning character's follows the earlier ones. */
const STORIES: typeof HARRY_POTTER_STORIES = {}
for (const added of [
  HARRY_POTTER_STORIES,
  SECOND_STORIES,
  THIRD_STORIES,
  FOURTH_STORIES,
  FIFTH_STORIES,
]) {
  for (const [owner, { chapter, episode, film }] of Object.entries(added)) {
    const before = STORIES[owner]
    STORIES[owner] = {
      chapter: [...(before?.chapter ?? []), ...chapter],
      episode: [...(before?.episode ?? []), ...episode],
      film: [...(before?.film ?? []), ...film],
    }
  }
}

describe('Harry Potter chronicles', () => {
  it('lists every character', () => {
    expect(new Set(Object.keys(STORIES))).toStrictEqual(new Set(OWNERS))
  })

  it.each(Object.entries(STORIES))(
    'opens each story of %s in the media that tell it, at its count',
    (owner, stories) => {
      expect({
        chapter: storiesIn(owner, 'chapter'),
        episode: storiesIn(owner, 'episode'),
        film: storiesIn(owner, 'film'),
      }).toStrictEqual(stories)
    },
  )

  // A film opens the whole story at once, and an episode several chapters: the
  // home page lists both by chapter, the last first. Stories of one chapter
  // keep the archive's order.
  it.each([
    { bookmark: at.film(1), last: 17 },
    { bookmark: at.episode(1), last: 4 },
    // Hermione's parents: in the show at the station, in the books at 21.
    { bookmark: at.episode(8), last: 21 },
    { bookmark: at.chapter(17), last: 17 },
    { bookmark: at.film(2), last: 35 },
    { bookmark: at.chapter(35), last: 35 },
    { bookmark: at.film(3), last: 57 },
    { bookmark: at.chapter(57), last: 57 },
    { bookmark: at.film(4), last: 94 },
    { bookmark: at.chapter(94), last: 94 },
    { bookmark: at.film(5), last: 132 },
    { bookmark: at.chapter(132), last: 132 },
  ])(
    'lists the home page’s stories last first at $bookmark',
    ({ bookmark, last }) => {
      const { stories } = homePage(readerFor(archive, bookmark, 'en'))
      const chapters = stories.map(({ revealedAtChapter }) => revealedAtChapter)

      expect(chapters[0]).toBe(last)
      expect(chapters).toStrictEqual(
        chapters.toSorted(byNumber({ desc: true })),
      )
    },
  )

  // Late reveals: the last chapter whose readers must not see the words, and
  // the first at whose end a story says them.
  it.each([
    { told: 'Hogwarts', last: 3, first: 4, said: /Hogwarts/u },
    { told: 'the Stone', last: 12, first: 13, said: /Philosopher|Filosofale/u },
    {
      told: 'that Voldemort lives',
      last: 14,
      first: 15,
      said: /never died|mai morto/u,
    },
    {
      told: 'whom Quirrell serves',
      last: 16,
      first: 17,
      said: /serves Voldemort|servire Voldemort/u,
    },
    {
      told: 'that Snape is innocent',
      last: 16,
      first: 17,
      said: /was protecting|stava proteggendo/u,
    },
    { told: 'what the monster is', last: 32, first: 33, said: /Basilis/u },
    {
      told: 'who Tom Riddle is',
      last: 33,
      first: 34,
      said: /Riddle is Lord Voldemort|Riddle è Lord Voldemort/u,
    },
    {
      told: 'who opened the Chamber',
      last: 33,
      first: 34,
      said: /she who opened|stata lei ad aprire/u,
    },
    {
      told: 'whom Dobby served',
      last: 34,
      first: 35,
      said: /his servant|suo servo/u,
    },
    {
      told: 'what Lupin is',
      last: 51,
      first: 52,
      said: /werewol|lupo mannaro|lupi mannari/u,
    },
    {
      told: 'that Black is innocent',
      last: 53,
      first: 54,
      said: /(?:is|was) innocent|(?:è|essere) innocente/u,
    },
    {
      told: 'who Scabbers is',
      last: 53,
      first: 54,
      said: /turned into a rat|trasformò in un topo/u,
    },
    {
      told: 'how Hermione reaches her lessons',
      last: 55,
      first: 56,
      said: /Time-Turner|Giratempo/u,
    },
    {
      told: 'that Mr Crouch has a son',
      last: 83,
      first: 84,
      said: /his own son|suo stesso figlio/u,
    },
    {
      told: 'that Voldemort has a body again',
      last: 88,
      first: 89,
      said: /Voldemort is back|Voldemort è tornato/u,
    },
    {
      told: 'the name of Mr Crouch’s son',
      last: 91,
      first: 92,
      said: /Barty Crouch J/u,
    },
    {
      told: 'how Rita Skeeter listens in',
      last: 93,
      first: 94,
      said: /beetle|scarabeo|scarafaggio/u,
    },
    {
      told: 'that prisoners escape from Azkaban together',
      last: 118,
      first: 119,
      said: /Ten Death Eaters escape|Dieci Mangiamorte evadono/u,
    },
    {
      told: 'who sent the Dementors',
      last: 125,
      first: 126,
      said: /She gave the order|ordine lo ha dato lei/u,
    },
    {
      told: 'how the fight at the Ministry ends',
      last: 128,
      first: 129,
      said: /Sirius is dead|Sirius è morto/u,
    },
    {
      told: 'whom the prophecy could mean',
      last: 130,
      first: 131,
      said: /born at the end of July|nato alla fine di luglio/u,
    },
  ])(
    'keeps $told out of every story up to chapter $last',
    ({ first, last, said }) => {
      for (const locale of LOCALES) {
        const upTo = (chapter: number): string =>
          OWNERS.map((id) => wordsAt(id, at.chapter(chapter), locale)).join(
            '\n',
          )

        expect(upTo(last)).not.toMatch(said)
        expect(upTo(first)).toMatch(said)
      }
    },
  )

  // A second net under the exact phrases above: no story may put Quirrell
  // beside these words. A reveal in other words still needs a reader.
  it.each([at.chapter(16), at.episode(8)])(
    'ties Quirrell to none of his secrets at %j',
    (bookmark) => {
      for (const locale of LOCALES) {
        const suspect = OWNERS.flatMap((id) => bodiesAt(id, bookmark, locale))
          .filter((body) => /Quirrell|Raptor/u.test(body))
          .filter((body) =>
            /Voldemort|broom|scopa|curse|maledizione|let .{0,30} in\b|fatto entrare/iu.test(
              body,
            ),
          )

        expect(suspect).toStrictEqual([])
      }
    },
  )

  // The same kind of net for Snape: these words only, not every way to clear him.
  it('uses no word that clears Snape before the last chapter', () => {
    for (const locale of LOCALES) {
      const told = OWNERS.flatMap((id) => bodiesAt(id, at.chapter(16), locale))
        .filter((body) => /Snape|Piton/u.test(body))
        .filter((body) =>
          /wrong|innocen|protect|\bsav(?:es?|ing)\b|counter|torto|sbagli|protegg|salv|contro-?maled/iu.test(
            body,
          ),
        )

      expect(told).toStrictEqual([])
    }
  })

  it('tells a viewer of the show none of the book’s reveals', () => {
    for (const locale of LOCALES) {
      const words = OWNERS.map((id) => wordsAt(id, at.episode(8), locale))

      expect(words.join('\n')).not.toMatch(
        /Philosopher|Filosofale|serves Voldemort|servire Voldemort|Filch|Gazza|troll|Basilis|Riddle|Lockhart|Allock/u,
      )
    }
  })
})
