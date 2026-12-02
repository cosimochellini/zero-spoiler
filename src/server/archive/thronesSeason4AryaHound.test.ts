import { describe, expect, it } from 'vitest'

import {
  type ArtId,
  DRAWINGS,
  REDRAWINGS,
} from '~/data/series/game-of-thrones/art'
import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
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

/**
 * Every drawing stage of the group's records that the fourth stage reaches,
 * in the medium the engine reads it (#1758). Each one was already filed:
 * Needle back on its point (31/218) and the Hound's fallen helm (40/218) in
 * `thronesSeason1.test.ts`, Polliver's fallen belt (31/218) and the
 * Tickler's books-only bucket (31/218) in `thronesSeason2Riverlands.test.ts`.
 * Arya's ship and her release change no object, so the drawing child added
 * no stage. Rorge's and Biter's records are the books' alone, and their
 * stages sit at chapters 263 and 268, past the stage (#852). A stage-4 stage
 * added to one of these records fails here until it is listed, with its gate
 * rows in the table of the season that filed the record.
 */
const STAGE_FOUR = {
  'arya-stark': [{ episode: 31, chapter: 218 }],
  'sandor-clegane': [{ episode: 40, chapter: 218 }],
  'polliver': [{ episode: 31, chapter: 218 }],
  'tickler': [{ episode: 31, chapter: 218 }],
  'rorge': [],
  'biter': [],
} satisfies Partial<Record<ArtId, { chapter: number; episode: number }[]>>

describe('the group’s drawing stages in the fourth stage', () => {
  it.each(Object.entries(STAGE_FOUR))(
    'lists every one of %s’s',
    (id, listed) => {
      expect(DRAWINGS).toHaveProperty([id])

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

      expect(reached).toStrictEqual(listed)
    },
  )
})
