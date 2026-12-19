import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import type { Entity, Relationship } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { Stroke } from '~/lib/view/records'
import { sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { chronicleOf, chronicleRestOf } from './chronicle.server'
import { relationshipsPage } from './pages.server'
import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The earlier Braavos records' waiting pins, checked against the sixth stage
 * (#1987, the inventory's section 5), by hand from the wikis, never read from
 * the archive. Every row keeps its numbers: a show-only pin is ordered by the
 * A Dance with Dragons chapter its episode adapts, or by 344 where no
 * chapter tells it, and a book-only pin by the season-6 episode that lists
 * its chapter. `source` is the one medium that tells it.
 */
const STORIES: {
  chapter: number
  episode: number
  id: string
  source: Unit
  title: string
}[] = [
  // "The Dance of Dragons" (49) lists The Ugly Little Girl (336).
  {
    id: 'arya-stark',
    title: 'A name on the list',
    episode: 49,
    chapter: 336,
    source: 'episode',
  },
  {
    id: 'brusco',
    title: 'At the brothel door',
    episode: 49,
    chapter: 336,
    source: 'episode',
  },
  {
    id: 'jaqen-hghar',
    title: 'No oysters today',
    episode: 49,
    chapter: 336,
    source: 'episode',
  },
  // No Dance chapter sends Meryn to Braavos: the books keep him at court.
  {
    id: 'meryn-trant',
    title: 'Bound for Braavos',
    episode: 44,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'meryn-trant',
    title: 'Mace’s escort',
    episode: 49,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'meryn-trant',
    title: 'Three young girls',
    episode: 50,
    chapter: 344,
    source: 'episode',
  },
]

/**
 * Relationship snapshots, each by its number of cards and one card's English
 * summary that no earlier snapshot of the owner's has: the snapshot is the
 * first, in the file's order, to hold it.
 */
const CARDS: {
  cards: number
  chapter: number
  episode: number
  id: string
  source: Unit
  summary: string
}[] = [
  {
    id: 'arya-stark',
    episode: 49,
    chapter: 336,
    source: 'episode',
    cards: 5,
    summary:
      'Jaqen sent her to kill a man who insures ships. She lets that man be to follow Meryn, and lies to Jaqen that the man did not want her oysters.',
  },
  {
    id: 'brusco',
    episode: 49,
    chapter: 336,
    source: 'episode',
    cards: 1,
    summary:
      'A girl selling oysters at the brothel’s door. Brusco would send the girl away, until one of the women tells Brusco to let the girl in.',
  },
  {
    id: 'jaqen-hghar',
    episode: 49,
    chapter: 336,
    source: 'episode',
    cards: 3,
    summary:
      'She comes back without killing the man who insures ships, and says that man did not want her oysters. She promises to do it the next day.',
  },
  // Brienne VII and VIII; "No One" (58) lists Brienne VIII.
  {
    id: 'jaqen-hghar',
    episode: 58,
    chapter: 263,
    source: 'chapter',
    cards: 4,
    summary:
      'The noseless man who carried a kettle of soup and unlocked the cell door.',
  },
  {
    id: 'jaqen-hghar',
    episode: 58,
    chapter: 268,
    source: 'chapter',
    cards: 4,
    summary: 'The mute man who carried two kettles of soup at once.',
  },
  {
    id: 'meryn-trant',
    episode: 44,
    chapter: 344,
    source: 'episode',
    cards: 5,
    summary:
      'The master of coin. Cersei sends Meryn with Mace to Braavos, to guard Mace on the way to the Iron Bank.',
  },
  {
    id: 'meryn-trant',
    episode: 50,
    chapter: 344,
    source: 'episode',
    cards: 5,
    summary:
      'Eddard Stark’s younger daughter. In a Braavos brothel, wearing another girl’s face, Arya stabs Meryn, names Syrio and cuts Meryn’s throat.',
  },
]

/**
 * Drawing stages, each with the stage a reader sees just before it
 * (`previous`) and the one a reader of the other medium keeps at its last
 * count (`kept`, when it differs): each indexes the record's stages,
 * `undefined` its first drawing.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  kept?: number
  previous: number | undefined
  source: Unit
  stage: number
}[] = [
  // Needle taken back in "Blood of My Blood"; still hidden in the books,
  // where her last stage is the acolyte's robe at 336 (#1981).
  {
    id: 'arya-stark',
    episode: 56,
    chapter: 344,
    source: 'episode',
    stage: 8,
    previous: 6,
    kept: 7,
  },
  {
    id: 'meryn-trant',
    episode: 50,
    chapter: 344,
    source: 'episode',
    stage: 0,
    previous: undefined,
  },
]

/** The other medium's last count. */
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

/** Every story title a reader at this bookmark has, the rest included. */
function titlesAt(id: string, bookmark: Bookmark): string[] {
  const reader = readerFor(archive, bookmark, 'en')
  return [
    ...chronicleOf(character(id), reader).entries,
    ...chronicleRestOf(id, reader),
  ].map((entry) => entry.title)
}

/** The relationship cards a reader at this bookmark receives, as JSON. */
function cardsAt(id: string, bookmark: Bookmark): string {
  return JSON.stringify(
    relationshipsPage(id, readerFor(archive, bookmark, 'en')),
  )
}

/** The strokes a reader at this bookmark sees on this record. */
function strokesAt(id: string, bookmark: Bookmark): unknown {
  return drawingOf(character(id), readerFor(archive, bookmark, 'en')).strokes
}

describe('the Braavos stories as filed (#1987)', () => {
  it.each(STORIES)(
    '$id: “$title” at $episode/$chapter, $source only',
    ({ id, title, episode, chapter, source }) => {
      const filed = archive
        .datedOf(character(id), 'chronicle')
        .filter(({ value }) => value.title.en === title)
        .map((story) => [story.episode, story.chapter, story.source])

      expect(filed).toStrictEqual([[episode, chapter, source]])
    },
  )
})

describe.each(
  STORIES.flatMap((story) =>
    sidesOf(story, archive.series).map((side) => ({ ...story, ...side })),
  ),
)('$id: “$title” by $unit', ({ before, id, reached, source, title }) => {
  it('opens at its pin, not one before', () => {
    expect(titlesAt(id, before)).not.toContain(title)
    expect(titlesAt(id, reached)).toContain(title)
  })

  it('never reaches a reader of the other medium', () => {
    expect(titlesAt(id, otherCeiling(source))).not.toContain(title)
  })
})

/** Whether a snapshot holds a card with this English summary. */
function holds(cards: Relationship[], summary: string): boolean {
  return cards.some((card) => card.summary.en === summary)
}

describe('the Braavos cards as filed (#1987)', () => {
  it.each(CARDS)(
    '$id: $cards cards at $episode/$chapter, $source only',
    ({ id, episode, chapter, source, cards, summary }) => {
      const filed = archive
        .datedOf(character(id), 'relationships')
        .filter(({ value }) => holds(value, summary))
        .map((snapshot) => [
          snapshot.episode,
          snapshot.chapter,
          snapshot.source,
          snapshot.value.length,
        ])

      // The first snapshot to hold the card; a later one may keep it.
      expect(filed[0]).toStrictEqual([episode, chapter, source, cards])
    },
  )
})

describe.each(
  CARDS.flatMap((row) =>
    sidesOf(row, archive.series).map((side) => ({ ...row, ...side })),
  ),
)('$id: the card at $episode/$chapter by $unit', (row) => {
  const { before, id, reached, source, summary } = row
  const text = JSON.stringify(summary)

  it('opens at its pin, not one before', () => {
    expect(cardsAt(id, before)).not.toContain(text)
    expect(cardsAt(id, reached)).toContain(text)
  })

  it('never reaches a reader of the other medium', () => {
    expect(cardsAt(id, otherCeiling(source))).not.toContain(text)
  })
})

describe('Meryn Trant at the books’ end (#1987)', () => {
  const end = otherCeiling('episode')

  it('is alive and a knight of the Kingsguard at chapter 344', () => {
    const reader = readerFor(archive, end, 'en')
    const meryn = character('meryn-trant')

    expect(archive.latestOf(reader, meryn, 'status')).toBe('alive')
    expect(archive.latestOf(reader, meryn, 'role')).toStrictEqual({
      en: 'Knight of the Kingsguard',
      it: 'Cavaliere della Guardia reale',
    })
  })

  it('is dead from episode 50 in the show, not at 49', () => {
    const meryn = character('meryn-trant')
    const status = (episode: number): unknown =>
      archive.latestOf(
        readerFor(archive, { mode: 'episode', episode }, 'en'),
        meryn,
        'status',
      )

    expect(status(49)).toBe('alive')
    expect(status(50)).toBe('deceased')
  })
})

/** A record's stage by index, or its first drawing. */
function stageOf(
  id: keyof typeof DRAWINGS,
  index: number | undefined,
): Stroke[] | undefined {
  return index === undefined ? DRAWINGS[id] : REDRAWINGS[id]?.[index]?.value
}

describe.each(
  STAGES.flatMap((row) =>
    sidesOf(row, archive.series).map((side) => ({ ...row, ...side })),
  ),
)(
  'the drawing of $id at $episode/$chapter by $unit',
  ({
    before,
    chapter,
    episode,
    id,
    previous,
    kept = previous,
    reached,
    source,
    stage,
  }) => {
    it('is filed at its pin, in one medium', () => {
      const filed = REDRAWINGS[id]?.[stage]

      expect([filed?.episode, filed?.chapter, filed?.source]).toStrictEqual([
        episode,
        chapter,
        source,
      ])
    })

    it('changes at its pin, not one before', () => {
      expect(strokesAt(id, before)).toStrictEqual(stageOf(id, previous))
      expect(strokesAt(id, reached)).toStrictEqual(stageOf(id, stage))
    })

    it('keeps the earlier drawing for a reader of the other medium', () => {
      expect(stageOf(id, kept)).toBeDefined()
      expect(strokesAt(id, otherCeiling(source))).toStrictEqual(
        stageOf(id, kept),
      )
    })
  },
)
