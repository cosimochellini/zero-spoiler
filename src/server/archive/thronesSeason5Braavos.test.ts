import { describe, expect, it } from 'vitest'

import { vouches } from '~/data/chapterTable'
import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season5 } from '~/data/series/game-of-thrones/records/season-5'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { recordIn, sidesOf } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 5 tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/**
 * Each season-5 Braavos record's gate in each medium, as filed (#1844);
 * `source` for one medium, whose other number only orders the record.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: Unit
}[] = [
  { id: 'waif', episode: 43, chapter: 248, source: 'chapter' },
  { id: 'ternesio-terys', episode: 42, chapter: 232, source: 'chapter' },
  { id: 'brusco', episode: 49, chapter: 260 },
]

/**
 * Every role step the group adds after a record's gate, by its English and
 * Italian text; `source` for a step one medium alone tells.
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
    id: 'arya-stark',
    en: 'Taken in by a temple in Braavos',
    it: 'Accolta in un tempio di Braavos',
    episode: 42,
    chapter: 232,
  },
  {
    id: 'arya-stark',
    en: 'Sent out of the temple under another name',
    it: 'Mandata fuori dal tempio sotto falso nome',
    episode: 48,
    chapter: 248,
  },
  {
    id: 'arya-stark',
    en: 'Struck blind in the temple in Braavos',
    it: 'Resa cieca nel tempio di Braavos',
    episode: 50,
    chapter: 260,
  },
  {
    id: 'jaqen-hghar',
    en: 'Serving a temple in Braavos',
    it: 'Al servizio di un tempio di Braavos',
    episode: 42,
    chapter: 232,
    source: 'episode',
  },
  {
    id: 'meryn-trant',
    en: 'Knight of the Kingsguard, escorting Mace Tyrell to Braavos',
    it: 'Cavaliere della Guardia reale, di scorta a Mace Tyrell a Braavos',
    episode: 44,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'mace-tyrell',
    en: 'Master of coin, sent to the Iron Bank in Braavos',
    it: 'Maestro del conio, inviato alla Banca di Ferro di Braavos',
    episode: 44,
    chapter: 344,
    source: 'episode',
  },
]

/**
 * Each new record's opening role and affiliation at its gate, in both
 * locales.
 */
const OPENINGS: {
  affiliation: { en: string; it: string }
  id: string
  role: { en: string; it: string }
}[] = [
  {
    id: 'waif',
    role: {
      en: 'Servant of the Many-Faced God',
      it: 'Serva del Dio dei Mille Volti',
    },
    affiliation: { en: 'Faceless Men', it: 'Uomini senza volto' },
  },
  {
    id: 'ternesio-terys',
    role: {
      en: 'Captain of a Braavosi trading ship',
      it: 'Capitano di una nave mercantile di Braavos',
    },
    affiliation: { en: 'No house', it: 'Nessuna casata' },
  },
  {
    id: 'brusco',
    role: { en: 'Man of Braavos', it: 'Uomo di Braavos' },
    affiliation: { en: 'No house', it: 'Nessuna casata' },
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The fifth stage's last episode and chapter (#1834). */
const EDGE = { episode: 50, chapter: 271 }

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

/** A row with its medium named. */
type ByUnitResult<T> = T & { unit: Unit }

/** Each row in each unit that tells it. */
function byUnit<T extends { source?: Unit }>(rows: T[]): ByUnitResult<T>[] {
  return rows.flatMap((row) =>
    UNITS.filter((unit) => (row.source ?? unit) === unit).map((unit) => ({
      ...row,
      unit,
    })),
  )
}

/** Each record in each locale and in each unit that tells it, at its gate. */
const GATES = byUnit(RECORDS).flatMap((record) =>
  LOCALES.map((locale) => ({
    id: record.id,
    gate: record.unit === 'chapter' ? record.chapter : record.episode,
    locale,
    unit: record.unit,
  })),
)

const byText = (a: string, b: string): number => a.localeCompare(b)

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

/** Where and in what a page is read: its record, unit, count and locale. */
interface Spot {
  count: number
  id: string
  locale: Locale
  unit: Unit
}

/** Whether this record's page at this count names this whole string. */
function shows({ count, id, locale, unit }: Spot, text: string): boolean {
  // A page names a role as a whole string of its own.
  return JSON.stringify(
    characterPage(id, reader(unit, count, locale)) ?? null,
  ).includes(JSON.stringify(text))
}

describe('the fifth season’s Braavos cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season5.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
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

  it.each(GATES)(
    'draws $id at its gate by $unit in $locale, and not one before',
    ({ id, gate, locale, unit }) => {
      const strokes = JSON.stringify(
        drawingOf(character(id), reader(unit, gate, locale)).strokes,
      )
      const page = (count: number): string =>
        JSON.stringify(characterPage(id, reader(unit, count, locale)) ?? null)

      expect(page(gate - 1)).not.toContain(strokes)
      expect(page(gate)).toContain(strokes)
    },
  )

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(opened(id, otherAtTheEnd(source))).toBe(false)
    },
  )

  it.each(byUnit(RECORDS))(
    'opens $id by $unit by the stage’s edge',
    ({ id, unit }) => {
      expect(opened(id, reader(unit, EDGE[unit]))).toBe(true)
    },
  )
})

/** Each opening in each unit its record is told in and each locale. */
const OPENING_ROWS = OPENINGS.flatMap((opening) => {
  const gates = byUnit(RECORDS.filter(({ id }) => id === opening.id)).map(
    (record) => ({
      unit: record.unit,
      gate: record.unit === 'chapter' ? record.chapter : record.episode,
    }),
  )
  return gates.flatMap(({ unit, gate }) =>
    LOCALES.map((locale) => ({ ...opening, unit, gate, locale })),
  )
})

describe('Brusco’s two gates', () => {
  // Episode 49 adapts A Dance with Dragons' chapters for Arya, far from
  // Cat of the Canals (260): the pair must not tell the chapter table that
  // chapter 260 reaches episode 49.
  it('is unanchored, so its pair vouches for no chapter table row', () => {
    const record = character('brusco')

    expect(record.unanchored).toBe(true)
    expect(vouches(record)).toBe(false)
  })

  it('keeps each medium’s gate, not the other’s, in both locales', () => {
    for (const locale of LOCALES) {
      expect(opened('brusco', reader('chapter', 259, locale))).toBe(false)
      expect(opened('brusco', reader('chapter', 260, locale))).toBe(true)
      expect(opened('brusco', reader('episode', 48, locale))).toBe(false)
      expect(opened('brusco', reader('episode', 49, locale))).toBe(true)
    }
  })
})

describe('the new records at their gates', () => {
  it.each(byUnit(RECORDS))(
    '$id is alive at its $unit gate',
    ({ id, episode, chapter, unit }) => {
      const gate = unit === 'chapter' ? chapter : episode

      expect(
        archive.latestOf(reader(unit, gate), character(id), 'status'),
      ).toBe('alive')
    },
  )

  it.each(OPENING_ROWS)(
    '$id opens with its role and affiliation by $unit in $locale',
    ({ id, role, affiliation, gate, unit, locale }) => {
      expect(shows({ id, unit, count: gate, locale }, role[locale])).toBe(true)
      expect(
        archive.latestOf(
          reader(unit, gate, locale),
          character(id),
          'affiliation',
        ),
      ).toStrictEqual(affiliation)
    },
  )
})

describe.each(byUnit(STEPS))(
  '$id: “$en” by $unit',
  ({ id, en, it: italian, episode, chapter, unit }) => {
    const pin = unit === 'chapter' ? chapter : episode

    it.each([
      { locale: 'en' as const, text: en },
      { locale: 'it' as const, text: italian },
    ])('at its pin, not one before, in $locale', ({ locale, text }) => {
      expect(shows({ id, unit, count: pin - 1, locale }, text)).toBe(false)
      expect(shows({ id, unit, count: pin, locale }, text)).toBe(true)
    })
  },
)

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” on $id to a reader of the other medium',
    ({ id, en, source = 'episode' }) => {
      const page = JSON.stringify(
        characterPage(id, otherAtTheEnd(source)) ?? null,
      )

      expect(page).not.toContain(JSON.stringify(en))
    },
  )
})

describe('Jaqen’s Faceless Men', () => {
  // The show's alone: named aloud in "High Sparrow" (43); the books'
  // priest at the temple is another man.
  const PIN = 43
  const AFFILIATION = { en: 'Faceless Men', it: 'Uomini senza volto' }

  it.each(LOCALES)(
    'joins them by episode at its pin, not one before, in %s',
    (locale) => {
      const joined = (count: number): unknown =>
        archive.latestOf(
          reader('episode', count, locale),
          character('jaqen-hghar'),
          'affiliation',
        )

      expect(joined(PIN - 1)).not.toStrictEqual(AFFILIATION)
      expect(joined(PIN)).toStrictEqual(AFFILIATION)
    },
  )

  it('never gives them to a reader of the books', () => {
    expect(
      archive.latestOf(
        otherAtTheEnd('episode'),
        character('jaqen-hghar'),
        'affiliation',
      ),
    ).not.toStrictEqual(AFFILIATION)
  })
})

describe('the stage’s edge', () => {
  it.each(LOCALES)(
    'keeps Arya blind in the temple for a reader of the books at 271, in %s',
    (locale) => {
      // Her sight comes back in A Dance with Dragons (272 on), past the
      // stage.
      expect(
        shows(
          { id: 'arya-stark', unit: 'chapter', count: EDGE.chapter, locale },
          locale === 'en' ?
            'Struck blind in the temple in Braavos'
          : 'Resa cieca nel tempio di Braavos',
        ),
      ).toBe(true)
    },
  )
})

describe('the season’s leads', () => {
  it('lists the Braavos leads', () => {
    expect(archive.leads['season-5']).toStrictEqual(
      expect.arrayContaining(['arya-stark', 'jaqen-hghar', 'waif']),
    )
  })
})

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1852).
    const sharers = Object.entries(DRAWINGS)
      .filter(([other, strokes]) => other !== id && strokes === DRAWINGS[id])
      .map(([other]) => other)

    expect(sharers).toStrictEqual([])
  })

  // No step of the three changes how they look within the stage (#1852).
  it.each(byUnit(RECORDS))(
    'keeps $id’s first drawing by $unit to the end of that medium',
    ({ id, unit }) => {
      const end =
        unit === 'chapter' ?
          archive.series.chapterCeiling
        : archive.series.episodeCeiling

      expect(REDRAWINGS[id]).toBeUndefined()
      expect(drawingOf(character(id), reader(unit, end)).strokes).toStrictEqual(
        DRAWINGS[id],
      )
    },
  )
})

/**
 * Arya's stages the group's drawing child adds (#1852), by hand: `stage` is
 * the index among her stages, `previous` the index of the stage drawn just
 * before in each unit. Her shellfish cart is the show's alone in the
 * engine (the books show it and end it inside Cat of the Canals, 260); its
 * end draws the hidden Needle again in both media.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  previous: Partial<Record<Unit, number>>
  source?: Unit
  stage: number
}[] = [
  {
    id: 'arya-stark',
    episode: 48,
    chapter: 260,
    source: 'episode',
    stage: 5,
    previous: { episode: 4 },
  },
  {
    id: 'arya-stark',
    episode: 50,
    chapter: 260,
    stage: 6,
    previous: { episode: 5, chapter: 4 },
  },
]

/** Arya's drawing at a stage of hers, by its index; `undefined` for none. */
function aryaAt(index: number | undefined): unknown {
  return index === undefined ? undefined : (
      REDRAWINGS['arya-stark']?.[index]?.value
    )
}

describe.each(
  STAGES.flatMap((row) =>
    sidesOf(row, archive.series).flatMap((side) =>
      LOCALES.map((locale) => ({ ...row, ...side, locale })),
    ),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter in $locale',
  ({
    id,
    episode,
    chapter,
    source,
    stage: index,
    previous,
    unit,
    locale,
    ...side
  }) => {
    it('at its pin, not one before', () => {
      const owner = recordIn(archive, id)
      const stage = REDRAWINGS[id]?.[index]
      const before = aryaAt(previous[unit])

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(before).toBeDefined()
      expect(
        drawingOf(owner, readerFor(archive, side.before, locale)).strokes,
      ).toStrictEqual(before)
      expect(
        drawingOf(owner, readerFor(archive, side.reached, locale)).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)

describe('Arya’s shellfish cart', () => {
  it.each([260, EDGE.chapter])(
    'never reaches a reader of the books, at chapter %i',
    (count) => {
      const drawn = drawingOf(character('arya-stark'), reader('chapter', count))

      expect(aryaAt(5)).toBeDefined()
      expect(drawn.strokes).not.toStrictEqual(aryaAt(5))
    },
  )

  it('is gone again by the stage’s edge in the show', () => {
    const drawn = drawingOf(
      character('arya-stark'),
      reader('episode', EDGE.episode),
    )

    expect(drawn.strokes).not.toStrictEqual(aryaAt(5))
    expect(drawn.strokes).toStrictEqual(aryaAt(4))
  })
})
