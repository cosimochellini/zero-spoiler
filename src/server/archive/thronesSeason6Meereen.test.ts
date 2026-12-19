import { describe, expect, it } from 'vitest'

import type { Stroke } from '~/data/art/stroke'
import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season6 } from '~/data/series/game-of-thrones/records/season-6'
import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { sidesOf, slotOpen, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { otherAtTheEnd, reader } from '~/test/thrones'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 6 tests require Game of Thrones')
}
const { archive } = series

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each season-6 Meereen and Dothraki record's gate in each medium, as filed
 * (#1955), with its opening role, affiliation and status. Moro is the show's
 * alone and the other three the books'; the other medium's number only
 * orders them.
 */
const RECORDS: {
  affiliation: Text
  chapter: number
  episode: number
  id: string
  role: Text
  source?: Unit
  status: string
}[] = [
  {
    id: 'moro',
    episode: 51,
    chapter: 344,
    source: 'episode',
    role: {
      en: 'Khal at the head of a Dothraki khalasar',
      it: 'Khal a capo di un khalasar dothraki',
    },
    affiliation: { en: 'Moro’s khalasar', it: 'Khalasar di Moro' },
    status: 'alive',
  },
  {
    id: 'quentyn-martell',
    episode: 51,
    chapter: 278,
    source: 'chapter',
    role: {
      en: 'Doran Martell’s son, travelling to marry Daenerys',
      it: 'Figlio di Doran Martell, in viaggio per sposare Daenerys',
    },
    affiliation: { en: 'House Martell', it: 'Casa Martell' },
    status: 'alive',
  },
  {
    id: 'tattered-prince',
    episode: 54,
    chapter: 297,
    source: 'chapter',
    role: {
      en: 'Captain of the Windblown',
      it: 'Capitano della Compagnia del Vento',
    },
    affiliation: { en: 'Windblown', it: 'Compagnia del Vento' },
    status: 'alive',
  },
  {
    id: 'skahaz-mo-kandaq',
    episode: 58,
    chapter: 295,
    source: 'chapter',
    role: {
      en: 'Commander of Meereen’s city watch',
      it: 'Comandante della guardia cittadina di Meereen',
    },
    affiliation: {
      en: 'Daenerys Targaryen’s service',
      it: 'Al servizio di Daenerys Targaryen',
    },
    status: 'alive',
  },
]

/**
 * Every role step the group adds to an earlier record, by its English and
 * Italian text; `source` for a step one medium alone tells.
 */
const STEPS: (Text & {
  chapter: number
  episode: number
  id: string
  source?: Unit
})[] = [
  // "The Red Woman", "Book of the Stranger" and "The Winds of Winter".
  {
    id: 'daenerys-targaryen',
    en: 'Queen of Meereen, captive of Khal Moro',
    it: 'Regina di Meereen, prigioniera di khal Moro',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'daenerys-targaryen',
    en: 'Queen of Meereen, at the head of the Dothraki khalasars',
    it: 'Regina di Meereen, alla guida dei khalasar dothraki',
    episode: 54,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'daenerys-targaryen',
    en: 'Queen sailing for Westeros with her fleet',
    it: 'Regina in viaggio verso Westeros con la sua flotta',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  // Her return in "No One"; The Queen's Hand only orders the three.
  {
    id: 'tyrion-lannister',
    en: 'Adviser to Queen Daenerys in Meereen',
    it: 'Consigliere della regina Daenerys a Meereen',
    episode: 58,
    chapter: 342,
    source: 'episode',
  },
  {
    id: 'grey-worm',
    en: 'Commander of Queen Daenerys’s Unsullied',
    it: 'Comandante degli Immacolati della regina Daenerys',
    episode: 58,
    chapter: 342,
    source: 'episode',
  },
  {
    id: 'missandei',
    en: 'Daenerys’s interpreter and adviser',
    it: 'Interprete e consigliera di Daenerys',
    episode: 58,
    chapter: 342,
    source: 'episode',
  },
  {
    id: 'tyrion-lannister',
    en: 'Hand of the Queen to Daenerys',
    it: 'Primo Cavaliere della regina Daenerys',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'varys',
    en: 'Former master of whisperers, gone to Westeros to find Daenerys allies',
    it: 'Ex maestro dei sussurri, partito per Westeros in cerca di alleati per Daenerys',
    episode: 58,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'varys',
    en: 'Adviser to Daenerys, sailing west with her fleet',
    it: 'Consigliere di Daenerys, in viaggio con la sua flotta verso Westeros',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'jorah-mormont',
    en: 'Banished knight, reunited with Daenerys in Vaes Dothrak',
    it: 'Cavaliere bandito, ha ritrovato Daenerys a Vaes Dothrak',
    episode: 54,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'jorah-mormont',
    en: 'Knight sent by Daenerys to find a cure for his greyscale',
    it: 'Cavaliere mandato da Daenerys a cercare una cura per il morbo grigio',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'daario-naharis',
    en: 'Sellsword captain, back at Daenerys’s side',
    it: 'Capitano mercenario, di nuovo al fianco di Daenerys',
    episode: 54,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'daario-naharis',
    en: 'Captain of the Second Sons, left to keep the peace in Meereen',
    it: 'Capitano dei Secondi Figli, lasciato a mantenere la pace a Meereen',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  // The stop in Volantis; The Iron Suitor only orders it.
  {
    id: 'asha-greyjoy',
    en: 'Ironborn captain, bound for Meereen with the Iron Fleet',
    it: 'Capitana degli uomini di ferro, diretta a Meereen con la Flotta di Ferro',
    episode: 57,
    chapter: 328,
    source: 'episode',
  },
  {
    id: 'asha-greyjoy',
    en: 'Ironborn captain, allied with Daenerys Targaryen',
    it: 'Capitana degli uomini di ferro, alleata di Daenerys Targaryen',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'theon-greyjoy',
    en: 'At his sister’s side, bound for Meereen with the Iron Fleet',
    it: 'Al fianco della sorella, diretto a Meereen con la Flotta di Ferro',
    episode: 57,
    chapter: 328,
    source: 'episode',
  },
  {
    id: 'theon-greyjoy',
    en: 'At his sister’s side, allied with Daenerys Targaryen',
    it: 'Al fianco della sorella, alleato di Daenerys Targaryen',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  // The Windblown and Daenerys VII, the books' alone.
  {
    id: 'quentyn-martell',
    en: 'Enlisted in the Windblown under a false name to reach Daenerys',
    it: 'Arruolato sotto falso nome nella Compagnia del Vento per raggiungere Daenerys',
    episode: 54,
    chapter: 297,
    source: 'chapter',
  },
  {
    id: 'quentyn-martell',
    en: 'Son of the Prince of Dorne, turned down by Daenerys as a husband',
    it: 'Figlio del principe di Dorne, respinto da Daenerys come marito',
    episode: 56,
    chapter: 315,
    source: 'chapter',
  },
  // Daenerys VIII, the books' alone.
  {
    id: 'jhogo',
    en: 'Daenerys’s bloodrider, a hostage of the Yunkai’i',
    it: 'Cavaliere di sangue di Daenerys, ostaggio degli Yunkai’i',
    episode: 54,
    chapter: 322,
    source: 'chapter',
  },
  // The Queen's Hand, the books' alone.
  {
    id: 'barristan-selmy',
    en: 'Hand of the Queen, at the head of the council ruling Meereen',
    it: 'Primo Cavaliere della regina, a capo del consiglio che governa Meereen',
    episode: 58,
    chapter: 342,
    source: 'chapter',
  },
  {
    id: 'skahaz-mo-kandaq',
    en: 'Former commander of Meereen’s city watch, dismissed by Hizdahr',
    it: 'Ex comandante della guardia cittadina di Meereen, destituito da Hizdahr',
    episode: 58,
    chapter: 322,
    source: 'chapter',
  },
  {
    id: 'skahaz-mo-kandaq',
    en: 'Ser Barristan’s ally, holding Meereen until the queen returns',
    it: 'Alleato di ser Barristan, tiene Meereen fino al ritorno della regina',
    episode: 58,
    chapter: 342,
    source: 'chapter',
  },
]

/**
 * Every status step the group adds, with the value before it; `source` for
 * a step one medium alone tells.
 */
const STATUS_STEPS: {
  before: string
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: string
}[] = [
  {
    id: 'daenerys-targaryen',
    before: 'alive',
    value: 'captured',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'daenerys-targaryen',
    before: 'captured',
    value: 'alive',
    episode: 54,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'moro',
    before: 'alive',
    value: 'deceased',
    episode: 54,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'quentyn-martell',
    before: 'alive',
    value: 'deceased',
    episode: 58,
    chapter: 342,
    source: 'chapter',
  },
  {
    id: 'jhogo',
    before: 'alive',
    value: 'captured',
    episode: 54,
    chapter: 322,
    source: 'chapter',
  },
  {
    id: 'hizdahr-zo-loraq',
    before: 'alive',
    value: 'captured',
    episode: 58,
    chapter: 342,
    source: 'chapter',
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The sixth stage's last episode and chapter (#1937). */
const EDGE = { episode: 60, chapter: 344 }

/** The other medium. */
function other(source: Unit): Unit {
  return source === 'episode' ? 'chapter' : 'episode'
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

/** A row pinned in both units. */
interface Pinned {
  chapter: number
  episode: number
}

/** A row's count in its unit. */
function countOf(row: Pinned, unit: Unit): number {
  return unit === 'chapter' ? row.chapter : row.episode
}

/** Each record in each unit that tells it and each locale. */
const RECORD_ROWS = byUnit(RECORDS).flatMap((row) =>
  LOCALES.map((locale) => ({ ...row, locale })),
)

const byText = (a: string, b: string): number => a.localeCompare(b)

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** This record's whole page for this reader. */
function pageOf(id: string, view: Reader): string {
  return JSON.stringify(characterPage(id, view) ?? null)
}

/** Whether this record's page for this reader names this whole string. */
function shows(id: string, view: Reader, text: string): boolean {
  // A page names a role as a whole string of its own.
  return pageOf(id, view).includes(JSON.stringify(text))
}

describe('the sixth season’s Meereen and Dothraki cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season6.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

  // A book-only record's episode never opens it, so only this pins the
  // episode that orders it.
  it.each(RECORDS)(
    'files $id at episode $episode and chapter $chapter',
    ({ id, episode, chapter, source }) => {
      const entry = season6.entries.find((filed) => filed.id === id)

      expect({
        episode: entry?.revealedAtEpisode,
        chapter: entry?.revealedAtChapter,
        source: entry?.source,
      }).toStrictEqual({ episode, chapter, source })
    },
  )

  it.each(RECORD_ROWS)(
    'opens $id at its named scene by $unit in $locale',
    (record) => {
      const gate = countOf(record, record.unit)

      expect(
        slotOpen(record.id, reader(record.unit, gate, record.locale)),
      ).toBe(true)
    },
  )

  it.each(RECORD_ROWS)(
    'keeps $id closed one $unit before it in $locale',
    (record) => {
      const gate = countOf(record, record.unit)

      expect(
        slotOpen(record.id, reader(record.unit, gate - 1, record.locale)),
      ).toBe(false)
    },
  )

  it.each(RECORD_ROWS)(
    'draws $id at its gate by $unit in $locale, and not one before',
    ({ id, locale, unit, ...record }) => {
      const gate = countOf(record, unit)
      const strokes = JSON.stringify(
        drawingOf(character(id), reader(unit, gate, locale)).strokes,
      )

      expect(pageOf(id, reader(unit, gate - 1, locale))).not.toContain(strokes)
      expect(pageOf(id, reader(unit, gate, locale))).toContain(strokes)
    },
  )

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      const unit = other(source)

      expect(slotOpen(id, otherAtTheEnd(source))).toBe(false)
      expect(slotOpen(id, reader(unit, EDGE[unit]))).toBe(false)
    },
  )

  it.each(byUnit(RECORDS))(
    'opens $id by $unit at the stage’s edge',
    ({ id, unit }) => {
      expect(slotOpen(id, reader(unit, EDGE[unit]))).toBe(true)
    },
  )
})

describe('the new records at their gates', () => {
  it.each(RECORD_ROWS)(
    '$id opens with its role, affiliation and status by $unit in $locale',
    ({ id, role, affiliation, status, unit, locale, ...record }) => {
      const view = reader(unit, countOf(record, unit), locale)

      expect(shows(id, view, role[locale])).toBe(true)
      expect(
        archive.latestOf(view, character(id), 'affiliation'),
      ).toStrictEqual(affiliation)
      expect(archive.latestOf(view, character(id), 'status')).toBe(status)
    },
  )
})

describe.each(byUnit(STEPS))(
  '$id: “$en” by $unit',
  ({ id, en, it: italian, unit, ...step }) => {
    const pin = countOf(step, unit)

    it.each([
      { locale: 'en' as const, text: en },
      { locale: 'it' as const, text: italian },
    ])('at its pin, not one before, in $locale', ({ locale, text }) => {
      expect(shows(id, reader(unit, pin - 1, locale), text)).toBe(false)
      expect(shows(id, reader(unit, pin, locale), text)).toBe(true)
    })
  },
)

describe('the steps one medium alone tells', () => {
  // A step on a record both media hold never reaches the other medium's
  // reader: not at the number that only orders it, not at the stage's
  // edge, not at that medium's last count.
  // The one-medium records are the test's own pins (RECORDS), not the data.
  const ONE_MEDIUM_RECORDS = new Set(
    RECORDS.filter(({ source }) => source !== undefined).map(({ id }) => id),
  )
  const ONE_MEDIUM = STEPS.filter(
    ({ id, source }) => source !== undefined && !ONE_MEDIUM_RECORDS.has(id),
  ).flatMap((step) => LOCALES.map((locale) => ({ ...step, locale })))

  it.each(ONE_MEDIUM)(
    'never shows “$en” on $id to a reader of the other medium in $locale',
    ({ id, en, it: italian, source = 'episode', locale, ...step }) => {
      const text = locale === 'en' ? en : italian
      const unit = other(source)

      for (const view of [
        reader(unit, countOf(step, unit), locale),
        reader(unit, EDGE[unit], locale),
        otherAtTheEnd(source, locale),
      ]) {
        expect(shows(id, view, text)).toBe(false)
      }
    },
  )

  it('keeps Daenerys’s captivity from a reader of the books', () => {
    for (const chapter of [342, 343, EDGE.chapter]) {
      expect(
        archive.latestOf(
          reader('chapter', chapter),
          character('daenerys-targaryen'),
          'status',
        ),
      ).toBe('alive')
    }
  })

  it('keeps Jhogo, the books’ alone, and his captivity from a reader of the show', () => {
    for (const view of [
      reader('episode', EDGE.episode),
      otherAtTheEnd('chapter'),
    ]) {
      expect(slotOpen('jhogo', view)).toBe(false)
      expect(
        archive.latestOf(view, character('jhogo'), 'status'),
      ).toBeUndefined()
    }
  })

  it('keeps Hizdahr’s arrest from a reader of the show', () => {
    expect(
      archive.latestOf(
        otherAtTheEnd('chapter'),
        character('hizdahr-zo-loraq'),
        'status',
      ),
    ).toBe('deceased')
  })
})

describe.each(byUnit(STATUS_STEPS))(
  '$id: status “$value” by $unit',
  ({ id, before, value, unit, ...step }) => {
    const pin = countOf(step, unit)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const status = (count: number): unknown =>
        archive.latestOf(reader(unit, count, locale), character(id), 'status')

      expect(status(pin - 1)).toBe(before)
      expect(status(pin)).toBe(value)
    })
  },
)

describe('the cards at the stage’s edge', () => {
  it.each([
    ['daenerys-targaryen', 'Queen sailing for Westeros with her fleet'],
    ['tyrion-lannister', 'Hand of the Queen to Daenerys'],
    ['varys', 'Adviser to Daenerys, sailing west with her fleet'],
    ['grey-worm', 'Commander of Queen Daenerys’s Unsullied'],
    ['missandei', 'Daenerys’s interpreter and adviser'],
    [
      'jorah-mormont',
      'Knight sent by Daenerys to find a cure for his greyscale',
    ],
    [
      'daario-naharis',
      'Captain of the Second Sons, left to keep the peace in Meereen',
    ],
    ['asha-greyjoy', 'Ironborn captain, allied with Daenerys Targaryen'],
    ['theon-greyjoy', 'At his sister’s side, allied with Daenerys Targaryen'],
  ])('gives a show reader %s’s last role', (id, en) => {
    expect(
      archive.latestOf(reader('episode', EDGE.episode), character(id), 'role'),
    ).toMatchObject({ en })
  })

  it.each([
    [
      'barristan-selmy',
      'Hand of the Queen, at the head of the council ruling Meereen',
    ],
    [
      'skahaz-mo-kandaq',
      'Ser Barristan’s ally, holding Meereen until the queen returns',
    ],
    ['varys', 'Former master of whisperers, back in the Red Keep in secret'],
  ])('gives a book reader %s’s last role', (id, en) => {
    expect(
      archive.latestOf(reader('chapter', EDGE.chapter), character(id), 'role'),
    ).toMatchObject({ en })
  })

  it.each([
    { id: 'moro', unit: 'episode' },
    { id: 'quentyn-martell', unit: 'chapter' },
  ] as const)('leaves $id dead by $unit', ({ id, unit }) => {
    expect(
      archive.latestOf(reader(unit, EDGE[unit]), character(id), 'status'),
    ).toBe('deceased')
  })
})

describe('the season’s leads', () => {
  it('lists the Meereen leads in the season-6 row', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining([
        'daenerys-targaryen',
        'tyrion-lannister',
        'moro',
        'quentyn-martell',
      ]),
    )
  })
})

/** Whether the drawings are keyed by this record id. */
function isArtId(id: string): id is keyof typeof DRAWINGS {
  return Object.hasOwn(DRAWINGS, id)
}

/** A record id the drawings are keyed by, or the table is wrong. */
function artId(id: string): keyof typeof DRAWINGS {
  if (!isArtId(id)) {
    throw new Error(`${id} has no drawing`)
  }
  return id
}

/** The reader at the end of this medium, who has reached all of it. */
function atTheEnd(unit: Unit): Reader {
  return unit === 'chapter' ?
      reader('chapter', archive.series.chapterCeiling)
    : reader('episode', archive.series.episodeCeiling)
}

/**
 * Each look this test pins by hand (#1956), apart from the art module: its
 * stroke count and its accent's path. A drawing that loses its knife or its
 * sun, or moves its accent, fails here.
 */
const LOOKS = {
  'moro': { strokes: 10, accent: 'M104 150 Q130 120 114 84' },
  'quentyn-martell': { strokes: 8, accent: 'M65 82 a14 14 0 1 0 28 0' },
  'tattered-prince': { strokes: 9, accent: 'M34 112 L32 134' },
  'skahaz-mo-kandaq': { strokes: 9, accent: 'M86 52 Q100 34 128 24' },
} as const

/** A drawing's look as this test pins it. */
interface LookOfResult {
  accent: string
  strokes: number
}

/** A drawing's stroke count and the paths of its accents, joined. */
function lookOf(strokes: Stroke[] = []): LookOfResult {
  const accents = strokes.filter(({ role }) => role === 'accent')
  return {
    strokes: strokes.length,
    accent: accents.map(({ d }) => d).join('|'),
  }
}

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1956).
    const own = DRAWINGS[artId(id)]
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== id && strokes === own)
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  it.each(Object.entries(LOOKS))(
    'draws %s as this test pins it',
    (id, { strokes, accent }) => {
      const look = lookOf(DRAWINGS[artId(id)])

      expect(look.strokes).toBe(strokes)
      expect(look.accent.startsWith(accent)).toBe(true)
    },
  )

  // The Tattered Prince and Skahaz have no stage: their role steps leave
  // the cloak and the helm as they are (#1956).
  it.each(
    byUnit(
      RECORDS.filter(
        ({ id }) => id === 'tattered-prince' || id === 'skahaz-mo-kandaq',
      ),
    ),
  )(
    'keeps $id’s first drawing by $unit to the end of that medium',
    ({ id, unit }) => {
      expect(REDRAWINGS[id]).toBeUndefined()
      expect(drawingOf(character(id), atTheEnd(unit)).strokes).toStrictEqual(
        DRAWINGS[artId(id)],
      )
    },
  )
})

/**
 * Every stage the group's drawing child adds (#1956), pinned by hand, with
 * the medium the engine reads it in and its look. Moro burns in "Book of
 * the Stranger" (episode 54), the show's alone, ordered by the books' last
 * chapter (344): the knife lies fallen. Quentyn dies in The Queen's Hand
 * (chapter 342), the books' alone, ordered by "No One" (episode 58): the
 * shield lies flat. Each keeps its accent on the same mark.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  index: number
  source: Unit
  strokes: number
}[] = [
  {
    id: 'moro',
    episode: 54,
    chapter: 344,
    source: 'episode',
    index: 0,
    strokes: 10,
  },
  {
    id: 'quentyn-martell',
    episode: 58,
    chapter: 342,
    source: 'chapter',
    index: 0,
    strokes: 8,
  },
]

describe('the stages this test pins', () => {
  it.each(['moro', 'quentyn-martell'] as const)(
    'gives %s the one stage this test pins, and no other',
    (id) => {
      expect(REDRAWINGS[id]).toHaveLength(1)
    },
  )

  it.each(STAGES)('draws $id’s stage apart from its first drawing', (row) => {
    const value = REDRAWINGS[row.id]?.[row.index]?.value
    const look = lookOf(value)

    expect(value).not.toStrictEqual(DRAWINGS[row.id])
    expect(look.strokes).toBe(row.strokes)
    expect(look.accent).toBe(lookOf(DRAWINGS[row.id]).accent)
  })

  it('never shows Moro’s fallen knife to a reader of the books', () => {
    expect(slotOpen('moro', reader('chapter', EDGE.chapter))).toBe(false)
  })

  it('never shows Quentyn’s fallen shield to a reader of the show', () => {
    expect(slotOpen('quentyn-martell', reader('episode', EDGE.episode))).toBe(
      false,
    )
  })
})

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, index, before, reached }) => {
    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const owner = character(id)
      const stage = REDRAWINGS[id]?.[index]

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, before, locale)).strokes,
      ).toStrictEqual(DRAWINGS[id])
      expect(
        drawingOf(owner, readerFor(archive, reached, locale)).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)
