import { describe, expect, it } from 'vitest'

import {
  type ArtId,
  DRAWINGS,
  REDRAWINGS,
} from '~/data/series/game-of-thrones/art'
import { season3 } from '~/data/series/game-of-thrones/records/season-3'
import { season4 } from '~/data/series/game-of-thrones/records/season-4'
import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { drawnIn, recordIn, sidesOf, unlisted } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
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
  // Ghost, caged at Craster's Keep (#1776).
  {
    id: 'ghost-direwolf',
    episode: 34,
    chapter: 223,
    source: 'episode',
    value: 'captured',
  },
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
  { id: 'ghost-direwolf', episode: 35, chapter: 223, source: 'episode' },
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

/**
 * The drawing each new record opens with, read at its gate in each unit
 * that opens it on its first drawing (#1760). Mag the Mighty's is read in
 * the books alone, which open him alive: the show opens him dead, at the
 * stage below.
 */
const OWN_DRAWINGS: { gate: number; id: ArtId; unit: Unit }[] = [
  { id: 'karl-tanner', unit: 'episode', gate: 34 },
  { id: 'coldhands', unit: 'chapter', gate: 200 },
  { id: 'cotter-pyke', unit: 'chapter', gate: 222 },
  { id: 'three-eyed-crow', unit: 'episode', gate: 40 },
  { id: 'three-eyed-crow', unit: 'chapter', gate: 306 },
  { id: 'mag-the-mighty', unit: 'chapter', gate: 159 },
]

describe('the new records’ drawings', () => {
  it.each(OWN_DRAWINGS)(
    'draws $id with its own drawing at its $unit gate',
    ({ id, unit, gate }) => {
      // A drawing no other record shares: not the placeholder bust (#1744).
      const sharers = Object.entries(DRAWINGS)
        .filter(([other, strokes]) => other !== id && strokes === DRAWINGS[id])
        .map(([other]) => other)

      expect(sharers).toStrictEqual([])
      expect(
        drawingOf(recordIn(archive, id), reader(unit, gate)).strokes,
      ).toStrictEqual(DRAWINGS[id])
    },
  )

  it.each(['coldhands', 'cotter-pyke', 'three-eyed-crow'] as const)(
    'keeps %s’s drawing as it is to the end of both media',
    (id) => {
      expect(REDRAWINGS[id]).toBeUndefined()
    },
  )
})

/**
 * Every stage the group's new drawings take after their first, pinned in
 * both media (#1760): Karl Tanner's death, the show's alone as his record
 * is, and Mag the Mighty's, one stage in each medium: the show's shut
 * gate at his gate, where it already tells what the books tell at chapter
 * 208 (#1683), and the books' wrenched gate (#1779). `source` is the
 * medium the engine reads for the stage; `stage` counts a record's stages
 * from 0.
 */
const STAGES: {
  chapter: number
  episode: number
  id: ArtId
  source?: Unit
  stage?: number
}[] = [
  { id: 'karl-tanner', episode: 35, chapter: 276, source: 'episode' },
  { id: 'mag-the-mighty', episode: 40, chapter: 208, source: 'episode' },
  {
    id: 'mag-the-mighty',
    episode: 40,
    chapter: 208,
    source: 'chapter',
    stage: 1,
  },
]

const ART = { drawings: DRAWINGS, redrawings: REDRAWINGS }

describe('the new records’ stages', () => {
  it('lists every stage of the records it names', () => {
    expect(unlisted(STAGES, REDRAWINGS)).toStrictEqual([])
  })
})

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, unit, stage: index = 0, ...side }) => {
    const stage = REDRAWINGS[id]?.[index]
    // The drawing just before is the last earlier stage this unit reads, by
    // the table: a stage the other medium alone tells is never shown here.
    const previous = drawnIn(STAGES, ART, { id, unit, below: index })

    it('at its pin, not one before', () => {
      const owner = recordIn(archive, id)

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, side.before, 'en')).strokes,
      ).toStrictEqual(previous)
      expect(
        drawingOf(owner, readerFor(archive, side.reached, 'en')).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)

describe('Mag the Mighty’s drawing in each medium', () => {
  it.each([
    { unit: 'episode', stage: 0 },
    { unit: 'chapter', stage: 1 },
  ] as const)('is the $unit’s own stage at its end', ({ unit, stage }) => {
    const end =
      unit === 'episode' ?
        archive.series.episodeCeiling
      : archive.series.chapterCeiling
    const drawn = drawingOf(
      recordIn(archive, 'mag-the-mighty'),
      reader(unit, end),
    ).strokes

    expect(drawn).toStrictEqual(REDRAWINGS['mag-the-mighty']?.at(stage)?.value)
  })

  it('stays the first drawing for a book reader before chapter 208', () => {
    const drawn = drawingOf(
      recordIn(archive, 'mag-the-mighty'),
      reader('chapter', 207),
    ).strokes

    expect(drawn).toStrictEqual(DRAWINGS['mag-the-mighty'])
  })
})

/** The fourth stage's episodes and site chapters (#1739). */
const FIRST_EPISODE = 31
const LAST_EPISODE = 40
const FIRST_CHAPTER = 197
const LAST_CHAPTER = 225

/**
 * Every drawing stage of the group's records that the fourth stage
 * reaches, in the medium the engine reads it (#1760). The new records'
 * are walked above: Karl Tanner's death (35/276) and Mag the Mighty's
 * (40/208, one stage in each medium). The returning records' stages were
 * filed with their seasons, each with its gate rows in that season's
 * test: Janos Slynt's Night's Watch cloak (31/213), Jojen's show-only
 * death (40/344), the deaths at the Wall (Ygritte, Grenn, Pyp, Styr and
 * Donal Noye at 39, Rast at 35, Dalla at 40) and Orell's books-only empty
 * branch (40/217). The captures (Mance, Tormund, Val, the Lord of Bones,
 * Bran's party at Craster's Keep), Jon's cell and release and the roles
 * (Alliser's and Jon's commands, Janos's, Gilly's, the cave) change no
 * drawn object, so they add no stage. A stage-4 stage added to one of
 * these records fails here until it is listed.
 */
const STAGE_FOUR = {
  'karl-tanner': [{ episode: 35, chapter: 276 }],
  'mag-the-mighty': [
    { episode: 40, chapter: 208 },
    { episode: 40, chapter: 208 },
  ],
  'coldhands': [],
  'cotter-pyke': [],
  'three-eyed-crow': [],
  'mance-rayder': [],
  'tormund': [],
  'val': [],
  'lord-of-bones': [],
  'jon-snow': [],
  'alliser-thorne': [],
  'janos-slynt': [{ episode: 31, chapter: 213 }],
  'gilly': [],
  'samwell-tarly': [],
  'eddison-tollett': [],
  'bran-stark': [],
  'hodor': [],
  'meera-reed': [],
  'jojen-reed': [{ episode: 40, chapter: 344 }],
  'ygritte': [{ episode: 39, chapter: 199 }],
  'grenn': [{ episode: 39, chapter: 199 }],
  'pypar': [{ episode: 39, chapter: 199 }],
  'rast': [{ episode: 35, chapter: 199 }],
  'styr': [{ episode: 39, chapter: 199 }],
  'donal-noye': [{ episode: 39, chapter: 208 }],
  'dalla': [{ episode: 40, chapter: 219 }],
  'orell': [{ episode: 40, chapter: 217 }],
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
