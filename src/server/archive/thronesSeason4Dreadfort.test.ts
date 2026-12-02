import { describe, expect, it } from 'vitest'

import {
  type ArtId,
  DRAWINGS,
  REDRAWINGS,
} from '~/data/series/game-of-thrones/art'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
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

type Unit = 'chapter' | 'episode'
const UNITS: Unit[] = ['episode', 'chapter']

/**
 * Every role step the group adds to a character an earlier stage filed, by
 * its text in each locale; `source` for a step one medium alone tells, whose
 * other number only orders it. The group files no new record: the names a
 * lawful source first gives past the stage wait for it (owner, 2026-12-02).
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
    id: 'ramsay-snow',
    en: 'Ramsay Bolton, Roose Bolton’s legitimised son',
    it: 'Ramsay Bolton, figlio legittimato di Roose Bolton',
    episode: 38,
    chapter: 216,
  },
  // The books tell it past the stage, in A Dance with Dragons (#852).
  {
    id: 'theon-greyjoy',
    en: 'Ramsay’s envoy to the ironborn at Moat Cailin',
    it: 'Inviato di Ramsay agli uomini di ferro di Moat Cailin',
    episode: 38,
    chapter: 292,
  },
  {
    id: 'myranda',
    en: 'Ramsay Snow’s lover',
    it: 'Amante di Ramsay Snow',
    episode: 36,
    chapter: 284,
    source: 'episode',
  },
]

/** Every affiliation step the group adds, each the show's alone. */
const AFFILIATION_STEPS = [
  { id: 'myranda', en: 'House Bolton', episode: 32, before: 'No allegiance' },
]

/** The name Theon's captor gives him, the group's one epithet. */
const REEK = { id: 'theon-greyjoy', episode: 30, chapter: 284 }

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

describe.each(AFFILIATION_STEPS)(
  '$id: $en by episode',
  ({ id, en, episode, before }) => {
    const affiliation = (count: number): unknown =>
      archive.latestOf(reader('episode', count), character(id), 'affiliation')

    it('at its pin, not one before', () => {
      expect(affiliation(episode - 1)).toMatchObject({ en: before })
      expect(affiliation(episode)).toMatchObject({ en })
    })
  },
)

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

describe.each(UNITS)('Theon’s name Reek by %s', (unit) => {
  const epithet = (count: number): unknown =>
    archive.latestOf(reader(unit, count), character(REEK.id), 'epithet')

  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? REEK.chapter : REEK.episode

    expect(epithet(pin - 1)).toBeUndefined()
    expect(epithet(pin)).toStrictEqual({ it: 'Reek', en: 'Reek' })
  })
})

describe('the name Reek in the books', () => {
  it('stays hidden from a reader at the stage’s last chapter', () => {
    expect(
      archive.latestOf(
        reader('chapter', LAST_CHAPTER),
        character(REEK.id),
        'epithet',
      ),
    ).toBeUndefined()
  })
})

describe('the season’s leads', () => {
  it('lists the Dreadfort leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining(['ramsay-snow', 'theon-greyjoy']),
    )
  })
})

/**
 * Every drawing stage of the group's records that the fourth stage reaches,
 * in the medium the engine reads it (#1761). The drawing child added none:
 * - Theon's Reek, the kraken chained to a stake, is already a stage at its
 *   true pair, 30/284 ("Mhysa"; Reek I), with its gate rows in
 *   `thronesSeason1.test.ts`. Episode 30 is the third season's and chapter
 *   284 is past the stage (#852), so the fourth stage reaches no stage of
 *   his; his envoy role at 38/292 changes no object.
 * - Ramsay's legitimisation at 38/216 changes his name and role, not the
 *   flaying knife in its block, which bears no mark of a bastard.
 * - Myranda's bow (32/284), the hunt from the Dreadfort, is the show's
 *   alone, with its gate rows in `thronesSeason3Bran.test.ts`; her lover
 *   role at 36 changes no object.
 * - Roose's homecoming (32) and Yara's raid (36) change no field and no
 *   object.
 * A stage-4 stage added to one of these records fails here until it is
 * listed, with its gate rows in the table of the season that filed it.
 */
const STAGE_FOUR = {
  'ramsay-snow': [],
  'theon-greyjoy': [],
  'myranda': [{ episode: 32, chapter: 284 }],
  'roose-bolton': [],
  'asha-greyjoy': [],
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
