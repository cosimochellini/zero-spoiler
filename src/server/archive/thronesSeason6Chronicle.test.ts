import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { season1Chronicles } from '~/data/series/game-of-thrones/records/season-1.chronicle'
import { season2Chronicles } from '~/data/series/game-of-thrones/records/season-2.chronicle'
import { season3Chronicles } from '~/data/series/game-of-thrones/records/season-3.chronicle'
import { season4Chronicles } from '~/data/series/game-of-thrones/records/season-4.chronicle'
import { season5Chronicles } from '~/data/series/game-of-thrones/records/season-5.chronicle'
import { season6Chronicles } from '~/data/series/game-of-thrones/records/season-6.chronicle'
import type { Dated, Entity, Story } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { chronicleOf, chronicleRestOf } from './chronicle.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

type Medium = 'books' | 'both' | 'show'

interface Row {
  chapter: number
  episode: number
  id: string
  medium: Medium
  title: string
}

interface Stage {
  chapter: number
  episode: number
}

/** The fifth stage's last episode and last site chapter (#1834). */
const STAGE_5: Stage = { episode: 50, chapter: 271 }

/** The sixth stage's last episode and last site chapter (#1937). */
const STAGE_6: Stage = { episode: 60, chapter: 344 }

/**
 * Every story of the sixth stage, written down independently of the data:
 * owner, medium, episode, site chapter and English title. The new cast's
 * stories are in `season-6.chronicle.ts`; a returning character's are in the
 * module that first filed them, `season-1.chronicle.ts` to
 * `season-5.chronicle.ts`. A story both media tell opens at both numbers, a
 * show story at its episode alone and a book story at its chapter alone, so
 * moving any entry, or changing its medium, fails here. Each cast group's
 * chronicle child adds its rows: King's Landing first (#1972).
 */
const STORIES: Row[] = [
  // King’s Landing (#1972).
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'A ship from Dorne',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'Kept from the funeral',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Little birds',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The High Sparrow’s secret',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'Go to Riverrun',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'No friends left',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'Seven septons',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Queen of the Seven Kingdoms',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 56,
    chapter: 326,
    title: 'A partial confession',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'Naked through the city',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Supper with her uncle',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Home with Myrcella',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'A threat in the sept',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'A seat on the council',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The Tyrell army',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'Out of the Kingsguard',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'An apology',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The will of the Seven',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The walk Margaery faces',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'The crown and the Faith',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'A royal announcement',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The window',
  },
  {
    id: 'tommen-baratheon',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Time with his mother',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Kevan’s council',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'A plan against the sparrows',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'The gallery',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The day of the trials',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 56,
    chapter: 326,
    title: 'Kevan’s news',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'At the castle gates',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'A white raven',
  },
  {
    id: 'lancel-lannister',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'A command, not a request',
  },
  {
    id: 'lancel-lannister',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Beneath the sept',
  },
  {
    id: 'lancel-lannister',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'The queen’s escort',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'A Lord Commander on the council',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Advice for the king',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'A child’s whisper',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Afraid of the Tyrells',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The future of House Tyrell',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Brother of the Faith',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'Outside the tavern',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'Against the Faith Militant',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Behind the door',
  },
  {
    id: 'varys',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Back in the Red Keep',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'The septa’s hand',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The cobbler’s story',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'No walk for the queen',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 56,
    chapter: 326,
    title: 'Into Lord Tarly’s custody',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'A rose on paper',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The trap',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Back on the council',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'A speech in the street',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'In the Great Sept',
  },
  {
    id: 'mace-tyrell',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'The Hand’s doubts',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The rightful queen',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Better their blood',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'Beaten',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'Leaving the capital',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Varys’s birds',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'More than a rumour',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Hand of the Queen',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'Ser Robert',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'On the right path',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'Many and nameless',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The love of the Mother',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The cobbler',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'Two pillars',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'An heir for the king',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The last trial',
  },
  {
    id: 'high-sparrow',
    medium: 'books',
    episode: 56,
    chapter: 326,
    title: 'The queen confesses',
  },
  {
    id: 'harys-swyft',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'An empty treasury',
  },
  {
    id: 'unella',
    medium: 'books',
    episode: 51,
    chapter: 326,
    title: 'A wish to confess',
  },
  {
    id: 'unella',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Confession first',
  },
  {
    id: 'unella',
    medium: 'books',
    episode: 51,
    chapter: 337,
    title: 'The silent sisters',
  },
  {
    id: 'unella',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Reading at people',
  },
  {
    id: 'unella',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'The bell unrung',
  },
  {
    id: 'unella',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'A friend and teacher',
  },
  { id: 'unella', medium: 'show', episode: 60, chapter: 344, title: 'Shame' },
  {
    id: 'robert-strong',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'The queen’s champion',
  },
  {
    id: 'robert-strong',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Questions about Ser Robert',
  },
]

/**
 * Each new character's first story, at its own gate in each medium it is
 * told in. A record one medium has opens its chronicle in that medium only.
 */
const FIRST: { chapter: number; episode: number; id: string }[] = [
  // King’s Landing (#1972).
  { id: 'unella', episode: 51, chapter: 326 },
  { id: 'robert-strong', episode: 50, chapter: 337 },
]

const ep = (episode: number): Bookmark => ({ mode: 'episode', episode })
const ch = (chapter: number): Bookmark => ({ mode: 'chapter', chapter })

/** Every title a reader has, the lazily loaded rest included, sorted. */
function chronicleTitles(owner: Entity, reader: Reader): string[] {
  const entries = [
    ...chronicleOf(owner, reader).entries,
    ...chronicleRestOf(owner.id, reader),
  ]
  return entries.map((entry) => entry.title).toSorted(byString())
}

/** A filed story's medium, read off its `source`. */
function mediumOf({ source }: Dated<Story>): Medium {
  if (source === 'episode') {
    return 'show'
  }
  return source === 'chapter' ? 'books' : 'both'
}

/** A row as one comparable line. */
function lineOf({ chapter, episode, id, medium, title }: Row): string {
  return `${id} ${medium} ${String(episode)} ${String(chapter)} ${title}`
}

/** One module's stories, in the table's shape. */
function rowsOf(chronicles: Record<string, Dated<Story>[]>): Row[] {
  return Object.entries(chronicles).flatMap(([id, stories]) =>
    stories.map((story) => ({
      // Every story pins its chapter; a missing one fails the comparison.
      chapter: story.chapter ?? 0,
      episode: story.episode,
      id,
      medium: mediumOf(story),
      title: story.value.title.en,
    })),
  )
}

/** Whether a row opens by a stage's end in each medium it is told in. */
function inStage({ chapter, episode, medium }: Row, stage: Stage): boolean {
  const shown = medium === 'books' || episode <= stage.episode
  const told = medium === 'show' || chapter <= stage.chapter

  return shown && told
}

/** Every filed story, all six modules, in the table's shape. */
const ALL: Row[] = [
  ...rowsOf(season1Chronicles),
  ...rowsOf(season2Chronicles),
  ...rowsOf(season3Chronicles),
  ...rowsOf(season4Chronicles),
  ...rowsOf(season5Chronicles),
  ...rowsOf(season6Chronicles),
]

/** Every character's stories, from the six modules. */
const STORIES_BY_ID = new Map<string, Dated<Story>[]>(
  Object.entries({
    ...season1Chronicles,
    ...season2Chronicles,
    ...season3Chronicles,
    ...season4Chronicles,
    ...season5Chronicles,
    ...season6Chronicles,
  }),
)

/** The data's stories of the sixth stage. */
const FILED: Row[] = ALL.filter(
  (row) => !inStage(row, STAGE_5) && inStage(row, STAGE_6),
)

/** A row's title in one locale, read from the data. */
function titleIn({ id, title }: Row, locale: Locale): string {
  const stories: Dated<Story>[] = STORIES_BY_ID.get(id) ?? []
  const found = stories.find(({ value }) => value.title.en === title)
  if (found === undefined) {
    throw new Error(`No story ${title} for ${id}`)
  }
  return found.value.title[locale]
}

/** The titles of some rows in one locale, sorted. */
function titlesOf(rows: Row[], locale: Locale): string[] {
  return rows.map((row) => titleIn(row, locale)).toSorted(byString())
}

/** Every character with a story in the sixth stage. */
const OWNERS = [...new Set(STORIES.map(({ id }) => id))]

describe('the chronicles of the sixth stage', () => {
  it('files exactly the stories the table lists', () => {
    const filed = FILED.map((row) => lineOf(row)).toSorted(byString())
    const listed = STORIES.map((row) => lineOf(row)).toSorted(byString())

    expect(filed).toStrictEqual(listed)
  })

  it('files every new story on the character the archive holds', () => {
    for (const [id, stories] of Object.entries(season6Chronicles)) {
      const filed = archive.dossierOf(recordIn(archive, id))?.chronicle

      expect(filed, id).toStrictEqual(stories)
    }
  })

  it.each(FIRST)(
    'opens $id’s chronicle at episode $episode and chapter $chapter',
    ({ chapter, episode, id }) => {
      const owner = recordIn(archive, id)
      const first = archive.dossierOf(owner)?.chronicle?.[0]

      expect(first?.episode).toBe(episode)
      expect(first?.chapter).toBe(chapter)
      expect(owner.revealedAtEpisode).toBe(episode)
    },
  )

  it('stays inside the stage in each medium it is told in', () => {
    const shown = STORIES.filter(({ medium }) => medium !== 'books')
    const told = STORIES.filter(({ medium }) => medium !== 'show')

    expect(
      Math.max(...shown.map(({ episode }) => episode)),
    ).toBeLessThanOrEqual(STAGE_6.episode)
    expect(Math.max(...told.map(({ chapter }) => chapter))).toBeLessThanOrEqual(
      STAGE_6.chapter,
    )
  })
})

describe.each(LOCALES)('the chronicles of the sixth stage in %s', (locale) => {
  const read = (bookmark: Bookmark): Reader =>
    readerFor(archive, bookmark, locale)
  const at = (owner: Entity, bookmark: Bookmark): string[] =>
    chronicleTitles(owner, read(bookmark))

  it.each(STORIES.filter(({ medium }) => medium !== 'books'))(
    'shows $id’s $medium story “$title” at episode $episode, never before',
    (row) => {
      const owner = recordIn(archive, row.id)
      const title = titleIn(row, locale)

      expect(at(owner, ep(row.episode - 1))).not.toContain(title)
      expect(at(owner, ep(row.episode))).toContain(title)
    },
  )

  it.each(STORIES.filter(({ medium }) => medium !== 'show'))(
    'shows $id’s $medium story “$title” at chapter $chapter, never before',
    (row) => {
      const owner = recordIn(archive, row.id)
      const title = titleIn(row, locale)

      expect(at(owner, ch(row.chapter - 1))).not.toContain(title)
      expect(at(owner, ch(row.chapter))).toContain(title)
    },
  )

  it.each(STORIES.filter(({ medium }) => medium !== 'both'))(
    'keeps $id’s $medium story “$title” from the other medium at its ordering number and at the end',
    (row) => {
      const owner = recordIn(archive, row.id)
      const title = titleIn(row, locale)
      // The number that only orders the story, then the other medium's end.
      const [ordering, ceiling] =
        row.medium === 'show' ?
          [ch(row.chapter), ch(archive.series.chapterCeiling)]
        : [ep(row.episode), ep(archive.series.episodeCeiling)]

      expect(at(owner, ordering)).not.toContain(title)
      expect(at(owner, ceiling)).not.toContain(title)
    },
  )

  it.each(FIRST)(
    'shows $id no story before the gate in either medium',
    ({ chapter, episode, id }) => {
      const owner = recordIn(archive, id)

      expect(at(owner, ep(episode - 1))).toStrictEqual([])
      expect(at(owner, ch(chapter - 1))).toStrictEqual([])
    },
  )

  it.each(OWNERS)('adds nothing to %s’s chronicle past the stage', (id) => {
    const owner = recordIn(archive, id)
    const owned = ALL.filter((row) => row.id === id)
    const shownBy = (episode: number): string[] =>
      titlesOf(
        owned.filter((row) => row.medium !== 'books' && row.episode <= episode),
        locale,
      )
    const toldBy = (chapter: number): string[] =>
      titlesOf(
        owned.filter((row) => row.medium !== 'show' && row.chapter <= chapter),
        locale,
      )

    // The next stage's stories may open at its first episode or chapter.
    expect(at(owner, ep(STAGE_6.episode))).toStrictEqual(
      shownBy(STAGE_6.episode),
    )
    expect(at(owner, ep(STAGE_6.episode + 1))).toStrictEqual(
      shownBy(STAGE_6.episode + 1),
    )
    expect(at(owner, ch(STAGE_6.chapter))).toStrictEqual(
      toldBy(STAGE_6.chapter),
    )
    expect(at(owner, ch(STAGE_6.chapter + 1))).toStrictEqual(
      toldBy(STAGE_6.chapter + 1),
    )
  })
})
