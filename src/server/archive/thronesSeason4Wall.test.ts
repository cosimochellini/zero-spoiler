import { describe, expect, it } from 'vitest'

import { season3 } from '~/data/series/game-of-thrones/records/season-3'
import { season4 } from '~/data/series/game-of-thrones/records/season-4'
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
 * Each record the fourth stage's Wall and beyond group (#1752) files, with
 * its gate in each medium; `source` for one medium, whose other number only
 * orders the record. Mag the Mighty is filed in `season-3.ts`, where his
 * book gate falls.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: string
  module: 'season-3' | 'season-4'
  source?: Unit
}[] = [
  {
    id: 'karl-tanner',
    module: 'season-4',
    episode: 34,
    chapter: 276,
    source: 'episode',
  },
  {
    id: 'coldhands',
    module: 'season-4',
    episode: 30,
    chapter: 200,
    source: 'chapter',
  },
  {
    id: 'cotter-pyke',
    module: 'season-4',
    episode: 40,
    chapter: 222,
    source: 'chapter',
  },
  { id: 'three-eyed-crow', module: 'season-4', episode: 40, chapter: 306 },
  { id: 'mag-the-mighty', module: 'season-3', episode: 40, chapter: 159 },
]

/**
 * Every role step the group adds to a character an earlier stage filed, by
 * its English text; `source` for a step one medium alone tells.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  source?: Unit
}[] = [
  {
    id: 'alliser-thorne',
    en: 'Acting Lord Commander of the Night’s Watch',
    episode: 31,
    chapter: 213,
    source: 'episode',
  },
  {
    id: 'janos-slynt',
    en: 'Brother of the Night’s Watch at Castle Black',
    episode: 31,
    chapter: 213,
  },
  {
    id: 'gilly',
    en: 'Craster’s daughter, under Samwell Tarly’s protection at the Wall',
    episode: 30,
    chapter: 219,
  },
  {
    id: 'bran-stark',
    en: 'In the cave beneath the great weirwood, beyond the Wall',
    episode: 40,
    chapter: 285,
  },
  {
    id: 'jon-snow',
    en: 'Lord Commander of the Night’s Watch',
    episode: 42,
    chapter: 223,
  },
]

/** Every status step the group adds, with `source` as above. */
const STATUS_STEPS: {
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: CharacterStatus
}[] = [
  { id: 'mance-rayder', episode: 40, chapter: 217, value: 'captured' },
  {
    id: 'tormund',
    episode: 39,
    chapter: 208,
    source: 'episode',
    value: 'captured',
  },
  {
    id: 'val',
    episode: 40,
    chapter: 219,
    source: 'chapter',
    value: 'captured',
  },
  {
    id: 'lord-of-bones',
    episode: 39,
    chapter: 213,
    source: 'chapter',
    value: 'captured',
  },
  {
    id: 'jon-snow',
    episode: 39,
    chapter: 213,
    source: 'chapter',
    value: 'imprisoned',
  },
  ...['bran-stark', 'hodor', 'meera-reed', 'jojen-reed'].map((id) => ({
    id,
    episode: 34,
    chapter: 276,
    source: 'episode' as const,
    value: 'captured' as const,
  })),
  {
    id: 'karl-tanner',
    episode: 35,
    chapter: 276,
    source: 'episode',
    value: 'deceased',
  },
  {
    id: 'mag-the-mighty',
    episode: 40,
    chapter: 208,
    source: 'chapter',
    value: 'deceased',
  },
]

/**
 * The statuses a step hands back, each a later entry than the step above
 * it: Jon is freed to treat with Mance, Bran's party gets away.
 */
const RELEASES: {
  chapter: number
  episode: number
  id: string
  source: Unit
}[] = [
  { id: 'jon-snow', episode: 40, chapter: 217, source: 'chapter' },
  ...['bran-stark', 'hodor', 'meera-reed', 'jojen-reed'].map((id) => ({
    id,
    episode: 35,
    chapter: 276,
    source: 'episode' as const,
  })),
]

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

/** The units a record or step is told in. */
function toldIn(source?: Unit): Unit[] {
  return UNITS.filter((unit) => (source ?? unit) === unit)
}

/** A record's or step's two numbers. */
interface Pins {
  chapter: number
  episode: number
}

/** The number a pair pins in one unit. */
function pinIn(unit: Unit, { chapter, episode }: Pins): number {
  return unit === 'chapter' ? chapter : episode
}

/** The three-eyed crow's page for a reader, as JSON. */
function crowPage(unit: Unit, count: number): string {
  return JSON.stringify(characterPage('three-eyed-crow', reader(unit, count)))
}

function opened(id: string, view: Reader): boolean {
  const page = characterPage(id, view)
  return page !== undefined && 'detail' in page && page.detail.slot.open
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

function statusAt(id: string, unit: Unit, count: number): unknown {
  return archive.latestOf(reader(unit, count), character(id), 'status')
}

/** Each record in each locale and in each unit that tells it, at its gate. */
const GATES = RECORDS.flatMap((record) =>
  LOCALES.flatMap((locale) =>
    toldIn(record.source).map((unit) => ({
      id: record.id,
      gate: pinIn(unit, record),
      locale,
      unit,
    })),
  ),
)

describe('the fourth season’s Wall and beyond cast', () => {
  it.each(RECORDS)('files $id in $module', ({ id, module }) => {
    const saga = module === 'season-3' ? season3 : season4

    expect(saga.entries.map((entry) => entry.id)).toContain(id)
  })

  it.each(GATES)(
    'opens $id at its named scene by $unit in $locale',
    ({ id, gate, locale, unit }) => {
      expect(opened(id, reader(unit, gate, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one $unit before it in $locale',
    ({ id, gate, locale, unit }) => {
      expect(opened(id, reader(unit, gate - 1, locale))).toBe(false)
    },
  )

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(opened(id, otherAtTheEnd(source))).toBe(false)
    },
  )

  it('gives an episode reader the show’s name for the three-eyed crow', () => {
    expect(crowPage('episode', 40)).toContain('"Three-Eyed Raven"')
    expect(crowPage('episode', 40)).not.toContain('"Three-Eyed Crow"')
    expect(crowPage('chapter', 306)).toContain('"Three-Eyed Crow"')
    expect(crowPage('chapter', 306)).not.toContain('"Three-Eyed Raven"')
  })
})

describe('the new records’ first status', () => {
  it.each(
    RECORDS.filter(({ id }) => id !== 'mag-the-mighty').flatMap((record) =>
      toldIn(record.source).map((unit) => ({ ...record, unit })),
    ),
  )('$id is alive at its $unit gate', (record) => {
    expect(statusAt(record.id, record.unit, pinIn(record.unit, record))).toBe(
      'alive',
    )
  })

  it('opens Mag the Mighty alive in the books and dead in the show', () => {
    expect(statusAt('mag-the-mighty', 'chapter', 159)).toBe('alive')
    expect(statusAt('mag-the-mighty', 'episode', 40)).toBe('deceased')
  })
})

describe.each(
  STEPS.flatMap((step) =>
    toldIn(step.source).map((unit) => ({ ...step, unit })),
  ),
)('$id: “$en” by $unit', ({ id, en, unit, ...pins }) => {
  // A page names a role as a whole string of its own.
  const shown = (count: number): boolean =>
    JSON.stringify(characterPage(id, reader(unit, count)) ?? null).includes(
      JSON.stringify(en),
    )

  it('at its pin, not one before', () => {
    const pin = pinIn(unit, pins)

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

describe.each(
  STATUS_STEPS.filter(({ id }) => id !== 'karl-tanner').flatMap((step) =>
    toldIn(step.source).map((unit) => ({ ...step, unit })),
  ),
)('$id: $value by $unit', ({ id, value, unit, ...pins }) => {
  it('at its pin, not one before', () => {
    const pin = pinIn(unit, pins)

    expect(statusAt(id, unit, pin - 1)).not.toBe(value)
    expect(statusAt(id, unit, pin)).toBe(value)
  })
})

describe('Karl Tanner’s death', () => {
  it('at its pin, not one before', () => {
    expect(statusAt('karl-tanner', 'episode', 34)).toBe('alive')
    expect(statusAt('karl-tanner', 'episode', 35)).toBe('deceased')
  })
})

describe('the statuses one medium alone sets', () => {
  // Mag the Mighty's death is both media's; his table row pins the books'
  // side alone, since the show has him dead from his gate.
  it.each(
    STATUS_STEPS.filter(
      ({ id, source }) => source !== undefined && id !== 'mag-the-mighty',
    ),
  )(
    '$id is never $value to a reader of the other medium at the step',
    ({ id, value, source = 'episode', ...pins }) => {
      const other: Unit = source === 'episode' ? 'chapter' : 'episode'

      expect(statusAt(id, other, pinIn(other, pins))).not.toBe(value)
    },
  )
})

describe.each(RELEASES.map((step) => ({ ...step, unit: step.source })))(
  '$id is free again by $unit',
  ({ id, unit, ...pins }) => {
    it('at its pin, not one before', () => {
      const pin = pinIn(unit, pins)

      expect(statusAt(id, unit, pin - 1)).not.toBe('alive')
      expect(statusAt(id, unit, pin)).toBe('alive')
    })
  },
)

describe('the season’s leads', () => {
  it('lists the Wall and beyond leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining(['jon-snow', 'mance-rayder', 'bran-stark']),
    )
  })
})
