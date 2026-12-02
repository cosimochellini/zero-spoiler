import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { LOADED_SERIES } from '~/test/series'

import { characterPage } from './pages.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 4 tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'
const UNITS: Unit[] = ['episode', 'chapter']

/**
 * Every role step the fourth stage's Brienne, Pod and Jaime's road group
 * (#1751) adds to a character an earlier stage filed, by its text in each
 * locale; `source` for one medium, whose other number only orders the step.
 * The group files no new record.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  it: string
  source?: Unit
}[] = [
  {
    id: 'brienne-of-tarth',
    en: 'Sent by Jaime Lannister to find Sansa Stark',
    it: 'Mandata da Jaime Lannister a cercare Sansa Stark',
    episode: 34,
    chapter: 216,
  },
  // The books tell it past the stage, in A Feast for Crows (#852).
  {
    id: 'podrick-payne',
    en: 'Travelling with Brienne of Tarth',
    it: 'In viaggio con Brienne di Tarth',
    episode: 34,
    chapter: 235,
  },
  {
    id: 'steelshanks-walton',
    en: 'Captain of the escort riding back to the Dreadfort',
    it: 'Capitano della scorta che torna a Forte Terrore',
    episode: 34,
    chapter: 216,
    source: 'chapter',
  },
]

/** Every status step the group adds, each the books' alone. */
const STATUS_STEPS: { chapter: number; id: string; value: CharacterStatus }[] =
  [
    { id: 'brienne-of-tarth', chapter: 206, value: 'imprisoned' },
    { id: 'brienne-of-tarth', chapter: 216, value: 'alive' },
  ]

/** The fourth stage's last episode and chapter (#1739). */
const LAST_EPISODE = 40
const LAST_CHAPTER = 225

function at(unit: Unit, count: number): Bookmark {
  return unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

/** A reader at this count of this unit, in this locale. */
function reader(unit: Unit, count: number, locale: Locale = 'en'): Reader {
  return readerFor(archive, at(unit, count), locale)
}

/** The reader of the other medium at its last count. */
function otherAtTheEnd(source: Unit): Reader {
  return source === 'episode' ?
      reader('chapter', archive.series.chapterCeiling)
    : reader('episode', archive.series.episodeCeiling)
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

describe.each(
  STEPS.flatMap((step) =>
    UNITS.filter((unit) => (step.source ?? unit) === unit).flatMap((unit) =>
      LOCALES.map((locale) => ({ ...step, unit, locale })),
    ),
  ),
)('$id: “$en” by $unit in $locale', (step) => {
  const { id, episode, chapter, unit, locale } = step
  // A page names a step's text as a whole string of its own.
  const shown = (count: number): boolean =>
    JSON.stringify(
      characterPage(id, reader(unit, count, locale)) ?? null,
    ).includes(JSON.stringify(step[locale]))

  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? chapter : episode

    expect(shown(pin - 1)).toBe(false)
    expect(shown(pin)).toBe(true)
  })
})

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” to a reader of the other medium',
    ({ id, en, source = 'episode' }) => {
      const page = JSON.stringify(
        characterPage(id, otherAtTheEnd(source)) ?? null,
      )

      expect(page).not.toContain(JSON.stringify(en))
    },
  )
})

describe('the steps the books tell past the stage', () => {
  it.each(STEPS.filter(({ chapter }) => chapter > LAST_CHAPTER))(
    'keeps “$en” from a reader at the stage’s last chapter',
    ({ id, en }) => {
      const page = JSON.stringify(
        characterPage(id, reader('chapter', LAST_CHAPTER)) ?? null,
      )

      expect(page).not.toContain(JSON.stringify(en))
    },
  )
})

describe.each(STATUS_STEPS)(
  '$id: $value by chapter',
  ({ id, value, chapter }) => {
    const status = (count: number): unknown =>
      archive.latestOf(reader('chapter', count), character(id), 'status')

    it('at its pin, not one before', () => {
      expect(status(chapter - 1)).not.toBe(value)
      expect(status(chapter)).toBe(value)
    })
  },
)

describe('Brienne’s status in the show', () => {
  it('never holds her through season 4', () => {
    const statuses = Array.from({ length: LAST_EPISODE - 26 }, (_, index) =>
      archive.latestOf(
        reader('episode', 27 + index),
        character('brienne-of-tarth'),
        'status',
      ),
    )

    expect(new Set(statuses)).toStrictEqual(new Set(['alive']))
  })
})

describe('the season’s leads', () => {
  it('lists the Brienne, Pod and Jaime’s road leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining([
        'jaime-lannister',
        'brienne-of-tarth',
        'podrick-payne',
      ]),
    )
  })
})
