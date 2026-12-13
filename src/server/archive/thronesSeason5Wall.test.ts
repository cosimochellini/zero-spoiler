import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season5 } from '~/data/series/game-of-thrones/records/season-5'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { sidesOf } from '~/test/gates'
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

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each season-5 Wall record's gate in each medium, as filed (#1845), with
 * its opening role, affiliation and status; `source` for one medium, whose
 * other number only orders the record.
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
    id: 'olly',
    episode: 43,
    chapter: 279,
    source: 'episode',
    role: {
      en: 'Steward to Lord Commander Jon Snow',
      it: 'Attendente del Lord Comandante Jon Snow',
    },
    affiliation: { en: 'Night’s Watch', it: 'Guardiani della notte' },
    status: 'alive',
  },
  {
    id: 'denys-mallister',
    episode: 42,
    chapter: 222,
    source: 'episode',
    role: {
      en: 'Commander of the Shadow Tower',
      it: 'Comandante della Torre delle Ombre',
    },
    affiliation: { en: 'Night’s Watch', it: 'Guardiani della notte' },
    status: 'alive',
  },
  {
    id: 'xhondo',
    episode: 42,
    chapter: 252,
    source: 'chapter',
    role: {
      en: 'Mate on a ship from the Summer Isles',
      it: 'Secondo su una nave delle Isole dell’Estate',
    },
    affiliation: { en: 'No house', it: 'Nessuna casata' },
    status: 'alive',
  },
  {
    id: 'pate',
    episode: 41,
    chapter: 226,
    source: 'chapter',
    role: { en: 'Novice of the Citadel', it: 'Novizio della Cittadella' },
    affiliation: { en: 'The Citadel', it: 'Cittadella' },
    // The prologue ends with his fall in the alley.
    status: 'deceased',
  },
  {
    id: 'marwyn',
    episode: 50,
    chapter: 271,
    source: 'chapter',
    role: {
      en: 'Archmaester of the Citadel',
      it: 'Arcimaestro della Cittadella',
    },
    affiliation: { en: 'The Citadel', it: 'Cittadella' },
    status: 'alive',
  },
  {
    id: 'alleras',
    episode: 50,
    chapter: 271,
    source: 'chapter',
    role: { en: 'Acolyte of the Citadel', it: 'Accolito della Cittadella' },
    affiliation: { en: 'The Citadel', it: 'Cittadella' },
    status: 'alive',
  },
]

/**
 * Every role step the group adds after a record's gate, by its English and
 * Italian text; `source` for a step one medium alone tells.
 */
const STEPS: (Text & {
  chapter: number
  episode: number
  id: string
  source?: Unit
})[] = [
  {
    id: 'samwell-tarly',
    en: 'Brother of the Night’s Watch, bound for the Citadel to train as a maester',
    it: 'Confratello dei Guardiani della notte, diretto alla Cittadella per diventare maestro',
    episode: 50,
    chapter: 231,
  },
  {
    id: 'samwell-tarly',
    en: 'Brother of the Night’s Watch, at the Citadel to train as a maester',
    it: 'Confratello dei Guardiani della notte, alla Cittadella per diventare maestro',
    episode: 50,
    chapter: 271,
    source: 'chapter',
  },
  {
    id: 'gilly',
    en: 'Craster’s daughter, leaving the Wall with Samwell Tarly',
    it: 'Figlia di Craster, in partenza dalla Barriera con Samwell Tarly',
    episode: 50,
    chapter: 231,
  },
  {
    id: 'gilly',
    en: 'Craster’s daughter, come to Oldtown with Samwell Tarly',
    it: 'Figlia di Craster, giunta a Vecchia Città con Samwell Tarly',
    episode: 50,
    chapter: 271,
    source: 'chapter',
  },
  {
    id: 'aemon',
    en: 'Maester of the Night’s Watch, sent to Oldtown by sea',
    it: 'Maestro dei Guardiani della notte, mandato per mare a Vecchia Città',
    episode: 42,
    chapter: 231,
    source: 'chapter',
  },
  {
    id: 'dareon',
    en: 'Sworn brother of the Night’s Watch, at sea with Samwell Tarly',
    it: 'Confratello giurato dei Guardiani della notte, in viaggio per mare con Samwell Tarly',
    episode: 43,
    chapter: 241,
    source: 'chapter',
  },
  {
    id: 'dareon',
    en: 'Deserter from the Night’s Watch, in Braavos',
    it: 'Disertore dei Guardiani della notte, a Braavos',
    episode: 42,
    chapter: 252,
    source: 'chapter',
  },
  {
    id: 'alliser-thorne',
    en: 'Brother of the Night’s Watch',
    it: 'Confratello dei Guardiani della notte',
    episode: 42,
    chapter: 223,
    source: 'episode',
  },
  {
    id: 'alliser-thorne',
    en: 'First Ranger of the Night’s Watch',
    it: 'Primo Ranger dei Guardiani della notte',
    episode: 43,
    chapter: 279,
    source: 'episode',
  },
  {
    id: 'alliser-thorne',
    en: 'Leader of the mutiny against Lord Commander Jon Snow',
    it: 'Capo dell’ammutinamento contro il Lord Comandante Jon Snow',
    episode: 50,
    chapter: 341,
    source: 'episode',
  },
  {
    id: 'tormund',
    en: 'Wildling chief, prisoner at Castle Black',
    it: 'Capo dei bruti, prigioniero a Castello Nero',
    episode: 41,
    chapter: 282,
    source: 'episode',
  },
  {
    id: 'tormund',
    en: 'Wildling chief, freed by Jon Snow to bring the free folk south',
    it: 'Capo dei bruti, liberato da Jon Snow per portare i bruti a sud',
    episode: 45,
    chapter: 325,
    source: 'episode',
  },
  {
    id: 'olly',
    en: 'Steward among the mutineers against Jon Snow',
    it: 'Attendente tra gli ammutinati contro Jon Snow',
    episode: 50,
    chapter: 341,
    source: 'episode',
  },
]

/**
 * Every status step the group adds to an earlier record, with the value
 * before it; `source` for a step one medium alone tells.
 */
const STATUS_STEPS: {
  before: string
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: string
}[] = [
  // Jon frees him in "Kill the Boy"; the books never held him.
  {
    id: 'tormund',
    before: 'captured',
    value: 'alive',
    episode: 45,
    chapter: 325,
    source: 'episode',
  },
]

/** Every affiliation step the group adds to an earlier record. */
const AFFILIATION_STEPS: {
  before: Text
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: Text
}[] = [
  // He forsakes the black in Braavos (Samwell III).
  {
    id: 'dareon',
    before: { en: 'Night’s Watch', it: 'Guardiani della notte' },
    value: { en: 'No allegiance', it: 'Nessuna fedeltà' },
    episode: 42,
    chapter: 252,
    source: 'chapter',
  },
]

const UNITS: Unit[] = ['episode', 'chapter']

/** The fifth stage's last episode and chapter (#1834). */
const EDGE = { episode: 50, chapter: 271 }

/** The first episode and chapter of the next stage. */
const NEXT = { episode: 51, chapter: 272 }

function at(unit: Unit, count: number): Bookmark {
  return unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

/** A reader at this count of this unit, in this locale. */
function reader(unit: Unit, count: number, locale: Locale = 'en'): Reader {
  return readerFor(archive, at(unit, count), locale)
}

/** The other medium. */
function other(source: Unit): Unit {
  return source === 'episode' ? 'chapter' : 'episode'
}

/** The reader of the other medium at its last count. */
function otherAtTheEnd(source: Unit, locale: Locale = 'en'): Reader {
  return source === 'episode' ?
      reader('chapter', archive.series.chapterCeiling, locale)
    : reader('episode', archive.series.episodeCeiling, locale)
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

/** This record's whole page for this reader. */
function pageOf(id: string, view: Reader): string {
  return JSON.stringify(characterPage(id, view) ?? null)
}

/** Whether this record's page for this reader names this whole string. */
function shows(id: string, view: Reader, text: string): boolean {
  // A page names a role as a whole string of its own.
  return pageOf(id, view).includes(JSON.stringify(text))
}

describe('the fifth season’s Wall cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season5.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

  it.each(RECORD_ROWS)(
    'opens $id at its named scene by $unit in $locale',
    (record) => {
      const gate = countOf(record, record.unit)

      expect(opened(record.id, reader(record.unit, gate, record.locale))).toBe(
        true,
      )
    },
  )

  it.each(RECORD_ROWS)(
    'keeps $id closed one $unit before it in $locale',
    (record) => {
      const gate = countOf(record, record.unit)

      expect(
        opened(record.id, reader(record.unit, gate - 1, record.locale)),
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

      expect(opened(id, otherAtTheEnd(source))).toBe(false)
      expect(opened(id, reader(unit, EDGE[unit]))).toBe(false)
    },
  )

  it.each(byUnit(RECORDS))(
    'opens $id by $unit at the stage’s edge and the next stage’s start',
    ({ id, unit }) => {
      expect(opened(id, reader(unit, EDGE[unit]))).toBe(true)
      expect(opened(id, reader(unit, NEXT[unit]))).toBe(true)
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

  it.each(STATUS_STEPS.filter(({ source }) => source !== undefined))(
    'never gives $id the status before “$value” to a reader of the other medium',
    ({ id, before, source = 'episode', ...step }) => {
      // The step ends a state that medium alone tells, so the other reader
      // never sees the state it ends.
      const unit = other(source)

      const own = reader(unit, countOf(step, unit))

      expect(archive.latestOf(own, character(id), 'status')).not.toBe(before)
      expect(
        archive.latestOf(otherAtTheEnd(source), character(id), 'status'),
      ).not.toBe(before)
    },
  )

  it.each(
    AFFILIATION_STEPS.filter(({ source }) => source !== undefined).flatMap(
      (step) => LOCALES.map((locale) => ({ ...step, locale })),
    ),
  )(
    'never gives $id its new affiliation to a reader of the other medium in $locale',
    ({ id, value, source = 'episode', locale }) => {
      expect(
        archive.latestOf(
          otherAtTheEnd(source, locale),
          character(id),
          'affiliation',
        ),
      ).not.toStrictEqual(value)
    },
  )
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

describe.each(byUnit(AFFILIATION_STEPS))(
  '$id: affiliation “$value.en” by $unit',
  ({ id, before, value, unit, ...step }) => {
    const pin = countOf(step, unit)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const affiliation = (count: number): unknown =>
        archive.latestOf(
          reader(unit, count, locale),
          character(id),
          'affiliation',
        )

      expect(affiliation(pin - 1)).toStrictEqual(before)
      expect(affiliation(pin)).toStrictEqual(value)
    })
  },
)

describe('the stage’s edge', () => {
  it('keeps Aemon dead for a book reader at the stage’s last chapter', () => {
    // His death on the ship (Samwell IV, 261) was filed before; the step
    // before it stays the books' alone.
    expect(
      archive.latestOf(
        reader('chapter', EDGE.chapter),
        character('aemon'),
        'status',
      ),
    ).toBe('deceased')
  })

  it.each([
    {
      unit: 'episode',
      text: 'Brother of the Night’s Watch, bound for the Citadel to train as a maester',
    },
    {
      unit: 'chapter',
      text: 'Brother of the Night’s Watch, at the Citadel to train as a maester',
    },
  ] as const)(
    'holds Sam’s last $unit role at the stage’s edge and after it',
    ({ unit, text }) => {
      expect(shows('samwell-tarly', reader(unit, EDGE[unit]), text)).toBe(true)
      expect(shows('samwell-tarly', reader(unit, NEXT[unit]), text)).toBe(true)
    },
  )
})

describe('the season’s leads', () => {
  it('lists the Wall’s leads in the season-5 row', () => {
    expect(archive.leads['season-5']).toStrictEqual(
      expect.arrayContaining(['jon-snow', 'samwell-tarly', 'olly']),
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
 * The new records with a stage, by the stages this test pins (`STAGES`
 * below): Olly's dagger at the mutiny and Xhondo's ruined cloak.
 */
const STAGED = new Set<string>(['olly', 'xhondo'])

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1853).
    const own = DRAWINGS[artId(id)]
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== id && strokes === own)
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  // No other step of the group changes how any of them looks within the
  // stage: roles leave the drawing as it is, and Pate opens dead, drawn as
  // what he left (#1853).
  it.each(byUnit(RECORDS.filter(({ id }) => !STAGED.has(id))))(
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
 * Every stage the group's drawing child adds (#1853), pinned by hand, with
 * the medium the engine reads it in and its index among the record's
 * stages. Olly's and Alliser's are the mutiny in "Mother's Mercy"
 * (episode 50), the show's alone, ordered by Jon XIII of A Dance with
 * Dragons (chapter 341): Olly's record is the show's, and the books'
 * Alliser is not among the men who stab Jon.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  index: number
  source: Unit
}[] = [
  { id: 'olly', episode: 50, chapter: 341, source: 'episode', index: 0 },
  // Samwell IV tells the feather cloak ruined in the canal; the record is
  // the books', and episode 47, which adapts the chapter for Aemon's
  // death, orders the stage.
  { id: 'xhondo', episode: 47, chapter: 261, source: 'chapter', index: 0 },
  {
    id: 'alliser-thorne',
    episode: 50,
    chapter: 341,
    source: 'episode',
    index: 0,
  },
]

describe('the stages this test pins', () => {
  it('gives Olly the one stage this test pins, and no other', () => {
    expect(REDRAWINGS['olly']).toHaveLength(1)
  })

  it('gives Xhondo the one stage this test pins, and no other', () => {
    expect(REDRAWINGS['xhondo']).toHaveLength(1)
  })

  it('keeps Alliser’s hanging after the mutiny', () => {
    // His hanging in "Oathbreaker" (53) is the earlier stages' (#1295),
    // pinned in the season-1 test.
    expect(
      REDRAWINGS['alliser-thorne']?.map(({ episode }) => episode),
    ).toStrictEqual([50, 53])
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

describe('Alliser’s dagger in each medium', () => {
  it('never reaches a reader of the books, at the stage’s edge or the end', () => {
    const alliser = character('alliser-thorne')

    for (const view of [
      reader('chapter', 341),
      reader('chapter', EDGE.chapter),
      atTheEnd('chapter'),
    ]) {
      expect(drawingOf(alliser, view).strokes).toStrictEqual(
        DRAWINGS['alliser-thorne'],
      )
    }
  })
})
