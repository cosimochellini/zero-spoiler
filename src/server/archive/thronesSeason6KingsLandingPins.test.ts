import { describe, expect, it } from 'vitest'

import type { Entity, LocalizedText } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The earlier King's Landing records' waiting pins written in the sixth
 * stage (#1983, the inventory's section 1): each step at the episode and
 * chapter that tell it, by hand from the wikis, never read from the archive;
 * `source` for one medium alone. `sharedText` marks a one-medium step whose
 * words the other medium already reached by an earlier step of its own.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  field: 'affiliation' | 'role'
  id: string
  it: string
  sharedText?: true
  source?: Unit
}[] = [
  // Cersei I of A Dance with Dragons: back at court as Lord Regent.
  {
    id: 'kevan-lannister',
    field: 'role',
    en: 'Lord Regent for King Tommen',
    it: 'Lord reggente per re Tommen',
    episode: 48,
    chapter: 326,
    source: 'chapter',
  },
  // The epilogue: out of hiding in the Red Keep, for a Targaryen.
  {
    id: 'varys',
    field: 'role',
    en: 'Former master of whisperers, back in the Red Keep in secret',
    it: 'Ex maestro dei sussurri, tornato in segreto nella Fortezza Rossa',
    episode: 60,
    chapter: 344,
    source: 'chapter',
  },
  {
    id: 'varys',
    field: 'affiliation',
    en: 'Supporter of House Targaryen',
    it: 'Sostenitore di Casa Targaryen',
    episode: 60,
    chapter: 344,
    source: 'chapter',
    sharedText: true,
  },
  // "Oathbreaker": back from Braavos on Ser Kevan's council.
  {
    id: 'mace-tyrell',
    field: 'role',
    en: 'Master of coin, back in King’s Landing',
    it: 'Maestro del conio, tornato ad Approdo del Re',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  // "Blood of My Blood": out of the Kingsguard.
  {
    id: 'jaime-lannister',
    field: 'role',
    en: 'Dismissed from the Kingsguard, sent to retake Riverrun',
    it: 'Rimosso dalla Guardia reale, mandato a riprendere Delta delle Acque',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'jaime-lannister',
    field: 'affiliation',
    en: 'House Lannister',
    it: 'Casa Lannister',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
]

/** Status steps: Pycelle dies in both media, at the epilogue's pair. */
const STATUS_STEPS: {
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: CharacterStatus
}[] = [{ id: 'pycelle', episode: 60, chapter: 344, value: 'deceased' }]

/** Drawing stages that change at their pin in each medium that tells them. */
const STAGES: {
  chapter: number
  episode: number
  id: string
  source?: Unit
}[] = [
  { id: 'pycelle', episode: 60, chapter: 344 },
  { id: 'varys', episode: 60, chapter: 344, source: 'chapter' },
]

/** Visits to the Great Sept: Cersei's walk, then its fall in the show. */
const VISITS: {
  chapter: number
  episode: number
  id: string
  source?: Unit
}[] = [
  { id: 'great-sept-of-baelor', episode: 50, chapter: 337 },
  { id: 'great-sept-of-baelor', episode: 60, chapter: 344, source: 'episode' },
]

/** The other medium's last count, past every number that orders a row. */
function otherCeiling(source: Unit): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: archive.series.chapterCeiling }
    : { mode: 'episode', episode: archive.series.episodeCeiling }
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** The value of a field a reader at this bookmark sees on this record. */
function latest(
  id: string,
  field: 'affiliation' | 'role',
  bookmark: Bookmark,
): LocalizedText | undefined {
  const value = archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    field,
  )
  return typeof value === 'object' ? value : undefined
}

/** The status a reader at this bookmark sees on this record. */
function statusAt(id: string, bookmark: Bookmark): unknown {
  return archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    'status',
  )
}

/** The pairs of the visits a place's page sends to this reader. */
function visitsAt(id: string, bookmark: Bookmark): string[] {
  const page = placePage(id, readerFor(archive, bookmark, 'en'))
  if (page === undefined || !('detail' in page)) {
    return []
  }

  return page.detail.visits.map(
    (visit) =>
      `${String(visit.revealedAtEpisode)}/${String(visit.revealedAtChapter)}`,
  )
}

describe.each(
  STEPS.flatMap((step) =>
    sidesOf(step, archive.series).map((side) => ({ ...step, ...side })),
  ),
)(
  '$id: $field “$en” by $unit',
  ({ before, en, field, id, it: italian, reached }) => {
    it('at its pin, not one before', () => {
      expect(latest(id, field, before)?.en).not.toBe(en)
      expect(latest(id, field, reached)).toStrictEqual({ en, it: italian })
    })
  },
)

describe('the steps one medium alone tells', () => {
  it.each(
    STEPS.filter(
      ({ sharedText, source }) => source !== undefined && sharedText !== true,
    ),
  )(
    'never gives $id “$en” in the other medium',
    ({ en, field, id, source = 'episode' }) => {
      expect(latest(id, field, otherCeiling(source))?.en).not.toBe(en)
    },
  )
})

describe.each(
  STATUS_STEPS.flatMap((step) =>
    sidesOf(step, archive.series).map((side) => ({ ...step, ...side })),
  ),
)('$id: $value by $unit', ({ before, id, reached, value }) => {
  it('at its pin, not one before', () => {
    expect(statusAt(id, before)).not.toBe(value)
    expect(statusAt(id, reached)).toBe(value)
  })
})

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)('the drawing of $id by $unit', ({ before, id, reached }) => {
  it('changes at its pin, not one before', () => {
    const strokes = (bookmark: Bookmark): string =>
      JSON.stringify(
        drawingOf(character(id), readerFor(archive, bookmark, 'en')).strokes,
      )
    const previous: Bookmark =
      'chapter' in reached ?
        { mode: 'chapter', chapter: reached.chapter - 2 }
      : {
          mode: 'episode',
          episode: 'episode' in reached ? reached.episode - 2 : 0,
        }

    expect(strokes(before)).toBe(strokes(previous))
    expect(strokes(reached)).not.toBe(strokes(before))
  })
})

describe.each(
  VISITS.flatMap((visit) =>
    sidesOf(visit, archive.series).map((side) => ({ ...visit, ...side })),
  ),
)(
  'the visit to $id at $episode/$chapter by $unit',
  ({ before, chapter, episode, id, reached }) => {
    it('shows at its pin, not one before', () => {
      const pair = `${String(episode)}/${String(chapter)}`

      expect(visitsAt(id, before)).not.toContain(pair)
      expect(visitsAt(id, reached)).toContain(pair)
    })
  },
)

describe('the visits one medium alone tells', () => {
  it.each(VISITS.filter(({ source }) => source !== undefined))(
    'never shows the visit to $id at $episode/$chapter in the other medium',
    ({ chapter, episode, id, source = 'episode' }) => {
      expect(visitsAt(id, otherCeiling(source))).not.toContain(
        `${String(episode)}/${String(chapter)}`,
      )
    },
  )
})

describe('the regency in the books', () => {
  it('ends Harys Swyft’s governing once Ser Kevan is regent', () => {
    const at326 = { mode: 'chapter', chapter: 326 } as const

    expect(latest('harys-swyft', 'role', at326)?.en).toBe('Master of coin')
    expect(latest('kevan-lannister', 'role', at326)?.en).toBe(
      'Lord Regent for King Tommen',
    )
  })

  it('keeps Ser Kevan the show’s Hand', () => {
    expect(
      latest('kevan-lannister', 'role', { mode: 'episode', episode: 59 })?.en,
    ).toBe('Hand of the King')
  })
})
