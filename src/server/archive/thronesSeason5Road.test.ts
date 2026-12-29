import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { reader } from '~/test/thrones'

import { characterPage } from './pages.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 5 tests require Game of Thrones')
}
const { archive } = series

/** Text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Every role step the road group adds (#1848), by its English and Italian
 * text, pinned by hand; `source` for a step one medium alone tells. Every
 * book side but Varys's is A Dance with Dragons (272 on), a later threshold
 * kept (#852). The group files no new record: Malko, Yezzan zo Qaggaz and
 * Clea have no spoken naming on the pages read, and the books' people of
 * the road are A Dance with Dragons'.
 */
const STEPS: (Text & {
  chapter: number
  episode: number
  id: string
  source?: Unit
})[] = [
  {
    id: 'tyrion-lannister',
    en: 'Fugitive, on his way east to Daenerys Targaryen',
    it: 'Fuggiasco, in viaggio verso est per raggiungere Daenerys Targaryen',
    episode: 41,
    chapter: 277,
  },
  {
    id: 'tyrion-lannister',
    en: 'Jorah Mormont’s captive',
    it: 'Prigioniero di Jorah Mormont',
    episode: 43,
    chapter: 299,
  },
  {
    id: 'tyrion-lannister',
    en: 'Captive of slavers, with Jorah Mormont',
    it: 'Prigioniero di schiavisti, insieme a Jorah Mormont',
    episode: 46,
    chapter: 312,
    source: 'episode',
  },
  {
    id: 'tyrion-lannister',
    en: 'Slave, bought by the same master as Jorah Mormont',
    it: 'Schiavo, comprato dallo stesso padrone di Jorah Mormont',
    episode: 47,
    chapter: 319,
  },
  {
    id: 'tyrion-lannister',
    en: 'Adviser to Daenerys Targaryen',
    it: 'Consigliere di Daenerys Targaryen',
    episode: 48,
    chapter: 338,
    source: 'episode',
  },
  {
    id: 'tyrion-lannister',
    en: 'Adviser to Daenerys Targaryen, helping run Meereen in the queen’s absence',
    it: 'Consigliere di Daenerys Targaryen, aiuta a governare Meereen in assenza della regina',
    episode: 50,
    chapter: 327,
    source: 'episode',
  },
  {
    id: 'jorah-mormont',
    en: 'Knight banished by Daenerys, Tyrion Lannister’s captor',
    it: 'Cavaliere bandito da Daenerys, rapitore di Tyrion Lannister',
    episode: 43,
    chapter: 299,
  },
  {
    id: 'jorah-mormont',
    en: 'Captive of slavers, with Tyrion Lannister',
    it: 'Prigioniero di schiavisti, insieme a Tyrion Lannister',
    episode: 46,
    chapter: 312,
    source: 'episode',
  },
  {
    id: 'jorah-mormont',
    en: 'Slave, bought by the same master as Tyrion Lannister',
    it: 'Schiavo, comprato dallo stesso padrone di Tyrion Lannister',
    episode: 47,
    chapter: 319,
  },
  {
    id: 'jorah-mormont',
    en: 'Knight banished again by Daenerys, back in the fighting pits by choice',
    it: 'Cavaliere bandito di nuovo da Daenerys, tornato per scelta nelle fosse da combattimento',
    episode: 48,
    chapter: 338,
    source: 'episode',
  },
  {
    id: 'jorah-mormont',
    en: 'Knight banished by Daenerys, winner of the melee in the great pit',
    it: 'Cavaliere bandito da Daenerys, vincitore della mischia nella grande fossa',
    episode: 49,
    chapter: 329,
    source: 'episode',
  },
  {
    id: 'jorah-mormont',
    en: 'Banished knight, gone with Daario Naharis in search of Daenerys',
    it: 'Cavaliere bandito, partito con Daario Naharis in cerca di Daenerys',
    episode: 50,
    chapter: 327,
    source: 'episode',
  },
  {
    id: 'varys',
    en: 'Master of whisperers, vanished from the Red Keep',
    it: 'Maestro dei sussurri, sparito dalla Fortezza Rossa',
    episode: 41,
    chapter: 229,
  },
  {
    id: 'varys',
    en: 'Former master of whisperers, vanished from the Red Keep',
    it: 'Ex maestro dei sussurri, sparito dalla Fortezza Rossa',
    episode: 42,
    chapter: 243,
  },
  {
    id: 'varys',
    en: 'Former master of whisperers, come to Meereen to join Tyrion Lannister',
    it: 'Ex maestro dei sussurri, giunto a Meereen per affiancare Tyrion Lannister',
    episode: 50,
    chapter: 327,
    source: 'episode',
  },
]

/** Every status step the group adds, pinned by hand. */
const STATUSES: {
  chapter: number
  episode: number
  id: string
  /** #1957: the count where the other medium's own step says the same. */
  otherTellsAt?: number
  source?: Unit
  value: string
}[] = [
  { id: 'tyrion-lannister', episode: 43, chapter: 294, value: 'captured' },
  { id: 'jorah-mormont', episode: 46, chapter: 319, value: 'captured' },
  {
    id: 'tyrion-lannister',
    episode: 48,
    chapter: 338,
    // #1957: the books free him at Tyrion XI.
    otherTellsAt: 329,
    source: 'episode',
    value: 'alive',
  },
  {
    id: 'jorah-mormont',
    episode: 48,
    chapter: 338,
    // #1957: the books free him at Tyrion XI.
    otherTellsAt: 329,
    source: 'episode',
    value: 'alive',
  },
]

/** Every affiliation step the group adds, pinned by hand. */
const AFFILIATIONS: {
  chapter: number
  episode: number
  id: string
  /** #1983: the count where the other medium's own step says the same. */
  otherTellsAt?: number
  source?: Unit
  value: Text
}[] = [
  {
    id: 'tyrion-lannister',
    episode: 48,
    chapter: 338,
    source: 'episode',
    // Reworded to keep his birth house (#2030).
    value: {
      en: 'Daenerys Targaryen’s service, born into House Lannister',
      it: 'Al servizio di Daenerys Targaryen, nato in Casa Lannister',
    },
  },
  {
    id: 'varys',
    episode: 41,
    chapter: 233,
    source: 'episode',
    // #1983: the books say it in A Dance with Dragons' epilogue.
    otherTellsAt: 344,
    value: {
      en: 'Supporter of House Targaryen',
      it: 'Sostenitore di Casa Targaryen',
    },
  },
  {
    id: 'varys',
    episode: 42,
    chapter: 243,
    source: 'chapter',
    value: {
      en: 'Former member of the small council',
      it: 'Ex membro del concilio ristretto',
    },
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The fifth stage's last chapter (#1834). */
const EDGE_CHAPTER = 271

/** The other medium. */
function otherOf(unit: Unit): Unit {
  return unit === 'episode' ? 'chapter' : 'episode'
}

/** The last count of a unit. */
function endOf(unit: Unit): number {
  return unit === 'episode' ?
      archive.series.episodeCeiling
    : archive.series.chapterCeiling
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

/** A row's two numbers, one per unit. */
interface CountInOptions {
  chapter: number
  episode: number
}

/** A row's own number in a unit. */
function countIn(row: CountInOptions, unit: Unit): number {
  return unit === 'chapter' ? row.chapter : row.episode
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

/** The whole page of this record at this spot, as JSON. */
function pageAt({ count, id, locale, unit }: Spot): string {
  return JSON.stringify(characterPage(id, reader(unit, count, locale)) ?? null)
}

/** Whether this record's page at this spot names this whole string. */
function shows(spot: Spot, text: string): boolean {
  // A page names a role as a whole string of its own.
  return pageAt(spot).includes(JSON.stringify(text))
}

describe.each(byUnit(STEPS))(
  '$id: “$en” by $unit',
  ({ id, en, it: italian, unit, ...step }) => {
    const pin = countIn(step, unit)

    it.each([
      { locale: 'en' as const, text: en },
      { locale: 'it' as const, text: italian },
    ])('at its pin, not one before, in $locale', ({ locale, text }) => {
      expect(shows({ id, unit, count: pin - 1, locale }, text)).toBe(false)
      expect(shows({ id, unit, count: pin, locale }, text)).toBe(true)
    })
  },
)

describe.each(byUnit(STATUSES))(
  '$id: $value by $unit',
  ({ id, value, unit, ...step }) => {
    const pin = countIn(step, unit)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const status = (count: number): unknown =>
        archive.latestOf(reader(unit, count, locale), character(id), 'status')

      expect(status(pin - 1)).not.toBe(value)
      expect(status(pin)).toBe(value)
    })
  },
)

describe.each(byUnit(AFFILIATIONS))(
  '$id: “$value.en” by $unit',
  ({ id, value, unit, ...step }) => {
    const pin = countIn(step, unit)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const affiliation = (count: number): unknown =>
        archive.latestOf(
          reader(unit, count, locale),
          character(id),
          'affiliation',
        )

      expect(affiliation(pin - 1)).not.toStrictEqual(value)
      expect(affiliation(pin)).toStrictEqual(value)
      expect(shows({ id, unit, count: pin, locale }, value[locale])).toBe(true)
    })
  },
)

describe('the steps one medium alone tells', () => {
  // Read at the step's own number in the other medium and at that medium's
  // end: each step is filed in order in both units, so a step that lost
  // its `source` would be the latest one reached at its own number.
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” on $id to a reader of the other medium',
    ({ id, en, it: italian, source = 'episode', ...step }) => {
      const other = otherOf(source)

      for (const locale of LOCALES) {
        const text = locale === 'en' ? en : italian

        expect(
          shows({ id, unit: other, count: countIn(step, other), locale }, text),
        ).toBe(false)
        expect(
          shows({ id, unit: other, count: endOf(other), locale }, text),
        ).toBe(false)
      }
    },
  )

  it.each(STATUSES.filter(({ source }) => source !== undefined))(
    'never gives $id $value at $chapter to a reader of the other medium',
    ({ id, value, source = 'episode', otherTellsAt, ...step }) => {
      const other = otherOf(source)
      const pin = countIn(step, other)
      const before = archive.latestOf(
        reader(other, Math.min(pin, (otherTellsAt ?? pin + 1) - 1)),
        character(id),
        'status',
      )
      const filed = archive.sagas
        .flatMap((saga) => saga.dossiers[id]?.status ?? [])
        .filter(({ episode, chapter }) => {
          return episode === step.episode && chapter === step.chapter
        })

      // A release to `alive` matches the books' own state, so it is read
      // where the other medium has the character held: the step's ordering
      // number, or the last count before that medium's own release. Where
      // the release comes first, only the filed source tells the two apart.
      expect(before).not.toBe(value)
      expect(filed.map((entry) => entry.source)).toStrictEqual([source])
    },
  )

  it.each(AFFILIATIONS.filter(({ source }) => source !== undefined))(
    'never gives $id “$value.en” to a reader of the other medium',
    ({ id, value, source = 'episode', otherTellsAt, ...step }) => {
      const other = otherOf(source)
      const last = (otherTellsAt ?? endOf(other) + 1) - 1

      for (const locale of LOCALES) {
        for (const count of [countIn(step, other), last]) {
          expect(
            archive.latestOf(
              reader(other, count, locale),
              character(id),
              'affiliation',
            ),
          ).not.toStrictEqual(value)
          expect(shows({ id, unit: other, count, locale }, value[locale])).toBe(
            false,
          )
        }
      }
    },
  )
})

describe('the stage’s edge', () => {
  /** The shared steps whose book side is A Dance with Dragons. */
  const LATER = STEPS.filter(
    ({ source, chapter }) => source === undefined && chapter > EDGE_CHAPTER,
  )

  /** A reader of the books at the stage's last chapter and the next. */
  const EDGES = [EDGE_CHAPTER, EDGE_CHAPTER + 1].flatMap((count) =>
    LOCALES.map((locale) => ({ count, locale })),
  )

  /**
   * What a reader of the books still sees there: Tyrion a fugitive, Jorah
   * the knight Daenerys banished, and Varys gone from the council.
   */
  const HELD: (Text & { id: string })[] = [
    { id: 'tyrion-lannister', en: 'Fugitive', it: 'Fuggiasco' },
    {
      id: 'jorah-mormont',
      en: 'Knight banished by Daenerys',
      it: 'Cavaliere bandito da Daenerys',
    },
    {
      id: 'varys',
      en: 'Former master of whisperers, vanished from the Red Keep',
      it: 'Ex maestro dei sussurri, sparito dalla Fortezza Rossa',
    },
  ]

  it.each(EDGES)(
    'tells a reader of the books at $count none of the road of A Dance with Dragons, in $locale',
    ({ count, locale }) => {
      for (const { id, en, it: italian } of LATER) {
        const text = locale === 'en' ? en : italian

        expect(shows({ id, unit: 'chapter', count, locale }, text)).toBe(false)
      }
    },
  )

  it.each(EDGES)(
    'keeps the road’s roles of the stage at chapter $count, in $locale',
    ({ count, locale }) => {
      for (const row of HELD) {
        const spot = { id: row.id, unit: 'chapter' as const, count, locale }

        expect(shows(spot, row[locale])).toBe(true)
      }
    },
  )

  it.each(EDGES)(
    'keeps Tyrion and Jorah free at chapter $count, in $locale',
    ({ count, locale }) => {
      for (const id of ['tyrion-lannister', 'jorah-mormont']) {
        const view = reader('chapter', count, locale)

        expect(archive.latestOf(view, character(id), 'status')).toBe('alive')
      }
    },
  )

  it.each(LOCALES)(
    'keeps both captives held for a reader of the show at 47, in %s',
    (locale) => {
      for (const id of ['tyrion-lannister', 'jorah-mormont']) {
        const view = reader('episode', 47, locale)

        expect(archive.latestOf(view, character(id), 'status')).toBe('captured')
      }
    },
  )

  /** What a reader of the show sees at the stage's last episode and the next. */
  const SHOWN: (Text & { id: string })[] = [
    {
      id: 'tyrion-lannister',
      en: 'Adviser to Daenerys Targaryen, helping run Meereen in the queen’s absence',
      it: 'Consigliere di Daenerys Targaryen, aiuta a governare Meereen in assenza della regina',
    },
    {
      id: 'jorah-mormont',
      en: 'Banished knight, gone with Daario Naharis in search of Daenerys',
      it: 'Cavaliere bandito, partito con Daario Naharis in cerca di Daenerys',
    },
    {
      id: 'varys',
      en: 'Former master of whisperers, come to Meereen to join Tyrion Lannister',
      it: 'Ex maestro dei sussurri, giunto a Meereen per affiancare Tyrion Lannister',
    },
  ]

  it.each(
    [50, 51].flatMap((count) => LOCALES.map((locale) => ({ count, locale }))),
  )(
    'leaves the road in Meereen, free, for a reader of the show at $count, in $locale',
    ({ count, locale }) => {
      for (const row of SHOWN) {
        const spot = { id: row.id, unit: 'episode' as const, count, locale }

        expect(shows(spot, row[locale])).toBe(true)
        expect(
          archive.latestOf(
            reader('episode', count, locale),
            character(row.id),
            'status',
          ),
        ).toBe('alive')
      }
    },
  )
})

describe('the season’s leads', () => {
  it('lists the road’s leads', () => {
    expect(archive.leads['season-5']).toStrictEqual(
      expect.arrayContaining(['tyrion-lannister', 'varys', 'jorah-mormont']),
    )
  })
})
