import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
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

/**
 * Every role step the fourth stage's Arya and the Hound group (#1750) adds
 * to a character an earlier stage filed, by its text in each locale, pinned
 * in both media. The group files no new record.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  it: string
}[] = [
  {
    id: 'arya-stark',
    en: 'On a ship bound for Braavos',
    it: 'Su una nave diretta a Braavos',
    episode: 40,
    chapter: 218,
  },
]

/**
 * Every status the group pins: Arya's new step, and the Hound's earlier one
 * the group checked against the stage (#1750), each a true pair in both
 * media.
 */
const STATUS_STEPS: {
  chapter: number
  episode: number
  id: string
  value: CharacterStatus
}[] = [
  { id: 'arya-stark', episode: 40, chapter: 218, value: 'alive' },
  { id: 'sandor-clegane', episode: 40, chapter: 218, value: 'presumed-dead' },
]

type Unit = 'chapter' | 'episode'
const UNITS: Unit[] = ['episode', 'chapter']

function at(unit: Unit, count: number): Bookmark {
  return unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** The status a reader at this count of this unit sees on the record. */
function statusAt(id: string, unit: Unit, count: number): unknown {
  return archive.latestOf(
    readerFor(archive, at(unit, count), 'en'),
    character(id),
    'status',
  )
}

describe.each(
  STEPS.flatMap((step) =>
    UNITS.flatMap((unit) =>
      LOCALES.map((locale) => ({ ...step, unit, locale })),
    ),
  ),
)('$id: “$en” by $unit in $locale', (step) => {
  const { id, episode, chapter, unit, locale } = step
  // A page names a role as a whole string of its own.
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

describe.each(
  STATUS_STEPS.flatMap((step) => UNITS.map((unit) => ({ ...step, unit }))),
)('$id: $value by $unit', ({ id, value, episode, chapter, unit }) => {
  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? chapter : episode
    const status = (count: number): unknown => statusAt(id, unit, count)

    expect(status(pin - 1)).not.toBe(value)
    expect(status(pin)).toBe(value)
  })
})

describe('Arya until she leaves the Hound', () => {
  it.each([
    { unit: 'episode', count: 39 },
    { unit: 'chapter', count: 217 },
  ] as const)('is still held by $unit $count', ({ unit, count }) => {
    expect(statusAt('arya-stark', unit, count)).toBe('captured')
  })
})

describe('the season’s leads', () => {
  it('lists the Arya and the Hound leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining(['arya-stark', 'sandor-clegane']),
    )
  })
})
