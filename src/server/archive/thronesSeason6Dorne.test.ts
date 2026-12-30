import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season2 } from '~/data/series/game-of-thrones/records/season-2'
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
 * The sixth stage's Dorne and Reach record (#1961) at its gate in each
 * medium, with its opening role, affiliation and status. Randyll Tarly is
 * filed in season 2, where his book gate falls.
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
    id: 'randyll-tarly',
    episode: 56,
    chapter: 96,
    role: { en: 'Lord of Horn Hill', it: 'Lord di Collina del Corno' },
    affiliation: { en: 'House Tarly', it: 'Casa Tarly' },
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
  // "The Red Woman", "Oathbreaker" and "The Winds of Winter".
  {
    id: 'ellaria-sand',
    en: 'Oberyn Martell’s paramour, who killed Prince Doran',
    it: 'Amante di Oberyn Martell, ha ucciso il principe Doran',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'ellaria-sand',
    en: 'In control of Dorne with the Sand Snakes',
    it: 'Al potere a Dorne con le Serpi delle Sabbie',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'ellaria-sand',
    en: 'In control of Dorne, allied with House Tyrell and Daenerys Targaryen',
    it: 'Al potere a Dorne, alleata di Casa Tyrell e di Daenerys Targaryen',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'obara-sand',
    en: 'Oberyn Martell’s eldest bastard daughter, who killed Prince Trystane',
    it: 'Figlia bastarda maggiore di Oberyn Martell, ha ucciso il principe Trystane',
    episode: 51,
    chapter: 310,
    source: 'episode',
  },
  {
    id: 'obara-sand',
    en: 'Sand Snake, in control of Dorne with Ellaria Sand',
    it: 'Serpe delle Sabbie, al potere a Dorne con Ellaria Sand',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'obara-sand',
    en: 'Sand Snake, allied with House Tyrell and Daenerys Targaryen',
    it: 'Serpe delle Sabbie, alleata di Casa Tyrell e di Daenerys Targaryen',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'trystane-martell',
    en: 'Prince Doran’s son, killed aboard his ship at King’s Landing',
    it: 'Figlio del principe Doran, ucciso sulla sua nave ad Approdo del Re',
    episode: 51,
    chapter: 310,
    source: 'episode',
  },
  // "The Broken Man" and "The Winds of Winter".
  {
    id: 'olenna-tyrell',
    en: 'Margaery Tyrell’s grandmother, leaving King’s Landing for Highgarden',
    it: 'Nonna di Margaery Tyrell, in partenza da Approdo del Re per Alto Giardino',
    episode: 57,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'olenna-tyrell',
    en: 'Lady of House Tyrell, allied with Dorne and Daenerys Targaryen',
    it: 'Lady di Casa Tyrell, alleata di Dorne e di Daenerys Targaryen',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  // "Oathbreaker", "Blood of My Blood" and "The Winds of Winter".
  {
    id: 'samwell-tarly',
    en: 'Brother of the Night’s Watch, bound for the Citadel with his father’s sword',
    it: 'Confratello dei Guardiani della notte, diretto alla Cittadella con la spada del padre',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'samwell-tarly',
    en: 'Brother of the Night’s Watch, admitted to the Citadel’s library',
    it: 'Confratello dei Guardiani della notte, ammesso alla biblioteca della Cittadella',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'gilly',
    en: 'Craster’s daughter, bound for Horn Hill with Samwell Tarly',
    it: 'Figlia di Craster, in viaggio verso Collina del Corno con Samwell Tarly',
    episode: 53,
    chapter: 271,
    source: 'episode',
  },
  {
    id: 'gilly',
    en: 'Craster’s daughter, gone from Horn Hill with Samwell Tarly',
    it: 'Figlia di Craster, ripartita da Collina del Corno con Samwell Tarly',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'gilly',
    en: 'Craster’s daughter, in Oldtown with Samwell Tarly',
    it: 'Figlia di Craster, a Vecchia Città con Samwell Tarly',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  // The Watcher and the epilogue, the books' alone.
  {
    id: 'obara-sand',
    en: 'Daughter of Oberyn Martell, charged with leading Ser Balon Swann to High Hermitage',
    it: 'Figlia di Oberyn Martell, incaricata di guidare ser Balon Swann ad Alto Eremo',
    episode: 51,
    chapter: 310,
    source: 'chapter',
  },
  {
    id: 'nymeria-sand',
    en: 'Daughter of Oberyn Martell, chosen for Dorne’s seat on the small council',
    it: 'Figlia di Oberyn Martell, scelta per il seggio di Dorne nel concilio ristretto',
    episode: 51,
    chapter: 310,
    source: 'chapter',
  },
  {
    id: 'tyene-sand',
    en: 'Daughter of Oberyn Martell, charged with getting close to the High Septon',
    it: 'Figlia di Oberyn Martell, incaricata di avvicinarsi all’Alto Septon',
    episode: 51,
    chapter: 310,
    source: 'chapter',
  },
  {
    id: 'balon-swann',
    en: 'Knight of the Kingsguard, Prince Doran’s guest at Sunspear',
    it: 'Cavaliere della Guardia reale, ospite del principe Doran a Lancia del Sole',
    episode: 51,
    chapter: 310,
    source: 'chapter',
  },
  {
    id: 'balon-swann',
    en: 'Knight of the Kingsguard, hunting Gerold Dayne in Dorne',
    it: 'Cavaliere della Guardia reale, a caccia di Gerold Dayne a Dorne',
    episode: 60,
    chapter: 344,
    source: 'chapter',
  },
  {
    id: 'gerold-dayne',
    en: 'Knight of High Hermitage, called Darkstar, hunted by Ser Balon Swann',
    it: 'Cavaliere di Alto Eremo, detto Stella Nera, braccato da ser Balon Swann',
    episode: 60,
    chapter: 344,
    source: 'chapter',
  },
  // Brienne III, Cersei X and Cersei I of Dance, the books' alone.
  {
    id: 'randyll-tarly',
    en: 'Lord of Horn Hill, in command at Maidenpool',
    it: 'Lord di Collina del Corno, al comando a Maidenpool',
    episode: 56,
    chapter: 240,
    source: 'chapter',
  },
  {
    id: 'randyll-tarly',
    en: 'Lord of Horn Hill, marching on King’s Landing',
    it: 'Lord di Collina del Corno, in marcia su Approdo del Re',
    episode: 56,
    chapter: 269,
    source: 'chapter',
  },
  {
    id: 'randyll-tarly',
    en: 'Lord of Horn Hill and master of laws',
    it: 'Lord di Collina del Corno e maestro delle leggi',
    episode: 56,
    chapter: 326,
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
    id: 'doran-martell',
    before: 'alive',
    value: 'deceased',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'areo-hotah',
    before: 'alive',
    value: 'deceased',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'trystane-martell',
    before: 'alive',
    value: 'deceased',
    episode: 51,
    chapter: 310,
    source: 'episode',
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

describe('the sixth season’s Dorne and Reach cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season2.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

  it.each(RECORDS)(
    'files $id at episode $episode and chapter $chapter',
    ({ id, episode, chapter, source }) => {
      const entry = season2.entries.find((filed) => filed.id === id)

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
  const ONE_MEDIUM = STEPS.flatMap(({ source, ...step }) =>
    source === undefined ?
      []
    : LOCALES.map((locale) => ({ ...step, locale, source })),
  )

  it.each(ONE_MEDIUM)(
    'never shows “$en” on $id to a reader of the other medium in $locale',
    ({ id, en, it: italian, source, locale, ...step }) => {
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

  it.each(['doran-martell', 'areo-hotah'])(
    'leaves %s alive for a reader of the books',
    (id) => {
      for (const chapter of [309, 310, 343, EDGE.chapter]) {
        expect(
          archive.latestOf(reader('chapter', chapter), character(id), 'status'),
        ).toBe('alive')
      }
    },
  )

  it('never opens Trystane to a reader of the books', () => {
    expect(slotOpen('trystane-martell', reader('chapter', EDGE.chapter))).toBe(
      false,
    )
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

describe('the affiliation of the women who take Dorne', () => {
  // Obara's text names the Sand Snakes beside the house (#2030), and keeps
  // them at 53 (#2031).
  it.each([
    {
      id: 'ellaria-sand',
      martell: { en: 'House Martell', it: 'Casa Martell' },
      dorne: { en: 'Dorne', it: 'Dorne' },
    },
    {
      id: 'obara-sand',
      martell: {
        en: 'Sand Snakes, House Martell',
        it: 'Serpi delle Sabbie, Casa Martell',
      },
      dorne: { en: 'Sand Snakes, Dorne', it: 'Serpi delle Sabbie, Dorne' },
    },
  ])(
    'leaves House Martell for $id in the show at 53, never in the books',
    ({ id, martell, dorne }) => {
      const affiliation = (unit: Unit, count: number): unknown =>
        archive.latestOf(reader(unit, count), character(id), 'affiliation')

      expect(affiliation('episode', 52)).toStrictEqual(martell)
      expect(affiliation('episode', 53)).toStrictEqual(dorne)
      expect(affiliation('episode', EDGE.episode)).toStrictEqual(dorne)
      expect(affiliation('chapter', EDGE.chapter)).toStrictEqual(martell)
    },
  )
})

describe('the cards at the stage’s edge', () => {
  it.each([
    [
      'trystane-martell',
      'Prince Doran’s son, killed aboard his ship at King’s Landing',
    ],
    [
      'ellaria-sand',
      'In control of Dorne, allied with House Tyrell and Daenerys Targaryen',
    ],
    [
      'obara-sand',
      'Sand Snake, allied with House Tyrell and Daenerys Targaryen',
    ],
    [
      'olenna-tyrell',
      'Lady of House Tyrell, allied with Dorne and Daenerys Targaryen',
    ],
    [
      'samwell-tarly',
      'Brother of the Night’s Watch, admitted to the Citadel’s library',
    ],
    ['gilly', 'Craster’s daughter, in Oldtown with Samwell Tarly'],
    ['randyll-tarly', 'Lord of Horn Hill'],
  ])('gives a show reader %s’s last role', (id, en) => {
    expect(
      archive.latestOf(reader('episode', EDGE.episode), character(id), 'role'),
    ).toMatchObject({ en })
  })

  it.each([
    ['ellaria-sand', 'Oberyn Martell’s paramour'],
    [
      'obara-sand',
      'Daughter of Oberyn Martell, charged with leading Ser Balon Swann to High Hermitage',
    ],
    ['olenna-tyrell', 'Margaery Tyrell’s grandmother'],
    [
      'samwell-tarly',
      'Brother of the Night’s Watch, at the Citadel to train as a maester',
    ],
    ['gilly', 'Craster’s daughter, come to Oldtown with Samwell Tarly'],
    ['balon-swann', 'Knight of the Kingsguard, hunting Gerold Dayne in Dorne'],
    ['randyll-tarly', 'Lord of Horn Hill and master of laws'],
  ])('gives a book reader %s’s last role', (id, en) => {
    expect(
      archive.latestOf(reader('chapter', EDGE.chapter), character(id), 'role'),
    ).toMatchObject({ en })
  })
})

describe('the season’s leads', () => {
  it('lists the Dorne and Reach leads in the season-6 row', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining([
        'ellaria-sand',
        'doran-martell',
        'samwell-tarly',
        'olenna-tyrell',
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

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1962).
    const own = DRAWINGS[artId(id)]
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== id && strokes === own)
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  // Randyll's roles leave Heartsbane as it is, and Samwell takes it in the
  // episode that opens him (#1962). His one stage is his death in
  // "Eastwatch" (65), the seventh stage's, which `thronesSeason7Pins.test.ts`
  // pins (#2550).
  it.each(byUnit(RECORDS.filter(({ id }) => id !== 'randyll-tarly')))(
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
 * Every stage the group's drawing child adds (#1962), pinned by hand, with
 * the medium the engine reads it in, its index among the record's stages
 * and the drawing a reader one before it sees. All three are the deaths of
 * "The Red Woman" (episode 51), the show's alone: Doran's and Areo's
 * ordered by the books' last chapter (344), as their status steps are, and
 * Trystane's, a show-only record, by The Watcher (310). Doran's pact
 * (49 / 266, the books') comes before his.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  index: number
  source: Unit
}[] = [
  {
    id: 'doran-martell',
    episode: 51,
    chapter: 344,
    source: 'episode',
    index: 1,
  },
  { id: 'areo-hotah', episode: 51, chapter: 344, source: 'episode', index: 0 },
  {
    id: 'trystane-martell',
    episode: 51,
    chapter: 310,
    source: 'episode',
    index: 0,
  },
]

/** The drawing a reader of this medium sees just before a stage. */
function drawingBefore(
  id: keyof typeof DRAWINGS,
  index: number,
  unit: Unit,
): unknown {
  const owner = character(id)
  const earlier = (REDRAWINGS[id] ?? [])
    .slice(0, index)
    .filter((stage) => (owner.source ?? stage.source ?? unit) === unit)

  return earlier.at(-1)?.value ?? DRAWINGS[id]
}

describe('the stages this test pins', () => {
  it('keeps Doran’s pact before his death', () => {
    expect(
      REDRAWINGS['doran-martell']?.map(({ episode, chapter }) => [
        episode,
        chapter,
      ]),
    ).toStrictEqual([
      [49, 266],
      [51, 344],
    ])
  })

  it.each(['areo-hotah', 'trystane-martell'])(
    'gives %s the one stage this test pins, and no other',
    (id) => {
      expect(REDRAWINGS[id]).toHaveLength(1)
    },
  )
})

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, index, unit, before, reached }) => {
    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const owner = character(id)
      const stage = REDRAWINGS[id]?.[index]

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, before, locale)).strokes,
      ).toStrictEqual(drawingBefore(id, index, unit))
      expect(
        drawingOf(owner, readerFor(archive, reached, locale)).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)

describe('the deaths in the books', () => {
  // The books leave all three alive: a book reader at the end still sees
  // the chair with the cyvasse dragon and the standing axe, and has no page
  // for the show's Trystane.
  it('keeps Doran in his chair with the pact', () => {
    expect(
      drawingOf(character('doran-martell'), otherAtTheEnd('episode')).strokes,
    ).toStrictEqual(REDRAWINGS['doran-martell']?.[0]?.value)
  })

  it('keeps Areo’s axe standing', () => {
    expect(
      drawingOf(character('areo-hotah'), otherAtTheEnd('episode')).strokes,
    ).toStrictEqual(DRAWINGS['areo-hotah'])
  })

  it('gives a book reader no page for Trystane', () => {
    expect(
      characterPage('trystane-martell', otherAtTheEnd('episode')),
    ).toBeUndefined()
  })
})
