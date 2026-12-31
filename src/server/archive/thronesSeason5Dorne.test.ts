import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season5 } from '~/data/series/game-of-thrones/records/season-5'
import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import type { CharacterStatus } from '~/lib/view/records'
import { sidesOf, slotOpen, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { otherAtTheEnd, reader } from '~/test/thrones'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 5 tests require Game of Thrones')
}
const { archive } = series

/**
 * Each season-5 Dorne record's gate in each medium, as filed (#1843);
 * `source` for one medium, whose other number only orders the record;
 * `opens` for a status other than alive at the gate, `opensInBooks` for one
 * the books' gate chapter alone ends on.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  opens?: CharacterStatus
  opensInBooks?: CharacterStatus
  source?: Unit
}[] = [
  { id: 'doran-martell', episode: 44, chapter: 228 },
  { id: 'areo-hotah', episode: 46, chapter: 228 },
  { id: 'trystane-martell', episode: 46, chapter: 247, source: 'episode' },
  // The Captain of Guards ends with the Sand Snakes in the Spear Tower.
  { id: 'obara-sand', episode: 44, chapter: 228, opensInBooks: 'captured' },
  {
    id: 'nymeria-sand',
    episode: 42,
    chapter: 228,
    source: 'chapter',
    opens: 'captured',
  },
  // Her book side, this stage's: the show's opens at 63 (#2599).
  {
    id: 'tyene-sand',
    episode: 42,
    chapter: 228,
    source: 'chapter',
    opens: 'captured',
  },
  { id: 'arianne-martell', episode: 42, chapter: 228, source: 'chapter' },
  { id: 'gerold-dayne', episode: 46, chapter: 247, source: 'chapter' },
]

/**
 * Every role or affiliation step the group adds after a record's gate, new
 * records' and earlier stages' alike, by its English text; `source` for a
 * step one medium alone tells.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  source?: Unit
}[] = [
  {
    id: 'trystane-martell',
    en: 'Bound for King’s Landing and a seat on the small council',
    episode: 49,
    chapter: 310,
    source: 'episode',
  },
  {
    id: 'arianne-martell',
    en: 'Prince Doran’s heir',
    episode: 49,
    chapter: 266,
    source: 'chapter',
  },
  // The pact Doran reveals to Arianne in The Princess in the Tower (#1874).
  {
    id: 'doran-martell',
    // Reworded to keep his birth house (#2030).
    en: 'House Martell, supporter of House Targaryen',
    episode: 49,
    chapter: 266,
    source: 'chapter',
  },
  {
    id: 'myrcella-baratheon',
    en: 'Princess wounded in a plot to crown her',
    episode: 46,
    chapter: 247,
    source: 'chapter',
  },
  {
    id: 'myrcella-baratheon',
    en: 'Princess scarred in a plot to crown her',
    episode: 49,
    chapter: 266,
    source: 'chapter',
  },
  {
    id: 'myrcella-baratheon',
    en: 'Princess called home to King’s Landing',
    episode: 49,
    chapter: 310,
  },
  {
    id: 'arys-oakheart',
    en: 'Princess Myrcella’s sworn shield in Dorne',
    episode: 42,
    chapter: 239,
    source: 'chapter',
  },
  {
    id: 'balon-swann',
    en: 'Knight of the Kingsguard sent to Dorne',
    episode: 42,
    chapter: 243,
    source: 'chapter',
  },
  {
    id: 'bronn',
    en: 'Knight on Jaime’s mission to Dorne',
    episode: 42,
    chapter: 242,
    source: 'episode',
  },
  {
    id: 'bronn',
    en: 'Knight wed to Lollys Stokeworth',
    episode: 42,
    chapter: 242,
    source: 'chapter',
  },
  {
    id: 'bronn',
    en: 'Lord of Stokeworth',
    episode: 44,
    chapter: 262,
    source: 'chapter',
  },
  {
    id: 'lollys-stokeworth',
    en: 'Ser Bronn’s wife',
    episode: 42,
    chapter: 242,
    source: 'chapter',
  },
  {
    id: 'lollys-stokeworth',
    en: 'Lady of Stokeworth',
    episode: 44,
    chapter: 262,
    source: 'chapter',
  },
  {
    id: 'ellaria-sand',
    en: 'Oberyn Martell’s paramour, bent on avenging him',
    episode: 42,
    chapter: 228,
    source: 'episode',
  },
]

/** Every status step the group adds after a record's gate. */
const STATUS_STEPS: {
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: CharacterStatus
}[] = [
  { id: 'obara-sand', episode: 46, chapter: 228, value: 'captured' },
  // The show's release in Doran's courtyard, with Ellaria; the books' keeps
  // its later threshold in A Dance with Dragons (#852).
  { id: 'obara-sand', episode: 49, chapter: 310, value: 'alive' },
  {
    id: 'arianne-martell',
    episode: 46,
    chapter: 247,
    source: 'chapter',
    value: 'captured',
  },
  // Released with the Sand Snakes in A Dance with Dragons (#852).
  {
    id: 'arianne-martell',
    episode: 49,
    chapter: 310,
    source: 'chapter',
    value: 'alive',
  },
  ...['bronn', 'jaime-lannister', 'ellaria-sand'].flatMap((id) => [
    {
      id,
      episode: 46,
      chapter: 247,
      source: 'episode' as const,
      value: 'captured' as const,
    },
    {
      id,
      episode: 49,
      chapter: 310,
      source: 'episode' as const,
      value: 'alive' as const,
    },
  ]),
]

const UNITS: Unit[] = ['episode', 'chapter']

/**
 * The records with a stage: Doran's pact (`STAGES` below), the show's
 * three deaths in "The Red Woman" (51), the sixth stage's, which
 * `thronesSeason6Dorne.test.ts` pins (#1962), Obara's in "Stormborn"
 * (62), the seventh stage's, which `thronesSeason7Pins.test.ts` pins
 * (#2550), and Tyene's show drawing at "The Queen's Justice" (63), which
 * `thronesTyeneShow.test.ts` pins (#2599).
 */
const STAGED = new Set<string>([
  'doran-martell',
  'areo-hotah',
  'trystane-martell',
  'obara-sand',
  'tyene-sand',
])

/** The fifth stage's last episode and chapter (#1834). */
const EDGE = { episode: 50, chapter: 271 }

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

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

describe('the fifth season’s Dorne cast', () => {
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
      expect(slotOpen(id, reader(unit, gate, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one $unit before it in $locale',
    ({ id, gate, locale, unit }) => {
      expect(slotOpen(id, reader(unit, gate - 1, locale))).toBe(false)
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

  // Tyene's show side opens past the stage, at "The Queen's Justice" (63,
  // #2599): `thronesTyeneShow.test.ts` pins it.
  it.each(
    RECORDS.filter(
      ({ id, source }) => source !== undefined && id !== 'tyene-sand',
    ),
  )(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(slotOpen(id, otherAtTheEnd(source))).toBe(false)
    },
  )

  it.each(byUnit(RECORDS))(
    'opens $id by $unit by the stage’s edge',
    ({ id, unit }) => {
      expect(slotOpen(id, reader(unit, EDGE[unit]))).toBe(true)
    },
  )
})

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1851).
    const sharers = Object.entries(DRAWINGS)
      .filter(([other, strokes]) => other !== id && strokes === DRAWINGS[id])
      .map(([other]) => other)

    expect(sharers).toStrictEqual([])
  })

  // No other step of the group changes how any of them looks: the
  // captivities of Obara, Nym, Tyene and Arianne are states of the body,
  // and every role step leaves the drawing as it is (#1851). Areo's axe is
  // the show's in both media, with no stage (#1874). Doran's one stage is
  // his pact, in `STAGES` below.
  it.each(byUnit(RECORDS.filter(({ id }) => !STAGED.has(id))))(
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
 * Every stage the group's drawings add, with the medium the engine reads
 * it in, pinned by hand: Doran's cyvasse dragon, the pact he reveals in The
 * Princess in the Tower (chapter 266), the books' alone; episode 49 only
 * orders it (#1874).
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: Unit
}[] = [{ id: 'doran-martell', episode: 49, chapter: 266, source: 'chapter' }]

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, before, reached }) => {
    it('at its pin, not one before', () => {
      const owner = character(id)
      const stage = REDRAWINGS[id]?.[0]

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, before, 'en')).strokes,
      ).toStrictEqual(DRAWINGS[id])
      expect(
        drawingOf(owner, readerFor(archive, reached, 'en')).strokes,
      ).toStrictEqual(stage?.value)
    })

    it('never reaches a reader of the other medium', () => {
      const other = source === 'episode' ? 'chapter' : 'episode'
      const end =
        other === 'chapter' ?
          archive.series.chapterCeiling
        : archive.series.episodeCeiling

      // That reader may meet a later stage of that medium's own (Doran's
      // death in the show), but never this one.
      expect(
        drawingOf(character(id), reader(other, end)).strokes,
      ).not.toStrictEqual(REDRAWINGS[id]?.[0]?.value)
      expect(
        drawingOf(character(id), reader(other, EDGE[other])).strokes,
      ).toStrictEqual(DRAWINGS[id])
    })
  },
)

describe('the new records’ status', () => {
  it.each(byUnit(RECORDS))(
    '$id has its opening status at its $unit gate',
    ({ id, episode, chapter, unit, opens = 'alive', opensInBooks = opens }) => {
      const gate = unit === 'chapter' ? chapter : episode

      expect(
        archive.latestOf(reader(unit, gate), character(id), 'status'),
      ).toBe(unit === 'chapter' ? opensInBooks : opens)
    },
  )
})

describe.each(byUnit(STEPS))(
  '$id: “$en” by $unit',
  ({ id, en, episode, chapter, unit }) => {
    // A page names a role as a whole string of its own.
    const shown = (count: number): boolean =>
      JSON.stringify(characterPage(id, reader(unit, count)) ?? null).includes(
        JSON.stringify(en),
      )

    it('at its pin, not one before', () => {
      const pin = unit === 'chapter' ? chapter : episode

      expect(shown(pin - 1)).toBe(false)
      expect(shown(pin)).toBe(true)
    })
  },
)

describe('Doran’s pact', () => {
  it('orders the books’ step by the episode Arianne’s heir step uses', () => {
    // The show never tells it, so its episode only orders it; this pins
    // that point, which no reader's page can show (#1874).
    const pact = season5.dossiers['doran-martell']?.affiliation.find(
      ({ value }) => value.en === 'House Martell, supporter of House Targaryen',
    )

    expect(pact).toStrictEqual(
      expect.objectContaining({ episode: 49, chapter: 266, source: 'chapter' }),
    )
  })
})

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

describe('the status steps one medium alone tells', () => {
  // A release to `alive` matches the status a record opens with, so only the
  // steps away from it can be told apart.
  it.each(
    STATUS_STEPS.filter(
      ({ source, value }) => source !== undefined && value !== 'alive',
    ),
  )(
    'never gives $id $value to a reader of the other medium',
    ({ id, value, episode, chapter, source = 'episode' }) => {
      const other: Unit = source === 'episode' ? 'chapter' : 'episode'
      const count = other === 'chapter' ? chapter : episode

      expect(
        archive.latestOf(reader(other, count), character(id), 'status'),
      ).not.toBe(value)
      expect(
        archive.latestOf(otherAtTheEnd(source), character(id), 'status'),
      ).not.toBe(value)
    },
  )
})

describe.each(byUnit(STATUS_STEPS))(
  '$id: $value by $unit',
  ({ id, value, episode, chapter, unit }) => {
    it('at its pin, not one before', () => {
      const pin = unit === 'chapter' ? chapter : episode
      const status = (count: number): unknown =>
        archive.latestOf(reader(unit, count), character(id), 'status')

      expect(status(pin - 1)).not.toBe(value)
      expect(status(pin)).toBe(value)
    })
  },
)

describe('the stage’s edge', () => {
  it('keeps Obara in the Spear Tower for a reader of the books at 271', () => {
    // Her release is A Dance with Dragons' (310), past the stage.
    expect(
      archive.latestOf(
        reader('chapter', EDGE.chapter),
        character('obara-sand'),
        'status',
      ),
    ).toBe('captured')
  })

  it('keeps Arianne in the Spear Tower for a reader of the books at 271', () => {
    // Her release is A Dance with Dragons' (310), past the stage.
    expect(
      archive.latestOf(
        reader('chapter', EDGE.chapter),
        character('arianne-martell'),
        'status',
      ),
    ).toBe('captured')
  })

  it('keeps Princess Myrcella in Dorne for a reader of the books at 271', () => {
    const page = JSON.stringify(
      characterPage('myrcella-baratheon', reader('chapter', EDGE.chapter))
        ?? null,
    )

    expect(page).toContain(
      JSON.stringify('Princess scarred in a plot to crown her'),
    )
    expect(page).not.toContain(
      JSON.stringify('Princess called home to King’s Landing'),
    )
  })
})

describe('the season’s leads', () => {
  it('lists the Dorne leads', () => {
    expect(archive.leads['season-5']).toStrictEqual(
      expect.arrayContaining([
        'doran-martell',
        'arianne-martell',
        'ellaria-sand',
      ]),
    )
  })
})
