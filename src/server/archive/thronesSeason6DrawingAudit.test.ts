import { describe, expect, it } from 'vitest'

import type { Stroke } from '~/data/art/stroke'
import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { recordIn, sidesOf, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { otherAtTheEnd } from '~/test/thrones'

import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('The drawing audit tests require Game of Thrones')
}
const { archive } = series

/** The sixth stage's last episode and chapter (#1937). */
const EDGE = { episode: 60, chapter: 344 }

/** The record of this id, a character or a place. */
function character(id: string): Entity {
  return recordIn(archive, id)
}

/** A drawing's look as this test pins it. */
interface LookOfResult {
  accent: string
  strokes: number
}

/** A drawing's stroke count and the paths of its accents, joined. */
function lookOf(strokes: Stroke[] = []): LookOfResult {
  return {
    strokes: strokes.length,
    accent: strokes
      .filter(({ role }) => role === 'accent')
      .map(({ d }) => d)
      .join('|'),
  }
}

/**
 * The first drawings the sixth stage's drawing audit (#1981) redrew, each
 * pinned by hand apart from the art module: its stroke count and the start
 * of its one accent's path. A redraw that loses its mark or moves its
 * accent fails here.
 */
const FIRST_LOOKS: {
  accent: string
  id: keyof typeof DRAWINGS
  strokes: number
}[] = [
  // The helm side on, the ears swept back.
  { id: 'skahaz-mo-kandaq', strokes: 9, accent: 'M86 52 Q100 34 128 24' },
  // The dragon with one body, two wings and three necks.
  { id: 'young-griff', strokes: 9, accent: 'M74 84 Q66 74 64 62' },
  // Heartsbane longer and thinner, the bow small across the grip.
  { id: 'randyll-tarly', strokes: 13, accent: 'M44 56 Q41 54 45 53' },
  // The letter flat, its two lines of writing.
  { id: 'lyanna-mormont', strokes: 7, accent: 'M56 96 L112 91 M57 108' },
  // The braid alone, its tie.
  { id: 'wylla-manderly', strokes: 6, accent: 'M96.8 154.2 L101.2 137.3' },
  // The hide over a rail, head down one side, tail down the other.
  { id: 'griff', strokes: 7, accent: 'M52 46 Q80 36 108 46' },
  // The cyvasse dragon crouched on its base.
  { id: 'ben-plumm', strokes: 9, accent: 'M70 103 Q64 92 68 84' },
]

describe('the first drawings the audit redrew', () => {
  it.each(FIRST_LOOKS)(
    'draws $id as this test pins it',
    ({ id, strokes, accent }) => {
      const look = lookOf(DRAWINGS[id])

      expect(look.strokes).toBe(strokes)
      expect(look.accent.startsWith(accent)).toBe(true)
      expect(look.accent).not.toContain('|')
    },
  )
})

/**
 * The tints the audit changed (#1981, owner decision Q1 and the Lady Crane
 * item): ivory and ice did not show on their accents, and Lady Crane's
 * curtains are treated as red by the owner's ruling, an exception to #851.
 */
const TINTS = {
  'three-eyed-crow': 'lavender',
  'unella': 'violet',
  'robert-strong': 'azure',
  'arnolf-karstark': 'cyan',
  'brynden-tully': 'blue',
  'lady-crane': 'vermilion',
} as const

describe('the tints the audit changed', () => {
  it.each(Object.entries(TINTS))('tints %s %s', (id, tint) => {
    expect(character(id).visual.tint).toBe(tint)
  })
})

/**
 * The stages the audit added or redrew, pinned by hand: `index` among the
 * record's stages, the medium the engine reads it in, and its look. Each is
 * closed one count before its pair and open at it, in its medium alone and
 * in both locales; a reader of the other medium never sees it.
 */
const STAGES: {
  accent: string
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  index: number
  source: Unit
  strokes: number
}[] = [
  // The crow's roots broken and the pale root fallen across the floor.
  {
    id: 'three-eyed-crow',
    episode: 55,
    chapter: 344,
    source: 'episode',
    index: 0,
    strokes: 12,
    accent: 'M10 166 Q34 152 62 160',
  },
  // Euron's driftwood crown on the deck, at his own show gate (#1683).
  {
    id: 'euron-greyjoy',
    episode: 55,
    chapter: 245,
    source: 'episode',
    index: 0,
    strokes: 13,
    accent: 'M56 128 Q54 120 52 112',
  },
  // Arya's acolyte's robe, the books' alone.
  {
    id: 'arya-stark',
    episode: 49,
    chapter: 336,
    source: 'chapter',
    index: 7,
    strokes: 8,
    accent: 'M80 62 V148',
  },
  // Arya's pie and knife at the Twins, the show's alone, with no face.
  {
    id: 'arya-stark',
    episode: 60,
    chapter: 344,
    source: 'episode',
    index: 9,
    strokes: 8,
    accent: 'M111 156 L150 130',
  },
  // Winterfell retaken, the Stark banner hung on the keep again.
  {
    id: 'winterfell',
    episode: 59,
    chapter: 344,
    source: 'episode',
    index: 2,
    strokes: 12,
    accent: 'M58 70 L64 66 L66 58',
  },
]

/** The drawing a reader of this unit sees just before this stage. */
function drawingBefore(
  id: keyof typeof DRAWINGS,
  index: number,
  unit: Unit,
): unknown {
  const told = (REDRAWINGS[id] ?? [])
    .slice(0, index)
    .filter(({ source = unit }) => source === unit)
  const last = told.at(-1)
  return last === undefined ? DRAWINGS[id] : last.value
}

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

describe('the audit’s stages, by medium', () => {
  it.each(STAGES)(
    'never draws $id’s stage $index for a reader of the other medium',
    ({ id, index, source }) => {
      for (const locale of LOCALES) {
        const drawn = drawingOf(character(id), otherAtTheEnd(source, locale))

        expect(drawn.strokes).not.toStrictEqual(REDRAWINGS[id]?.[index]?.value)
      }
    },
  )

  it.each(STAGES)(
    'draws $id’s stage $index in $strokes strokes around its accent',
    ({ id, index, strokes, accent }) => {
      const look = lookOf(REDRAWINGS[id]?.[index]?.value)

      expect(look.strokes).toBe(strokes)
      expect(look.accent.startsWith(accent)).toBe(true)
      expect(look.accent).not.toContain('|')
    },
  )

  it('hangs the first drawing’s Stark banner on Winterfell retaken', () => {
    const banner = lookOf(DRAWINGS.winterfell).accent

    expect(lookOf(REDRAWINGS['winterfell']?.[2]?.value).accent).toBe(banner)
  })

  it.each(STAGES)(
    'pins $id’s stage $index within the sixth stage',
    ({ episode, chapter, source }) => {
      // Nothing past episode 60 or chapter 344 is drawn as reached.
      const told = source === 'episode' ? episode : chapter

      expect(told).toBeLessThanOrEqual(EDGE[source])
    },
  )
})
