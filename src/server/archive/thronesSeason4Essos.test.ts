import { describe, expect, it } from 'vitest'

import {
  type ArtId,
  DRAWINGS,
  REDRAWINGS,
} from '~/data/series/game-of-thrones/art'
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

/**
 * Each season-4 Essos and Meereen record's gate in each medium, as filed
 * (#1754), with the status it opens with; `source` for one medium, whose
 * other number only orders the record.
 */
const RECORDS: {
  chapter: number
  episode: number
  id: string
  opensAs: CharacterStatus
  source?: 'chapter' | 'episode'
}[] = [
  {
    id: 'oznak-zo-pahl',
    episode: 33,
    chapter: 201,
    source: 'chapter',
    opensAs: 'deceased',
  },
]

/**
 * Every role or affiliation step the fourth stage's Essos and Meereen group
 * adds to a character an earlier stage filed, by its English text; `source`
 * for a step one medium alone tells.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  {
    id: 'daenerys-targaryen',
    en: 'Queen ruling Meereen',
    episode: 35,
    chapter: 215,
  },
  {
    id: 'jorah-mormont',
    en: 'Knight banished by Daenerys',
    episode: 38,
    chapter: 215,
  },
  {
    id: 'arstan-whitebeard',
    en: 'Ser Barristan Selmy, who came to Daenerys under a false name',
    episode: 21,
    chapter: 201,
    source: 'chapter',
  },
]

/**
 * Barristan's books-only role and affiliation at Daenerys VI. The show's
 * same texts open at episode 23, so only a book reader sees them change here.
 */
const BOOK_SERVICE = {
  id: 'barristan-selmy',
  chapter: 215,
  role: 'Knight in Daenerys’s service',
  affiliation: 'Daenerys Targaryen’s service',
} as const

type Unit = 'chapter' | 'episode'
const UNITS: Unit[] = ['episode', 'chapter']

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

/** Each record in each locale and in each unit that tells it, at its gate. */
const GATES = RECORDS.flatMap((record) =>
  LOCALES.flatMap((locale) =>
    UNITS.filter((unit) => (record.source ?? unit) === unit).map((unit) => ({
      id: record.id,
      gate: unit === 'chapter' ? record.chapter : record.episode,
      locale,
      unit,
    })),
  ),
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

/** Whether this character's page, for this reader, prints this exact text. */
function prints(id: string, view: Reader, text: string): boolean {
  // A page names a role or an affiliation as a whole string of its own.
  return JSON.stringify(characterPage(id, view) ?? null).includes(
    JSON.stringify(text),
  )
}

describe('the fourth season’s Essos and Meereen cast', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season4.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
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

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(opened(id, otherAtTheEnd(source))).toBe(false)
    },
  )
})

describe('the new records’ status', () => {
  it.each(
    RECORDS.flatMap((record) =>
      UNITS.filter((unit) => (record.source ?? unit) === unit).map((unit) => ({
        ...record,
        unit,
      })),
    ),
  )(
    '$id is $opensAs at its $unit gate',
    ({ id, episode, chapter, opensAs, unit }) => {
      const gate = unit === 'chapter' ? chapter : episode

      expect(
        archive.latestOf(reader(unit, gate), character(id), 'status'),
      ).toBe(opensAs)
    },
  )
})

describe.each(
  STEPS.flatMap((step) =>
    UNITS.filter((unit) => (step.source ?? unit) === unit).map((unit) => ({
      ...step,
      unit,
    })),
  ),
)('$id: “$en” by $unit', ({ id, en, episode, chapter, unit }) => {
  it('at its pin, not one before', () => {
    const pin = unit === 'chapter' ? chapter : episode

    expect(prints(id, reader(unit, pin - 1), en)).toBe(false)
    expect(prints(id, reader(unit, pin), en)).toBe(true)
  })
})

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” to a reader of the other medium',
    ({ id, en, source = 'episode' }) => {
      expect(prints(id, otherAtTheEnd(source), en)).toBe(false)
    },
  )

  it('keeps Arstan Whitebeard’s squire role up to the chapter before', () => {
    const before = reader('chapter', 200)

    expect(prints('arstan-whitebeard', before, 'Strong Belwas’s squire')).toBe(
      true,
    )
    expect(prints('arstan-whitebeard', before, 'Ser Barristan Selmy')).toBe(
      false,
    )
  })
})

describe('Barristan Selmy’s service in the books', () => {
  const { id, chapter, role, affiliation } = BOOK_SERVICE

  it.each([role, affiliation])(
    'prints “%s” at chapter 215, not one before',
    (text) => {
      expect(prints(id, reader('chapter', chapter - 1), text)).toBe(false)
      expect(prints(id, reader('chapter', chapter), text)).toBe(true)
    },
  )

  it('keeps the show’s earlier steps where they were', () => {
    expect(prints(id, reader('episode', 23), role)).toBe(true)
  })
})

describe('the season’s leads', () => {
  it('lists the Essos and Meereen leads', () => {
    expect(archive.leads['season-4']).toStrictEqual(
      expect.arrayContaining(['daenerys-targaryen', 'jorah-mormont']),
    )
  })
})

/**
 * The drawing each new record opens with, read at its gate in the one unit
 * that tells it (#1762): Oznak zo Pahl opens dead, on what he left, so his
 * first drawing is his last.
 */
const OWN_DRAWINGS: { gate: number; id: ArtId; unit: Unit }[] = [
  { id: 'oznak-zo-pahl', unit: 'chapter', gate: 201 },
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

  it('keeps Oznak zo Pahl’s drawing as it is to the end of the books', () => {
    expect(REDRAWINGS['oznak-zo-pahl']).toBeUndefined()
  })
})

/**
 * Every stage of the drawings this group redraws, pinned in both media
 * (#1762): Arstan Whitebeard's identity (#1619), the books' alone as his
 * record is, and Barristan Selmy's five, the books' disguise and his sword
 * back on its rack the two this stage reaches. `source` is the medium the
 * engine reads for the stage; `stage` counts a record's stages from 0.
 */
const STAGES: {
  chapter: number
  episode: number
  id: ArtId
  source?: Unit
  stage?: number
}[] = [
  { id: 'arstan-whitebeard', episode: 21, chapter: 201, source: 'chapter' },
  { id: 'barristan-selmy', episode: 8, chapter: 58 },
  {
    id: 'barristan-selmy',
    episode: 21,
    chapter: 201,
    source: 'chapter',
    stage: 1,
  },
  {
    id: 'barristan-selmy',
    episode: 23,
    chapter: 201,
    source: 'episode',
    stage: 2,
  },
  {
    id: 'barristan-selmy',
    episode: 38,
    chapter: 215,
    source: 'chapter',
    stage: 3,
  },
  {
    id: 'barristan-selmy',
    episode: 44,
    chapter: 344,
    source: 'episode',
    stage: 4,
  },
]

const ART = { drawings: DRAWINGS, redrawings: REDRAWINGS }

describe('the table of stages', () => {
  it('lists every stage of each record it redraws', () => {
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

describe('Barristan Selmy’s books-only stages', () => {
  it('never reach a show reader at the last episode', () => {
    // The show's last stage is his broken sword (episode 44).
    expect(
      drawingOf(
        recordIn(archive, 'barristan-selmy'),
        reader('episode', archive.series.episodeCeiling),
      ).strokes,
    ).toStrictEqual(REDRAWINGS['barristan-selmy']?.[4]?.value)
  })

  it('give a book reader his first drawing back from chapter 215', () => {
    expect(REDRAWINGS['barristan-selmy']?.[3]?.value).toBe(
      DRAWINGS['barristan-selmy'],
    )
  })
})

/** The fourth stage's episodes and site chapters (#1739). */
const FIRST_EPISODE = 31
const LAST_EPISODE = 40
const FIRST_CHAPTER = 197
const LAST_CHAPTER = 225

/**
 * Every drawing stage of the group's records that the fourth stage
 * reaches, in the medium the engine reads it (#1762). Arstan's identity
 * (21/201) and Barristan's sword back on its rack (38/215) are walked
 * above; Barristan's disguise (21/201) and Mero's books-only death
 * (28/201) were filed with their seasons. Daenerys's rule over Meereen
 * and Jorah's banishment are roles; Rhaegal and Viserion chained under
 * the pyramid in "The Children" (episode 40) are a state; the champion
 * the show's Daario kills with a thrown dagger is one fight. None changes
 * a drawn object, so they add no stage. A stage-4 stage added to one of
 * these records fails here until it is listed.
 */
const STAGE_FOUR = {
  'oznak-zo-pahl': [],
  'daenerys-targaryen': [],
  'jorah-mormont': [],
  'arstan-whitebeard': [{ episode: 21, chapter: 201 }],
  'barristan-selmy': [
    { episode: 21, chapter: 201 },
    { episode: 38, chapter: 215 },
  ],
  'missandei': [],
  'grey-worm': [],
  'daario-naharis': [],
  'strong-belwas': [],
  'mero': [{ episode: 28, chapter: 201 }],
  'drogon': [],
  'rhaegal': [],
  'viserion': [],
  'irri': [],
  'jhiqui': [],
  'aggo': [],
  'jhogo': [],
  'rakharo': [],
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
