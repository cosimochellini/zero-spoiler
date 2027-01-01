import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { season1Chronicles } from '~/data/series/game-of-thrones/records/season-1.chronicle'
import { season2Chronicles } from '~/data/series/game-of-thrones/records/season-2.chronicle'
import { season3Chronicles } from '~/data/series/game-of-thrones/records/season-3.chronicle'
import { season4Chronicles } from '~/data/series/game-of-thrones/records/season-4.chronicle'
import { season5Chronicles } from '~/data/series/game-of-thrones/records/season-5.chronicle'
import { season6Chronicles } from '~/data/series/game-of-thrones/records/season-6.chronicle'
import { season7Chronicles } from '~/data/series/game-of-thrones/records/season-7.chronicle'
import { season8Chronicles } from '~/data/series/game-of-thrones/records/season-8.chronicle'
import type { Dated, Entity, Story, Timeline } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { chronicleOf, chronicleRestOf } from '~/server/archive/chronicle.server'
import { type Reader, readerFor } from '~/server/archive/reader.server'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * The harness of the show-only stages, seasons 7 and 8 (#2763): the stories
 * no book tells, each at its episode and at chapter 344, which only orders it
 * (#852). `thronesSeason7Chronicle.test.ts` and
 * `thronesSeason8Chronicle.test.ts` call it with their own table.
 */

const { archive } = loadedSeries('game-of-thrones')

/** The books' last site chapter, which orders every story past the books. */
const LAST_CHAPTER = 344

/** One show story: owner, episode and English title. */
export interface ShowRow {
  episode: number
  id: string
  title: string
}

/** A new character's first story, at its own gate. */
export interface FirstStory {
  episode: number
  id: string
}

/** What a stage's test pins. */
export interface ShowStage {
  /** The stage's new cast's stories, by id (`season-N.chronicle.ts`). */
  chronicles: Record<string, Timeline<Story>>
  /** The stage's first and last episodes. */
  episodes: { first: number; last: number }
  /** Each new character's first story. */
  first: FirstStory[]
  /** The stage, as the test names it: "seventh" or "eighth". */
  name: string
  /** Every story of the stage, written down independently of the data. */
  stories: ShowRow[]
}

/** A filed story, in the table's shape with its medium and chapter. */
interface Filed {
  chapter: number | undefined
  episode: number
  id: string
  source: Dated<Story>['source']
  title: string
}

/** Every filed story, all eight modules. */
const MODULES: Record<string, Dated<Story>[]>[] = [
  season1Chronicles,
  season2Chronicles,
  season3Chronicles,
  season4Chronicles,
  season5Chronicles,
  season6Chronicles,
  season7Chronicles,
  season8Chronicles,
]

const ALL: Filed[] = MODULES.flatMap((chronicles) =>
  Object.entries(chronicles).flatMap(([id, stories]) =>
    stories.map((story) => ({
      chapter: story.chapter,
      episode: story.episode,
      id,
      source: story.source,
      title: story.value.title.en,
    })),
  ),
)

/** Every character's stories, from the eight modules. */
const STORIES_BY_ID = new Map<string, Dated<Story>[]>(
  MODULES.flatMap((chronicles) => Object.entries(chronicles)),
)

const ep = (episode: number): Bookmark => ({ mode: 'episode', episode })
/** A book reader at the books' end, past which no chapter goes. */
const BOOK_READER: Bookmark = { mode: 'chapter', chapter: LAST_CHAPTER }

/** A row as one comparable line. */
function lineOf({ episode, id, title }: ShowRow): string {
  return `${id} ${String(episode)} ${title}`
}

/** A row's title in one locale, read from the data. */
function titleIn({ id, title }: ShowRow, locale: Locale): string {
  const found = STORIES_BY_ID.get(id)?.find(
    ({ value }) => value.title.en === title,
  )
  if (found === undefined) {
    throw new Error(`No story ${title} for ${id}`)
  }
  return found.value.title[locale]
}

/** Every title a reader has, the lazily loaded rest included, sorted. */
function chronicleTitles(owner: Entity, reader: Reader): string[] {
  const entries = [
    ...chronicleOf(owner, reader).entries,
    ...chronicleRestOf(owner.id, reader),
  ]
  return entries.map((entry) => entry.title).toSorted(byString())
}

/** Registers a show-only stage's chronicle tests. */
export function describeShowStage({
  chronicles,
  episodes,
  first,
  name,
  stories,
}: ShowStage): void {
  // A book story may take an episode of the stage to order it (Beric's
  // "What Thoros tells" at 70 / 268); every other story there is the stage's.
  const inStage = ({ episode, source }: Filed): boolean =>
    source !== 'chapter'
    && episode >= episodes.first
    && episode <= episodes.last
  /** The data's stories a show reader meets inside the stage. */
  const filed = ALL.filter((row) => inStage(row))
  /** Every character with a story in the stage. */
  const owners = [...new Set(stories.map(({ id }) => id))]

  describe(`the chronicles of the ${name} stage`, () => {
    it('files exactly the stories the table lists', () => {
      const lines = filed.map((row) => lineOf(row)).toSorted(byString())
      const listed = stories.map((row) => lineOf(row)).toSorted(byString())

      expect(lines).toStrictEqual(listed)
    })

    it('files every story as the show’s alone, ordered at chapter 344', () => {
      for (const row of filed) {
        expect(row.source, lineOf(row)).toBe('episode')
        expect(row.chapter, lineOf(row)).toBe(LAST_CHAPTER)
      }
    })

    it('files every new story on the character the archive holds', () => {
      for (const [id, told] of Object.entries(chronicles)) {
        const held = archive.dossierOf(recordIn(archive, id))?.chronicle

        expect(held, id).toStrictEqual(told)
      }
    })

    it.each(first)(
      'opens $id’s chronicle at episode $episode',
      ({ episode, id }) => {
        const owner = recordIn(archive, id)
        const opening = archive.dossierOf(owner)?.chronicle?.[0]

        expect(opening?.episode).toBe(episode)
        expect(owner.revealedAtEpisode).toBe(episode)
      },
    )
  })

  describe.each(LOCALES)(
    `the chronicles of the ${name} stage in %s`,
    (locale) => {
      const at = (owner: Entity, bookmark: Bookmark): string[] =>
        chronicleTitles(owner, readerFor(archive, bookmark, locale))

      it('shows a book reader at chapter 344 none of the stage’s stories', () => {
        for (const row of filed) {
          const owner = recordIn(archive, row.id)

          expect(at(owner, BOOK_READER), lineOf(row)).not.toContain(
            titleIn(row, locale),
          )
        }
      })

      it.each(stories)(
        'shows $id’s story “$title” at episode $episode, never before',
        (row) => {
          const owner = recordIn(archive, row.id)
          const title = titleIn(row, locale)

          expect(at(owner, ep(row.episode - 1))).not.toContain(title)
          expect(at(owner, ep(row.episode))).toContain(title)
        },
      )

      it.each(first)(
        'shows $id no story before the gate, nor to a book reader',
        ({ episode, id }) => {
          const owner = recordIn(archive, id)

          expect(at(owner, ep(episode - 1))).toStrictEqual([])
          expect(at(owner, BOOK_READER)).toStrictEqual([])
        },
      )

      // The next stage's stories may open at its first episode; a story of
      // this stage moved past it fails here.
      it.each(owners)('adds nothing to %s’s chronicle past the stage', (id) => {
        const owner = recordIn(archive, id)
        const shownBy = (episode: number): string[] =>
          ALL.filter(
            (row) =>
              row.id === id
              && row.source !== 'chapter'
              && row.episode <= episode,
          )
            .map((row) => titleIn(row, locale))
            .toSorted(byString())
        const next = Math.min(episodes.last + 1, archive.series.episodeCeiling)

        expect(at(owner, ep(episodes.last))).toStrictEqual(
          shownBy(episodes.last),
        )
        expect(at(owner, ep(next))).toStrictEqual(shownBy(next))
      })
    },
  )
}
