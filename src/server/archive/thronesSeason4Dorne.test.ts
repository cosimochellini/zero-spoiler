import { describe, expect, it } from 'vitest'

import { REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { recordIn } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'

import { characterPage } from './pages.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 4 tests require Game of Thrones')
}
const { archive } = series

/**
 * Every step the fourth stage's Dorne's visitors group (#1748) adds to a
 * character an earlier stage filed, by its text in each locale: role steps
 * and affiliation steps alike, each pinned in both media. The group files
 * no new record.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  it: string
}[] = [
  {
    id: 'oberyn-martell',
    en: 'Judge at Tyrion Lannister’s trial',
    it: 'Giudice al processo di Tyrion Lannister',
    episode: 36,
    chapter: 210,
  },
  {
    id: 'oberyn-martell',
    en: 'Tyrion Lannister’s champion in the trial by combat',
    it: 'Campione di Tyrion Lannister nel processo per combattimento',
    episode: 37,
    chapter: 214,
  },
  {
    id: 'gregor-clegane',
    en: 'Queen Cersei’s champion in the trial by combat',
    it: 'Campione della regina Cersei nel processo per combattimento',
    episode: 37,
    chapter: 214,
  },
  // The books tell it past the stage, in A Feast for Crows (#852).
  {
    id: 'qyburn',
    en: 'In Queen Cersei’s service',
    it: 'Al servizio della regina Cersei',
    episode: 40,
    chapter: 233,
  },
]

type Unit = 'chapter' | 'episode'
const UNITS: Unit[] = ['episode', 'chapter']

/** The fourth stage's episodes and site chapters (#1739). */
const FIRST_EPISODE = 31
const LAST_EPISODE = 40
const FIRST_CHAPTER = 197
const LAST_CHAPTER = 225

function at(unit: Unit, count: number): Bookmark {
  return unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

describe.each(
  STEPS.flatMap((step) =>
    UNITS.flatMap((unit) =>
      LOCALES.map((locale) => ({ ...step, unit, locale })),
    ),
  ),
)('$id: “$en” by $unit in $locale', (step) => {
  const { id, episode, chapter, unit, locale } = step
  // A page names a step's text as a whole string of its own.
  const shown = (count: number): boolean => {
    const view: Reader = readerFor(archive, at(unit, count), locale)
    return JSON.stringify(characterPage(id, view) ?? null).includes(
      JSON.stringify(step[locale]),
    )
  }

  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? chapter : episode

    expect(shown(pin - 1)).toBe(false)
    expect(shown(pin)).toBe(true)
  })
})

describe('the steps the books tell past the stage', () => {
  it.each(STEPS.filter(({ chapter }) => chapter > LAST_CHAPTER))(
    'keeps “$en” from a reader at the stage’s last chapter',
    ({ id, en }) => {
      const view = readerFor(archive, at('chapter', LAST_CHAPTER), 'en')

      expect(JSON.stringify(characterPage(id, view) ?? null)).not.toContain(
        JSON.stringify(en),
      )
    },
  )
})

/**
 * Every drawing stage of the group's records that the fourth stage reaches,
 * in the medium the engine reads it (#1756). The group's steps (Oberyn as
 * judge and as champion, Gregor as champion, Qyburn in Cersei's service)
 * change no object, so the drawing child added none. Oberyn's fallen spear
 * is his season-3 death stage, which `thronesSeason3.test.ts` walks.
 * Gregor's books-only stage sits at chapter 243, past the stage; its episode
 * only orders it. A stage-4 stage added to one of these records fails here
 * until it is listed, with its gate rows in the table of the season that
 * filed the record.
 */
const STAGE_FOUR: Record<string, { chapter: number; episode: number }[]> = {
  'oberyn-martell': [{ episode: 38, chapter: 214 }],
  'ellaria-sand': [],
  'gregor-clegane': [],
  'qyburn': [],
}

describe('the group’s drawing stages in the fourth stage', () => {
  it.each(Object.keys(STAGE_FOUR))('lists every one of %s’s', (id) => {
    const owner = recordIn(archive, id)
    const reached = (REDRAWINGS[id] ?? [])
      .filter((stage) => {
        const medium = owner.source ?? stage.source
        // `index.test.ts` holds every stage of the series to a chapter.
        const { episode, chapter = 0 } = stage
        const byEpisode = episode >= FIRST_EPISODE && episode <= LAST_EPISODE
        const byChapter = chapter >= FIRST_CHAPTER && chapter <= LAST_CHAPTER
        if (medium === 'chapter') {
          return byChapter
        }
        if (medium === 'episode') {
          return byEpisode
        }
        return byEpisode || byChapter
      })
      .map(({ episode, chapter }) => ({ episode, chapter }))

    expect(reached).toStrictEqual(STAGE_FOUR[id])
  })
})
