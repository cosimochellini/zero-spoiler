import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { sidesOf, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'
import { otherAtTheEnd, reader } from '~/test/thrones'

import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 6 tests require Game of Thrones')
}
const { archive } = series

/** The sixth stage's last episode and chapter (#1937). */
const EDGE = { episode: 60, chapter: 344 }

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** The strokes this record shows to a reader at this count of this unit. */
function strokesAt(id: string, unit: Unit, count: number): unknown {
  return drawingOf(character(id), reader(unit, count)).strokes
}

/**
 * The group's sixth-stage drawing stages (#1960), pinned by hand, with the
 * medium the engine reads each in and its index among the record's stages.
 * The Riverlands and Iron Islands filing (#1959) adds no record, and every
 * stage the window holds was drawn by an earlier child:
 * - Balon's fall at Pyke, in "Home" (52) and in Catelyn V of A Storm of
 *   Swords (189), in both media;
 * - the Hound back among the smallfolk in "The Broken Man" (57), the
 *   show's alone;
 * - the Blackfish's death at Riverrun in "No One" (58), the show's alone;
 * - Walder Frey, Lothar Frey and Walder Rivers killed at the Twins in "The
 *   Winds of Winter" (60), the show's alone;
 * - Euron's driftwood crown in "The Door" (55), the show's alone at its own
 *   gate (#1683), added by the drawing audit (#1981); chapter 245 orders it.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  index: number
  source?: Unit
}[] = [
  { id: 'balon-greyjoy', episode: 52, chapter: 189, index: 0 },
  {
    id: 'euron-greyjoy',
    episode: 55,
    chapter: 245,
    source: 'episode',
    index: 0,
  },
  {
    id: 'sandor-clegane',
    episode: 57,
    chapter: 344,
    source: 'episode',
    index: 1,
  },
  {
    id: 'brynden-tully',
    episode: 58,
    chapter: 264,
    source: 'episode',
    index: 0,
  },
  { id: 'walder-frey', episode: 60, chapter: 344, source: 'episode', index: 1 },
  { id: 'lothar-frey', episode: 60, chapter: 344, source: 'episode', index: 0 },
  {
    id: 'walder-rivers',
    episode: 60,
    chapter: 344,
    source: 'episode',
    index: 0,
  },
]

/** The drawing a reader sees just before a record's stage at this index. */
function drawingBefore(id: keyof typeof DRAWINGS, index: number): unknown {
  return index === 0 ? DRAWINGS[id] : REDRAWINGS[id]?.[index - 1]?.value
}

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
      ).toStrictEqual(drawingBefore(id, index))
      expect(
        drawingOf(owner, readerFor(archive, reached, locale)).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)

describe('the group’s one-medium stages', () => {
  it.each(STAGES.filter(({ source }) => source !== undefined))(
    'never redraws $id for a reader of the other medium',
    ({ id, index, source = 'episode' }) => {
      const drawn = drawingOf(character(id), otherAtTheEnd(source)).strokes

      expect(drawn).not.toStrictEqual(REDRAWINGS[id]?.[index]?.value)
    },
  )
})

/**
 * Every stage of the records the sixth stage steps in this group, as
 * `[episode, chapter]`. A stage added to or dropped from any of them fails
 * here, so a later change to the group's looks has to say why.
 */
const GROUP_STAGES: Record<string, [number, number][]> = {
  'theon-greyjoy': [
    [16, 120],
    [20, 140],
    [30, 284],
    [50, 323],
    [70, 344],
  ],
  'asha-greyjoy': [],
  // His ship wrecked at his show death in "The Bells" (72, #2524).
  'euron-greyjoy': [
    [55, 245],
    [72, 344],
  ],
  'aeron-greyjoy': [],
  'balon-greyjoy': [[52, 189]],
  'jaime-lannister': [
    [31, 253],
    [56, 344],
    [72, 344],
  ],
  'bronn': [
    [41, 242],
    [73, 344],
  ],
  'brienne-of-tarth': [
    [15, 107],
    [26, 181],
    [31, 216],
    [34, 216],
  ],
  'podrick-payne': [[34, 235]],
  'brynden-tully': [[58, 264]],
  'edmure-tully': [],
  'walder-frey': [
    [29, 195],
    [60, 344],
  ],
  'lothar-frey': [[60, 344]],
  'walder-rivers': [[60, 344]],
  'sandor-clegane': [
    [40, 218],
    [57, 344],
    [72, 344],
  ],
}

describe('the group’s stages', () => {
  it.each(Object.entries(GROUP_STAGES))(
    'gives %s exactly the stages this test lists',
    (id, stages) => {
      expect(
        (REDRAWINGS[id] ?? []).map(({ episode, chapter }) => [
          episode,
          chapter,
        ]),
      ).toStrictEqual(stages)
    },
  )
})

/**
 * The group's sixth-stage steps that leave the drawing as it was (#1960),
 * each at the count of the medium that tells it: roles and statuses that
 * touch no object. A stage filed at one of them fails here.
 */
const KEPT: { count: number; id: string; unit: Unit; why: string }[] = [
  { id: 'theon-greyjoy', unit: 'episode', count: 52, why: 'on his way home' },
  { id: 'theon-greyjoy', unit: 'episode', count: 54, why: 'back at Pyke' },
  { id: 'theon-greyjoy', unit: 'episode', count: 55, why: 'fled with Yara' },
  { id: 'asha-greyjoy', unit: 'episode', count: 52, why: 'her claim' },
  { id: 'asha-greyjoy', unit: 'episode', count: 55, why: 'fled with ships' },
  { id: 'jaime-lannister', unit: 'episode', count: 57, why: 'the siege' },
  { id: 'jaime-lannister', unit: 'episode', count: 58, why: 'the surrender' },
  { id: 'jaime-lannister', unit: 'episode', count: 60, why: 'back home' },
  { id: 'jaime-lannister', unit: 'chapter', count: 320, why: 'Raventree' },
  { id: 'jaime-lannister', unit: 'chapter', count: 326, why: 'missing' },
  { id: 'bronn', unit: 'episode', count: 51, why: 'back from Dorne' },
  { id: 'bronn', unit: 'episode', count: 57, why: 'riding with Jaime' },
  { id: 'brienne-of-tarth', unit: 'episode', count: 55, why: 'to Riverrun' },
  {
    id: 'brienne-of-tarth',
    unit: 'episode',
    count: 58,
    why: 'keeps the sword',
  },
  { id: 'brienne-of-tarth', unit: 'chapter', count: 320, why: 'Pennytree' },
  { id: 'brynden-tully', unit: 'episode', count: 55, why: 'Riverrun retaken' },
  { id: 'walder-frey', unit: 'episode', count: 55, why: 'Riverrun lost' },
  { id: 'walder-frey', unit: 'episode', count: 58, why: 'Riverrun back' },
  { id: 'sandor-clegane', unit: 'episode', count: 58, why: 'the outlaws' },
  { id: 'edmure-tully', unit: 'episode', count: 58, why: 'yields Riverrun' },
  { id: 'edmure-tully', unit: 'episode', count: 60, why: 'back in a cell' },
]

describe('the group’s steps with no stage', () => {
  it.each(KEPT)(
    'keeps $id’s drawing at $unit $count ($why)',
    ({ id, unit, count }) => {
      expect(strokesAt(id, unit, count)).toStrictEqual(
        strokesAt(id, unit, count - 1),
      )
    },
  )

  it.each(['episode', 'chapter'] as const)(
    'keeps Brienne’s Oathkeeper to the stage’s edge by %s',
    (unit) => {
      // The show's Jaime tells her to keep it in "No One" (58), and the
      // books' Brienne comes to Pennytree with it in Jaime I (320).
      expect(strokesAt('brienne-of-tarth', unit, EDGE[unit])).toStrictEqual(
        REDRAWINGS['brienne-of-tarth']?.[3]?.value,
      )
    },
  )

  it('keeps Euron’s sails for a book reader to the stage’s edge', () => {
    // The driftwood crown is the show's alone (#1981): no page read says
    // the books crown him with it at the kingsmoot.
    expect(strokesAt('euron-greyjoy', 'chapter', EDGE.chapter)).toStrictEqual(
      DRAWINGS['euron-greyjoy'],
    )
  })

  it('draws the show’s driftwood crown on Euron’s deck to the stage’s edge', () => {
    expect(strokesAt('euron-greyjoy', 'episode', EDGE.episode)).toStrictEqual(
      REDRAWINGS['euron-greyjoy']?.[0]?.value,
    )
  })
})
