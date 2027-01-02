import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Bookmark } from '~/lib/progress/episode'
import { type Gated, thresholdIn } from '~/lib/progress/spoiler'
import { FIFTH_STEPS } from '~/test/harryPotterFifthStory'
import { FOURTH_STEPS } from '~/test/harryPotterFourthStory'
import { RETURNING_STEPS } from '~/test/harryPotterReturning'
import {
  CREATURE_FACTS,
  CREATURE_RECORDS,
  HOGWARTS_FACTS,
  HOGWARTS_RECORDS,
  STUDENT_FACTS,
  STUDENT_RECORDS,
  WIZARDING_WORLD_FACTS,
  WIZARDING_WORLD_RECORDS,
} from '~/test/harryPotterSecondStory'
import { SIXTH_STEPS } from '~/test/harryPotterSixthStory'
import { THIRD_STEPS } from '~/test/harryPotterThirdStory'
import { loadedSeries } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = loadedSeries('harry-potter')

type Medium = 'chapter' | 'episode' | 'film'

type Field = 'affiliation' | 'redrawing' | 'role' | 'status'

type Step = [
  id: string,
  field: Field,
  chapter: null | number,
  episode: null | number,
  film: null | number,
  told: string,
]

/**
 * Every dated step filed, by hand (#2576): where the books, the show and the
 * films tell it, `null` for a medium that has not, and what it says. A role
 * with no date opens with its record, which `harryPotter.test.ts` pins.
 */
const STEPS: Step[] = [
  ...THIRD_STEPS,
  ...FOURTH_STEPS,
  ...FIFTH_STEPS,
  ...SIXTH_STEPS,
  ...RETURNING_STEPS,
  ['albus-dumbledore', 'role', 1, 1, 1, 'Wizard'],
  ['albus-dumbledore', 'role', 4, 2, 1, 'Headmaster of Hogwarts'],
  ['albus-dumbledore', 'role', 31, null, 2, 'Suspended headmaster of Hogwarts'],
  ['albus-dumbledore', 'role', 35, null, 2, 'Headmaster of Hogwarts'],
  ['albus-dumbledore', 'affiliation', 4, 2, 1, 'Hogwarts'],
  ['albus-dumbledore', 'status', 1, 1, 1, 'alive'],
  ['minerva-mcgonagall', 'role', 1, 1, 1, 'Witch'],
  ['minerva-mcgonagall', 'role', 4, 2, 1, 'Deputy headmistress of Hogwarts'],
  [
    'minerva-mcgonagall',
    'role',
    32,
    null,
    null,
    'Acting headmistress of Hogwarts',
  ],
  [
    'minerva-mcgonagall',
    'role',
    35,
    null,
    null,
    'Deputy headmistress of Hogwarts',
  ],
  ['minerva-mcgonagall', 'affiliation', 4, 1, 1, 'Hogwarts'],
  ['minerva-mcgonagall', 'status', 1, 1, 1, 'alive'],
  ['rubeus-hagrid', 'role', 1, 1, 1, 'Trusted by Albus Dumbledore'],
  ['rubeus-hagrid', 'role', 4, 2, 1, 'Keeper of Keys and Grounds at Hogwarts'],
  ['rubeus-hagrid', 'role', 31, null, 2, 'Prisoner in Azkaban'],
  [
    'rubeus-hagrid',
    'role',
    35,
    null,
    2,
    'Keeper of Keys and Grounds at Hogwarts',
  ],
  ['rubeus-hagrid', 'affiliation', 4, 2, 1, 'Hogwarts'],
  ['rubeus-hagrid', 'status', 1, 1, 1, 'alive'],
  ['harry-potter', 'role', 1, 1, 1, 'The boy who lived'],
  ['harry-potter', 'role', 7, 2, 1, 'First-year at Hogwarts'],
  ['harry-potter', 'role', 9, null, 1, 'First-year and Gryffindor Seeker'],
  ['harry-potter', 'role', 22, null, 2, 'Second-year and Gryffindor Seeker'],
  ['harry-potter', 'affiliation', 1, 1, 1, 'The Dursley family'],
  ['harry-potter', 'affiliation', 7, 2, 1, 'Gryffindor'],
  ['harry-potter', 'status', 1, 1, 1, 'alive'],
  ['lord-voldemort', 'affiliation', 1, 1, 1, 'None known'],
  [
    'lord-voldemort',
    'affiliation',
    5,
    null,
    2,
    'None known. At school he was a Slytherin',
  ],
  ['lord-voldemort', 'status', 1, 1, 1, 'unknown'],
  ['lord-voldemort', 'status', 15, null, 1, 'alive'],
  ['petunia-dursley', 'affiliation', 1, 1, 1, 'The Dursley family'],
  ['petunia-dursley', 'status', 1, 1, 1, 'alive'],
  ['dudley-dursley', 'affiliation', 1, 1, 1, 'The Dursley family'],
  ['dudley-dursley', 'status', 1, 1, 1, 'alive'],
  ['vernon-dursley', 'affiliation', 2, 1, 1, 'The Dursley family'],
  ['vernon-dursley', 'status', 2, 1, 1, 'alive'],
  ['ollivander', 'affiliation', 5, 2, 1, 'His shop in Diagon Alley'],
  ['ollivander', 'status', 5, 2, 1, 'alive'],
  ['quirrell', 'role', 5, 2, 1, 'Hogwarts teacher'],
  ['quirrell', 'role', 5, null, 1, 'Defence Against the Dark Arts teacher'],
  [
    'quirrell',
    'role',
    17,
    null,
    1,
    'Teacher who served Lord Voldemort in secret',
  ],
  ['quirrell', 'affiliation', 5, 2, 1, 'Hogwarts'],
  ['quirrell', 'affiliation', 17, null, 1, 'Lord Voldemort'],
  ['quirrell', 'status', 5, 2, 1, 'alive'],
  ['quirrell', 'status', 17, null, 1, 'deceased'],
  ['quirrell', 'redrawing', 7, null, null, 'art'],
  ['quirrell', 'redrawing', 17, null, 1, 'art'],
  ['ron-weasley', 'role', 6, 2, 1, 'First-year at Hogwarts'],
  ['ron-weasley', 'role', 22, null, 2, 'Second-year at Hogwarts'],
  ['ron-weasley', 'affiliation', 7, 2, 1, 'Gryffindor'],
  ['ron-weasley', 'status', 6, 2, 1, 'alive'],
  ['hermione-granger', 'role', 6, 2, 1, 'First-year at Hogwarts'],
  ['hermione-granger', 'role', 22, null, 2, 'Second-year at Hogwarts'],
  ['hermione-granger', 'affiliation', 7, 2, 1, 'Gryffindor'],
  ['hermione-granger', 'status', 6, 2, 1, 'alive'],
  ['neville-longbottom', 'role', 6, 2, 1, 'First-year at Hogwarts'],
  ['neville-longbottom', 'role', 22, null, 2, 'Second-year at Hogwarts'],
  ['neville-longbottom', 'affiliation', 7, 2, 1, 'Gryffindor'],
  ['neville-longbottom', 'status', 6, 2, 1, 'alive'],
  ['draco-malfoy', 'role', 6, 2, 1, 'First-year at Hogwarts'],
  ['draco-malfoy', 'role', 22, null, 2, 'Second-year at Hogwarts'],
  ['draco-malfoy', 'role', 24, null, 2, 'Second-year and Slytherin Seeker'],
  ['draco-malfoy', 'affiliation', 7, 2, 1, 'Slytherin'],
  ['draco-malfoy', 'status', 6, 2, 1, 'alive'],
  ['crabbe', 'role', 6, 2, 1, 'First-year at Hogwarts'],
  ['crabbe', 'role', 22, null, 2, 'Second-year at Hogwarts'],
  ['crabbe', 'affiliation', 7, 2, 1, 'Slytherin'],
  ['crabbe', 'status', 6, 2, 1, 'alive'],
  ['goyle', 'role', 6, 2, 1, 'First-year at Hogwarts'],
  ['goyle', 'role', 22, null, 2, 'Second-year at Hogwarts'],
  ['goyle', 'affiliation', 7, 2, 1, 'Slytherin'],
  ['goyle', 'status', 6, 2, 1, 'alive'],
  ['percy-weasley', 'affiliation', 6, 2, 1, 'Gryffindor'],
  ['percy-weasley', 'status', 6, 2, 1, 'alive'],
  ['fred-weasley', 'affiliation', 6, 2, 1, 'Gryffindor'],
  ['fred-weasley', 'status', 6, 2, 1, 'alive'],
  ['george-weasley', 'affiliation', 6, 2, 1, 'Gryffindor'],
  ['george-weasley', 'status', 6, 2, 1, 'alive'],
  ['ginny-weasley', 'role', 6, 2, 1, 'Ron’s sister'],
  ['ginny-weasley', 'role', 22, null, 2, 'First-year at Hogwarts'],
  ['ginny-weasley', 'affiliation', 6, 2, 1, 'The Weasley family'],
  ['ginny-weasley', 'affiliation', 22, null, 2, 'Gryffindor'],
  ['ginny-weasley', 'status', 6, 2, 1, 'alive'],
  ['severus-snape', 'role', 7, 2, 1, 'Hogwarts teacher'],
  ['severus-snape', 'role', 7, null, 1, 'Potions teacher'],
  [
    'severus-snape',
    'role',
    17,
    null,
    1,
    'Potions teacher, who protected Harry from Quirrell',
  ],
  ['severus-snape', 'affiliation', 8, 2, 1, 'Slytherin'],
  ['severus-snape', 'status', 7, 2, 1, 'alive'],
  ['filch', 'role', 7, null, 1, 'Caretaker'],
  [
    'filch',
    'role',
    26,
    null,
    null,
    'Caretaker, from a family of wizards but without magic',
  ],
  ['filch', 'affiliation', 7, null, 1, 'Hogwarts'],
  ['filch', 'status', 7, null, 1, 'alive'],
  ['peeves', 'affiliation', 7, null, null, 'Hogwarts'],
  ['peeves', 'status', 7, null, null, 'alive'],
  ['flitwick', 'role', 9, null, 1, 'Hogwarts teacher'],
  ['flitwick', 'role', 9, null, null, 'Charms teacher'],
  ['flitwick', 'affiliation', 9, null, 1, 'Hogwarts'],
  ['flitwick', 'status', 9, null, 1, 'alive'],
  [
    'firenze',
    'affiliation',
    15,
    null,
    1,
    'The centaurs of the Forbidden Forest',
  ],
  ['firenze', 'status', 15, null, 1, 'alive'],
  ['hogwarts', 'redrawing', 6, 2, 1, 'art'],
  ['third-floor-corridor', 'redrawing', 9, null, 1, 'art'],
  ['dobby', 'role', 19, null, 2, 'House-elf'],
  ['dobby', 'role', 35, null, 2, 'Free house-elf'],
  ['dobby', 'affiliation', 19, null, 2, 'A family of wizards he does not name'],
  ['dobby', 'affiliation', 35, null, 2, 'None. He served the Malfoys'],
  ['dobby', 'status', 19, null, 2, 'alive'],
  ['dobby', 'redrawing', 35, null, 2, 'art'],
  ['godric-gryffindor', 'redrawing', 35, null, 2, 'art'],
  ['moaning-myrtles-bathroom', 'redrawing', 33, null, 2, 'art'],
  ['salazar-slytherin', 'redrawing', 34, null, 2, 'art'],
  ['fawkes', 'redrawing', 34, null, 2, 'art'],
  ['tom-riddle', 'redrawing', 34, null, 2, 'art'],
  ['chamber-monster', 'redrawing', 34, null, 2, 'art'],
  ['chamber-of-secrets', 'redrawing', 33, null, null, 'art'],
  ['chamber-of-secrets', 'redrawing', 34, null, 2, 'art'],
  ['sirius-black', 'redrawing', 52, null, 3, 'art'],
  ['remus-lupin', 'redrawing', 52, null, 3, 'art'],
  ['james-potter', 'redrawing', 56, null, null, 'art'],
  ['peter-pettigrew', 'redrawing', 54, null, 3, 'art'],
  ['scabbers', 'redrawing', 54, null, 3, 'art'],
  ['fat-lady', 'redrawing', 43, null, null, 'art'],
  ['fat-lady', 'redrawing', 49, null, null, 'art'],
  ['buckbeak', 'redrawing', 51, null, 3, 'art'],
  ['buckbeak', 'redrawing', 56, null, 3, 'art'],
  ['gilderoy-lockhart', 'role', 20, null, 2, 'Author'],
  [
    'gilderoy-lockhart',
    'role',
    21,
    null,
    2,
    'Defence Against the Dark Arts teacher',
  ],
  [
    'gilderoy-lockhart',
    'role',
    33,
    null,
    2,
    'Author who took credit for what others did',
  ],
  [
    'gilderoy-lockhart',
    'role',
    34,
    null,
    2,
    'Author who took credit for what others did, and lost his memory',
  ],
  ['gilderoy-lockhart', 'affiliation', 21, null, 2, 'Hogwarts'],
  [
    'gilderoy-lockhart',
    'affiliation',
    35,
    null,
    2,
    'None. He has left Hogwarts',
  ],
  ['gilderoy-lockhart', 'status', 20, null, 2, 'alive'],
  ['lucius-malfoy', 'role', 20, null, 2, 'Draco’s father'],
  [
    'lucius-malfoy',
    'role',
    29,
    null,
    2,
    'Draco’s father and a governor of Hogwarts',
  ],
  [
    'lucius-malfoy',
    'role',
    35,
    null,
    null,
    'Draco’s father, no longer a governor of Hogwarts',
  ],
  ['madam-hooch', 'role', 7, null, 1, 'Member of the Hogwarts staff'],
  ['madam-hooch', 'role', 9, null, 1, 'Flying teacher'],
  ['nearly-headless-nick', 'role', 7, null, 1, 'Ghost of Gryffindor'],
  [
    'nearly-headless-nick',
    'role',
    28,
    null,
    2,
    'Ghost of Gryffindor, petrified',
  ],
  ['nearly-headless-nick', 'role', 35, null, 2, 'Ghost of Gryffindor'],
  ['moaning-myrtle', 'role', 25, null, 2, 'Ghost of a Hogwarts bathroom'],
  [
    'moaning-myrtle',
    'role',
    33,
    null,
    2,
    'Ghost of the girl who died when the Chamber of Secrets was first opened',
  ],
  ['mrs-norris', 'role', 8, null, 1, 'Filch’s cat'],
  ['mrs-norris', 'role', 26, null, 2, 'Filch’s cat, petrified'],
  ['mrs-norris', 'role', 35, null, 2, 'Filch’s cat'],
  ['tom-riddle', 'role', 30, null, 2, 'Hogwarts student fifty years ago'],
  ['tom-riddle', 'role', 34, null, 2, 'The young Lord Voldemort'],
  ['tom-riddle', 'affiliation', 34, null, 2, 'Slytherin'],
  ['chamber-monster', 'status', 34, null, 2, 'deceased'],
  ['lee-jordan', 'role', 6, null, 1, 'Hogwarts student'],
  ['lee-jordan', 'role', 11, null, 1, 'Commentator of the Quidditch matches'],
  ['oliver-wood', 'role', 9, null, 1, 'Captain of Gryffindor'],
  ['oliver-wood', 'role', 10, null, 1, 'Captain and Keeper of Gryffindor'],
  ['justin-finch-fletchley', 'role', 7, null, 2, 'Hufflepuff student'],
  [
    'justin-finch-fletchley',
    'role',
    28,
    null,
    2,
    'Hufflepuff student, petrified',
  ],
  ['justin-finch-fletchley', 'role', 35, null, 2, 'Hufflepuff student'],
  ['colin-creevey', 'role', 23, null, 2, 'Gryffindor student'],
  ['colin-creevey', 'role', 27, null, 2, 'Gryffindor student, petrified'],
  ['colin-creevey', 'role', 35, null, 2, 'Gryffindor student'],
  ...[
    ...WIZARDING_WORLD_RECORDS,
    ...HOGWARTS_RECORDS,
    ...STUDENT_RECORDS,
    ...CREATURE_RECORDS,
  ].flatMap(([id, ...gate]): Step[] =>
    [
      ...WIZARDING_WORLD_FACTS,
      ...HOGWARTS_FACTS,
      ...STUDENT_FACTS,
      ...CREATURE_FACTS,
    ]
      .filter(([owner]) => owner === id)
      .flatMap(([, affiliation, status]): Step[] => [
        [id, 'affiliation', ...gate, affiliation],
        [id, 'status', ...gate, status],
      ]),
  ),
]

const FIELDS: Field[] = ['role', 'affiliation', 'status', 'redrawing']

/** A bookmark at this count of a medium; `null`, nothing read, at 0. */
function bookmarkAt(medium: Medium, count: number): Bookmark {
  if (count === 0) {
    return null
  }
  if (medium === 'film') {
    return { mode: 'film', film: count }
  }

  return medium === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

const sees = (gate: Gated, medium: Medium, count: number): boolean =>
  readerFor(archive, bookmarkAt(medium, count), 'en').sees(gate)

/** Where a medium tells a step, or `null` when it does not. */
const pointIn = (gate: Gated, medium: Medium): null | number =>
  toldIn(gate, medium) ? thresholdIn(gate, medium) : null

/** What a step says in English; a drawing says only that it is one. */
function toldBy(value: unknown): string {
  if (typeof value === 'string') {
    return value
  }

  return typeof value === 'object' && value !== null && 'en' in value ?
      String(value.en)
    : 'art'
}

/** Every dated step the archive files, with its gate. */
const FILED = archive.entities.flatMap((entity) =>
  FIELDS.flatMap((field) =>
    archive
      .datedOf(entity, field)
      .map(({ gate, value }) => ({
        gate,
        label: `${entity.id} ${field}: ${toldBy(value)}`,
        step: [
          entity.id,
          field,
          pointIn(gate, 'chapter'),
          pointIn(gate, 'episode'),
          pointIn(gate, 'film'),
          toldBy(value),
        ],
      })),
  ),
)

/** The last count of each medium: a reader who has read or seen it all. */
const LAST = { chapter: 199, episode: 8, film: 8 } as const

/** The same steps in one order, so that the order they are filed in is free. */
function inOrder(steps: unknown[]): string[] {
  return steps
    .map((step) => JSON.stringify(step))
    .toSorted((left, right) => left.localeCompare(right))
}

describe('the dated steps of Harry Potter', () => {
  it('are the ones pinned, at the points pinned', () => {
    expect(inOrder(FILED.map(({ step }) => step))).toStrictEqual(inOrder(STEPS))
  })

  it.each(FILED)('open where each medium tells them: $label', ({ gate }) => {
    for (const medium of ['chapter', 'episode', 'film'] as const) {
      const point = pointIn(gate, medium)

      expect(sees(gate, medium, (point ?? 1) - 1)).toBe(false)
      expect(sees(gate, medium, point ?? LAST[medium])).toBe(point !== null)
    }
  })
})
