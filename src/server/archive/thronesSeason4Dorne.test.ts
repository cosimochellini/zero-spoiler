import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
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

/** The fourth stage's last chapter (#1739). */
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
